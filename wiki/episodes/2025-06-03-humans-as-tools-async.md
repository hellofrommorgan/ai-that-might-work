---
{
  "id": "aitw-008",
  "title": "S02E04 – Humans as Tools: Async Agents and Durable Execution",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "tags": [
    "durable-agents",
    "human-approval",
    "structured-output",
    "tooling"
  ],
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
      "path": "raw/upstream/2025-06-03-humans-as-tools-async/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/meta.md"
    },
    {
      "path": "raw/upstream/2025-06-03-humans-as-tools-async/src/agent.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/agent.ts"
    },
    {
      "path": "raw/upstream/2025-06-03-humans-as-tools-async/src/cli.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/cli.ts"
    },
    {
      "path": "raw/upstream/2025-06-03-humans-as-tools-async/src/server.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/server.ts"
    },
    {
      "path": "raw/upstream/2025-06-03-humans-as-tools-async/src/state.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/state.ts"
    },
    {
      "path": "raw/captions/2025-06-03-humans-as-tools-async.txt",
      "url": "https://youtu.be/NMhH5_ju3-I",
      "note": "Recovered English automatic captions; complete text read in bounded chunks."
    }
  ],
  "confidence": "high",
  "status": "historical",
  "summary": "A typed agent loop exits before human contact or risky tool execution; persisted thread state lets later human events resume work.",
  "relationships": [
    {
      "target": "durable-agents",
      "type": "implements",
      "evidence": "The filesystem thread store and callback state IDs implement the demonstrated pause/resume pattern.[10][11][12]"
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "Division and refund intents leave the inner loop for code-enforced approval.[7][8]"
    },
    {
      "target": "workflow-state",
      "type": "supports",
      "evidence": "Thread events carry both execution progress and model context.[7][11]"
    },
    {
      "target": "aitw-004",
      "type": "depends-on",
      "evidence": "The README explicitly identifies the April 22 twelve-factor agents session as the basis.[1]"
    }
  ]
}
---

# S02E04 – Humans as Tools: Async Agents and Durable Execution

## Episode evidence

The June 3, 2025 session extends [[aitw-004]] with human interaction that may take hours or days. The complete recovered English captions cover an email calculator demo, a CLI implementation, a manager-approved refund example, and audience questions. The README distinguishes agent-chosen requests for information from approval that application code always requires.[1][12]

In the email demo, addition runs immediately, while division exits for approval. The hosts then reject a proposed division, supply feedback, and approve the revised request. They also discuss contacting a different approver from the person who requested the work. These are recorded demonstrations and explanations, not measurements of production reliability.[12]

## Findings and mechanisms

`DetermineNextStep` returns a union of clarification, completion, calculator, and refund objects. `agentLoop` appends the proposed action to the thread, executes add/subtract/multiply, and returns on division or refund before invoking the implementation. The model proposes an intent; the switch statement decides whether execution may continue.[2][7]

The CLI makes that boundary concrete. Pressing Enter approves division; nonempty input becomes denial feedback. Refund requests call `askManager`, which selects email or Slack and waits for an approval response. The refund implementation only appends "refund processed successfully". It does not transfer money.[7][8]

`FileSystemThreadStore` writes JSON as application state and a text serialization for inspection. An HTTP callback carries `spec.state.thread_id`; the outer handler loads that thread, records the human response or executes the approved action, and reenters the inner loop. The captions explain this as saving state and returning later through a second entry point rather than keeping a worker spinning while a human is away.[10][11][12]

The hosts turn a rejected refund trace into a BAML test expecting another clarification request. That supports testing the model's next-step choice independently of the channel adapter, although it is not a reported comprehensive test suite. In a separate prompt experiment, requiring ten customer-provided reasons did not produce ten reasons. They suggest validating the count in code and requesting more information, then remove that experimental requirement. They also correct duplicate blocks and type errors while adding the refund tool before the successful manager-approval demo.[2][12]

## Limits and speaker claims

The hosts argue that deterministic approval cannot be bypassed by prompt injection along the guarded execution path. That claim should not be read as a complete security assessment. The captured HTTP code casts the request body, and the store performs plain file writes; the material does not establish authenticated callbacks, replay protection, transactional updates, or exactly-once effects.[10][11][12]

The committed `server.ts` also contains an unfinished refund branch around `if (approval.approved)`. The CLI's `askManager` explicitly fetches synchronously and polls for approval, whereas the HTTP example resumes from callback events. These are different waiting mechanisms, not proof that every adapter releases its worker while waiting. No captured source code was executed in this re-review. The recording supports the demonstrated behavior, but it does not establish that this precise snapshot is a runnable production server or survives a crash at every step.[8][10][12]

The hosts also warn that classifying a natural-language reply as approval can be wrong and suggest an explicit button for high-stakes actions. Their illustrative percentage for button correctness is not a measured result. The guarded intent path and the interpretation of a human's response are separate boundaries.[12]

## Editorial applicability

For [[durable-agents]], retain the pending operation and its arguments before requesting approval. For [[human-approval]] and [[workflow-state]], distinguish clarification from authorization and bind approval to the operation a human actually reviewed. These are editorial recommendations derived from the demonstrated control flow, not additional speaker guarantees. Add authenticated, idempotent callbacks and crash/replay tests before adapting the toy refund handler to real side effects.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/baml_src/agent.baml
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/agent.ts
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/cli.ts
[10] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/server.ts
[11] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/state.ts
[12] https://youtu.be/NMhH5_ju3-I
