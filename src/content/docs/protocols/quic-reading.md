---
title: "QUIC · Is a late frame still useful?"
description: "Start with the playout deadline when choosing transport for control and audio."
---

Frame 10 is missing. Frames 11 and 12 have arrived. Suppose the player has 20 ms left to decide whether to skip the gap.

## One stream or independent datagrams?

- A reliable stream delivers bytes in order. The reader waits at a gap. A separate control stream isolates that ordering dependency, while congestion capacity is still shared.
- With QUIC DATAGRAM support negotiated, lost datagrams are not retransmitted by the transport. The application handles reordering, loss, expiry and decoding dependencies. Congestion control still applies.

I would carry session configuration on a reliable stream. For media that expires and tolerates loss, I would evaluate datagrams. A complete recording for transcription gives late audio a very different value.

## A comparison

Hold the input and loss trace fixed. Compare time to first playable audio, fraction of frames usable before deadline, longest gap and tail latency of control responses. Place stream recovery delays and datagram loss on the same playout timeline.

See [RFC 9000 `2](https://www.rfc-editor.org/rfc/rfc9000.html#section-2) and [RFC 9221 `5](https://www.rfc-editor.org/rfc/rfc9221.html#section-5). The [Chinese QUIC draft notes](https://quic.readthedocs.io/zh/latest/) and [loss recovery notes](https://quic-lr-draft-zh.rtfd.io) provide historical context.
