---
{
  "id": "aitw-023",
  "title": "Bash vs. MCP - token efficient coding agent tooling",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "tags": [
    "mcp",
    "context-engineering",
    "observability",
    "evals",
    "tooling",
    "security"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-09-16-coding-agent-tools-bash-vs-mcp/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/README.md",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2025-09-16-coding-agent-tools-bash-vs-mcp/linear-cli/linear-cli.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/linear-cli/linear-cli.ts",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2025-09-16-coding-agent-tools-bash-vs-mcp/src/index.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/src/index.ts",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2025-09-16-coding-agent-tools-bash-vs-mcp/src/inspect-logs.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/src/inspect-logs.ts",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2025-09-16-coding-agent-tools-bash-vs-mcp/CLAUDE_linear_cli.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/CLAUDE_linear_cli.md",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2025-09-16-coding-agent-tools-bash-vs-mcp/CLAUDE_linear_mcp.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/CLAUDE_linear_mcp.md",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2025-09-16-coding-agent-tools-bash-vs-mcp/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/meta.md",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/captions/2025-09-16-coding-agent-tools-bash-vs-mcp.txt",
      "url": "https://www.youtube.com/watch?v=RtXpXIY4sLk",
      "note": "Recovered YouTube captions, read completely; automatic speech recognition may contain errors."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "A transcript-backed comparison of tool catalogs and output shaping, with explicit limits on the live token comparison.",
  "relationships": [
    {
      "target": "mcp",
      "type": "discusses",
      "evidence": "The recovered captions compare tool-schema injection and shell-based Linear retrieval.[44]"
    },
    {
      "target": "context-engineering",
      "type": "implements",
      "evidence": "The CLI makes comment retrieval optional and emits selected issue fields.[17]"
    },
    {
      "target": "observability",
      "type": "implements",
      "evidence": "The log inspector reports cache-creation token counts and tool-use blocks.[19]"
    },
    {
      "target": "agent-security",
      "type": "challenges",
      "evidence": "Editorial classification. The proxy logs request headers and bodies, so safe logging needs additional controls.[18]"
    },
    {
      "target": "aitw-057",
      "type": "contrasts-with",
      "evidence": "Editorial classification. This session favors tailored CLI output for frequent workflows; aitw-057 examines programmatic composition and output reduction."
    }
  ]
}
---

# Bash versus MCP for coding-agent tools

## Synopsis

The September 16, 2025 episode compares what tool integrations put into a coding agent's context, using Linear issue retrieval as the example.[22][44] The recovered captions include token inspection, a custom CLI, and a failed attempt to ensure that the comparison actually uses MCP.[44] The design question is control over discovery and output, not whether one protocol always beats another.

## Findings

The hosts inspect tool names, argument descriptions, and schemas through request traces and an MCP inspector.[44] Around 17:35 through 18:31, they describe a tradeoff between a large supplied tool catalog and a shell-based integration that may require the agent to discover how an API works.[44] They also distinguish frequent team workflows, which may justify custom engineering, from experiments and extensions for users who do not want to write integration code.[44]

The README records examples with 13,225 and 18,957 total cache-creation tokens for runs without and with the Linear MCP configuration.[15] The shown prompts also differ, so these examples do not isolate the configuration change. They are captured illustrative outputs, not a benchmark reproduced by this review. The counter sums `cache_creation_input_tokens` and counts tool-use blocks. It avoids counting cache tokens twice for assistant continuation messages sharing an ID, but still counts their tool-use blocks and silently skips parse errors. It does not report total cost, all input tokens, or task success.[19]

The CLI fetches issue details and includes comments only when requested with `--comments`.[17] Its compact instruction file names the issue-fetch commands, while the MCP variant says to use MCP tools.[20][21] Around 23:39 through 24:32, Dex explains that a wrapper can select relevant fields, emit readable text, and save large responses to a file for later incremental reading.[44] That is a concrete [[context-engineering]] technique independent of the transport.

The live comparison has a limit the prose must preserve. Around 25:44, Dex observes that the attempted MCP retrieval appears to have used Bash instead.[44] Earlier, he also questions whether tool allowlisting behaves as expected.[44] Those observations prevent treating the session as a clean controlled comparison of equivalent successful tool paths. The attempt to connect the GitHub server in the inspector also fails; the hosts then inspect documentation rather than establish a working GitHub integration.[44]

Dex also describes a `/ctx` workflow that prints recent company information and a filtered file list before the user task. This is his account of dynamically selecting context, not an implementation present in the captured episode files.[44] Vaibhav cautions that model changes can move useful-context thresholds and recommends testing easy and hard tasks instead of treating a percentage as a fixed limit.[44]

## Implementation lessons

Editorial recommendation. Record the actual selected tool and task result alongside token metrics. Otherwise, a lower-token run can reflect missing functionality or a different execution path. The inspected counter provides [[observability]] for one token category but needs correctness checks to support an [[evals]] comparison.[19]

Editorial recommendation. Make heavy output optional and retain full data outside the model context. The CLI's comment flag illustrates output shaping without requiring the agent to receive every available field.[17] For [[tool-boundaries]], define which commands are read-only and which can create comments rather than granting a broad shell permission by default.

## Limits

No controlled accuracy, latency, or cost study was rerun. The CLI, proxy, and counter were inspected but not executed locally, so this review does not establish a runnable integration. The comment-fetch path does not iterate pagination, so `--comments` does not prove retrieval of every comment.[17] Automatic captions contain recognition errors, and example totals in the README differ from approximate figures spoken live.[15][44] The reverse proxy writes request headers and bodies into local logs without redaction in the reviewed function.[18] Treat that as a credential-exposure risk requiring protection, not a production-safe logging recipe. General claims about context thresholds remain speaker heuristics.

## Editorial applicability

This entry informs [[mcp]] design through narrow catalogs and controlled output. It gives [[autonomous-agents]] an integration decision boundary rather than a universal Bash preference. [[agent-security]] remains a separate requirement. The later [[aitw-057]] discusses the same output-shaping problem through executable programs, so the editorial relationship is a useful comparison rather than proof that CLI tooling is obsolete.

## Sources

[15] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/README.md | aitw-023 README.md
[17] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/linear-cli/linear-cli.ts | aitw-023 linear-cli/linear-cli.ts
[18] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/src/index.ts | aitw-023 src/index.ts
[19] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/src/inspect-logs.ts | aitw-023 src/inspect-logs.ts
[20] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/CLAUDE_linear_cli.md | aitw-023 CLAUDE_linear_cli.md
[21] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/CLAUDE_linear_mcp.md | aitw-023 CLAUDE_linear_mcp.md
[22] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/meta.md | aitw-023 meta.md
[44] https://www.youtube.com/watch?v=RtXpXIY4sLk | aitw-023 recovered YouTube captions
