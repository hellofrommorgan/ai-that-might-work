---
{
  "id": "aitw-004",
  "title": "S01E04 – Twelve Factor Agents",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "episode_date": "2025-04-22",
  "tags": [
    "autonomous-agents",
    "structured-output",
    "context-engineering",
    "human-approval",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-04-22-twelve-factor-agents/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/README.md",
      "note": "Source [1]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-04-22-twelve-factor-agents/final/baml_src/agent.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/final/baml_src/agent.baml",
      "note": "Source [2]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-04-22-twelve-factor-agents/final/src/agent.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/final/src/agent.ts",
      "note": "Source [3]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-04-22-twelve-factor-agents/final/src/state.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/final/src/state.ts",
      "note": "Source [4]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-04-22-twelve-factor-agents/final/src/server.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/final/src/server.ts",
      "note": "Source [5]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-04-22-twelve-factor-agents/step-by-step/walkthrough/10-agent.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/step-by-step/walkthrough/10-agent.ts",
      "note": "Source [6]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-04-22-twelve-factor-agents/step-by-step/walkthrough/10-server.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/step-by-step/walkthrough/10-server.ts",
      "note": "Source [7]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-04-22-twelve-factor-agents/step-by-step/walkthrough.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/step-by-step/walkthrough.md",
      "note": "Source [8]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/captions/2025-04-22-twelve-factor-agents.txt",
      "url": "https://youtu.be/yxJDyQ8v6P0",
      "note": "Source [9]; recovered full English captions, hash pinned in data/transcript-recovery.json; evidence quotes in audit/citations-03.json."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "Dex and Vaibhav demonstrate an application-owned calculator loop, prompt serialization, tests, and HTTP clarification; approval is deferred live and incomplete in the captured chapter.",
  "relationships": [
    {
      "target": "autonomous-agents",
      "type": "implements",
      "evidence": "Typed decisions feed an application-owned calculator loop.[2][3]"
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "The next-step function returns typed calculator and human-tool alternatives.[2]"
    },
    {
      "target": "context-engineering",
      "type": "implements",
      "evidence": "Thread events have a separate XML-like prompt serialization.[3]"
    },
    {
      "target": "workflow-state",
      "type": "implements",
      "evidence": "Thread identity and stored events enable HTTP clarification resumption.[4][5]"
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "The recording defers division approval because it is not ready; the captured chapter is also incomplete.[9][6][7]"
    },
    {
      "target": "durable-agents",
      "type": "contrasts-with",
      "evidence": "Editorial classification: a process-local Map does not establish restart-safe execution.[4]"
    }
  ]
}
---

# S01E04 – Twelve Factor Agents

## Synopsis and evidence scope

Dex and Vaibhav introduce twelve-factor agents as practices for adding model decisions to existing software. Dex favors incremental replacement of deterministic steps, and explicitly says the approach does not require abandoning frameworks. The requirement is access to prompts, state serialization, and control flow.[9] Recovered full captions supplement the captured TypeScript calculator, BAML definitions, and staged walkthrough.[1][8][9]

The speakers define a prompt as the complete serialized state, instructions, and output description, not only a system message.[9] Their [[autonomous-agents]] example treats the model as a stateless next-step decision function. The application executes the action and feeds the resulting history back to the model.[9][3]

## Findings

`DetermineNextStep` returns a union of calculator actions, a clarification request, or a completion message.[2] The application records the proposed action, executes an allowed arithmetic operation, appends its result, and requests another decision.[3] The live walkthrough first emits an addition object without executing it, then adds the application-owned loop.[9] That distinction makes [[structured-output]] a decision interface, not autonomous execution inside the model.

The thread stores events separately from their prompt representation. Its serializer turns user input, proposed actions, and tool responses into XML-like blocks.[3] The hosts compare serialization formats and inspect tokens, but supply no controlled accuracy or cost comparison.[9] They also try omitting a tool call from a simple GPT-4o calculator history and report that it still infers the next action.[9] The lesson for [[context-engineering]] is to test representations on the task, not assume every field or format is universally necessary.

The BAML file has assertions for arithmetic selection, completed calculations, and clarification behavior.[2] During the session, adding clarification changes the greeting response and breaks a test. Dex changes the expected intent because he accepts the new behavior, then reports a pass. A later description edit still produces clarification.[9] These are narrow live observations, not an audit-run regression suite or evidence that all prompt changes preserve quality.

Clarification stops the final loop. The HTTP server returns a response URL for missing information, accepts a later human message, and resumes the thread.[3][5] The hosts show that API interaction and describe the store as in-memory, suggesting Redis or SQLite as alternatives.[9] The captured `Map` establishes [[workflow-state]] within the process, not persistence across restarts.[4]

The recording explicitly defers division approval because it is not ready, suggesting a follow-up session.[9] The captured final walkthrough chapter introduces [[human-approval]] but remains incomplete. Its division handler returns without arithmetic while the outer loop continues instead of yielding.[6] The server has approval and denial branches, an unclosed clarification branch, and a declared `response` field where the branch reads `req.body.message`.[7] The separate `final/` code executes division without approval.[3]

## Implementation lessons and editorial applicability

Editorial recommendation: preserve the separation between typed decisions, deterministic handlers, and event history. Model clarification and approval as explicit waiting states before consequential operations. Add restart-safe storage, authorization, input validation, bounded iteration, and pause-and-resume tests. Those are proposed safeguards, not demonstrated template capabilities.

## Limits

Recovered captions establish what the hosts explain and report trying, but do not preserve an independently rerun test report, load measurement, or security review. Caption errors limit exact wording. The process-local store and unfinished approval code do not establish [[durable-agents]] guarantees or production authorization.[4][6][7] Historical status and medium confidence remain appropriate.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/README.md | README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/final/baml_src/agent.baml | final/baml_src/agent.baml
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/final/src/agent.ts | final/src/agent.ts
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/final/src/state.ts | final/src/state.ts
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/final/src/server.ts | final/src/server.ts
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/step-by-step/walkthrough/10-agent.ts | step-by-step/walkthrough/10-agent.ts
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/step-by-step/walkthrough/10-server.ts | step-by-step/walkthrough/10-server.ts
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-22-twelve-factor-agents/step-by-step/walkthrough.md | step-by-step/walkthrough.md
[9] https://youtu.be/yxJDyQ8v6P0 | Recovered full English captions: aitw-004
