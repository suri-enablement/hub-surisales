// @ts-check
/**
 * Painel de Desempenho do Closer · modelo de dados.
 * A nota é a avaliação da IA da Salesbud (overall_evaluation.score, 0–10).
 * Arquivo só de tipos (JSDoc).
 */

/**
 * @typedef {Object} Closer
 * @property {string} id          E-mail principal (minúsculo).
 * @property {string} name
 * @property {string} email
 * @property {string[]} [aliases] Outros e-mails da mesma pessoa (ex.: @suri.ai antigo).
 */

/** @typedef {'not_started' | 'processing' | 'completed' | 'failed'} EvaluationStatus */

/**
 * Reunião (meeting do bot) ou ligação (call VoIP) concluída.
 * @typedef {Object} Meeting
 * @property {string} id
 * @property {string} closerId
 * @property {'meeting' | 'call'} kind
 * @property {string} date               ISO 8601.
 * @property {boolean} noShow
 * @property {string} title
 * @property {string} company            Conta vinculada, ou o contato quando não há conta.
 * @property {number} durationMin
 * @property {number | null} score       Nota da IA (0–10); null enquanto não avaliada.
 * @property {EvaluationStatus} evaluationStatus
 * @property {string | null} justification
 */

/** @typedef {Meeting} ScoredMeeting */

/** @typedef {'week' | 'month' | 'quarter' | 'year'} Granularity */

/**
 * @typedef {Object} Period
 * @property {Granularity} granularity
 * @property {Date} start
 * @property {Date} end
 * @property {string} label
 * @property {string} shortLabel
 */

/**
 * @typedef {Object} Bucket
 * @property {Date} start
 * @property {Date} end
 * @property {string} label
 * @property {string} longLabel
 * @property {number | null} average
 * @property {number} count
 * @property {boolean} future
 */

/**
 * @typedef {Object} KpiSummary
 * @property {number | null} average
 * @property {number | null} previousAverage
 * @property {number | null} delta
 * @property {number | null} deltaPct
 * @property {number} held               Reuniões realizadas (sem no-show).
 * @property {number} evaluated          Realizadas com nota.
 * @property {number} pending            Realizadas ainda sem nota.
 * @property {number} noShows
 * @property {number | null} coverage
 * @property {number} onTarget
 * @property {number | null} targetRate
 * @property {number | null} previousTargetRate
 */

/**
 * @typedef {Object} DistributionBand
 * @property {string} key
 * @property {string} label
 * @property {number} min
 * @property {number} max
 * @property {number} count
 * @property {number} share
 */

/**
 * @typedef {Object} QuarterStat
 * @property {string} label
 * @property {Period} period
 * @property {number | null} average
 * @property {number} count
 * @property {boolean} current
 * @property {boolean} future
 */

/** @typedef {'positive' | 'negative' | 'neutral' | 'tip'} InsightTone */

/**
 * @typedef {Object} Insight
 * @property {string} id
 * @property {InsightTone} tone
 * @property {string} title
 * @property {string} body
 */

/**
 * @typedef {Object} Level
 * @property {string} key
 * @property {string} name
 * @property {number} min
 * @property {string} emoji
 */

/**
 * @typedef {Object} LevelProgress
 * @property {Level} current
 * @property {Level | null} next
 * @property {number} progress
 * @property {number | null} missing
 */

/**
 * @typedef {Object} DashboardData
 * @property {Closer} closer
 * @property {Period} period
 * @property {Period} previousPeriod
 * @property {KpiSummary} kpis
 * @property {Bucket[]} trend
 * @property {DistributionBand[]} distribution
 * @property {QuarterStat[]} quarters
 * @property {Meeting[]} recent
 * @property {Insight[]} insights
 * @property {LevelProgress | null} level
 * @property {number | null} teamAverage
 * @property {number} streak
 * @property {number[]} sparkline
 */

/**
 * @typedef {Object} MeetingQuery
 * @property {string} closerId
 * @property {Date} from
 * @property {Date} to
 */

/**
 * Contrato da camada de dados (mock ou proxy da Salesbud).
 * @typedef {Object} ScoresDataProvider
 * @property {string} name
 * @property {(email: string) => Promise<{ me: Closer | null, closers: Closer[] }>} getViewer
 *   Quem está logado e quais closers pode ver (gestor: todos; closer: só ele).
 * @property {(query: MeetingQuery) => Promise<Meeting[]>} listMeetings
 * @property {(range: { from: Date, to: Date }) => Promise<number | null>} getTeamAverage
 */

export {};
