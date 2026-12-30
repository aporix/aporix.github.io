---
title: What will I need next time?
description: Picking up a debugging session where it stopped.
---

“Occasional stall. Suspect the thread pool.” In six months I will have to guess all over again.

I would rather keep the sequence that made it stall.

> Use one worker and a queue with one slot. As soon as the worker takes A, insert B. Now let A enqueue its continuation.

Next time I can stop at the same point and [see who is waiting for whom](/notes/turn-confusion-into-systems/).
