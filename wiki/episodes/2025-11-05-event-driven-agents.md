---
{
  "id": "aitw-030",
  "title": "Event-driven agentic loops",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "tags": [
    "autonomous-agents",
    "durable-agents",
    "observability",
    "human-approval",
    "context-engineering",
    "security",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/README.md"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/meta.md"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/events.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/events.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/services/event-bus.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/event-bus.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/reducers/messages-reducer.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/reducers/messages-reducer.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/reducers/interrupt-reducer.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/reducers/interrupt-reducer.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/utils/interruptible.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/utils/interruptible.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/services/command-executor.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/command-executor.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/reducers/command-reducer.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/reducers/command-reducer.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/services/command-state.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/command-state.ts"
    },
    {
      "path": "raw/captions/2025-11-05-event-driven-agents.txt",
      "url": "https://www.youtube.com/watch?v=_VB9TT1Vus4",
      "note": "Complete recovered English captions, 1635 lines; read contiguously."
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/services/llm-service.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/llm-service.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/services/llm-memory-state.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/llm-memory-state.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/services/ui-display-state.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/ui-display-state.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/server.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/server.ts"
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/demo/src/services/messages-state.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/messages-state.ts"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Recovered captions distinguish SageKit’s existing workflow UI from an in-memory event-driven prototype for streaming, queues and interruptions; persistence and safe code execution are not demonstrated.",
  "relationships": [
    {
      "target": "autonomous-agents",
      "type": "implements",
      "evidence": "[13][14]"
    },
    {
      "target": "workflow-state",
      "type": "implements",
      "evidence": "[13][15][16]"
    },
    {
      "target": "observability",
      "type": "supports",
      "evidence": "Editorial classification of explicit events and event-type logging [13][14]."
    },
    {
      "target": "context-engineering",
      "type": "implements",
      "evidence": "Editorial classification of queued-message admission [15]."
    },
    {
      "target": "human-approval",
      "type": "implements",
      "evidence": "[31][32]"
    },
    {
      "target": "durable-agents",
      "type": "discusses",
      "evidence": "Speakers discuss persistence and replay [35], but explicitly say the demo is in memory; PubSub is not a durable log [14]."
    },
    {
      "target": "agent-security",
      "type": "challenges",
      "evidence": "Editorial security limitation: direct eval is present without containment in the reviewed executor [30]."
    },
    {
      "target": "tool-boundaries",
      "type": "discusses",
      "evidence": "Editorial classification of approval versus execution containment [30][32]."
    }
  ]
}
---

# Event-driven agentic loops

## Evidence and chronology

The metadata records `aitw-030` on November 4, 2025, although its preserved directory slug begins `2025-11-05`.[12] This page keeps both identifiers. The review includes the complete recovered English captions, notes and selected authored TypeScript. Vaibhav hosts with Anders, not Dex, for this session.[35]

The README presents an append-only interaction history with different projections for the UI, model loop and persistence.[11] The captions narrow that architectural claim. Anders says the new interruption and queuing design is not yet in SageKit's production chat app, then shows a separate prototype.[35] Neither the README's race-freedom wording nor the speakers' discussion establishes a verified production or recovery guarantee.

## What the session demonstrates

At 00:05:35-00:08:51 Anders walks through SageKit building and running a workflow intended to categorize Reddit complaints. Input is unavailable in some states, which motivates the redesign.[35] This is a speaker-narrated application demonstration, not an independently audited scrape or accuracy result. It should not be conflated with the event-driven chat prototype that follows.

At 00:09:29-00:11:22 the prototype streams a greeting and a story, demonstrates stopping a stream, and shows follow-up messages queued during streaming. Anders explains that the queued messages enter context together when the response ends.[35] The session then inspects the code for the event bus and projections. It does not demonstrate every approval, failure or concurrent-operation path.

Anders describes the problem as maintaining several conflicting representations of the conversation. His proposed architecture derives each consumer's view from events rather than keeping separate mutable histories synchronized.[35] He also says this complexity is overkill for simple back-and-forth chat at 00:51:38-00:52:05.[35] These are speaker design judgments, not measured comparisons.

## Events and projections

The event union names user messages, approval and rejection, interrupt requests, model-stream chunks and completion, and command outcomes.[13] `EventBus` publishes through an Effect `PubSub` bounded at 1,000 items, logs event types, and exposes filtered subscriber streams.[14] These files support [[workflow-state]] and [[observability]]. They do not store a durable append-only history or replay a saved database log.

The message reducer queues user inputs while streaming, appends matching text chunks to the active assistant message, and flushes queued inputs into history on response completion.[15] The message-state service then starts another response if the last admitted message is user text.[40] The reducer also inserts tool failures, user rejections and interrupts as result messages.[15]

The reducer generates IDs from time and randomness, and uses `Date.now()` for some message timestamps.[13][15] The pure-projection argument therefore does not guarantee identical IDs and timestamps when replaying the same events.

The model-memory view maps admitted messages to role/content pairs and formats function calls and results as text. It does not map `queuedUserMessages`.[37] The UI view separately displays queued inputs, hides raw function-call messages, and derives approval, interrupt and send controls from message, command and interrupt state.[38] These are concrete [[context-engineering]] decisions, not a claim that the UI and model receive identical histories.

## Persistence is discussed, not completed

At 00:28:24-00:29:17 Anders describes an array of events stored in a database column in his approach.[35] When asked specifically about the demonstrated code at 00:44:23-00:45:06, he says it is all in memory and is uncertain about the Effect buffer details.[35] These statements concern different scopes.

The speakers discuss persisting on publish or through a subscriber, and debate saving each chunk versus waiting for a turn or other suitable boundary.[35] At 00:46:42 they ask Claude Code how to persist events and reload chat, but the remaining captions do not show a completed persistence diff or a save/reload test.[35] The captured bus still has no database writer.[14] The [[durable-agents]] connection is a design discussion, not demonstrated crash recovery.

## Approval and interruption limits

Command state records requested, approved, rejected, completed and failed commands.[31] The command-state service emits `command_started` after an approval, and the executor listens for those starts.[32][30] This is a [[human-approval]] path in the saved code, not independently demonstrated authorization. The captured WebSocket server publishes approval events from client messages without an identity or ownership check in that handler.[39]

Repeated approvals are also not guarded here. The reducer sets an existing command to approved regardless of its prior status, the service emits another start, and the executor checks the command's existence and name but not whether it already executed.[31][32][30] These static findings do not constitute an executed exploit test.

`makeInterruptible` races an operation against a scoped interrupt signal and returns tagged completed, interrupted or failed results.[17] The interrupt reducer counts requests and cleanup completions.[16] On stream interruption, the LLM service emits interrupted, completed and cleanup events, so response completion can flush queued messages. Its failed-stream branch emits only the interrupted event.[36][15] These paths should not be treated as equivalent cleanup guarantees.

The demo executor directly calls `eval(code)` without a sandbox or capability restriction in the reviewed function.[30] Wrapping it in an Effect race does not establish that synchronous code or external side effects can be safely stopped or undone. This is a material [[agent-security]] and [[tool-boundaries]] limitation. Approval is not execution containment.

## Applicability and limits

Recommendation: use separate views for pending UI actions, admitted prompt messages and execution state when building interactive [[autonomous-agents]]. Do not add this architecture to a simple chat solely because the episode advocates events. Before deployment, authenticate approval ownership, reject repeated or invalid state transitions, restrict executable operations, and test normal completion, failures and interrupts separately. Add a persisted event format, versioned projections and restart tests if durability matters.

The README describes Bun tests with mocked model interactions, but this review did not run them.[11] No benchmark, race-freedom proof, authenticated production deployment or crash-recovery result follows from the captions and inspected code.

## Sources

[11] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/README.md — Event-driven agentic loops / README.md
[12] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/meta.md — Event-driven agentic loops / meta.md
[13] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/events.ts — Event-driven agentic loops / demo/src/events.ts
[14] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/event-bus.ts — Event-driven agentic loops / demo/src/services/event-bus.ts
[15] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/reducers/messages-reducer.ts — Event-driven agentic loops / demo/src/reducers/messages-reducer.ts
[16] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/reducers/interrupt-reducer.ts — Event-driven agentic loops / demo/src/reducers/interrupt-reducer.ts
[17] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/utils/interruptible.ts — Event-driven agentic loops / demo/src/utils/interruptible.ts
[30] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/command-executor.ts — Event-driven agentic loops / demo/src/services/command-executor.ts
[31] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/reducers/command-reducer.ts — Event-driven agentic loops / demo/src/reducers/command-reducer.ts
[32] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/command-state.ts — Event-driven agentic loops / demo/src/services/command-state.ts
[35] https://www.youtube.com/watch?v=_VB9TT1Vus4 — Event-driven agentic loops / recovered English captions
[36] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/llm-service.ts — Event-driven agentic loops
[37] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/llm-memory-state.ts — Event-driven agentic loops
[38] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/ui-display-state.ts — Event-driven agentic loops
[39] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/server.ts — Event-driven agentic loops
[40] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/demo/src/services/messages-state.ts — Event-driven agentic loops
