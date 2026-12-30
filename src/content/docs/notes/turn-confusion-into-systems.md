---
title: "The process is alive. Why has the queue stopped?"
description: "A small stall you can trace on paper."
---

Imagine one worker. It takes an item, processes it and posts a continuation to the same queue. When the queue is full the producer waits.

Give the queue one slot.

The worker takes A. Another producer puts B in the empty slot. The worker finishes A and tries to enqueue A′. There is no room, so the worker goes to sleep.

Who takes B?

The process is alive. The locks can all be acquired in the intended order. Even ten thousand slots will not help if producers can fill the last one at just that moment. At low load nobody happens to claim it.

Run A′ inline? What if A′ creates A″? B might starve. Reserve one slot for continuations? Now I need an upper bound on how many each item can create.

I like shrinking the queue to one because it forces the question. What is the only thread that can take B waiting for?
