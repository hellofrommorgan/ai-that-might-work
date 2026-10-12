---
{
  "id": "context-engineering",
  "title": "Context engineering",
  "type": "concept",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "context-engineering",
    "memory",
    "tooling",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-07-08-context-engineering/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-08-context-engineering/README.md"
    },
    {
      "path": "raw/upstream/2025-08-05-advanced-context-engineering-for-coding-agents/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/README.md"
    },
    {
      "path": "raw/upstream/2025-08-05-advanced-context-engineering-for-coding-agents/journal.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/journal.md"
    },
    {
      "path": "raw/upstream/2025-08-05-advanced-context-engineering-for-coding-agents/thoughts/shared/plans/baml-test-assertion-validation-with-research.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/thoughts/shared/plans/baml-test-assertion-validation-with-research.md"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Historical context assembly through deterministic inputs, scoped memory tools, and reviewed coding-agent research, with evidence of stale-context failure.",
  "relationships": [
    {
      "target": "aitw-013",
      "type": "discusses",
      "evidence": "[1] Authored notes unify prompts, retrieval, memory, and history as token assembly."
    },
    {
      "target": "aitw-017",
      "type": "discusses",
      "evidence": "[2][3][4] Coding-agent notes, preparation journal, and plan describe research and compaction with a stale-checkout failure."
    },
    {
      "target": "memory-systems",
      "type": "depends-on",
      "evidence": "Editorial classification based on [1]. Memory supplies information for context assembly."
    },
    {
      "target": "tool-boundaries",
      "type": "depends-on",
      "evidence": "Editorial classification based on [1]. User-scoped calendar and inbox tools bound access to state."
    },
    {
      "target": "model-selection",
      "type": "supports",
      "evidence": "Editorial classification based on [1][2]. Context quality is an input condition to evaluate separately from model choice."
    }
  ]
}
---

# Context engineering

## The model's actual input

Context engineering assembles instructions, retrieved material, memory, and agent history into the tokens a model receives.[1]
The July account treats these inputs as one design problem rather than separate prompt and retrieval systems.[1]
It recommends deterministic injection for information needed on every request, such as today's date and a user profile.[1]
Application code should normalize timezone conversions before the model sees them.[1]
Summarization also needs existing memory so the model can judge what is notable relative to the user's history.[1]

## Historical progression

On 2025-07-08, [[aitw-013]] described user-facing memory through concrete tools such as `check_calendar` and `search_inbox`, scoped to the current user.[1]
The design keeps state in tools instead of placing every stored fact in each prompt.[1]
This connects context assembly to [[memory-systems]] and to the access decisions described in [[tool-boundaries]].[1]

On 2025-08-05, [[aitw-017]] applied the same problem to coding agents.[2]
Its notes divide work into research that locates relevant filenames, a change plan, and implementation with tests.[2]
They recommend intentional compaction, specialized subagents, consistent names, and human review of research and plans before implementation.[2]
The accompanying researched plan proposed semantic validation for single-`@` assertions in test fields, while preserving parser grammar and runtime behavior.[4]
Its acceptance checks included useful error locations and no false positives for valid `@@assert` syntax.[4]

## Preparation can preserve mistakes

The preparation journal records an initial research document that concluded there was no bug.[3]
A fresh context window then fixated on that earlier document and rejected the corrected issue description.[3]
The author discovered that the checkout was more than six months out of date and discarded both research documents.[3]
Another attempt used the current `canary` branch and a new context window.[3]
This is a concrete limit on the August recipe, not evidence of a direct disagreement between speakers.[2][3]
Research can make an agent more informed, but retained research can also keep an obsolete premise in its input.[3]
The journal says the no-research implementation finished faster, but its comparison stops before a complete correctness verdict.[3]

## Editorial synthesis

The following recommendations are editorial inferences from these examples, not measured episode results.[1][2][3]
Inject information directly when every invocation requires it, and use scoped tools when the information depends on the task.[1]
For unfamiliar code, create a research artifact that names the checkout and files, then review the plan before code generation.[2][3]
For a localized change with known files, the journal does not justify mandatory research on every task.[3]
Check source freshness before compaction so a shorter context does not merely preserve the same wrong assumption.[2][3]
Evaluate a context change alongside [[model-selection]] rather than assuming a larger model will repair stale evidence.[1][2]

## Evidence limits

The July and August READMEs are authored notes, not captured transcripts or controlled experiments.[1][2]
The other evidence is a preparation journal and a proposed plan.[3][4]
The plan's unchecked criteria do not establish that the fix passed tests, and the journal does not quantify the benefit of research.[3][4]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-08-context-engineering/README.md — S02E09 – Building AI with Memory & Context (README.md)
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/README.md — S02E13 – Context Engineering for Coding Agents (README.md)
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/journal.md — S02E13 – Context Engineering for Coding Agents (journal.md)
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/thoughts/shared/plans/baml-test-assertion-validation-with-research.md — S02E13 – Context Engineering for Coding Agents (thoughts/shared/plans/baml-test-assertion-validation-with-research.md)
