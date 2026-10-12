---
{
  "id": "aitw-006",
  "title": "S02E02 – Policy to Prompt: Evaluating w/ the Enron Emails Dataset",
  "type": "episode",
  "created": "2026-10-12",
  "updated": "2026-10-12",
  "tags": [
    "structured-output",
    "evals",
    "observability",
    "human-approval",
    "context-engineering"
  ],
  "sources": [
    {
      "path": "raw/captions/2025-05-20-policies-to-prompts.txt",
      "url": "https://www.youtube.com/watch?v=gkekVC67iVs",
      "note": "Complete recovered English captions; recognition errors remain."
    },
    {
      "path": "raw/upstream/2025-05-20-policies-to-prompts/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-20-policies-to-prompts/README.md"
    },
    {
      "path": "raw/upstream/2025-05-20-policies-to-prompts/baml_src/evaluate_gift_policy.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-20-policies-to-prompts/baml_src/evaluate_gift_policy.baml"
    },
    {
      "path": "raw/upstream/2025-05-20-policies-to-prompts/pipeline.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-20-policies-to-prompts/pipeline.py"
    },
    {
      "path": "raw/upstream/2025-05-20-policies-to-prompts/test_pipeline.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-20-policies-to-prompts/test_pipeline.py"
    },
    {
      "path": "raw/upstream/2025-05-20-policies-to-prompts/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-20-policies-to-prompts/meta.md"
    },
    {
      "path": "raw/upstream/2025-05-20-policies-to-prompts/baml_src/evaluate_policy.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-20-policies-to-prompts/baml_src/evaluate_policy.baml"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "A live Enron-email gift-policy prototype replaces a generic violation boolean with typed analysis, rejection cases, inspectable outputs, and a regression test; legal validity and detection quality remain unmeasured.",
  "relationships": [
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "The gift-analysis schema encodes direction, parties, uncertainty, and follow-up questions [3]."
    },
    {
      "target": "evals",
      "type": "supports",
      "evidence": "Manual inspection becomes a real-email regression assertion [1][5]."
    },
    {
      "target": "observability",
      "type": "implements",
      "evidence": "The Python pipeline adds tracing, progress, and serialized analysis; the hosted dashboard fails during the session [1][4]."
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "The speakers propose human triage of flagged emails, not an implemented approval workflow [1]."
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "The session narrows generic policy interpretation to domain-specific gift analysis [1][7]."
    }
  ]
}
---

# Policy to prompt with Enron emails

## Synopsis

Dated May 20, 2025, this episode starts with compliance documents and Enron emails, but deliberately narrows the work to one gift policy rather than a complete SEC or Sarbanes-Oxley audit.[6][1] The README describes a broader policy-to-prompt workflow; the demonstrated result is a prototype for finding emails worth investigating, not a legal determination.[2][1]

The decisive failure occurs when a generic prompt marks a charity-gift email as violating a rule against accepting gifts. Reading the forwarded thread shows a gift sent by Enron, thanked for by an external recipient, then donated to a children's center.[1][7] The speakers use that mismatch to replace a generic violation boolean with domain-specific analysis.[1] This is the episode's concrete [[context-engineering]] lesson: identify the relationships a decision requires before optimizing its prompt.

## Mechanisms and findings

`EvaluateGiftPolicy` uses GPT-4o and returns either `NotAGiftEmail` or `GiftEmailAnalysis`.[3] The latter records gift direction, sender and recipient relationships, entity types, risk, reasoning, open questions, and follow-up actions.[3] That [[structured-output]] schema makes ambiguity inspectable rather than hiding it behind yes or no. The speakers discuss researching the external party, but do not implement that agentic follow-up.[1]

Two further failures change the schema. A literal gift filter admits a figurative mention, and the model returns null because neither gift direction fits. The speakers add the non-gift alternative.[1] A later entity-type validation error leads them to add `Unknown`, distinct from `Other`.[1][3]

The captured Python uses a case-insensitive substring check, not a semantic classifier. It limits concurrent requests with a semaphore, keeps medium- and high-risk analyses, counts validation errors, and processes tasks through `asyncio.as_completed` with a progress bar.[4] In the recording, a broken progress display prompts cancellation and revision; the hosted tracing dashboard also fails to show the expected run, so they switch to local files.[1] [[observability]] is therefore represented by both implemented instrumentation and a failed live inspection path.

After inspecting a flagged email, they add a parameterized pytest assertion that the result exists and has high risk.[1][5] This connects [[evals]] to reviewed examples, not to a measured accuracy score. The speakers propose sampling low-risk outputs for misses and human triage of flagged cases; the captured code does not implement that [[human-approval]] workflow.[1]

## Limits

Risk labels are model judgments, not established policy violations.[1][3] The prompt's simplified prohibition and the use of another company's policy against historical Enron emails do not establish legal applicability.[1][3] Captions and static code do not supply precision, recall, or validated throughput.

Static inspection also finds two implementation hazards. Results arrive in completion order, but the writer pairs them with input-order `emails[i]`, so evidence can be attached to the wrong analysis.[4] Validation failures return `False`, yet later non-null branches access `.risk_level` or `.model_dump()`, which can fail on that sentinel.[4] This review did not execute the upstream pipeline.

## Editorial applicability

Recommendation: use this pattern for reviewer triage only after validating the actual policy and its effective dates. Preserve stable email identifiers across concurrent work, separate errors from analyses, and test rejected and low-risk emails as well as flagged ones. Keep source evidence beside each decision. Treat follow-up actions as proposals until an authorized workflow executes them.

## Sources

[1] https://www.youtube.com/watch?v=gkekVC67iVs — Recovered episode captions
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-20-policies-to-prompts/README.md — README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-20-policies-to-prompts/baml_src/evaluate_gift_policy.baml — baml_src/evaluate_gift_policy.baml
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-20-policies-to-prompts/pipeline.py — pipeline.py
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-20-policies-to-prompts/test_pipeline.py — test_pipeline.py
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-20-policies-to-prompts/meta.md — meta.md
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-20-policies-to-prompts/baml_src/evaluate_policy.baml — baml_src/evaluate_policy.baml
