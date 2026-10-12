---
{
  "id": "aitw-036",
  "title": "Building a Prompt Optimizer",
  "type": "episode",
  "created": "2026-10-12",
  "updated": "2026-10-12",
  "tags": ["evals", "context-engineering", "structured-output", "tooling", "human-approval"],
  "sources": [
    {
      "path": "raw/upstream/2025-12-16-prompt-optimizer/transcript.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-16-prompt-optimizer/transcript.md"
    },
    {
      "path": "raw/upstream/2025-12-16-prompt-optimizer/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-16-prompt-optimizer/README.md"
    },
    {
      "path": "raw/upstream/2025-12-16-prompt-optimizer/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-16-prompt-optimizer/meta.md"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "A beta BAML prompt-optimizer demonstration explains candidate generation, Pareto tradeoffs, constrained edits, rich test feedback, and human inspection, while exposing metric bugs and overfitting risks.",
  "relationships": [
    {"target": "evals", "type": "discusses", "evidence": "Automated tests, named checks, competing metrics, and unrepresentative samples determine what optimization rewards.[1]"},
    {"target": "context-engineering", "type": "discusses", "evidence": "The optimizer receives reachable types, function source, and successful and failed test information.[1]"},
    {"target": "structured-output", "type": "discusses", "evidence": "Structured optimizer results support the candidate viewer, and input/output contracts remain fixed.[1]"},
    {"target": "human-approval", "type": "discusses", "evidence": "The developer selects a candidate before replacement; quitting preserves the original.[1]"},
    {"target": "verification-gates", "type": "supports", "evidence": "Editorial classification: the demonstrated metric anomaly and overfitting discussion motivate checks beyond candidate test scores.[1]"}
  ]
}
---

# Building a prompt optimizer

## Synopsis

On December 16, 2025, Dex and Vaibhav discuss prompt optimization with Greg from the BAML team.[3][2]
The session explains the genetic Pareto process called "JEPA" in the captured material, then demonstrates a BAML-specific optimizer.[1][2]
Its useful distinction is between automatically proposing prompt changes and trusting those changes without inspection.
The speakers favor automation plus developer visibility, rather than removing prompts from the developer's workflow.[1]

## Findings

The optimizer needs automated feedback before search can help.[1]
Dex connects this requirement to coding-agent tests, while Greg describes competing objectives such as test success, token use, and latency.[1]
The candidate pool preserves alternatives that perform well in different dimensions.[1]
An LLM proposes improvements or combines existing candidates, and reflection uses observed results to guide subsequent proposals.[1]
The speakers revise their whiteboard ordering during discussion, so it is an explanation of the process rather than executable pseudocode.[1]

The live task extracts a sentence's grammatical subject and age.[1]
They deliberately remove both the input sentence and output-format instructions from the initial prompt.[1]
The optimizer restores BAML-aware instructions and the presenters report that its first candidate passes their demonstration tests.[1]
This is evidence of repairing a broken example, not a measured advantage over careful human prompting or proof of generalization.

## Mechanisms

The demonstrated context includes function source, arguments, and recursively reachable input/output classes and enums, not every available type in the repository.[1]
Earlier discussion identifies a tension: limiting context avoids unrelated code, but hides reusable instructions and types.[1]
Shared components also need evaluation across their consumers to avoid improving one prompt at another's expense.[1]
This connects [[context-engineering]] to [[evals]].

Rich feedback matters. The walkthrough describes iterations that failed because the optimizer lacked test source and specific failure information.[1]
Supplying the full test lets it reason about assertions beyond the first reported failure.[1]
Existing assertions provide test outcomes; named soft checks provide additional weighted metrics.[1]
The demo encounters a check-name error, then uses a namespaced identifier.[1]

The optimizer's own prompts and model configuration are exposed for editing, and structured results support the viewer and run history.[1]
The presenters describe AST-based replacement after the developer selects a candidate; quitting leaves the original unchanged.[1]
Input/output contracts remain fixed to avoid breaking generated clients, while descriptions and aliases can change.[1]
These are concrete connections to [[structured-output]] and [[human-approval]].

## Limits

The CLI requires a beta flag and the presenter says it is not production-ready.[1]
Release descriptions conflict within the session, ranging from already shipped to expected today or tomorrow.[1]
The viewer's scrollbars fail.[1]
A token-weighted run initially increases prompt tokens, and an age-check result appears wrong; the speakers call it a possible bug before observing a shorter passing candidate.[1]
The captured directory contains no optimizer implementation, so this review cannot reproduce those results.

The implementation is described as an adaptation, not exact algorithm conformance.[1]
The presenters qualify their stopping-rule explanation, and whole-workflow optimization remains a future proposal.[1]
Small, unrepresentative test sets can reward overfitting even when every recorded test passes.[1]

## Editorial applicability

Editorial recommendation: retain candidate diffs, evaluate shared consumers, and require human review plus representative held-out cases before accepting changes. Treat this page as historical evidence for [[verification-gates]], not a current command reference or a benchmark of optimizer quality.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-16-prompt-optimizer/transcript.md — transcript.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-16-prompt-optimizer/README.md — README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-16-prompt-optimizer/meta.md — meta.md
