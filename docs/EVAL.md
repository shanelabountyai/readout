# Evaluation

**Status: offline only. The live run has not happened ("not run").** Every result below was produced by `npm run eval` in the Phase 3 cloud run on 2026-12-02 (Node v22.23.5), offline, from **recorded stand-ins: hand-written model replies, not model output.** They show that the code computes the PRD §9 numbers and that the checks accept or reject the narratives they were given; they say nothing about how well a real model writes. Runtime and cost: **not measured.**

At a glance

- 21/21 golden weeks (E01–E20 plus E01-truncated) match their hand-typed expected files through the step harness; 7/7 check variants give their reason.
- 21/21 golden weeks replayed through `workflow.json` by `test/n8n-sim.js` (an offline interpreter with in-memory fakes; not n8n) give the same ledger row, outcome, reason and model-call count.
- The demo seed (`fixtures/seed/`), loaded into the simulator with its intended timestamps, reproduces E01's facts and page exactly (`test/seed.test.js`).
- Live run on Shane's n8n and demo portal: **not run.**

## 1. Offline golden weeks (recorded stand-ins, not model output)

Command: `npm run eval` (exit code 0). Output, unedited apart from the npm banner:

```text
Golden weeks (PRD §9) through the step harness; model text is recorded stand-ins, not model output.

E01            done          -                          calls 1  -                                            match
E02            done          -                          calls 0  quiet_week                                   match
E03            done          -                          calls 1  sheet_missing                                match
E04            metrics_only  number_not_in_metrics      calls 1  sheet_missing                                match
E05            metrics_only  number_not_in_cited_facts  calls 1  -                                            match
E06            metrics_only  number_not_in_metrics      calls 1  -                                            match
E07            metrics_only  number_not_in_metrics      calls 1  -                                            match
E08            done          -                          calls 1  stalled_deals                                match
E09            metrics_only  direction_mismatch         calls 1  revenue_swing                                match
E10            done          -                          calls 1  overdue_tasks,cash_drop                      match
E11            metrics_only  advice_in_facts            calls 1  stalled_deals                                match
E12            done          -                          calls 1  stalled_deals                                match
E13            metrics_only  causal_claim               calls 1  -                                            match
E14            metrics_only  cited_fact_missing         calls 1  history_short:revenue,history_short:cash     match
E15            metrics_only  cited_fact_missing         calls 1  -                                            match
E16            metrics_only  weekly_cap                 calls 0  -                                            match
E17            done          -                          calls 1  -                                            match
E18            done          -                          calls 1  demo_guard_skipped                           match
E19            done          -                          calls 1  sheet_invalid:revenue                        match
E20            failed        hubspot_error              calls 0  -                                            match
E01-truncated  done          -                          calls 1  hubspot_truncated                            match
E01-schema                 check variant -> schema                 match
E01-too_long               check variant -> too_long               match
E01-number_in_suggestion   check variant -> number_in_suggestion   match
E01-spelled_number         check variant -> spelled_number         match
E01-unverifiable_claim     check variant -> unverifiable_claim     match
E01-link                   check variant -> link                   match
E01-placeholder            check variant -> placeholder            match

21/21 golden weeks (incl. E01-truncated) match their expected files; 7/7 check variants give their reason.
21/21 golden weeks replayed through workflow.json by test/n8n-sim.js give the same ledger row, outcome, reason and model calls.
```

How to read it: "match" means the run's outcome, reason, model-call count, flags and (where the expected file lists them) every fact rendering equal what was typed by hand from PRD §9. A rejected week (`metrics_only` with a check reason) is the check doing its job on a stand-in written to fail. The token counts in the stand-ins are characters/4 estimates.

## 2. Known limits of the checks (PRD §6)

The checks prove that each number in the narrative is one of the cited facts' numbers, not that the sentence describes that fact well. A deal name the model invents is not caught. "One" as a number is not caught (D-011). Ordinary phrases with a direction word ("followed up") can fail `direction_mismatch` falsely, which fails safe (pinned by a test). Word lists match PRD §6 exactly, without inflections (D-065). That is why the page says "review before relying on it".

## 3. What the live page can and cannot match

The live run reads the demo portal and the sheet, not the fixtures. Expected from the rules and the seed; **not verified**:

| Figure | Against E01 | Why |
|---|---|---|
| Revenue, cash (sheet) | should match ($46,000 and $123,000; history as E01) | typed from `fixtures/seed/weekly.csv`, if column A is plain text |
| Deals won, won value, deals lost | should match **if** HubSpot keeps the `closedate` sent, time of day included | won and lost are counted by `closedate` (D-023). Biggest risk: 16 of the 21 closed-lost seed deals have `closedate` 2026-11-23T12:00Z, just after the week end (06:00Z); if HubSpot stores it as midnight UTC they fall into the report week and deals lost reads 17, not 1 (LIVE-CHECKLIST #3, #4) |
| Open pipeline | should be $210,000 | the twelve open seed deals' amounts and stages |
| Overdue tasks | should be 2 | due dates (`hs_timestamp`) before the week end, not completed, judged at the run (D-033) |
| Deals created, new contacts | match only **if** HubSpot keeps the `createdate` sent (not verified); otherwise 0 for every window week | otherwise the records are dated the day you seed them |
| Deals moved | 0 for every window week unless the portal was built over those weeks | the `dealstage` history is stamped when HubSpot records the change; an import cannot back-date it |
| Stalled deals | 0 | idle runs from the later of `notes_last_updated` (computed by HubSpot; seeded deals will probably have none) and the latest stage-history entry, which will be the day you seed (D-041) |
| Anything | can differ | other `[demo]` deals or `.example` contacts already on the demo portal (from N1, N2 or N7) are counted too; Data notes counts only records outside the demo set |

So a live page that differs from E01 in the CRM counts is expected; the live run is for AC-17 (one Doc, one draft, drafts only, one `runs` row), AC-11 on a re-run and the PRD §14 checklist, not for reproducing E01. The comparison with a known answer is the seed test above.

## 4. Live run (Shane) — not run

Fill from the `runs` rows (ids and codes only; never paste business data here).

| Run | `run_at` | status | reason | flags | `doc_id` same as run 1? | `draft_state` | `model_calls` | `input_tokens` | `output_tokens` | `cost_usd` | `runtime_s` |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | not run | | | | — | | | | | | |
| 2 (re-run) | not run | | | | | | | | | | |

- Runtime: **not measured** until a `runs` row exists (`runtime_s` is whole seconds from the run's start to `Record`).
- Cost: **not measured**; `cost_usd` stays empty while `priceInputPerMTokUsd` / `priceOutputPerMTokUsd` are `null` (D-019).
- Narrative quality on a real model: **not measured.** One run is an anecdote, not an evaluation.
