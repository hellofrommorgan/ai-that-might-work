---
{
  "id": "multimodal-systems",
  "title": "Multimodal systems",
  "type": "concept",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "multimodal",
    "context-engineering",
    "structured-output",
    "evals"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-07-22-multimodality/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-22-multimodality/README.md"
    },
    {
      "path": "raw/upstream/2025-07-22-multimodality/main.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-22-multimodality/main.py"
    },
    {
      "path": "raw/upstream/2025-07-22-multimodality/baml_src/resume.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-22-multimodality/baml_src/resume.baml"
    },
    {
      "path": "raw/upstream/2025-12-02-multimodal-evals/baml_src/receipts.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/baml_src/receipts.baml"
    },
    {
      "path": "raw/upstream/2025-12-02-multimodal-evals/src/receipt_evaluator.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/src/receipt_evaluator.py"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Visual preprocessing and runtime arithmetic checks expose different failure modes in historical document-extraction examples.",
  "relationships": [
    {
      "target": "aitw-015",
      "type": "discusses",
      "evidence": "[1][2][3] PDF preprocessing and visual extraction are distinct authored stages."
    },
    {
      "target": "aitw-035",
      "type": "implements",
      "evidence": "[4][5] Receipt schemas and runtime evaluations implement a later extraction-check loop with captured contract gaps."
    },
    {
      "target": "context-engineering",
      "type": "depends-on",
      "evidence": "Editorial classification based on [1][2]. Cropping and page preprocessing control visible evidence."
    },
    {
      "target": "verification-gates",
      "type": "depends-on",
      "evidence": "Editorial classification based on [5]. Arithmetic consistency controls retry after extraction."
    },
    {
      "target": "human-approval",
      "type": "supports",
      "evidence": "[1] The July README recommends human escalation when validation fails, without a complete implementation in [2]."
    },
    {
      "target": "structured-output",
      "type": "depends-on",
      "evidence": "Editorial classification based on [3][4][5]. Typed transactions supply the fields used by deterministic checks."
    }
  ]
}
---

# Multimodal systems

## Mechanism and historical evolution

Multimodal systems combine visual input, preprocessing, and structured extraction.[1][3]
In [[aitw-015]] on 2025-07-22, the README recommends converting PDF pages into images under application control and sending cropped context from a previous page when records span a page break.[1]
The authored Python code converts a local PDF, compares page pixels with `ImageChops.difference`, and saves masks and common horizontal bands.[2]
Its BAML definition separately classifies page types and requests transaction extraction.[3]
These are different stages, not evidence that the complete pipeline ran end to end.[2][3]

The July recommendations make visual [[context-engineering]] concrete.[1]
Resolution, repeated headers, and adjacent-page context determine what the model sees.[1]
The code identifies positional layout regions and compares repeated pixels without an LLM.[2]
The README proposes extracting summary totals and checking whether transaction amounts add up, with correction or human escalation after a mismatch.[1]
That recommendation links visual extraction to [[verification-gates]] and [[human-approval]], but the inspected July caller does not implement that complete recovery loop.[1][2]

The 2025-12-02 [[aitw-035]] receipt example turns the runtime-check proposal into an evaluator.[5]
It checks transaction sums, nonnegative values, subtotal consistency, unit-price arithmetic, grand-total calculation, and required fields.[5]
Arithmetic checks generally use a tolerance of 0.01.[5]
After a successful extraction fails an evaluation, the caller repeats extraction once, retains the first attempt, and evaluates the second output.[5]
Initial extraction failures return immediately without that retry.[5]
The semaphore bounds simultaneous receipt work, and saved results preserve evaluations and retry history.[5]

## Tensions and decision boundary

The recorded tension is between intended document handling and the captured implementation, not a demonstrated speaker dispute.[1][2]
July's main program writes preprocessing images, while its later `take_page` helper returns a transaction count without a complete extraction-and-validation sequence.[2]
December's receipt schema comments out `unit_discount`, `service_charge`, `rounding`, and `discount_on_total`, although the evaluator accesses those attributes.[4][5]
Its preprocessing method describes grayscale conversion, but the conversion line is commented out and contrast defaults to one.[5]
These mismatches limit claims about a working integrated pipeline.[4][5]

Editorial decision boundary.
Prefer deterministic checks when a document contains independent arithmetic relationships, an editorial recommendation based on the December evaluator.[5]
Editorial recommendation. Keep a separate check against the image or trusted annotations when the task needs factual accuracy.[5]
December accepts a metadata path, but its single-receipt evaluation does not compare the extracted fields with those annotations.[5]
Internal numerical agreement therefore cannot, by itself, prove that a model read the receipt correctly, an editorial inference about these checks.[5]
That conclusion is an editorial inference about the available checks.[5]

## Editorial synthesis

Editorial recommendation.
Validate each preprocessing stage before increasing model complexity, an editorial recommendation based on the captured preprocessing code.[2][5]
Compare preserved image content and extracted records, then route unresolved mismatches to review.[1][2][5]
Editorial inference. Use [[structured-output]] to make errors inspectable, but do not confuse a parsable record or balanced total with a correct visual interpretation.[4][5]
The December schema and arithmetic evaluator expose that distinction.[4][5]

## Evidence limits

The inspected authored files support this historical mechanism comparison.[1][2][5]
No provider call, receipt benchmark, or image-quality experiment was run for this page.[2][5]
July's README contains recommendations broader than its caller.[1][2]
Editorial recommendation. December's contract mismatch needs integration testing before anyone claims operational reliability.[4][5]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-22-multimodality/README.md — aitw-015 2025-07-22 README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-22-multimodality/main.py — aitw-015 2025-07-22 main.py
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-22-multimodality/baml_src/resume.baml — aitw-015 2025-07-22 resume.baml
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/baml_src/receipts.baml — aitw-035 2025-12-02 receipts.baml
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/src/receipt_evaluator.py — aitw-035 2025-12-02 receipt_evaluator.py
