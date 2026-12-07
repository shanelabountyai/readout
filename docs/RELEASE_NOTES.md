# Release notes

## Not deployed — portfolio pack 2026-12-07

Nothing in this repo has been released, deployed or imported into a live n8n. "Merged" below means merged into `main` on GitHub, nothing more. Status: **built and tested offline**.

Each line was checked with `gh api repos/shanelabountyai/readout/pulls/<n>` on 2026-12-07 (`state`, `merged`, `merged_at`, `merge_commit_sha`).

| PR | Merged (UTC) | Merge commit | What it added |
|---|---|---|---|
| #1 readout: PRD + kickoff kit | 2026-11-27 02:25 | `cfaf22b` | The PRD with 20 worked golden weeks (invented figures), decisions D-001 to D-050, implementation and Phase 1 plans. Docs only. |
| #2 readout: Phase 1 (metric engine + checks) | 2026-11-27 04:35 | `19b132d` | The pure `src/` engine, the narrative checks, the golden-week fixtures with hand-written stand-ins (not model output), an inactive `workflow.json` skeleton, CI. |
| #3 readout: Phase 2 (n8n wiring + simulator) | 2026-12-01 18:45 | `17f39f5` | Real node parameters in `workflow.json`, the offline simulator `test/n8n-sim.js`, `docs/SETUP.md`, the Phase 3 plan. |
| #4 docs: chat-decision rule and Morning pickup in CLAUDE.md | 2026-12-04 15:29 | `7234423` | Two working-rule sections in `CLAUDE.md`. |
| #6 readout: pre-live portfolio pack (docs only) | 2026-12-07 03:13 | `e1b5966` | Merged into `phase-3`, not `main`; reached `main` with #5. `docs/BRIEF.md`, `docs/COST.md`, `docs/LINKEDIN_DRAFTS.md`, this file, an "At a glance" block in `docs/DEMO.md`. Docs only. |
| #5 readout: Phase 3 cloud half (seed, demo, eval, acceptance) | 2026-12-07 03:24 | `677f564` | The demo seed, `docs/DEMO.md`, `docs/EVAL.md`, `docs/ACCEPTANCE.md`, `docs/LIVE-CHECKLIST.md` (D-097). |
| #7 readout: record chat decisions D-097 to D-102 (docs only) | 2026-12-07 03:31 | `0f935d3` | Shane's answers to D-082 to D-086, recorded as D-098 to D-102. Docs only. |
| #8 readout: build D-099 trashed Doc and D-101 digit-free ids | 2026-12-07 13:53 | `6e3ddcf` | `Update Doc` reads `trashed` and recreates a trashed Doc (D-099); digit-free ids of 20 to 128 characters accepted for `doc_id` and `draft_id` (D-101). 210 tests, 210 pass (D-103). |
| #9 docs: release notes for #5 to #7 (docs only) | 2026-12-07 13:53 | `c6623f8` | Rows #5 to #7 in this file. Docs only. |
| #10 Live-run kit: seed script and ledger headers (D-105), live run parked | 2026-12-07 22:05 | `74bf0c7` | `scripts/live-run/seed-hubspot-demo.js` (a hand-run seed script for the demo portal, dry run unless `--apply`), the ledger header rows, D-105. Not part of the workflow. Merged on Shane's "merge in order" (D-107). |

Rows #5 to #7 were added on 2026-12-07 after the pack's own run, each checked with the same `gh api` call (`state`, `merged`, `merged_at`, `merge_commit_sha`). Rows #8 and #9 were added by the closeout run (D-106), checked the same way on 2026-12-07 at about 19:50 UTC.

## Closeout 2026-12-07 (pre-live)

**Still not live.** Not deployed, not imported into a live n8n, used by nobody. Shane parked the live run on 2026-12-07 (D-105). Status: **built and tested offline**.

- `docs/CLOSEOUT.md`: the five closeout items against the repo. Live verification is not run (parked); the demo is written but not run; the brief, LinkedIn drafts and cost review exist (D-106).
- Exec brief: `docs/BRIEF.md`, in the repo only, not published as a document.
- LinkedIn drafts: `docs/LINKEDIN_DRAFTS.md`, two drafts, approved by Shane and still unposted (D-107).
- Cost: `docs/COST.md`. CI updated to 19 runs; live running cost and build cost not measured.
