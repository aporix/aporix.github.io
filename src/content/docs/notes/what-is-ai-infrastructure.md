---
title: "Who pays for work after cancellation?"
description: "The client has left. The executor is still running."
---

Imagine cancelling a request and watching the quota keep falling ten seconds later. Did the cancellation go through? Do I have to pay for those ten seconds?

The executor knows when computation stopped. The gateway knows when the cancellation arrived. The product may promise to stop charging at receipt. All three facts can coexist.

Keep only the earlier timestamp and the busy device disappears from the cost report too soon. Keep only the later one and the customer may be overcharged.

I want to reconcile the usage we bill with the resources we consumed. The difference is worth investigating. It could be a stop message stuck in a queue or a computation that cannot stop midway.

[One operation, two attempts](/ai-infrastructure/) · [Returning a buffer](/posts/2026-12-30-02-cancellation/)
