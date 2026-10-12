---
{
  "id": "aitw-071",
  "title": "Software Factory Design Patterns",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": ["software-factories", "autonomous-agents", "tooling", "human-approval", "observability"],
  "sources": [
    {
      "path": "raw/upstream/2026-08-25-software-factory-design-patterns/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-25-software-factory-design-patterns/transcript.txt",
      "note": "Complete committed transcript, lines 1-1282. Primary evidence for speaker statements and reported implementation."
    },
    {
      "path": "raw/upstream/2026-08-25-software-factory-design-patterns/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-25-software-factory-design-patterns/README.md",
      "note": "Authored episode overview and takeaways, lines 1-41."
    },
    {
      "path": "raw/upstream/2026-08-25-software-factory-design-patterns/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-25-software-factory-design-patterns/meta.md",
      "note": "Episode identity and event date, lines 1-23."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "Dex Horthy and Vaibhav Gupta separate software factories into compute, development environment, coding-agent harness, and orchestration. Boundary's reported internal architecture illustrates replaceable harnesses, bounded review loops, and human merge approval; lifecycle-hook interoperability remains an open design problem.",
  "relationships": [
    {"target": "software-factories", "type": "discusses", "evidence": "Four-layer decomposition and layer-specific buy-versus-build choices, transcript lines 402-442, 595-604, and 1265-1268.[1]"},
    {"target": "autonomous-agents", "type": "discusses", "evidence": "Headless coding agents, JSONL session logs, and automated review loops, transcript lines 426-481.[1]"},
    {"target": "tool-boundaries", "type": "discusses", "evidence": "Editorial classification of the harness/control-plane interface and differing lifecycle hooks, transcript lines 924-960.[1]"},
    {"target": "human-approval", "type": "discusses", "evidence": "Human escalation after bounded review and explicit human merge approval, transcript lines 459-496.[1]"}
  ]
}
---

# Software Factory Design Patterns

## Synopsis

The August 25, 2026 episode examines how agents build, test, and receive feedback inside a software factory.[1][3] Dex Horthy and Vaibhav Gupta divide this work into compute, development environment, coding-agent harness, and orchestration, also summarized in the README.[1][2] The discussion connects [[software-factories]] to [[autonomous-agents]] through concrete interfaces and ownership choices. Boundary's Agent Tries BAML architecture is the running example, not a benchmark proving one universal stack.[1]

## Findings

1. **Separate execution from dispatch.** Vaibhav reports a pool of MacBooks and Mac minis with preinstalled toolchains. Headless Claude Code or Codex sessions produce JSONL logs. Worker REST APIs receive work from a hosted dispatcher with a database and Slack, Linear, and GitHub integrations. Dex identifies that dispatcher as the orchestration layer.[1]

2. **The development environment includes access and previews.** Dex distinguishes language runtimes from previewing a web application and connecting to shared services. He argues that vendor-cloud networking and runtime compatibility can create friction. Vaibhav adds identity provisioning, keys, and scopes to this layer. They acknowledge that simpler applications may need less flexibility.[1]

3. **Automation retains bounded human decisions.** Vaibhav describes a hard-coded loop that addresses CodeRabbit review feedback, with a three-iteration example before escalation. A human still approves merging. Keeping an approved change synchronized with main while awaiting merge is described as an addition they are building. This connects the workflow to [[human-approval]], rather than establishing fully autonomous delivery.[1]

4. **Replaceability requires more than streamed events.** Dex says ACP and AG-UI do not cover the lifecycle hooks his control plane needs. Vaibhav points to different hooks and tradeoffs across coding-agent harnesses. Their proposed direction is composition through open interfaces, and Boundary deliberately keeps its harness swappable. These historical observations concern [[tool-boundaries]], not a verified claim about today's protocol capabilities.[1]

## Implementation lessons

The speakers accept persistent, manually maintained development machines as a practical starting point at their workload, while preferring disposable, provisioned environments as a direction.[1] For multiple repositories, Dex describes one canonical coordination location that tells the agent where other checkouts live. He contrasts that arrangement with repeatedly cloning every repository into an ephemeral environment.[1] The lesson is to account for provisioning, authentication, and repository discovery when selecting compute, rather than treating those tasks as coding-model behavior.

## Limits

The complete transcript and authored recap were read, but the captured episode directory contains no implementation code. The linked whiteboard was not inspected. Accuracy for the proposed issue-difficulty classifier is explicitly unknown; hopes for partial automation are not measured results.[1] Direct execution on trusted MacBooks is a reported trust assumption, not a security assessment.[1] Vaibhav's closing dynamic-code-generation demo fails after API/version changes, so it does not demonstrate working extensibility.[1]

## Editorial applicability

These are editorial recommendations, not episode results. Use the four layers to review which dependencies a vendor would control. Test build, preview, and internal-service access in the actual environment. Specify lifecycle events and escalation limits before integrating another harness. Retain an explicit approval point for merging. The episode motivates these checks but supplies neither a portable implementation nor measured reliability guarantees.[1]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-25-software-factory-design-patterns/transcript.txt

[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-25-software-factory-design-patterns/README.md

[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-25-software-factory-design-patterns/meta.md
