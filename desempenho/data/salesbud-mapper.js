// @ts-check
/**
 * Salesbud (API pública v1) → modelo do painel.
 * Docs: https://docs.salesbud.com.br/ — GET /v1/meetings e GET /v1/calls.
 * A nota é overall_evaluation.score (0–10, IA). Funções puras e testadas.
 */

/** @typedef {import('../lib/types.js').Meeting} Meeting */
/** @typedef {import('../lib/types.js').EvaluationStatus} EvaluationStatus */

/**
 * Registro de /v1/meetings ou /v1/calls (só os campos usados).
 * @typedef {Object} SalesbudRecord
 * @property {string} id
 * @property {'meeting' | 'call'} object
 * @property {string | null} [title]
 * @property {string} meeting_at
 * @property {number | null} [duration_seconds]
 * @property {boolean} [no_show]
 * @property {{ email?: string | null } | null} [owner]
 * @property {Array<{ name?: string | null }>} [accounts]
 * @property {Array<{ display_name?: string | null, email?: string | null, phone?: string | null }>} [participants]
 * @property {{ status?: EvaluationStatus, score?: number | null, justification?: string | null } | null} [overall_evaluation]
 */

/** @param {SalesbudRecord} r */
function companyOf(r) {
  const account = r.accounts?.find((a) => a.name)?.name;
  if (account) return account;
  const ownerEmail = r.owner?.email?.toLowerCase();
  const other = r.participants?.find((p) => (p.email ?? '').toLowerCase() !== ownerEmail && (p.display_name || p.phone));
  return other?.display_name || other?.phone || r.title || 'Sem conta vinculada';
}

/**
 * @param {SalesbudRecord} r
 * @param {string} closerId  Closer consultado (o proxy busca por todos os e-mails dele).
 * @returns {Meeting}
 */
export function mapSalesbudRecord(r, closerId) {
  const ev = r.overall_evaluation ?? null;
  const status = ev?.status ?? 'not_started';
  const score = status === 'completed' && typeof ev?.score === 'number' ? Math.max(0, Math.min(10, ev.score)) : null;
  return {
    id: r.id,
    closerId,
    kind: r.object === 'call' ? 'call' : 'meeting',
    date: new Date(r.meeting_at).toISOString(),
    noShow: !!r.no_show,
    title: r.title || (r.object === 'call' ? 'Ligação' : 'Reunião'),
    company: companyOf(r),
    durationMin: Math.round((r.duration_seconds ?? 0) / 60),
    score,
    evaluationStatus: status,
    justification: ev?.justification || null,
  };
}
