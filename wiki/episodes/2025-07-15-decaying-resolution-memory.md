---
{
  "id": "aitw-014",
  "title": "S02E10 – Implementing Decaying-Resolution Memory",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "episode_date": "2025-07-15",
  "tags": [
    "memory",
    "context-engineering",
    "security",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-07-15-decaying-resolution-memory/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/README.md",
      "note": "Source [1]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-07-15-decaying-resolution-memory/examine_threads.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/examine_threads.py",
      "note": "Source [2]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-07-15-decaying-resolution-memory/explore_redis.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/explore_redis.py",
      "note": "Source [3]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-07-15-decaying-resolution-memory/redact_pii.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/redact_pii.py",
      "note": "Source [4]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-07-15-decaying-resolution-memory/baml_src/extract_date.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/baml_src/extract_date.baml",
      "note": "Source [5]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-07-15-decaying-resolution-memory/baml_src/redact_pii.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/baml_src/redact_pii.baml",
      "note": "Source [6]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-07-15-decaying-resolution-memory/main.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/main.py",
      "note": "Source [7]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/captions/2025-07-15-decaying-resolution-memory.txt",
      "url": "https://www.youtube.com/watch?v=CEGSDlCtI8U",
      "note": "Source [8]; recovered full English captions, hash pinned in data/transcript-recovery.json; evidence quotes in audit/citations-03.json."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "The session designs time-bucketed memory and tries daily summary extraction and prose conversion live; pinned authored files contain preparation utilities, not the complete demonstrated pipeline.",
  "relationships": [
    {
      "target": "memory-systems",
      "type": "discusses",
      "evidence": "The speakers design raw, daily, weekly, and four-week representations and try daily summary generation live; pinned utilities do not establish the complete pipeline.[8][2]"
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "The discussion builds task-specific context from differently resolved time ranges, with optional retrieval and query-dependent ordering.[8]"
    },
    {
      "target": "agent-security",
      "type": "challenges",
      "evidence": "Editorial classification: redaction exceptions return original text, a fail-open privacy boundary.[4]"
    },
    {
      "target": "aitw-013",
      "type": "depends-on",
      "evidence": "The README identifies the preceding context-engineering episode as the conceptual foundation.[1]"
    }
  ]
}
---

# S02E10 – Implementing Decaying-Resolution Memory

## Synopsis and evidence scope

The session follows [[aitw-013]] with a design and live-coding exercise in decaying-resolution memory.[1][8] Recovered full captions change the earlier notes-only assessment. The hosts design time-bucketed summaries, inspect generated Python structure, and try daily extraction followed by prose conversion.[8] The pinned authored files preserve Redis inspection, export, redaction, and date extraction, not that complete live pipeline.[2][4][7]

## Findings

The speakers work backward from a student-coaching example. Raw history retains detail; daily summaries capture assignments and status; weekly summaries describe progress; coarser summaries capture achievements. They explicitly warn that these choices are application-specific, and exact-recall search may require original transcripts instead.[8] This is a [[memory-systems]] design hypothesis, not a universal retention policy.

Their whiteboard design creates completed summaries once rather than continuously updating them. A single scheduled routine runs dependent stages in order, avoiding a weekly summary before the last daily input exists.[8] Daily summaries have no cross-day continuity; weekly generation receives recent daily summaries and prior weekly context.[8] The nominal monthly layer becomes four-week blocks because calendar months overlap weeks. This knowingly loses calendar-month semantics.[8] These are proposed scheduling constraints, not an observed running scheduler or an implemented exponential-decay function.

Context construction selects current raw messages, recent daily summaries, older weekly summaries, and the coarsest historical summaries.[8] The hosts discuss query-dependent ordering, optional retrieval for exact details, and extra compression if recent raw content grows too large.[8] For [[context-engineering]], summary generation and selection are separate decisions. In the closing discussion, Vaibhav proposes converting timestamps into the user's local representation before model input; the audit does not establish calendar or timezone correctness.[8]

Live coding copies the design into a prompt, generates Python models and orchestration structure, and asks for an in-memory database interface.[8] The hosts treat the source conversation as data to analyze rather than replaying its messages as native conversation roles. They explicitly connect that distinction to avoiding injected instructions inside student messages.[8] Formatting alone is not a verified injection defense.

The daily-summary experiment changes the generated schema toward statuses and prioritized highlights. The hosts use structured fields to guide extraction while allowing the stored memory to remain prose, then report a working conversion into a few sentences and connect the two calls in Python.[8] This is a narrow live demonstration. It does not establish completed weekly or four-week generation, scheduler execution, retrieval quality, or end-to-end integration.

In the pinned code, `examine_threads.py` scans and exports Redis histories; `explore_redis.py` inspects keys and existing TTLs without implementing decay.[2][3] `ExtractDate` returns extracted dates, but no captured resolution selector consumes them. The entry point only prints a greeting.[5][7] These limitations concern the preserved files, not an absence of live design work.

The redaction helper uses concurrent 1,000-character chunks, restores their order, and returns original text on exceptions.[4][6] Dex also acknowledges possible PII failure at chunk boundaries during the session.[8] That and the static fail-open path are concrete [[agent-security]] concerns; no privacy-success result follows from labeling threads processed.

## Implementation lessons and editorial applicability

Editorial recommendation: retain immutable original evidence, make time-bin boundaries explicit, and verify each summary dependency before promotion. Evaluate factual retention and retrieval against unchanged-history baselines using conversations spanning multiple time slices and concurrent threads. Reject or quarantine redaction failures instead of silently saving original chunks as processed output.

## Limits

The README's production-ready and exponential-decay language is not an established property.[1] The live generated code and full outputs are not preserved as a complete runnable pipeline; Redis and model calls were not rerun. Whiteboard images and processed thread bodies were not substantively inspected. Captions support design choices and reported experiments, not an operational memory, privacy, or token-efficiency benchmark.[8]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/README.md | README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/examine_threads.py | examine_threads.py
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/explore_redis.py | explore_redis.py
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/redact_pii.py | redact_pii.py
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/baml_src/extract_date.baml | baml_src/extract_date.baml
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/baml_src/redact_pii.baml | baml_src/redact_pii.baml
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/main.py | main.py
[8] https://www.youtube.com/watch?v=CEGSDlCtI8U | Recovered full English captions: aitw-014
