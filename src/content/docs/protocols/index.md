---
title: "Network protocols"
description: "Start with a missing reply and trace the responsibility for a retry."
---

The user clicked twice. The server recorded two operations. A packet was also retransmitted. I would separate transport recovery, client retries and repeated consumer processing using the identifiers available at each layer.

1. [Protocol map](/protocols/network-protocol-map/) · Pick the identifiers that survive a timeout.
2. [QUIC streams and datagrams](/protocols/quic-reading/) · Choose delivery semantics for control and media.
3. [Kafka protocol guide](/protocols/kafka-protocol-guide/) · Trace partitions, batches and consumer positions.

Can the application look up the outcome by the original operation ID? Without that, a blind retry may turn an unknown outcome into a duplicate action.
