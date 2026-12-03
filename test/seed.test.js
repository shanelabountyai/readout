'use strict';
// Phase 3 seed (PHASE-3-PLAN exit criterion 2, D-081): fixtures/seed/ loaded into the simulator's fakes, with the
// intended timestamps HubSpot would not let an import set, reproduces E01's expected facts exactly. So the live
// page has a known answer to compare with, and docs/EVAL.md can say which live figures should differ and why.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const H = require('./harness');
const S = require('./simrun');
const sim = require('./n8n-sim');

const SEED = path.join(H.FIX, 'seed');
const seed = JSON.parse(fs.readFileSync(path.join(SEED, 'hubspot-seed.json'), 'utf8'));
const csv = (f) => fs.readFileSync(path.join(SEED, f), 'utf8').trimEnd().split('\n').map((l) => l.split(','));

// The seed as a portal would return it from GET /crm/v3/objects/...: new ids (HubSpot assigns them), and here
// the intended notes_last_updated and stage history (newest first), which only the simulator can have.
function asPages(s) {
  let id = 70001;
  const deals = s.deals.map((d) => {
    const n = String(id++);
    return {
      id: n,
      properties: { hs_object_id: n, closedate: null, ...d.properties, notes_last_updated: d.intended.notes_last_updated },
      propertiesWithHistory: { dealstage: d.intended.stageHistory.map((h) => ({ value: h.stage, timestamp: h.at, sourceType: 'IMPORT' })).reverse() },
      createdAt: d.properties.createdate, updatedAt: d.intended.notes_last_updated, archived: false,
    };
  });
  const contacts = s.contacts.map((c) => ({ id: String(id++), properties: { ...c.properties }, createdAt: c.properties.createdate, archived: false }));
  const tasks = s.tasks.map((t) => ({ id: String(id++), properties: { ...t.properties }, archived: false }));
  return { deals: [{ results: deals }], contacts: [{ results: contacts }], tasks: [{ results: tasks }] };
}

test('seed: E01 baseline as records without ids; synthetic only ([demo] deals and tasks, .example contacts)', () => {
  assert.strictEqual(seed.basedOn, 'E01');
  assert.strictEqual(seed.reportWeek, '2026-11-16');
  assert.ok(seed.note.join(' ').includes('Not verified'), 'the note says what an import cannot set');
  assert.deepStrictEqual([seed.deals.length, seed.contacts.length, seed.tasks.length], [39, 41, 4], '12 open + 6 won + 5 lost + 16 created deals; 41 contacts over five weeks; 4 tasks');
  const text = JSON.stringify(seed);
  assert.doesNotMatch(text, /"(id|hs_object_id)"\s*:/, 'no ids: HubSpot assigns them');
  for (const d of seed.deals) {
    assert.ok(d.properties.dealname.startsWith('[demo] '), d.properties.dealname);
    assert.strictEqual(d.properties.pipeline, 'default');
    assert.ok(d.intended.stageHistory.length >= 1 && d.intended.notes_last_updated, 'a creation entry and a last-activity time');
    assert.strictEqual(d.intended.stageHistory[d.intended.stageHistory.length - 1].stage, d.properties.dealstage, 'history ends in the current stage');
  }
  for (const c of seed.contacts) assert.match(c.properties.email, /^[a-z0-9.-]+@[a-z0-9]+\.example$/);
  for (const t of seed.tasks) assert.ok(t.properties.hs_task_subject.startsWith('[demo] '));
});

test('seed: weekly.csv is plain text week_start and whole dollars (no $ or commas to quote); definitions.csv is the header only', () => {
  const w = csv('weekly.csv');
  assert.deepStrictEqual(w[0], ['week_start', 'revenue_usd', 'cash_usd']);
  assert.deepStrictEqual(w.slice(1), [['2026-10-19', '40000', '120000'], ['2026-10-26', '44000', '118000'], ['2026-11-02', '38000', '121000'], ['2026-11-09', '42000', '119000'], ['2026-11-16', '46000', '123000']]);
  assert.deepStrictEqual(csv('definitions.csv'), [['key', 'label', 'unit']]);
});

test('seed → simulator fakes (fixed timestamps) → workflow.json reproduces E01\'s expected facts, flags, outcome and page exactly', async () => {
  const e = H.loadExpected('E01');
  const h = H.runWeek('E01');
  const fx = { ...asPages(seed), sheet: csv('weekly.csv'), definitions: csv('definitions.csv'), ledger: [H.loadWeek('E01').ledger[0]] };
  const { w, cfg } = S.testWorkflow();
  const env = sim.makeEnv(fx, cfg);
  const calls = [];
  env.model = S.recordedModel(H.loadRecorded('E01'), calls);
  const r = await sim.run(w, 'Manual', env, { now: '2026-11-23T16:00:00Z' });
  const compute = r.outputs.get('Compute')[0].json;
  assert.deepStrictEqual(Object.fromEntries(compute.facts.map((f) => [f.id, f.rendering])), e.facts, 'every E01 fact rendering');
  assert.deepStrictEqual(compute.flags, [], 'no flags');
  const runs = env.sheets[cfg.ledgerSheetId][cfg.ledgerTab];
  assert.strictEqual(runs.length, 2, 'header + one row');
  assert.deepStrictEqual(runs[1].slice(1, 8), ['2026-11-16', 'done', '', '', 'doc-1', 'draft-1', 'created']);
  assert.strictEqual(calls.length, 1, 'one model call');
  assert.strictEqual(env.drive.get('doc-1').html, h.docHtml, 'the same page the E01 golden week renders');
  for (const l of env.log) if (l.host === 'api.hubapi.com') assert.strictEqual(l.method, 'GET');
});
