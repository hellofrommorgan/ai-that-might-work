---
{
  "id": "aitw-027",
  "title": "No Vibes Allowed - Live Coding with AI Agents",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "context-engineering",
    "human-approval",
    "tooling",
    "software-factories"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-10-14-no-vibes-allowed/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-14-no-vibes-allowed/README.md"
    },
    {
      "path": "raw/upstream/2025-10-14-no-vibes-allowed/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-14-no-vibes-allowed/meta.md"
    },
    {
      "path": "raw/captions/2025-10-14-no-vibes-allowed.txt",
      "url": "https://youtu.be/zNZs19fIDHk",
      "note": "Recovered English YouTube captions; full captured file traversed in bounded chunks. Automatic captions may mistranscribe names and code."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Human-reviewed specifications and phased coding implement basic BAML timeout behavior; recovered captions distinguish reported partial completion from the full planned feature.",
  "relationships": [
    {
      "target": "context-engineering",
      "type": "implements",
      "evidence": "[27] Research and plan documents seed fresh agent sessions."
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "[27] Parser checks, compilation, SDK tests, and explicit manual validation."
    },
    {
      "target": "software-factories",
      "type": "discusses",
      "evidence": "Editorial classification of phased AI-assisted engineering, not a claim of unattended operation."
    },
    {
      "target": "aitw-051",
      "type": "discusses",
      "evidence": "Editorial archive connection to later human-guided compiler-feature design."
    }
  ]
}
---

# No Vibes Allowed - Live Coding with AI Agents

## Episode evidence

The October 14, 2025 session has recovered captions and authored notes, but no captured implementation source files in its episode directory.[26][27]
Vaibhav and Dex work on configurable BAML HTTP timeouts using a specification, codebase research, a reviewed implementation plan, and staged coding.[27]
The transcript is more precise about scope than the README's broad description of comprehensive timeout support.[24][27]

## Findings and speaker claims

They begin with desired developer-facing documentation and refine which settings belong to direct HTTP clients versus composite retry or fallback clients.[27]
Connection and request timeouts apply to basic requests; idle timeout and time to first token require separate streaming handling.[27]
Codebase familiarity matters during review: Vaibhav redirects the research toward the streaming orchestrator and away from unrelated tracing and publishing timeouts.[27]

The plan separates parsing and validation, error definitions, basic HTTP behavior, streaming, composite clients, integration tests, and runtime configuration.[24][27]
The speakers revise the plan as they learn, insert a Python end-to-end test phase before expanding the feature, and discuss the errors that retry and fallback behavior should consume.[27]
Their speed comparisons and estimates of conventional engineering time remain self-reports, not a controlled productivity study.[24]

## Mechanisms in the demonstrated workflow

Research documents preserve relevant files, existing patterns, and test commands for the next agent.[27]
Fresh sessions receive the refined specification and plan rather than all the exploratory history.[27]
They correct unknown-field validation and defaults in the plan before asking agents to continue implementation.[27]
This is evidence for [[context-engineering]] and [[verification-gates]] as engineering practices, not a universal numeric context-window threshold.

Compilation and parser tests provide different checks from exercising the Python SDK.[27]
Near the end, they rebuild Python bindings, run timeout tests, and distinguish a content-related assertion failure from the timeout behavior being exercised.[27]
Vaibhav says they should inspect and rerun serious tests themselves rather than accept the coding agent's success statement.[27]
The human reviewer remains responsible for deciding whether the evidence is sufficient.

## Limits and verification boundary

The README itself lists completed work through phase 3B, despite also listing streaming and composite timeouts in the overall feature description.[24]
The closing captions confirm compilation and basic Python exception handling, while explicitly leaving possible bugs and final manual review open.[27]
They do not establish that every planned timeout category shipped during the recording. The captured directory contains no Rust patch, SDK implementation, test output, or plan files from which this compiler could independently reproduce the result. Automatic captions also distort command and identifier spellings.

## Editorial applicability

Recommendation: use independently verifiable phases and review the user contract before authorizing code changes. Save the exact test commands and results with each phase, then require separate evidence for streaming and composite-client behavior. This supports an editorial connection to [[software-factories]], but the session is human-directed feature work, not an unattended factory. [[aitw-051]] is a later archive connection for language-feature design and testing. Do not promote the feature checklist or productivity estimates into verified implementation outcomes.

## Sources

[24] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-14-no-vibes-allowed/README.md — aitw-027 README.md
[26] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-14-no-vibes-allowed/meta.md — aitw-027 meta.md
[27] https://youtu.be/zNZs19fIDHk — aitw-027 2025-10-14-no-vibes-allowed.txt
