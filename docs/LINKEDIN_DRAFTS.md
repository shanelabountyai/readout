# LinkedIn drafts

**Drafted, unposted.** Written 2026-12-07 by an unattended run for Shane to edit or discard. Each draft is built on one decision in `docs/DECISIONS.md`. Both describe a sample build on synthetic data that is **built and tested offline**: not deployed, not run live, used by nobody. No client, user or result is claimed. The figures quoted from the spec's examples are invented test data and the drafts say so. Read each one out loud before posting.

---

## Draft 1: the number check (D-008)

**Status: Drafted, unposted.** Pillar: AI Integration (riding on Impact). Decision: D-008, "Number check is typed and bound per paragraph."

> The hardest bug in an AI summary isn't the wrong number. It's the right number in the wrong sentence.
>
> I've spent years on marketing reporting, including governing a $100M+ marketing budget through a three-person governance model. The thing that kills trust in a report is never the chart. It's one figure that doesn't hold up when someone checks.
>
> So I built a sample weekly business summary to test this. Synthetic data, a fictional firm, built and tested offline. Code computes every number. The model only writes. Then code checks the writing.
>
> The obvious check is simple: every number the model writes must appear somewhere in the data. It doesn't hold. In one invented test week the model writes "3 deals were won." Two deals were won. But 3 is a real number on the page: last week's new deals. The simple check passes a false sentence.
>
> The rule the build uses instead: each paragraph has to name the facts it's quoting, and every number in it must match one of those, same type: count, dollars or percent. Fail, and the page goes out with the numbers and no prose. No retry.
>
> It doesn't prove a sentence is good. It proves the numbers in it are the numbers it claims to quote. That's a smaller promise, and one I can actually test.
>
> If you've put AI on reporting, what was the first check that turned out to be too loose?
>
> #marketingoperations #ai #reporting #automation

---

## Draft 2: withhold, don't retry (D-012)

**Status: Drafted, unposted.** Pillar: AI Integration (riding on Scale). Decision: D-012, "A failed check is not retried." D-012 is still marked **confirm** (a default Shane has not yet confirmed); confirm it before posting, or edit the draft.

> When the AI's draft fails a check, the obvious move is to ask it again.
>
> This build doesn't.
>
> I'm testing this on a sample build: a Monday-morning business summary for a fictional firm, on synthetic data, built and tested offline. Code computes the numbers, the model writes a short read, code checks it.
>
> When the check fails, there's no second attempt. The page still goes out with every code-computed number and the watch list. The prose is replaced by one plain line: "Narrative withheld," and why, in words an owner can read.
>
> Three reasons:
>
> A retry doubles the cost on exactly the runs where the model misbehaved.
>
> A retry that passes teaches you nothing about why the first one failed.
>
> And a page of correct numbers with no prose is still useful. A page with one confident wrong sentence isn't.
>
> Running large project portfolios taught me the same thing about people: when a process keeps "fixing" bad output quietly, nobody learns where it breaks. A visible gap gets fixed. A hidden one gets repeated.
>
> Where do you draw the line between "try again" and "show the gap"?
>
> #marketingoperations #ai #automation #operations
