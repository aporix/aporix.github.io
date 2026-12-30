---
title: "AI infrastructure"
description: "Follow one retry through admission, routing, observability and cost."
---

A client retries a slow request. The second attempt returns quickly. Its log looks healthy, the user has waited a long time and the first attempt may still occupy the device.

I want the platform to explain all three observations.

## Follow one operation

| Layer | Evidence | Decision |
| --- | --- | --- |
| Gateway | Operation ID, attempt ID, remaining time | Is there budget for a retry? |
| Scheduler | Enqueue, start, first useful output | Did waiting consume the deadline? |
| Executor | Stop request, last use, release | Is obsolete work still running? |
| Application | Visible result and external receipt | Can the new result replace the old one? |

Transport traces can reveal a reset or delay. To explain why two requests should create one alarm, the application must record which attempt superseded which. Share an operation ID across attempts and give every attempt its own ID. Raw audio and full prompts are usually unnecessary here.

## A load test I would trust

Replay identical arrivals with retries off and on, then mix in long jobs. Compare tail latency to useful output, timeout rate and total compute per successful operation by tenant. Include failed and cancelled work in the numerator. If the second attempt gets faster while the whole operation slows down, inspect the first attempts still in the queue.

The application decides whether a retry is worthwhile. The platform enforces a total budget. Check the prior outcome before repeating a side effect.

[Infrastructure responsibilities](/notes/what-is-ai-infrastructure/) · [Model serving](/notes/model-serving-is-not-just-an-api/) · [Inference](/inference-systems/)
