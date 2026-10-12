---
{
  "id": "aitw-063",
  "title": "Software Factory for Agent Tools",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": ["software-factories", "observability", "evals", "human-approval", "context-engineering"],
  "sources": [
    {
      "path": "raw/upstream/2026-06-23-software-factory-for-agent-tools/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-23-software-factory-for-agent-tools/README.md"
    },
    {
      "path": "raw/upstream/2026-06-23-software-factory-for-agent-tools/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-23-software-factory-for-agent-tools/meta.md"
    },
    {
      "path": "raw/upstream/2026-06-23-software-factory-for-agent-tools/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-23-software-factory-for-agent-tools/transcript.txt"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "A transcript-backed account of agents exercising BAML, deduplicating findings into issues, and proposing fixes through bounded review loops with human approval. Implementation and performance claims remain speaker reports.",
  "relationships": [
    {"target": "software-factories", "type": "supports", "evidence": "The described system composes challenge, issue-redraft, and PR-repair loops rather than one autonomous process.[3]"},
    {"target": "observability", "type": "discusses", "evidence": "Run transcripts, linked evidence, timestamps, and issue history support diagnosis and review.[3]"},
    {"target": "human-approval", "type": "supports", "evidence": "Humans approve problem framing and retain the merge decision even after checks pass.[3]"},
    {"target": "workflow-state", "type": "discusses", "evidence": "The speakers describe issue labels, ownership, bounded retries, and separate ready-to-merge and needs-human states.[3]"},
    {"target": "evals", "type": "discusses", "evidence": "The arena compares skill variants on shared tasks using cost, turns, success, and issue counts.[3]"}
  ]
}
---

# Software Factory for Agent Tools

## Synopsis

The June 23, 2026 episode documents an internal feedback system for BAML language development.[2][3]
Its advertised goal is a persistent loop that tests new language features through coding agents.[1]
The discussion makes that scope more concrete. Agents attempt coding challenges, another agent analyzes their chat logs, and deduplicated findings become issues that humans can approve for repair.[3]
This is evidence for [[software-factories]] built from separate work loops, not unattended ownership of the whole release process.[3]

## Supported findings

At 18:09 to 23:43, the speakers describe challenges supplied through Slack or generated tasks, followed by implementation attempts and a separate analysis step.[3]
The analysis produces a report called a trophy that records successful behavior as well as bugs and inefficiencies.[3]
Warm starts supply the BAML skill, while cold starts test whether the agent can discover and install it.[3]
Deduplication attaches additional chat-log evidence to an existing issue instead of filing the same problem repeatedly.[3]

The issue workflow reserves problem definition for human review.[3]
A reviewer can comment, request a redraft, and distinguish a language problem from a documentation or skill problem.[3]
During the session, the speakers revisit a ticket after feedback that its remedy belongs in `BAML describe`, rather than the skill.[3]
This connects [[human-approval]] to deciding what work should happen, before any code review begins.[3]

The repair loop delegates implementation to Cursor agents and responds to GitHub checks, CodeRabbit comments, and team feedback through further agent runs.[3]
The speakers say they moved test execution to GitHub CI rather than requiring the initial sandbox run to finish local tests.[3]
They retain a human merge decision and distinguish ready-to-merge work from failed work that needs intervention.[3]
Retry limits stop repeated repair attempts, which makes [[workflow-state]] part of the design rather than an incidental queue.[3]

The negative-number CLI parsing example illustrates the system's intended discovery role.[3]
Vaibhav reports initially suspecting a hallucination, then reproducing the issue.[3]
Linked transcripts and timestamps make those findings inspectable, a concrete connection to [[observability]].[3]
Separately, the arena runs shared tasks against different skill versions and tracks cost, turns, success, and issue counts.[3]
The speakers report that a short skill worked best in their setting because `BAML describe` supplied runtime detail.[3]
That is a local [[evals]] result, not evidence that shorter documentation always wins.[3]

## Implementation lessons

These are editorial recommendations, not additional episode findings.

Start with one bounded loop, such as issue redrafting. Preserve the original run evidence when consolidating findings. Give every issue an owner, a reviewable proposed remedy, and an explicit transition that permits implementation. Keep failed retries separate from code awaiting approval. Compare documentation variants on the same tasks before adopting a length rule. Use issue history to identify recurring framing errors rather than expanding prompts after every isolated failure.

## Limits

The captured episode directory contains README, metadata, email, and transcript files, but no authored implementation files. The transcript describes merged fixes and shorter CI test times without supplying inspectable PRs, run logs, or a controlled timing comparison.[3]
Those reports do not establish an independently verified repair rate or speedup. The application link was not ready for public distribution at the end of the discussion.[3]
The capture therefore supports workflow analysis, not a reproducible deployment guide.

## Editorial applicability

Apply these lessons when agents can exercise a product repeatedly and failures can produce concrete reproductions. Human review earns its place where correctness checks cannot decide product semantics. Do not extrapolate this small-bug repair workflow to unsupervised architectural changes or automatic merges.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-23-software-factory-for-agent-tools/README.md — Software Factory for Agent Tools README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-23-software-factory-for-agent-tools/meta.md — Software Factory for Agent Tools meta.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-23-software-factory-for-agent-tools/transcript.txt — Software Factory for Agent Tools transcript.txt
