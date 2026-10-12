---
{
  "id": "software-factories",
  "title": "Dark software factories",
  "type": "design",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "software-factories",
    "autonomous-agents",
    "evals",
    "security",
    "human-approval",
    "observability",
    "durable-agents",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/transcript.txt",
      "note": "Episode transcript; speaker claims are attributed, not independently reproduced."
    },
    {
      "path": "raw/upstream/2026-04-28-no-vibes-design-docs/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-28-no-vibes-design-docs/transcript.txt",
      "note": "Episode transcript; speaker claims are attributed, not independently reproduced."
    },
    {
      "path": "raw/upstream/2026-06-23-software-factory-for-agent-tools/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-23-software-factory-for-agent-tools/transcript.txt",
      "note": "Episode transcript; speaker claims are attributed, not independently reproduced."
    },
    {
      "path": "raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-14-sota-coding-agent-benchmarks/transcript.txt",
      "note": "Episode transcript; speaker claims are attributed, not independently reproduced."
    },
    {
      "path": "raw/upstream/2026-08-04-slop-code-bench/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-04-slop-code-bench/transcript.txt",
      "note": "Episode transcript; speaker claims are attributed, not independently reproduced."
    },
    {
      "path": "raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt",
      "note": "Episode transcript; speaker claims are attributed, not independently reproduced."
    },
    {
      "path": "raw/upstream/2026-08-25-software-factory-design-patterns/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-25-software-factory-design-patterns/transcript.txt",
      "note": "Episode transcript; speaker claims are attributed, not independently reproduced."
    },
    {
      "path": "raw/upstream/2026-09-08-hands-on-software-factories/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-08-hands-on-software-factories/transcript.txt",
      "note": "Episode transcript; speaker claims are attributed, not independently reproduced."
    },
    {
      "path": "research/software-factories/strongdm-factory-2026-10-11.md",
      "url": "https://factory.strongdm.ai",
      "note": "Vendor account, not independently validated."
    },
    {
      "path": "research/software-factories/temporal-activities-2026-10-11.md",
      "url": "https://docs.temporal.io/activity-definition",
      "note": "Primary documentation captured on 2026-10-11 local date."
    },
    {
      "path": "research/software-factories/github-agent-firewall-2026-10-11.md",
      "url": "https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/customize-the-agent-firewall",
      "note": "Primary documentation captured on 2026-10-11 local date."
    },
    {
      "path": "research/software-factories/slsa-requirements-2026-10-11.md",
      "url": "https://slsa.dev/spec/v1.2/requirements",
      "note": "Primary documentation captured on 2026-10-11 local date."
    },
    {
      "path": "research/software-factories/slsa-build-requirements-2026-10-11.md",
      "url": "https://slsa.dev/spec/v1.2/build-requirements",
      "note": "Primary documentation captured on 2026-10-11 local date."
    }
  ],
  "confidence": "medium",
  "status": "current",
  "summary": "A reference architecture for unattended code generation with independent acceptance checks, bounded execution, accountable merge and release, and tested recovery.",
  "relationships": [
    {
      "target": "aitw-044",
      "type": "supports",
      "evidence": "Learning tests and deterministic feedback support assumption checks before implementation in [1]."
    },
    {
      "target": "aitw-055",
      "type": "supports",
      "evidence": "Explicit design decisions, scope exclusions, and versioned team review inform specification governance in [2]."
    },
    {
      "target": "aitw-063",
      "type": "supports",
      "evidence": "Issue redrafting, bounded PR repair, CI, and human merge provide a concrete partial factory in [3]."
    },
    {
      "target": "aitw-065",
      "type": "supports",
      "evidence": "Editorial classification: the episode critique of one-shot benchmarks supports independent maintainability checks in this guide [4]."
    },
    {
      "target": "aitw-068",
      "type": "supports",
      "evidence": "Sequential checkpoints and prior-regression checks inform acceptance recommendations in [5]."
    },
    {
      "target": "aitw-070",
      "type": "supports",
      "evidence": "The reported iterative seat-manager experiment motivates data-structure review in [6]."
    },
    {
      "target": "aitw-071",
      "type": "supports",
      "evidence": "Compute, developer environment, agent execution, and orchestration are separated in [7]."
    },
    {
      "target": "aitw-073",
      "type": "supports",
      "evidence": "Builders describe plan, implementation, verification, human review, and postmortem feedback in [8]."
    },
    {
      "target": "verification-gates",
      "type": "depends-on",
      "evidence": "Editorial classification: independent acceptance checks must precede merge, informed by [1][5][9]."
    },
    {
      "target": "workflow-state",
      "type": "depends-on",
      "evidence": "Editorial classification: execution, approval, cancellation, and recovery need distinct persistent states, informed by [3][6][10]."
    },
    {
      "target": "evals",
      "type": "depends-on",
      "evidence": "Editorial classification: held-out scenarios evaluate outcomes rather than trusting generated tests, informed by [5][9]."
    },
    {
      "target": "durable-agents",
      "type": "depends-on",
      "evidence": "Editorial recommendation to recover dispatch and side effects without assuming exactly-once execution, informed by [10]."
    },
    {
      "target": "observability",
      "type": "depends-on",
      "evidence": "Editorial recommendation to expose traces, queue pressure, spend, and release outcomes, informed by [3][7][8]."
    }
  ]
}
---

