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

Not merged as of this pack:

- **#5 readout: Phase 3 cloud half (seed, demo, eval, acceptance)**, branch `phase-3`, head `d274a05`, open. It adds the demo seed, `docs/DEMO.md`, `docs/EVAL.md`, `docs/ACCEPTANCE.md` and `docs/LIVE-CHECKLIST.md`. This pack is based on it.
- This pack's own PR ("readout: pre-live portfolio pack (docs only)"), based on `phase-3`.
