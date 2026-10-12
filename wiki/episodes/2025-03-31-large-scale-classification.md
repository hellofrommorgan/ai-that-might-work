---
{
  "id": "aitw-001",
  "title": "S01E01 – Large Scale Classification",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "tags": [
    "context-engineering",
    "structured-output",
    "evals",
    "mcp",
    "observability",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-03-31-large-scale-classification/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-03-31-large-scale-classification/README.md",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2025-03-31-large-scale-classification/hello.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-03-31-large-scale-classification/hello.py",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2025-03-31-large-scale-classification/baml_src/pick_best_category.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-03-31-large-scale-classification/baml_src/pick_best_category.baml",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2025-03-31-large-scale-classification/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-03-31-large-scale-classification/meta.md",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/captions/2025-03-31-large-scale-classification.txt",
      "url": "https://youtu.be/6B7MzraQMZk",
      "note": "Recovered YouTube captions, read completely; automatic speech recognition may contain errors."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "A transcript-backed study of retrieval followed by dynamic-enum selection, including a demonstrated missing-candidate failure.",
  "relationships": [
    {
      "target": "context-engineering",
      "type": "implements",
      "evidence": "The code restricts the final selector to five embedding-ranked candidates.[2]"
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "A dynamic Category enum constrains the final output.[2][3]"
    },
    {
      "target": "mcp",
      "type": "discusses",
      "evidence": "The README proposes adapting category selection to catalogs of MCP tools.[1]"
    },
    {
      "target": "evals",
      "type": "discusses",
      "evidence": "The recovered captions distinguish retrieval membership from final-choice correctness at 29:20 through 30:38.[42]"
    },
    {
      "target": "observability",
      "type": "discusses",
      "evidence": "The live tracing walkthrough inspects narrowing and selection results around 01:06:23 through 01:07:50.[42]"
    }
  ]
}
---

# Large scale classification

## Synopsis

Dex and Vaibhav use the March 31, 2025 session to make classification pipelines easier to inspect and change.[4][42] The recovered captions describe retrieval, separate category representations, and a live failure caused by excluding the desired category.[42] The pinned Python and BAML files provide the implementation, but no captured thousand-category benchmark.[2][3]

## Findings

At 14:12 through 17:16, the discussion separates text used for embeddings from text shown to the final LLM and identifies the retrieval candidate count as another control point.[42] `Category` implements that distinction with `name`, `embedding_text`, and `llm_description`.[2] The default path embeds categories and the input using `text-embedding-3-small`, ranks cosine similarity, and retains five candidates.[2]

The final selector creates a dynamic BAML enum from those candidates, assigns aliases such as `k0`, and supplies each category's LLM description.[2][3] During the discussion at 45:27 through 46:55, the hosts explain aliases as a way to control descriptions independently of category names.[42] `PickBestCategory` requests one enum member through `gpt-4o-mini`.[3] The enum constrains [[structured-output]] membership, not semantic correctness.

The phone-purchase demonstration makes the retrieval limit visible. Around 54:24, changing "Buy Product" embedding text to "do something with money" excludes that category, so the final model cannot choose it.[42] The same text remains in the captured code.[2] Later tracing exposes the candidate list and narrows debugging to the retrieval stage.[42]

An alternative function requests three categories from the LLM, but `pick_category` disables that branch by default.[2] The README proposes a multiple-candidate output followed by another selection probe as a follow-up exercise.[1] That is an extension to test, not evidence of a deployed overlap-resolution system.

## Implementation lessons

Editorial recommendation. Measure retrieval recall separately from final-choice accuracy. The discussion at 29:20 through 30:38 explicitly checks whether the expected category reaches the selected batch before changing the final prompt.[42] This gives [[evals]] and [[observability]] a concrete intermediate result to inspect.

Editorial recommendation. Cache catalog embeddings and invalidate them when category text changes. The captured function recomputes all category embeddings on every query.[2] At 54:02, the hosts note caching as an omitted optimization for the demonstration.[42] Preserve separate embedding and model descriptions when testing changes rather than assuming one description fits both stages.

## Limits

The sample loads sixteen shopping categories and submits one phone-purchase input.[2] Captions record additional live debugging, including a remaining data-model error around 01:08:50, rather than an uninterrupted successful deployment.[42] Automatic captions contain transcription errors, and no accuracy corpus, latency study, or measured production scale appears in the reviewed evidence. Statements about larger deployments remain speaker reports, not independently checked results.

## Editorial applicability

The README extends the design to selecting among hundreds of tools, and the session discusses large [[mcp]] catalogs.[1][42] Candidate restriction is relevant to [[context-engineering]] and [[tool-boundaries]]. For [[autonomous-agents]], use this as one bounded selector. Tool discovery does not replace permission checks or verification of the tool's result.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-03-31-large-scale-classification/README.md | aitw-001 README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-03-31-large-scale-classification/hello.py | aitw-001 hello.py
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-03-31-large-scale-classification/baml_src/pick_best_category.baml | aitw-001 baml_src/pick_best_category.baml
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-03-31-large-scale-classification/meta.md | aitw-001 meta.md
[42] https://youtu.be/6B7MzraQMZk | aitw-001 recovered YouTube captions
