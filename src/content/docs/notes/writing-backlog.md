---
title: "Open questions"
description: "A few questions that got sharper as I wrote."
---

## Whose time does speculation save?

On one request the arithmetic looks easy. Guess correctly and save a few hundred milliseconds. Guess wrong and discard the result. In a busy queue, someone else may spend those milliseconds waiting. In the next load test I would separate out requests that used none of the speculative work. [Queues and retries](/ai-infrastructure/)

## How detailed should a request be?

Spelling out every branch may help the code work on the first attempt. How long did it take to specify those branches? Next time I want to start the clock when I begin writing the requirements.
