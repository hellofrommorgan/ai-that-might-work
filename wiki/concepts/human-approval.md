---
{
  "id": "human-approval",
  "title": "Human approval",
  "tags": [
    "human-approval",
    "durable-agents",
    "tooling",
    "product-engineering"
  ],
  "summary": "Historical approval, clarification, and cooperative steering patterns, with persistence and interruption limits.",
  "relationships": [
    {
      "target": "aitw-008",
      "type": "discusses",
      "evidence": "[3][4][5] Separate inner action loop and outer human-response loop."
    },
    {
      "target": "aitw-019",
      "type": "contrasts-with",
      "evidence": "Editorial classification. Phase-boundary steering differs from a mandatory pre-action approval gate [6][7]."
    },
    {
      "target": "durable-agents",
      "type": "supports",
      "evidence": "Editorial classification. Persisted thread events support later approval callbacks, though the example remains incomplete [4][5]."
    },
    {
      "target": "workflow-state",
      "type": "depends-on",
      "evidence": "Editorial classification. Pending actions and responses are represented in the thread and runtime [3][4][6]."
    },
    {
      "target": "verification-gates",
      "type": "contrasts-with",
      "evidence": "Editorial classification. A refund success string is not proof of an actual payment-system effect [3]."
    }
  ],
  "type": "concept",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "sources": [
    {
      "path": "raw/upstream/2025-06-03-humans-as-tools-async/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/README.md"
    },
    {
      "path": "raw/upstream/2025-06-03-humans-as-tools-async/baml_src/agent.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/baml_src/agent.baml"
    },
    {
      "path": "raw/upstream/2025-06-03-humans-as-tools-async/src/agent.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/agent.ts"
    },
    {
      "path": "raw/upstream/2025-06-03-humans-as-tools-async/src/state.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/state.ts"
    },
    {
      "path": "raw/upstream/2025-06-03-humans-as-tools-async/src/server.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/server.ts"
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
      "path": "raw/upstream/2025-08-19-interruptible-agents/baml_src/research.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/baml_src/research.baml"
    }
  ],
  "confidence": "medium",
  "status": "historical"
}
---

# Human approval

## Approval and clarification are different events

On 2025-06-03, [[aitw-008]] distinguished code-enforced approval from an agent's choice to contact a human, and noted that the approver need not be the chatbot user.[1]
Its `HumanTools` union contains clarification and completion messages, while `ProcessRefund` describes an action with an order identifier, amount, and reason.[2]
The inner `agentLoop` appends each proposed action, executes addition, subtraction, and multiplication, but returns before division or a refund.[3]
That return places the decision boundary in code rather than trusting the model to request permission.[1][3]

The outer HTTP loop reloads a thread using the callback's `thread_id`, executes the last proposed action after an approved `function_call.completed`, and appends denial feedback otherwise.[5]
The filesystem store writes both JSON state and a serialized transcript under `.threads`, then reconstructs a `Thread` from saved events.[4]
These artifacts connect approval to [[workflow-state]] and [[durable-agents]] through a stored proposal and a later response.[3][4][5]
A BAML denial case expects clarification after a refund rejection that requests more information.[2]

## Steering during work

By 2025-08-19, [[aitw-019]] added a different form of human control to a research workflow.[6][7]
A dedicated agent thread processes planning, concurrent searches, and report writing, with `_boundary_check` before each phase.[6][7]
The runtime queues information and replanning messages, while cancellation sets an event checked at the next boundary.[6]
Information appends to the working query, but a replan message replaces that query's semantics.[6]
The manager runs search tasks concurrently and consumes completed results, then supplies summaries to a report writer.[7][8]

This is cooperative steering, not a mandatory approval gate before every search.[6][7]
In the shown control flow, a replan after planning changes the report query without rebuilding the existing search plan, and cancellation does not preempt an in-flight phase.[6]
The historical contrast is between waiting for authorization of a proposed action and accepting revised intent during ongoing work.[1][3][6]

## Evidence limits

The June demo's `awaitingHumanApproval` predicate recognizes only division even though `agentLoop` also stops for refunds.[3]
The HTTP refund branch contains an unfinished `if` around `askManager`, and the refund executor only appends a success string rather than calling a payment service.[3][5]
These limits prevent treating the archived files as a verified production approval system.[3][5]
The August registry is explicitly in memory, so it does not demonstrate restart recovery.[6]

## Editorial synthesis

The following recommendations are editorial inference from the two control patterns.[1][3][6]
Require approval for actions whose consequences need independent authorization, and keep clarification available when the model lacks information.[1][2][3]
Persist the exact pending proposal and associate the response with that proposal before execution, extending the June thread-based pattern rather than treating any callback as sufficient permission.[4][5]
Define when messages take effect and whether replanning invalidates earlier results, because phase-boundary steering can preserve work generated for an older query.[6][7]
Keep [[verification-gates]] separate from approval, since neither a person's acceptance nor a stored success message proves the action actually succeeded.[3][5]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/README.md — aitw-008 2025-06-03 README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/baml_src/agent.baml — aitw-008 2025-06-03 baml_src/agent.baml
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/agent.ts — aitw-008 2025-06-03 src/agent.ts
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/state.ts — aitw-008 2025-06-03 src/state.ts
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/server.ts — aitw-008 2025-06-03 src/server.ts
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/runtime.py — aitw-019 2025-08-19 runtime.py
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/manager.py — aitw-019 2025-08-19 manager.py
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/baml_src/research.baml — aitw-019 2025-08-19 baml_src/research.baml
