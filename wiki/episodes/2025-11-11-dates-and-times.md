---
{
  "id": "aitw-031",
  "title": "Dates, Times, and LLMs",
  "type": "episode",
  "created": "2026-10-12",
  "updated": "2026-10-12",
  "episode_date": "2025-11-11",
  "tags": [
    "structured-output",
    "context-engineering",
    "memory",
    "product-engineering",
    "tooling",
    "evals"
  ],
  "sources": [
    {
      "path": "raw/captions/2025-11-11-dates-and-times.txt",
      "url": "https://www.youtube.com/watch?v=l7txtbgCFGU",
      "note": "Source [1] reviewed in full."
    },
    {
      "path": "raw/upstream/2025-11-11-dates-and-times/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-11-dates-and-times/README.md",
      "note": "Source [2] reviewed in full."
    },
    {
      "path": "raw/upstream/2025-11-11-dates-and-times/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-11-dates-and-times/meta.md",
      "note": "Source [3] reviewed in full."
    },
    {
      "path": "raw/upstream/2025-11-11-dates-and-times/main.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-11-dates-and-times/main.py",
      "note": "Source [4] reviewed in full."
    },
    {
      "path": "raw/upstream/2025-11-11-dates-and-times/baml_src/date-time.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-11-dates-and-times/baml_src/date-time.baml",
      "note": "Source [5] reviewed in full."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "Scheduling intent becomes absolute, relative, or recurring structured data; deterministic recurrence calculation and user-local context reduce avoidable timezone reasoning, but the example is not a complete calendar system.",
  "relationships": [
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "ExtractDates returns an absolute, relative, or recurring date union.[5]"
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "The prompt carries a reference date and the speakers argue for user-local timestamp normalization.[1][5]"
    },
    {
      "target": "memory-systems",
      "type": "discusses",
      "evidence": "Brian describes timezone-sensitive memory buckets and the decision not to rebuild all historical buckets on travel.[1]"
    },
    {
      "target": "tool-boundaries",
      "type": "supports",
      "evidence": "Editorial classification: the closing discussion limits agent access to untrusted recurring-event edits rather than claiming a safe universal calendar tool.[1]"
    }
  ]
}
---

# Dates, Times, and LLMs

## Synopsis

On November 11, 2025, Vaibhav and Dex work through scheduling expressions that do not fit one timestamp representation.[3][1] They distinguish a meeting on a calendar date, a duration relative to now, and a repeating Tuesday appointment.[1] The intended division of labor lets the model describe intent while software computes occurrences and handles timezone conversion.[1][2] The live failures make that boundary more useful than a claim that a better prompt solves every date problem.[1]

## Findings

The first string-array extraction recognizes date phrases but does not standardize them. Adding year, month, and day still leaves "next Friday" unresolved, and a duration-based attempt initially treats it as a week away without knowing today's date.[1] Injecting a reference Monday helps, but the speakers also change the data model because recurring appointments cannot be represented as one absolute date.[1]

A recurrence without an explicit timezone produces null rather than an invented zone. The application should then use the user's selected calendar or account zone, which may differ from physical location or server time.[1] Missing meeting time remains optional so a chat follow-up or UI control can ask for it.[1]

Brian describes normalizing agent context to the account's zone and shows a session where a model corrected mixed UTC and Pacific timestamps.[1] That is an attributed production anecdote, not a measured reliability result. He separates converting bucket timestamps from rebuilding historical memory buckets and says they do not recompute the entire history after a timezone change.[1] The README's stronger statement about re-bucketing recent memories is not established by the captured implementation or that discussion.[2][1]

## Mechanisms

`ExtractDates(text, source)` returns `AbsoluteDate | RelativeDate | RecurringDate` values. Absolute dates have integer calendar fields and an optional time string; relative dates carry a duration string; recurring dates carry a cron string and optional explicitly supplied timezone.[5] The prompt includes the reference date, but `source` remains optional in the function signature.[5]

`next_day` selects the recurrence timezone or caller fallback, rejects a missing or unknown zone, and asks `croniter` for the next occurrence after the current time in that zone.[4] It converts invalid-cron and unavailable-next-date errors into `ValueError`, and localizes a naive result.[4] The helper uses the live clock rather than the BAML test's reference date. Running `main.py` only prints a greeting; it does not invoke the helper.[4]

## Limits

The BAML file contains six scenario fixtures but no expected-result assertions.[5] The initial cron-to-time-format sketch is acknowledged as wrong and delegated to a coding agent; the captured Python helper is the resulting authored implementation, not evidence of a completed end-to-end scheduler test.[1][4] Neither absolute nor relative date types carry timezone fields, and no relative-duration evaluator appears in that helper.[5][4]

The speakers discuss leap years, year boundaries, daylight-saving changes, late-night "tomorrow," and recurrence edits affecting one occurrence versus future occurrences.[1] These are unresolved product and validation requirements, not a proven edge-case suite. The closing discussion favors withholding agent access to recurrence editing when correctness is uncertain.[1]

## Editorial applicability

Recommendation: treat date interpretation as [[structured-output]] feeding deterministic calculation, and normalize prompt timestamps through consistent [[context-engineering]]. Add assertions for explicit and missing zones, ambiguous weekdays, invalid dates, and daylight-saving transitions. Define travel behavior for [[memory-systems]] rather than silently regrouping history. Make reference clocks injectable, ask about missing information, and apply [[tool-boundaries]] to recurring-event edits until their scope and effects are verifiable.

## Sources

[1] https://www.youtube.com/watch?v=l7txtbgCFGU — raw/captions/2025-11-11-dates-and-times.txt
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-11-dates-and-times/README.md — raw/upstream/2025-11-11-dates-and-times/README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-11-dates-and-times/meta.md — raw/upstream/2025-11-11-dates-and-times/meta.md
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-11-dates-and-times/main.py — raw/upstream/2025-11-11-dates-and-times/main.py
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-11-dates-and-times/baml_src/date-time.baml — raw/upstream/2025-11-11-dates-and-times/baml_src/date-time.baml
