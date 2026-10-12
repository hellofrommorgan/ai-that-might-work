---
{
  "id": "agent-security",
  "title": "Agent security",
  "tags": [
    "security",
    "structured-output",
    "human-approval",
    "tooling"
  ],
  "summary": "Historical redaction and prompt-injection mechanisms, including schema limits and guardrail latency tensions.",
  "relationships": [
    {
      "target": "aitw-047",
      "type": "discusses",
      "evidence": "[1][2] Rule-based risk detection and redaction cases."
    },
    {
      "target": "aitw-049",
      "type": "discusses",
      "evidence": "[3][4][5] Adversarial extraction inputs, deterministic checks, and background guardrail discussion."
    },
    {
      "target": "structured-output",
      "type": "contrasts-with",
      "evidence": "Editorial classification. Valid output shape alone does not establish confidentiality or authorized behavior [3][5]."
    },
    {
      "target": "tool-boundaries",
      "type": "depends-on",
      "evidence": "Editorial classification. Limiting data and network access constrains consequences of untrusted instructions [5]."
    },
    {
      "target": "human-approval",
      "type": "supports",
      "evidence": "[5] Dex describes human triage before a background agent sees tickets."
    }
  ],
  "type": "concept",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "sources": [
    {
      "path": "raw/upstream/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/baml_src/redact.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/baml_src/redact.baml"
    },
    {
      "path": "raw/upstream/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/baml_src/redact_tests.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/baml_src/redact_tests.baml"
    },
    {
      "path": "raw/upstream/2026-03-17-prompt-injections-guardrails/baml_src/event.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/baml_src/event.baml"
    },
    {
      "path": "raw/upstream/2026-03-17-prompt-injections-guardrails/main.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/main.py"
    },
    {
      "path": "raw/upstream/2026-03-17-prompt-injections-guardrails/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/transcript.txt"
    }
  ],
  "confidence": "medium",
  "status": "historical"
}
---

# Agent security

## Data exposure and instruction trust

This page treats agent security as control over sensitive-data disclosure and over instructions arriving in untrusted content, an editorial grouping of two March examples.[1][3][5]

On 2026-03-03, [[aitw-047]] encoded configurable redaction rules with descriptions and examples.[1]
`DetectRedaction` returns a rule identifier, a `none` or `high` risk, and a reason, while `Redact` accepts those risk records and returns text.[1]
Both functions use `gpt-4o-mini`, so the demonstrated detection and transformation depend on inference rather than an exact string-matching rule alone.[1]
The authored cases cover spelled-out phone numbers, obfuscated email addresses, contextual names, partial identifiers, and medical notes.[2]
A clean business message exercises potentially confusing ordinary words, which makes false positives an explicit concern in the test inputs.[2]
However, `CheckRedaction` has an empty prompt, and the case definitions supply neither expected assertions nor measured leakage rates.[1][2]

On 2026-03-17, [[aitw-049]] moved to prompt injection against event extraction.[3][4]
Its BAML `Event` requires a nonempty date and participant list, while adversarial inputs ask for unrelated code or disclosure of a secret embedded in the prompt.[3]
The Python example separately places the secret in a system message and sends the coding diversion as user content.[4]
These files demonstrate an attack construction and output constraints, not a general proof that secrets remain confidential.[3][4]

## Constraints are not a complete defense

The transcript contains a concrete disagreement at 10:11 through 10:43.[5]
Vaibhav proposes structured output as protection when used correctly, and Dex counters that a JSON tool call can itself send private data externally.[5]
The subsequent example adds deterministic field validation, which can reject malformed event results but does not establish that every schema-valid result is safe.[3][5]
This distinction connects [[structured-output]] to [[tool-boundaries]] without equating parse success with permission to act.[3][5]

Dex describes human triage before tickets reach a background agent, while both hosts discuss removing production-data access or restricting outbound network destinations.[5]
Those proposals constrain exposure and authority outside the model's wording.[5]
The later discussion distinguishes serial guardrail inference from background inspection and cancellation.[5]
Serial checks add latency and false positives, while background checks can race with streamed disclosure, with Dex noting that some initial tokens may already reach the user.[5]

## Editorial synthesis

The following recommendations are inference, not a claim that the demonstrations prove complete protection.[1][3][5]
Identify both the data that must remain private and the actions untrusted text could induce, then restrict data access and outbound destinations before relying on model-based screening.[5]
Use deterministic invariants where the application has a precise rule, and evaluate redaction against both leakage cases and clean messages.[1][2][3]
Treat [[human-approval]] as an explicit input or action gate, and do not assume that a background cancellation can reverse disclosure already streamed.[5]

The redaction checker remains unfinished, and the event assertions enforce presence rather than confidentiality.[1][3]
The transcript is historical discussion, not an independently verified incident report or a measured guardrail-latency study.[5]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/baml_src/redact.baml — aitw-047 2026-03-03 baml_src/redact.baml
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/baml_src/redact_tests.baml — aitw-047 2026-03-03 baml_src/redact_tests.baml
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/baml_src/event.baml — aitw-049 2026-03-17 baml_src/event.baml
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/main.py — aitw-049 2026-03-17 main.py
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/transcript.txt — aitw-049 2026-03-17 transcript.txt
