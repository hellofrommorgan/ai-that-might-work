---
{
  "id": "model-selection",
  "title": "Model selection",
  "type": "concept",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "evals",
    "performance",
    "tooling",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-04-15-code-generation-small-models/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/README.md"
    },
    {
      "path": "raw/upstream/2025-04-15-code-generation-small-models/agent/baml_src/generate_diff.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/agent/baml_src/generate_diff.baml"
    },
    {
      "path": "raw/upstream/2025-07-29-eval-many-models-same-prompt/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/README.md"
    },
    {
      "path": "raw/upstream/2025-07-29-eval-many-models-same-prompt/main.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/main.py"
    },
    {
      "path": "raw/upstream/2025-07-29-eval-many-models-same-prompt/streamlit_app.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/streamlit_app.py"
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/harness/gate.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/gate.py"
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/harness/budget.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/budget.py"
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/harness/runner.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/runner.py"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Historical model choice per operation, side-by-side prompt evaluations, and incumbent-relative replacement gates with explicit quality, cost, and latency budgets.",
  "relationships": [
    {
      "target": "aitw-003",
      "type": "discusses",
      "evidence": "[1][2] Notes recommend smaller-model coverage while code routes import extraction and diff generation to different clients."
    },
    {
      "target": "aitw-016",
      "type": "discusses",
      "evidence": "[3][4][5] Notes, runner, and viewer establish application-specific side-by-side model comparisons."
    },
    {
      "target": "aitw-067",
      "type": "discusses",
      "evidence": "[6][7][8] Gate, budget, and runner implement incumbent-relative checks and repeated deterministic-scored evaluation."
    },
    {
      "target": "evals",
      "type": "depends-on",
      "evidence": "Editorial classification based on [3][4][8]. Task-specific evaluation supplies the evidence for a model decision."
    },
    {
      "target": "context-engineering",
      "type": "depends-on",
      "evidence": "Editorial classification based on [2][3]. Prompt and input context must be held fixed to isolate model differences."
    },
    {
      "target": "verification-gates",
      "type": "implements",
      "evidence": "Editorial classification based on [6][7]. Incumbent-relative acceptance checks encode the model-swap decision boundary."
    }
  ]
}
---

# Model selection

## A task-specific decision

Model selection compares candidates on the actual task, including output quality, latency, and cost.[3]
The July 2025 notes reject adoption based only on a new model's advertised upper bound.[3]
They separate model comparisons with a fixed prompt from prompt comparisons with a fixed model.[3]
That distinction connects [[evals]] to [[context-engineering]], because a changed input is a different experiment.[3]

## Historical progression

On 2025-04-15, [[aitw-003]] recommended starting with expensive models and expanding smaller-model coverage over time.[1]
The captured implementation makes the division concrete.[2]
`FindImports` uses `Llama8b`, while `GenerateDiff` uses `CustomGPT4o`.[2]
Diff generation receives the filename, current code, instructions, and an output schema, with a request to keep changes small.[2]
The episode therefore supplies an example of model choice per operation, not proof that a small model can handle every code edit.[1][2]

On 2025-07-29, [[aitw-016]] moved the question toward side-by-side comparisons on the application's own prompts.[3]
Its runner overrides the primary client through `ClientRegistry` and calls the same `DraftEmail` function for each model and test input.[4]
It saves structured outputs by test and model, while the Streamlit viewer lets a reviewer compare selected outputs side by side.[4][5]
The viewer highlights textual patterns, but that display is not a measured task-accuracy score.[5]
The README explicitly allows a slightly less accurate model when faster responses improve the user experience.[3]

By 2026-07-28, [[aitw-067]] encoded replacement decisions as a comparison against the incumbent.[6][7]
The gate checks accuracy drop, relative cost, and p95 latency, and requires every check to pass.[6]
Its default budget allows no accuracy regression, cost up to 1.2 times the incumbent, and latency up to 1.5 times the incumbent.[7]
A cost-reduction preset instead requires cost at or below half the baseline and permits latency up to twice the baseline.[7]
The runner uses deterministic comparisons against labeled gold outputs and three repeats per case by default.[8]
The gate rejects empty reports and fails the cost check when either model lacks verified pricing.[6]

## Speed versus quality preservation

July 2025's willingness to trade some accuracy for speed differs from the later default of zero accuracy loss.[3][7]
That is a difference in decision budgets, not evidence that the speakers disputed one another.[3][7]
The cost-reduction preset further shows that acceptable latency depends on the purpose of the replacement.[7]
A universal leaderboard cannot express those application-specific tolerances.[3][7]

## Editorial synthesis

The following recommendations are editorial inferences from the code and episode notes, not a new model ranking.[2][3][6]
Choose candidates per operation when tasks have different difficulty and output contracts.[2]
Hold the input corpus and prompt fixed for the initial comparison, then evaluate prompt changes separately.[3][4]
Write down acceptable accuracy loss, cost, and tail latency before a swap, and enforce those limits through [[verification-gates]].[6][7]
Keep unknown prices distinct from zero, and repeat stochastic calls rather than trusting one sample.[6][8]
Review whether the corpus represents the user's failures before treating a gate pass as sufficient.[3][8]

## Evidence limits

These files establish comparison mechanics, not a current price list or a cross-provider ranking.[3][6][7]
No live model calls were made, so this page reports no new accuracy, speed, or cost measurements.[4][8]
The early runner records successful calls and saved outputs, not a scored benchmark with latency and token-cost instrumentation.[4]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/README.md — S01E03 – Code Generation with Small Models (README.md)
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/agent/baml_src/generate_diff.baml — S01E03 – Code Generation with Small Models (agent/baml_src/generate_diff.baml)
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/README.md — S02E12 – Evaluating Prompts Across Models (README.md)
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/main.py — S02E12 – Evaluating Prompts Across Models (main.py)
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/streamlit_app.py — S02E12 – Evaluating Prompts Across Models (streamlit_app.py)
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/gate.py — Your Model is Already Obsolete (harness/gate.py)
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/budget.py — Your Model is Already Obsolete (harness/budget.py)
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/harness/runner.py — Your Model is Already Obsolete (harness/runner.py)
