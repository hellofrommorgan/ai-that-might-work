---
{
  "id": "aitw-020",
  "title": "Claude for Non-Code Tasks",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "tags": [
    "context-engineering",
    "memory",
    "tooling",
    "human-approval",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-08-26-claude-for-non-code-workflows/.claude/commands/ctx.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/.claude/commands/ctx.md"
    },
    {
      "path": "raw/upstream/2025-08-26-claude-for-non-code-workflows/.claude/commands/daily_review.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/.claude/commands/daily_review.md"
    },
    {
      "path": "raw/upstream/2025-08-26-claude-for-non-code-workflows/.claude/commands/monthly_update.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/.claude/commands/monthly_update.md"
    },
    {
      "path": "raw/upstream/2025-08-26-claude-for-non-code-workflows/COMPANY.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/COMPANY.md"
    },
    {
      "path": "raw/upstream/2025-08-26-claude-for-non-code-workflows/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/README.md"
    },
    {
      "path": "raw/upstream/2025-08-26-claude-for-non-code-workflows/dailies/2025-08-26-daily-review.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/dailies/2025-08-26-daily-review.md"
    },
    {
      "path": "raw/upstream/2025-08-26-claude-for-non-code-workflows/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/meta.md"
    },
    {
      "path": "raw/upstream/2025-08-26-claude-for-non-code-workflows/sops/daily-review-sop.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/sops/daily-review-sop.md"
    },
    {
      "path": "raw/upstream/2025-08-26-claude-for-non-code-workflows/tools/pull-metrics.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/tools/pull-metrics.ts"
    },
    {
      "path": "raw/upstream/2025-08-26-claude-for-non-code-workflows/tools/slice-files.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/tools/slice-files.ts"
    },
    {
      "path": "raw/captions/2025-08-26-claude-for-non-code-workflows.txt",
      "url": "https://youtu.be/NJcph4j9sNg",
      "note": "Recovered English automatic captions; complete text read in bounded chunks."
    }
  ],
  "confidence": "high",
  "status": "historical",
  "summary": "Claude Code is used as a general-purpose file agent: Markdown records and explicit context packing support review and reporting workflows, with simulated business data.",
  "relationships": [
    {
      "target": "context-engineering",
      "type": "supports",
      "evidence": "The hosts combine deterministic context packing with agent-selected file retrieval.[17][30]"
    },
    {
      "target": "memory-systems",
      "type": "discusses",
      "evidence": "Editable daily reviews and compaction files replace reliance on an ever-growing conversation.[25][30]"
    },
    {
      "target": "tool-boundaries",
      "type": "discusses",
      "evidence": "The hosts propose custom scripts when an MCP tool returns unsuitable context.[30]"
    },
    {
      "target": "aitw-017",
      "type": "depends-on",
      "evidence": "The README explicitly links the August 5 context-engineering session as prior work.[17]"
    }
  ]
}
---

# Claude for Non-Code Tasks

## Episode evidence

The August 26, 2025 session applies Claude Code to company operations rather than treating it only as a code generator. The complete recovered captions cover Markdown CRM records, daily reviews, investor updates, release notes, custom scripts, and manual compaction. The README links [[aitw-017]] as the earlier coding-agent context-engineering episode.[17][30]

Dex describes using linked account, contact, and event documents as a CRM. BurritoNow is explicitly a fictional company used for the shareable demo; some private HumanLayer examples appear in the discussion but their underlying repositories are not captured here. Business figures in `COMPANY.md` and the daily review are therefore example content, not evidence about an operating delivery business.[16][21][30]

## Findings and mechanisms

The key division is structured metadata for code and prose for people or models. Frontmatter supplies summaries, update dates, tags, and relationships that an index or selection script can use without loading every document. The hosts combine such deterministic packing with agentic retrieval when the model needs additional files. They discuss `make print-context` and `make print-index`; the committed `/ctx` command instructs Claude to run both before following the user's request.[13][30]

A daily-review slash command reads an SOP. That SOP collects information into a daily file and instructs the agent to pause for human review before the proposed write phase, which includes CRM, task-list and communication updates. The persisted review acts as a checkpoint that another session can consume. This is a prompt instruction, not a code-enforced permission gate or proof that every referenced service integration was implemented in the public demo. The captured review still labels Phase 2 as "To Be Executed".[14][21][25]

The code exposes an important limit. `pull-metrics.ts` simulates an API delay and generates random values for users, order volume, restaurant partners, and drivers. Its "fetched successfully" message describes simulated data. The resulting daily-review file also says the waitlist-processing tool is unavailable. These details prevent reading the demo as validated data ingestion. During the live session, Dex identifies a typo in a context command, requests another file-selection script, and says he has not tested the daily-review demo before starting it. The recording later shows the metrics script running, but does not establish completion of the write phase or delivery of the proposed communications.[21][28][30]

The hosts favor prototyping a changing process in words, then replacing stable, repeated retrieval steps with scripts. They also describe writing a compact file of touched files, changes, broken work, and next steps, clearing the conversation, and continuing from that file. This connects [[context-engineering]] to editable [[memory-systems]] rather than assuming chat history is sufficient state.[30]

## Limits and speaker claims

The hosts argue that generated scripts can replace many MCP integrations, and that error-tolerant summaries need less deterministic machinery than exact operations. Those are task-specific recommendations, not measured claims that Markdown universally replaces databases or that every API integration can be generated correctly.[17][30]

The public `slice-files.ts` and monthly-update command are empty, while the context commands refer to a Makefile not present among the captured episode files. No captured workflow or external integration was executed during this re-review. Scaling, multiuser coordination, permission isolation, and current Claude Code behavior remain unverified.[13][15][29]

Dex separately walks through a private release-notes trace he says he ran that morning, with merged PR retrieval, a release edit and an announcement draft. The underlying workflow is not included in this public example. The hosts also report a coding session that produced cancellation and WebAssembly changes, but clarify that the WebAssembly change is not yet merged and that generated code needed cleanup. Their effort-saving estimates are anecdotes, not measurements from this non-code demo. Claims about the Claude Code system prompt and background-task limits describe the version they discuss in August 2025, not verified current behavior.[30]

## Editorial applicability

Use this episode to design reversible back-office prototypes with explicit source records and review checkpoints. For [[tool-boundaries]], prefer scripts that return the fields a task needs and preserve raw inputs for checking. Before allowing emails, ticket creation, or financial reporting, add access controls, conflict handling, and fact checks. These are editorial recommendations, separate from the hosts' demonstrations and anecdotes.

## Sources

[13] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/.claude/commands/ctx.md
[14] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/.claude/commands/daily_review.md
[15] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/.claude/commands/monthly_update.md
[16] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/COMPANY.md
[17] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/README.md
[21] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/dailies/2025-08-26-daily-review.md
[25] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/sops/daily-review-sop.md
[28] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/tools/pull-metrics.ts
[29] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-26-claude-for-non-code-workflows/tools/slice-files.ts
[30] https://youtu.be/NJcph4j9sNg
