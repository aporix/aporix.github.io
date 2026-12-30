# Aporix

[简体中文](https://aporix.github.io/zh-cn/) · [English](https://aporix.github.io/) · [待解问题](https://aporix.github.io/zh-cn/notes/writing-backlog/)

I write in Chinese and English about speech, inference and the systems I build.

## Examples

| Question | Read | Verify |
| --- | --- | --- |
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

## Editorial choices

Publish when experience or evidence changes the answer to a question. There is no posting quota or checklist of topics to cover.

When a dependency, model or workload changes, revisit the claims that relied on it. Record the tested version and what changed. Keep the original publication date and set `updated` for a substantive revision. If an article no longer helps a reader make a decision, retire it and remove links in both languages.

## Publish a paired article

- Keep maintained pages under `src/content/docs/`. Put dated articles in `src/content/posts/<slug>/index.md` with `title`, `description`, `date` and `tags`.
- Mirror each path under the collection’s `zh-cn/` directory. Keep slugs, dates and tags aligned for language switching. English uses the site root.
- Use relative paths for local images. Mermaid diagrams use fenced `mermaid` blocks.
- Keep paths stable when revising a post. Label measured results, synthetic cases and proposed experiments. Give a reproducible example or link to the upstream evidence.
- A push to `master` builds and deploys GitHub Pages. Verify both languages and feeds before merging.
