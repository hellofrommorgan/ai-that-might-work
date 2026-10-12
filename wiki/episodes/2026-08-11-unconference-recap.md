---
{
  "id": "aitw-069",
  "title": "Unconference RECAP",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "software-factories",
    "evals",
    "context-engineering",
    "observability",
    "human-approval",
    "memory",
    "durable-agents"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-08-11-unconference-recap/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-11-unconference-recap/README.md",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2026-08-11-unconference-recap/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-11-unconference-recap/meta.md",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2026-08-11-unconference-recap/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-11-unconference-recap/transcript.txt",
      "note": "Pinned captured source reviewed for this episode."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "A transcript-backed recap of skill evals, review loops, and collaborative planning, with participant anecdotes and sync limits kept explicit.",
  "relationships": [
    {
      "target": "software-factories",
      "type": "discusses",
      "evidence": "The hosts separate planning and implementation and discuss review and improvement loops.[41]"
    },
    {
      "target": "evals",
      "type": "supports",
      "evidence": "At 21:17, Dex proposes reusing a successful plan while changing one skill.[41]"
    },
    {
      "target": "verification-gates",
      "type": "discusses",
      "evidence": "The hosts discuss deterministic linters, compiler feedback, and review before human inspection.[41]"
    },
    {
      "target": "workflow-state",
      "type": "discusses",
      "evidence": "The document-sync discussion identifies hooks, watchers, and a remaining race condition.[41]"
    },
    {
      "target": "memory-systems",
      "type": "discusses",
      "evidence": "Editorial classification. Shared planning files supply task context but are not a proven long-term memory system."
    },
    {
      "target": "human-approval",
      "type": "supports",
      "evidence": "Editorial classification. Review loops improve the material presented to humans rather than establishing safe auto-merge."
    },
    {
      "target": "durable-agents",
      "type": "contrasts-with",
      "evidence": "Editorial classification. Document sync and history do not establish crash recovery or conflict-free workflow execution."
    }
  ]
}
---

# Unconference recap

## Synopsis

The August 11, 2026 episode recaps the August 8 unconference through Dex and Vaibhav's accounts of its discussions.[40][38][41] They describe varied coding workflows, skill evaluations, review loops, and shared planning documents.[41] The transcript is primary evidence of what the hosts reported, not direct access to every attendee's talk or implementation.

## Findings

Around 07:50 through 10:48, the hosts explain the event's attribution restrictions and say attendees still differ in process and revise their methods often.[41] Dex recounts one Rust team's roughly seventy deterministic linters, added when new anti-patterns appear rather than only updating agent instructions.[41] He also describes natural-language checks with cheaper models as another tradeoff.[41] Those are anecdotes, not independently measured comparisons of linter accuracy or cost.

At 19:29 through 21:26, Vaibhav separates planning from implementation in a [[software-factories]] workflow.[41] Dex suggests taking a plan known to have worked, changing one skill, and checking whether the resulting implementation still works.[41] That yields a concrete [[evals]] question with fewer changing inputs than evaluating an entire long task. Vaibhav's statement that implementation is solved remains his framing, not a conclusion established by the episode.

The hosts report widespread review loops before a human sees generated code, but Dex explicitly rejects treating "adversarial" as a word that fixes correctness.[41] Later, Vaibhav proposes reviewing against a concrete constraint such as performance, while Dex discusses compiler and browser feedback.[41] This links [[verification-gates]] to observable behavior rather than a generic review instruction.

Around 42:12 through 47:31, Dex describes keeping short-lived plans outside Git and syncing local files to an API and web UI.[41] Hooks upload contents, watchers copy changes back to the filesystem, and version history supports review.[41] He also acknowledges an unhandled race condition and says their approach does not use CRDTs to resolve every conflict.[41] That limitation is part of the design evidence, not an incidental omission.

## Implementation lessons

Editorial recommendation. Evaluate a skill with a fixed plan, environment, and acceptance tests, and then change one input at a time. This follows the hosts' proposed skill-test method without treating the overall factory as solved.[41] Retain actual outputs and review findings so [[observability]] can explain regressions.

Editorial recommendation. Distinguish shared documents from reliable shared state. A file sync can expose current information to agents while still allowing concurrent edits to overwrite one another. For [[workflow-state]] and [[memory-systems]], define document ownership, conflict behavior, and when an edit interrupts or waits. The hosts explicitly discuss that timing problem around 48:07.[41]

## Limits

No unconference participant inventory, linter source, skill experiment, or multi-agent sync test was captured in this entry. Do not extend reported attendee agreement to all engineers. Claims about reasoning-effort changes invalidating caches are discussed using an early prompt token example, not validated across providers.[41] The compilation did not reproduce that behavior. Dex's large-PR example is an account of splitting work for review, not evidence that every planned PR had landed.[41]

## Editorial applicability

Use the episode to compare verification and collaboration choices for [[autonomous-agents]], with [[human-approval]] as an explicit review stage. It relates to [[context-engineering]] through changing plans and shared files, and to [[durable-agents]] only as a design question. File availability and version history do not establish crash recovery, conflict-free updates, or safe unattended merging.

## Sources

[38] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-11-unconference-recap/README.md | aitw-069 README.md
[40] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-11-unconference-recap/meta.md | aitw-069 meta.md
[41] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-11-unconference-recap/transcript.txt | aitw-069 transcript.txt
