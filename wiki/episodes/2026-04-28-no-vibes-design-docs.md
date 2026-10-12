---
{
  "id": "aitw-055",
  "title": "No Vibes Allowed - Building Design Docs with AI",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "software-factories",
    "context-engineering",
    "human-approval",
    "tooling",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-04-28-no-vibes-design-docs/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-28-no-vibes-design-docs/transcript.txt"
    },
    {
      "path": "raw/upstream/2026-04-28-no-vibes-design-docs/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-28-no-vibes-design-docs/README.md"
    },
    {
      "path": "raw/upstream/2026-04-28-no-vibes-design-docs/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-28-no-vibes-design-docs/meta.md"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "A reviewable BEP workflow supports a still-proposed BAML concurrency design, separating explicit decisions, versions, prior art, and non-goals from finished implementation.",
  "relationships": [
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "[26]"
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "Editorial classification of draft-to-proposed review expectations in [26]."
    },
    {
      "target": "workflow-state",
      "type": "discusses",
      "evidence": "[26] proposal states and versions."
    },
    {
      "target": "software-factories",
      "type": "discusses",
      "evidence": "Editorial classification of specification and internal review tools."
    },
    {
      "target": "aitw-044",
      "type": "contrasts-with",
      "evidence": "Editorial companion: executable external-contract checks differ from design judgment."
    }
  ]
}
---

# No vibes allowed: building design docs with AI

## Episode evidence

On April 28, 2026, Vaibhav and Kevin Gregory examine design-document tooling and a work-in-progress threading proposal for BAML.[28][26]
The complete committed transcript covers the review dashboard, local Markdown synchronization, proposal rewriting, concurrency semantics, and questions after the main discussion.[26]
The README summarizes these topics, but the captured directory contains no authored dashboard, synchronization CLI, or concurrency implementation.[27]

## Findings and mechanisms

The first mechanism is making proposals reviewable by the team. Vaibhav demonstrates BAML Enhancement Proposals, or BEPs, with comments, versions, states, and Slack threads rather than relying on scattered documents.[26]
Moving a draft to proposed carries a human expectation that the author has done enough work for others to read it.[26]
Notification and review remain team practices, not proof that every design question has been resolved.[26]

The agent-facing side exports Markdown and proposal context to local files.[26]
A Python CLI and a coding-agent skill support pulling updates and inspecting differences, so a person can review in a web interface while the agent edits Markdown.[26]
Vaibhav says the CLI has not yet been checked in and notices an incorrect diff during the demonstration.[26]
The speakers' willingness to accept rough internal-tool code is a claim about their priorities, not evidence that such tools need no synchronization or access-control testing.

The actual design problem is function coloring.[26]
Vaibhav wants concurrency to depend on the call site rather than requiring async signatures throughout a calling stack.[26][27]
The draft explores spawned futures, bounded task groups, retry and timing composition, and cancellation.[26]
The session records proposed choices including immediate start, shareable futures with repeatable awaits, and parent cancellation that propagates to children unless work is detached.[26]
These are design decisions discussed on screen, not a claim that the archived BAML release already implements them.

After a team discussion, Vaibhav asks the model to rewrite the proposal into a new version with motivation, basic examples, explicit decisions, and non-goals.[26]
He separates prior-art detail into another page and says the document shrank from roughly 104 to 62 kilobytes.[26]
Those are his reported sizes, not independently inspected files.[26]
The scope also changes: select, thread-local storage, and deadlock detection are excluded from the current proposal rather than quietly assumed complete.[26]

The versioning discussion preserves historical comments and exports context that explains previous decisions.[26]
Later examples use middleware and cost limits to expose dependencies between proposals, and Vaibhav describes asking the model to compare against other implemented BEPs.[26]
The closing questions make the boundary clearer: living architecture knowledge often requires reading current code again, while proposals capture intent and decisions.[26]

## Limits

The source is a design-process demonstration, not a finished concurrency implementation or controlled study of one-shot coding.[26]
Transcript errors affect some language and tool names. The meeting transcript used during the demo was itself incomplete, according to Vaibhav, so even the on-screen rewrite did not have every discussion turn.[26]
No exported BEP, CLI code, or benchmark was available here for independent reproduction. This compilation did not test the shown tools.

## Editorial applicability

Recommendation: use [[context-engineering]] to separate current decisions, prior versions, rationale, and rejected alternatives. Use [[human-approval]] when a draft becomes a reviewed specification, and represent that transition with [[workflow-state]]. Under [[software-factories]], this is evidence for investing in specification and review tools before delegating implementation. [[aitw-044]] is an editorial companion on testing assumptions; its executable checks do not replace the design judgment this episode emphasizes.

## Sources

[26] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-28-no-vibes-design-docs/transcript.txt - No Vibes Allowed - Building Design Docs with AI / transcript.txt
[27] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-28-no-vibes-design-docs/README.md - No Vibes Allowed - Building Design Docs with AI / README.md
[28] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-28-no-vibes-design-docs/meta.md - No Vibes Allowed - Building Design Docs with AI / meta.md
