---
{
  "id": "aitw-032",
  "title": "Building an Animation Pipeline",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "software-factories",
    "tooling",
    "context-engineering",
    "human-approval",
    "multimodal",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-11-18-building-an-animation-pipeline/transcript.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-18-building-an-animation-pipeline/transcript.md"
    },
    {
      "path": "raw/upstream/2025-11-18-building-an-animation-pipeline/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-18-building-an-animation-pipeline/README.md"
    },
    {
      "path": "raw/upstream/2025-11-18-building-an-animation-pipeline/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-18-building-an-animation-pipeline/meta.md"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "An existing Excalidraw export-and-upload workflow succeeds in the recording, while a rushed semantic-ordering extension misses the requested model interaction.",
  "relationships": [
    {
      "target": "software-factories",
      "type": "discusses",
      "evidence": "Editorial classification of composed authoring and publication tools, not a production autonomy claim."
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "[14] review before upload."
    },
    {
      "target": "tool-boundaries",
      "type": "discusses",
      "evidence": "[14] programmatic JSON transformation boundary."
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "[14] compact element summaries."
    },
    {
      "target": "verification-gates",
      "type": "discusses",
      "evidence": "[14] tests requested within phases."
    },
    {
      "target": "aitw-004",
      "type": "discusses",
      "evidence": "[14] explicitly references Twelve Factor Agents."
    }
  ]
}
---

# Building an animation pipeline

## Episode evidence

The November 18, 2025 recording follows Dex's existing Excalidraw-to-video workflow, then attempts to extend it with semantic animation ordering.[16][14]
The committed transcript records a WebM export, a review prompt, a subsequent upload report, and insertion into presentation slides.[14]
These are episode observations, not independent verification of a published upload. The captured episode directory contains README, metadata, and transcript, but no authored exporter or slash-command implementation.[15][16]

## Findings and mechanisms

The initial diagram explains the show's email and episode-metadata process.[14]
It is example drawing content, not the animation system itself.[14]
Dex exports the Excalidraw drawing as JSON, then uses Excalidraw Animate to draw elements according to recorded timing information and record a WebM.[14]
His fork adds a browser-driven export path and command-line controls, including speed.[14]
He reports a font-loading issue, so the successful export is not evidence that visual fidelity is solved.[14]

Claude Code coordinates tools and file paths.[14]
It runs generation, reports the output location, asks for review, and later uploads after the user requests it.[14]
Vaibhav asks why this sequence is not a shell script.[14]
Dex's answer concerns flexibility and convenience: the model had built the tools, knows their syntax, and can interpret an instruction such as making the animation slower without the user carrying intermediate paths between commands.[14][15]
The discussion leaves deterministic scripting as a viable alternative.[14]
It does not show a comparative cost or reliability study.

The extension changes the problem from executing an existing sequence to manipulating drawing semantics.[14]
A manual cut-and-paste experiment changes element timestamps so blue elements appear first.[14]
For the model-driven version, the hosts discuss compact Markdown summaries and `jq` queries rather than feeding a large JSON file into the context window.[14]
Dex states the boundary explicitly: programs should summarize and write JSON, while the model reasons about the summarized elements and desired order.[14]

The plan narrows scope by excluding group handling, asks for tests within each phase, and includes human questions before implementation.[14]
Despite the requested plan structure, the generated work later uses a regex to interpret movement instructions.[14]
The hosts say it missed the intended model interaction and suggest stopping, iterating, or rebuilding the plan.[14]
The initial export workflow and the unsuccessful semantic-ordering extension must therefore be recorded separately.

A later compiler-tooling discussion describes color-coded syntax-tree differences, reused nodes, snapshot files, and new snapshots that expose changed behavior.[14]
These examples support the hosts' broader claim that tools can reduce review effort, but their implementation is outside the captured episode directory.

## Limits

The transcript ends during the closing discussion at 53:52, so the captured ending is incomplete.[14]
No source code here permits reproduction of the private upload tools or forked exporter. The rushed extension also skipped substantial plan review.[14]
Personal estimates about parallel-task capacity and model behavior are anecdotes, not measurements. This compilation did not run an export.

## Editorial applicability

Recommendation: classify the workflow under [[software-factories]] only as an example of composing authored tools, not an autonomous production factory. Preserve [[human-approval]] before publication and [[tool-boundaries]] around file transformation. Use [[context-engineering]] for compact element descriptions, and keep [[verification-gates]] inside each implementation phase. The transcript's reference to [[aitw-004]] connects natural-language instructions to structured tool inputs, not to a claim that every animation operation needs an LLM.[14]

## Sources

[14] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-18-building-an-animation-pipeline/transcript.md - Building an Animation Pipeline / transcript.md
[15] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-18-building-an-animation-pipeline/README.md - Building an Animation Pipeline / README.md
[16] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-18-building-an-animation-pipeline/meta.md - Building an Animation Pipeline / meta.md
