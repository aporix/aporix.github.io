---
title: "Agent engineering"
description: "How do we know the generated interface agrees with the action that actually ran?"
---

In an interactive prototype, some of the hardest decisions come after the screen looks right. The reply, the card and the alarm on the device can each reflect a different user action.

## Give the evaluator a failure

A pending alarm for seven is superseded by eight before either write. Deliberately let the executor write both in order. The screenshot and the last reply look right. The device has two alarms.

If this passes, fix the evaluator first. Disable revision checks in the [replay lab](/projects/replay/) to reproduce the counterexample.

## How I scope a coding task

1. Ask for a state table covering selection, confirmation, commit and receipt. Mark reversible steps.
2. Let the model suggest actions. Keep version and authority in the application. Render text and controls from the same confirmed state.
3. Record external writes independently. Reorder receipts, replay a stale click and reopen the page.
4. Check what the user saw, what the external system did and what the next turn will rely on.

A read-only card can arrive with the text. A control that changes external state needs a fresh authority and revision check at click time. After a model upgrade I would remove one helper instruction and rerun the same counterexamples to see if it still earns its place.

[Local agent workflow](/agents/local-agent-operating-model/) · [Tool permissions](/notes/why-agent-sandbox-matters/)
