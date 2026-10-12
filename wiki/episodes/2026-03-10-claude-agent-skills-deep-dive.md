---
{
  "id": "aitw-048",
  "title": "Claude Agent Skills Deep Dive",
  "type": "episode",
  "created": "2026-10-12",
  "updated": "2026-10-12",
  "tags": [
    "context-engineering",
    "tooling",
    "autonomous-agents",
    "mcp",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-03-10-claude-agent-skills-deep-dive/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-10-claude-agent-skills-deep-dive/transcript.txt"
    },
    {
      "path": "raw/upstream/2026-03-10-claude-agent-skills-deep-dive/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-10-claude-agent-skills-deep-dive/README.md"
    },
    {
      "path": "raw/upstream/2026-03-10-claude-agent-skills-deep-dive/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-10-claude-agent-skills-deep-dive/meta.md"
    },
    {
      "path": "raw/upstream/2026-03-10-claude-agent-skills-deep-dive/.claude/commands/backend-engineer.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-10-claude-agent-skills-deep-dive/.claude/commands/backend-engineer.md"
    },
    {
      "path": "raw/upstream/2026-03-10-claude-agent-skills-deep-dive/.claude/skills/secret/SKILL.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-10-claude-agent-skills-deep-dive/.claude/skills/secret/SKILL.md"
    },
    {
      "path": "raw/upstream/2026-03-10-claude-agent-skills-deep-dive/.claude/skills/secret/references/the_secret.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-10-claude-agent-skills-deep-dive/.claude/skills/secret/references/the_secret.md"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Skills supply reusable instructions, subagents isolate context-heavy work, and catalog cost, invocation controls, shared workflows, and human review set practical limits.",
  "relationships": [
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "[1][2] Instruction loading, context isolation, descriptions, and summary return are the central distinction."
    },
    {
      "target": "tool-boundaries",
      "type": "discusses",
      "evidence": "Editorial classification of [1] discussion of tool schemas, descriptions, search, and additional-directory permissions."
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "Editorial recommendation based on [1] cautions about delegation quality, design judgment, and separate code review."
    },
    {
      "target": "aitw-023",
      "type": "depends-on",
      "evidence": "[1] At 32:38 the speakers explicitly revisit their MCP-versus-Bash episode for tool-context inspection."
    }
  ]
}
---

# Claude agent skills deep dive

## Synopsis

The March 10, 2026 episode distinguishes reusable instructions from separate agent contexts.[3][1] Dex traces Claude Code's progression through user-invoked slash commands, general-purpose and custom subagents, an earlier slash-command tool, and skills.[1] His recommendation is to use skills for instructions that belong in either parent or child contexts, and subagents for work whose intermediate results would consume the parent's context.[1][2] Vaibhav agrees with that distinction but presses on instruction ordering, duplicate tokens, and team-wide workflow consistency.[1]

## Technical findings

Dex describes a subagent as a fresh context that receives a parent-written task and returns a final answer instead of every intermediate tool result.[1] Codebase research and browser interaction are examples where substantial reading can reduce to a short useful summary.[1] Vaibhav notes the cost of rebuilding context, while Dex warns that the parent can omit information or write a poor delegation prompt.[1] They also discuss forking an existing session and retaining only a concise finding rather than its exploratory history.[1]

Custom subagents previously bundled specialist instructions with isolation. Dex argues that skills separate those decisions and can supply the same instructions inside a general-purpose subagent or the parent.[1] In the demonstration, skill loading injects instructions as a user message and supports a subsequent reference-file read.[1] The captured backend command contains role instructions and empty testing bullets, so it is illustrative rather than a usable engineering procedure.[4]

The speakers distinguish advertised skill descriptions from full instructions loaded on demand.[1] Both descriptions and tool schemas consume context, even when the full instruction body is deferred.[1] Dex describes tool search as a mitigation but gives approximate, differing thresholds and says he lacks the trace he wanted to inspect.[1] The transcript explicitly revisits [[aitw-023]] while discussing that tool-context cost.[1]

## Implementation lessons

Dex demonstrates an invocation-disable setting for user-triggered workflows that remain available through slash invocation.[1] He separately uses a description requesting explicit user permission when a skill should remain model-callable; the resulting clarification is a prompting workaround, not deterministic enforcement.[1] The authored README summarizes the user-only option, but its spelling is not independent proof of a current configuration contract.[2]

Team distribution occupies much of the discussion. Vaibhav favors fewer shared workflows and a monorepo-like arrangement. Dex accepts shared symlinks where they work but notes build problems and organizations where consolidation is impractical.[1] His coordination-repository alternative gives sibling checkouts additional-directory permissions and creates task workspaces with worktrees only for affected repositories.[1] This is a described workflow, not a reproduced multi-repository run.

## Limits

The complete transcript includes a pre-session discussion and ends at 01:08:31.823.[1] The captured secret skill points at `references/secret.md`, while its bundled file is `references/the_secret.md`; the page does not silently repair that mismatch.[5][6] No fresh Claude execution, token benchmark, or external template inspection was performed. Context thresholds, user-message effects, and configuration loading behavior remain historical speaker evidence, not current guarantees.[1]

Later discussion critiques parallel teams without careful task decomposition and code review without human design judgment.[1] Dex favors a separate review context; Vaibhav sees value in buying maintained review instructions but questions uniform rigor for every change.[1] Their subscription-policy discussion includes explicit disagreement and uncertainty, so it does not establish current entitlement or pricing.[1]

## Editorial applicability

Editorial recommendation: separate instruction reuse from [[context-engineering]] isolation, and measure advertised catalog cost at [[tool-boundaries]]. Check delegation prompts and returned evidence before accepting conclusions. Use [[verification-gates]] for resulting code rather than treating extra agents or a review skill as proof of correctness. These classifications extend the speakers' cautions about missing context and review, not a measured productivity result.[1]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-10-claude-agent-skills-deep-dive/transcript.txt
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-10-claude-agent-skills-deep-dive/README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-10-claude-agent-skills-deep-dive/meta.md
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-10-claude-agent-skills-deep-dive/.claude/commands/backend-engineer.md
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-10-claude-agent-skills-deep-dive/.claude/skills/secret/SKILL.md
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-10-claude-agent-skills-deep-dive/.claude/skills/secret/references/the_secret.md
