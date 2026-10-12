---
{
  "id": "aitw-042",
  "title": "No Vibes Allowed",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "software-factories",
    "autonomous-agents",
    "context-engineering",
    "human-approval",
    "tooling",
    "performance"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-01-27-no-vibes-allowed/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-27-no-vibes-allowed/README.md"
    },
    {
      "path": "raw/upstream/2026-01-27-no-vibes-allowed/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-27-no-vibes-allowed/meta.md"
    },
    {
      "path": "raw/upstream/2026-01-27-no-vibes-allowed/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-27-no-vibes-allowed/transcript.txt"
    }
  ],
  "confidence": "high",
  "status": "historical",
  "summary": "A complete transcript follows staged research and human design review for a BAML WebAssembly task, including failed assumptions and unfinished on-stream implementation.",
  "relationships": [
    {
      "target": "software-factories",
      "type": "discusses",
      "evidence": "Editorial classification of staged coding plus reported CI dependency and performance gates [20]."
    },
    {
      "target": "autonomous-agents",
      "type": "discusses",
      "evidence": "[20]"
    },
    {
      "target": "context-engineering",
      "type": "implements",
      "evidence": "Fresh research context and explicit artifact handoff are described [20]."
    },
    {
      "target": "workflow-state",
      "type": "implements",
      "evidence": "Research questions, research, design, outline, plan, and implementation stages are described [20]."
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "[20]"
    },
    {
      "target": "human-approval",
      "type": "supports",
      "evidence": "Speaker-reported performance-regression approval and active design review [20]."
    }
  ]
}
---

# No Vibes Allowed

## Evidence and scope

The metadata dates `aitw-042` to January 27, 2026.[19] The README announces live agent-assisted work on BAML; the complete captured transcript records a WebAssembly design task and the workflow used to investigate it.[18][20] This page treats statements about prior shipping results as speaker reports, not an independently reproduced performance or code-quality study.

## A staged coding workflow

Dex describes replacing prompting-based control flow with smaller workflow steps.[20] The sequence expands research, plan, implement into research questions, objective research, design discussion, a structured outline, and a detailed plan before implementation.[20] The first stage briefly explores the codebase and turns the requested change into questions. The next researcher receives those questions in a fresh context without the requested implementation goal, because Dex wants it to describe the existing system rather than prematurely choose a solution.[20] This is a concrete [[context-engineering]] technique, not a claim that every task needs the same stages.

The task concerns connecting BAML's playground WebAssembly code to its execution engine and routing system operations through JavaScript callbacks.[20] Vaibhav corrects research questions, identifies the wrong initialization entry point, and explains why native resources and function handles cannot all be reduced to ordinary JSON.[20] The session illustrates human design judgment while an agent produces documents, rather than passive acceptance of generated plans.

Dex separates deciding the destination from ordering the work. He recommends phases that offer a meaningful test or other check before the next phase, rather than broad layers that become testable only after the entire implementation.[20] Later he bounds a phase by both context capacity and the presence of something worth verifying.[20] This supplies an [[autonomous-agents]] connection through explicit [[workflow-state]] and [[verification-gates]], not through a reported success rate.

## Mechanical checks and human decisions

Vaibhav describes Cargo Stow dependency rules running in CI and an architecture diagram that helps identify invalid crate relationships.[20] He also describes an existing CodSpeed check that fails on a performance regression until someone manually accepts it.[20] These are speaker-reported controls relevant to [[software-factories]] and [[human-approval]]. His idea for magnitude-based review of large changes is a proposed extension, not a completed tool demonstrated here.[20]

The transcript preserves disagreement about review effort. Dex favors concise design and outline documents as the first review target, while Vaibhav says detailed plans have revealed bugs he did not catch earlier.[20] Their common practice is to inspect decisions and revise the design, not to eliminate human judgment.

## Failures and outcome boundary

The preview application has concrete rough edges: edited research questions do not automatically enter the next prompt, GitHub document links fail, and two agents compete to edit one design file.[20] They also reject a proposed async bridge after further investigation.[20] Near the end, Vaibhav catches a compile operation placed in the wrong component, and the task does not finish on stream.[20] Future promises to merge it are not evidence of a completed implementation.

## Applicability

Recommendation: use staged research and decision records for cross-module work where architectural assumptions are costly. Keep rejected options, give each stage explicit inputs, and separate parallel writers. Use executable verification alongside human design review. For small edits, the speakers explicitly allow lighter planning.[20] Do not cite this episode as proof that autonomous implementation shipped the WebAssembly feature.

## Sources

[18] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-27-no-vibes-allowed/README.md — No Vibes Allowed / README.md
[19] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-27-no-vibes-allowed/meta.md — No Vibes Allowed / meta.md
[20] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-27-no-vibes-allowed/transcript.txt — No Vibes Allowed / transcript.txt
