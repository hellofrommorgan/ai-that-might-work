---
{
  "id": "aitw-workshop-sf",
  "title": "Workshop SF – Twelve Factor Agents",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "autonomous-agents",
    "tooling",
    "structured-output",
    "context-engineering",
    "evals",
    "human-approval"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-05-17-workshop-sf-twelve-factor-agents/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/README.md"
    },
    {
      "path": "raw/upstream/2025-05-17-workshop-sf-twelve-factor-agents/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/meta.md"
    },
    {
      "path": "raw/upstream/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/02-calculator-tools/walkthrough/02-tool_calculator.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/02-calculator-tools/walkthrough/02-tool_calculator.baml"
    },
    {
      "path": "raw/upstream/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/03-tool-loop/walkthrough/03b-agent.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/03-tool-loop/walkthrough/03b-agent.ts"
    },
    {
      "path": "raw/upstream/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/04-baml-tests/walkthrough/04c-agent.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/04-baml-tests/walkthrough/04c-agent.baml"
    },
    {
      "path": "raw/upstream/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/07-context-window/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/07-context-window/README.md"
    },
    {
      "path": "raw/upstream/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/09-state-management/walkthrough/09-state.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/09-state-management/walkthrough/09-state.ts"
    },
    {
      "path": "raw/upstream/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/10-human-approval/walkthrough/10-agent.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/10-human-approval/walkthrough/10-agent.ts"
    },
    {
      "path": "raw/upstream/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/10-human-approval/walkthrough/10-server.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/10-human-approval/walkthrough/10-server.ts"
    },
    {
      "path": "raw/upstream/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/11-humanlayer-approval/walkthrough/11c-cli.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/11-humanlayer-approval/walkthrough/11c-cli.ts"
    }
  ],
  "confidence": "medium",
  "status": "evidence-gap",
  "summary": "A notes-and-code workshop study of typed calculator actions, context serialization, thread state, and human approval. No recording supports claims about actual instruction or participant outcomes.",
  "relationships": [
    {
      "target": "autonomous-agents",
      "type": "implements",
      "evidence": "The authored TypeScript loop dispatches typed actions and appends tool results until a stop event.[3][4]"
    },
    {
      "target": "tool-boundaries",
      "type": "implements",
      "evidence": "The calculator action union exposes a finite tool set, while application code performs the actual arithmetic.[3][4]"
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "BAML represents calculator actions as intent-tagged classes with numeric arguments.[3]"
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "Chapter seven changes thread serialization and updates the associated test inputs.[6]"
    },
    {
      "target": "evals",
      "type": "implements",
      "evidence": "Authored BAML tests check next-step intent and final answer content. Their execution was not verified.[5]"
    },
    {
      "target": "workflow-state",
      "type": "implements",
      "evidence": "The example stores event threads under UUID keys in a process-local Map.[7]"
    },
    {
      "target": "human-approval",
      "type": "implements",
      "evidence": "The loop pauses before division and the server executes it only through an approved response.[8][9]"
    }
  ]
}
---

# Workshop SF: Twelve Factor Agents

## Synopsis

The May 17, 2025 San Francisco workshop is a distinct workshop record, not a numbered podcast episode.[2]
Its agenda advertises a code-along led by Vaibhav and Dex, continued instruction, and an afternoon hackathon.[1]
The captured materials support a study of authored exercises, not claims about what participants heard or completed. No individual recording was found in the recovery inventory.

## Supported findings

The calculator exercise makes the model choose among typed `AddTool`, `SubtractTool`, `MultiplyTool`, and `DivideTool` objects.[3]
The TypeScript loop records each proposal, dispatches arithmetic through ordinary code, appends a tool result, and repeats until `done_for_now`.[4]
This connects [[autonomous-agents]] to a small, inspectable loop and [[tool-boundaries]] to an explicit action set rather than model-written execution logic.[3][4]

The test exercise supplies complete thread histories and asserts both the selected intent and final answer content.[5]
These fixtures support [[evals]] of next-step selection, but their presence does not establish that tests passed.[5] Chapter seven changes the model-facing history from JSON to XML-like event text and updates test inputs to match.[6]
The [[context-engineering]] lesson is that serialization and evaluation inputs must change together, not that one format has proven superior token efficiency.

The state example assigns a UUID to a thread and stores it in a process-local `Map`.[7]
In the approval variant, the agent returns before executing division, while addition, subtraction, and multiplication still execute inside the loop.[8]
The Express response endpoint checks the pending event, executes an approved operation, or adds denial feedback before resuming the loop.[9]
That makes [[human-approval]] an application control-flow decision rather than an instruction the model can ignore.[8][9]

The HumanLayer CLI variant selects email interaction when an API key is present, waits for clarification or approval, and performs division only after an approved response.[10]
It provides a separate example of human interaction transport, not evidence that email delivery or workshop execution succeeded.

## Implementation lessons

These are editorial recommendations based on the captured exercises.

Keep [[structured-output]] schemas separate from authorization. Use typed actions to simplify dispatch, then validate incoming requests and check the current thread state before executing an operation. The server assigns `req.body` to a TypeScript payload type without runtime validation.[9]
Add authorization, request validation, and operation identifiers before exposing the example beyond a local demonstration.

Treat the event thread as [[workflow-state]], then choose storage according to recovery requirements. A `Map` can preserve a thread across requests in one process, but it does not survive a restart.[7]
Add durable storage and duplicate-approval protection before describing this pattern as durable execution.

Use the supplied histories as a starting test set. Add denied approvals, malformed bodies, repeated responses, division by zero, and tool failures. Those are editorial additions, not verified workshop outcomes.

## Limits

The recording gap prevents attribution of any actual speech or participant results. The agenda's production-ready scope is an advertised aim, not a verified outcome.[1][2]
The captured loop has no iteration ceiling, and the selected examples do not provide restart loading or a measured reliability comparison.[4][7]
This compilation did not execute the code or send email.

## Editorial applicability

Use this page as a code-reading sequence for typed tools, editable context, and paused approval workflows. Do not use it as evidence that a production system was deployed at the workshop or that approval transport guarantees security.

## Sources
[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/README.md — README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/meta.md — meta.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/02-calculator-tools/walkthrough/02-tool_calculator.baml — agents-workshop/02-calculator-tools/walkthrough/02-tool_calculator.baml
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/03-tool-loop/walkthrough/03b-agent.ts — agents-workshop/03-tool-loop/walkthrough/03b-agent.ts
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/04-baml-tests/walkthrough/04c-agent.baml — agents-workshop/04-baml-tests/walkthrough/04c-agent.baml
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/07-context-window/README.md — agents-workshop/07-context-window/README.md
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/09-state-management/walkthrough/09-state.ts — agents-workshop/09-state-management/walkthrough/09-state.ts
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/10-human-approval/walkthrough/10-agent.ts — agents-workshop/10-human-approval/walkthrough/10-agent.ts
[9] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/10-human-approval/walkthrough/10-server.ts — agents-workshop/10-human-approval/walkthrough/10-server.ts
[10] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-17-workshop-sf-twelve-factor-agents/agents-workshop/11-humanlayer-approval/walkthrough/11c-cli.ts — agents-workshop/11-humanlayer-approval/walkthrough/11c-cli.ts
