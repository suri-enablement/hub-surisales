// @ts-check
/**
 * Provider de DEMONSTRAÇÃO: reuniões e notas da IA fictícias, determinísticas
 * (mesma semente = mesmos dados) e relativas a hoje. Nenhum dado aqui é real.
 */
import { mean } from '../lib/metrics.js';

/** @typedef {import('../lib/types.js').Closer} Closer */
/** @typedef {import('../lib/types.js').Meeting} Meeting */
/** @typedef {import('../lib/types.js').ScoresDataProvider} ScoresDataProvider */

/** PRNG pequeno e determinístico. @param {number} seed */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** @param {string} s */
function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

/**
 * Perfil de desempenho fictício de um closer.
 * @typedef {Object} Profile
 * @property {number} from          Nota-base no início do histórico.
 * @property {number} to            Nota-base hoje.
 * @property {number} noise
 * @property {number} [startMonthsAgo]
 * @property {number} [dip]         Queda recente (últimas semanas).
 */

/** @type {Array<Closer & { profile: Profile }>} */
const CLOSERS = [
  { id: 'ana.rocha@rdstation.com', name: 'Ana Beatriz Rocha', email: 'ana.rocha@rdstation.com', profile: { from: 7.4, to: 8.8, noise: 0.7 } },
  { id: 'bruno.carvalho@rdstation.com', name: 'Bruno Carvalho', email: 'bruno.carvalho@rdstation.com', profile: { from: 6.6, to: 8.1, noise: 0.9 } },
  { id: 'camila.nunes@rdstation.com', name: 'Camila Nunes', email: 'camila.nunes@rdstation.com', profile: { from: 8.7, to: 9.1, noise: 0.5 } },
  { id: 'diego.martins@rdstation.com', name: 'Diego Martins', email: 'diego.martins@rdstation.com', profile: { from: 8.2, to: 7.9, noise: 0.8, dip: 0.8 } },
  { id: 'eduarda.lima@rdstation.com', name: 'Eduarda Lima', email: 'eduarda.lima@rdstation.com', profile: { from: 6.2, to: 7.8, noise: 0.9, startMonthsAgo: 5 } },
];

/** Perfil de "você" quando o e-mail logado não é um dos fictícios. */
const ME_PROFILE = /** @type {Profile} */ ({ from: 7.1, to: 8.7, noise: 0.75 });

const COMPANIES = ['Casa Aurora Decor', 'Vila Verde Hortifruti', 'Bella Pele Cosméticos', 'Moda Raízes', 'PetMais Store',
  'Grão Nobre Cafés', 'Ponto Tech Eletrônicos', 'Doce Ateliê', 'Fit Nutri Suplementos', 'Lar & Cia Móveis',
  'Ótica Horizonte', 'Mundo Kids Brinquedos', 'Sabor da Serra Empórios', 'Studio Ritmo Academia', 'Brisa Calçados',
  'Clínica Sorriso Pleno', 'AutoCenter Rota 9', 'Floricultura Jardim Azul', 'Livraria Entrelinhas', 'Joias Lumière',
  'Farmácia Vida Leve', 'Imobiliária Porto Novo', 'Escola Saber+', 'Cervejaria Vale Alto', 'Pizzaria Forno Antigo',
  'Agro Campo Forte', 'Bike Trilha Shop', 'Atelier Linho & Algodão', 'Beleza Natural Spa', 'Construmax Materiais'];

const GOOD = [
  'Diagnóstico bem explorado: quantificou a dor do lead.', 'Apresentação conectada às dores levantadas.',
  'Contornou a objeção de preço com ROI.', 'Fechou com próximo passo e data definidos.', 'Abertura segura, com agenda alinhada.',
];
const BAD = [
  'Faltou aprofundar o impacto financeiro do problema.', 'Demo longa: priorize os recursos que resolvem a dor.',
  'Respondeu a objeção cedo demais, sem investigar.', 'Saiu sem próximo passo concreto.', 'Não confirmou quem decide junto com o lead.',
];

/**
 * Gera todas as reuniões de um closer.
 * @param {string} closerId
 * @param {Profile} profile
 * @param {Date} now
 * @returns {Meeting[]}
 */
