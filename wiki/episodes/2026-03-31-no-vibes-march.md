---
{
  "id": "aitw-051",
  "title": "No Vibes Allowed March Edition",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "evals",
    "context-engineering",
    "human-approval",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-03-31-no-vibes-march/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-31-no-vibes-march/README.md"
    },
    {
      "path": "raw/upstream/2026-03-31-no-vibes-march/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-31-no-vibes-march/meta.md"
    },
    {
      "path": "raw/upstream/2026-03-31-no-vibes-march/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-31-no-vibes-march/transcript.txt"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "A BAML test-framework design separates metric checks, scenario thresholds, case collection, and execution; the session ends with review and bug fixing rather than independently reproducible completion.",
  "relationships": [
    {
      "target": "evals",
      "type": "discusses",
      "evidence": "[41] Scenario-specific aggregation, check metrics, repetitions, and production sampling."
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "[41] Contrasting durable documents and long-context checkpoint practices."
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "[41] Final snapshot inspection finds bugs after generated implementation."
    },
    {
      "target": "aitw-005",
      "type": "discusses",
      "evidence": "Editorial archive connection to incremental rubric and answer-key design."
    },
    {
      "target": "aitw-027",
      "type": "discusses",
      "evidence": "Editorial archive connection to earlier human-reviewed BAML feature work."
    }
  ]
}
---

# No Vibes Allowed March Edition

## Episode evidence

The March 31, 2026 live-coding episode has a committed transcript and notes, but no captured compiler implementation in its episode directory.[40][41]
Vaibhav presents a proposed BAML testing framework and walks through the design and agent-assisted implementation process with Dex.[41]
The discussion gives more substantive evidence than the generic episode description by specifying collection, metrics, scenarios, and runner behavior.[41]

## Findings and speaker claims

A Face ID example distinguishes a missed recognition from a false unlock, then groups observations by scenarios such as glasses on or off.[41]
The speakers argue that stochastic systems need aggregate criteria, rather than treating every variable invocation as an identical boolean acceptance test.[41]
The README uses an 80-percent scenario threshold as an example, not a universal reliability target.[38]

Production data should supply cases that represent actual use, according to the speakers.[41]
They describe loading data dynamically and sampling historical traffic rather than relying exclusively on hand-written inputs.[41]
They also discuss repetitions and input jitter so a scenario can assess behavior across several attempts.[41]
These are design requirements, not evidence that this capture contains a deployed production-data integration.

## Mechanisms in the discussed design

`assert` stops a failing execution, while `check` records a named metric without itself determining whether the scenario passes.[41]
A higher-level scenario can aggregate those metrics and apply its own threshold.[41]
Collection and execution are separate phases so the runner can enumerate cases before scheduling them.[41]
The design includes a shared semaphore for concurrency constraints and recursively organized test registries rather than an unexplained global registry.[41]
Vaibhav argues that full pre-collection enables his desired scheduling model; this is his design claim, not a theorem that all parallel execution requires complete discovery.

The workflow also makes uncertainty explicit before coding. Vaibhav revises registry and lambda decisions with the model, while warning that confident suggestions can be accepted as requirements.[41]
Dex favors durable documents for resumption; Vaibhav describes keeping more detail in a long context window and writing checkpoints.[41]
This disagreement is useful evidence for [[context-engineering]], not a single prescribed context-management method.

## Limits and verification boundary

The recording ends with snapshot-test inspection and continued bug fixing.[41]
Vaibhav describes reading serialized outputs and internal representations, then asking the agent to address defects.[41]
There is no captured compiler patch, runnable runner, or test report here to independently verify feature completion. Statements that the tight design makes implementation easy should not erase that ongoing review. The episode's notes and email summarize the same session, so they are not independent corroboration of execution success.

## Editorial applicability

Recommendation: separate per-call diagnostics, scenario aggregation, and release thresholds in [[evals]]. Record sample provenance and concurrency limits so production-derived cases remain reproducible. [[verification-gates]] should inspect snapshot meaning, not merely whether an agent reports passing tests. [[aitw-005]] is an editorial connection to the earlier structured-rubric discussion, and [[aitw-027]] to prior human-reviewed compiler work. The transferable contribution is a concrete testing design and a review process that still assigns architectural responsibility to the human.

## Sources

[38] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-31-no-vibes-march/README.md — aitw-051 README.md
[40] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-31-no-vibes-march/meta.md — aitw-051 meta.md
[41] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-31-no-vibes-march/transcript.txt — aitw-051 transcript.txt
