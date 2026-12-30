---
title: "C++20 协程消息调度器"
description: "先送 B，再送 A。消息已经到了，等待它的协程为什么还没有打印？"
---

这个[完整的单文件示例](https://github.com/aporix/aporix.github.io/blob/master/examples/scheduler.cpp)用一个线程、一张消息表、一张等待表和一个恢复队列。A 等 A，B 先等 A 再等 B，C 先等 B 再等 C。每个键只投递一次。

```sh
g++ -std=c++20 -Wall -Wextra examples/scheduler.cpp -o /tmp/scheduler
/tmp/scheduler
```

## 先猜一下输出

| 投递 | 这一步发生什么 | 打印 |
| --- | --- | --- |
| B | C 被唤醒，转去等 C。B 还在等 A | 无 |
| A | A 和 B 按登记顺序恢复。B 发现消息 B 已在表里 | A、B |
| C | C 完成第二次等待 | C |

## 三个调用的分工

`await_ready` 查消息表，`await_suspend` 把句柄登记到等待表，`await_resume` 读取消息。消息到达时只入队，由外层循环统一调用 `run_tasks()`。这样恢复中的协程即使投递新消息，也不用递归进入下一次恢复。

## 一个刻意保留的限制

`Task` 独占协程帧，等待表和队列只是借用句柄。示例让三个 Task 活到队列排空、等待结束。不能直接加一个超时分支销毁挂起的任务，队列里可能仍有指向该帧的句柄。

如果允许取消，得先从等待表撤销登记，并让已经入队的恢复动作失效。若允许同一键覆盖，还需定义等待者读到哪个版本。可以对照[取消与资源回收](/zh-cn/posts/2026-12-30-02-cancellation/)。
