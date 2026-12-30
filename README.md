# Aporix

[简体中文](https://aporix.github.io/zh-cn/) · [English](https://aporix.github.io/) · [问题索引](https://aporix.github.io/zh-cn/notes/writing-backlog/)

A bilingual engineering notebook about real-time interaction, inference, network protocols and the cost of verifying software.

## Start with evidence

| Question | Read | Verify |
| --- | --- | --- |
| Why did a stream lose audio? | [中文](https://aporix.github.io/zh-cn/projects/code2wav/) · [English](https://aporix.github.io/projects/code2wav/) | [Upstream patch](https://github.com/vllm-project/vllm-omni/pull/4706) |
| Can a stale result create an alarm? | [中文](https://aporix.github.io/zh-cn/projects/replay/) · [English](https://aporix.github.io/projects/replay/) | [Replay tests](tests/replay.test.mjs) |
| Who resumes a suspended coroutine? | [中文](https://aporix.github.io/zh-cn/systems/cpp-coroutines/) · [English](https://aporix.github.io/systems/cpp-coroutines/) | [C++20 example](examples/scheduler.cpp) |

## Run locally

Use Node.js 22.12+ and the committed lockfile.

```sh
npm ci
npm run dev
```

```sh
npm test
npm run build
npm run preview
```

The build checks local links and paired routes, including tags. The replay uses no network calls or device access. To run the independent C++ example with a C++20 compiler, use the following commands.

```sh
g++ -std=c++20 -Wall -Wextra examples/scheduler.cpp -o /tmp/scheduler
/tmp/scheduler
```

## Publish a paired article

- Keep maintained pages under `src/content/docs/`. Put dated articles in `src/content/posts/<slug>/index.md` with `title`, `description`, `date` and `tags`.
- Mirror each path under the collection’s `zh-cn/` directory. Keep slugs, dates and tags aligned for language switching. English uses the site root.
- Use relative paths for local images. Mermaid diagrams use fenced `mermaid` blocks.
- Preserve published paths. Label measured results, synthetic cases and proposed experiments. Give a reproducible example or link to the upstream evidence.
- A push to `master` builds and deploys GitHub Pages. Verify both languages and feeds before merging.
