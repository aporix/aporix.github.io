---
sidebar:
  hidden: true
title: "问题索引"
description: "从一种故障现象，找到相应的判断和验证办法。"
---

## 结果正确，过程也正确吗？

- [用户改口后，哪些计算可以保留？](/zh-cn/posts/2026-12-30-01-voice-commit/) 画出依赖，再试着把两项任务变成条件关系。
- [只看最终值会漏掉什么？](/zh-cn/projects/replay/) 故意放行一次过时写入。
- [编码 Agent 写完以后，谁验证？](/zh-cn/agents/) 用故障样本检验验收器。
- [工具能做什么，谁来授权？](/zh-cn/notes/why-agent-sandbox-matters/) 分开检查权限和结果。

## 变快之前先检查什么？

- [流式解码](/zh-cn/projects/code2wav/) 固定输入，数每个边界丢掉的采样点。
- [缓存复用](/zh-cn/posts/2026-12-30-03-kv-precision/) 区分计算路径和存储格式。
- [模型服务](/zh-cn/ai-infrastructure/) 把排队、重试和取消产生的成本算进去。
- [性能调优](/zh-cn/systems/performance-tuning/) 用相同负载重跑基准。

## 谁还持有状态？

- [请求取消](/zh-cn/posts/2026-12-30-02-cancellation/) 检查最后一次内存访问。
- [协程恢复](/zh-cn/systems/cpp-coroutines/) 找到等待表里句柄的所有者。
- [QUIC](/zh-cn/protocols/quic-reading/) 分清可靠交付和过期丢弃。
- [Kafka](/zh-cn/protocols/kafka-protocol-guide/) 按请求版本追踪分区和消费进度。

## 仍待验证

相同算力预算下，提前做推测计算带来的等待时间收益，何时会被无效工作挤占队列的代价抵消？我会固定输入轨迹，逐步提高改口频率，同时记录有效响应延迟和撤销后的计算量。
