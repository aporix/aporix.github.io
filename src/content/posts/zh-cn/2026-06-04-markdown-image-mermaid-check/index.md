---
title: Markdown 图片与 Mermaid 渲染检查
description: 在同一篇文章里检查相对路径图片与文本图表。
date: 2026-06-04
tags: [writing, mermaid, images]
---

## 引用本地图片

中文版直接复用原文的 SVG。修改图片时只需维护一份。

![写作流程](../../2026-06-04-markdown-image-mermaid-check/writing-workflow.svg)

## 文本图表

```mermaid
flowchart TD
  Draft["写作"] --> Asset["引用图片"]
  Asset --> Diagram["添加图表"]
  Diagram --> Build["构建"]
  Build --> Publish["发布"]
```

浏览器应当显示一张流程图和一张本地图片。
