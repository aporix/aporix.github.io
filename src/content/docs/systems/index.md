---
title: "Systems programming"
description: "Read code through execution order, object lifetime and measurement."
---

For an asynchronous module I list owners and borrowers separately. Then I delay the slowest callback and ask whether its owner can disappear first.

- [C++20 scheduler](/systems/cpp-coroutines/) · Deliver messages out of order and inspect the resume queue.
- [Buffer lifetime](/posts/2026-12-30-02-cancellation/) · Let old work finish late and check for premature reuse.
- [Performance tuning](/systems/performance-tuning/) · Compare memory and scheduling costs under equivalent behavior.

Try a queue of capacity one. Draw the wakeups when a full queue, a paused consumer and a cancellation coincide. Which waiter can get the system moving again?
