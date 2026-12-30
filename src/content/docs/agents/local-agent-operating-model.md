---
title: "Leave a failing case for the coding agent"
description: "One coroutine scheduler and three values to preserve."
---

Suppose we change the [message scheduler](/systems/cpp-coroutines/) to resume waiters only after a batch arrives. It is tempting to collect the messages, clear the map and drain the queue.

Try B, A, C. Task B waits for A before it ever looks up B. Testing that all tasks woke up tells us very little about which value B could still read.

Here is the entire assignment I would start with.

> Work in a copy. Let callers drain once after three deliveries. Keep the option to drain after each delivery. Both modes should print each task’s own message. Include the compiler command and both outputs.

During review, try A, C, B. Nobody asked for alphabetical completion. I should check that each dependency arrived and that the task read the right value.

That distinction matters before we write a test. Otherwise an accidental order in the old scheduler can become a permanent obstacle to changing it.
