---
title: "Can a quantized model reuse KV from the original weights?"
description: "A scalar counterexample separates weight precision from cache storage. Three controls test the hybrid path."
date: 2026-12-30
tags: [inference, runtime]
---

Suppose a service shares a long prefix. Could an offline worker with the original weights prepare its keys and values for a quantized decoder?

**I would evaluate this as a hybrid inference path.** To reproduce the quantized model’s own prefill, I would start with caches produced by that same path.

## One multiplication

Take one projection component with input 2. A hypothetical quantizer maps the original weight 0.49 to 0.50. Ignoring other rounding, the two keys are 0.98 and 1.00. Storing both in the same high-precision format preserves the difference.

This only disproves guaranteed equivalence. It tells us neither whether a token will change nor which path will score better. At deeper layers the inputs to the projections can differ too.

## Three runs

Fix tokens, positions, masks, adapters, layout and cache storage precision. Feed identical suffix tokens at each step to prevent sampling from changing the comparison.

| Run | Prefix | Suffix | Purpose |
| --- | --- | --- | --- |
| A | Online quantized prefill | Quantized | Serving baseline |
| B | Reload a prefix from the same quantized model | Quantized | Check the cache round trip |
| C | Reload a prefix from the original weights | Quantized | Isolate the changed producer |

Compare A with B first. Investigate the split point, a duplicated last prefix token and variation from batch shape if they disagree. Then compare B with C. Sample per-layer KV and compare logits, candidate rankings and task scores at matching positions. Only then allow free generation.

Charge cache reads, transfers, conversions and queuing against the prefill time saved. For short prefixes a hit can make the request slower.

## Cut just before the last token

My worry is that A and B might both answer ten questions correctly and convince me the cache round trip works. Try a short token sequence, 11, 22, 33. Leave sampling off.

Run A in one pass and take the distribution at position 2, counting from zero. For B cache just 11 and 22, restore them and put 33 at position 2. It is surprisingly easy to feed 22 again and measure 11, 22, 22, 33. It runs. It might even finish the sentence plausibly.

Move the cut left by one token. Cache 11 and feed 22, 33. If a large difference disappears, print the actual tokens, positions and valid cache length at every step. The original weights have yet to enter the experiment.

Even if both checks pass, what if C scores better than A? When reproducing a deployed model, a higher mean can hide changes to previously stable answers. When choosing a path for a new service, I would be very interested in that score.

## A release criterion

Include producer identity and version in the cache key and scope reuse to the appropriate tenant. Set a quality tolerance on replay data. Measure time to first output on cold starts, warm hits and misses. Without those controls I would keep the hybrid path opt-in.

[vLLM’s KV cache quantization guide](https://docs.vllm.ai/en/latest/features/quantization/quantized_kvcache/) covers storage and scaling. The three runs here are a proposed experiment. I have no benchmark results for them yet.

[More inference experiments](/inference-systems/)
