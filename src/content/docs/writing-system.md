---
title: "How I write engineering notes"
description: "Connect an observation to evidence and limits through a testable prediction."
---

I start with one question and keep my original guess. Take [the audio gap](/projects/code2wav/).

| What to preserve | Example |
| --- | --- |
| Question | Why does streamed speech sound slightly rushed? |
| Prediction | A fixed loss per boundary scales with boundary count |
| Evidence and scope | Compare whole and chunked decoding on identical codec input |
| Counterexample | Equal lengths can still hide waveform differences |
| Next test | Vary the overlap alone |
| Public evidence | Merged patch and regression tests |

## How to check the work

[Posts](/posts/) keep the question and the reasoning. [Projects](/projects/) hold code and experiments. The [question index](/notes/writing-backlog/) connects similar symptoms across systems.

I distinguish measurements, synthetic examples and proposed tests. I describe the conditions behind public results and omit figures I cannot substantiate.
