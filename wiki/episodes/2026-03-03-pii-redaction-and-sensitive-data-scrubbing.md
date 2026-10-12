---
{
  "id": "aitw-047",
  "title": "PII Redaction and Sensitive Data Scrubbing",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "security",
    "evals",
    "structured-output",
    "human-approval",
    "context-engineering",
    "multimodal"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/README.md"
    },
    {
      "path": "raw/upstream/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/meta.md"
    },
    {
      "path": "raw/upstream/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/transcript.txt"
    },
    {
      "path": "raw/upstream/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/baml_src/redact.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/baml_src/redact.baml"
    },
    {
      "path": "raw/upstream/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/baml_src/redact_tests.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/baml_src/redact_tests.baml"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "The full transcript separates software-enforced privacy controls from probabilistic masking and proposes a detection, redaction, and post-analysis loop; the pinned checker prompt is empty.",
  "relationships": [
    {
      "target": "agent-security",
      "type": "supports",
      "evidence": "The transcript distinguishes mandatory software controls from probabilistic redaction and discusses trust boundaries.[24]"
    },
    {
      "target": "evals",
      "type": "supports",
      "evidence": "Production samples, check_redaction, and human spot checks form the proposed improvement loop.[24]"
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "GenerativeRule and LeakRisk define detection inputs and outputs in the pinned prompt.[25]"
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "The speakers narrow instructions and recheck uncertain detections instead of putting all requirements in one prompt.[24]"
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "Customer-defined rules and review of flagged redactions are proposed, not demonstrated end to end.[24]"
    },
    {
      "target": "multimodal-systems",
      "type": "discusses",
      "evidence": "The image-redaction discussion proposes detection, bounding boxes, and deterministic masking without a completed demo.[24]"
    }
  ]
}
---

# PII redaction and sensitive data scrubbing

## Synopsis

This 2026-03-03 episode has a complete transcript, published notes, and authored BAML prompts.[23][24] The discussion separates privacy requirements that need software controls from context-sensitive masking where a probabilistic model can help.[24] The README describes static, dynamic, and generative rules plus a separate checker.[22] The pinned code is incomplete, so the proposed system must not be described as a finished security product.

## Findings

At 00:01:47, Vaibhav divides the problem by consequence and risk tolerance. At 00:06:09, he states that mandatory controls must exist regardless of AI.[24] Dex challenges reliance on a network boundary and introduces authentication between components.[24] Their cloud, legal, and compliance comments are conversational claims, not independent legal or security advice. The useful connection to [[agent-security]] is that a redaction prompt cannot replace access control.

The speakers distinguish fast static rules, runtime-supplied dynamic rules, and slower generative rules for ambiguous material.[24] They discuss spelled-out identifiers, obfuscated contact details, and locations that do not resemble conventional addresses. The captured `redact_tests.baml` contains inputs and rule descriptions for these cases.[26] Those fixtures define examples to exercise, but they contain no assertions proving detection accuracy.

`GenerativeRule` contains a name, optional category, description, and examples. `DetectRedaction` returns `LeakRisk` records with a rule identifier, `none` or `high` risk, and a reason.[25] That is an inspectable [[structured-output]] contract. During the live session, the speakers debate false positives, remove intermediate risk labels, and consider a second pass for uncertain findings.[24] Their [[context-engineering]] lesson is to narrow the task of each call rather than overload one prompt with every decision.

At 00:41:48, Vaibhav favors running checker analysis after data reaches storage, rather than slowing the main user-facing loop.[24] The proposed [[evals]] cycle samples production pairs, checks missed or excessive masking, reviews cases, and updates rules.[24] Later, customer-defined categories and review interfaces extend the same feedback loop.[24] These are architecture proposals. The pinned `CheckRedaction` function has an empty prompt, despite accepting input and redacted text.[25]

## Implementation lessons

Editorial recommendation: identify which data may cross each provider and user boundary before choosing a model. A risk classifier running against an external model is not automatically a safe pre-provider scrubber. The pinned detection and rewriting functions both specify `openai/gpt-4o-mini`.[25]

Editorial recommendation: measure missed sensitive content and unnecessary masking separately, and validate the checker against human-reviewed examples. The speakers acknowledge that a checker is probabilistic and suggest spot checks.[24] [[human-approval]] belongs in rule changes and disputed cases, not as an assumed guarantee of all generated output.

## Limits

This review ran no model or privacy benchmark. The checker remains a stub, and the fixtures do not establish passing results.[25][26] A reversible placeholder-mapping example was discussed but could not be found during the session.[24] Image redaction remained a proposal involving detection, bounding boxes, and deterministic masking, not a demonstrated implementation of [[multimodal-systems]].[24]

## Editorial applicability

Use this episode to explain privacy boundaries and a proposed redaction feedback loop. Do not use its informal compliance claims or unfinished prompts as evidence of certified protection, zero leakage, or production readiness.

## Sources

[22] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/README.md
[23] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/meta.md
[24] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/transcript.txt
[25] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/baml_src/redact.baml
[26] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/baml_src/redact_tests.baml
