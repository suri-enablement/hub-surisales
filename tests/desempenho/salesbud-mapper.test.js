// @ts-check
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mapSalesbudRecord } from '../../desempenho/data/salesbud-mapper.js';

test('meeting avaliada pela IA', () => {
  const m = mapSalesbudRecord({
    id: 'mtg_1', object: 'meeting', title: 'Fechamento Loja X', meeting_at: '2026-11-10T14:00:00Z', duration_seconds: 1830,
    no_show: false, owner: { email: 'ana@rdstation.com' }, accounts: [{ name: 'Loja X' }],
    overall_evaluation: { status: 'completed', score: 8, justification: 'Boa call' },
  }, 'ana@rdstation.com');
  assert.equal(m.closerId, 'ana@rdstation.com');
  assert.equal(m.kind, 'meeting');
  assert.equal(m.durationMin, 31);
  assert.equal(m.company, 'Loja X');
  assert.equal(m.score, 8);
  assert.equal(m.justification, 'Boa call');
});

test('call sem conta e ainda em processamento', () => {
  const m = mapSalesbudRecord({
    id: 'call_1', object: 'call', meeting_at: '2026-11-10T14:00:00Z',
    participants: [{ phone: '+5511999990000' }], overall_evaluation: { status: 'processing', score: null },
  }, 'x');
  assert.equal(m.kind, 'call');
  assert.equal(m.company, '+5511999990000');
  assert.equal(m.score, null);
  assert.equal(m.evaluationStatus, 'processing');
});

test('no-show e sem avaliação', () => {
  const m = mapSalesbudRecord({ id: 'mtg_2', object: 'meeting', meeting_at: '2026-11-10T14:00:00Z', no_show: true, overall_evaluation: null }, 'x');
  assert.equal(m.noShow, true);
  assert.equal(m.score, null);
  assert.equal(m.evaluationStatus, 'not_started');
});
