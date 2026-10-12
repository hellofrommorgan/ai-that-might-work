---
{
  "id": "aitw-038",
  "title": "Founding Boundary: Vaibhav's Journey",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": ["structured-output", "tooling", "product-engineering"],
  "sources": [
    {
      "path": "raw/upstream/2025-12-30-founding-boundary/transcript.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-30-founding-boundary/transcript.md",
      "note": "Complete committed transcript reviewed; technical outcomes remain attributed speaker reports."
    },
    {
      "path": "raw/upstream/2025-12-30-founding-boundary/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-30-founding-boundary/README.md",
      "note": "Episode overview and retrospective framing."
    },
    {
      "path": "raw/upstream/2025-12-30-founding-boundary/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-30-founding-boundary/meta.md",
      "note": "Canonical episode identity, date and event type."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "Vaibhav recounts the path to Boundary and BAML, connecting user trust, maintainability, parser regression cases and application-level streaming semantics.",
  "relationships": [
    {
      "target": "structured-output",
      "type": "discusses",
      "evidence": "[1] Transcript lines 628-671 and 812-863 discuss malformed output, parser cases and partial versus completed streaming values."
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "Editorial classification based on [1], transcript lines 338-388: selective test execution raises omission risks, with gradual rollout and the old system retained."
    },
    {
      "target": "software-factories",
      "type": "supports",
      "evidence": "Editorial classification based on [1], transcript lines 615-628: maintainability across engineers and avoiding a single-person bottleneck are relevant design concerns, not a demonstrated autonomous factory."
    }
  ]
}
---

# Founding Boundary: Vaibhav's Journey

## Synopsis

Dex interviews Vaibhav about early building projects, professional systems work and the pivots that led to Boundary and BAML. Metadata dates the episode December 30, 2025; the README frames it as an end-of-year founder retrospective.[2][3] Technical passages concern test selection, parser behavior and typed streaming rather than a reproducible implementation tutorial.[1]

## Findings

1. Vaibhav recalls building selective test execution for a legacy Python codebase after a build-system migration proved impractical. Dynamic imports and mutable globals complicated dependency analysis. He describes deployment bugs, responsive support, gradual rollout and retaining the old system alongside the replacement.[1]

2. The language idea followed dissatisfaction with embedding and classification SDKs, including the founders' own abstractions. Vaibhav describes sketching syntax and building an initial compiler quickly, but early users lacked syntax highlighting and a language server. The founders later set a time-bounded bet, redesigned the syntax and migrated customers before deciding to continue.[1]

3. User reports supplied difficult parser cases. Vaibhav discusses recursive types, international text, emojis and generated function signatures with missing quotation marks. He credits exposure to real failures, rather than anticipating every case themselves, for parser improvements. He also describes TypeScript support and streaming as responses to user requests.[1]

4. Dex challenges whether improving model-provider parsing and tool calling could remove BAML's value. Vaibhav argues that application-level streaming choices remain separate. An application may expose characters, partial objects or only completed objects, and partial values can require different types from final results. This is his design argument, not an independently established limit of other languages.[1]

## Implementation lessons

Editorial recommendations, not demonstrated guarantees: keep a fallback when replacing broad test runs with selective verification. Convert parser failure reports into regression fixtures. Specify whether streamed fields can appear partially or only after completion, then check intermediate and final values separately. Set an explicit decision date for experimental tooling rather than treating early adoption as proof of long-term fit. These recommendations draw on the rollout, parser and time-bounded-bet stories.[1]

Vaibhav also describes maintainability across engineers as more important to established customers than easy initial setup. Assess whether a tool reduces dependence on one expert, and include support and migration costs in that assessment. This is an editorial recommendation based on his account, not a measured productivity claim.[1]

## Limits

Technical outcomes and company milestones are retrospective speaker reports. The transcript contains transcription errors and references screen-shared code that the text does not preserve. No parser suite, test-selection algorithm or streaming example was executed for this page. Current provider limitations and customer adoption are not independently verified. Growth metrics are omitted; Vaibhav acknowledges a metrics-collection gap.[1]

## Editorial applicability

This episode informs [[structured-output]], particularly the distinction between parseable data and partial application values. Selective testing supplies an editorial connection to [[verification-gates]]. Maintainability and removing individual bottlenecks connect it to [[software-factories]]. These classifications do not establish a deployed autonomous factory, and the episode supplies no controlled comparison proving BAML's superiority.[1]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-30-founding-boundary/transcript.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-30-founding-boundary/README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-30-founding-boundary/meta.md
