---
title: "Engineering judgment"
description: "What evidence would change my mind?"
---

I like simple explanations that cover many cases. The more I like an explanation, the more carefully I look for a way to disprove it.

## Find a case that should fail

The last alarm can be correct while an earlier unwanted alarm also exists. That counterexample tests the acceptance criterion itself. [Turn off the revision check](/projects/replay/).

## Let exceptions shape the abstraction

Cancelling everything in a session is simple. Changing an alarm should also leave an independent weather lookup alone. That counterexample earns a place for explicit dependencies. Conversely, if removing an orchestration layer leaves the same tests green, keeping it needs a fresh reason.

## Keep predictions on record

Before a design review I like to record my prediction, assumptions and failure conditions. When a measurement disagrees, keep both. A corrected judgment often teaches more than an isolated correct answer.

I expect the same in collaboration. Whoever proposes a hypothesis should explain where it could fail. Whoever decides should revisit the decision as the evidence changes. [Working together](/about/)
