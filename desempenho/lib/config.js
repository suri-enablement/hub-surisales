// @ts-check
/** Configuração do Painel de Desempenho. */

/** @typedef {import('./types.js').Level} Level */

/** Nota mínima considerada "na meta" (escala da IA: 0–10). */
export const TARGET_SCORE = 8;

export const SCORE_MAX = 10;

/** Faixas da distribuição (min inclusivo, max exclusivo; a última inclui o 10). */
export const SCORE_BANDS = Object.freeze([
  { key: 'low', label: 'Abaixo de 6', min: 0, max: 6 },
  { key: 'mid', label: '6 a 7', min: 6, max: 8 },
  { key: 'good', label: '8', min: 8, max: 9 },
  { key: 'top', label: '9 a 10', min: 9, max: 10 },
]);

/** @type {ReadonlyArray<Level>} */
export const LEVELS = Object.freeze([
  { key: 'bronze', name: 'Bronze', min: 0, emoji: '🥉' },
  { key: 'prata', name: 'Prata', min: 7, emoji: '🥈' },
  { key: 'ouro', name: 'Ouro', min: 8, emoji: '🥇' },
  { key: 'diamante', name: 'Diamante', min: 9, emoji: '💎' },
]);

/**
 * Fonte de dados.
 * - 'mock': dados fictícios (demonstração);
 * - 'http': proxy da Salesbud (proxy/salesbud-worker.js). A lista de closers da Suri
 *   e os gestores ficam no proxy, não aqui (o Hub é público).
 * @type {{ source: 'mock' | 'http', httpBaseUrl: string, mockLatencyMs: number }}
 */
export const DATA_CONFIG = Object.freeze({
  source: 'mock',
  /** URL do proxy publicado, ex.: 'https://suri-salesbud.<conta>.workers.dev' */
  httpBaseUrl: '',
  mockLatencyMs: 450,
});

export const RECENT_PAGE_SIZE = 8;
