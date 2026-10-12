---
{
  "id": "aitw-062",
  "title": "Product Specs with AI",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "product-engineering",
    "context-engineering",
    "human-approval",
    "software-factories"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-06-16-product-specs-with-ai/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-16-product-specs-with-ai/README.md"
    },
    {
      "path": "raw/upstream/2026-06-16-product-specs-with-ai/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-16-product-specs-with-ai/meta.md"
    },
    {
      "path": "raw/upstream/2026-06-16-product-specs-with-ai/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-16-product-specs-with-ai/transcript.txt"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Separate product, technical, and program-design reviews expose missing decisions before implementation; the task-page mockups remain exploratory and lack measured outcomes.",
  "relationships": [
    {
      "target": "context-engineering",
      "type": "implements",
      "evidence": "[45] Research documents and audience-specific artifacts prepare later model contexts."
    },
    {
      "target": "human-approval",
      "type": "supports",
      "evidence": "Editorial classification of [45] product and technical review checkpoints."
    },
    {
      "target": "software-factories",
      "type": "discusses",
      "evidence": "Editorial classification of specification work within automated software delivery, not unattended completion."
    },
    {
      "target": "aitw-051",
      "type": "discusses",
      "evidence": "[45] The testing/assert specification is displayed; archive link is an editorial identification of that earlier subject."
    }
  ]
}
---

# Product Specs with AI

## Episode evidence

The June 16, 2026 session has a committed transcript, metadata, and authored notes.[44][45][42]
Dex walks through a HumanLayer task-page redesign to demonstrate separate product and technical discussions.[45]
Vaibhav contrasts this with his team's design-spec process, where the deliverable can be an extensively reviewed specification before implementation begins.[45]

## Findings and speaker claims

Product design covers the user problem, intended experience, success criteria, and exclusions.[45]
Technical design then addresses architecture and contracts; program design goes further into function signatures, test seams, dependency injection, and file layout.[45]
Dex says the split arose because a combined discussion could settle the interface while silently skipping decisions about how the program should work.[45]
Vaibhav reports a large design document with 112 comments and seven subpages, an example of review effort rather than a measured requirement for good specifications.[45]

The live ticket changes the focus from a flat list of sessions to tasks and their deliverables.[45]
The agent offers visual alternatives and asks questions about the workflow.[45]
Dex deliberately defers quantitative metrics during this exploratory UI exercise and chooses qualitative review, even though his general process asks how success will be measured.[45]
A proposed follow-up measurement is therefore distinct from an improvement demonstrated in the episode.

## Mechanisms in the demonstrated workflow

Research grounds product questions in existing application behavior, and generated HTML mockups let teammates comment before committing to implementation.[45]
The discussion explores task grouping, pipeline progression, and artifact-oriented views.[42][45]
Dex then moves into program design and rejects a provider-based approach in favor of a TanStack DB query.[45]
The notes explain that provider and effect patterns had previously conflicted with the team's Zustand and TanStack approach.[42]

The speakers choose artifact formats according to who will read them. Markdown feeds later model sessions; rendered HTML helps humans judge a mockup.[45]
Their concern is the relevance of the next model's context, not a general claim that one format is always superior.[45]
They also discuss scoped guidance instead of a universal repository instruction file, because instructions can become stale or apply to the wrong part of the codebase.[45]
These are concrete [[context-engineering]] choices.

## Limits and verification boundary

Dex says he rushed past reviewing system architecture in the short demonstration, so that artifact may still contain mistakes.[45]
The capture has no generated mockup files, PRD skill, implementation patch, or measured product outcome. The session establishes an interactive specification method, not that the redesigned page shipped or improved task completion. The future software-factory session advertised in the email supplies no outcome evidence for this episode.

## Editorial applicability

Recommendation: use separate approvals for product intent and technical contracts, then check implementation departures against both. [[human-approval]] is an editorial classification of these review points, and [[software-factories]] a connection to the specification stage of automated engineering. Keep exploratory mockups explicitly provisional until architecture and success criteria are reviewed. [[aitw-051]] is a related archive entry for the testing-spec work shown as an example. Make the final verification about user behavior and accepted design decisions, not simply whether an agent generated convincing documents.

## Sources

[42] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-16-product-specs-with-ai/README.md — aitw-062 README.md
[44] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-16-product-specs-with-ai/meta.md — aitw-062 meta.md
[45] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-16-product-specs-with-ai/transcript.txt — aitw-062 transcript.txt
