---
{
  "id": "verification-gates",
  "title": "Verification gates",
  "type": "concept",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "evals",
    "tooling",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-05-13-designing-evals/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/README.md"
    },
    {
      "path": "raw/upstream/2025-05-13-designing-evals/hello.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/hello.py"
    },
    {
      "path": "raw/upstream/2025-05-13-designing-evals/baml_src/lessonplan.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/baml_src/lessonplan.baml"
    },
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/00c-collect-and-check.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/00c-collect-and-check.ts"
    },
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/02-wrong-assumptions.test.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/02-wrong-assumptions.test.ts"
    },
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/02b-the-fix.test.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/02b-the-fix.test.ts"
    },
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/02-hmac-verification.test.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/02-hmac-verification.test.ts"
    },
    {
      "path": "raw/upstream/2026-04-14-agentic-coding-for-frontend-apps/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-14-agentic-coding-for-frontend-apps/README.md"
    },
    {
      "path": "raw/upstream/2026-04-14-agentic-coding-for-frontend-apps/03-wired-vs-pure/stories/DataTableInteractive.stories.tsx",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-14-agentic-coding-for-frontend-apps/03-wired-vs-pure/stories/DataTableInteractive.stories.tsx"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Historical progression from rubric-based content checks to dependency learning tests and controlled frontend inspection, with explicit limits on what each gate proves.",
  "relationships": [
    {
      "target": "aitw-005",
      "type": "discusses",
      "evidence": "Categorical evaluation and explicit acceptance assertions appear in [1][2][3]."
    },
    {
      "target": "aitw-044",
      "type": "discusses",
      "evidence": "Learning tests inspect actual SDK tool availability and HMAC behavior in [5][6][7]."
    },
    {
      "target": "aitw-053",
      "type": "discusses",
      "evidence": "Component inspection and isolated interaction states appear in [8][9]."
    },
    {
      "target": "evals",
      "type": "supports",
      "evidence": "Editorial classification of rubric-based acceptance checks in [1][2][3]."
    },
    {
      "target": "tool-boundaries",
      "type": "supports",
      "evidence": "Editorial classification of tests for tool restriction behavior in [5][6]."
    },
    {
      "target": "workflow-state",
      "type": "depends-on",
      "evidence": "Editorial recommendation to route failed checks into an explicit repair or review state, inferred from [2][6]."
    }
  ]
}
---

# Verification gates

A verification gate is a check that decides whether an output or an implementation assumption is acceptable before work continues.[1][2]
This page uses the term as an editorial classification of the archive's evaluation scripts, learning tests, and component review loops, not a named framework adopted by every episode.[1][6][8]

## Historical progression

On 2025-05-13, [[aitw-005]] described intermediate pipeline probes, categorical rubrics, and a golden dataset built from production data.[1]
Its lesson-plan example separates generation from evaluation, then writes both structured outputs to a timestamped run directory before checking assertions.[2]
The evaluation schema makes pacing a slow, medium, or fast category, lists biases, and records an integer material cost.[3]
The Python checks reject fast pacing and any bias, but also literally require `estimatedCosts < 0`.[2]
That last condition is a limit of the captured example, not a cost policy to copy.[2]

On 2026-02-10, [[aitw-044]] moved the focus to tests of library assumptions before a larger workflow depends on them.[5][6]
A preliminary script collects SDK events and checks initialization, assistant output, and terminal success.[4]
The read-only example first supplies `allowedTools`, then asserts that Write, Bash, and Edit are absent from the initialization tool list.[5]
The follow-up file says that assumption failed and tests `disallowedTools` instead, checking both the removal of write tools and the continued availability of read tools.[6]
These artifacts make [[tool-boundaries]] an observable contract rather than an inference from an option's name.[5][6]
A separate HMAC example asserts that unequal-length inputs make `timingSafeEqual` throw, then tests a length guard that returns false for truncated signatures.[7]

On 2026-04-14, [[aitw-053]] treated frontend verification as inspection of rendered component states.[8]
Its README separates pure components that take props from wired components that fetch data and manage hooks.[8]
The interactive table stories exercise sorting, filtering, and a loading transition with mock data, explicitly stating that the simulated fetch makes no network call.[9]

## Tensions and decision boundary

The May approach measures generated content through model-produced evaluation, while the February examples assert concrete API behavior.[2][3][7]
These are different kinds of evidence, not evidence that the presenters directly disputed one another.[1][6]
The frontend README says backend plans can be judged by reading while frontend work must be seen, yet the learning-test sequence exposes a plausible API assumption that needed an executable check.[8][5][6]
Component stories also trade realistic integration for direct control over presentation state.[8][9]

## Editorial synthesis

The following recommendations are editorial inference, not attributed episode instructions.[1][6][8]
Use [[evals]] when the acceptance criterion needs a rubric, and use executable assertions when a dependency's behavior can decide the question.[3][7]
For frontend work, inspect controlled component states, then add separate checks for the network and authorization behavior that the stories deliberately omit.[8][9]
Connect a failed gate to [[workflow-state]] so the next action is repair or review rather than an unqualified success declaration.[2][6]

## Evidence limits

The captured scripts establish intended checks and the authors' documented findings, not independently reproduced results from this compilation.[2][6][7]
They provide no measured false-positive rate, production release threshold, or proof that these tool restrictions remain complete in later SDK versions.[3][6]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/README.md — aitw-005 README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/hello.py — aitw-005 hello.py
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/baml_src/lessonplan.baml — aitw-005 baml_src/lessonplan.baml
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/00c-collect-and-check.ts — aitw-044 00c-collect-and-check.ts
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/02-wrong-assumptions.test.ts — aitw-044 02-wrong-assumptions.test.ts
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/02b-the-fix.test.ts — aitw-044 02b-the-fix.test.ts
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/02-hmac-verification.test.ts — aitw-044 02-hmac-verification.test.ts
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-14-agentic-coding-for-frontend-apps/README.md — aitw-053 README.md
[9] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-14-agentic-coding-for-frontend-apps/03-wired-vs-pure/stories/DataTableInteractive.stories.tsx — aitw-053 03-wired-vs-pure/stories/DataTableInteractive.stories.tsx
