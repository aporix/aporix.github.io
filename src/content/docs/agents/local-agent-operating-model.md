---
title: Local Agent Operating Model
description: A practical model for using coding agents without losing engineering control.
---

Coding agents are most useful when they are treated as local engineering operators, not as invisible magic. The working model is simple: keep the repository readable, keep the task bounded, and make every external action auditable.

## Where agents help

- reading unfamiliar code and summarizing the actual shape of the system
- making small, scoped edits across multiple files
- running repeatable checks after a change
- turning scattered notes into durable documentation
- preparing migrations, cleanup passes, and repository maintenance

## Boundaries

An agent should not become the owner of ambiguous product direction. It can propose, inspect, implement, and verify, but the repository still needs clear human intent.

Useful boundaries:

- keep destructive actions explicit
- keep non-public material out of public repositories
- prefer small commits with clear messages
- run local checks before pushing
- write down why a cleanup happened, not only what changed

## Repository hygiene loop

```mermaid
flowchart LR
  Inspect["Inspect current state"] --> Decide["Decide public vs private"]
  Decide --> Edit["Make scoped edits"]
  Edit --> Verify["Build or check"]
  Verify --> Publish["Commit and push"]
  Publish --> Prune["Archive or delete stale material"]
```

## Write acceptance conditions first

For a scheduler change, ask for a reproducible failing event order, name the allowed files and require the rationale, test command and untested edges. Keep one unseen ordering for review.

For external writes, log proposed operations in a fake executor before granting real execution. Check which effects already occurred before reverting code.
