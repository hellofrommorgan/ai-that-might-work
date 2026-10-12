---
{
  "id": "aitw-057",
  "title": "\"Code Mode\" Deep Dive",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "mcp",
    "context-engineering",
    "security",
    "tooling",
    "observability",
    "autonomous-agents"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-05-12-code-mode-deep-dive/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-12-code-mode-deep-dive/meta.md",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2026-05-12-code-mode-deep-dive/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-12-code-mode-deep-dive/transcript.txt",
      "note": "Pinned captured source reviewed for this episode."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "A tool-catalog and executable-composition discussion that separates output shaping from runtime checking, authorization, and sandbox guarantees.",
  "relationships": [
    {
      "target": "mcp",
      "type": "discusses",
      "evidence": "The transcript treats MCP tools as callable actions that may also be exposed through code mode.[37]"
    },
    {
      "target": "tool-boundaries",
      "type": "discusses",
      "evidence": "Sullivan describes proxies around tool calls for authentication, caching, and rate limiting.[37]"
    },
    {
      "target": "context-engineering",
      "type": "supports",
      "evidence": "The discussion at 31:10 through 37:06 reduces intermediate tool output before returning data to the model.[37]"
    },
    {
      "target": "agent-security",
      "type": "discusses",
      "evidence": "The transcript discusses allowing email reads while blocking sends independently of the user account.[37]"
    },
    {
      "target": "aitw-023",
      "type": "contrasts-with",
      "evidence": "Editorial classification. The earlier episode controls CLI output; this episode considers programmatic composition and tool catalogs."
    },
    {
      "target": "autonomous-agents",
      "type": "supports",
      "evidence": "Editorial classification. Composable tool execution can support agents, but the transcript supplies no proof of sandbox safety."
    }
  ]
}
---

# Code mode deep dive

## Synopsis

Rhys Sullivan joins Dex and Vaibhav on May 12, 2026 to discuss agents that write executable programs to call tools.[36][37] They compare bespoke tool calls, MCP integrations, CLIs, local scripts, and code mode as different ways to expose actions.[37] The useful distinction is between the tool catalog, the execution environment, and what data returns to the model.

## Findings

At 07:39 through 11:51, Sullivan describes code mode as scripting exposed as a tool and characterizes a callable action by its name, input, and output.[37] His implementation uses proxy functions to add authentication, caching, and rate limiting around tool calls.[37] This provides a concrete [[tool-boundaries]] discussion, but a proxy does not itself prove safe isolation or correct authorization.

Around 31:10 through 37:06, the hosts focus on output shaping. A program can call tools, filter intermediate results, pass data to later calls, and print only the relevant final fields.[37] Dex contrasts that with repeated test runs whose shell output was truncated before the agent could see the failing test.[37] The design connects [[context-engineering]] to ordinary data processing rather than requiring every response to enter model context.

The conversation also resists assuming that typed declarations mean runtime type checking. After Vaibhav suggests compiler feedback, Sullivan says around 34:33 that he does not currently run type checking on the generated block because it is too slow.[37] Type information guides the model, but this account does not establish a compile gate for every invocation.

At 52:05 through 56:21, Sullivan says replacing Bash with a JavaScript executor alone omits tool search, declarations, and API-schema conversion.[37] He sees more benefit for serverless general assistants with many tools than for replacing ordinary coding-agent file operations.[37] At 58:23, he recommends a good OpenAPI specification and a format-independent catalog rather than committing permanently to code mode.[37]

## Implementation lessons

Editorial recommendation. Separate catalog discovery, argument validation, execution permissions, and result reduction. A program can compose actions without sending every intermediate value to the model, but the system must still retain enough execution evidence to audit a write. Apply [[observability]] to actual tool invocations, not only to the final printed text.

Editorial recommendation. Scope credentials and allowed actions per user and per invocation. The hosts discuss the problem of an assistant that may read email but must not send it with a user's broader account permissions.[37] [[agent-security]] requires enforcement outside generated code. Do not infer read-only status from a command name or an HTTP verb.

## Limits

The captured entry has transcript and notes, but no standalone executor implementation, sandbox test, or benchmark. Statements about a Google CLI's machine-wide login state are discussion claims, not a configuration audit performed here.[37] The hosts use GitHub PR commands illustratively and later acknowledge that one output example is poor.[37] Predictions that CLIs will become harmful are forecasts, while Sullivan explicitly says CLIs remain useful for agents at the time.[37] Automatic transcription errors limit exact identifier recovery.

## Editorial applicability

This episode extends the output-control question in [[aitw-023]] without proving that Bash or [[mcp]] should be removed. For [[autonomous-agents]], select an execution environment by the needed permissions, discovery, and composition behavior. For [[software-factories]], retain reusable tool contracts and test execution policies separately from the generated program. Code mode is a design option, not a verified universal successor.

## Sources

[36] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-12-code-mode-deep-dive/meta.md | aitw-057 meta.md
[37] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-12-code-mode-deep-dive/transcript.txt | aitw-057 transcript.txt
