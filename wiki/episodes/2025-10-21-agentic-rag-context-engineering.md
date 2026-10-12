---
{
  "id": "aitw-028",
  "title": "Agentic RAG + Context Engineering",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": ["context-engineering", "autonomous-agents", "tooling", "structured-output", "observability", "evals", "security"],
  "sources": [
    {
      "path": "raw/upstream/2025-10-21-agentic-rag-context-engineering/ARCHITECTURE.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/ARCHITECTURE.md"
    },
    {
      "path": "raw/upstream/2025-10-21-agentic-rag-context-engineering/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/README.md"
    },
    {
      "path": "raw/upstream/2025-10-21-agentic-rag-context-engineering/agent_runtime.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/agent_runtime.py"
    },
    {
      "path": "raw/upstream/2025-10-21-agentic-rag-context-engineering/baml_src/agent-tools.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/baml_src/agent-tools.baml"
    },
    {
      "path": "raw/upstream/2025-10-21-agentic-rag-context-engineering/baml_src/agent.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/baml_src/agent.baml"
    },
    {
      "path": "raw/upstream/2025-10-21-agentic-rag-context-engineering/baml_src/clients.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/baml_src/clients.baml"
    },
    {
      "path": "raw/upstream/2025-10-21-agentic-rag-context-engineering/main.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/main.py"
    },
    {
      "path": "raw/upstream/2025-10-21-agentic-rag-context-engineering/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/meta.md"
    },
    {
      "path": "raw/captions/2025-10-21-agentic-rag-context-engineering.txt",
      "url": "https://youtu.be/grGSFfyejA0",
      "note": "Recovered timestamped captions, read completely through 01:18:52."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Historical agentic retrieval demo separates the tool loop from context-efficient tool implementations and argues for deterministic baselines before open-ended retrieval.[3][7][9]",
  "relationships": [
    {
      "target": "context-engineering",
      "type": "supports",
      "evidence": "[7][9] Relative search paths, working-directory input, and continuation notices shape the context supplied to the model."
    },
    {
      "target": "tool-boundaries",
      "type": "discusses",
      "evidence": "[4][7][9] The discussion distinguishes restricted tool sets from tool implementation, while the captured union includes filesystem writes and Bash."
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "[3][5] BAML returns a tool or ReplyToUser, and the runtime handles validation failures with temporary correction messages."
    }
  ]
}
---

# Agentic RAG + Context Engineering

## Synopsis

The October 21, 2025 episode explores agentic retrieval through a code-and-document search agent built by Vaibhav Gupta and discussed with Dex.[8][9]
At 03:38, Dex distinguishes developer-controlled context retrieval from a model that chooses searches and other tools in a loop, explicitly saying RAG need not use vectors.[9]
The demonstration asks about the Fern directory and Gemini usage, then extends retrieval beyond local documentation through web search.[9]
Gupta argues that many bounded workflows do not need this flexibility and recommends comparing against a deterministic implementation first.[9]

## Supported findings

The architecture separates Python tool handlers, a shared `AgentRuntime`, and the terminal UI through callbacks for iterations, tool results, and replies.[1][3]
BAML's `AgentLoop` returns one `AgentTools` value or `ReplyToUser`, with the working directory included in its prompt.[5]
The runtime retains tool calls and results in parent history, while subagents start with empty message histories and cannot select `AgentTool` through `SubAgentTools`.[3][4]
Subagents have a 50-iteration ceiling, while the main loop defaults to 999 iterations.[3]

Gupta reports that tool implementation mattered more than rewriting tool descriptions in his repeated development queries.[9]
The captured handlers normalize search results relative to the working directory, label directory entries, and return numbered file lines with continuation instructions.[7]
However, the read handler truncates individual lines at 20,000 characters rather than imposing that total character budget, a discrepancy the speakers notice at 34:01.[7][9]

For [[structured-output]], the runtime retries invalid structured responses using a copied message list, so correction messages do not enter persistent history.[3]
It also accepts some unparsable plain text as a user reply instead of retrying every validation failure.[3]

## Implementation lessons, editorial recommendations

Treat [[context-engineering]] as tool-result design, not only prompt revision, and test whether paths and truncation notices let the agent retrieve missing evidence.[7][9]
Make working-directory behavior explicit and test repeated relative commands, because the speakers disagree about preserving shell directory changes.[9]
Keep a deterministic baseline and compare answer quality, latency, cost, and tool sequences before widening retrieval scope.[9]
Record representative traces as regression cases rather than treating repeated success on one directory question as broad reliability evidence.[9]
For [[tool-boundaries]], enforce actual execution restrictions instead of relying on a read-only description, because the captured tool union includes `ScaryTools` and unrestricted Bash.[4][7]

## Limits of the evidence

The full recovered captions and authored files support a historical walkthrough, but this review did not execute the agent or reproduce its answers, timing, or costs.
The README's claim that traditional RAG always uses vector search conflicts with Dex's broader definition.[2][9]
Its stated `gpt-4o-mini` default also conflicts with the captured GPT-5 function selection, while the client file lists additional configurations.[2][5][6]
Although `WebFetchTool` exposes `save_to_file`, its Python handler does not use that field, so the proposed long-content recovery path is not implemented there.[4][7]
The closing research attempt includes UI synchronization problems and repeated todo calls, not a completed reliability evaluation.[9]

## Editorial applicability

Use this episode to review retrieval-loop design and tool ergonomics, not as a production-readiness recipe.
A bounded documentation assistant can retain a fast deterministic route and offer optional agentic escalation, matching Gupta's proposed product direction rather than a shipped result.[9]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/ARCHITECTURE.md — ARCHITECTURE.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/README.md — README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/agent_runtime.py — agent_runtime.py
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/baml_src/agent-tools.baml — agent-tools.baml
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/baml_src/agent.baml — agent.baml
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/baml_src/clients.baml — clients.baml
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/main.py — main.py
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-21-agentic-rag-context-engineering/meta.md — meta.md
[9] https://youtu.be/grGSFfyejA0 — 2025-10-21-agentic-rag-context-engineering.txt
