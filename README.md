# readout

Weekly Business Pulse (N3): an n8n workflow that drafts a one-page weekly read of the business. Phases 1 and 2 (offline engine, checks, fixtures, and the wired workflow executed by an offline simulator) are built and tested offline; Phase 3's cloud half (demo seed, demo script, evaluation and acceptance docs) is written. The live run is **not run**; see the pull requests.

Once a week it reads HubSpot (read-only) and a small Google Sheet of numbers typed in by hand, computes the week's numbers and their comparisons with last week and the 4-week average **in code**, asks Claude for a short narrative about those numbers, checks that every number it states is one of the computed ones, and leaves a Google Doc in Drive plus a Gmail **draft** to the owner. No CRM writes; no send node.

- Automation track, same spine as [speed-to-lead (N1)](https://github.com/shanelabountyai/speed-to-lead), [crm-hygiene (N2)](https://github.com/shanelabountyai/crm-hygiene) and [meeting-follow-up (N7)](https://github.com/shanelabountyai/meeting-follow-up): self-hosted n8n, Google, HubSpot, Claude. QuickBooks is out of scope for now.
- Demo firm: Tallgrass Advisory (fictional). Synthetic data only; `.example` domains; no real people.
- **Status: built and tested offline (Phases 1–2; Phase 3 cloud half written).** Not deployed and not imported into any live n8n; the live run (AC-17) is **not run**. `workflow.json` carries real node parameters and has been executed only by `test/n8n-sim.js` against in-memory fakes; it ships inactive.
- **Live run: parked** by Shane on 2026-12-07; the live-run kit is in `scripts/live-run/` (D-105); the demo portal will be a separate HubSpot portal (D-107). Closeout status, pre-live: `docs/CLOSEOUT.md` (D-106).

| Doc | What |
|---|---|
| `docs/prd-readout.md` | the PRD, with 20 worked golden weeks (invented figures) |
| `docs/DECISIONS.md` | every judgment call, D-001 onward |
| `docs/IMPLEMENTATION_PLAN.md` | phases and gates |
| `docs/PHASE-1-PLAN.md` | the Phase 1 build: modules, tests, exit criteria |
| `fixtures/README.md` | the golden weeks Phase 1 writes first |
| `docs/PHASE-2-PLAN.md` | the Phase 2 build: n8n wiring and a simulated run |
| `docs/SETUP.md` | import, credentials, sheets and config (Phase 3 hand steps; not done yet) |
| `docs/PHASE-3-PLAN.md` | the Phase 3 plan: demo, eval, closeout (cloud half built; hand half open) |
| `docs/DEMO.md` | a 5-minute demo script for Shane's manual run (not run) |
| `docs/EVAL.md` | offline results from recorded stand-ins (not model output); live section not run |
| `docs/ACCEPTANCE.md` | AC-01 to AC-17 with offline evidence; live column not run |
| `docs/LIVE-CHECKLIST.md` | PRD §14 questions to answer on the live run |
| `docs/BRIEF.md` | exec brief for a non-technical reader (not live; live run parked) |
| `docs/COST.md` | measured CI and offline figures; live cost not measured |
| `docs/LINKEDIN_DRAFTS.md` | two LinkedIn drafts, drafted and unposted |
| `docs/RELEASE_NOTES.md` | what each merged PR added; nothing released or deployed |
| `docs/CLOSEOUT.md` | the five closeout items against the repo; live verification parked |
| `fixtures/seed/` | synthetic seed for the demo portal and sheet (E01's inputs) |
| `CLAUDE.md`, `NEXT.md` | rules and session state for Claude sessions |

```bash
npm ci
npm run gate   # lint, drift check (workflow.json and fixtures), tests
npm run eval   # golden-week table from recorded stand-ins (hand-written, not model output), plus the n8n-sim replay
```
