---
{
  "id": "aitw-040",
  "title": "Applying 12-Factor Principles to Coding Agent SDKs",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "autonomous-agents",
    "context-engineering",
    "structured-output",
    "human-approval",
    "observability",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/transcript.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/transcript.md"
    },
    {
      "path": "raw/upstream/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/README.md"
    },
    {
      "path": "raw/upstream/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/src/structured-planning-with-json.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/src/structured-planning-with-json.ts"
    },
    {
      "path": "raw/upstream/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/src/utils.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/src/utils.ts"
    },
    {
      "path": "raw/upstream/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/src/ralph.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/src/ralph.ts"
    },
    {
      "path": "raw/upstream/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/baml_src/planning.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/baml_src/planning.baml"
    }
  ],
  "confidence": "high",
  "status": "historical",
  "summary": "A historical discussion and prototype walkthrough of small coding-agent loops inside explicit planning workflows, with structured phase outputs and human review. The captured examples do not establish production reliability or complete restart safety.",
  "relationships": [
    {
      "target": "autonomous-agents",
      "type": "supports",
      "evidence": "The speakers recommend deterministic control flow around bounded agent loops when the workflow order is known.[1]"
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "The speakers explain phase-specific prompts and deliberate context handoffs instead of one expanding planning conversation.[1]"
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "The JSON planning example supplies Zod-derived JSON schemas for design, outline, and plan outputs.[3]"
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "Outline review is a proposed workflow checkpoint, but the captured EXIT paths do not enforce it as an unconditional gate.[1][3]"
    },
    {
      "target": "workflow-state",
      "type": "implements",
      "evidence": "The example writes workflow snapshots and SDK events to separate JSON and JSONL files.[3]"
    }
  ]
}
---

# Applying 12-Factor Principles to Coding Agent SDKs

## Synopsis

Dex and Vaibhav examine how to turn a long planning prompt into small agent loops within a known workflow.[1]
The advertised scope includes user rules across context windows and session continuation or forking, but the walkthrough centers on design discussion, outline review, and structured handoffs.[2][1]
Mike Hostetler also presents a newly built research, planning, and Ralph workflow intended to help his team learn agent-assisted development.[1]

## Supported findings

The speakers distinguish uncertainty inside an agent step from the order of the surrounding process.[1] Dex describes a build assistant whose increasingly detailed prompt eventually specified a fixed sequence of commands, a case he argues belonged in ordinary code.[1] This supports the [[autonomous-agents]] connection without claiming that every agent task has a predetermined sequence.

They report that a large create-plan prompt sometimes skips design discussion and outline alignment, and that feedback becomes harder to apply after a long plan dominates the conversation.[1] Their proposed [[context-engineering]] approach separates phases and passes selected results forward.[1] The JSON example starts separate SDK queries for design, outline, and plan generation, passing a design summary and then an outline rather than the entire preceding transcript.[3]

The example defines Zod schemas for a design summary with open questions, an outline with an approval flag, and a final plan with tasks and success criteria.[3]
The [[structured-output]] objects let ordinary code inspect phase completion, while an asynchronous input queue supplies additional user turns.[3][4]
A separate BAML function illustrates another option, extracting a summary and open questions from unstructured design text.[6]

The logging variant records [[workflow-state]] as a JSON snapshot and SDK events as JSONL.[3] In the transcript, Dex encounters an unexpected question tool and then describes a run advancing after the open-question array becomes empty.[1] These are prototype observations, not a measured reliability comparison.

## Implementation lessons

The following are editorial recommendations, not demonstrated production guarantees.

Make [[human-approval]] an explicit condition checked by the orchestrator before writing the final plan. The captured design and outline functions close their queues on empty input or `EXIT` and return their latest output.[3] The caller then invokes the next phase without rechecking open questions or approval.[3] That exit behavior weakens the intended gate.

Validate SDK results at the boundary instead of treating schema-shaped output as proof that the workflow is ready. The captured example reads `structured_output` through an `any` cast.[3] Keep human decisions separate from model-generated approval fields.

Treat state logging as the start of recovery work, not proof of durable execution. The reviewed file writes snapshots but contains no restart loader.[3] Add explicit replay and cancellation rules before adopting the workflow for unattended work. Restrict the Ralph example's permissions and add independent completion checks, since it uses `bypassPermissions` and defaults to an infinite outer loop.[5]

## Limits

Hostetler says his formalized tool is only 24 hours old, so the episode does not establish sustained team outcomes.[1]
Background research and expensive judges are suggestions discussed on the show, not verified improvements.[1]
The advertised continuation and forking topics do not supply a comparative restart experiment.[2][1]
The illustrative accuracy discussion is not a benchmark, and the examples were not executed for this compilation.

## Editorial applicability

Use this episode to design repeatable planning flows where people review a compact outline before agents expand it into a detailed plan. It is less useful as evidence for fully autonomous deployment, secure permissions, or crash recovery. Preserve an explicit route back to design when later work reveals an unresolved decision.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/transcript.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/src/structured-planning-with-json.ts
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/src/utils.ts
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/src/ralph.ts
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/baml_src/planning.baml
