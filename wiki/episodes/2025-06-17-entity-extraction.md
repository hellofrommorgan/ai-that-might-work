---
{
  "id": "aitw-010",
  "title": "S02E06 – Entity Resolution: Extraction, Deduping, and Enriching",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "episode_date": "2025-06-17",
  "tags": [
    "structured-output",
    "tooling",
    "human-approval",
    "context-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-06-17-entity-extraction/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-17-entity-extraction/README.md",
      "note": "Source [1]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2025-06-17-entity-extraction/baml_src/resume.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-17-entity-extraction/baml_src/resume.baml",
      "note": "Source [2]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2025-06-17-entity-extraction/hello.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-17-entity-extraction/hello.py",
      "note": "Source [3]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2025-06-17-entity-extraction/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-17-entity-extraction/meta.md",
      "note": "Source [4]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/captions/2025-06-17-entity-extraction.txt",
      "url": "https://youtu.be/niR896pQWOQ",
      "note": "Source [5]; recovered automatic captions read completely; recognition errors and an unanswered final audience question remain."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "recovered-transcript-and-code",
  "summary": "A resume example separates verbatim extraction, canonical-name validation, and proposed asynchronous enrichment; the committed demo does not implement the queue or approval workflow.",
  "relationships": [
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "Resume extraction and company-clue generation have explicit return types.[2]"
    },
    {
      "target": "workflow-state",
      "type": "discusses",
      "evidence": "The speakers propose status-controlled enrichment and back-filling dependent records.[5]"
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "Pre-commit review and post-commit correction are alternative risk-dependent workflows.[5]"
    },
    {
      "target": "aitw-001",
      "type": "depends-on",
      "evidence": "The README and recording explicitly refer to the earlier classification session for the resolution stage.[1][5]"
    }
  ]
}
---

# S02E06 – Entity Resolution: Extraction, Deduping, and Enriching

## Episode evidence

The June 17, 2025 session uses a toy resume containing BoundaryML, GCP, and XBOX to distinguish extracting a name from resolving it to a known company.[4][5] Complete recovered English captions, the episode notes, and authored Python and BAML files support this historical account.[1][2][3][5] The hosts explicitly assume that subsidiaries may collapse into their parent company, so the intended identity rule is a product choice rather than a universal corporate taxonomy.[5]

## Findings and speaker claims

Vaibhav first changes the output model to preserve the verbatim name, classify the company, and make the legal-name guess optional.[5] In the live example, changing prompts and models still produces unsuitable canonical names, including Google Cloud Platform and a guessed startup name.[5] He therefore treats model output as a candidate to validate against application-owned records, not as an authoritative database identifier.[5]

The speakers describe unresolved company matching as the classification problem covered in [[aitw-001]].[1][5] They argue that putting every known company into the original extraction prompt cannot fit the intended database scale.[5] The README's approximate 500-company limit and 80-percent alias-coverage figure are editorial takeaway claims, not measurements established by the captured example.[1][5]

## Mechanisms

`ExtractResume` returns a typed resume with company name, company type, and optional legal name. The captured client is `ollama/phi4:latest`.[2] `hello.py` clears legal names for startups, checks candidate names against a six-company dictionary, and attempts substring alias matching against the candidate and original names.[3] Unknown results remain null, and the final loop prints a message to start a better-match job.[3]

The proposed larger workflow queues the unresolved name, resume context, and affected row identifier.[5] A research stage extracts clues and prioritized searches, proposes a canonical entity, and promotes it after the chosen review process.[2][5] A later job back-fills the original record when the entity is committed.[5] This is a [[workflow-state]] design discussed on the whiteboard, not a deployed queue shown in the captured Python.[3][5]

## Limits

The demo does not implement web search, persistent entity records, SQS delivery, human review, or back-fill.[3] Alias matching uses case-sensitive substring checks, which do not prove identity and can produce accidental matches.[3] The missing-legal-name branch computes a potential company but does not assign a successful match to the object.[3] Caption recognition introduces spelling errors, and the recovered file ends during an audience follow-up; the core demonstration and closing summary are present, but that final question has no captured answer.[5]

## Editorial applicability

Editorial recommendation. Retain extracted text separately from canonical identifiers and test the identity policy before adopting this pattern. [[structured-output]] constrains the shape of a candidate, not its factual correctness. Use [[human-approval]] when an erroneous merge has financial or compliance consequences. Treat the queue, status transitions, provenance, and retry policy as additional implementation work, rather than claiming that this example already supplies production entity resolution.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-17-entity-extraction/README.md — aitw-010 README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-17-entity-extraction/baml_src/resume.baml — aitw-010 resume.baml
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-17-entity-extraction/hello.py — aitw-010 hello.py
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-17-entity-extraction/meta.md — aitw-010 meta.md
[5] https://youtu.be/niR896pQWOQ — aitw-010 2025-06-17-entity-extraction.txt