export function generateMeetings(closerId, profile, now) {
  const rand = mulberry32(hash(closerId));
  const gauss = () => (rand() + rand() + rand() + rand() - 2) / 0.58;
  const pick = /** @template T @param {T[]} arr @returns {T} */ (arr) => arr[Math.floor(rand() * arr.length)];

  const start = profile.startMonthsAgo
    ? new Date(now.getFullYear(), now.getMonth() - profile.startMonthsAgo, 1)
    : new Date(now.getFullYear() - 1, 0, 1);
  const span = now.getTime() - start.getTime();
  /** @type {Meeting[]} */
  const out = [];
  let seq = 0;

  for (let day = new Date(start); day <= now; day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1)) {
    const dow = day.getDay();
    if (dow === 0 || dow === 6) continue;
    const perDay = rand() < 0.18 ? 0 : 1 + Math.floor(rand() * 3);
    const hours = [9, 10, 11, 14, 15, 16, 17].sort(() => rand() - 0.5).slice(0, perDay).sort((a, b) => a - b);

    for (const h of hours) {
      const date = new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, rand() < 0.5 ? 0 : 30);
      if (date > now) continue;
      seq++;
      const progress = span > 0 ? (date.getTime() - start.getTime()) / span : 1;
      const daysAgo = (now.getTime() - date.getTime()) / 86400000;
      const dip = profile.dip && daysAgo < 45 ? -profile.dip * (1 - daysAgo / 45) : 0;
      const seasonal = Math.sin(progress * Math.PI * 5) * 0.18;
      const base = profile.from + (profile.to - profile.from) * Math.sqrt(progress) + seasonal + dip + gauss() * profile.noise;

      const noShow = rand() < 0.07;
      const kind = rand() < 0.15 ? 'call' : 'meeting';
      const failed = !noShow && rand() < 0.04;
      const processing = !noShow && !failed && daysAgo < 0.1;
      const score = noShow || failed || processing ? null : Math.max(0, Math.min(10, Math.round(base)));
      out.push({
        id: `mock_${closerId}_${seq}`,
        closerId,
        kind,
        date: date.toISOString(),
        noShow,
        title: kind === 'call' ? 'Ligação de fechamento' : 'Reunião de fechamento',
        company: pick(COMPANIES),
        durationMin: noShow ? 0 : kind === 'call' ? 8 + Math.floor(rand() * 15) : 25 + Math.floor(rand() * 35),
        score,
        evaluationStatus: noShow ? 'not_started' : failed ? 'failed' : processing ? 'processing' : 'completed',
        justification: score === null ? null : `${pick(GOOD)} ${pick(BAD)}`,
      });
    }
  }
  return out;
}

/** "seu.email@rdstation.com" → "Seu Email" @param {string} email */
function nameFromEmail(email) {
  return email.split('@')[0].split(/[._-]+/).filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') || 'Você';
}

/**
 * @param {Object} [opts]
 * @param {() => Date} [opts.now]
 * @param {number} [opts.latencyMs]
 * @param {'normal' | 'vazio' | 'erro'} [opts.scenario]
 * @param {string} [opts.currentEmail]   E-mail logado (vira "você" na lista).
 * @returns {ScoresDataProvider}
 */
export function createMockProvider(opts = {}) {
  const now = opts.now ?? (() => new Date());
  const latency = opts.latencyMs ?? 0;
  const scenario = opts.scenario ?? 'normal';
  const email = (opts.currentEmail ?? '').toLowerCase();
  const known = CLOSERS.find((c) => c.email === email);

  /** @type {Array<Closer & { profile: Profile }>} */
  const roster = known || !email ? CLOSERS : [{ id: email, name: nameFromEmail(email), email, profile: ME_PROFILE }, ...CLOSERS];

  /** @type {Map<string, Meeting[]>} */
  const generated = new Map();
  /** @param {Closer & { profile: Profile }} c */
  const meetingsOf = (c) => {
    let list = generated.get(c.id);
    if (!list) { list = generateMeetings(c.id, c.profile, now()); generated.set(c.id, list); }
    return list;
  };
  /** @param {Meeting} m @param {Date} from @param {Date} to */
  const inside = (m, from, to) => { const d = new Date(m.date); return d >= from && d < to; };

  /** @template T @param {() => T} fn @returns {Promise<T>} */
  const delay = (fn) => new Promise((resolve, reject) => {
    setTimeout(() => { try { resolve(fn()); } catch (e) { reject(e); } }, latency);
  });

  /** @param {Closer & { profile: Profile }} c @returns {Closer} */
  const publicCloser = ({ profile, ...c }) => c;

  return {
    name: 'mock',
    // Na demo todo mundo vê como gestor, para mostrar o seletor de closer.
    getViewer: (e) => delay(() => ({
      me: publicCloser(roster.find((x) => x.email === e.toLowerCase()) ?? roster[0]),
      closers: roster.map(publicCloser),
    })),
    listMeetings: ({ closerId, from, to }) => delay(() => {
      if (scenario === 'erro') throw new Error('Não foi possível conectar à Salesbud (simulação).');
      if (scenario === 'vazio') return [];
      const c = roster.find((x) => x.id === closerId);
      return c ? meetingsOf(c).filter((m) => inside(m, from, to)) : [];
    }),
    getTeamAverage: ({ from, to }) => delay(() => {
      if (scenario !== 'normal') return null;
      return mean(roster.flatMap(meetingsOf).filter((m) => !m.noShow && inside(m, from, to)).map((m) => m.score));
    }),
  };
}
