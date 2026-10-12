---
{
  "id": "aitw-053",
  "title": "Agentic Coding for Frontend Apps",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "software-factories",
    "autonomous-agents",
    "multimodal",
    "human-approval",
    "security",
    "tooling",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-04-14-agentic-coding-for-frontend-apps/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-14-agentic-coding-for-frontend-apps/README.md"
    },
    {
      "path": "raw/upstream/2026-04-14-agentic-coding-for-frontend-apps/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-14-agentic-coding-for-frontend-apps/meta.md"
    },
    {
      "path": "raw/upstream/2026-04-14-agentic-coding-for-frontend-apps/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-14-agentic-coding-for-frontend-apps/transcript.txt"
    },
    {
      "path": "raw/upstream/2026-04-14-agentic-coding-for-frontend-apps/03-wired-vs-pure/src/components/pure/DataTable.tsx",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-14-agentic-coding-for-frontend-apps/03-wired-vs-pure/src/components/pure/DataTable.tsx"
    },
    {
      "path": "raw/upstream/2026-04-14-agentic-coding-for-frontend-apps/03-wired-vs-pure/src/components/wired/DataTableWired.tsx",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-14-agentic-coding-for-frontend-apps/03-wired-vs-pure/src/components/wired/DataTableWired.tsx"
    }
  ],
  "confidence": "high",
  "status": "historical",
  "summary": "Transcript and React examples support previewing shared presentation components before wiring them; the live migration reveals styling, version, and fixture limitations.",
  "relationships": [
    {
      "target": "software-factories",
      "type": "discusses",
      "evidence": "Editorial classification of coding workflow and shared-component reuse [23]."
    },
    {
      "target": "autonomous-agents",
      "type": "discusses",
      "evidence": "Agent-assisted component iteration and migration are discussed [23]."
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "Editorial classification of pre-integration visual checks and state fixtures [23]."
    },
    {
      "target": "multimodal-systems",
      "type": "discusses",
      "evidence": "Browser screenshots and proposed image-feedback loop are discussed [23]."
    },
    {
      "target": "human-approval",
      "type": "supports",
      "evidence": "Editorial classification of continued human visual and plan review [23]."
    },
    {
      "target": "agent-security",
      "type": "discusses",
      "evidence": "Reported credential exposure and uncertainty about fixture versus runtime redaction [23]."
    }
  ]
}
---

# Agentic coding for frontend apps

## Evidence and scope

The metadata identifies `aitw-053` on April 14, 2026.[22] The complete transcript follows Dex's component-preview workflow and Vaibhav's attempt to add a BAML result renderer to Storybook.[23] The README promotes the technique, but its broader claims about fully automatic visual iteration should not replace the qualifications visible in the conversation.[21][23]

## Preview before integration

Dex's starting problem is that a Markdown plan from [[autonomous-agents]] can describe frontend code without revealing how the result will look.[23] He inserts component previews after research and design, before the broader wiring work.[23] In Storybook, a team can vary props, inspect loading or deletion states, and modify the component without recreating the application's full data state.[23] He describes adding a story whenever a production state looks wrong, then iterating on that fixture.[23] This links to [[verification-gates]] as an early visual check, rather than as a guarantee of frontend correctness.

The key boundary is between a component that renders supplied props and a wrapper that manages fetching, state, and callbacks.[23] The captured `DataTable` accepts rows, columns, loading and sorting props, and an optional sorting callback.[24] `DataTableWired` fetches users, stores loading and error state, sorts rows, and passes the resulting props into the shared table.[25] Those files substantiate the proposed separation; they do not show that arbitrary frontend state can be removed or that the wrapper has no performance cost.

Dex uses a browser agent to obtain a screenshot, and Vaibhav suggests an automatic screenshot-feedback loop.[23] The discussion does not establish a general CLI PNG export or a completed autonomous convergence system.[23] The [[multimodal-systems]] relationship therefore concerns visual feedback during coding, while [[human-approval]] reflects the team's continuing inspection and design choices.

## The migration and its rough edges

Vaibhav deliberately starts with one renderer he believes is already presentation-only rather than migrating the whole repository.[23] The agent's initial plan proposes an older Storybook version, and Dex corrects it during review.[23] That is a historical example of checking dependency assumptions, not evidence about the latest version today.

The first preview lacks the expected styles. After further work, the isolated renderer exposes poor array rendering that Vaibhav says also exists in the product.[23] The benefit is that he can inspect these states without running the complete model-backed workflow again.[23] Dex then checks that the story imports the shared application component instead of a separate copy.[23] Component reuse is essential to the demonstrated [[software-factories]] workflow: fixing a disconnected mockup would not repair the application.

The session also includes a reported API-key exposure and rotation. Later, the speakers cannot tell whether a preview actually redacts credentials or merely receives already-redacted fixture props.[23] This supports an [[agent-security]] caution without claiming that the reviewed application now enforces redaction.

## Applicability and limitations

Recommendation: build previews from real shared components, preserve failing prop states as fixtures, and review styling before integration. Test data fetching and state transitions separately from presentation. Treat snapshot tests as coverage of the states supplied to them, consistent with Dex's warning about incomplete fixtures.[23] Review credentials through a real redaction test, not a convincing screenshot. The transcript does not prove that Storybook replaces every design tool, removes accessibility work, or eliminates performance testing. No application or visual-regression suite was executed for this compilation.

## Sources

[21] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-14-agentic-coding-for-frontend-apps/README.md — Agentic Coding for Frontend Apps / README.md
[22] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-14-agentic-coding-for-frontend-apps/meta.md — Agentic Coding for Frontend Apps / meta.md
[23] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-14-agentic-coding-for-frontend-apps/transcript.txt — Agentic Coding for Frontend Apps / transcript.txt
[24] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-14-agentic-coding-for-frontend-apps/03-wired-vs-pure/src/components/pure/DataTable.tsx — Agentic Coding for Frontend Apps / 03-wired-vs-pure/src/components/pure/DataTable.tsx
[25] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-14-agentic-coding-for-frontend-apps/03-wired-vs-pure/src/components/wired/DataTableWired.tsx — Agentic Coding for Frontend Apps / 03-wired-vs-pure/src/components/wired/DataTableWired.tsx
