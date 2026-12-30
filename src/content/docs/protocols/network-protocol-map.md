---
title: "Protocol map · Can a retry change order?"
description: "A reconnect can invalidate reasoning based on order within one connection."
---

A client sends A and loses the connection. On a fresh connection it sends B and then retries A. The server may already have executed A, or it may see only B followed by the retry.

| Layer | Keep | Still unknown |
| --- | --- | --- |
| TCP, TLS | Connection and close times | Did the application commit? |
| HTTP/2, HTTP/3 | Connection, stream, status | Which stream changed state first? |
| WebSocket, RPC | Session, message, attempt | Did the last action before reconnect succeed? |
| Application | Operation ID, expected version, receipt | Are downstream effects still pending? |

## Two operations, two rules

“Seek to 30 seconds” can carry an expected version checked atomically by the receiver. “Skip forward ten seconds” also needs duplicate detection for that increment. Persist the deduplication record with the local change and specify a retention window.

Let the first commit succeed, drop its reply and reconnect. Simulating only a failed send misses this interval.

[QUIC delivery](/protocols/quic-reading/) · [Application commits](/posts/2026-12-30-01-voice-commit/)
