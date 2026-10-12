---
{
  "id": "aitw-073",
  "title": "Software Factories: Hands on with Real Builders",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": ["software-factories", "autonomous-agents", "evals", "human-approval", "context-engineering", "tooling", "product-engineering"],
  "sources": [
    {
      "path": "raw/upstream/2026-09-08-hands-on-software-factories/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-08-hands-on-software-factories/transcript.txt",
      "note": "Committed episode transcript; primary evidence for the discussion."
    },
    {
      "path": "raw/upstream/2026-09-08-hands-on-software-factories/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-08-hands-on-software-factories/README.md",
      "note": "Episode overview and editorial highlights."
    },
    {
      "path": "raw/upstream/2026-09-08-hands-on-software-factories/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-08-hands-on-software-factories/meta.md",
      "note": "Episode identity and publication event metadata."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "Tyler Brown and Cole Murray discuss declarative planning, verification, failure-driven process improvements, reproducible development environments, and scoped participation in software factories.",
  "relationships": [
    {"target": "software-factories", "type": "discusses", "evidence": "[1] Tyler describes Bloom Text's planning, execution, review, and weekly improvement process."},
    {"target": "autonomous-agents", "type": "discusses", "evidence": "[1] Cole discusses background-agent sessions and scheduled automation."},
    {"target": "verification-gates", "type": "supports", "evidence": "Editorial classification of the transcript's context-dependent verification and retained human review [1]."},
    {"target": "human-approval", "type": "discusses", "evidence": "[1] Tyler reports human review at the end of every feature or pull request."},
    {"target": "context-engineering", "type": "supports", "evidence": "Editorial classification of providing customer transcripts, Sentry, and PostHog context to debugging agents [1]."}
  ]
}
---

# Software Factories: Hands on with Real Builders

## Synopsis

This September 8, 2026 episode brings Tyler Brown and Cole Murray into a discussion with Dex and Vaibhav about operating [[software-factories]].[1][2][3] Brown describes Bloom Text, a healthcare communication product built by him and his co-founder.[1] Murray maintains Open Inspect, an open-source system for running software-factory agents in an organization's own infrastructure.[1] The discussion treats [[autonomous-agents]] as part of an engineering process that still needs understandable plans, verification, and accountable human decisions.[1]

## Findings

Brown says stronger coding models increased his need for checks around long-running work.[1] His team moved toward declarative plans that describe the intended end state and leave execution details to the agent.[1] Planning and human understanding have become harder constraints than producing code, in his account.[1]

The team's loop separates planning, execution, and review.[1] Brown describes planning as still fairly ad hoc, while agents handle much of execution.[1] He says humans review each feature or pull request in this loop.[1] Problems produce postmortems and GitHub issues, which the team reviews weekly to improve the agent process.[1] This is evidence of a reported feedback mechanism, not a measured guarantee that each iteration improves quality.

Brown also describes an orchestrator chat that manages several planning and execution sessions.[1] Customer notes and support conversations supply work; Linear coordinates issues, while Sentry and PostHog provide debugging context.[1] The orchestrator surfaces plans and prototypes for human review rather than eliminating that review.[1] Editorially, this connects [[context-engineering]] to the information agents need to diagnose and verify changes.

Murray argues that launching sessions and recording agent activity are easier than preparing an environment where agents can run and test the application.[1] Internal services, multiple repositories, and authentication complicate that environment, according to the speakers.[1] Murray describes prebuilt environments and test login bypasses as ways to make verification possible.[1] These are reported approaches, not tested instructions for changing production authentication.

Murray recommends starting product managers on small bug fixes, improving documentation and checks when early pull requests fail, and expanding scope as their work becomes trustworthy.[1] He separates exploratory prototypes from changes expected to reach production.[1]

## Implementation lessons

The episode connects [[verification-gates]] to the work being performed rather than to a universal test suite.[1] Murray says checks and review vary with the task and regulatory context.[1] Brown wants agents to use verifiers repeatedly, with code review handling what cannot be verified.[1] His described feature loop retains [[human-approval]], but the speakers do not prescribe identical review requirements for every part of a system.[1]

## Limits

The transcript records practitioner accounts and discussion rather than a controlled comparison. Revenue, deployment scale, and productivity statements are not independently verified here. No agent system was run for this page, and spoken descriptions cannot establish the contents of a shared screen or the behavior of an implementation.

## Editorial applicability

Editorial recommendation: establish a runnable test environment before expanding concurrent work. Use explicit plan acceptance, task-specific checks, and a human reviewer for an initial workflow. Keep test authentication substitutes confined to nonproduction environments. Record failed runs as process changes that can be tested. Start new contributors with bounded fixes. These recommendations interpret the discussion; the episode does not prove that one workflow works everywhere.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-08-hands-on-software-factories/transcript.txt
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-08-hands-on-software-factories/README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-08-hands-on-software-factories/meta.md
