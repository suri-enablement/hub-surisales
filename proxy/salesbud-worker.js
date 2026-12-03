/**
 * Proxy Salesbud → Painel de Desempenho (Cloudflare Worker).
 *
 * Guarda o client_secret da Salesbud e a lista de closers da Suri (nada disso vai
 * para o repositório público). Valida o login Google do Hub e devolve só as
 * reuniões que a pessoa pode ver: closer vê as próprias, gestor vê todas.
 *
 * Variáveis (wrangler secret put / painel do Worker):
 *   SALESBUD_CLIENT_ID, SALESBUD_CLIENT_SECRET   credencial da empresa TOTVS (escopos meetings.read e calls.read)
 *   SALESBUD_LEGACY_CLIENT_ID, ..._SECRET        opcional: empresa Suri antiga, para o histórico
 *   CLOSERS         JSON: [{"name":"Ana Rocha","email":"ana.rocha@rdstation.com","aliases":["ana@suri.ai"]}]
 *   MANAGERS        e-mails de gestores separados por vírgula
 *   SESSION_SECRET  texto aleatório longo (assina a sessão do painel)
 *   GOOGLE_CLIENT_ID  o mesmo do assets/hub.js
 *   ALLOWED_ORIGIN    opcional (padrão: https://suri-enablement.github.io)
 */

const API = 'https://api.salesbud.com.br';
const DOMAINS = ['rdstation.com', 'suri.ai'];
const SESSION_DAYS = 30;
const enc = new TextEncoder();

/* ------------------------------------------------------------ utilidades */

