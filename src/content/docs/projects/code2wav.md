---
title: "The missing 555 samples at each chunk boundary"
description: "How I isolated a streaming audio defect in vLLM-Omni PR #4706 by fixing the input and counting samples."
---

There was a faint click in the speech, and the whole utterance sounded rushed. Asking the model to say it again would give me two different inputs to compare.

For [vLLM-Omni #4706](https://github.com/vllm-project/vllm-omni/pull/4706), I kept the codec sequence fixed and fed it into both single-shot and streaming decoding. That turned a listening problem into an integer check.

## Why five gaps?

In this Qwen3-Omni experiment each decoded window fell 555 samples short of its frame count times the upsampling factor. At 24 kHz that is about 23.1 ms. The next window recomputed some history but skipped it according to the nominal length. Both windows omitted the same tail.

A single-shot decode also pays one final trim. Six chunks therefore introduce five *additional* gaps. That gives a prediction before listening.

**5 × 555 = 2,775 samples, or about 115.6 ms.**

| Same 116 input frames | Before vs single-shot | After vs single-shot |
| --- | --- | --- |
| Eager length difference | −2,775 | 0 |
| CUDA graph length difference | −2,775 | 0 |
| Mean absolute waveform difference on both paths | 0.0415 | 0.0016 |

These measurements come from the original merged PR. I did not rerun the model for this note.

## Fix and limit

Measure the shortfall from the actual output and move the start of the slice back into the overlapping history, clamping at zero. The next window can then supply the missing samples. The value 555 belongs to this configuration. Without enough history a slice adjustment alone cannot recover missing information.

Length matched exactly. The residual waveform difference still called for a separate look at context. The test I would reuse is simple. **Fix the input, vary the chunk count and check whether the error accumulates at every boundary or appears once at the end.**

[Patch and regression tests](https://github.com/vllm-project/vllm-omni/pull/4706/files) · [Projects](/projects/)
