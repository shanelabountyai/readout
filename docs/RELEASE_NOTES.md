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

Not merged as of 2026-12-07 07:55 CT (checked with `gh api repos/shanelabountyai/readout/pulls/8`):

- **#8 readout: build D-099 trashed Doc and D-101 digit-free ids**, branch `fixes/d099-d101`, head `59b43d0`, open, CI green (`lint`, `drift check`, `tests`). Not merged.

Rows #5 to #7 were added on 2026-12-07 after the pack's own run, each checked with the same `gh api` call (`state`, `merged`, `merged_at`, `merge_commit_sha`).
