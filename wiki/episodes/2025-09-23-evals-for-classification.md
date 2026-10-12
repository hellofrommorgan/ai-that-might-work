---
{
  "id": "aitw-024",
  "title": "Evals for Classification",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "evals",
    "observability",
    "structured-output",
    "performance",
    "human-approval"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-09-23-evals-for-classification/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-23-evals-for-classification/README.md"
    },
    {
      "path": "raw/upstream/2025-09-23-evals-for-classification/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-23-evals-for-classification/meta.md"
    },
    {
      "path": "raw/upstream/2025-09-23-evals-for-classification/src/classification/pipeline.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-23-evals-for-classification/src/classification/pipeline.py"
    },
    {
      "path": "raw/upstream/2025-09-23-evals-for-classification/src/shared/correctness.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-23-evals-for-classification/src/shared/correctness.py"
    },
    {
      "path": "raw/upstream/2025-09-23-evals-for-classification/tests/integration/test_pipeline_accuracy.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-23-evals-for-classification/tests/integration/test_pipeline_accuracy.py"
    },
    {
      "path": "raw/upstream/2025-09-23-evals-for-classification/src/baml_src/pick_best_category.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-23-evals-for-classification/src/baml_src/pick_best_category.baml"
    },
    {
      "path": "raw/captions/2025-09-23-evals-for-classification.txt",
      "url": "https://youtu.be/5Fy0hBzyduU",
      "note": "Recovered English YouTube captions; speech recognition may misrecognize words."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Recovered captions and classification code show product-dependent correctness, case-level eval UI design, and candidate-stage diagnosis, with incomplete-run and live-score limitations.",
  "relationships": [
    {
      "target": "evals",
      "type": "implements",
      "evidence": "The harness compares predictions with expected categories and separates narrowing from selection failures.[17]"
    },
    {
      "target": "observability",
      "type": "implements",
      "evidence": "The pipeline returns stage timings and candidate lists.[15]"
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "A dynamic Category enum constrains category selection.[18]"
    },
    {
      "target": "verification-gates",
      "type": "discusses",
      "evidence": "Editorial classification: the harness and correctness rules demonstrate why acceptance criteria require explicit definitions.[16][17]"
    }
  ]
}
---

# Evals for classification

## Synopsis

This historical 2025-09-23 entry has recovered English YouTube captions alongside notes and authored code.[14][35] Kevin Gregory describes a 1,400-category retail example and a dashboard that compares filtering stages and individual failures.[35] The README covers evaluation, tuning, user experience, and the difficulty of defining a correct classification.[13] The implementation makes those mechanisms inspectable.

## Findings

`ClassificationPipeline.classify` loads categories, narrows the candidates, optionally expands the query, and selects a final category.[15] It returns the selected category, candidate lists, total duration, and separate narrowing and selection timings.[15] That supports [[observability]] at intermediate steps. Query expansion occurs after narrowing, so enabling it does not change the text already used to retrieve candidates.[15]

The BAML prompts return values from a dynamic `Category` enum. Multiple-category selection uses `gpt-4o-mini`, while single-category selection uses `gpt-4o` in the pinned file.[18] The contract connects to [[structured-output]], but choosing a valid value does not prove that it is right for the product.

The pipeline test compares the selected path to an expected path. When a result is wrong, it checks whether the expected category was among the candidates.[17] That separates narrowing errors from selection errors. Saved results include predictions, candidates, timings, and configuration. The script supports named runs, and the README describes dashboard comparison.[17][13] The captions show why case-level views matter: at 00:23:18 through 00:27:22, a gas-range example prompts discussion of whether a parent or child answer gives an acceptable user experience.[35]

A separate `CorrectnessEvaluator` implements three policies. `EXACT` requires the same path. `LENIENT_GENERAL` also accepts a direct parent. `LENIENT_SPECIFIC` also accepts a direct child or sibling.[16] The inspected pipeline harness uses exact equality rather than that configurable evaluator.[17] Its metric and the dashboard's selected correctness policy must not be conflated.

## Implementation lessons

Editorial recommendation: agree on the acceptance policy before optimizing retrieval or models. A sibling that passes one evaluator can fail exact matching.[16][17] [[evals]] should name the scoring policy. The presenters eventually propose multiple acceptable ground-truth categories instead of optimizing one disputed label.[35]

Editorial recommendation: count operational failures alongside wrong classifications. The harness catches per-case exceptions and continues without appending a result. It calculates accuracy over collected results and sets `total_tests` to that result count.[17] Displayed accuracy can therefore exclude cases that failed to execute. [[verification-gates]] should reject missing cases or report completion separately.

## Limits

This review did not run paid API tests, build the vector store, or launch the dashboard. The captions show live scores and model edits, not independently reproduced benchmarks.[35] Recognition errors and changing prompts limit exact attribution. The README's claims about the most accurate strategy are not validated measurements.[13] A more lenient score is a changed success definition, not necessarily improved model behavior.

## Editorial applicability

Use this entry for stage-specific diagnosis and the distinction between structural output validity and task correctness. It supplies a concrete caution about incomplete test runs. It does not establish production accuracy or prove that every score uses the same correctness policy.

## Sources

[13] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-23-evals-for-classification/README.md
[14] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-23-evals-for-classification/meta.md
[15] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-23-evals-for-classification/src/classification/pipeline.py
[16] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-23-evals-for-classification/src/shared/correctness.py
[17] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-23-evals-for-classification/tests/integration/test_pipeline_accuracy.py
[18] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-23-evals-for-classification/src/baml_src/pick_best_category.baml
[35] https://youtu.be/5Fy0hBzyduU
