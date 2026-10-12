---
{
  "id": "aitw-035",
  "title": "Multimodal Evals",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "tags": [
    "evals",
    "multimodal",
    "observability",
    "structured-output",
    "human-approval",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-12-02-multimodal-evals/transcript.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/transcript.md",
      "note": "Committed transcript read completely through 01:01:33.659; transcription errors remain."
    },
    {
      "path": "raw/upstream/2025-12-02-multimodal-evals/src/receipt_evaluator.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/src/receipt_evaluator.py",
      "note": "Pinned captured source inspected in full; code not executed by this review."
    },
    {
      "path": "raw/upstream/2025-12-02-multimodal-evals/baml_src/receipts.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/baml_src/receipts.baml",
      "note": "Pinned captured source inspected in full; code not executed by this review."
    },
    {
      "path": "raw/upstream/2025-12-02-multimodal-evals/src/test_evaluator.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/src/test_evaluator.py",
      "note": "Pinned captured source inspected in full; code not executed by this review."
    },
    {
      "path": "raw/upstream/2025-12-02-multimodal-evals/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/meta.md",
      "note": "Pinned captured source inspected in full; code not executed by this review."
    },
    {
      "path": "raw/upstream/2025-12-02-multimodal-evals/baml_src/clients.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/baml_src/clients.baml",
      "note": "Source [30]; pinned authored source inspected, not executed."
    },
    {
      "path": "raw/upstream/2025-12-02-multimodal-evals/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/README.md",
      "note": "Source [31]; pinned authored source inspected, not executed."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "A receipt-extraction inspection workflow with deterministic runtime checks, plus explicit schema and async-test inconsistencies in the captured implementation.",
  "relationships": [
    {
      "target": "evals",
      "type": "implements",
      "evidence": "The evaluator provides six deterministic mathematical and structural checks.[26]"
    },
    {
      "target": "multimodal-systems",
      "type": "implements",
      "evidence": "The BAML function consumes receipt images and returns ReceiptData.[27]"
    },
    {
      "target": "observability",
      "type": "implements",
      "evidence": "The evaluator persists extracted values, checks, and retry evidence.[26]"
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "Editorial classification. Runtime invariants provide useful checks but do not establish semantic correctness."
    },
    {
      "target": "structured-output",
      "type": "challenges",
      "evidence": "Commented-out BAML fields remain accessed by the Python evaluator.[27][26]"
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "Around 50:28 through 53:35, the hosts propose review and bounded correction retries for receipts that fail checks.[25]"
    }
  ]
}
---

# Multimodal evals

## Synopsis

Kevin Gregory joins Dex and Vaibhav on December 2, 2025 to inspect receipt-image extraction through runtime checks and a results dashboard.[29][25] The session uses CORD receipts to discover discounts, tax, rounding, and other details missing from an initial schema.[25] Its main contribution is an inspection workflow, not proof that arithmetic consistency equals accurate extraction. Gregory reports expanding a small sample to 350 receipts; this review did not inspect saved run outputs or reproduce that count.[25]

## Findings

At 13:23 through 16:49, Gregory explains checks for totals, line-item calculations, completeness, and nonnegative values.[25] One receipt treats a discount as a negative purchased item. Its arithmetic can still reconcile, while a rule that changes every negative value to positive would break the result.[25] The example shows why both the output and the [[evals]] themselves need review.

Gregory says he first inspected receipts, then defined the data model and discussed runtime checks, before trying models on a small sample.[25] At 31:00 through 32:55, the hosts distinguish extraction, evaluation, and visualization, joined through structured result data.[25] The Python evaluator records per-check outcomes, error messages, expected and actual values, extracted data, and first-attempt results when it retries.[26] This makes [[observability]] part of the development loop rather than only an aggregate pass-rate chart.

Model choice and schema changes both matter in the speaker's account. Around 41:33, Gregory reports better results after switching to Gemini 2.5 Flash and then adds total and item discounts as failures reveal them.[25] These are reported comparisons on his samples, not independently reproduced rankings for all vision tasks. He also reports many extraction failures while trying Gemini 3 and explicitly allows that his setup could be at fault.[25]

The captured code differs from the expanded schema described in the discussion. `receipts.baml` comments out `unit_discount`, `service_charge`, `rounding`, and `discount_on_total`, yet evaluator methods access those fields.[27][26] The prompt still requests several of them.[27] The source snapshot therefore cannot be presented as an internally verified complete implementation without reconciliation. Missing-field accesses are caught as failed checks, while result serialization accesses the same absent fields without equivalent protection.[26] The prompt also requests currency, which is not in the declared schema.[27]

## Implementation lessons

Editorial recommendation. Keep extraction and deterministic checking separate, and save enough data to inspect failures against the original image. The session uses those comparisons to distinguish a model mistake from an overly strict check.[25] For [[multimodal-systems]], retain image references rather than relying only on text summaries.

Editorial recommendation. Preserve first and final attempts and bound retries. At the Python layer, the captured evaluator re-extracts once after a successful extraction fails checks and returns immediately after an extraction failure.[26] It sends the same image through the same extraction function, not an evaluation-error correction prompt. Separately, the selected Gemini client declares an exponential policy with three retries.[30] Those client retries may happen within an extraction call; they are not three evaluation-feedback attempts. Vaibhav's proposal to send the error back to the model up to three times and then ask a human is not implemented by this Python policy.[25]

## Limits

Arithmetic checks cannot detect every semantically wrong yet consistent extraction. The spoken 97 in the grand-total discussion is not a gold-label extraction-accuracy measurement, and the proposed manual review does not prove the speaker's claimed perfect correctness.[25] Gregory does not use the dataset annotations as a golden comparison in this experiment.[25] This review did not visually inspect receipt images, the dashboard, or the recording; it did not run model calls, generate BAML clients, execute the test script, or reproduce pass rates. The test script calls the asynchronous `evaluate_receipt` without awaiting it, which further limits using that script as evidence of a validated runtime.[28][26] Transcript transcription errors also make exact technical spellings uncertain in places.

The code counts a missing-subtotal check as passed when it skips that check. Its per-check summary only discovers check names from the first receipt, so an initial extraction failure can leave the per-check summary empty even when later receipts have checks.[26] The preprocessing helper's grayscale conversion is commented out and its default contrast factor is one. Its name is not proof that it improves images.[26] The README names `GEMINI_API_KEY`, but the selected client reads `GOOGLE_API_KEY`; that setup mismatch also needs reconciliation before calling the example ready to run.[30][31]

## Editorial applicability

Use the episode for [[verification-gates]] built from domain invariants and reviewed error samples, with [[structured-output]] contracts checked against consuming code. A [[human-approval]] fallback is a discussed option, not a guarantee of perfect correctness.[25] [[model-selection]] requires representative data and retained run evidence. The right applicability boundary is receipt-extraction development, not a universal endorsement of one vision model or one metric.

## Sources

[25] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/transcript.md | aitw-035 transcript.md
[26] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/src/receipt_evaluator.py | aitw-035 src/receipt_evaluator.py
[27] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/baml_src/receipts.baml | aitw-035 baml_src/receipts.baml
[28] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/src/test_evaluator.py | aitw-035 src/test_evaluator.py
[29] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/meta.md | aitw-035 meta.md
[31] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/README.md | aitw-035 README.md
[30] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/baml_src/clients.baml | aitw-035 clients.baml
