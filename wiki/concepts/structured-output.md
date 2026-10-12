---
{
  "id": "structured-output",
  "title": "Structured output",
  "type": "concept",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "structured-output",
    "context-engineering",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-03-31-large-scale-classification/baml_src/pick_best_category.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-03-31-large-scale-classification/baml_src/pick_best_category.baml"
    },
    {
      "path": "raw/upstream/2025-03-31-large-scale-classification/hello.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-03-31-large-scale-classification/hello.py"
    },
    {
      "path": "raw/upstream/2025-06-17-entity-extraction/baml_src/resume.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-17-entity-extraction/baml_src/resume.baml"
    },
    {
      "path": "raw/upstream/2025-06-17-entity-extraction/hello.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-17-entity-extraction/hello.py"
    },
    {
      "path": "raw/upstream/2025-09-30-dyanmic-schemas/baml_src/generate_baml.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/baml_src/generate_baml.baml"
    },
    {
      "path": "raw/upstream/2025-09-30-dyanmic-schemas/backend/server.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/backend/server.py"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Typed and dynamic output contracts separate parseable model responses from application-level correctness.",
  "relationships": [
    {
      "target": "aitw-001",
      "type": "implements",
      "evidence": "[1][2] Dynamic category output combines enum construction with candidate retrieval."
    },
    {
      "target": "aitw-010",
      "type": "implements",
      "evidence": "[3][4] Nested extraction records precede application-owned company-name checks."
    },
    {
      "target": "aitw-025",
      "type": "implements",
      "evidence": "[5][6] Generated BAML schemas are constructed before execution."
    },
    {
      "target": "context-engineering",
      "type": "depends-on",
      "evidence": "Editorial classification based on [1][2]. The shortlist bounds the enum answer set."
    },
    {
      "target": "verification-gates",
      "type": "depends-on",
      "evidence": "Editorial classification based on [3][4][6]. Parsing and application checks answer different questions."
    },
    {
      "target": "tool-boundaries",
      "type": "supports",
      "evidence": "Editorial recommendation based on [6]. Validate changing contracts at their execution boundary."
    }
  ]
}
---

# Structured output

## Mechanism and historical evolution

Structured output makes a model return an application-defined value rather than an unrestricted answer.[1][3]
The 2025-03-31 [[aitw-001]] classification example declares a dynamic `Category` enum and functions that return either one category or a category array.[1]
Its Python caller populates that enum with names, short aliases, and descriptions before classification.[2]
The active path retrieves five candidates by embedding similarity and then asks the model to select one.[2]
Editorial inference.
The output contract depends on [[context-engineering]] because the shortlist determines which answers remain available.[1][2]
This is an editorial classification of the code, not a measured recall result.[1][2]

The 2025-06-17 [[aitw-010]] entity-extraction example adds nested records and uncertainty.[3]
`Company` preserves a verbatim name, distinguishes well-known companies, subsidiaries, and startups, and permits a missing legal name.[3]
Its prompt explicitly requests a best guess for certain legal names rather than verified corporate identity.[3]
Python then checks those names against an application-owned company table and attempts alias matching.[4]
Unknown matches become absent values, and the code prints a request for a later enrichment job rather than executing that job.[4]
A typed record can carry uncertainty, but its legal-name string is not independent evidence.[3][4]

By 2025-09-30, the [[aitw-025]] dynamic-schema example lets the model propose BAML interface code and a return type for text, images, audio, or image arrays.[5]
The backend accepts BAML code and the return type, adds a dynamic `Response` class through `TypeBuilder`, and catches `BamlError` as an HTTP 400 response.[6]
It separately labels partial chunks and a final response.[6]
This moves the changing contract into application logic rather than a fixed list of fields.[5][6]

## Tensions and decision boundary

The historical tension is between restricting choices and adapting to unknown documents, not an established disagreement between speakers.[1][5]
March's enum narrows the answer set, while September allows the schema itself to change.[1][5]
June shows a separate distinction between successful extraction and successful entity resolution.[3][4]
Application code still needs to reject, repair, or defer uncertain identities.[3][4]
Those checks connect this concept to [[verification-gates]], while dynamic contract construction belongs at [[tool-boundaries]] as an editorial recommendation.[4][6]

Editorial decision boundary.
Editorial recommendation. Use a fixed contract when downstream code already knows its operations and fields.[1][2]
Editorial recommendation. Use dynamic fields when the document or catalog changes, but validate the generated contract before downstream work.[5][6]
The September backend checks construction errors.[6]
That check does not establish that every generated field is useful or that extracted facts are correct.[5][6]

## Editorial synthesis

Editorial recommendation.
Preserve absence and provenance separately from a guessed value, an editorial recommendation based on June's distinctions.[3][4]
June's nullable legal name and verbatim company name support that separation, but they do not implement a complete provenance system.[3][4]
Treat partial streaming values as provisional until the final object passes application checks, an editorial recommendation based on September's separate envelopes.[6]
September's distinct partial and final envelopes provide an integration point, not a demonstrated commit policy.[6]

## Evidence limits

These claims come from authored definitions and callers, not executed model evaluations.[1][2][6]
The March examples do not measure shortlist recall.[1][2]
The later inspected examples do not report corporate-identity accuracy or schema-generation failure rates.[3][4][6]
The evidence supports mechanisms and visible control flow.[2][4][6]
It does not establish provider-independent correctness or deployment safety.[4][6]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-03-31-large-scale-classification/baml_src/pick_best_category.baml — aitw-001 2025-03-31 pick_best_category.baml
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-03-31-large-scale-classification/hello.py — aitw-001 2025-03-31 hello.py
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-17-entity-extraction/baml_src/resume.baml — aitw-010 2025-06-17 resume.baml
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-17-entity-extraction/hello.py — aitw-010 2025-06-17 hello.py
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/baml_src/generate_baml.baml — aitw-025 2025-09-30 generate_baml.baml
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-30-dyanmic-schemas/backend/server.py — aitw-025 2025-09-30 server.py
