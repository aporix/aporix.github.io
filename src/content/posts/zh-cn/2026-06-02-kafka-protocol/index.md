---
title: Kafka 协议阅读笔记
description: 沿着客户端请求追踪分区、批处理与消费进度。
date: 2026-06-02
tags: [kafka, protocols]
---

我会先拿一条消息，追踪它在各类请求里留下的痕迹。

1. 从 Metadata 找到目标分区的 leader。
2. 看 Produce 把哪些记录装进同一批。
3. 从 Fetch 的位置和返回记录判断消费者读到了哪里。
4. 对照实际 API 版本读字段，避免用新版本的结构解释旧报文。

[完整的 Kafka 协议指南](/zh-cn/protocols/kafka-protocol-guide/)
