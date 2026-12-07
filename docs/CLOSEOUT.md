# Closeout status

2026-12-07 · written by an unattended Claude run for Shane LaBounty (D-106) · status: **built and tested offline. Not live: not deployed, not imported into a live n8n, used by nobody. The live run is parked** (Shane parked it on 2026-12-07; the live-run kit is in `scripts/live-run/`, D-105; the demo portal will be a separate HubSpot portal, D-107). Synthetic data for the fictional Tallgrass Advisory.

This page sets the closeout's five usual items against what exists in the repo. A full closeout assumes the product is live. readout is not, so this is a **pre-live closeout**: the four items that can be done offline are done, and live verification waits for the parked live run.

## At a glance

| Question | Answer |
|---|---|
| Who it is for | Shane, deciding what is left before readout can be called done; and a hiring lead reading the repo. |
| What was decided | Close out what can be closed offline now. Do not mark live verification done, do not publish anything, and do not change code (D-106). |
| What was left out | Live verification, live cost and anything a person has to see (a Doc in Drive, a draft in Gmail). These wait for the live run. |
| The complete journey | Shane seeds a separate HubSpot demo portal (D-107) → follows the live-run guide → runs `docs/DEMO.md` by hand → answers `docs/LIVE-CHECKLIST.md` → fills the live columns. Only then does the status change, to "run once by hand on a demo portal". |
| Why someone comes back in week three | Design intent, not measured (see `docs/BRIEF.md`): the page arrives as a draft in the owner's mailbox and names what needs a look. Nobody has used it, so there is no week three yet. |
| Design | One page per week: headline, Watch list, numbers table, model ideas marked "not findings", data notes, definitions (PRD §7). |

## The five items

| # | Item | Status | Where | Evidence |
|---|---|---|---|---|
| 1 | Live verification | **Not run: the live run is parked.** No live route, Doc, draft or ledger row exists to check. | `docs/LIVE-CHECKLIST.md`, `docs/ACCEPTANCE.md` (live column), `docs/EVAL.md` §4 | All three are blank on purpose. Nothing live was called in this run. |
| 2 | Demo script | Written, **not run**. Every stop is "not yet clicked through". | `docs/DEMO.md` | Added in #5 and #6 (D-092). Its own header says "Status: not run". |
| 3 | Exec brief | Written in the repo, **not published** as a document. | `docs/BRIEF.md` | Added in #6. In this run, "What's next" now says the live run is parked. Publishing is left to Shane (D-106). |
| 4 | LinkedIn drafts | Two drafts, **approved by Shane, unposted** (D-107). | `docs/LINKEDIN_DRAFTS.md` | Added in #6 (D-094). Draft 2 rests on D-012, still marked **confirm**. Not copied to the Ledger: this run had no access to it. D-012 is still **confirm**. |
| 5 | Cost review | Measured CI and offline figures. **Live running cost and build cost: not measured.** | `docs/COST.md` | First written in #6 (D-093). Updated in this run with 11 more CI runs read from the GitHub API (§1a). |

## What was verified in this run, and how

- PR states from `gh api repos/shanelabountyai/readout/pulls/<n>` on 2026-12-07: #8 merged 13:53:15 UTC (`6e3ddcf`), #9 merged 13:53:20 UTC (`c6623f8`), #10 merged later the same evening on Shane's go (`74bf0c7`, D-107).
- CI from `gh api repos/shanelabountyai/readout/actions/runs?per_page=100` plus each run's `/jobs`: 19 runs, 19 successes (`docs/COST.md` §1a).
- `npm run gate` on this branch: see `NEXT.md` and the PR for the printed output.
- Not verified: anything in n8n, HubSpot, Google or Anthropic. None of them was called.

## Shane's steps

1. ~~Merge PR #10; decide the portal question.~~ Done 2026-12-07: #10 merged, a separate HubSpot demo portal (D-107).
2. You: when you pick the live run back up, follow the guide linked in D-105, then `docs/DEMO.md`. Leave the schedule off.
3. You: answer `docs/LIVE-CHECKLIST.md` and fill the live columns of `docs/ACCEPTANCE.md` and `docs/EVAL.md` §4. Paste the `runs` rows (ids and codes only).
4. You: then fill `docs/COST.md` §3 with the live figures (`tokens_in`, `tokens_out`, `cost_usd` once prices are set, `runtime_s`), with their date range.
5. You: if you want the brief published as a document, publish `docs/BRIEF.md` and add its link to `docs/RELEASE_NOTES.md`.
6. You: post the approved drafts when you choose. Confirm or replace D-012 first if you post draft 2.
