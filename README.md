# Aporix

[简体中文](https://aporix.github.io/zh-cn/) · [English](https://aporix.github.io/)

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

The build checks local links and paired routes. Article indexes only appear when there is published work. Both RSS feeds remain available to existing subscribers.

## Editorial choices

Keep the front page focused on the questions I pursue and the terms on which I want to collaborate. A public piece should give a peer a reason to change a decision. Explain the original assumption, what challenged it and what someone else can verify. Keep reading notes, drafts and unfinished experiments out of this public repository. There is no posting quota.

When a dependency, model or workload changes, revisit the claims that relied on it. Record the tested version and what changed. Keep the original publication date and set `updated` for a substantive revision. If an article no longer helps a reader make a decision, retire it and remove links in both languages.

## Publish a paired article

- Keep maintained pages under `src/content/docs/`. Put dated articles in `src/content/posts/<slug>/index.md` with `title`, `description`, `date` and `tags`.
- Mirror each path under the collection’s `zh-cn/` directory. Keep slugs, dates and tags aligned for language switching. English uses the site root.
- Use relative paths for local images. Mermaid diagrams use fenced `mermaid` blocks.
- Keep paths stable when revising a post. Label measured results, synthetic cases and proposed experiments. Give a reproducible example or link to the upstream evidence.
- A push to `master` builds and deploys GitHub Pages. Verify both languages and feeds before merging.
