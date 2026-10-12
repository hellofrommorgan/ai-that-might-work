---
{
  "id": "aitw-044",
  "title": "Agentic Backpressure Deep Dive",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "autonomous-agents",
    "context-engineering",
    "tooling",
    "security",
    "observability",
    "structured-output"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/transcript.txt"
    },
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/00c-collect-and-check.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/00c-collect-and-check.ts"
    },
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/01-hello-world.test.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/01-hello-world.test.ts"
    },
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/02-wrong-assumptions.test.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/02-wrong-assumptions.test.ts"
    },
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/02b-the-fix.test.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/02b-the-fix.test.ts"
    },
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/04-structured-output.test.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/04-structured-output.test.ts"
    },
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/05-hooks-and-side-effects.test.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/05-hooks-and-side-effects.test.ts"
    },
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/README.md"
    },
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/meta.md"
    }
  ],
  "confidence": "high",
  "status": "historical",
  "summary": "Executable learning tests check external SDK assumptions before planning and implementation, with deterministic feedback and explicit limits on what those checks establish.",
  "relationships": [
    {
      "target": "verification-gates",
      "type": "discusses",
      "evidence": "[17]"
    },
    {
      "target": "tool-boundaries",
      "type": "discusses",
      "evidence": "[20][21]"
    },
    {
      "target": "agent-security",
      "type": "discusses",
      "evidence": "Editorial classification of restricted-tool and hook behavior tests; not a sandbox guarantee."
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "[17]"
    },
    {
      "target": "aitw-017",
      "type": "depends-on",
      "evidence": "[17] explicitly names the August 5 advanced context-engineering workflow."
    }
  ]
}
---

# Agentic backpressure deep dive

## Episode evidence

The February 10, 2026 session adds executable learning tests to a research, plan, and implement workflow.[25][17]
The README contains a short introduction and empty highlights, so the complete committed transcript and authored TypeScript examples carry the technical evidence.[24][17]
The speakers ask how to check assumptions about external systems before those assumptions spread through a plan and implementation.[17]

## Findings and mechanisms

Dex's central example is the Claude Agent SDK, whose TypeScript interface wraps a CLI and other behavior the application does not control.[17]
Reading code and documentation can help, but may leave an incorrect interpretation of an option.[17]
Learning tests turn the relevant interpretation into an executable question, with logs and assertions that the model can inspect.[17]

The examples progress from collecting event types, tool lists, session identifiers, and a final result to assertions in a test framework.[18][19]
`01-hello-world.test.ts` checks for a `system:init` event first, an assistant event somewhere in the stream, and a successful result last.[19]
Those are captured test expectations, not promises about every later SDK version.

The tool-restriction example intentionally asserts the naive expectation that `allowedTools` removes tools not listed.[20]
The companion correction uses `disallowedTools` and checks that write-capable tools disappear while read tools remain.[21]
This supports a concrete lesson about testing the meaning of an API field. It does not prove an application is fully read-only or sandboxed, since the examples only establish selected tool-list behavior.[20][21]

Other tests check data and monitoring boundaries. The structured-output example converts a Zod schema to JSON Schema, parses the returned object, and resumes a session with plaintext output.[22]
The hooks example records tool inputs and responses, blocks selected paths, and asserts that an injected `systemMessage` does not appear as a separate query-stream event.[23]
It therefore recommends logging that information in the hook itself.[23]

During the live session, Dex asks a coding agent to read newer SDK documentation and generate learning tests.[17]
The hosts report seven passing tests, then inspect updated findings about stream shape and early errors.[17]
This page records that report without treating it as a fresh execution. The broader backpressure proposal gives the model observable feedback through compilers, type checkers, tests, CLI output, or stop hooks before a human reviews the remaining questions.[17]

Vaibhav distinguishes this from a type-system architecture problem that still requires design judgment.[17]
The hosts also discuss dependency diagrams and special review for files that define architectural constraints.[17]
Deterministic checks are useful because their output is less sensitive to a leading reviewer prompt, but humans still choose the contracts and exceptions.[17]

## Limits

The complete transcript ends at 56:01 and includes both support for learning tests and cautions against applying maximal planning everywhere.[17]
Tests around external APIs may cost money, change with dependency versions, or miss untested behavior. The deliberately wrong test is teaching material, not a defect silently repaired here.[20]
This compilation did not run SDK calls or validate current provider behavior.

## Editorial applicability

Recommendation: place [[verification-gates]] at risky [[tool-boundaries]], before dependent implementation begins. Treat [[agent-security]] checks as behavior-specific evidence, not blanket safety claims. Keep expensive learning tests separate from routine unit tests and rerun them when a dependency contract changes. [[context-engineering]] benefits when verified observations replace assumptions in research documents. [[aitw-017]] is explicitly named in the transcript as the earlier context-engineering workflow this extends.[17]

## Sources

[17] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/transcript.txt - Agentic Backpressure Deep Dive / transcript.txt
[18] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/00c-collect-and-check.ts - Agentic Backpressure Deep Dive / 00c-collect-and-check.ts
[19] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/01-hello-world.test.ts - Agentic Backpressure Deep Dive / 01-hello-world.test.ts
[20] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/02-wrong-assumptions.test.ts - Agentic Backpressure Deep Dive / 02-wrong-assumptions.test.ts
[21] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/02b-the-fix.test.ts - Agentic Backpressure Deep Dive / 02b-the-fix.test.ts
[22] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/04-structured-output.test.ts - Agentic Backpressure Deep Dive / 04-structured-output.test.ts
[23] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/05-hooks-and-side-effects.test.ts - Agentic Backpressure Deep Dive / 05-hooks-and-side-effects.test.ts
[24] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/README.md - Agentic Backpressure Deep Dive / README.md
[25] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/meta.md - Agentic Backpressure Deep Dive / meta.md
