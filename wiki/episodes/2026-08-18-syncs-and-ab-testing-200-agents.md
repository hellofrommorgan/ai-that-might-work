---
{
  "id": "aitw-070",
  "title": "syncs and A/B testing 200 agents",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "software-factories",
    "durable-agents",
    "observability",
    "evals",
    "tooling",
    "human-approval"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-18-syncs-and-ab-testing-200-agents/README.md"
    },
    {
      "path": "raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-18-syncs-and-ab-testing-200-agents/meta.md"
    },
    {
      "path": "raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "The full transcript pairs a reported incremental coding experiment with a two-path synchronization architecture; it does not document a user-traffic A/B test or independently reproduced performance measurements.",
  "relationships": [
    {
      "target": "software-factories",
      "type": "supports",
      "evidence": "The incremental coding experiment identifies representation mistakes that passed agent-written tests.[32]"
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "The speakers recommend reviewing data structures even when tests pass.[32]"
    },
    {
      "target": "workflow-state",
      "type": "implements",
      "evidence": "Kyle describes authorized shapes, snapshots, cursors, and incremental updates in HumanLayer synchronization.[32]"
    },
    {
      "target": "durable-agents",
      "type": "discusses",
      "evidence": "Editorial classification: shared session history and reconnectable streams inform persistence architecture, but durable agent execution is not demonstrated.[32]"
    },
    {
      "target": "observability",
      "type": "discusses",
      "evidence": "The described system synchronizes session events and token streams across multiple clients.[32]"
    },
    {
      "target": "evals",
      "type": "discusses",
      "evidence": "Avery reports repeated incremental feature trials; no captured raw trial data independently verifies the reported rates.[32]"
    }
  ]
}
---

# Syncs and A/B testing 200 agents

## Synopsis

This 2026-08-18 episode has a complete transcript and published recap material.[31][32] It combines Avery's discussion of data structures in incremental agent-written code with Kyle Mistele's explanation of HumanLayer synchronization.[30][32] Despite the title and event description, the first part is a repeated coding experiment, not a demonstrated customer-traffic A/B test. The distinction prevents transferring its findings to production experiment effectiveness.

## Findings

Avery describes asking Codex to build a Ticketmaster-like service one feature at a time, with new sessions inheriting the code but not the earlier agent's context.[32] He reports two hundred trials per segment. Features include selling seats, stable display order, persistence, and temporary checkout holds.[32] The discussion contrasts redundant flags or parallel indexes with representations that enforce ordering or mutually exclusive states.[32]

At 00:18:41, Avery reports that 87.5% of agents used his preferred representation for holds, leaving 12.5% with problematic representations.[32] He also describes duplicate time state despite passing tests.[32] These are reported results, not a benchmark reproduced by this review. The README compresses the account into a more categorical story about bad decisions and compounding, while the transcript distinguishes several representation failures.[30][32] No formula or raw dataset validates the conversational estimate of a future codebase's percentage of bad code.

Kyle then describes a central API connecting clients and workers because sessions and artifacts should be accessible across hosts and teammates.[32] The structured-data path uses Postgres, Electric SQL, and an authorization proxy. A separate durable-stream server carries high-frequency token updates without writing each incremental update through Postgres.[32] Its SQLite index locates stream logs stored on a filesystem, rather than storing all stream payloads in SQLite.[32] This is useful [[workflow-state]] evidence for collaborative [[software-factories]].

At 00:58:27 through 00:59:54, Kyle explains snapshots, client cursors, and incremental updates for requested data slices, called shapes.[32] The transcript also distinguishes delivery of token streams from authoritative session events.[32] That informs [[observability]] and persistence discussions around [[durable-agents]], but does not prove durable agent execution or exactly-once task effects.

## Implementation lessons

Editorial recommendation: review the representation whenever an agent adds a feature. Identify duplicate sources of truth and construct impossible states explicitly during review. The presenters say their tests passed despite structural problems, so passing tests alone did not settle maintainability in this experiment.[32] [[verification-gates]] need checks beyond whatever assertions the generating agent happened to write.

Editorial recommendation: define source-of-truth and recovery rules separately for event history and token display. The cancellation discussion illustrates this boundary: Kyle says the perceived delay includes waiting for the worker to flush events, and the product avoids claiming cancellation before worker acknowledgment.[32] Optimistic UI changes are discussed as possible improvements, not proof that the process has stopped.

## Limits

The captured entry contains no authored implementation or raw trial results for the experiment or synchronization service. This review reproduced neither.[32] Performance statements and trial percentages remain speaker reports. In particular, title-level claims about parallel A/B testing and recap claims about compounding must not become verified measurements.[31][30]

## Editorial applicability

Use this episode to connect data-structure review with [[evals]], and shared session state with synchronization architecture. Its strongest contribution is the decision boundary between valid-looking outputs, maintainable representations, and authoritative distributed state.

## Sources

[30] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-18-syncs-and-ab-testing-200-agents/README.md
[31] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-18-syncs-and-ab-testing-200-agents/meta.md
[32] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt
