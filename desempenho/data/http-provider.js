// @ts-check
/**
 * Provider HTTP: fala com o proxy da Salesbud (proxy/salesbud-worker.js).
 * O secret da Salesbud fica só no proxy; aqui vai apenas a sessão do Hub.
 *
 * Rotas do proxy:
 *   POST /session  { id_token }      → { token }          (troca o login Google por uma sessão de 30 dias)
 *   GET  /viewer                     → { me, closers }
 *   GET  /meetings?closer=&from=&to= → SalesbudRecord[]
 *   GET  /team-average?from=&to=     → { average }
 */
import { mapSalesbudRecord } from './salesbud-mapper.js';

/** @typedef {import('../lib/types.js').ScoresDataProvider} ScoresDataProvider */
/** @typedef {import('./salesbud-mapper.js').SalesbudRecord} SalesbudRecord */

const TOKEN_KEY = 'suri_desempenho_session';

export class HttpError extends Error {
  /** @param {number} status @param {string} message */
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

/**
 * @param {Object} opts
 * @param {string} opts.baseUrl
 * @param {() => string | null} opts.getIdToken   ID token do Google guardado pelo Hub.
 * @param {typeof fetch} [opts.fetchImpl]
 * @param {Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> | null} [opts.storage]
 * @returns {ScoresDataProvider}
 */
export function createHttpProvider({ baseUrl, getIdToken, fetchImpl = fetch, storage = globalThis.localStorage ?? null }) {
  if (!baseUrl) throw new Error('DATA_CONFIG.httpBaseUrl não configurado');
  const base = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  /** @type {string | null} */
  let token = storage?.getItem(TOKEN_KEY) ?? null;
  /** @type {Promise<string> | null} */
  let pending = null;

  async function newSession() {
    const idToken = getIdToken();
    if (!idToken) throw new HttpError(401, 'Entre no Hub com sua conta Google @rdstation.com para ver as notas reais.');
    const res = await fetchImpl(new URL('session', base), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id_token: idToken }),
    });
    if (!res.ok) throw new HttpError(res.status, res.status === 403 ? 'Seu e-mail não tem acesso ao painel.' : 'Sessão expirada: saia e entre de novo com Google.');
    const t = /** @type {{ token: string }} */ (await res.json()).token;
    storage?.setItem(TOKEN_KEY, t);
    return t;
  }

  async function session() {
    if (token) return token;
    pending ??= newSession().finally(() => { pending = null; });
    return (token = await pending);
  }

  /** @template T @param {string} path @param {Record<string, string>} [params] @param {boolean} [retried] @returns {Promise<T>} */
  async function get(path, params = {}, retried = false) {
    const url = new URL(path, base);
    for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
    const res = await fetchImpl(url, { headers: { Authorization: `Bearer ${await session()}` } });
    if (res.status === 401 && !retried) {
      token = null;
      storage?.removeItem(TOKEN_KEY);
      return get(path, params, true);
    }
    if (!res.ok) throw new HttpError(res.status, `Falha ao buscar notas (${res.status})`);
    return /** @type {Promise<T>} */ (res.json());
  }

  return {
    name: 'http',
    getViewer: () => get('viewer'),
    async listMeetings({ closerId, from, to }) {
      /** @type {SalesbudRecord[]} */
      const raw = await get('meetings', { closer: closerId, from: from.toISOString(), to: to.toISOString() });
      return raw.map((r) => mapSalesbudRecord(r, closerId));
    },
    async getTeamAverage({ from, to }) {
      /** @type {{ average: number | null }} */
      const r = await get('team-average', { from: from.toISOString(), to: to.toISOString() });
      return r.average;
    },
  };
}
