---
title: "I asked Codex for a card with a switch. Then I opened yesterday’s chat."
description: "I thought I needed to decide how to stream text and UI together. One light switch stopped me a step earlier."
date: 2026-12-30
tags: [agents, ui]
---

I tried A2UI recently and used Codex to put together a demo. My first reaction was that getting this into a product could be expensive.

I need to qualify that. I left quite a bit of my understanding of the system out of the instructions. Which state already existed? Who had the last word? Who cleaned up an expired action? I was still working out some of those answers myself. Individual pieces ran. Once I put them together I kept watching, debugging and correcting things. From that one attempt I cannot tell how much of the difficulty came from the tool and how much came from questions I had left unanswered.

One of them has become fairly concrete. A chat contains a line of text and a card the user can act on. How far apart can those two things get?

## Just checking the light

Take a light as an example.

“Is the light on?” The reply says “Yes.” Underneath is a switch in the on position. A little later somebody turns the light off at the wall.

When I reopen the conversation, where should the switch be?

Leave it on and it agrees with the original answer. But to turn the light on now, I have to start by turning an apparently lit lamp off. Refresh the card and the switch is off right below the word “Yes.” At a glance the model looks wrong.

I have not touched the switch yet.

My original question was whether the text and UI could share a stream. Give them completely separate streams. Somebody still has to decide what goes next to yesterday’s “Yes.”

## What if I leave out the switch?

I could change the line to “It was on when I checked just now.” Tomorrow, even “just now” will be wrong. Give the observation a timestamp.

For a conversation that only needs to answer the original question, “The light was on at 14:03” and a “Check again” button might do. I may not need a switch.

Put a switch there and people will reasonably treat it as a live control. Should old messages fetch fresh state when they scroll into view? With the device offline, do we show the last reading or disable the switch? If there are five cards for this lamp in one conversation, how many do we refresh?

Each question looks small on its own. Five independently generated cards making five requests and managing five sets of callbacks is where I start to worry.

## Who gets to say “It’s on”?

The card last read “off.” I tap the switch, it moves immediately and I leave the page while the acknowledgement is in flight. Then I come back.

If “turning on” lived only inside the card, destroying the page lost the operation as far as the UI is concerned. The command may still be running. A fresh read of “off” does not prove failure either. The read could have overtaken the command.

To hand that problem to an implementer I need to answer at least one question. Can we look up the outstanding operation when the page opens again? If the only two capabilities are issuing a command and reading the current value, there is an interval when the outcome is unknown. A smoother animation cannot supply a missing receipt.

The lamp is a stand-in. It helped me see what was bothering me about the original demo. Text and controls belong together when they are generated. A control can keep living long after the sentence has been read. Tying them together forever feels wrong. Treating them as unrelated from the beginning feels wrong too.

## One more run I would like to try

I would give Codex two copies of the same starting code. One gets “Check the light, show its state and let me control it.” The other gets a few additional decisions about the time the old reply refers to, who keeps pending operations and what the page can look up on return. Replay the same user actions and mock receipts against both, swapping the order a few times.

What I want to record is each occasion I stop to change the code. Sometimes the requirement was clear and the implementation missed it. Sometimes seeing the screen was the first time I realized I had a decision to make.

When I said verification was expensive, I charged both kinds of time to the same account. I have yet to measure them separately.
