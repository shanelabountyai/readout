'use strict';
// Phase 3: the four known gaps from the Phase 2 review (D-079, PHASE-3-PLAN item 6). Behaviour is NOT changed
// (Shane decides, D-082 to D-085); where a test can, it pins TODAY's behaviour so a later fix shows up as a
// deliberate test change. These tests describe gaps; they are not claims that the behaviour is right.
const test = require('node:test');
const assert = require('node:assert');
const S = require('./simrun');
const sim = require('./n8n-sim');
const steps = require('../src/steps');
const ledger = require('../src/ledger');
const H = require('./harness');

const LATER = '2026-11-23T17:00:00Z';

test('gap 1 (D-082): a crash in a Code node of the main execution leaves no ledger or errors row there; the error path writes them only if n8n runs it', async () => {
  // The live-check recipe in docs/LIVE-CHECKLIST.md: `thresholds: null` in config crashes Compute after the reads,
  // before the model call, the Doc and the draft.
  const first = await S.runSim('E01').then((s) => s.env);
  await assert.rejects(S.runSim('E01', { env: first, cfg: { thresholds: null } }), (e) => e.node === 'Compute' && !e.order.includes('Anthropic'));
  assert.strictEqual(first.sheets['test-sheet-ledger'].runs.length, 2, 'the crashed run appended nothing (header + the first run only)');
  assert.strictEqual(first.sheets['test-sheet-ledger'].errors.length, 1, 'no errors row from the main execution');
  // What the error execution writes when n8n does run it (whether it does on a manual run is not verified).
  const err = await S.runSim('E01', { cfg: { thresholds: null }, trigger: 'Error Trigger', triggerItems: sim.errorTriggerItems(S.WF, 'Compute') });
  assert.deepStrictEqual(err.ledgerRows.map((r) => r.slice(2, 8)), [['failed', 'unknown_error', '', '', '', '']]);
  assert.deepStrictEqual(err.errorRows.map((r) => r.slice(2)), [['Compute', 'unknown_error']]);
});

test('gap 1 (D-082): a timezone that is not a real zone crashes the error path too, so it is not a usable live check', async () => {
  await assert.rejects(S.runSim('E01', { cfg: { timezone: 'Not/AZone' } }), (e) => e.node === 'Plan');
  await assert.rejects(S.runSim('E01', { cfg: { timezone: 'Not/AZone' }, trigger: 'Error Trigger', triggerItems: sim.errorTriggerItems(S.WF, 'Plan') }), (e) => e.node === 'Error row');
});

test('gap 2 (D-083): Update Doc asks nothing about the trash; any 2xx update keeps the id ("updated"), so a trashed Doc is not recreated', () => {
  const node = S.WF.nodes.find((n) => n.name === 'Update Doc');
  assert.doesNotMatch(node.parameters.url, /trashed|fields=/);
  assert.deepStrictEqual(steps.docOutcome({ priorDocId: 'doc-1', updated: { statusCode: 200, body: { id: 'doc-1', trashed: true } } }), { ok: true, docId: 'doc-1', action: 'update' });
});

test('gap 3 (D-084): a ledger append that fails 3 times after the creates loses the new ids; the next run creates a second Doc and draft', async () => {
  const first = await S.runSim('E01', { failures: { ledgerAppend: 3 } });
  assert.strictEqual(first.ledgerRows.length, 0);
  assert.deepStrictEqual(first.errorRows.map((r) => r.slice(2)), [['Append ledger', 'sheet_error']]);
  const second = await S.runSim('E01', { env: first.env, runAt: LATER });
  assert.deepStrictEqual(second.ledgerRows[0].slice(5, 8), ['doc-2', 'draft-2', 'created']);
  assert.deepStrictEqual([first.env.drive.size, first.env.gmail.size], [2, 2], 'two Docs and two drafts for one week (AC-11 broken in this case)');
});

test('gap 4 (D-085): an id with no digit is refused by the ledger, so Record crashes after the Doc and draft were written', async () => {
  const noDigit = 'AbCdEfGhIjKlMnOpQrStUvWxYzAbCdEfGhIjKlMnOpQr'; // 44 characters, the length of a typical Drive id, no digit
  assert.throws(() => ledger.buildRow({ ...validRow(), doc_id: noDigit }), /refused value for doc_id/);
  const { w, cfg } = S.testWorkflow();
  const env = sim.makeEnv(H.loadWeek('E01'), cfg, { idFor: { doc: () => noDigit } });
  env.model = S.recordedModel(H.loadRecorded('E01'), []);
  await assert.rejects(sim.run(w, 'Manual', env, { now: '2026-11-23T16:00:00Z' }), (e) => e.node === 'Record');
  assert.ok(env.drive.has(noDigit), 'the Doc exists');
  assert.strictEqual(env.gmail.size, 1, 'the draft exists');
  assert.strictEqual(env.sheets['test-sheet-ledger'].runs.length, 1, 'no ledger row (header only)');
  assert.strictEqual(env.sheets['test-sheet-ledger'].errors.length, 1, 'no errors row (header only)');
});

function validRow() {
  return { run_id: 'run-20261123160000', week_start: '2026-11-16', status: 'done', reason: '', flags: '', doc_id: 'doc-1', draft_id: 'draft-1', draft_state: 'created', prompt_version: 'narrate-v0.1', model: 'claude-sonnet-5-5', model_calls: 1, input_tokens: 0, output_tokens: 0, cost_usd: '', runtime_s: 0, run_at: '2026-11-23T16:00:00Z' };
}