# Dark software factories

As of 2026-10-11. Here, dark means no manual line-by-line coding, not no accountability. This guide recommends unattended execution inside explicit product, security, merge, and release boundaries. It does not certify a factory or endorse removing human authority.

## Source evolution and disagreements

Episode claims are evidence of what speakers described, not independently reproduced results. February's [[aitw-044]] advocates learning tests for dependency assumptions and deterministic feedback rather than steerable model judgments.[1] April's [[aitw-055]] makes design decisions, examples, exclusions, and versioned discussion explicit before implementation.[2] June's [[aitw-063]] describes issue redrafting, separate PR repair agents, CI feedback, bounded retries, and human merge approval.[3]

July's [[aitw-065]] questions whether one-shot benchmark success predicts maintainability.[4] August's [[aitw-068]] describes sequential checkpoints with prior-regression checks, while warning that its provider comparisons used single runs.[5] In [[aitw-070]], Avery's reported seat-manager experiment finds problematic data representations despite passing generated tests.[6] These accounts justify caution, not a general failure-rate estimate.

The later [[aitw-071]] separates compute, developer environment, agent execution, and orchestration.[7] September's [[aitw-073]] emphasizes reproducible testing environments, human understanding of plans, and postmortem feedback.[8] June delegates expensive tests to CI, whereas September stresses faster local verification. Choose the test location by fidelity and feedback cost, not by a universal factory recipe.[3][8]

StrongDM's published account prohibits human code writing and review and describes external scenarios and service twins.[9] Boundary and Bloom Text retain human review or merge decisions.[3][8] This guide adopts independent outcome verification but does not adopt StrongDM's no-review rule or token-spend target.

## Recommended reference architecture

The rest of this section is editorial recommendation informed by those accounts, not a claim that every episode implements it.

1. **Specification.** A named human owner approves a versioned record of user outcomes, non-goals, data invariants, permitted effects, acceptance scenarios, and risk class. Support logs and agent-discovered bugs enter a triage queue, not the execution queue. Reproduce and deduplicate reports before approval. Missing requirements return to the owner.

2. **Plan.** A planner maps the approved specification to bounded tasks, dependency order, allowed repositories, environment requirements, verification commands, budgets, and rollback steps. Probe uncertain APIs before execution. Record unresolved assumptions and route policy changes, migrations, or expanded scope to human approval. A plan is a reviewable contract, not proof that implementation will succeed.

3. **Isolated execution.** A dispatcher persists [[workflow-state]] and leases tasks to workers. Each attempt receives a private checkout, branch, filesystem, service namespace, and task-scoped credentials. Record the specification revision, base commit, image digest, toolchain, model, instructions, attempt, lease expiry, and fencing token. Separate planning, execution, verification, blocked, approval, merge, release, and rollback states. Reject stale workers' results and writes at the authority boundary. A worktree prevents file collisions but is not a security sandbox.

4. **Independent verification.** A separate service runs [[verification-gates]] against the exact candidate commit. Workers may run public checks but cannot rewrite protected acceptance scenarios, verifier policy, or passing evidence. Combine deterministic tests, authorization and data-invariant assertions, held-out user scenarios, security scans, and representative integration checks. Check that new regression tests fail before the fix and pass afterward. Model review can inspect plan deviations or ambiguous outcomes, but model agreement is not independent proof. Different models may share errors. Failed checks return evidence to a capped repair attempt or stop for review.

5. **Review and merge.** A merge service owns branch protection and verifies evidence for the candidate and current base. An approval names the specification and commit, rather than granting permanent permission to a ticket. Rebase or repair invalidates stale checks and approvals under the risk policy. Humans examine product behavior and high-impact changes, especially permissions, acceptance policy, data representations, and migrations. Low-risk automatic merge requires a preapproved policy, never the worker's self-declared success.

6. **Release.** A separate release identity builds the approved commit and promotes one digest-identified artifact through staging and canary checks. Retain build inputs, provenance, approvals, test results, and release identity. Production authority stays outside coding workers. Rollback restores the last approved artifact. A destructive migration needs tested backup restoration or compensating steps and explicit human authorization, because reverting code may not restore data.

## Operational controls and failure modes

These are editorial controls, not measured benefits of the episodes.

Use separate queues for coding, verification, and merge. Cap concurrency at the slowest safe stage. Lease heartbeats detect abandoned work, and fencing prevents an old attempt from publishing after reassignment. Bound retries, elapsed time, token spend, and repair cycles. Cancellation must revoke authority and obtain worker acknowledgment, not merely change the UI. The sync episode explicitly distinguishes acknowledged cancellation from optimistic presentation.[6]

