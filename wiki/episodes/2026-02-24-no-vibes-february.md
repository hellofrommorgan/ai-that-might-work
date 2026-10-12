---
{
  "id": "aitw-046",
  "title": "No Vibes Allowed February",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "context-engineering",
    "human-approval",
    "durable-agents",
    "product-engineering",
    "software-factories",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-02-24-no-vibes-february/email.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-24-no-vibes-february/email.md",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2026-02-24-no-vibes-february/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-24-no-vibes-february/meta.md",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2026-02-24-no-vibes-february/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-24-no-vibes-february/transcript.txt",
      "note": "Pinned captured source reviewed for this episode."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "A design and learning-test session for queued agent messages that explicitly ends before the feature ships.",
  "relationships": [
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "The hosts review research, design choices, existing patterns, and implementation sequencing before writing the feature.[33]"
    },
    {
      "target": "verification-gates",
      "type": "discusses",
      "evidence": "A real Claude Agent SDK learning test informs design decisions at 08:34 and 20:08.[33]"
    },
    {
      "target": "workflow-state",
      "type": "discusses",
      "evidence": "The queue, continue, and interrupt API discussion centralizes the decision in backend session state.[33]"
    },
    {
      "target": "human-approval",
      "type": "supports",
      "evidence": "Editorial classification. The design discussion keeps architectural choices with engineers rather than treating an generated plan as approval."
    },
    {
      "target": "software-factories",
      "type": "supports",
      "evidence": "Editorial classification. Vertical implementation slices provide earlier observable checks, but completion is not shown."
    },
    {
      "target": "durable-agents",
      "type": "discusses",
      "evidence": "Editorial classification. Message lifecycle and queue storage are relevant, but restart durability is not established."
    }
  ]
}
---

# No vibes allowed February

## Synopsis

The February 24, 2026 session designs message queuing for Riptide, the HumanLayer workspace, around the Claude Agent SDK.[32][33] The desired behavior lets a user add a follow-up while work continues, with interruption still available as a separate action.[33] The recording ends before the feature is implemented or shipped, despite a follow-up email describing it as built.[33][31]

## Findings

Dex starts with research and a design discussion, then asks an agent for a learning test against the real SDK.[33] Around 08:34, he requests a short Bash sleep followed immediately by a queued message, with observed output used to update the design.[33] At 20:08, he reports that the resulting output shows how the internal state machine behaves.[33] The transcript supports the observed workflow and his report, but the test source and output are not separately captured in this entry.

The hosts distinguish code research, documentation research, and experiments that establish behavior.[33] Dex warns that a misunderstood SDK assumption can surface late in implementation and force earlier decisions to be revisited.[33] This links [[context-engineering]] to [[verification-gates]] through empirical behavior checks rather than document length.

The design discussion exposes real choices. Dex rejects a JSONB array for queued messages because atomic updates would be difficult, compares reusing conversation events with a separate table, and eventually chooses the latter.[33] The endpoint discussion then moves away from explicit queue and continue errors toward a single send behavior with an interruption preference, leaving backend state to determine the action.[33] Those are design decisions discussed live, not verified behavior of a published endpoint.

Around 43:32 through 46:35, Dex changes the proposed implementation order so a UI action can first create an inspectable database row, before wiring delivery to the SDK.[33] The point of vertical planning is an observable checkpoint through a useful part of the system, instead of completing all database, service, and frontend layers without a testable result.[33]

## Implementation lessons

Editorial recommendation. Test uncertain dependencies before committing to the feature design. A minimal real-SDK experiment can answer a narrower question than an implementation branch. Keep the experiment's assertions, observed messages, SDK version, and timing assumptions available for review. This compilation did not retrieve those separate artifacts.

Editorial recommendation. Make [[workflow-state]] and message lifecycle explicit, then centralize transition logic in the backend. A frontend's state may be stale when a request arrives. The hosts' discussion addresses that mismatch by separating user intent from the server's choice of queue or continue.[33] Preserve an explicit interruption option rather than interpreting every new message as cancellation.

## Limits

At 47:58, Dex says they will not finish that day, and at 51:52 he apologizes that they did not get to the feature.[33] The email's completion claim is therefore not used as evidence of shipping.[31][33] Riptide is described as not open source during the session.[33] This compilation cannot inspect its private implementation, prove FIFO delivery, or establish restart-safe [[durable-agents]]. Vaibhav's separate large-refactor anecdote includes later review fixes and multiple commits, so it does not demonstrate error-free one-shot coding.[33]

## Editorial applicability

Use the episode as evidence for design-stage [[human-approval]], dependency probes, and verifiable implementation slices. [[software-factories]] should inherit that distinction between discussed architecture and completed work. The transcript supports a process for reducing surprises, not a measured speedup or a guarantee that queued messages survive failures.

## Sources

[31] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-24-no-vibes-february/email.md | aitw-046 email.md
[32] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-24-no-vibes-february/meta.md | aitw-046 meta.md
[33] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-24-no-vibes-february/transcript.txt | aitw-046 transcript.txt
