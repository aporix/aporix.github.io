---
title: "A fast first token and a slow-sounding answer"
description: "Put generation and playout on the same clock."
---

Imagine the first word appears 200 ms after a tap. At 400 ms the synthesizer delivers 120 ms of audio. Playback starts immediately. The next chunk arrives at 650 ms.

The player runs dry at 520 ms. That leaves a 130 ms pause.

Move the first chunk 50 ms earlier while keeping the second fixed. The first sound comes sooner and the pause grows to 180 ms. Delay playback by 130 ms instead and the chunks just meet.

That extra wait at the beginning might still feel slow. I want to know where the second chunk spent those 130 ms. Was synthesis still running, or was finished audio waiting for a packet to fill up?

These numbers are illustrative. For a real trace, I would first record arrival at the player and playable duration for each chunk. With arrival times alone I cannot even tell whether the player ran dry.

If every chunk arrives in time and a tick persists, [check whether adjacent samples join up](/posts/2026-12-30-00-code2wav/).
