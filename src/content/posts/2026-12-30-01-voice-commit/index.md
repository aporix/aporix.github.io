---
title: "When should a full-duplex voice system commit?"
description: "A user changes their mind while the system is working. Which results still count?"
date: 2026-12-30
tags: [voice, systems]
---

“Will it rain tomorrow? And set an alarm for seven … actually, eight.”

I want the weather lookup to start early. I also want silence at seven. Waiting for the entire utterance slows down the lookup. Writing an alarm as soon as I say “seven” risks waking me up twice.

I ask two questions. **When is it worth starting work? When may another component rely on the result?** For the first, I weigh wasted work. For the second, I ask how much of the effect I can undo.

## Continuous input, discrete decisions

Assume the weather lookup is authorized, its date and place are clear, and alarms require confirmation. Give each independent intent a name and each revision a number.

| Event | Work allowed | Effect allowed |
| --- | --- | --- |
| Weather question | Start W1 | No forecast yet |
| Seven | Parse A1, preview the time | No write |
| Correction to eight | Replace A1 with A2 | Withdraw the preview |
| Forecast arrives | Recheck date and location | Display W1 |
| User confirms eight | Match confirmation to A2 | Write eight once |
| A1 finishes late | Retire old work | No write or speech |

A global revision invalidates the weather lookup too. A session check admits both alarms. The useful unit here is **the particular choice on which a result depends**.

## Four different endings

A recognizer may finalize a segment just before I say “actually.” A final transcript, confirmed intent, a successful write and a spoken receipt reaching the listener each require separate evidence.

I would serialize revisions and commit decisions for each intent. Bind a confirmation to one revision. Check it and record the pending operation atomically, then reuse its operation ID on retries. The external service still needs deduplication or a way to look up the outcome.

## Two counterexamples

“Wake me **only if** it rains tomorrow” makes the alarm depend on the forecast. A location change now affects both results. Grouping by tool name misses that dependency.

If seven is already on the clock, cancelling computation leaves the alarm in place. Read the actual schedule and amend or remove the entry. Speech the user already heard can only be corrected.

I would permute the last few events and inspect both the alarm list and the speech history. A final reply of “set for eight” can hide an extra alarm.

[Replay a correction](/projects/replay/) · [When can the old task release its resources?](/posts/2026-12-30-02-cancellation/)
