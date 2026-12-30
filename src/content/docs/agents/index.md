---
title: "Where does verification time go?"
description: "A different way to keep time on the next prototype."
---

Imagine half an hour to implement a feature and two hours staring at the UI. Logging two hours of debugging seems fair until I try to build [the light control](/posts/2026-12-30-02-a2ui/) a second time. What would I do differently?

A stale query arrives after a successful write and moves the switch back. If we agreed on receipt ordering ahead of time, the implementation missed it. If this is the first time anyone has asked whether a read may override a write, we also spent time designing the behavior.

I want to keep a single line every time I stop. Preferably the question going through my head.

> Why did it switch back? When did that read start?

If I need timestamps and another reproduction, the tooling is missing something. If the timestamps are there and two people disagree on what a correct result looks like, we have a product decision to make. The screen recordings might be identical.

Another cost can disappear entirely. Sign in, navigate to the page, select the device, wait for state to refresh. How much of that does a better coding model save if I still have to repeat it after every edit?

Next time I want a small tool that delivers reads and write receipts in any order and can stop between them. Then I would rebuild the same card and count the occasions when only the real UI can settle the question. That count would help me decide whether to work on the tools or the instructions first.

[One local change](/agents/local-agent-operating-model/) · [Test the execution boundary](/notes/why-agent-sandbox-matters/)
