'use strict';
// Phase 3: the four known gaps from the Phase 2 review (D-079, PHASE-3-PLAN item 6), pinned so a fix shows up as a
// deliberate test change. Shane answered them on 2026-12-07 (D-098 to D-102): gaps 1 and 3 are unchanged and still
// pinned as gaps; gaps 2 and 4 are fixed (D-099, D-101), and their tests now assert the fixed behaviour, replacing
// the gap pins in the same change (stated behaviour change, not a weakened test).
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

test('gap 2 fixed (D-099): Update Doc asks for fields=id,trashed and a trashed Doc takes the recreate path like a 404', () => {
  const node = S.WF.nodes.find((n) => n.name === 'Update Doc');
  assert.match(node.parameters.url, /&fields=id,trashed/);
  const gone = S.WF.nodes.find((n) => n.name === 'Doc gone?').parameters.conditions.conditions[0].leftValue;
  assert.match(gone, /statusCode === 404/);
  assert.match(gone, /trashed === true/);
  // The pure step agrees: a trashed 2xx is not an update; with the Create Doc output it is a recreate.
  const trashed = { statusCode: 200, body: { id: 'doc-1', trashed: true } };
  assert.strictEqual(steps.docTrashed(trashed), true);
  assert.deepStrictEqual(steps.docOutcome({ priorDocId: 'doc-1', updated: trashed }), { ok: false, docId: '', failure: { reason: 'drive_error', node: 'Update Doc' } });
  assert.deepStrictEqual(steps.docOutcome({ priorDocId: 'doc-1', updated: trashed, created: { id: 'doc-2' } }), { ok: true, docId: 'doc-2', action: 'recreate' });
  assert.deepStrictEqual(steps.docOutcome({ priorDocId: 'doc-1', updated: { statusCode: 200, body: { id: 'doc-1', trashed: false } } }), { ok: true, docId: 'doc-1', action: 'update' });
});

test('gap 2 fixed (D-099), simulated: a Doc moved to the trash is recreated in Pulse on the next run; the draft is updated, not recreated', async () => {
  const first = await S.runSim('E01');
  first.env.drive.get('doc-1').trashed = true;
  const second = await S.runSim('E01', { env: first.env, runAt: LATER });
  assert.deepStrictEqual(second.ledgerRows[0].slice(2, 8), ['done', '', '', 'doc-2', 'draft-1', 'updated']);
  assert.deepStrictEqual(first.env.drive.get('doc-2').parents, [S.testWorkflow().cfg.pulseFolderId]);
  const third = await S.runSim('E01', { env: first.env, runAt: '2026-11-23T18:00:00Z' });
  assert.deepStrictEqual(third.ledgerRows[0].slice(5, 8), ['doc-2', 'draft-1', 'updated'], 'the run after updates the new Doc');
  assert.strictEqual(first.env.drive.size, 2, 'the trashed Doc and its replacement; no third Doc');
});

test('gap 3 (D-084): a ledger append that fails 3 times after the creates loses the new ids; the next run creates a second Doc and draft', async () => {
  const first = await S.runSim('E01', { failures: { ledgerAppend: 3 } });
  assert.strictEqual(first.ledgerRows.length, 0);
  assert.deepStrictEqual(first.errorRows.map((r) => r.slice(2)), [['Append ledger', 'sheet_error']]);
  const second = await S.runSim('E01', { env: first.env, runAt: LATER });
  assert.deepStrictEqual(second.ledgerRows[0].slice(5, 8), ['doc-2', 'draft-2', 'created']);
  assert.deepStrictEqual([first.env.drive.size, first.env.gmail.size], [2, 2], 'two Docs and two drafts for one week (AC-11 broken in this case)');
});

test('gap 4 fixed (D-101): a long id with no digit is accepted for doc_id and draft_id; short words are still refused', () => {
  const noDigit = 'AbCdEfGhIjKlMnOpQrStUvWxYzAbCdEfGhIjKlMnOpQr'; // 44 characters, the length of a typical Drive id, no digit
  assert.doesNotThrow(() => ledger.buildRow({ ...validRow(), doc_id: noDigit, draft_id: noDigit }));
  assert.doesNotThrow(() => ledger.buildRow({ ...validRow(), doc_id: 'A'.repeat(20) }), '20 characters is the lower bound');
  assert.doesNotThrow(() => ledger.buildRow({ ...validRow(), doc_id: 'a1' }), 'an id with a digit is still accepted as before');
  for (const bad of ['Bluewater', 'A'.repeat(19), 'A'.repeat(129), 'Bluewater fleet reporting', '$46,000', 'owner@tallgrassadvisory.example']) {
    assert.throws(() => ledger.buildRow({ ...validRow(), doc_id: bad }), /refused value for doc_id/, bad);
    assert.throws(() => ledger.buildRow({ ...validRow(), draft_id: bad }), /refused value for draft_id/, bad);
  }
});

test('gap 4 fixed (D-101), simulated: a digit-free Drive id no longer crashes Record; the run writes its ledger row and the next run updates that Doc', async () => {
  const noDigit = 'AbCdEfGhIjKlMnOpQrStUvWxYzAbCdEfGhIjKlMnOpQr';
  const { w, cfg } = S.testWorkflow();
  const env = sim.makeEnv(H.loadWeek('E01'), cfg, { idFor: { doc: () => noDigit } });
  env.model = S.recordedModel(H.loadRecorded('E01'), []);
  await sim.run(w, 'Manual', env, { now: '2026-11-23T16:00:00Z' });
  const runs = env.sheets['test-sheet-ledger'].runs;
  assert.strictEqual(runs.length, 2, 'header + one ledger row');
  assert.deepStrictEqual(runs[1].slice(2, 8), ['done', '', '', noDigit, 'draft-1', 'created']);
  assert.strictEqual(env.sheets['test-sheet-ledger'].errors.length, 1, 'no errors row (header only)');
  await sim.run(w, 'Manual', env, { now: LATER });
  assert.deepStrictEqual(runs[2].slice(5, 8), [noDigit, 'draft-1', 'updated'], 'the next run updates the same Doc and draft');
  assert.strictEqual(env.drive.size, 1, 'one Doc for the week');
});

function validRow() {
  return { run_id: 'run-20261123160000', week_start: '2026-11-16', status: 'done', reason: '', flags: '', doc_id: 'doc-1', draft_id: 'draft-1', draft_state: 'created', prompt_version: 'narrate-v0.1', model: 'claude-sonnet-5-5', model_calls: 1, input_tokens: 0, output_tokens: 0, cost_usd: '', runtime_s: 0, run_at: '2026-11-23T16:00:00Z' };
}
