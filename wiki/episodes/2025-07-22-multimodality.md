---
{
  "id": "aitw-015",
  "title": "S02E11 – PDFs, Multimodality, Vision Models",
  "type": "episode",
  "created": "2026-10-12",
  "updated": "2026-10-12",
  "tags": [
    "multimodal",
    "context-engineering",
    "structured-output",
    "evals",
    "human-approval",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/captions/2025-07-22-multimodality.txt",
      "url": "https://youtu.be/sCScFZB4Am8",
      "note": "Entire recovered caption file read. It begins mid-discussion and ends at 00:11:52, so coverage is not the whole advertised session."
    },
    {
      "path": "raw/upstream/2025-07-22-multimodality/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-22-multimodality/README.md"
    },
    {
      "path": "raw/upstream/2025-07-22-multimodality/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-22-multimodality/meta.md"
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
      "path": "raw/upstream/2025-07-22-multimodality/data/psuedocode.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-22-multimodality/data/psuedocode.py"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "A partial recording and authored image-processing code describe staged PDF extraction, common-region detection, page-boundary context, and reviewer escalation; the captured main program does not implement the complete documented pipeline.",
  "relationships": [
    {
      "target": "multimodal-systems",
      "type": "discusses",
      "evidence": "The recovered recording and README discuss image-based financial-document extraction [1][2]."
    },
    {
      "target": "context-engineering",
      "type": "implements",
      "evidence": "Authored page-difference code exposes shared visual regions; page-boundary context remains pseudocode [4][6]."
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "BAML defines page classification and transaction output schemas [5]."
    },
    {
      "target": "evals",
      "type": "discusses",
      "evidence": "The README recommends checking transaction sums against extracted totals; no runtime validation implementation is captured [2][4][5]."
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "The speakers propose review of layout drift and unclassified clauses [1]."
    },
    {
      "target": "aitw-006",
      "type": "discusses",
      "evidence": "The speakers explicitly refer to the policy-to-prompts episode while recommending one policy or clause category at a time [1]."
    }
  ]
}
---

# PDFs, multimodality, and vision models

## Synopsis and evidence boundary

The metadata dates this episode to July 22, 2025.[3] This review reads the entire recovered caption file, but that file starts mid-discussion and ends at 00:11:52. It is a recording fragment, not evidence for the full advertised session.[1] The README and authored code therefore supply separate evidence for techniques whose earlier demonstration is missing.[2][4]

At the fragment's start, a speaker recaps a raw-PDF attempt that did not work, then proposes filtering for transaction pages, removing headers and footers, and handling records split across page boundaries.[1] The initial failure is a retrospective report here, not a fully captured test. The episode connects [[multimodal-systems]] to deliberate [[context-engineering]] of document images rather than assuming a provider's PDF upload preserves the information needed for extraction.[1][2]

## Captured mechanisms

`main.py` rasterizes `example.pdf` with `pdf2image`, saves each page, and compares later pages against the second page.[4] `compare_pages` resizes mismatched pages, computes a Pillow pixel difference, inverts it into a sameness image, and saves comparison masks and marked horizontal bands.[4] Band detection looks for rows dominated by identical pixels.[4] This is concrete image-processing code, but shared pixels do not by themselves identify a safe-to-delete header. The main program produces inspection artifacts; it does not automatically select validated header/footer bounds.[4]

BAML defines [[structured-output]] for page type, transaction count, and a reason, plus a transaction schema containing name and amount.[5] `HasTransactions` accepts an image; `ExtractTransactions` accepts a PDF.[5] A Python helper calls the page classifier, but the captured `main()` does not call it or execute transaction extraction.[4]

The continuation logic lives in `data/psuedocode.py`, not a runnable end-to-end pipeline. It sketches masking, deciding whether a record continues, providing a previous-page crop, extracting transactions, and deduplicating accumulated results.[6] The README recommends the previous page's bottom section, whereas the pseudocode crops its top three quarters.[2][6] That disagreement matters when a transaction begins near the page bottom. The recording's opening also proposes an LLM merge to remove duplicates after overlapping-page extraction, without demonstrating verified deduplication results.[1]

## Findings and limits

The Q&A recommends specializing common vendor layouts, caching their header/footer treatment, and periodically checking for drift with human review so critical financial data is not discarded.[1] For ambiguous legal clauses, the speakers recommend hand-labeled examples and narrower categories, explicitly revisiting [[aitw-006]] and its one-policy-at-a-time approach.[1]

An audience member reports useful OCR-plus-PDF input for medical records; a speaker replies that direct input worked better in companies he encountered.[1] These are different experience reports, not a controlled comparison. No measured OCR advantage, extraction accuracy, or throughput is established.

The README recommends [[evals]] that reconcile extracted transactions with summary totals and retry or escalate mismatches.[2] The captured Python and BAML do not implement that runtime validation loop.[4][5] The sample PDF and page images referenced by the code are absent from this capture, and this review did not execute model calls. Provider preprocessing and tokenization descriptions remain historical episode claims, not current API guarantees.[2]

## Editorial applicability

Recommendation: validate layout-specific cropping on labeled documents, especially repeated transaction rows and page-spanning records. Preserve page coordinates and transaction identifiers through deduplication. Use independent arithmetic checks and representative negative examples before trusting extracted totals. Route unexplained discrepancies or layout changes to [[human-approval]], rather than treating a successful schema parse as proof of complete extraction.

## Sources

[1] https://youtu.be/sCScFZB4Am8 — Recovered episode captions
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-22-multimodality/README.md — README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-22-multimodality/meta.md — meta.md
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-22-multimodality/main.py — main.py
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-22-multimodality/baml_src/resume.baml — baml_src/resume.baml
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-22-multimodality/data/psuedocode.py — data/psuedocode.py
