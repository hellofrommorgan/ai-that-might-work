---
{
  "id": "aitw-033",
  "title": "No Vibes Allowed: Using CodeLayer to Build CodeLayer",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "episode_date": "2025-11-25",
  "tags": [
    "software-factories",
    "context-engineering",
    "human-approval",
    "tooling",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-11-25-no-vibes-allowed-using-codelayer-to-build-codelayer/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-25-no-vibes-allowed-using-codelayer-to-build-codelayer/README.md",
      "note": "Source [13]; pinned episode notes inspected in full."
    },
    {
      "path": "raw/upstream/2025-11-25-no-vibes-allowed-using-codelayer-to-build-codelayer/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-25-no-vibes-allowed-using-codelayer-to-build-codelayer/meta.md",
      "note": "Source [14]; pinned episode metadata inspected in full."
    },
    {
      "path": "raw/captions/2025-11-25-no-vibes-allowed-using-codelayer-to-build-codelayer.txt",
      "url": "https://www.youtube.com/watch?v=fF3GssyaTcc",
      "note": "Source [15]; recovered automatic captions read completely through 02:22:36; recognition errors remain."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "The hosts report live demonstrations of Obsidian opening and asynchronous titles while debating research scope, phased integration checks, and development-state isolation.",
  "relationships": [
    {
      "target": "software-factories",
      "type": "discusses",
      "evidence": "The recording uses coding agents to implement product changes through research, planning, and implementation.[15]"
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "The hosts compare objective code research with implementation-directed research and phase-local contexts.[15]"
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "Database and UI failures demonstrate why the hosts check intermediate integrations rather than trusting completion claims.[15]"
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "The phased workflow pauses for review, while the smaller Obsidian change uses a less interrupted implementation.[15]"
    }
  ]
}
---

# No Vibes Allowed: Using CodeLayer to Build CodeLayer

## Episode evidence

The November 25, 2025 recording follows Vaibhav driving CodeLayer changes while Dexter supplies codebase knowledge and workflow feedback.[14][15] The complete recovered captions extend the short README with the actual implementation discussion, failures, and final demonstrations.[13][15] They initially propose automatic session titles, opening Markdown in Obsidian, and context-switching summaries. The captions record successful host demonstrations of the first two, not a verified release of three features.[15]

## Findings and speaker claims

The hosts disagree about how much research and planning a feature needs.[15] Dexter prefers research that explains the current code without prematurely choosing an implementation, followed by questions and a phase outline before the full plan.[15] Vaibhav sometimes gives the intended implementation earlier, uses several model runs, and accepts a less constrained process for a small change.[15] The episode records these competing approaches rather than establishing one as empirically superior.[15]

Their strongest shared lesson is that reading generated code or accepting an agent's completion report cannot replace exercising the integration that matters.[15] For titles, they distinguish checking a real Claude CLI invocation from checking daemon events, database writes, and front-end updates.[15] [[verification-gates]] is an editorial classification of this discussion, not a benchmark result.

## Mechanisms

The title design launches background work after creating a session so title generation does not delay launch.[15] The plan uses a separate AI-title column and gives a manually edited title precedence.[15] A disposable model invocation uses Haiku and the user's Claude subscription, with reduced repository context; the hosts correct a plan that mistakenly introduces an API-key dependency.[15]

Implementation proceeds through the model call, database schema, background persistence, event delivery, and UI consumption.[15] At 01:36:08, the empty title column is expected because only the schema phase is complete. At 01:41:14, a new session still lacks an AI title after background integration, so the hosts investigate the task launch. At 01:51:00, they report fixing the missing kickoff and obtaining a title.[15] Another failure has titles in SQLite but missing in the UI. The hosts identify the session-response contract and type-generation path as relevant. Docker-dependent generation is unavailable, so they switch to a backend title fallback. At 02:16:07, they report title display from persisted data and then a streamed update after restart.[15] These are transcript accounts of live checks, not independently rerun tests.

The Obsidian feature separates Markdown-editor preference from the normal code editor, tests the vault requirement, and moves dispatch into the shared editor-opening function rather than duplicating front-end branching.[15] At 01:53:48, the captions record the hosts clicking a generated Markdown file and reporting that it opened in Obsidian.[15] Earlier, a proposed `open -a` approach appears to work for one host but fails for the other, so they retain the vault requirement.[15]

## Limits

The working repository is private, and this archive contains no authored implementation files, tests, or independently inspectable pull-request diff for either feature.[13][15] Success here means the hosts' narrated demonstrations. This review did not visually inspect the recording, execute the code, verify a pull request, or establish production deployment. Dexter says the title implementation still needs cleanup to match the OpenAPI pattern.[15] The proposed context-switching summary remains unimplemented here.[15] The hosts discuss reusing the title change's diff for it, but do not demonstrate that third feature. Their claims about light-mode reading, model context limits, and research quality are not measured findings in this recording.[15] Development checks also encounter shared production versus experimental database state, missing worktree environment configuration, and a credential exposure the hosts report revoking.[15] No credential value is reproduced in this page.

## Editorial applicability

Recommendation: use this episode to compare [[context-engineering]] practices within [[software-factories]], especially when a feature crosses model calls, persistence, and UI events. Define independently runnable checks for each uncertain integration and isolate development state before testing. Preserve the distinction between an observed demo, a reviewed patch, and a shipped release. The small Obsidian change also cautions against requiring the same planning ceremony for every task.

## Sources

[13] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-25-no-vibes-allowed-using-codelayer-to-build-codelayer/README.md — aitw-033 README.md
[14] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-25-no-vibes-allowed-using-codelayer-to-build-codelayer/meta.md — aitw-033 meta.md
[15] https://www.youtube.com/watch?v=fF3GssyaTcc — aitw-033 2025-11-25-no-vibes-allowed-using-codelayer-to-build-codelayer.txt