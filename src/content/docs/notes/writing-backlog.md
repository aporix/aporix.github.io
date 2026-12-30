---
sidebar:
  hidden: true
title: "Question index"
description: "Find an engineering test by the symptom it investigates."
---

## Can a correct final value hide a failure?

- [Voice corrections](/posts/2026-12-30-01-voice-commit/) · Turn independent tasks into conditional ones.
- [Two alarms](/projects/replay/) · Let a stale write through on purpose.
- [Agent verification](/agents/) · Challenge the evaluator with a known failure.
- [Tool permissions](/notes/why-agent-sandbox-matters/) · Check authority separately from results.

## What should we check before claiming a speedup?

- [Streaming audio](/projects/code2wav/) · Fix the input and count samples lost per boundary.
- [Cache reuse](/posts/2026-12-30-03-kv-precision/) · Separate producer arithmetic from storage format.
- [Model serving](/ai-infrastructure/) · Account for queues, retries and cancellations.
- [Performance tuning](/systems/performance-tuning/) · Repeat under identical load.

## Who still holds the state?

- [Cancellation](/posts/2026-12-30-02-cancellation/) · Locate the final memory access.
- [Coroutines](/systems/cpp-coroutines/) · Find the owner of a waiting handle.
- [QUIC](/protocols/quic-reading/) · Decide which data can expire.
- [Kafka](/protocols/kafka-protocol-guide/) · Track partitions and progress by request version.

## Still open

With a fixed compute budget, when does speculative work cost more queue time than it saves? I would replay the same inputs with increasing correction rates, tracking useful response latency and work after cancellation.
