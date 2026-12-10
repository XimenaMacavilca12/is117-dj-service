# Part 3 — Build A/B

## Customer task

A birthday party planner wants to request a DJ quote for an event date and understand what happens after submitting.

| Version | What changes | GitHub Pages |
| --- | --- | --- |
| A | The main button opens the sample package and pricing factors before the quote form. | [Version A](https://ximenamacavilca12.github.io/is117-dj-service/) |
| B | The main button opens the same quote form directly. Sample package and pricing information are still available. | [Version B](https://ximenamacavilca12.github.io/is117-dj-service/quick-quote.html) |

## Repository and setup

[Repository](https://github.com/XimenaMacavilca12/is117-dj-service) · [Plan and checks](plan.md#testing-checklist) · [Version A source](index.html) · [Version B source](quick-quote.html)

Both GitHub Pages URLs loaded in a live browser. GitHub Pages is configured to deploy from the root of `main`. To run locally, clone the repo, run `python3 -m http.server 8000` from its root, then open `http://localhost:8000/` and `http://localhost:8000/quick-quote.html`. Both versions share the stylesheet and form logic. Each has its own browser storage key. Use fictional details. The sample package and quote request are classroom demos.

## Checks

| Check from our plan | Result |
| --- | --- |
| Compare primary navigation and the shared form logic | The source uses different primary destinations and one shared script. |
| Find package details, identify optional extras, and explain price factors | Human test pending. |
| Phone layout and keyboard navigation | Enter activated the submit button in both versions. Full keyboard navigation and phone layout checks are pending. |
| Reject blank fields, invalid email, and past dates | Passed in both live versions. Each invalid attempt stayed on the form. |
| Submit, reload in the same browser to find the request, then clear it | Passed in both live versions. Each fictional request reappeared after reload. Clearing it and reloading restored the form. |
| Explain what the confirmation means | Human test pending. |

## Outside-team test

Ask a student from another team to try both versions without coaching. Give them this same prompt on each version:

> Imagine you’re planning a birthday party. Find out what’s included and what may affect the price, then request a quote for your event date using fictional details. Tell us what you think happened after you submitted it.

Use the same fictional information for each attempt. Record completion, where the student paused, what they understood, and whether the saved demo request reappeared after reload. Clear the demo requests after testing. If a second student is available, reverse the order to reduce the effect of seeing the task twice.

| Reviewer and date | Order | A result | B result | Feedback issue |
| --- | --- | --- | --- | --- |
| Pending outside-team test | | | | |

## Launch choice

Pending peer evidence. The Part 2 plan favors A because it explains the package before the request. Compare that with how easily the student found the form and understood what was included in B before making the final choice.

## Contributions and cross-checks

| Teammate | GitHub | Actual build contribution | Checked someone else’s work |
| --- | --- | --- | --- |
| Ximena Macavilca | `XimenaMacavilca12` | Confirm before submission | Pending |
| Michelle (confirm last name) | `mha56-max` | Confirm before submission | Pending |

Record feedback and the decision in a GitHub issue. For changes, reference that issue in the commit or pull request and ask the reviewer to retry before closing it. If waiting, document the retry request and contact Professor Williams.
