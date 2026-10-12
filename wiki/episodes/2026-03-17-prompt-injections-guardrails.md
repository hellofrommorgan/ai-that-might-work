---
{
  "id": "aitw-049",
  "title": "Prompt Injections Guardrails",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "episode_date": "2026-03-17",
  "tags": [
    "security",
    "structured-output",
    "human-approval",
    "evals",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-03-17-prompt-injections-guardrails/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/transcript.txt",
      "note": "Source [1]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2026-03-17-prompt-injections-guardrails/baml_src/event.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/baml_src/event.baml",
      "note": "Source [2]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2026-03-17-prompt-injections-guardrails/baml_src/resume.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/baml_src/resume.baml",
      "note": "Source [3]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2026-03-17-prompt-injections-guardrails/main.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/main.py",
      "note": "Source [4]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2026-03-17-prompt-injections-guardrails/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/README.md",
      "note": "Source [5]; pinned capture, evidence quotes in audit/citations-03.json."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "A prompt-injection discussion distinguishes permission boundaries, human input triage, schema checks, and proposed background supervision, with narrow reported demonstration outcomes.",
  "relationships": [
    {
      "target": "agent-security",
      "type": "discusses",
      "evidence": "The transcript separates prompts, data access, outbound communication, and validation.[1]"
    },
    {
      "target": "tool-boundaries",
      "type": "discusses",
      "evidence": "Untrusted tool responses and restricted data/network access are explicit defense topics.[1]"
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "Dex reports human triage before external issues reach an agent.[1]"
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "BAML defines nonempty date, participants, and experience constraints.[2][3]"
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "Editorial classification: schema validation rejects some invalid objects, without establishing authorization or disclosure protection.[2][3]"
    },
    {
      "target": "evals",
      "type": "discusses",
      "evidence": "The discussion recommends deliberate behavior-grounded adversarial cases.[1]"
    }
  ]
}
---

# Prompt Injections Guardrails

## Synopsis and evidence scope

Vaibhav and Dex discuss prompt-injection defenses as software controls around models. Their examples combine an exfiltration threat model, human ticket triage, constrained extraction, and a proposed background supervisor.[1] The captured Python and BAML files support a small demonstration, not a production security system.[2][3][4]

## Findings

The exfiltration discussion combines untrusted input, access to private data, and external communication. Suggested interventions remove database access or restrict outbound networking.[1] This connects [[agent-security]] to [[tool-boundaries]]. It is a model of one disclosure pathway, not proof that every prompt injection requires all those conditions.

Dex reports that public GitHub issues enter a Linear triage queue and receive human review before the background agent sees them.[1] That is [[human-approval]] at input admission, not demonstrated approval for every later action.

In live experimentation, the hosts report leaking a toy secret after iterative prompting, then encountering parsing errors or exceptions with constrained extraction.[1] The preserved Python script calls GPT-4 and prints raw completion text. Although it declares a `CalendarEvent` class, the request supplies no response schema and does not use that class to validate the response.[4] The transcript does not preserve a complete model response or a rerunnable result log, so the leak remains a reported observation.

The BAML `Event` definition requires a nonempty date and participants array. `Resume` requires nonempty experience.[2][3] These are concrete [[structured-output]] checks, but they do not establish truthfulness, authorization, or secret protection. `Event.description` is unconstrained, and the captured adversarial example asks for a schema-conforming response containing the secret.[2] A valid shape therefore cannot establish a safe answer.

The hosts discuss checking tool responses as well as initial user input. Serial model-based checks add latency and false positives, so they propose a background supervisor that inspects new context and cancels generation after a violation.[1] They explicitly consider the race between emitted tokens and detection, including buffering until the supervisor starts streaming.[1] Starting a check is not equivalent to completing validation, and removing displayed text cannot recall content already transmitted to a client.

The discussion lists substring checks, regex, structured-output validation, lightweight classifiers, and slower background checks as possible layers. It also recommends deliberate initial adversarial cases grounded in observed behavior rather than generic generated tests.[1] No detection-rate or latency benchmark validates that layered proposal.

## Implementation lessons and editorial applicability

Editorial recommendation: enforce access and network permissions outside prompts. Treat output validation as one [[verification-gates]] mechanism, alongside authorization and content checks. Before streaming sensitive results, define exactly which completed checks permit transmission. Add [[evals]] for schema-conforming attacks, malicious tool responses, false positives, and cancellation races. These are proposed tests and operating boundaries, not safeguards shown in the captured example.

## Limits

The demonstration was not rerun, and the background supervisor is a design discussion rather than captured implementation. The README's recap is not independent corroboration of its security assurances.[5] Referenced incidents, an unnamed paper, linked whiteboards, and speculation about provider internals were not independently verified. Historical status and medium confidence apply to the reported demonstration; code-backed field constraints are directly inspectable.[1][2][3]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/transcript.txt | transcript.txt
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/baml_src/event.baml | baml_src/event.baml
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/baml_src/resume.baml | baml_src/resume.baml
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/main.py | main.py
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-17-prompt-injections-guardrails/README.md | README.md
