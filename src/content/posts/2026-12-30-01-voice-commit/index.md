---
title: "What should a voice assistant remember after an interruption?"
description: "The model has finished the sentence. The speaker is halfway through it. The user says, “That one.”"
date: 2026-12-30
tags: [voice, systems]
---

One thing about full-duplex speech still bothers me. If audio keeps coming in and the model can talk while it listens, where can I stop the conversation and debug just five seconds of it?

Imagine this exchange.

> **User**   Which two shops nearby are still open?
>
> **Assistant**   The first one is by the east gate …
>
> **User**   That one, please.

Suppose the model had already written “The first one is by the east gate, the second is by the west gate, and the one at the west gate stays open until ten.” Speech synthesis had reached “west gate.” When the user started talking, the speaker had only just played “east gate.”

Put the entire generated text into the conversation and “that one” may resolve to the west gate. Drop the interrupted reply and we lose the east gate too.

Could we just sort the messages by time? The model writes ahead, the speaker plays at its own pace and the listener starts answering somewhere in between. A neatly ordered list of messages arriving at the server still leaves me guessing what had played when the user spoke.

## A test that ends too soon

The assistant is halfway through a sentence. The user speaks. Playback stops promptly. Does that settle interruption handling?

I want to test one more line. Keep the candidates, generated text and user’s “that one” identical. Change only the amount of speech played before the interruption.

| Point of interruption | What the next reply can safely assume |
| --- | --- |
| “The first one is by …” | Neither location has been introduced in speech. |
| Just after “east gate” | East has been mentioned. We cannot claim the user just heard about west. |
| After both shops | Both have been mentioned. “That one” may still need clarification. |

I hesitate to make “select the east gate” the answer key for row two. The user could have been looking at the other shop on a screen. Even a perfect playback receipt tells us little about comprehension.

So take the screen away. One reply I can mark wrong is “You mean the west gate shop I just told you about?” when “west gate” never played.

The transcript, generated text and interruption latency could all look fine in that run.

## What I mean by a commit

It is easy to read *commit* as a flag on a completed request. I have a more specific debugging need. When the next turn starts, I want a snapshot of the history it can rely on. With that snapshot and the next input, I should be able to replay the second half on its own.

Both shops belong in the search result. The first shop is the only introduction we can confirm reached the speaker. The unsaid half belongs in the debug record. The assistant can introduce the west gate next. It cannot treat it as shared knowledge yet.

Separating these facts saves us another search and spares the next turn from guessing which parts of a speculative answer count.

The playback reports themselves can arrive late. Say the player reports frame 40, the server sees the interruption and then a report for frame 52 arrives. Were those twelve frames played before or after the interruption?

I cannot tell from arrival order. If playback and interruption share a device, I would have it capture the playhead and the audio ID together when it handles the interruption. Otherwise I would keep an interval of uncertainty. If a boundary cuts through a word, leave that word out of the confirmed transcript.

## Can the model still remember the wrong thing?

Possibly. If inference kept moving forward in the same context, the unspoken “west gate” may already be in model state. Truncate the text in the application but reuse the old cache, and the application and model may carry different histories.

This is why I want those five seconds in isolation. At the same interruption point, I would continue once from the live state and once from a context rebuilt from confirmed history. Keep the search results in both, with the same distinction between what we found and what we introduced. Then change only the unspoken ending and see if the next answer follows it.

Rebuilding the context gives me a reference. Which parts of the old state I can reuse will depend on the interfaces the model exposes. A turn ID alone cannot tell me that.

I once compared this to analog-to-digital conversion. I still like half of the analogy. People keep talking, and somewhere inside the system I need a piece small enough to play back, compute again and change. The other half breaks down. We can sample sound at fixed intervals. Sometimes it takes the start of the next sentence to tell us where the previous one actually ended.

[A smaller experiment with a pending write](/projects/replay/) isolates ordering. It does not simulate playback or model caches.
