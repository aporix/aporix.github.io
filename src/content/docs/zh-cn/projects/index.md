---
title: "项目与实验"
description: "从上游合并记录、源码和反例检查工程判断。"
---

## 上游贡献

[流式音频为什么会变短？](/zh-cn/projects/code2wav/) 记录我在 vLLM-Omni 中修复的分块解码问题。先按边界数量预测误差，再对照 [已合并的 PR #4706](https://github.com/vllm-project/vllm-omni/pull/4706) 中的测量与测试。

## 可运行的例子

- [两个闹钟](/zh-cn/projects/replay/) 在浏览器里改变回调顺序。关掉版本检查，观察错误如何逃过只查最终状态的测试。
- [C++20 消息调度器](/zh-cn/systems/cpp-coroutines/) 按 B、A、C 的顺序投递消息，看三个协程各在何时恢复。

## 站点

[本站源码](https://github.com/aporix/aporix.github.io) 包含双语文章、示例和测试。[GitHub 个人主页](https://github.com/aporix) 概括了我的长期兴趣。[关于与合作](/zh-cn/about/) 介绍我愿意怎样参与一个共同的问题。
