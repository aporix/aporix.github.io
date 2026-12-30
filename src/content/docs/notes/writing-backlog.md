---
title: "Open questions"
description: "A few questions that got sharper as I wrote."
---

### Could I recompute just a few words?

If the [interrupted reply](/posts/2026-12-30-01-voice-commit/) is already in the cache, it is tempting to trim at the last complete word. Text, audio and the playback cursor may not agree on that word. Given just the last reliable playhead, what cheaper reference could replace replaying the whole turn? I want a case where partial recomputation fails first.

### Whose time does speculation save?

On one request the arithmetic looks easy. Guess correctly and save a few hundred milliseconds. Guess wrong and discard the result. In a busy queue, someone else may spend those milliseconds waiting. In the next load test I would separate out requests that used none of the speculative work. [Queues and retries](/ai-infrastructure/)

### How detailed should a request be?

Spelling out receipt ordering might help the [switch example](/posts/2026-12-30-02-a2ui/) work on the first attempt. If a person specifies every branch in advance, how much effort have we actually saved? I want a timer on the writing of the requirements too.
