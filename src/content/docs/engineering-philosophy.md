---
title: "Simple for whom?"
description: "Omit one state and every caller may have to guess."
---

I like simple designs. When two things look alike I want to see how far I can get with a single concept.

Take an asynchronous operation that returns success or failure. One fewer branch for the programmer. Easy documentation. Then someone asks which one a timeout should return.

Failure? The server may have finished. Success? We do not know whether the request arrived.

The easy decision is to return failure and add a sentence telling callers to check the outcome themselves. Now imagine reading three clients a few months later. One retries. One looks the operation up. One swallows the error and leaves the old value on screen. Understanding a single timeout takes a tour through all three programs.

Keep “outcome unknown” and the interface grows a state. But how can the caller find out what happened? Which ID should it use? How long does that ID last? What does a failed lookup mean after that?

Adding an enum alone buys very little.

I have no universal rule for where this belongs. I like to write a little code on both sides of an interface. First the simplest caller, then one that handles timeouts. If the second needs to know exactly when the service persists a result and when it sends a receipt, I go back and look at what I just simplified away.

[Can a retry change the order?](/protocols/network-protocol-map/)
