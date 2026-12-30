---
title: "实验与代码"
description: "有的例子只需要浏览器，另一个需要 C++20 编译器。"
---

[试着把语音切成不同大小的块](/zh-cn/projects/code2wav/)。第一次勾上修复，缺口消失。再关掉历史重叠，缺口回来。这个小实验复现了[我在 vLLM-Omni 修过的切片问题](/zh-cn/posts/2026-12-30-00-code2wav/)，只计算采样点编号，不需要模型权重。

[让旧请求晚一点回来](/zh-cn/projects/replay/)。这里特意做了一个错误开关。可以让界面上最后一条结果完全正确，同时给用户留下两个闹钟。

[编译一份 C++20 协程调度器](/zh-cn/systems/cpp-coroutines/)。消息到达顺序是 B、A、C。试着先猜程序会打印什么，再看执行结果。

[本站源码](https://github.com/aporix/aporix.github.io) · [其他公开工作](https://github.com/aporix)