Make PR creation, ticket updates, merge requests, and releases idempotent with stable operation keys. Read back uncertain remote writes before retrying. Temporal documents that Activities may repeat after a worker completes an effect but crashes before reporting completion.[10] [[durable-agents]] therefore need duplicate detection at the receiving service, not an exactly-once assumption.

Match the required operating system, toolchain, dependencies, database behavior, authorization, and network routes. Record what mocks and service twins omit. Use isolated test identities instead of production login bypasses. Run contract checks against real dependencies in a safe test environment before release. A fast fake environment cannot establish real authorization or integration behavior.

Broker short-lived secrets to the task that needs them. Keep production and signing credentials outside workers, scrub traces, and restrict egress for setup scripts and tool servers too. GitHub documents that its agent firewall excludes direct coverage of MCP server processes and setup steps and is not comprehensive protection.[11] Boundary's reported direct MacBook execution is not evidence of isolation.[7]

Pin dependencies and base images. Scan dependency and license changes. Keep artifact signing and provenance generation in a trusted build service. SLSA's build requirements distinguish provenance integrity and isolation, and its stronger requirements keep signing secrets outside user-defined build steps.[13] This design does not claim SLSA compliance.

Expose queue age, active leases, model and instruction versions, gate failures, repair counts, cost per accepted change, review time, escaped regressions, release failures, and rollback time through [[observability]]. Keep throughput separate from quality. Compare model or instruction changes on the same tasks with repeated runs and [[evals]]. Review incidents and human interventions to improve the checks, not merely add more prompts.

## Decision boundaries and acceptance checks

Do not build a factory when recurring work is scarce, requirements remain contested, acceptance cannot be checked independently, or setup exceeds the likely benefit. Ordinary CI plus supervised coding agents is a valid endpoint. Keep safety-critical behavior, irreversible writes, and unresolved regulatory obligations under accountable human review. Start with one reproducible task class and expand only after local evidence supports expansion.

Before unattended operation, require these acceptance checks:

- Crash a worker after a remote write, replay the event, and confirm one logical effect.
- Expire a lease and confirm the stale worker cannot publish, merge, or release.
- Attempt to modify protected tests, leak a secret, and reach denied destinations through setup and tool-server processes.
- Change the base commit and confirm stale verification cannot authorize merge.
- Exercise negative authorization, integration failures, and prior-feature regressions in the representative environment.
- Exhaust budgets, cancel active work, and confirm a durable blocked state and revoked authority.
- Fail a canary and demonstrate rollback, including the approved data-recovery procedure.

## Evidence limits

No factory or benchmark was executed for this compilation. Vendor outcomes and episode experiments remain attributed accounts. The original SLSA capture only links build and source tracks, so detailed build claims use the added capture.[12][13] The October 13 debate is upcoming, not evidence. Release thresholds, costs, and reliability must come from local measurements.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/transcript.txt — aitw-044 Agentic Backpressure Deep Dive. Capture: `raw/upstream/2026-02-10-agentic-backpressure-deep-dive/transcript.txt`.
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-28-no-vibes-design-docs/transcript.txt — aitw-055 No Vibes Allowed - Building Design Docs with AI. Capture: `raw/upstream/2026-04-28-no-vibes-design-docs/transcript.txt`.
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-23-software-factory-for-agent-tools/transcript.txt — aitw-063 Software Factory for Agent Tools. Capture: `raw/upstream/2026-06-23-software-factory-for-agent-tools/transcript.txt`.
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-14-sota-coding-agent-benchmarks/transcript.txt — aitw-065 SOTA Coding Agent Benchmarks. Capture: `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt`.
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-04-slop-code-bench/transcript.txt — aitw-068 SlopCodeBench. Capture: `raw/upstream/2026-08-04-slop-code-bench/transcript.txt`.
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt — aitw-070 syncs and A/B testing 200 agents. Capture: `raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt`.
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-25-software-factory-design-patterns/transcript.txt — aitw-071 Software Factory Design Patterns. Capture: `raw/upstream/2026-08-25-software-factory-design-patterns/transcript.txt`.
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-08-hands-on-software-factories/transcript.txt — aitw-073 Software Factories: Hands on with Real Builders. Capture: `raw/upstream/2026-09-08-hands-on-software-factories/transcript.txt`.
[9] https://factory.strongdm.ai — StrongDM Software Factory. Capture: `research/software-factories/strongdm-factory-2026-10-11.md`.
[10] https://docs.temporal.io/activity-definition — Activity Definition | Temporal Documentation. Capture: `research/software-factories/temporal-activities-2026-10-11.md`.
[11] https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/customize-the-agent-firewall — Customizing or disabling the firewall for GitHub Copilot. Capture: `research/software-factories/github-agent-firewall-2026-10-11.md`.
[12] https://slsa.dev/spec/v1.2/requirements — SLSA • Requirements. Capture: `research/software-factories/slsa-requirements-2026-10-11.md`.
[13] https://slsa.dev/spec/v1.2/build-requirements — SLSA Build: Requirements for producing artifacts. Capture: `research/software-factories/slsa-build-requirements-2026-10-11.md`.
