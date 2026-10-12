---
{
  "id": "aitw-017",
  "title": "S02E13 – Context Engineering for Coding Agents",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "context-engineering",
    "software-factories",
    "mcp",
    "human-approval",
    "evals",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/captions/2025-08-05-advanced-context-engineering-for-coding-agents.txt",
      "url": "https://www.youtube.com/watch?v=42AzKZRNhsk",
      "note": "Recovered timestamped captions. Complete 2,197-line capture read. The caption text ends at 01:11:54."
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
      "path": "raw/upstream/2025-08-05-advanced-context-engineering-for-coding-agents/thoughts/shared/research/2025-08-05_05-15-59_baml_test_assertions.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/thoughts/shared/research/2025-08-05_05-15-59_baml_test_assertions.md"
    },
    {
      "path": "raw/upstream/2025-08-05-advanced-context-engineering-for-coding-agents/thoughts/shared/plans/baml-test-assertion-validation-with-research.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/thoughts/shared/plans/baml-test-assertion-validation-with-research.md"
    },
    {
      "path": "raw/upstream/2025-08-05-advanced-context-engineering-for-coding-agents/thoughts/shared/plans/fix-assert-syntax-validation-no-research.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/thoughts/shared/plans/fix-assert-syntax-validation-no-research.md"
    },
    {
      "path": "raw/upstream/2025-08-05-advanced-context-engineering-for-coding-agents/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/meta.md"
    },
    {
      "path": "raw/upstream/2025-08-05-advanced-context-engineering-for-coding-agents/hack/spec_metadata.sh",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/hack/spec_metadata.sh"
    },
    {
      "path": "raw/upstream/2025-08-05-advanced-context-engineering-for-coding-agents/CLAUDE.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/CLAUDE.md"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Recovered captions and authored planning artifacts explain deliberate context handoffs, reviewed research, and a BAML bug-fix comparison. Reported merge and productivity outcomes are not independently reproduced.",
  "relationships": [
    {
      "target": "context-engineering",
      "type": "supports",
      "evidence": "The speakers describe intentional compaction, fresh contexts, subagent search isolation, and reviewed handoff documents.[1]"
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "The speakers recommend tests and human review before advancing research and implementation. Manual VS Code verification was skipped in the example.[1]"
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "Research and plan review maintain shared understanding before code generation.[1]"
    },
    {
      "target": "workflow-state",
      "type": "discusses",
      "evidence": "The reported board separates research, planning, implementation, and review states.[1]"
    },
    {
      "target": "mcp",
      "type": "discusses",
      "evidence": "The speakers discuss tool-definition overhead and replacing noisy Linear responses with context-focused markdown captures.[1]"
    }
  ]
}
---

# Advanced context engineering for coding agents

## Synopsis

The August 5, 2025 episode presents a research, planning, and implementation workflow for coding agents.[7][1]
Dex and Vaibhav use a BAML test-assertion bug to show how compact documents and review checkpoints guide later agent work.[1]
Recovered captions support the spoken discussion.[1]
The preparation journal records failed attempts, and the research document identifies candidate code locations.[3][4]
Both competing plans remain available for comparison.[5][6]

## Supported findings

At 09:44 to 14:24, Dex describes intentional compaction into a progress document with file paths and line references, followed by a fresh context window.[1]
The speakers stress that writing a summary alone does not clear the existing conversation.[1]
At 16:19 to 17:43, subagents isolate searches in separate contexts and return short findings to the parent.[1]
This supports [[context-engineering]] through controlled handoffs rather than simply adding more repository text.

The example concerns single-`@assert` syntax accepted in a test block but ignored by test execution, unlike block-level `@@assert`.[1][4]
Dex says early research wrongly concluded that no bug existed.[1]
The journal adds an important environmental detail. One attempt used a checkout more than six months old, and a later attempt restarted against a fresh `canary` checkout.[3]
Generated research therefore needs review against the intended repository state.

The two plans propose different implementation locations.[5][6]
The researched plan places validation in `validations/tests.rs` and proposes a BAML validation fixture, while the no-research plan modifies `configurations.rs` and initially proposes Rust tests.[5][6]
At 38:19, Vaibhav prefers the researched plan's test style, and the speakers later report that its PR merged while the alternative should close.[1]
This is a reported outcome, not an independently inspected merge or controlled comparison.

The speakers emphasize human review of research and plans and close reading of tests.[1]
They also preserve exceptions for algorithmically complex or poorly covered code, rather than claiming code review is universally unnecessary.[1]
Their board includes research review, plan review, code review, and deployment readiness, a concrete [[workflow-state]] connection.[1]

At 01:04:42 to 01:07:22, they discuss noisy Linear [[mcp]] responses, a markdown ticket capture that includes comments, and limiting unnecessary tool definitions.[1]
The design issue is the amount and relevance of tool context, not whether MCP itself is always unsuitable.

## Implementation lessons

These are editorial recommendations, not measured episode guarantees.

Use [[verification-gates]] before propagating research into a plan. Check the checkout, bug reproduction, cited file locations, intended error message, and test mechanism. The captured metadata helper records the branch and commit, and `CLAUDE.md` identifies the neighboring BAML checkout.[8][9]
Preserve those details with the artifact rather than treating its prose as timeless documentation.

Keep [[human-approval]] focused on decisions that automated checks cannot settle. Review compact plans for scope and acceptance conditions, then let implementation iterate against explicit commands and tests. The speakers recommend this structure, but Dex acknowledges skipping manual VS Code verification during the example.[1]

## Limits

The README labels the video as 1h27m, while the recovered caption capture ends at 01:11:54.[2][1]
Every available caption line was read, but the duration mismatch leaves possible uncaptured material. Caption transcription errors also limit exact wording. The corpus contains plans and research, not the final Rust patch or CI run artifacts. Reported productivity, context-utilization targets, and merge outcomes are not independently verified benchmarks.[1]

## Editorial applicability

Use this episode to design reviewable agent handoffs in unfamiliar codebases. The separate research phase has a cost, and the speakers explicitly allow planning without it for simpler work.[1]
Compare those workflows on your own tasks rather than turning one bug-fix comparison into a universal process rule.

## Sources
[1] https://www.youtube.com/watch?v=42AzKZRNhsk — Recovered episode captions
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/README.md — README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/journal.md — journal.md
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/thoughts/shared/research/2025-08-05_05-15-59_baml_test_assertions.md — thoughts/shared/research/2025-08-05_05-15-59_baml_test_assertions.md
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/thoughts/shared/plans/baml-test-assertion-validation-with-research.md — thoughts/shared/plans/baml-test-assertion-validation-with-research.md
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/thoughts/shared/plans/fix-assert-syntax-validation-no-research.md — thoughts/shared/plans/fix-assert-syntax-validation-no-research.md
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/meta.md — meta.md
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/hack/spec_metadata.sh — hack/spec_metadata.sh
[9] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-05-advanced-context-engineering-for-coding-agents/CLAUDE.md — CLAUDE.md
