// @ts-check
/**
 * Insights em linguagem natural a partir das métricas já calculadas.
 * Cada regra é independente; o painel mostra as mais relevantes (até `limit`).
 */
import { TARGET_SCORE } from './config.js';
import { GRANULARITY_LABELS } from './periods.js';
import { fmtScore, fmtDelta, plural } from './format.js';

/** @typedef {import('./types.js').Insight} Insight */
/** @typedef {import('./types.js').KpiSummary} KpiSummary */
/** @typedef {import('./types.js').Bucket} Bucket */
/** @typedef {import('./types.js').ScoredMeeting} ScoredMeeting */
/** @typedef {import('./types.js').Period} Period */

/**
 * @typedef {Object} InsightInput
 * @property {Period} period
 * @property {KpiSummary} kpis
 * @property {Bucket[]} trend
 * @property {number | null} slope
 * @property {number} streak
 * @property {ScoredMeeting[]} meetings       Reuniões do período.
 * @property {number | null} teamAverage
 * @property {number} [target]
 * @property {number} [limit]
 */

/** @param {InsightInput} input @returns {Insight[]} */
export function buildInsights(input) {
  const { period, kpis, slope, streak, meetings, teamAverage } = input;
  const target = input.target ?? TARGET_SCORE;
  const limit = input.limit ?? 4;
  const g = GRANULARITY_LABELS[period.granularity];
  /** @type {(Insight & { weight: number })[]} */
  const out = [];

  if (kpis.evaluated === 0) return [];

  // 1. Evolução vs. período anterior
  if (kpis.delta !== null && Math.abs(kpis.delta) >= 0.2) {
    const up = kpis.delta > 0;
    out.push({
      id: 'delta', weight: 9 + Math.abs(kpis.delta),
      tone: up ? 'positive' : 'negative',
      title: up ? `Você evoluiu ${fmtDelta(kpis.delta)} pts` : `Sua média caiu ${fmtDelta(kpis.delta)} pts`,
      body: up
        ? `Média de ${fmtScore(kpis.average)} contra ${fmtScore(kpis.previousAverage)} n${g.article} ${g.previous}. Continue repetindo o que funcionou.`
        : `Média de ${fmtScore(kpis.average)} contra ${fmtScore(kpis.previousAverage)} n${g.article} ${g.previous}. Vale revisar as reuniões abaixo da meta.`,
    });
  }

  // 2. Sequência na meta
  if (streak >= 3) {
    out.push({
      id: 'streak', weight: 7 + streak / 2, tone: 'positive',
      title: `${plural(streak, 'reunião seguida', 'reuniões seguidas')} na meta`,
      body: `Suas últimas ${streak} reuniões avaliadas ficaram com nota ${fmtScore(target)} ou mais.`,
    });
  }

  // 3. Tendência dentro do período
  if (slope !== null && Math.abs(slope) >= 0.08) {
    out.push({
      id: 'trend', weight: 5 + Math.abs(slope) * 10,
      tone: slope > 0 ? 'positive' : 'negative',
      title: slope > 0 ? 'Curva de evolução em alta' : 'Curva em queda neste período',
      body: slope > 0
        ? `Suas notas vêm subindo ao longo d${g.article} ${g.unit}: em média ${fmtDelta(slope)} pt a cada ponto do gráfico.`
        : `As notas recuaram ao longo d${g.article} ${g.unit} (${fmtDelta(slope)} pt por ponto do gráfico). Identifique o que mudou nas últimas calls.`,
    });
  }

  // 4. Comparação com o time
  if (teamAverage !== null && kpis.average !== null) {
    const gap = kpis.average - teamAverage;
    if (Math.abs(gap) >= 0.2) {
      out.push({
        id: 'team', weight: 5, tone: gap > 0 ? 'positive' : 'neutral',
        title: gap > 0 ? `${fmtDelta(gap)} pts acima da média do time` : `${fmtDelta(gap)} pts em relação à média do time`,
        body: `A média do time n${g.article} ${g.unit} é ${fmtScore(teamAverage)}.`,
      });
    }
  }

  // 5. Melhor reunião
  const best = meetings
    .filter((m) => m.score !== null)
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))[0];
  if (best && (best.score ?? 0) >= 9) {
    out.push({
      id: 'best', weight: 3, tone: 'positive',
      title: `Melhor call: ${best.company}`,
      body: `Nota ${fmtScore(best.score)}. Ouça de novo para entender o que você fez diferente.`,
    });
  }

  // 6. Reuniões ainda sem nota da IA
  if (kpis.pending > 0) {
    out.push({
      id: 'pending', weight: 2, tone: 'neutral',
      title: `${plural(kpis.pending, 'reunião aguarda', 'reuniões aguardam')} a nota da IA`,
      body: 'A Salesbud ainda está processando. Elas entram na média assim que forem avaliadas.',
    });
  }

  return out
    .sort((a, b) => b.weight - a.weight)
    .slice(0, limit)
    .map(({ weight, ...rest }) => rest);
}
