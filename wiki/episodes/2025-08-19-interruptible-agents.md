---
{
  "id": "aitw-019",
  "title": "S02E15 – Interruptible Agents",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "tags": [
    "autonomous-agents",
    "human-approval",
    "observability",
    "structured-output",
    "durable-agents"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-08-19-interruptible-agents/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/README.md"
    },
    {
      "path": "raw/upstream/2025-08-19-interruptible-agents/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/meta.md"
    },
    {
      "path": "raw/upstream/2025-08-19-interruptible-agents/runtime.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/runtime.py"
    },
    {
      "path": "raw/upstream/2025-08-19-interruptible-agents/manager.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/manager.py"
    },
    {
      "path": "raw/upstream/2025-08-19-interruptible-agents/hello.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/hello.py"
    },
    {
      "path": "raw/upstream/2025-08-19-interruptible-agents/baml_src/research.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/baml_src/research.baml"
    },
    {
      "path": "raw/captions/2025-08-19-interruptible-agents.txt",
      "url": "https://youtu.be/2ivXNdHJpxk"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Recovered captions confirm phase-boundary steering and a live replanning failure; the threaded authored runtime changes queries without rewinding earlier work.",
  "relationships": [
    {
      "target": "autonomous-agents",
      "type": "implements",
      "evidence": "[7][34]"
    },
    {
      "target": "workflow-state",
      "type": "implements",
      "evidence": "[7][34]"
    },
    {
      "target": "observability",
      "type": "implements",
      "evidence": "Editorial classification of progress-event routing [7]."
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "[10]"
    },
    {
      "target": "durable-agents",
      "type": "contrasts-with",
      "evidence": "Editorial comparison: the reviewed runtime has an in-memory registry and bounded event deque [7]."
    },
    {
      "target": "human-approval",
      "type": "contrasts-with",
      "evidence": "Editorial distinction between user steering and authorization; no approval gate is claimed."
    }
  ]
}
---

# Interruptible agents

## Evidence and scope

The metadata dates `aitw-019` to August 19, 2025.[6] This review includes the complete recovered English captions, notes, and selected authored code. The session begins with a research workflow that cannot accept corrections while it runs, then explores queuing and interruption as different user experiences.[34] The README summarizes a loop-based and a threaded approach.[5]

## Different interruption policies

The speakers describe queued input entering context at an eligible boundary, with an acknowledgement that lets the UI distinguish a pending message from an accepted one.[34] They contrast this with racing ongoing work against new input and restarting from saved state.[34] They also propose mixed policies and different levels of urgency.[34] These architectural options connect [[autonomous-agents]] to [[workflow-state]]; they are not all properties of the captured runtime.

Before asking the coding agent to implement the terminal example, Vaibhav explicitly requests interruptions between phases rather than inside them, then rejects an unwanted web-service design in favor of threads and in-memory communication.[34] The chosen implementation therefore has a deliberately narrower cancellation boundary than the general discussion.

## What the code implements

`ResearchManager` plans searches, runs them concurrently, and writes a report from successful summaries.[8] BAML defines a search-item list and a report object with a short summary, Markdown report, and follow-up questions.[10] This is a [[structured-output]] contract, not evidence that generated research is factually correct.

`ConversationRuntime` holds a thread-safe queue, a bounded progress-event deque, cancellation flags, a phase index, and a status string.[7] `AgentThread` runs its own asyncio loop and checks `_boundary_check` before planning, searching, and report writing.[7] The CLI renders events in another thread and accepts `info`, `replan`, and `cancel` commands while work proceeds.[9]

Informational messages append instructions to the working query. A drained batch containing a replan message replaces the query with all nonempty instructions in that batch instead.[7] Cancellation sets a flag that the next boundary check observes; the runtime does not check it inside the awaited phase calls.[7] This is cooperative phase-boundary interruption, not immediate interruption of an in-flight model request. There is no boundary check after report writing, so a cancel or correction arriving during that final call can go unprocessed while the runtime emits the report and marks itself done.[7]

## Demonstrated limitation

At 00:45:15-00:50:29 the live test preserves access to the terminal and reports a merged instruction, but the speakers observe that a late replan does not trigger the earlier research again.[34] They also fail to verify that the requested source was searched.[34] Vaibhav calls `replan` a poor name because it replaces the query rather than replanning, and at 00:55:04-00:55:26 says phase rewind still needs improvement.[34]

The authored runtime agrees. Changing the query does not restart the phase sequence or regenerate an existing search plan.[7] Searches consume that saved plan, while report writing consumes the changed query and the old search results.[7][8]

An instruction merged after planning therefore does not itself change the search terms.[7][8]

Progress, report, and completion events provide an [[observability]] connection.[7] However, the event deque defaults to 500 items and the registry is in memory.[7] The [[durable-agents]] relationship is an editorial contrast, not a demonstrated restart-recovery guarantee. The speakers' separate supervisor-for-voice idea is a proposed future application, not a tested system here.[34] The closing code-to-diagram preview is also separate from the research runtime, and Vaibhav explicitly says it is not live yet.[34]

## Applicability

Recommendation: specify whether steering invalidates earlier work, whether cancellation stops remote operations, and which partial results remain usable. Test commands during each long phase and at each boundary. Persist commands and transitions if restart recovery matters. Keep [[human-approval]] distinct from user steering; accepting a correction does not authorize a sensitive action. This compilation did not run the runtime, measure interruption latency, or verify search-source changes independently.

## Sources

[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/README.md — S02E15 – Interruptible Agents / README.md
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/meta.md — S02E15 – Interruptible Agents / meta.md
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/runtime.py — S02E15 – Interruptible Agents / runtime.py
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/manager.py — S02E15 – Interruptible Agents / manager.py
[9] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/hello.py — S02E15 – Interruptible Agents / hello.py
[10] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/baml_src/research.baml — S02E15 – Interruptible Agents / baml_src/research.baml
[34] https://youtu.be/2ivXNdHJpxk — S02E15 – Interruptible Agents / recovered English captions
