// @ts-check
/** Fábricas de dados de teste. */

/** @typedef {import('../../desempenho/lib/types.js').Meeting} Meeting */

let seq = 0;
/** @param {Partial<Meeting>} o @returns {Meeting} */
export function meeting(o = {}) {
  const score = o.score ?? null;
  return {
    id: `m${++seq}`,
    closerId: 'c1',
    kind: 'meeting',
    date: '2026-11-10T14:00:00',
    noShow: false,
    title: 'Reunião',
    company: 'Empresa',
    durationMin: 30,
    score,
    evaluationStatus: score === null ? 'processing' : 'completed',
    justification: score === null ? null : 'ok',
    ...o,
  };
}
