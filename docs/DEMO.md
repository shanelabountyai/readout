# Demo script (about 5 minutes)

**Status: not run.** Written by an unattended cloud run (Phase 3 cloud half, 2026-12-02) for Shane to use on his own self-hosted n8n and demo portal. Nobody has run this demo yet; no screen in it has been seen. Synthetic data only (fictional Tallgrass Advisory, `.example` addresses). The workflow ships inactive and this script never turns the schedule on.

At a glance

- **What it shows:** one manual run leaves one Google Doc and one Gmail **draft** (nothing sent); a re-run of the same week updates the same Doc and draft; a flag is written by code; a page with the narrative withheld.
- **Before you start:** `docs/SETUP.md` done; demo portal and sheet seeded from `fixtures/seed/` (`NEXT.md` "You:" steps); `docs/LIVE-CHECKLIST.md` open beside you to note answers.
- **Each live run makes at most one model call** on the `anthropic-lab` key (four runs below: three calls, one capped). Cost is not measured; the ledger records tokens, and cost only once you set prices.

## Setup before the demo (not shown)

1. In `config`: `weekStartOverride` = `2026-11-16`, so the run reports the seeded week and the sheet rows from `fixtures/seed/weekly.csv` line up (D-087). `weeklyCallCap` = 3. The cap counts model calls in the calendar week of the run (D-019): LIVE-CHECKLIST runs made in the same week count too, so do the demo in a fresh week or raise the cap for the demo and put it back.
2. `Pulse` folder empty. The ledger's `runs` tab has the header row only. The owner mailbox's Drafts has no "Weekly pulse" draft.
3. `weekly` tab: column A formatted as **Plain text**, then the rows of `fixtures/seed/weekly.csv` (revenue for `2026-11-16` is `46000`).

What the page should show is **not** the full E01 table: see `docs/EVAL.md` "What the live page can and cannot match". Revenue and cash come from the sheet, so those rows should read as E01 ($46,000 and $123,000 this week); several CRM counts will not.

## Script

| Time | Do | Say / point at |
|---|---|---|
| 0:00 | Show the empty `Pulse` folder and the `runs` tab (header only). | "It writes three things per run: a Doc, a draft, a ledger row. Nothing else." |
| 0:30 | **Run 1.** *Execute workflow* (the `Manual` trigger). Wait for it to finish. | "Reads HubSpot with a read-only key and the sheet, computes every number in code, then one model call for the prose." |
| 1:00 | Open the new Doc in `Pulse`: header with the week range, headline, Watch, Numbers table, "Ideas from the model (not findings)" if the model offered any, Data notes, Definitions, footer. | "Every number came from code. The model's text was checked: each number it wrote must be one of the numbers it cited. Ideas are labelled as ideas." If the run was withheld, the page says "Narrative withheld:" and why, in plain words; that is also a valid outcome. |
| 2:00 | Open Gmail **Drafts**: one draft to the owner address, subject "Weekly pulse: week of 2026-11-16". Then open **Sent**: nothing new. | "It drafts; it never sends. There is no send node; the owner presses Send or doesn't." |
| 2:30 | Show the new `runs` row. | "Ids, codes, token counts, timestamps. No amounts, no names." |
| 2:45 | In `weekly`, change revenue for `2026-11-16` to `30000`. **Run 2.** | — |
| 3:15 | Same Doc (same link), now with "Revenue is 27% below its 4-week average" in Watch; the same draft updated; a second `runs` row with the same `doc_id` and `draft_id`. | "A re-run of the week updates the same page and draft. The flag is code: four times this week's revenue against the last four weeks' total is |120,000 − 164,000| = 44,000, at least 25% of 164,000 (41,000)." Whether the prose passes depends on what the model wrote; offline, golden week E09 shows the case where the model gets the direction wrong and the narrative is withheld (`npm run eval`, row E09, `direction_mismatch`). |
| 4:00 | In `config`, set `weeklyCallCap` to `0`. **Run 3.** | — |
| 4:20 | The Doc now reads "Narrative withheld: this week's limit on model calls was already reached." with the numbers table and Watch still there; `runs` row `metrics_only` / `weekly_cap`, `model_calls` 0. | "If the model is over budget, or its text fails a check, the page keeps the numbers and drops the prose. No retry." |
| 4:45 | Restore `weeklyCallCap` 3 and revenue `46000`. Optional **Run 4** to put the page back. Clear `weekStartOverride` afterwards. | — |

## Afterwards

- Paste each `runs` row (ids and codes only) into `NEXT.md` or the PR, and fill the live section of `docs/EVAL.md` and the live column of `docs/ACCEPTANCE.md`.
- Leave the workflow **inactive**. After the demo the honest words are "run once by hand on a demo portal" (PHASE-3-PLAN); never "live", "launched" or "in production".

## If something goes wrong

- **No `runs` row after a run:** a Code node probably crashed and n8n may not run the error workflow on manual runs (D-082, SETUP §5). Open the execution in n8n before running again; a crash after the model call is not counted toward the cap.
- **`Read HubSpot tasks` fails with 403:** the tasks read scope is not verified (D-077); add the read scope HubSpot's error names to `hubspot-demo-readonly`, never a write scope.
- **"not entered" for revenue or cash:** column A is probably date-formatted, or the override week has no row. Format A as Plain text and retype the dates.
- **No draft, ledger reason `demo_guard_recipient`:** `ownerEmail` does not end in `.example` while `demoMode` is `true` (D-016).
