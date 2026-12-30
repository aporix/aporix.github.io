---
title: "When can a cancelled request release its buffer?"
description: "An obsolete result can still have a live writer. A one-buffer test separates those two lifetimes."
date: 2026-12-30
tags: [systems, runtime]
---

It is tempting to return an audio buffer to the pool as soon as the user interrupts. The old callback carries a revision number, so we can discard it.

The callback may be the last thing that happens.

## A failing schedule

1. A submits an asynchronous device write into buffer B.
2. An interruption revokes A’s right to publish. The controller returns B to the pool.
3. C borrows B and writes fresh audio.
4. A’s device write completes and overwrites part of C’s audio.
5. The revision check correctly drops A’s callback. C still plays corrupt audio.

Who may publish? Who can still touch this memory? The revision check answers only the first question.

## Let the last user return the buffer

Acquire a reference before submitting work. On cancellation, serialize the closing of new borrows and the revocation of publication rights under one lock or on one event queue. Ask the executor to stop. Each user releases its reference after its last access.

| Evidence | Decision it supports |
| --- | --- |
| Client disconnected | Stop sending to this connection |
| Cancellation queued | Wait for the executor |
| One device operation finished | Drop that operation’s reference |
| Borrowing closed and all references returned | Reuse this buffer |

Completion must cover the final memory access. A receipt for a stop request is weaker. On timeout I would quarantine the buffer, limit admission and inspect the executor. A timer cannot prove the writer has stopped.

## A small regression test

Use a pool of one. Hold A’s completion, cancel A and let C try to borrow. C should wait or fail. Deliver A’s completion and expect exactly one return. Deliver it twice and the capacity must still be one. Reverse completion and cancellation to check the other race.

The [replay](/projects/replay/) models a single holder that loses permission to publish while retaining a resource. A real device needs a separate check of the completion contract.

Related reading · [Coroutine ownership](/systems/cpp-coroutines/) · [Voice commits](/posts/2026-12-30-01-voice-commit/)
