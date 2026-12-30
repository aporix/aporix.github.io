---
title: "When can a cancelled request release its buffer?"
description: "An obsolete result can still have a live writer. A one-buffer test separates those two lifetimes."
date: 2026-12-30
tags: [systems, runtime]
---

It is tempting to return an audio buffer to the pool as soon as the user interrupts. The old callback carries a revision number, so we can discard it.

The callback may be the last thing that happens.

## The old callback was dropped

Give the pool exactly one buffer, B.

The first turn submits an asynchronous device write into B. The user interrupts. The controller marks the turn obsolete and returns B to the pool. The next turn borrows a buffer and of course gets B. It fills B with new audio. Only then does the first device write finish, overwriting the start of B.

At last the first callback runs. The revision check rejects it. There may even be a reassuring log line to that effect.

The second turn hands B to the player. Its revision is perfectly valid.

If I only check whether the stale callback enqueued any audio, the program looks fine. I need a different ordering of the logs, grouped by each loan of B. Who acquired it? When did they start writing? When did they touch it for the last time?

## Where I would pause the test

Replace the device with a fake executor. When a write arrives, keep the destination address without writing anything yet. Interrupt the turn and let its successor try to borrow B.

If the loan succeeds now, the test has already found a bug. Fill the new buffer with twos. Then let the old executor write ones to the saved address. The new turn reads ones even if the stale callback does absolutely nothing.

Delaying just the callback could miss this every time if the device has already finished. It is the **write itself** that needs to happen late.

## Who says the writer has stopped?

I want the asynchronous write to hold a reference to B before submission. An interruption closes new borrows, revokes publication rights and asks the executor to stop. The executor releases its reference after confirming its last access. Closing borrows and acquiring a new reference must themselves be ordered.

What if all the executor promises is “I received your stop request”? Waiting one second or ten changes the odds of reproducing the bug. I would quarantine the buffer until I understand the guarantee, and limit how many buffers an unresponsive executor can take out of service.

Finally, deliver the same completion twice. Save the duplicate until the next turn has borrowed B. If a return identifies the buffer by address alone, that old notification can return the new loan. Now the loan number in the log earns its keep.

[Another borrowed handle in a coroutine scheduler](/systems/cpp-coroutines/)
