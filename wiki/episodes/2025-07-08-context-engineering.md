---
{
  "id": "aitw-013",
  "title": "S02E09 – Building AI with Memory & Context",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "tags": [
    "context-engineering",
    "memory",
    "tooling",
    "security",
    "structured-output"
  ],
  "sources": [
    {
      "path": "raw/captions/2025-07-08-context-engineering.txt",
      "url": "https://www.youtube.com/watch?v=-doV02eh8XI",
      "note": "Recovered English automatic captions; all 2641 lines reviewed in bounded chunks."
    },
    {
      "path": "raw/upstream/2025-07-08-context-engineering/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-08-context-engineering/README.md",
      "note": "Pinned episode notes."
    },
    {
      "path": "raw/upstream/2025-07-08-context-engineering/baml_src/resume.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-08-context-engineering/baml_src/resume.baml",
      "note": "Authored extraction schema and prompt."
    },
    {
      "path": "raw/upstream/2025-07-08-context-engineering/main.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-08-context-engineering/main.py",
      "note": "Single-call driver, not a complete memory implementation."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript-and-code",
  "summary": "The hosts frame context engineering as input assembly; Bryan describes lossy temporal memory and family-scoped tools for a proactive tutor, with a local trace and a separate resume-clarification example.",
  "relationships": [
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "[2] groups prompting, retrieval and memory as context assembly."
    },
    {
      "target": "memory-systems",
      "type": "discusses",
      "evidence": "[2] recommends lossy summarization and decaying resolution memory."
    },
    {
      "target": "tool-boundaries",
      "type": "supports",
      "evidence": "[2] recommends user-scoped calendar and inbox tools."
    }
  ]
}
---

# S02E09 – Building AI with Memory & Context

## Episode evidence

The July 8, 2025 session treats prompts, retrieval, agent history and memory as ways to assemble a model's input. The hosts distinguish retrieval from rendering retrieved data into the prompt. They also explain that structured output involves instructions and application-side parsing, and sometimes constrained generation, rather than context alone. These are their design explanations, not a claim that every model responds identically.[1][2]

Guest Bryan describes a proactive tutor called Orin that works with a family over time. He prioritizes educational progress and relationship continuity over exact recall of every old interaction. His account gives [[context-engineering]] and [[memory-systems]] a concrete use case, rather than a universal memory architecture.[1]

## Speaker-reported memory design

Bryan says the system first summarizes individual agent interactions, including runs without a human message. The diagram initially shown is out of date because it suggests retaining raw messages at this stage. Recent interactions remain detailed; older material becomes daily, weekly and monthly summaries. This decaying resolution memory intentionally loses detail. Topic-specific information, inboxes and calendars remain in separate stateful tools.[1][2]

He describes passing the existing condensed memory into each summarization prompt so the model can recognize what is newly notable. His example is a student with an earlier executive-function problem having a day without that problem. He also shows different output examples for interaction, daily, weekly and monthly summaries, and says he uses o3 for summarization. These are explanations and a code walkthrough, not published evaluation results.[1]

Bryan reports that each tutor's tools are scoped to one family. The model can still choose a contact within that family's contact book, such as a parent. The scope is therefore not literally one person or the absence of identifiers. This supports [[tool-boundaries]] without independently validating authorization or proving that information cannot leak.[1][2]

## Recorded walkthroughs and example code

Bryan walks through a local trace with little stored state and one or two test emails. The agent checks email threads and its calendar, finds no upcoming lesson, and selects a sleep time. He then shows the summarization step and prompt code. The trace begins fresh without memory, so it does not demonstrate long-term recall quality or a proactive message reaching a real family.[1]

During questions, the hosts build a BAML resume example. `ExtractResume` returns either a completed `Resume` or `RequestMoreInformation`; the recorded playground run requests missing details. The captured Python driver branches on that type and prints the result. It makes one call, does not collect the answers, and does not implement a continuation loop or persistent memory.[1][3][4]

## Limits and reported outcomes

Bryan says parents perceive the tutor as a responsible service rather than only a tool. He also says they did not have a prior implementation to compare against. These are speaker-reported observations, not measured retention, learning gains or a before-and-after study. He declines to share the evals and says the tutor code is not open source, though he shows snippets.[1]

He characterizes memory growth as sublinear and expects model context windows to grow faster than the memory requirement. The page does not adopt that as a proven complexity bound. The recording supplies rough examples, not token measurements, a growth analysis or a guarantee for arbitrary workloads. Monthly summaries still accumulate over time.[1]

The hosts warn that models can mishandle timezones and recommend application-side normalization. They recommend familiar task-shaped tools over a generic memory lookup and deterministic injection of information that is always needed, such as the date or canonical memory. These are their recommendations for this design, not benchmarked superiority over all other strategies.[1][2]

All 2641 recovered caption lines were reviewed. Automatic captions can misrecognize names and code and do not independently establish everything visible on screen. No captured application code or integration was executed in this re-review. The checked-in Python entry point calls `main()` without its required resume argument, so the recorded playground result does not make this driver a verified runnable script.[1][4]

## Editorial applicability

For [[autonomous-agents]], define the behavior the user needs before choosing what memory to retain. Document the details each summary may discard and evaluate that loss against the task. Keep routine context preparation separate from optional tool calls, and enforce tool scope in application code. These are editorial recommendations based on the discussion, not additional speaker guarantees.[1][2]

## Sources
[1] https://www.youtube.com/watch?v=-doV02eh8XI
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-08-context-engineering/README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-08-context-engineering/baml_src/resume.baml
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-08-context-engineering/main.py
