---
title: "Where did 115.6 ms of speech go?"
description: "The same codec sequence decoded cleanly in one pass and in offline chunks. Streaming it lost 2,775 samples."
date: 2026-12-30
tags: [voice, inference]
---

Give Code2Wav a sequence of codec codes. Decode it once in full, then stream it in six pieces. The second waveform is 2,775 samples shorter.

I want to zoom in on the seam between the first two pieces. You might expect to find the missing audio at the end of the first piece. The place to recover it is the **beginning of the second**.

## Stop asking the model to say it again

With Qwen3-Omni, I could hear a faint recurring click. The speech also sounded a little rushed. Generating the same sentence again makes a poor comparison. The Talker upstream can give you a different sequence of codes each time.

I kept one sequence and replayed it through Code2Wav three ways. First, decode the entire sequence in one call. Then give the decoder the whole input but let it chunk the work internally. Finally, deliver frames on a streaming schedule and send out the audio as each piece becomes available.

The first two waveforms matched sample for sample. Only the third was short.

That middle run matters. It cuts the input too. What does the streaming path use to decide how much audio it has **already sent**?

## The first cut

In this configuration, each frame accounts for 1,920 nominal output samples. The first four frames should give us 7,680. We get 7,125.

Off by 555.

If the decoder were running at a slightly different rate, doubling the window should roughly double the loss. The original experiment tried windows of 4, 50, 80, 100 and 116 frames. All five came up exactly 555 samples short at the right edge.

Take the schedule from the regression test, with up to 25 frames of history. Number the samples from zero and exclude the upper endpoint.

We send everything we have from the first chunk, `[0, 7125)`. Another 25 frames arrive. We keep the initial four as history, so the second decode actually covers 29 frames and returns `[0, 55125)`.

How much of that should we skip? The old code knew it had recomputed four frames. It skipped `4 × 1920` samples.

| Send | First sample | End, exclusive |
| --- | ---: | ---: |
| First | 0 | 7,125 |
| Second, old slice | 7,680 | 55,125 |
| Second, corrected | 7,125 | 55,125 |

The entire missing interval, `[7125, 7680)`, was sitting in the second output. We threw it away as history.

There is a quiet asymmetry here. Asking for the first slice up to 7,680 succeeds even when only 7,125 samples exist. But when we start the second slice, we take that requested endpoint literally.

We recomputed four frames. We had delivered a little less than four.

## Why five gaps in six chunks?

The cumulative frame counts are 4, 29, 54, 79, 104 and 116. Treat each window as the end of the utterance and you pay for six trims. Our single-pass reference pays for one, leaving five extra trims.

This Python 3.10+ example tracks sample positions. It catches omissions, duplicates and splices that preserve the length but change the sequence. It produces no sound. You can also [change the chunk size in your browser](/projects/code2wav/).

```python
from itertools import pairwise

up, trim = 1920, 555
cuts = [0, 4, 29, 54, 79, 104, 116]
reference = list(range(cuts[-1] * up - trim))

def stitch(repair):
    out = []
    for sent, end in pairwise(cuts):
        history = min(25, sent)
        left = sent - history
        window = range(left * up, end * up - trim)
        skip = history * up
        if repair:
            shortfall = (end - left) * up - len(window)
            skip = max(0, skip - shortfall)
        out.extend(window[skip:])
    return out

before, after = stitch(False), stitch(True)
print(len(reference), len(before), len(after))
print(before[7123:7128])
print(after[7123:7128])
assert after == reference
```

```text
222165 219390 222165
[7123, 7124, 7680, 7681, 7682]
[7123, 7124, 7125, 7126, 7127]
```

The last two lines tell me more than the first. Padding the first chunk with 555 zeros could make the lengths agree and leave an audible click.

## Why the patch has no 555 in it

For each row, compare its nominal endpoint with the available output width. Move the slice start back by the positive shortfall, stopping at zero. The first chunk has no history and still starts at zero.

A single request hides a useful edge case. Say a batch has rows of 30 and 20 valid frames. The output width is `30 × 1920 − 555`. The long row falls short. The shorter row can reach its entire 20-frame endpoint. Applying one correction to the whole batch could send an extra piece of the shorter row twice. That is why the regression suite includes a two-row test.

The fix also depends on enough overlap. Two disjoint windows give the next slice no way to recover the gap.

Back on the real model, both eager and CUDA graph runs matched the single-pass length on the 116-frame input. Mean absolute waveform difference fell from 0.0415 to 0.0016. Some difference remains. To investigate that I would vary the history length alone and compare waveforms around the seams.

The symptom was a faint tick. The question that pinned it down was why sample 7,124 had 7,680 for a neighbor.

[Original experiment and discussion](https://github.com/vllm-project/vllm-omni/pull/4706) · [Patch and regression tests](https://github.com/vllm-project/vllm-omni/pull/4706/files)

The model measurements are from the original PR. Only the sample-index experiment above was rerun for this article.
