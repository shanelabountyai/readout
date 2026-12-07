# Next

**Parked by Shane on 2026-12-07: the live run.** readout is **not live**: not deployed, not imported into a live n8n, used by nobody. The honest status is "built and tested offline". Everything for the live run is together: the step-by-step guide is a Claude Doc, "readout live run: step by step" (https://claude.ai/artifact/5UXhiJBmdigz6gu2xyamuY); the seed script and ledger headers are in `scripts/live-run/` (D-105); the other inputs are `workflow.json`, `fixtures/seed/` and `docs/LIVE-CHECKLIST.md`. PRs #8, #9 and #10 are merged; the closeout is PR #11 (D-106). **Single open item:** the live run, which also covers live verification and live cost.

**Portal decided (D-107):** a separate HubSpot demo portal. Seed only that portal.

## 2026-12-07 (evening, live session) — Shane's answers recorded (D-107)

- Portal: a separate HubSpot demo portal (answers D-105's open question).
- LinkedIn drafts: approved as written, still unposted. D-012 stays **confirm**.
- Merge order: #10 merged (merge commit `74bf0c7`), then `main` merged into `closure/2026-12-07`. The `DECISIONS.md` and `NEXT.md` conflicts were resolved by keeping both sides; #11 follows once its CI is green.

## 2026-12-07 (evening) — Pre-live closeout (unattended run, branch `closure/2026-12-07` from `main` at `c6623f8`)

### Built (docs only)

- `docs/CLOSEOUT.md`: the five closeout items against the repo. Live verification is not run (parked). The demo is written but not run. The brief, LinkedIn drafts and cost review already existed from #6.
- `docs/RELEASE_NOTES.md`: rows for #8 and #9 (merged), #10 listed as open, and a "Closeout 2026-12-07 (pre-live)" section.
- `docs/COST.md` §1a: 11 more CI runs from the GitHub API, for 19 runs, 19 successes and 259 job seconds in all. Live and build cost are still not measured.
- `docs/BRIEF.md` "What's next": a parked note. `README.md`: a parked status line and rows for BRIEF, COST, LINKEDIN_DRAFTS, RELEASE_NOTES and CLOSEOUT.

### Decided

- D-106. It skips D-105 because D-105 sits on open PR #10. Whichever of #10 and this PR merges second gets a small conflict in `docs/DECISIONS.md` and at the top of this file: keep both.

### Gate output (local, Node v22.23.5)

- `npm ci`: exit 0. `npm run gate`: exit 0; lint clean; "workflow.json: up to date"; "fixtures: 72 files up to date"; `# tests 210`, `# pass 210`, `# fail 0`, `# skipped 0`. `npm run eval`: see the PR.
- Docs-only check: `git diff --stat main -- src prompts config scripts fixtures test workflow.json package.json package-lock.json .github` printed nothing.

### Not done, and why

- The brief was not published as a document, and the LinkedIn drafts were not copied to the Ledger. The run was told to call no connector, so it had no access to either.
- No live check: nothing live exists. Nothing in n8n, HubSpot, Google or Anthropic was called.
- optbook was left alone in this same run: its `closure-2` branch (PR #13) had a commit within the 90 minutes before the run.

### Shane's steps

1. ~~Merge #10, then this PR; decide the portal question.~~ Done in the live session (D-107).
2. You: create the separate HubSpot demo portal, then pick up the live run with the guide linked in D-105 and `docs/DEMO.md`. Leave the schedule off.
3. You: fill `docs/LIVE-CHECKLIST.md`, the live columns of `docs/ACCEPTANCE.md`, `docs/EVAL.md` §4 and `docs/COST.md` §3.
4. You: publish `docs/BRIEF.md` as a document if you want one, and link it from `docs/RELEASE_NOTES.md`. The LinkedIn drafts are approved (D-107); D-012 is still **confirm**.

## 2026-12-07 (later still) — Live-run kit (branch `docs/live-run-kit`)

- Added `scripts/live-run/seed-hubspot-demo.js`, `ledger-runs.csv`, `ledger-errors.csv` (D-105). Docs and a hand tool only; no change to `src/`, `workflow.json`, fixtures or tests.
- Seed script checked against a local mock HubSpot: dry run, wrong portal (stops), already seeded (stops), apply (41, 39, 4 created). Not run against the real API.
- Gate: `npm run gate` printed `# tests 210`, `# pass 210`, `# fail 0`.
- You: when you come back, start at step 1 of the guide; decide the portal question first.

## 2026-12-07 (later) — D-099 and D-101 built (branch `fixes/d099-d101`, live session on Shane's "Build")

### Built

- `src/ledger.js`: digit-free ids of 20 to 128 id characters accepted for `doc_id` / `draft_id` (D-101).
- `scripts/build-workflow.js` → `workflow.json`: `Update Doc` asks `fields=id,trashed`; `Doc gone?` recreates on 404 or `trashed: true`; `src/steps.js` `docTrashed`, `docOutcome` (D-099).
- `test/n8n-sim.js`: trashed flag and partial `fields` responses on the fake Drive. `test/gaps.test.js`: gap 2 and gap 4 pins replaced by four fixed-behaviour tests.
- Docs: D-103; ACCEPTANCE (gaps, AC-11, AC-12 rows); LIVE-CHECKLIST item 12; BRIEF "What's next".

### Gate output (local, Node v22.23.5, npm 10.9.9)

- `npm run gate`: exit 0; lint clean; workflow.json and 72 fixture files up to date; **210 tests, 210 pass, 0 fail, 0 skipped** (208 before: 2 pins replaced by 4 tests).
- `npm run eval`: exit 0; 21/21 golden weeks; 7/7 check variants; 21/21 replayed through `workflow.json`.

### Not verified

- Drive's real answer for a trashed file on update (LIVE-CHECKLIST #12). Nothing live was called.

## 2026-12-07 (later) — Chat decisions recorded (branch `decisions/2026-12-07-chat`)

- D-097: Shane merged #6 into `phase-3` and #5 into `main` (merge commits `e1b5966`, `677f564`).
- D-098 to D-102: Shane's answers to D-082 to D-086, all on the recommended defaults: no change for D-082, D-084 and D-086; fix D-083 and D-085 (not built yet).
- Docs only. Gate output: see the PR.

## 2026-12-07 — Portfolio pack (unattended run, branch `portfolio-pack/2026-12-07`, cut from `phase-3` at `d274a05`)

### Built (docs only)

- `docs/DEMO.md`: new "At a glance (for a hiring lead)" section at the top (five questions); the existing demo block and every stop unchanged (D-092).
- `docs/BRIEF.md`: exec brief for a non-technical hiring lead, decisions by D-number, ending with what's next.
- `docs/LINKEDIN_DRAFTS.md`: two drafts, on D-008 and D-012, both "Drafted, unposted" (D-094).
- `docs/COST.md`: measured CI, gate, eval and `workflow.json` figures; spend caps as limits; build and live cost "not measured" (D-093).
- `docs/RELEASE_NOTES.md`: "Not deployed — portfolio pack 2026-12-07", one line per merged PR (#1 to #4), each checked with `gh api` (D-095).

### Decided

D-091 to D-096. D-096: independent claim check, 81 claims checked, 9 wrong or misleading, all 9 corrected.

### Gate output (local, Node v22.23.5, npm 10.9.9)

- `npm ci`: exit 0. `npm run gate`: exit 0; lint clean; workflow.json up to date; fixtures 72 files up to date; **208 tests, 208 pass, 0 fail, 0 skipped**. `npm run eval`: exit 0; 21/21 golden weeks; 7/7 check variants; 21/21 replayed through `workflow.json` by `test/n8n-sim.js`. Output identical to `docs/EVAL.md` §1.
- Docs-only check: `git diff --stat d274a05 -- src prompts config scripts fixtures test workflow.json package.json package-lock.json .github` printed nothing. CI on this PR: see the PR.

### Left open

- The LinkedIn drafts need Shane's read and edit; draft 2 rests on D-012, still **confirm**.
- Everything in the Phase 3 hand half below is unchanged.

### Could not run in the cloud

- No n8n, HubSpot, Google or Anthropic call; nothing deployed or imported. Network use: npm registry (`npm ci`) and GitHub REST (`gh api`, fetch, push, PR).

## 2026-12-02 — Phase 3 cloud half (unattended run, branch `phase-3`, on Shane's "go on defaults" of 2026-12-01)

### Built

- `fixtures/seed/` (written by `fixtures/build.js`, drift-checked): `hubspot-seed.json` (E01's 39 `[demo]` deals, 41 `.example` contacts, 4 `[demo]` tasks, no ids; `intended` timestamps an import cannot set), `weekly.csv`, `definitions.csv` (D-081).
- `test/seed.test.js`: the seed in the simulator's fakes with fixed timestamps gives E01's facts, flags, ledger row and page exactly (exit criterion 2).
- `test/gaps.test.js`: today's behaviour pinned for the four Phase 2 review gaps, no behaviour change (D-082 to D-085); `test/n8n-sim.js` gains an `idFor` option (D-089).
- `docs/DEMO.md`, `docs/EVAL.md`, `docs/ACCEPTANCE.md`, `docs/LIVE-CHECKLIST.md`; README status and docs table; SETUP §5b (seeding); PHASE-3-PLAN header.

### Plan items (cloud half)

| Item | Status | Evidence |
|---|---|---|
| 1 Seed | met | `fixtures/seed/`, `test/seed.test.js` (3 tests) |
| 2 DEMO | met, one departure | `docs/DEMO.md`; withheld page via `weeklyCallCap` 0, E09 offline (D-087) |
| 3 EVAL | met | `docs/EVAL.md`: eval output verbatim, stand-ins labelled not model output, runtime and cost not measured, live table blank |
| 4 ACCEPTANCE | met | `docs/ACCEPTANCE.md`: AC-01 to AC-17, live column not run |
| 5 PRD §14 checklist | met | `docs/LIVE-CHECKLIST.md` (D-088) |
| 6 Four gaps | recorded, not changed | D-082 to D-085 (confirm), `test/gaps.test.js` (5 tests) |
| 7 Doc id before draft | not built, for Shane | D-086 |

Exit criteria: 1 met locally (CI: see the PR); 2, 3, 4, 5 met.

### Gate output (local, Node v22.23.5, npm 10.9.9)

- `npm ci`: exit 0. `npm run gate`: exit 0; lint clean; `check`: workflow.json up to date, fixtures 72 files up to date; **208 tests, 208 pass, 0 fail, 0 skipped** (200 before this run + 3 seed + 5 gap tests).
- `npm run eval`: exit 0; 21/21 golden weeks match; 7/7 check variants; **21/21 golden weeks replayed through `workflow.json` by `test/n8n-sim.js`**.

### Decided

D-080 to D-090. Needs Shane: **D-082** (error workflow on manual runs), **D-083** (trashed Doc), **D-084** (failed ledger append after the creates), **D-085** (id with no digit), **D-086** (plan item 7). D-090 records the independent review: 1 MUST-FIX (this file), 9 SHOULD-FIX, all fixed.

### Not verified

- Everything live: HubSpot, Google, n8n, the model. Whether HubSpot keeps a seeded `createdate` / `closedate` (EVAL §3; deals lost could read 17 instead of 1). Runtime, cost and narrative quality: not measured.

### Hand half (in order)

1. You: review and merge the Phase 3 PR; answer D-082 to D-086 (new D-rows, never edit those).
2. You: follow `docs/SETUP.md` §1–5 (Pulse folder, two sheets, four credentials, import, `config`, error workflow).
3. You: seed the demo portal and the sheet from `fixtures/seed/` (SETUP §5b): column A of `weekly` as Plain text first; never add a write scope to `hubspot-demo-readonly`.
4. You: run `docs/DEMO.md` (manual run; one Doc, one draft in Drafts, nothing in Sent, one `runs` row; re-run of the week updates the same Doc and draft and adds a row).
5. You: answer `docs/LIVE-CHECKLIST.md`; fill `docs/EVAL.md` §4 and the live column of `docs/ACCEPTANCE.md`; paste the `runs` rows (ids and codes only) into the PR or here.
6. You: leave the workflow inactive. After the run the honest words are "run once by hand on a demo portal".

### Could not run in the cloud

- No n8n, HubSpot, Google or Anthropic call was made or attempted; nothing imported, seeded or deployed; the schedule ships off. Network use: npm registry (`npm ci`) and GitHub (clone, push, PR).

## 2026-11-27 — Phase 2 (unattended run, branch `phase-2`, on Shane's "go on defaults")

### Built

- `workflow.json` wired (from `scripts/build-workflow.js`; never hand-edited): HubSpot paged GETs (`after` cursor, Max Pages 20, deals 50 a page with `dealstage` history); Sheets `values.get` for the ledger, `weekly`, `definitions`; every read 3 tries then an error item routed to a `failed` run; Anthropic `POST /v1/messages` with `anthropic-version`, one try, `model_error` path, usage into the ledger; Drive multipart create into `Pulse` / `PATCH` update by id / 404 recreates; Gmail node Create draft (one try) / `PUT drafts/{id}` with an RFC 822 `raw` / 404 = `gone`; ledger append, `errors` row, optional throttled webhook; Error Trigger feeds `config` (D-073); `errorWorkflow` removed from the export (set after import).
- `src/mime.js` (pure UTF-8/base64, RFC 822 message, Drive multipart); new steps in `src/steps.js` (`sourceFailure`, `docBodies`, `docOutcome`, `draftAction`, `finish`, `errorRun`, `afterLedger`); `hubspot.fromPagedRead`; ledger reason `unknown_error`.
- `test/n8n-sim.js` (executes `workflow.json` against in-memory fakes, with failure injection and a request log), `test/simrun.js`, sim tests in `test/workflow.test.js`, `test/mime.test.js`, `test/wiring.test.js`; `npm run eval` also replays the golden weeks through the simulator.
- `docs/SETUP.md`, `docs/PHASE-3-PLAN.md` (for review).

### Gate output (local, Node v22.23.5, npm 10.9.9)

- `npm ci`: ok. `npm run gate`: lint clean; `check`: workflow.json and fixtures (69 files) up to date; **200 tests, 200 pass, 0 fail**.
- `npm run eval`: 21/21 golden weeks match their expected files; 7/7 check variants; **21/21 golden weeks replayed through `workflow.json` by `test/n8n-sim.js` give the same ledger row, outcome, reason and model calls** as the step harness.
- `npm run build` then `npm run check`: no drift.
- CI: see the PR (recorded there after the push).

### Decided

D-070 to D-079 in `docs/DECISIONS.md`. D-079 records the independent review: 2 MUST-FIX (both fixed), 6 SHOULD-FIX (3 fixed, rest listed in the PR and PHASE-3-PLAN item 6).

### Left open

- PRD §14 items that need the live portal (D-077 lists which were checked against vendor docs and which remain): tasks read scope, page size with history, `closedate`, `notes_last_updated`, `FORMATTED_VALUE`, Drive HTML rendering, `Intl` and node shapes on Shane's n8n.
- Review gaps in D-079: error workflow on manual runs; trashed Doc; failed ledger append after creates; id-with-no-digit refusal; throttle stamped before the POST; retry mechanism modelled, not verified.

### Could not run in the cloud

- No live n8n, HubSpot, Google or Anthropic call was made or attempted; nothing imported or deployed; schedule ships off. Network use: npm registry (`npm ci`; `npm pack` of `n8n-nodes-base` and `@n8n/n8n-nodes-langchain` 2.49.8 into a scratch folder to read node source, not added as dependencies), a read-only clone of N7 for its simulator, and vendor documentation pages read for D-077.

## 2026-11-27 — Phase 1 (unattended run, branch `kickoff`)

### Built

- Scaffold mirroring N7 at `59d0374`: `package.json` (no runtime dependencies; devDependencies `ajv`, `eslint`, `@eslint/js`, `globals` only), eslint flat config, `.github/workflows/ci.yml` (`gate`: `npm ci`, `npm run gate`, `npm run eval` on pull requests and pushes to `main`), `config/config.template.json`, `rules/stale.json` (N2's, verbatim), `.env.example` (names only).
- `src/` (pure CommonJS, 17 modules): `num`, `week`, `hubspot`, `sheet`, `metrics`, `compare`, `flags`, `facts`, `prompt`, `schema`, `checks`, `template`, `doc`, `email`, `ledger`, `spend`, `steps`.
- `prompts/narrate.md` (`narrate-v0.1`) and `prompts/narrate.schema.json` (the `write_pulse` tool input).
- Fixtures: 20 golden weeks (PRD §9) + `E01-truncated` + 7 check variants; `expected/*.json` typed by hand in `fixtures/spec.js` from PRD §9; recorded stand-ins are hand-written, **not model output**.
- `scripts/build-workflow.js` → `workflow.json`: an inactive skeleton (Code nodes inline `src/`; external nodes are placeholders marked Phase 2); `scripts/eval.js`.

### Gate output (local, Node v22.23.5, npm 10.9.9)

- `npm ci`: ok. `npm run gate`: lint clean, `check` (workflow.json and fixtures up to date), **143 tests, 143 pass, 0 fail** (after the review fixes).
- `npm run eval`: 21/21 golden weeks (incl. E01-truncated) match their expected files; 7/7 check variants give their reason.
- Engine and expected files agreed on every week on the first run; no PRD value had to be questioned.

### Decided

D-051 to D-069 in `docs/DECISIONS.md` (D-069 records the merge call). Two need Shane: **D-055** adds `link` and `placeholder` checks after the PRD's eleven; **D-068** keeps the PRD's literal percentage on a negative base.

### Independent review

1 MUST-FIX (hyphen-joined words escaped the word checks), fixed; 10 SHOULD-FIX, 8 fixed (D-066, D-067), 2 left: the workflow error path's ledger row / `$('config')` / `errorWorkflow` id (Phase 2, item 6) and percentages on a negative base (D-068).

### Left open for Phase 2

- Paging, retries, real node parameters for HubSpot, Sheets, Anthropic, Drive, Gmail; `test/n8n-sim.js`; `docs/SETUP.md` (see `docs/PHASE-2-PLAN.md`).
- AC-02 and AC-10 are only structural so far (the skeleton's HubSpot nodes are GETs); AC-15's three tries are a Phase 2 node setting (Phase 1's fake reports the final failure).
- PRD §14 "Not verified" is unchanged: nothing about HubSpot, Google, n8n or the model was checked against a live system.

### Could not run in the cloud

- Nothing needed the network beyond `npm install` from the npm registry, which worked. No live n8n, HubSpot, Google or Anthropic call was made or attempted. Not deployed; not imported into any n8n.
