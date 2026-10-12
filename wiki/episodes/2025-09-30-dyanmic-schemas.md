---
{
  "id": "aitw-025",
  "title": "Dynamic Schemas",
  "type": "episode",
  "created": "2026-10-12",
  "updated": "2026-10-12",
  "episode_date": "2025-09-30",
  "tags": [
    "structured-output",
    "context-engineering",
    "product-engineering",
    "human-approval",
    "multimodal",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/captions/2025-09-30-dyanmic-schemas.txt",
      "url": "https://youtu.be/bak7-C--azc",
      "note": "Source [1] reviewed in full."
    },
    {
      "path": "raw/upstream/2025-09-30-dyanmic-schemas/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/README.md",
      "note": "Source [2] reviewed in full."
    },
    {
      "path": "raw/upstream/2025-09-30-dyanmic-schemas/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/meta.md",
      "note": "Source [3] reviewed in full."
    },
    {
      "path": "raw/upstream/2025-09-30-dyanmic-schemas/backend/server.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/backend/server.py",
      "note": "Source [4] reviewed in full."
    },
    {
      "path": "raw/upstream/2025-09-30-dyanmic-schemas/baml_src/generate_baml.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/baml_src/generate_baml.baml",
      "note": "Source [5] reviewed in full."
    },
    {
      "path": "raw/upstream/2025-09-30-dyanmic-schemas/baml_src/execute_baml.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/baml_src/execute_baml.baml",
      "note": "Source [6] reviewed in full."
    },
    {
      "path": "raw/upstream/2025-09-30-dyanmic-schemas/frontend/app/page.tsx",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/frontend/app/page.tsx",
      "note": "Source [7] reviewed in full."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "A two-call BAML pipeline generates runtime schemas and then extracts data; the walkthrough separates schema validation, arbitrary-data rendering, and proposed human review from factual accuracy.",
  "relationships": [
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "Runtime TypeBuilder registration gives the extraction call a generated output schema.[4][6]"
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "Schema editing, approval, and review of drift are proposed extensions, not a demonstrated approval service.[1]"
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "The first call produces the schema used in the downstream extraction prompt.[1][5]"
    }
  ]
}
---

# Dynamic Schemas

## Synopsis

The September 30, 2025 episode follows Dex and Vaibhav through an extractor for documents and images whose data structure is unknown beforehand.[3][1] The first LLM call proposes a schema and its top-level return type. A second call extracts the same input into that type, separating decisions about shape from decisions about values.[1][2] The initial UI uses a predefined renderer for arbitrary JSON. Generating a custom React component is a proposed third step, not the demonstrated renderer.[1]

## Findings

The phone screenshot demo extracts a date, time, and image description, but the speakers notice apparently invented notification details.[1] This matters because a well-shaped object can still contain false information. The resume example makes the schema selection explicit, with person, experience, and skills types plus a chosen root type.[1]

Vaibhav explains why `Schema` separates `interface_code`, `return_type`, and `other_code`. The last field gives unwanted implementation logic somewhere to go instead of contaminating type declarations.[1][5] He reports better results with compact code-like BAML declarations than JSON Schema, but the live token comparison is an illustrative example, not a controlled accuracy study.[1] Dex emphasizes that schema generation, extraction, and rendering can be tested independently.[1]

## Mechanisms

`GenerateBAML` receives content and a short BAML syntax guide, then returns the schema envelope.[5] `ExecuteBAML` has a statically declared but dynamic `Response` class and a prompt that asks for extraction in the supplied output format.[6] The FastAPI server registers generated declarations with `TypeBuilder.add_baml`, adds a `data` field of the chosen return type, and passes that builder to the extraction call.[4] A `BamlError` becomes an HTTP 400 before the second LLM call, which checks schema validity without pretending to check source truth.[4]

The server emits separate `partial`, `final`, and `error` JSON messages through a streaming response.[4] The React page stores the generation envelope using generated types, but accepts extraction results as `AnyObject` during streaming and at completion.[7] The discussion distinguishes this typed transport envelope from the arbitrary runtime data that a renderer must inspect recursively.[1] PDF uploads become page images in the backend rather than a fixed text-only extraction path.[4]

## Limits

The recording defers custom React component generation after running out of time.[1] Human approval, schema reuse from a database, semantic caching, consolidation, and drift-review queues are design proposals in the discussion, not implemented production services established here.[1] Constantly regenerating schemas can leave repeated documents with inconsistent fields and a database full of incompatible JSON objects.[1]

The recovered captions end at 01:00:30, while the README labels the video 1h27m. This page covers the complete captured transcript but cannot establish coverage of that additional advertised duration.[1][2] Caption errors also blur technical terms. The source code was inspected, not executed, and no reliability or performance benchmark was reproduced.

## Editorial applicability

Recommendation: use this pattern to discover candidate structures, then review and version a reusable schema when repeated documents need comparable fields. Link schema acceptance to [[human-approval]] and keep factual extraction checks separate from [[structured-output]] validation. Treat the generated schema as downstream [[context-engineering]], with tests for invalid declarations, wrong root types, incomplete streams, and plausible but unsupported values. Do not treat successful parsing or a polished renderer as proof that the document was read correctly.

## Sources

[1] https://youtu.be/bak7-C--azc — raw/captions/2025-09-30-dyanmic-schemas.txt
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/README.md — raw/upstream/2025-09-30-dyanmic-schemas/README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/meta.md — raw/upstream/2025-09-30-dyanmic-schemas/meta.md
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/backend/server.py — raw/upstream/2025-09-30-dyanmic-schemas/backend/server.py
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/baml_src/generate_baml.baml — raw/upstream/2025-09-30-dyanmic-schemas/baml_src/generate_baml.baml
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/baml_src/execute_baml.baml — raw/upstream/2025-09-30-dyanmic-schemas/baml_src/execute_baml.baml
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/frontend/app/page.tsx — raw/upstream/2025-09-30-dyanmic-schemas/frontend/app/page.tsx
