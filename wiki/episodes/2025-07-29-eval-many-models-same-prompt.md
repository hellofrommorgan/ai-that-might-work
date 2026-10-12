---
{
  "id": "aitw-016",
  "title": "S02E12 – Evaluating Prompts Across Models",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "evals",
    "tooling",
    "structured-output",
    "performance"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-07-29-eval-many-models-same-prompt/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/README.md"
    },
    {
      "path": "raw/upstream/2025-07-29-eval-many-models-same-prompt/baml_src/content_generation.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/baml_src/content_generation.baml"
    },
    {
      "path": "raw/upstream/2025-07-29-eval-many-models-same-prompt/main.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/main.py"
    },
    {
      "path": "raw/upstream/2025-07-29-eval-many-models-same-prompt/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/meta.md"
    },
    {
      "path": "raw/upstream/2025-07-29-eval-many-models-same-prompt/streamlit_app.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/streamlit_app.py"
    },
    {
      "path": "raw/upstream/2025-07-29-eval-many-models-same-prompt/test_loader.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/test_loader.py"
    },
    {
      "path": "raw/captions/2025-07-29-eval-many-models-same-prompt.txt",
      "url": "https://www.youtube.com/watch?v=OawyQOrlubM",
      "note": "Recovered English YouTube captions; full captured file traversed in bounded chunks. Automatic captions may mistranscribe names and code."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "A parallel multi-model email runner and side-by-side viewer make task-specific review repeatable, but omit quality assertions, timing, cost, and captured Python fixtures.",
  "relationships": [
    {
      "target": "evals",
      "type": "implements",
      "evidence": "[18][21] Parallel case/model generation with persisted drafts and comparison UI."
    },
    {
      "target": "model-selection",
      "type": "discusses",
      "evidence": "[23] Selection depends on business-specific output requirements and trade-offs."
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "[11][22] Typed inputs and serialized email drafts."
    },
    {
      "target": "aitw-005",
      "type": "discusses",
      "evidence": "Editorial archive connection to the earlier incremental answer-key episode."
    }
  ]
}
---

# S02E12 – Evaluating Prompts Across Models

## Episode evidence

The July 29, 2025 recording is available as recovered English captions, alongside notes and authored BAML/Python code.[19][23]
Its working example compares newsletter drafts produced from the same input across several models.[23]
The discussion asks what accuracy means for a specific business workflow rather than assuming that a public model ranking selects the right model.[23]

## Findings and speaker claims

An email greeting illustrates why evaluation requirements change with automation. The speakers tolerate a placeholder in their manually edited workflow, but say direct submission through the email API would require the exact substitution syntax.[23]
Tone and usability matter even when every factual bullet is not equally important.[23]
They also caution that adding a model judge introduces another uncertain stage rather than automatically establishing correctness.[23]

The live session builds a side-by-side viewer and revises it as the comparison becomes clearer.[23]
They discuss reviewer notes, prompt-version comparisons, and pairwise voting as possible extensions, not as completed capabilities of the committed runner.[23]
Their preference for bespoke viewers is tied to the definition of acceptable output in each application.[9][23]

## Mechanisms in the captured code

`main.py` takes two named tests and four model choices, sets the primary client through `ClientRegistry`, and schedules the combinations with `asyncio.gather`.[18]
Each successful call saves its structured draft as JSON under `results/{test_name}/{model}.json`; exceptions return a failure flag.[18]
The loader reconstructs `VideoSummary` and `EmailStructure` from local JSON fixtures.[22]
`DraftEmail` renders the structure fields into a prompt and requests an `EmailDraft`.[11]
Its `summary` argument is declared but not interpolated into that particular prompt, which narrows what this comparison actually varies.[11]

The Streamlit app loads result files, filters tests and models, and displays two selected models side by side.[21]
Regex checks mark em dashes, transitions, hedging, and other stylistic patterns for inspection.[21]
Those are reviewer aids, not a validated detector of AI authorship. This is a concrete [[evals]] workflow and an editorial example of task-specific [[model-selection]].

## Limits and verification boundary

The runner's boolean success means a call and serialization completed, not that its draft passed a quality rubric.[18]
It does not record latency, token cost, or prompt version despite those dimensions appearing in the discussion.[18][23]
The inspected capture has BAML fixture definitions, but lacks the `tests/EmailStructure.json` and `tests/Burningguineafowl.json` files that the Python loader requests.[22]
No captured results directory supplies an independently reviewable winning-model comparison. The historical model names and automatic captions should not be treated as current provider guidance.

## Editorial applicability

Recommendation: retain this separation between repeatable generation and human comparison, then add explicit run identities, fixture provenance, duration, cost, and reviewer decisions. Keep style rules separate from factual correctness and delivery-template checks. [[structured-output]] helps store comparable artifacts but cannot replace those judgments. [[aitw-005]] is an editorial connection to the earlier answer-key discussion. This episode provides a small, inspectable comparison method, not a complete benchmark or a proof that any named model is best.

## Sources

[9] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/README.md — aitw-016 README.md
[11] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/baml_src/content_generation.baml — aitw-016 content_generation.baml
[18] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/main.py — aitw-016 main.py
[19] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/meta.md — aitw-016 meta.md
[21] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/streamlit_app.py — aitw-016 streamlit_app.py
[22] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-29-eval-many-models-same-prompt/test_loader.py — aitw-016 test_loader.py
[23] https://www.youtube.com/watch?v=OawyQOrlubM — aitw-016 2025-07-29-eval-many-models-same-prompt.txt