const b64url = (/** @type {ArrayBuffer | Uint8Array} */ buf) => btoa(String.fromCharCode(...new Uint8Array(buf)))
  .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64url = (/** @type {string} */ s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function hmac(secret) {
  return crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

async function signSession(env, email) {
  const payload = b64url(enc.encode(JSON.stringify({ email, exp: Date.now() + SESSION_DAYS * 864e5 })));
  const sig = await crypto.subtle.sign('HMAC', await hmac(env.SESSION_SECRET), enc.encode(payload));
  return `${payload}.${b64url(sig)}`;
}

async function readSession(env, token) {
  const [payload, sig] = (token || '').split('.');
  if (!payload || !sig) return null;
  const ok = await crypto.subtle.verify('HMAC', await hmac(env.SESSION_SECRET), fromB64url(sig), enc.encode(payload));
  if (!ok) return null;
  const s = JSON.parse(new TextDecoder().decode(fromB64url(payload)));
  return s.exp > Date.now() ? s : null;
}

function roster(env) {
  /** @type {{ name: string, email: string, aliases?: string[] }[]} */
  const list = JSON.parse(env.CLOSERS || '[]');
  return list.map((c) => ({
    id: c.email.toLowerCase(),
    name: c.name,
    email: c.email.toLowerCase(),
    aliases: (c.aliases || []).map((a) => a.toLowerCase()),
  }));
}
const managers = (env) => (env.MANAGERS || '').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);
const findCloser = (env, email) => roster(env).find((c) => c.email === email || c.aliases.includes(email)) || null;

/** O que a pessoa logada pode ver. */
function viewer(env, email) {
  const me = findCloser(env, email);
  if (managers(env).includes(email)) return { me, closers: roster(env) };
  return { me, closers: me ? [me] : [] };
}

/* -------------------------------------------------------------- Salesbud */

const tokens = new Map(); // client_id → { token, exp }

function credentials(env) {
  const out = [{ id: env.SALESBUD_CLIENT_ID, secret: env.SALESBUD_CLIENT_SECRET }];
  if (env.SALESBUD_LEGACY_CLIENT_ID) out.push({ id: env.SALESBUD_LEGACY_CLIENT_ID, secret: env.SALESBUD_LEGACY_CLIENT_SECRET });
  return out;
}

async function accessToken(cred, force = false) {
  const hit = tokens.get(cred.id);
  if (hit && !force && hit.exp > Date.now() + 60e3) return hit.token;
  const res = await fetch(`${API}/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'client_credentials', client_id: cred.id, client_secret: cred.secret }),
  });
  if (!res.ok) throw new Error(`Salesbud /oauth/token ${res.status}`);
  const j = await res.json();
  tokens.set(cred.id, { token: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000 });
  return j.access_token;
}

async function salesbud(cred, path, params, attempt = 0) {
  const url = new URL(path, API);
  for (const [k, v] of Object.entries(params)) if (v != null) url.searchParams.set(k, String(v));
  const res = await fetch(url, { headers: { Authorization: `Bearer ${await accessToken(cred, attempt > 0)}` } });
  if (res.status === 401 && attempt === 0) return salesbud(cred, path, params, 1);
  if (res.status === 429 && attempt < 3) {
    await new Promise((r) => setTimeout(r, Math.min(30, Number(res.headers.get('Retry-After')) || 2) * 1000));
    return salesbud(cred, path, params, attempt + 1);
  }
  if (!res.ok) throw new Error(`Salesbud ${path} ${res.status}`);
  return res.json();
}

/** Todas as meetings + calls de um closer (todos os e-mails, todas as credenciais) no intervalo. */
async function closerRecords(env, closer, from, to) {
  const jobs = [];
  for (const cred of credentials(env)) {
    for (const email of [closer.email, ...closer.aliases]) {
      for (const path of ['/v1/meetings', '/v1/calls']) {
        jobs.push((async () => {
          const out = [];
          let cursor;
          do {
            const page = await salesbud(cred, path, { owner_email: email, meeting_after: from, meeting_before: to, limit: 100, cursor });
            out.push(...page.data);
            cursor = page.pagination?.has_more ? page.pagination.next_cursor : null;
          } while (cursor);
          return out;
        })());
      }
    }
  }
  const all = (await Promise.all(jobs)).flat();
  return [...new Map(all.map((r) => [r.id, r])).values()];
}

/* ---------------------------------------------------------------- rotas */

export default {
  async fetch(request, env, ctx) {
    const origin = env.ALLOWED_ORIGIN || 'https://suri-enablement.github.io';
    const cors = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      Vary: 'Origin',
    };
    const json = (body, status = 200, extra = {}) => new Response(JSON.stringify(body), {
      status, headers: { 'Content-Type': 'application/json', ...cors, ...extra },
    });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    const url = new URL(request.url);
    try {
      // Troca o ID token do Google por uma sessão de 30 dias.
      if (url.pathname === '/session' && request.method === 'POST') {
        const { id_token: idToken } = await request.json();
        const r = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken || '')}`);
        const g = r.ok ? await r.json() : null;
        const email = (g?.email || '').toLowerCase();
        if (!g || g.aud !== env.GOOGLE_CLIENT_ID || g.email_verified !== 'true' || !DOMAINS.includes(email.split('@')[1])) {
          return json({ error: 'invalid_login' }, 401);
        }
        if (!viewer(env, email).closers.length) return json({ error: 'not_allowed' }, 403);
        return json({ token: await signSession(env, email) });
      }

      const session = await readSession(env, (request.headers.get('Authorization') || '').replace(/^Bearer /, ''));
      if (!session) return json({ error: 'unauthorized' }, 401);
      const v = viewer(env, session.email);
      if (!v.closers.length) return json({ error: 'not_allowed' }, 403);
      const from = url.searchParams.get('from');
      const to = url.searchParams.get('to');
      const strip = ({ aliases, ...c }) => c;

      if (url.pathname === '/viewer') {
        return json({ me: v.me && strip(v.me), closers: v.closers.map(strip) });
      }

      if (url.pathname === '/meetings') {
        const closer = v.closers.find((c) => c.id === url.searchParams.get('closer'));
        if (!closer) return json({ error: 'forbidden' }, 403);
        if (!from || !to) return json({ error: 'from_to_required' }, 400);
        return json(await closerRecords(env, closer, from, to));
      }

      if (url.pathname === '/team-average') {
        if (!from || !to) return json({ error: 'from_to_required' }, 400);
        const cache = caches.default;
        const key = new Request(`https://cache.local/team-average?from=${from}&to=${to}`);
        const hit = await cache.match(key);
        if (hit) return json(await hit.json());
        const scores = [];
        for (const c of roster(env)) {
          for (const r of await closerRecords(env, c, from, to)) {
            const e = r.overall_evaluation;
            if (!r.no_show && e?.status === 'completed' && typeof e.score === 'number') scores.push(e.score);
          }
        }
        const body = { average: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null };
        ctx.waitUntil(cache.put(key, new Response(JSON.stringify(body), { headers: { 'Cache-Control': 'max-age=900' } })));
        return json(body);
      }

      return json({ error: 'not_found' }, 404);
    } catch (err) {
      return json({ error: 'upstream', message: String(err?.message || err) }, 502);
    }
  },
};
