---
{
  "id": "aitw-009",
  "title": "S02E05 – Cracking the Prompting Interview",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "context-engineering",
    "structured-output",
    "evals",
    "tooling",
    "performance"
  ],
  "sources": [
    {
      "path": "raw/captions/2025-06-10-cracking-the-prompting-interview.txt",
      "url": "https://youtu.be/PU2h0V-pANQ",
      "note": "Recovered English captions; automatic speech-recognition text."
    },
    {
      "path": "raw/upstream/2025-06-10-cracking-the-prompting-interview/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-10-cracking-the-prompting-interview/README.md"
    },
    {
      "path": "raw/upstream/2025-06-10-cracking-the-prompting-interview/baml_src/codegen.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-10-cracking-the-prompting-interview/baml_src/codegen.baml"
    },
    {
      "path": "raw/upstream/2025-06-10-cracking-the-prompting-interview/baml_src/diarization.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-10-cracking-the-prompting-interview/baml_src/diarization.baml"
    },
    {
      "path": "raw/upstream/2025-06-10-cracking-the-prompting-interview/baml_src/labels.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-10-cracking-the-prompting-interview/baml_src/labels.baml"
    },
    {
      "path": "raw/upstream/2025-06-10-cracking-the-prompting-interview/baml_src/plan.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-10-cracking-the-prompting-interview/baml_src/plan.baml"
    },
    {
      "path": "raw/upstream/2025-06-10-cracking-the-prompting-interview/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-10-cracking-the-prompting-interview/meta.md"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Live prompting examples replace copied URLs and transcript text with indexes, add ambiguity escape hatches, and separate natural generation from deterministic parsing.",
  "relationships": [
    {
      "target": "structured-output",
      "type": "discusses",
      "evidence": "[1][3][5]"
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "[1][4]"
    },
    {
      "target": "verification-gates",
      "type": "discusses",
      "evidence": "Editorial classification of index validation and regression testing."
    },
    {
      "target": "evals",
      "type": "discusses",
      "evidence": "[1]"
    },
    {
      "target": "aitw-005",
      "type": "discusses",
      "evidence": "Editorial reading connection based on the indexed evaluation topic, not corroborating evidence."
    }
  ]
}
---

# Cracking the prompting interview

## Episode evidence

The June 10, 2025 session treats prompting as an engineering problem, with live changes to citation selection, speaker labeling, code generation, and audience-submitted prompts.[7][1]
Its full recovered English caption file runs through the closing discussion at 01:23:45.[1]
The README and authored BAML examples provide a second view of the techniques, but do not establish a general accuracy benchmark.[1][2]

## Findings and mechanisms

At 03:54 through 14:16, the hosts replace generated URLs with numbered content references.[1]
`labels.baml` retains URLs in application inputs, shows only `content_0`-style labels to the model, and asks for integer citation indexes.[1][5]
Application code can resolve those indexes to the original URLs, so the model chooses evidence rather than reproducing an opaque identifier.[1]
This separates semantic selection from exact copying, although the selection can still be wrong.[1]

The diarization example applies the same representation change to already-separated dialogue turns.[1][4]
Instead of rewriting the entire transcript, the model emits an index and a speaker label.[1][4]
The hosts explicitly assume turn detection has happened upstream.[1]
They also discover that dialogue alone cannot reliably distinguish a doctor from a nurse, then add room-participant context and an `OTHER` escape hatch.[1]
The committed schema keeps `DOCTOR`, `PATIENT`, and `OTHER`, plus an assessment array, so it should not be described as an unchanged copy of every intermediate live schema.[4]

For code generation, `codegen.baml` requests lesson sections and code formatted with triple backticks.[3]
The hosts argue that natural code formatting avoids forcing escaped newlines into JSON strings, while a parser outside the model can recover structured values.[1]
Their sampling and training-data explanations are speaker claims, not a measured comparison of decoder implementations. The live attempt to elicit comments also needs several prompt revisions, which makes reading the rendered prompt part of the method rather than a ceremonial final check.[1]

The audience event-planning example turns a broad prose answer into preparation tasks and networking targets.[1][6]
Its `Person` assertion requires at least a first or last name, not both.[6]
That constraint removes one class of empty entity but does not verify a person's identity.[6]
The closing video-editing discussion proposes returning sentence spans instead of duplicating source text, extending the index technique to segmentation.[1]

## Limits

Recovered captions contain recognition errors and uncertain speaker boundaries. This page uses the complete text alongside code, not independently checked audio. Claims of token savings and improved quality are illustrative, not reproducible aggregate measurements in this capture.[1][2]
The hosts recommend comparing changes on an unchanged evaluation set and warn against applying every trick without testing.[1]
No authored example was executed for this compilation.

## Editorial applicability

Recommendation: use [[structured-output]] to return the smallest decision the application needs, and [[context-engineering]] to supply facts that the input cannot reveal. Preserve deterministic lookup and range validation outside the model. Pair each representation change with [[verification-gates]] and task-specific [[evals]] rather than treating parseability as correctness. [[aitw-005]] is a related archive entry by its indexed evaluation topic, an editorial reading suggestion rather than additional evidence for this session.

## Sources

[1] https://youtu.be/PU2h0V-pANQ - S02E05 – Cracking the Prompting Interview / 2025-06-10-cracking-the-prompting-interview.txt
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-10-cracking-the-prompting-interview/README.md - S02E05 – Cracking the Prompting Interview / README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-10-cracking-the-prompting-interview/baml_src/codegen.baml - S02E05 – Cracking the Prompting Interview / codegen.baml
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-10-cracking-the-prompting-interview/baml_src/diarization.baml - S02E05 – Cracking the Prompting Interview / diarization.baml
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-10-cracking-the-prompting-interview/baml_src/labels.baml - S02E05 – Cracking the Prompting Interview / labels.baml
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-10-cracking-the-prompting-interview/baml_src/plan.baml - S02E05 – Cracking the Prompting Interview / plan.baml
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-10-cracking-the-prompting-interview/meta.md - S02E05 – Cracking the Prompting Interview / meta.md
