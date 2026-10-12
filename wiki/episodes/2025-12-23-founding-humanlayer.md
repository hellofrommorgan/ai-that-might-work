---
{
  "id": "aitw-037",
  "title": "Founding HumanLayer: Dex's Journey",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "episode_date": "2025-12-23",
  "tags": [
    "human-approval",
    "context-engineering",
    "software-factories",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-12-23-founding-humanlayer/transcript.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-23-founding-humanlayer/transcript.md",
      "note": "Source [1]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-12-23-founding-humanlayer/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-23-founding-humanlayer/README.md",
      "note": "Source [2]; pinned capture, evidence quotes in audit/citations-03.json."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "Dex recounts HumanLayer approval-integration costs and the move toward fresh-context research-plan-implement workflows and coordinated coding-agent sessions.",
  "relationships": [
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "Dex recounts approval and rejection through Slack and email.[1]"
    },
    {
      "target": "workflow-state",
      "type": "discusses",
      "evidence": "Webhook integration requires stopping, saving state, and resuming.[1]"
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "The interview describes rebuilding task context and parallel research documents.[1]"
    },
    {
      "target": "software-factories",
      "type": "supports",
      "evidence": "Editorial applicability: coordinated coding sessions and research artifacts inform team workflows, not a demonstrated end-to-end factory.[1]"
    },
    {
      "target": "aitw-004",
      "type": "discusses",
      "evidence": "Editorial cross-reference: this interview supplies retrospective motivation for twelve-factor agents, while aitw-004 has the earlier template.[1]"
    }
  ]
}
---

# Founding HumanLayer: Dex's Journey

## Synopsis and evidence scope

The episode is a retrospective on Dex Horthy's path to HumanLayer, rather than a code walkthrough. The archive frames it as a founding story; the transcript follows the move from a warehouse agent to an approval API and coding-agent workflows.[1][2] Its technical value lies in integration costs, fresh task context, and practical human involvement. Product outcomes remain attributed accounts rather than independently verified results.[1]

## Findings

Dex describes the original HumanLayer product as permission handling for an agent. Slack or email carried approval conversations, and a marketing customer could approve an outbound email or reject it with feedback.[1] That is direct evidence for [[human-approval]], but not evidence that every possible action received an authorization check.

Production integration became harder when callbacks replaced polling. Dex says customers had to stop execution, save state, and resume after a webhook arrived. He connects that architecture burden to the original product's failure to reach product-market fit.[1] This is a concrete [[workflow-state]] lesson, although the causal account comes from the founder's retrospective rather than a customer study.

He also says enterprise builders favored decomposed, more deterministic workflows and structured transformations over frameworks that controlled the whole agent loop. He connects those interviews to the motivation for twelve-factor agents.[1] The earlier [[aitw-004]] page provides a separate captured implementation, while this interview supplies the later rationale. It does not prove that every framework or enterprise workflow follows the same pattern.

The research-plan-implement discussion favors reconstructing codebase context for each task. Vaibhav explains that rapidly changing code makes maintained agent documentation hard to keep synchronized. Dex describes parallel research documents that can seed a fresh session.[1] This connects the interview to [[context-engineering]] without demonstrating a persistent memory system.

CodeLayer experiments used headless Claude Code with JSON output, email replies as new user messages, and a terminal view of sessions awaiting permission. Dex describes a Go daemon managing multiple sessions.[1] He also recalls an RPI trial that needed a codebase expert, a workflow expert, corrected planning, and manual finishing work. His stated two-to-three-times speedup is a goal, not a measured benchmark.[1]

Later discussion proposes breaking a long planning prompt into smaller workflow steps and using application control flow. Guided planning was described as a CLI prototype. Shared session streaming, comments, and collaborative prompts were rebuilding work intended for early 2026, not established release capabilities.[1]

## Implementation lessons and editorial applicability

Editorial recommendation: model approval as a resumable waiting state, with the pending action and decision stored together. Keep research artifacts scoped to the current task and verify them against current code before implementation. For [[software-factories]], parallel sessions and research artifacts offer coordination ideas, but a team still needs clear review ownership and completion checks. These are applications of the discussion, not a demonstrated autonomous delivery system.

## Limits

The interview supplies no reproducible benchmark, evaluation suite, or durable-execution guarantee. Customer and product-market conclusions are self-reported. The RPI anecdotes retain human corrections, and roadmap statements cannot establish subsequent delivery.[1] Transcript recognition errors also limit exact naming and wording. Historical status and medium confidence preserve those boundaries.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-23-founding-humanlayer/transcript.md | transcript.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-23-founding-humanlayer/README.md | README.md
