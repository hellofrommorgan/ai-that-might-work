---
{
  "id": "memory-systems",
  "title": "Memory systems",
  "type": "concept",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "memory",
    "context-engineering",
    "durable-agents",
    "security",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-07-08-context-engineering/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-08-context-engineering/README.md"
    },
    {
      "path": "raw/upstream/2025-07-15-decaying-resolution-memory/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/README.md"
    },
    {
      "path": "raw/upstream/2025-07-15-decaying-resolution-memory/examine_threads.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/examine_threads.py"
    },
    {
      "path": "raw/upstream/2025-07-15-decaying-resolution-memory/baml_src/extract_date.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/baml_src/extract_date.baml"
    },
    {
      "path": "raw/upstream/2025-07-15-decaying-resolution-memory/redact_pii.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/redact_pii.py"
    },
    {
      "path": "raw/upstream/2025-08-19-interruptible-agents/runtime.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/runtime.py"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Historical lossy memory design, Redis preprocessing, and interruptible in-process state, with explicit privacy and persistence limits.",
  "relationships": [
    {
      "target": "aitw-013",
      "type": "discusses",
      "evidence": "[1] Authored notes describe lossy, user-scoped memory and context-aware summaries."
    },
    {
      "target": "aitw-014",
      "type": "discusses",
      "evidence": "[2][3][5] README describes decaying resolution. Captured code establishes export and redaction with a fail-open branch."
    },
    {
      "target": "aitw-019",
      "type": "contrasts-with",
      "evidence": "Editorial classification based on [6]. In-process queues and bounded event history are workflow state, not persistent recall."
    },
    {
      "target": "context-engineering",
      "type": "supports",
      "evidence": "Editorial classification based on [1]. Retained information supplies context for later model calls."
    },
    {
      "target": "workflow-state",
      "type": "contrasts-with",
      "evidence": "Editorial classification based on [6]. Exact control messages and run status meet a different need from compressed user history."
    },
    {
      "target": "tool-boundaries",
      "type": "depends-on",
      "evidence": "Editorial classification based on [1]. Calendar and inbox tools scope memory access to the current user."
    },
    {
      "target": "durable-agents",
      "type": "contrasts-with",
      "evidence": "Editorial classification based on [6]. The registry is explicitly in memory and single-process, not a demonstrated restart-safe store."
    }
  ]
}
---

# Memory systems

## Retention and recall

Agent memory retains information across interactions, then selects what enters a model request.[1]
The July notes treat memory as part of [[context-engineering]], not a requirement to preserve every conversation detail.[1]
They recommend lossy summaries designed for a specific user experience, with existing memory supplied when the model judges new information.[1]
Calendar and inbox tools expose meaningful operations and scope access to the current user.[1]
Those choices connect memory to [[tool-boundaries]] because storage and permission decisions constrain what an agent can recall.[1]

## Historical progression

On 2025-07-08, [[aitw-013]] presented decaying-resolution memory as a strategy for focused retention over time.[1]
On 2025-07-15, [[aitw-014]] described recent events remaining detailed while older events compress into higher-level summaries.[2]
Its README names storage efficiency, retrieval speed, and semantic coherence across time resolutions as implementation concerns.[2]

The captured code makes part of the preparation concrete.[3][4][5]
`examine_threads.py` scans Redis keys matching `thread_*`, reads string, list, or hash content, and exports records to text files.[3]
It inspects TTL values, but inspection alone is not a policy that reduces old memories' resolution.[3]
`ExtractDate` returns either a dates object or `NotFound` and asks for dates in `YYYY-MM-DD` format.[4]
The redaction script divides text into 1,000-character chunks, processes chunks concurrently, and restores their original order before writing.[5]
If a redaction call raises an exception, the script returns the original chunk.[5]
That fail-open branch is a concrete privacy limit on treating these preprocessing scripts as a safe retention pipeline.[5]

On 2025-08-19, [[aitw-019]] added a different kind of state in its interruptible-agent runtime.[6]
`ConversationRuntime` keeps queued instructions, cancellation state, a phase index, and an event deque bounded to 500 entries by default.[6]
The agent merges informational messages into its working query and replaces that query when it receives replanning instructions.[6]
The registry explicitly targets single-process use and stores conversations in memory.[6]
This demonstrates [[workflow-state]] within a run, not persistent recall after a process restart.[6]

## Lossy summaries versus exact state

The memory notes advocate compression, while the interruptible runtime retains explicit control messages and lifecycle state.[1][6]
These are different requirements, not a documented dispute between speakers.[1][6]
The DRM README calls the implementation production-ready, but the inspected files establish export and preprocessing without a complete decay scheduler.[2][3][5]
Its performance and deployment language therefore exceeds what these local artifacts alone can verify.[2][3][5]

## Editorial synthesis

The following decision boundary is an editorial inference, not an episode benchmark.[1][2][6]
Use decaying summaries when older detail can be discarded without undermining the promised personalization.[1][2]
Keep exact task status and pending instructions separately when an interrupted run must continue coherently.[6]
A bounded event deque should not be mistaken for the durable history discussed in [[durable-agents]].[6]
Reject or quarantine chunks after redaction failures before retaining content that may contain personal information.[5]
Test what summaries omit, rather than measuring only how much storage they save.[1][2]

## Evidence limits

The July README supplies no verified decay interval or recall benchmark.[2]
The inspected export and preprocessing files do not establish a complete summarization schedule.[3][4][5]
No Redis connection or model-dependent redaction run was performed for this page.[3][5]
The August code supplies no persistent conversation store or recovery proof.[6]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-08-context-engineering/README.md — S02E09 – Building AI with Memory & Context (README.md)
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/README.md — S02E10 – Implementing Decaying-Resolution Memory (README.md)
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/examine_threads.py — S02E10 – Implementing Decaying-Resolution Memory (examine_threads.py)
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/baml_src/extract_date.baml — S02E10 – Implementing Decaying-Resolution Memory (baml_src/extract_date.baml)
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/redact_pii.py — S02E10 – Implementing Decaying-Resolution Memory (redact_pii.py)
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/runtime.py — S02E15 – Interruptible Agents (runtime.py)
