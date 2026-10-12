---
{
  "id": "aitw-067",
  "title": "Your Model is Already Obsolete",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "evals",
    "performance",
    "structured-output",
    "human-approval",
    "observability",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/transcript.txt"
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/README.md"
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/baml_src/expense.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/baml_src/expense.baml"
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/harness/budget.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/budget.py"
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/harness/corpus.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/corpus.py"
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/harness/differ.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/differ.py"
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/harness/gate.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/gate.py"
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/harness/models.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/models.py"
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/harness/optimize.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/optimize.py"
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/harness/runner.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/runner.py"
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/meta.md"
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/tests/test_gate.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/tests/test_gate.py"
    }
  ],
  "confidence": "high",
  "status": "historical",
  "summary": "Task-specific model-swap gates compare quality, cost, and latency against an incumbent, using differential triage and explicit unknown-price handling without claiming a universal model ranking.",
  "relationships": [
    {
      "target": "model-selection",
      "type": "discusses",
      "evidence": "[29][32]"
    },
    {
      "target": "evals",
      "type": "discusses",
      "evidence": "[29][31][33]"
    },
    {
      "target": "verification-gates",
      "type": "discusses",
      "evidence": "[35][40]"
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "[29][34] disagreement adjudication."
    },
    {
      "target": "observability",
      "type": "discusses",
      "evidence": "Editorial classification of case-level data and gate explanations."
    },
    {
      "target": "aitw-016",
      "type": "depends-on",
      "evidence": "[30] prior cross-model evaluation episode named in README."
    },
    {
      "target": "aitw-036",
      "type": "depends-on",
      "evidence": "[30] prior optimizer episode named in README."
    },
    {
      "target": "aitw-006",
      "type": "depends-on",
      "evidence": "[30] policy-to-prompt episode named in README."
    }
  ]
}
---

# Your model is already obsolete

## Episode evidence

The July 28, 2026 episode has Kevin Gregory and Dex discuss model migration, with receipt extraction as the demonstration task.[39][29]
Kevin distinguishes an optional move to a better or cheaper model from a forced deprecation migration.[29][30]
He describes production experience at Evolution IQ, but explicitly presents the demo as a different system with generated receipt examples, not that company's validated production evaluation set.[29][30]

## Findings and mechanisms

The proposed migration decision compares a candidate against the incumbent on task-specific accuracy, token cost, and latency.[29]
`Budget` encodes acceptable accuracy drop and cost and p95-latency multiples.[32]
Its defaults allow no accuracy regression, at most 1.2 times the cost, and at most 1.5 times the latency.[32]
`gate.py` produces separate explanations for each check and passes only if all checks succeed; empty reports raise an error rather than passing without evidence.[35]
The accompanying tests cover missing prices, empty reports, cost-down mode, and reporting of improvements.[40]

Kevin proposes differential sampling to reduce labeling work.[29]
Run both models over the same unlabelled documents, compare structured outputs, and send disagreements to a person who can adjudicate them and grow a golden dataset.[29]
The code compares category, total, tax, and item count, so its notion of agreement is narrower than full document equivalence.[34]
Its own warning is important: agreement with a wrong incumbent preserves that wrong answer.[34]
The separate anchor corpus is meant to provide an absolute-quality check.[34][33]

The expense prompt supplies explicit category, precedence, and tax rules rather than leaving labels to intuition.[31]
The corpus pairs confusing cases, such as conference fees versus larger hotel charges and software invoices with hardware items.[33]
`runner.py` changes the client at runtime with BAML's `ClientRegistry`, records latency and token usage, and validates selected fields against gold labels.[38]
It defaults to three repeats per case.[38]
The README reports that single-run evaluations produced misleading conclusions and that a bad `null` assertion led the optimizer to chase an unsatisfiable test.[30]

The model definitions permit unverified prices to remain `None` instead of becoming free usage.[36]
The cost gate refuses to judge when either side lacks a price, while still exposing other check results.[35]
The optimizer path is distinct from runtime evaluation: it temporarily rewrites the BAML client, calls the CLI, and restores the file afterward.[37]
This is code evidence for the integration boundary, not evidence that optimization improved this demo.

During the recording, Kevin inspects cached results, changes tolerances, and generates visualizations.[29]
He says latency and cost came from runs but the test-case labels were not all hand-checked.[29]
He also says the optimizer did not work for his specific case.[29]
Those qualifications matter more than a displayed winner.

## Limits

The authored corpus contains 30 cases, matching the recorded demonstration size, but a small policy-focused set does not establish broad production accuracy.[33][29]
The transcript's aggregate-cache discussion and the runner's per-case results also describe different evidence layers.[29][38]
No provider calls or migration were executed here. Model names, prices, deprecation statements, and speed rankings are historical source claims, not verified current facts.

## Editorial applicability

Recommendation: apply [[model-selection]] through [[evals]] and explicit [[verification-gates]], with [[human-approval]] for disagreements. Retain field-level outputs and policy versions so [[observability]] can explain a decision later. [[aitw-016]], [[aitw-036]], and [[aitw-006]] are named in the README as earlier work on cross-model evaluation, optimization, and policy-bearing prompts.[30]
This episode supports migration process design, not a universal model ranking.

## Sources

[29] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/transcript.txt - Your Model is Already Obsolete / transcript.txt
[30] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/README.md - Your Model is Already Obsolete / README.md
[31] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/baml_src/expense.baml - Your Model is Already Obsolete / expense.baml
[32] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/budget.py - Your Model is Already Obsolete / budget.py
[33] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/corpus.py - Your Model is Already Obsolete / corpus.py
[34] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/differ.py - Your Model is Already Obsolete / differ.py
[35] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/gate.py - Your Model is Already Obsolete / gate.py
[36] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/models.py - Your Model is Already Obsolete / models.py
[37] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/optimize.py - Your Model is Already Obsolete / optimize.py
[38] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/runner.py - Your Model is Already Obsolete / runner.py
[39] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/meta.md - Your Model is Already Obsolete / meta.md
[40] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/tests/test_gate.py - Your Model is Already Obsolete / test_gate.py
