---
{
  "id": "aitw-066",
  "title": "No Vibes Allowed - July Edition",
  "type": "episode",
  "created": "2026-10-12",
  "updated": "2026-10-12",
  "tags": ["memory", "context-engineering", "structured-output", "human-approval", "evals", "product-engineering"],
  "sources": [
    {
      "path": "raw/upstream/2026-07-21-no-vibes-july/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-21-no-vibes-july/transcript.txt"
    },
    {
      "path": "raw/upstream/2026-07-21-no-vibes-july/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-21-no-vibes-july/README.md"
    },
    {
      "path": "raw/upstream/2026-07-21-no-vibes-july/email.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-21-no-vibes-july/email.md"
    },
    {
      "path": "raw/upstream/2026-07-21-no-vibes-july/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-21-no-vibes-july/meta.md"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Live design review of team-derived context shards, with provenance-bearing memory candidates, human feedback, and a clear distinction between proposed memory generation and existing workflow hooks.",
  "relationships": [
    {"target": "memory-systems", "type": "discusses", "evidence": "Volume-based team memory is proposed, not shipped [1]."},
    {"target": "context-engineering", "type": "discusses", "evidence": "Always-on context and later conditional activation are distinguished [1]."},
    {"target": "structured-output", "type": "discusses", "evidence": "Proposed session statements contain facts and arrays of attributed citations [1]."},
    {"target": "human-approval", "type": "discusses", "evidence": "Candidate release, personal enablement, dismissal and corrective feedback are designed [1]."},
    {"target": "workflow-state", "type": "discusses", "evidence": "Dex describes existing document-type hooks that nudge a coding workflow into its next phase [1]."},
    {"target": "evals", "type": "discusses", "evidence": "The proposed internal review view supplies real generations for later regression cases [1]."}
  ]
}
---

# No Vibes Allowed - July Edition

## Synopsis

The July 21, 2026 session follows Dex Horthy and Vaibhav Gupta reviewing HumanLayer's proposed context shards.[4][1] Dex brings mockups grounded in Boundary's repeated coding-agent instructions, including its canary branch convention.[1] Vaibhav challenges memory that generalizes a one-off request, recalling how a disk-cache environment variable became unwanted feature flags in later work.[1] Their alternative derives candidates from repeated team conversations rather than a single model decision.[1] The session develops specifications and system architecture; the closing answer explicitly says the memory system is not live.[1]

## Technical findings

The proposed extractor reads user messages, sometimes with assistant context, rather than requiring every tool call and file.[1] A session statement contains a fact and an array of citations carrying a person identifier, exact message and conversation summary.[1] This connects [[structured-output]] to [[memory-systems]] through inspectable provenance, although recurrence alone does not establish correctness.

Vaibhav favors one canonical team library instead of separate personal and shared versions.[1] The first slice still permits personal enablement. Nightly generation feeds an internal admin view; an administrator releases candidates, users switch them on, and the daemon includes approved context when a session launches or continues.[1] Conditional activation based on conversation or artifacts is a later milestone, distinct from always-on injection.[1] The [[context-engineering]] choice remains separate from who owns the library.

The review conversation expands [[human-approval]] beyond yes or no. Proposed interactions include snoozing a dismissed candidate for 30 days, correcting a rule through feedback, and triggering another search through Slack.[1] Cron, messages and feedback can invoke the same extraction pipeline, with slower batch execution for overnight work and faster execution when a person is waiting.[1]

Dex separately describes an existing workflow hook. After a write, the API parses document frontmatter and sends design-discussion documents to Haiku to check for open questions.[1] It does nothing when questions remain; when none remain, it injects a reminder to move to the outline phase into the tool response.[1] This is reported [[workflow-state]] guidance through a small inference call, not the proposed cross-session memory pipeline.

## Implementation lessons

The speakers use concrete mockups and synchronous design disagreement before implementation.[1] Dex narrows the first milestone to an end-to-end generation, review, release and injection path, leaving deployment out of scope.[1] He proposes reviewing real generations internally, turning bad outputs into test cases, then changing prompts while preserving earlier passes.[1] That is a route toward [[evals]], not a demonstrated evaluation suite. Vaibhav's spending example budgets a smaller supporting loop relative to the main agent; it is a hypothetical trade-off, not measured cost.[1]

## Evidence limits

The captured directory contains notes and a transcript, not the shard implementation or whiteboard artifacts.[2] No extraction accuracy, latency distribution, decay policy or successful rollout is verified here. Existing hook behavior is speaker-reported. The README and email invert the hook's open-question condition, so this page follows the transcript's explicit branch description.[2][3][1] Automatic sharing also raises a concern about teams wanting to review personal-session material, but the conversation does not resolve a permission model.[1]

## Editorial applicability

Editorial recommendation: use this episode to design provenance, review and correction around team-derived agent instructions. Keep candidate creation separate from release, and test the exact hook condition before adopting workflow nudges. Treat repetition as a discovery signal, not authorization or truth. This is design evidence, not proof that context shards shipped.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-21-no-vibes-july/transcript.txt
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-21-no-vibes-july/README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-21-no-vibes-july/email.md
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-21-no-vibes-july/meta.md
