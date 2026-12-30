---
title: "C++20 coroutine message scheduler"
description: "Deliver B before A. Why does the coroutine that needs B still print nothing?"
---

The [complete single-file example](https://github.com/aporix/aporix.github.io/blob/master/examples/scheduler.cpp) uses one thread, a message map, a waiter map and a resume queue. A waits for A. B awaits A then B. C awaits B then C. Each key arrives once.

```sh
g++ -std=c++20 -Wall -Wextra examples/scheduler.cpp -o /tmp/scheduler
/tmp/scheduler
```

## Predict the output

| Delivery | Action | Prints |
| --- | --- | --- |
| B | C resumes and waits for C. B still needs A | Nothing |
| A | A and B resume in registration order. B finds its second message ready | A, B |
| C | C finishes its second wait | C |

## Where scheduling happens

`await_ready` looks in the message map. `await_suspend` registers a handle. `await_resume` reads the message. Delivery queues resumes. Only the outer loop calls `run_tasks()`, so a coroutine can deliver another message without recursively resuming a waiter.

## An intentional limit

Each `Task` owns its frame. Waiters and queued callbacks borrow handles. All three owners live until the queue drains and all waits finish. Destroying a suspended task on timeout could leave a handle in the queue.

Cancellation would need to unregister waiters and invalidate queued resumes. Reusing a key would also require a rule for which version each waiter sees. See [buffer lifetimes](/posts/2026-12-30-02-cancellation/).
