# Weekly Business Pulse (`readout`): exec brief

2026-12-07 · portfolio pack, written by an unattended Claude run for Shane LaBounty · status: **built and tested offline**. Not deployed, not imported into a live n8n, used by nobody. Synthetic data for the fictional Tallgrass Advisory.

## At a glance

| Question | Answer |
|---|---|
| Who it is for | The owner of a small services firm who wants a short, trustworthy written read of last week on Monday morning; also their ops lead and an outside advisor reading a forwarded copy (PRD §2). |
| What was decided | Code computes every number, the model only writes, code checks the writing (D-007, D-008); a failed check withholds the prose instead of retrying (D-012); drafts only, never sends (AC-09); read-only access to the CRM (D-021); hard spend limits before any model call (D-019). |
| What was left out | Accounting and bank connections, sending, CRM writes, forecasts and targets, dashboards and charts, multiple pipelines or currencies (PRD §11). The live run on a real n8n is not done. |
| The complete journey | Monday 10:00 → read the CRM and a small hand-typed sheet → compute the week against last week and the 4-week average → one model call for the prose → check it → leave a Google Doc and a Gmail draft in the owner's own mailbox → the owner sends it or doesn't. Re-running a week updates the same page. |
| Why someone comes back in week three | Design intent, not measured: it arrives as a draft in the owner's mailbox instead of a dashboard to visit; it names what needs a look (stalled deals, overdue tasks, a revenue swing, a cash drop); and it says plainly what was not entered. |
| Design | One page: headline, a Watch list, a numbers table, model ideas labelled "not findings", data notes, definitions, and a footer that says "review before relying on it" (PRD §7). |

## The problem it takes on

A small-firm owner who wants to know how last week went opens the deal board, the contact list, the task list, the bank and a spreadsheet, then does arithmetic in their head. It gets skipped, and the skipped week is the one where a deal goes quiet (PRD §1).

A dashboard does not fix that: they already have tabs. What is missing is a short written read they can trust. The trust part is the hard part, because a model that writes "revenue jumped 30%" when it moved 10% is worse than no summary at all.

## How it earns trust

The design is one sentence: **code computes, the model writes, code checks.**

- **Every number comes from code.** Money is held in whole cents and every comparison is integer arithmetic, so a figure on the page is never a rounding accident (D-006).
- **The model sees only the computed facts** (each with an id, a type and its exact rendering), the flag sentences and the names of stalled deals. It never sees contact names, emails, task text or raw CRM records (D-007, D-032).
- **Every number the model writes must match a fact it cited, in the same paragraph** (D-008). A number that exists somewhere else on the page is not enough. The spec's worked example: the model writes "3 deals were won" while citing deals won (2); 3 is a real figure elsewhere (last week's deals created), so a simple "is this number on the page?" test would pass it. This check rejects it. (The figures in that example are invented test data, PRD §9.)
- **Direction, advice and causes are checked too.** "Revenue rose" against a fall is rejected (D-010). Advice is allowed only under "Ideas from the model (not findings)" (D-009). A cause ("because of year-end billing") is never allowed: the workflow cannot know why a number moved.
- **A failed check is not retried** (D-012). The page still goes out with the code-written numbers and Watch list and one plain line: "Narrative withheld:" and why, in words, not error codes (D-044). A retry would double cost on exactly the runs where the model misbehaved.

## Safety rails

- **It only drafts.** There is no send node; a test fails the build if one appears (AC-09). The Gmail account could send; the workflow never asks it to.
- **It never writes to the CRM.** Every HubSpot call is a read, tested on every simulated week, and the planned key is read-only (D-021, AC-02, AC-10).
- **Spend is capped before the call:** at most 3 model calls a calendar week, an estimated 20,000 input tokens a run, and a $1.00 weekly dollar cap that switches on once prices are entered (D-019). These are limits chosen as defaults, not measurements.
- **The run log holds no business data:** ids, fixed codes, token counts, cost, runtime and timestamps only; the code refuses anything else (D-018, AC-12).
- **Demo guard:** only records marked `[demo]` or on `.example` addresses are counted, and in demo mode the draft goes only to an `.example` address (D-016).
- **Ships switched off.** Shane turns the schedule on (D-002).

## What was decided (selected rows from `docs/DECISIONS.md`)

| Decision | Row |
|---|---|
| At most one model call per run (capped at 3 a week, D-019), with a forced output shape; quiet weeks use a code template and no call | D-007, D-013 |
| Numbers checked by type and bound to each paragraph's citations | D-008 |
| No retry on a failed check; numbers-only page with a plain-words reason | D-012, D-044 |
| Pipeline, stalled deals and overdue tasks shown for this week only, because storing past values would put business data in the log | D-004 |
| Revenue and cash typed into a sheet by the owner; CRM "won value" shown beside revenue and never combined with it | D-024, D-034 |
| Stalled-deal rule reused from the sibling CRM-hygiene build, then amended so a stage change counts as activity | D-015, D-041 |
| A new read-only CRM key instead of reusing a sibling key that can write notes | D-021 |
| Every figure in the spec's worked examples is invented and labelled so | D-027 |
| Four known gaps found in review, pinned by tests and left for Shane, not changed unattended; plus one plan item left unbuilt. Shane answered them on 2026-12-07: two left as they are (D-098, D-100), two fixed (D-099, D-101, built in D-103), the plan item deferred (D-102) | D-082 to D-085; D-086 |

Rows marked **confirm** in `docs/DECISIONS.md` (among those above: D-004, D-012, D-024) are defaults Shane has not yet confirmed.

## Evidence (offline; every figure below was printed by a command in the 2026-12-07 run)

- `npm run gate`: **208 tests, 208 pass, 0 fail** in the pack run; lint clean; `workflow.json` and 72 fixture files match their generators. After the two fixes built later that day (D-103): **210 tests, 210 pass, 0 fail**.
- `npm run eval`: **21/21 golden weeks** (20 spec weeks plus one truncated-read variant) match their hand-typed expected results; **7/7** extra check variants give their reason; **21/21** golden weeks give the same result when `workflow.json` itself is replayed by an offline simulator.
- Of the 20 spec weeks, nine are narratives written to fail a check, and each is rejected for the reason the spec gives (PRD §9).
- GitHub Actions: 8 CI runs on this repo, all successful (GitHub API, 2026-12-07).

**What the evidence does not show.** The model replies in these tests are **hand-written stand-ins, not model output**: they show the checks accept and reject what they were given, not how well a real model writes. The simulator is not n8n. Runtime, cost and narrative quality on a real model are **not measured** (`docs/EVAL.md`, `docs/COST.md`).

## What's next

1. ~~Shane reviews and merges the Phase 3 PR (#5) and answers the five open rows, D-082 to D-086.~~ Done 2026-12-07: #5 merged (D-097), the five rows answered on the recommended defaults (D-098 to D-102), and the two approved fixes, a trashed Doc and a rare id shape, built offline (D-103).
**Parked, 2026-12-07.** Shane parked the live run (steps 2 to 4) the same day. The kit for it is in `scripts/live-run/` (D-105, merged); the demo portal will be a separate HubSpot portal (D-107). readout stays **not live**. The closeout status is in `docs/CLOSEOUT.md` (D-106).

2. He imports the workflow into his own n8n, creates the four credentials and seeds a demo CRM portal and sheet (`docs/SETUP.md`).
3. He runs `docs/DEMO.md` by hand and answers the twelve questions (one optional) in `docs/LIVE-CHECKLIST.md`.
4. Only then do the honest words change, to "run once by hand on a demo portal". The schedule stays off until he decides otherwise.
