---
{
  "id": "tool-boundaries",
  "title": "Tool boundaries",
  "tags": [
    "tooling",
    "mcp",
    "context-engineering",
    "security"
  ],
  "summary": "Historical tool selection and interface choices, with context cost separated from permissions and execution.",
  "relationships": [
    {
      "target": "aitw-007",
      "type": "discusses",
      "evidence": "[1][2][3] Dynamic schema selection precedes tool execution."
    },
    {
      "target": "aitw-023",
      "type": "discusses",
      "evidence": "[4][5] CLI and MCP examples expose context and logging tradeoffs."
    },
    {
      "target": "mcp",
      "type": "depends-on",
      "evidence": "Editorial classification. The May selection example uses an MCP tool catalog [1][2]."
    },
    {
      "target": "context-engineering",
      "type": "supports",
      "evidence": "Editorial classification. Shortlisting schemas and measuring interface overhead regulate model context [2][4]."
    },
    {
      "target": "agent-security",
      "type": "depends-on",
      "evidence": "Editorial classification. Permission examples and diagnostic logs introduce authority and disclosure questions [4][5]."
    }
  ],
  "type": "concept",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "sources": [
    {
      "path": "raw/upstream/2025-05-27-mcp-with-10000-tools/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-27-mcp-with-10000-tools/README.md"
    },
    {
      "path": "raw/upstream/2025-05-27-mcp-with-10000-tools/tools.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-27-mcp-with-10000-tools/tools.py"
    },
    {
      "path": "raw/upstream/2025-05-27-mcp-with-10000-tools/baml_src/resume.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-27-mcp-with-10000-tools/baml_src/resume.baml"
    },
    {
      "path": "raw/upstream/2025-09-16-coding-agent-tools-bash-vs-mcp/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/README.md"
    },
    {
      "path": "raw/upstream/2025-09-16-coding-agent-tools-bash-vs-mcp/src/index.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/src/index.ts"
    }
  ],
  "confidence": "medium",
  "status": "historical"
}
---

# Tool boundaries

## Selection before execution

This page uses tool boundaries to mean the separation between discovering capabilities, presenting callable schemas, authorizing actions, and executing them, an editorial reading of the archived examples.[2][3][4]

On 2025-05-27, [[aitw-007]] addressed selection within a large [[mcp]] catalog, whose README reports 10,674 tools across 1,285 servers.[1]
The implementation first restricts the parsed catalog to its first 100 entries, embeds those schemas and the query, ranks cosine similarity, and keeps ten matches.[2]
It adds their union to a dynamic `Actions.tools` field rather than giving `PickAction` every available schema.[2][3]
`PickAction` can alternatively return a `HumanMessage` for clarification or a response.[3]
The driver prints the chosen tool name and arguments and exits, so this artifact demonstrates selection rather than an end-to-end remote execution boundary.[2]

By 2025-09-16, [[aitw-023]] compared the cost of presenting MCP tools with instructions for a Linear CLI invoked through Bash.[4]
Its recorded examples report 13,225 cache-creation tokens without added MCP tools and 18,957 with them for similar file-writing requests.[4]
These are archived demonstration outputs, not a controlled benchmark proving that Bash always uses fewer tokens.[4]
The README explicitly rejects a one-size-fits-all choice and says MCP simplifies integration at the cost of token overhead.[4]
The historical progression changes the question from which tools reach the model to how an interface consumes the model's context.[2][4]

## Context cost and authority

The September CLI example constrains allowed Bash commands to the Linear CLI path, while an MCP example allows a tool-name pattern.[4]
Another MCP command uses `--dangerously-skip-permissions`, so the demonstrations do not hold authorization policy constant across every example.[4]
Transport choice and granted authority therefore require separate analysis, an editorial distinction relevant to [[agent-security]].[4]

The accompanying proxy stores request headers and bodies together with response headers and bodies in JSON log files.[5]
Those records aid inspection, but the shown logger contains no masking step, an evidence-based concern for [[observability]] rather than proof that an actual credential leaked.[5]
Tool definitions, permissions, and diagnostic retention are different boundaries in these artifacts.[2][4][5]

## Editorial synthesis

The following recommendations are inference from the examples, not attributed episode conclusions.[2][4][5]
For a large heterogeneous catalog, shortlist schemas before model selection and measure whether the correct tool survives retrieval, because the May demonstration truncates the candidate pool before ranking.[2]
Prefer a CLI when its instructions and output suit a coding workflow, or MCP when its integration benefits justify the context cost, then compare equivalent tasks under equivalent permissions.[4]
Treat [[context-engineering]] as a selection and representation problem, not an authorization mechanism.[2][4]
Apply action restrictions and log-redaction policy independently of whether the model calls Bash or MCP.[4][5]

The reviewed artifacts provide no catalog-wide retrieval-recall measurement or controlled multi-model comparison, and this page does not claim a universal interface winner.[1][2][4]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-27-mcp-with-10000-tools/README.md — aitw-007 2025-05-27 README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-27-mcp-with-10000-tools/tools.py — aitw-007 2025-05-27 tools.py
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-27-mcp-with-10000-tools/baml_src/resume.baml — aitw-007 2025-05-27 baml_src/resume.baml
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/README.md — aitw-023 2025-09-16 README.md
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/src/index.ts — aitw-023 2025-09-16 src/index.ts
