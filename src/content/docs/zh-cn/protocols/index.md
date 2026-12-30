---
title: "网络协议"
description: "从“发出后没等到回复”开始排查。"
---

用户点了两次，服务端记录了两次操作，网络里又恰好发生过重传。我会先按层列证据。传输重发、客户端重试、消费端再次处理各有自己的编号和边界。

1. [协议地图](/zh-cn/protocols/network-protocol-map/) 从超时反推要保留的标识。
2. [QUIC 的可靠流与数据报](/zh-cn/protocols/quic-reading/) 给控制指令和实时数据选择交付语义。
3. [Kafka 协议指南](/zh-cn/protocols/kafka-protocol-guide/) 沿着分区、批次和消费位点定位重复。

最后问应用一个问题。它能用第一次操作的标识查结果吗？若不能，单凭超时就决定重试，可能把未知结果变成重复动作。
