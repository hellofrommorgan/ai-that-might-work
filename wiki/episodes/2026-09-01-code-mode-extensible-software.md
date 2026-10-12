---
{
  "id": "aitw-072",
  "title": "Code Mode for Extensible Software",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "episode_date": "2026-09-01",
  "tags": [
    "mcp",
    "context-engineering",
    "security",
    "tooling",
    "structured-output"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-09-01-code-mode-extensible-software/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-01-code-mode-extensible-software/transcript.txt",
      "note": "Source [1]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2026-09-01-code-mode-extensible-software/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-01-code-mode-extensible-software/README.md",
      "note": "Source [2]; pinned capture, evidence quotes in audit/citations-03.json."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "Code mode composes permitted operations in generated programs; the episode separates reported QuickJS boundaries from demonstrated BAML contract checks and proposed sandbox protections.",
  "relationships": [
    {
      "target": "mcp",
      "type": "discusses",
      "evidence": "Kyle explains SDK access, dynamic discovery, and programmable composition of MCP tools.[1]"
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "The discussion addresses tool descriptions, filtered results, and injected SDK instructions.[1]"
    },
    {
      "target": "tool-boundaries",
      "type": "discusses",
      "evidence": "Reported QuickJS bindings restrict tenant access and prototype exposure.[1]"
    },
    {
      "target": "agent-security",
      "type": "discusses",
      "evidence": "The transcript distinguishes type checks, permission limits, credentials, and isolation.[1]"
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "Editorial classification: demonstrated contract mismatches are rejected before execution or plugin installation.[1]"
    }
  ]
}
---

# Code Mode for Extensible Software

## Synopsis and evidence scope

Code mode lets an agent generate a program that composes permitted operations, rather than requiring a new inference round trip for each operation. Kyle Mistele explains HumanLayer's collaborative-document implementation, and Vaibhav demonstrates experimental BAML contract checks.[1] The transcript identifies Kyle as the guest and explicitly says Dex is absent, correcting the metadata's advertised lineup.[1]

## Findings

Kyle treats Bash as a simple example of programmable composition. He discusses SDK-style access to MCP tools, dynamic discovery, and filtering results before returning them to the model.[1] This connects [[mcp]] and [[context-engineering]], but he does not recommend code mode by default. The episode supplies no quantitative token-use comparison or broad model-reliability test.[1]

HumanLayer's document-editing use case batches traversal and modifications of a YJS-backed document. Kyle says repeated inference round trips leave time for collaborators to change the document between model decisions.[1] He describes executing many method calls in a single generated program as a principal benefit. The discussion is a PR and architecture walkthrough, not a live execution of the collaborative editing stack.[1]

The reported cloud implementation uses restricted QuickJS bindings rather than exposing real backend YJS objects. Its bindings scope access to a user or session and avoid JavaScript prototype access.[1] That gives [[tool-boundaries]] a concrete capability and tenant boundary. It does not independently verify isolation against hostile code.

The JavaScript implementation uses runtime errors, console output, and an injected SDK description instead of TypeScript compilation.[1] Code mode therefore still needs interface instructions and useful failure feedback. It does not remove documentation or debugging work.

The BAML preview rejects an expression with an incompatible return type and reports missing plugin-interface elements before execution or installation.[1] Those observations support [[verification-gates]] for known contract mismatches. They do not prove semantic correctness, authorization, or freedom from runtime errors. The speakers also discuss partially applied document changes as a risk, so this page does not adopt the README's stronger atomic-edit wording as a verified transaction guarantee.[1][2]

Type checking and sandboxing remain separate protections. The discussion covers execution permissions and credential injection after a request leaves a sandbox, then explicitly distinguishes the proposed in-process approach from fully isolated environments with firewall controls.[1] BAML is an experimental preview here. A reported local compilation timing is not a controlled sandbox-performance benchmark or evidence of a production release.[1]

## Implementation lessons and editorial applicability

Editorial recommendation: adopt code mode for a measured composition or discovery problem, not as a universal replacement for tool calls. Define tenant identity and permitted operations outside generated code. Preserve SDK instructions, logs, and actionable errors. Review resource limits, I/O, credentials, and partial side effects separately from type validation. For [[agent-security]], a compiled program is still untrusted unless its execution permissions are independently controlled.

## Limits

No implementation repository, exploit test, repeatable performance benchmark, or release record was retrieved. HumanLayer's architecture is reported, while selected BAML errors are described live in the transcript.[1] Faster sequential execution does not establish rollback or transactional atomicity. Marketing promises of universal extensibility exceed the recorded evidence.[2] Historical status and medium confidence preserve the distinction between the demonstrated contract checks, reported architecture, and proposed security design.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-01-code-mode-extensible-software/transcript.txt | transcript.txt
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-01-code-mode-extensible-software/README.md | README.md
