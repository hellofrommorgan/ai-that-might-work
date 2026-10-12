---
{
  "id": "aitw-unconference-sf",
  "title": "Unconference SF",
  "type": "episode",
  "created": "2026-10-12",
  "updated": "2026-10-12",
  "tags": [
    "software-factories",
    "autonomous-agents",
    "security",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-10-12-unconference-sf/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-12-unconference-sf/meta.md",
      "note": "Source [1] reviewed directly."
    },
    {
      "path": "raw/upstream/2025-10-12-unconference-sf/dex-ralph-demo/IMPLEMENTATION_PLAN.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-12-unconference-sf/dex-ralph-demo/IMPLEMENTATION_PLAN.md",
      "note": "Source [2] reviewed directly."
    },
    {
      "path": "raw/upstream/2025-10-12-unconference-sf/dex-ralph-demo/loop.sh",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-12-unconference-sf/dex-ralph-demo/loop.sh",
      "note": "Source [3] reviewed directly."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "notes-and-code",
  "summary": "A preserved Ralph coding-loop demo and implementation plan from the SF unconference. No event recording was located.",
  "relationships": [
    {
      "target": "software-factories",
      "type": "discusses",
      "evidence": "Editorial classification from the inspected source mechanisms or announced topic; not an endorsement."
    },
    {
      "target": "verification-gates",
      "type": "discusses",
      "evidence": "Editorial classification from the inspected source mechanisms or announced topic; not an endorsement."
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "Editorial classification from the inspected source mechanisms or announced topic; not an endorsement."
    }
  ]
}
---

# Unconference SF

## Preserved evidence

The metadata labels this October 12, 2025 San Francisco event a workshop and supplies a code link, but no individual recording.[1] This page reviews a small set of captured artifacts from `dex-ralph-demo`, not the entire live event or every talk. The source snapshot preserves code and an implementation plan, so an absent recording does not make the authored artifacts disappear.

## Findings

The implementation plan describes a project-management assistant with email authentication, Jira integration, ticket creation, CAPTCHA, and voice chat. It marks passwordless email authentication completed and the other four items not started. Its stated implementation uses Better Auth, Resend, SQLite, Prisma, and Next.js.[2] Those are claims in the plan. They are not an independently executed acceptance test, production deployment, or proof that all planned features work.

The coding launcher is a shell `while true` loop. Every iteration sends `PROMPT.md` to a headless Claude process, enables skipped permission checks, requests streaming JSON output, pipes the result into a visualizer, and sleeps ten seconds.[3] The launcher has no explicit success predicate, maximum iteration count, cumulative budget, or verifier. This is a direct observation of the script rather than an inference about a hidden orchestration framework.

## Editorial applicability

For [[software-factories]], this is a useful minimal historical example of repeated agent execution. It does not establish that repetition alone produces correct software. [[verification-gates]] should own the completion predicate and check the requested artifacts independently. [[human-approval]] is relevant because the launcher explicitly bypasses permission prompts.[3] Recommendation: isolate the workspace, remove production credentials, bound retries and spending, and require authorization for irreversible external actions. Those controls are additions recommended by this atlas, not controls shown in the launcher.

## Limits

The event transcript and recording were unavailable in the checked metadata and recovery ledger. Only the metadata, implementation plan, and launcher were substantively read for this page. The remaining captured application files were preserved but not reviewed here. Neither the demo nor its integrations were run. A plan checkbox is retained as an attributed status statement, not promoted into a verified behavior claim.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-12-unconference-sf/meta.md — meta.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-12-unconference-sf/dex-ralph-demo/IMPLEMENTATION_PLAN.md — dex-ralph-demo/IMPLEMENTATION_PLAN.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-12-unconference-sf/dex-ralph-demo/loop.sh — dex-ralph-demo/loop.sh
