---
{
  "id": "workflow-state",
  "title": "Workflow state",
  "type": "concept",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "durable-agents",
    "context-engineering",
    "human-approval"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-04-22-twelve-factor-agents/final/src/state.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/final/src/state.ts"
    },
    {
      "path": "raw/upstream/2025-04-22-twelve-factor-agents/final/src/agent.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/final/src/agent.ts"
    },
    {
      "path": "raw/upstream/2025-04-22-twelve-factor-agents/final/src/server.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/final/src/server.ts"
    },
    {
      "path": "raw/upstream/2025-08-19-interruptible-agents/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/README.md"
    },
    {
      "path": "raw/upstream/2025-08-19-interruptible-agents/runtime.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/runtime.py"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/README.md"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/reducers/messages-reducer.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/reducers/messages-reducer.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/reducers/command-reducer.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/reducers/command-reducer.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/reducers/interrupt-reducer.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/reducers/interrupt-reducer.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/services/command-state.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/command-state.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/services/event-bus.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/event-bus.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/services/llm-memory-state.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/llm-memory-state.ts"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Historical progression from thread histories and clarification pauses to phase-boundary steering and event-derived message, approval, and interruption state.",
  "relationships": [
    {
      "target": "aitw-004",
      "type": "discusses",
      "evidence": "Thread event history, local storage, and clarification continuation appear in [1][2][3]."
    },
    {
      "target": "aitw-019",
      "type": "discusses",
      "evidence": "Queued messages and phase-boundary control appear in [4][5]."
    },
    {
      "target": "aitw-030",
      "type": "discusses",
      "evidence": "Event-derived messages and interruption cleanup appear in [6][7][9]."
    },
    {
      "target": "durable-agents",
      "type": "supports",
      "evidence": "Editorial distinction between resumable in-memory state and persistence, based on [1][11]."
    },
    {
      "target": "human-approval",
      "type": "implements",
      "evidence": "Editorial classification of requested, approved, and completed command states in [8][10]."
    },
    {
      "target": "verification-gates",
      "type": "depends-on",
      "evidence": "Editorial recommendation to test phase-boundary instruction handling against downstream work, inferred from [5]."
    }
  ]
}
---

# Workflow state

Workflow state records agent history, active work, and inputs that can affect the next action.[2][5][7]
The archive develops separate representations for conversation history, execution progress, and approval or interruption control, rather than treating all state as [[memory-systems]].[2][5][8]

## Historical progression

On 2025-04-22, [[aitw-004]] represented a conversation as a `Thread` containing an array of events.[2]
The agent serializes those events into text for the model, appends each proposed tool call, and appends calculator results after execution.[2]
The loop returns on `done_for_now` or `request_more_information`, so a pause is an explicit next-step intent.[2]
An Express endpoint attaches a response URL to a clarification request, and the response endpoint appends a human response before calling the loop again.[3]
`ThreadStore` assigns a UUID and keeps the thread in a process-local `Map`, with a comment suggesting Redis, SQLite, or Postgres as replacements.[1]

On 2025-08-19, [[aitw-019]] described a choice between checking input between steps and using threads for concurrent interaction.[4]
Its runtime stores a message queue, progress events, cancellation signals, a phase index, and a status separately.[5]
The agent thread checks boundaries before planning, searching, and report writing, then drains queued information or replacement instructions.[5]
A replan message replaces `current_query`, but the captured control flow does not return to planning after it has already produced `search_plan`.[5]
Thus a late replacement can change the report query while the searches still follow the earlier plan.[5]
This limitation comes from code inspection, not a demonstrated replanning guarantee.[5]

By 2025-11-04, [[aitw-030]] advocated events with separate projections for the UI and the model, including queued inputs that the model must not see until active.[6]
The message reducer keeps incoming user messages in `queuedUserMessages` during streaming and flushes them on response completion.[7]
The model-memory service derives its input from `messages`, not the queued collection.[12]
Command state records requested, approved, rejected, completed, or failed outcomes, and the command service emits `command_started` after an approval event.[8][10]
The interrupt reducer compares requested and completed counts to determine whether cleanup remains pending.[9]

## Tensions and decision boundary

The April pause-and-resume design has less coordination machinery than the November projections, but it does not model streaming queues or interruption cleanup.[2][3][7]
August's thread permits input to arrive during a phase, yet the code applies cancellation and changes only at its boundary checks.[5]
Responsiveness of input collection therefore differs from interruption of work already running.[5]
November's README describes deterministic replay, while the message reducer generates identifiers and reads the current time during some transitions.[6][7]
Exact replay needs an additional policy for those nondeterministic values, an editorial inference from the implementation.[7]

## Editorial synthesis

These recommendations are editorial inference, not cross-episode agreement.[2][5][6]
Use a thread record for clarification workflows, and explicit event-derived state when queued inputs, approvals, and cancellation can overlap.[3][7][9]
Keep [[human-approval]] separate from execution completion, and use [[verification-gates]] to test that a late instruction changes the intended downstream work.[5][8]
For [[durable-agents]], distinguish an event architecture from durable storage because the April store and November event bus are both in memory.[1][11]

## Evidence limits

The November bus uses bounded publish-subscribe delivery, not a demonstrated persisted event log.[11]
These artifacts do not establish recovery after process failure or exactly-once side effects, and this compilation did not execute their model-dependent workflows.[1][5][11]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/final/src/state.ts — aitw-004 final/src/state.ts
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/final/src/agent.ts — aitw-004 final/src/agent.ts
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/final/src/server.ts — aitw-004 final/src/server.ts
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/README.md — aitw-019 README.md
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/runtime.py — aitw-019 runtime.py
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/README.md — aitw-030 README.md
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/reducers/messages-reducer.ts — aitw-030 demo/src/reducers/messages-reducer.ts
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/reducers/command-reducer.ts — aitw-030 demo/src/reducers/command-reducer.ts
[9] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/reducers/interrupt-reducer.ts — aitw-030 demo/src/reducers/interrupt-reducer.ts
[10] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/command-state.ts — aitw-030 demo/src/services/command-state.ts
[11] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/event-bus.ts — aitw-030 demo/src/services/event-bus.ts
[12] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/llm-memory-state.ts — aitw-030 demo/src/services/llm-memory-state.ts
