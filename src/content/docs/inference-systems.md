---
title: "Inference systems"
description: "Three controlled comparisons for queuing, numerical drift and memory lifetime."
---

When debugging serving I fix the input and decide what may vary. Three symptoms that look like a model change need very different evidence.

## Why did the first output slow down?

Short requests are fast alone and slow beside long prefixes. Record arrival, compute start, first output, final output and release. Compare waiting time before compute time. Break down by length so a global average cannot hide the affected group.

## Why did identical inputs diverge?

Fix weights, tokenization, sampling and suffix tokens. Repeat an identical batch to measure baseline variation, then change batch size or neighbors. Locate the first numerical difference and record the gap between the top two candidates. A small perturbation can flip a near tie. After free generation diverges the inputs also differ.

The [cross-precision KV experiment](/posts/2026-12-30-03-kv-precision/) separates serialization from producer arithmetic. The [audio case](/posts/2026-12-30-00-code2wav/) removes upstream randomness entirely.

## Why is memory still high?

Track referenced blocks, free reusable blocks and the allocator’s total separately. Admit another identical batch. If the blocks return and the next batch reuses them, a high total alone is weak evidence of a leak. If free capacity keeps shrinking, inspect cancellation, shared prefix references and the last device access.

[Cancellation](/posts/2026-12-30-02-cancellation/) · [Retry costs](/ai-infrastructure/)
