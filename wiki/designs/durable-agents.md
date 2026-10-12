---
{
  "id": "durable-agents",
  "title": "Durable agents",
  "type": "design",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "tags": [
    "durable-agents",
    "human-approval",
    "memory",
    "security",
    "observability",
    "evals"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-06-03-humans-as-tools-async/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/README.md",
      "note": "[1] SHA256 verified against research/durable-agents/source-captures.json. Pinned published episode evidence."
    },
    {
      "path": "raw/upstream/2025-06-03-humans-as-tools-async/src/agent.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/agent.ts",
      "note": "[2] SHA256 verified against research/durable-agents/source-captures.json. Pinned published episode evidence."
    },
    {
      "path": "raw/upstream/2025-06-03-humans-as-tools-async/src/state.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/state.ts",
      "note": "[3] SHA256 verified against research/durable-agents/source-captures.json. Pinned published episode evidence."
    },
    {
      "path": "raw/upstream/2025-07-15-decaying-resolution-memory/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/README.md",
      "note": "[4] SHA256 verified against research/durable-agents/source-captures.json. Pinned published episode evidence."
    },
    {
      "path": "raw/upstream/2025-08-19-interruptible-agents/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/README.md",
      "note": "[5] SHA256 verified against research/durable-agents/source-captures.json. Pinned published episode evidence."
    },
    {
      "path": "raw/upstream/2025-08-19-interruptible-agents/runtime.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/runtime.py",
      "note": "[6] SHA256 verified against research/durable-agents/source-captures.json. Pinned published episode evidence."
    },
    {
      "path": "raw/upstream/2025-11-05-event-driven-agents/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/README.md",
      "note": "[7] SHA256 verified against research/durable-agents/source-captures.json. Pinned published episode evidence."
    },
    {
      "path": "raw/upstream/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/transcript.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/transcript.md",
      "note": "[8] SHA256 verified against research/durable-agents/source-captures.json. Pinned published episode evidence."
    },
    {
      "path": "raw/upstream/2026-01-20-email-is-all-you-need/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-20-email-is-all-you-need/transcript.txt",
      "note": "[9] SHA256 verified against research/durable-agents/source-captures.json. Pinned published episode evidence."
    },
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/transcript.txt",
      "note": "[10] SHA256 verified against research/durable-agents/source-captures.json. Pinned published episode evidence."
    },
    {
      "path": "research/durable-agents/langgraph-interrupts-2026-10-11.md",
      "url": "https://docs.langchain.com/oss/python/langgraph/interrupts",
      "note": "[11] SHA256 verified against research/durable-agents/source-captures.json. Full official documentation capture, retrieved 2026-10-11 PDT."
    },
    {
      "path": "research/durable-agents/langgraph-checkpointers-2026-10-11.md",
      "url": "https://docs.langchain.com/oss/python/langgraph/checkpointers",
      "note": "[12] SHA256 verified against research/durable-agents/source-captures.json. Full official documentation capture, retrieved 2026-10-11 PDT."
    },
    {
      "path": "research/durable-agents/restate-key-concepts-2026-10-11.md",
      "url": "https://docs.restate.dev/foundations/key-concepts",
      "note": "[13] SHA256 verified against research/durable-agents/source-captures.json. Full official documentation capture, retrieved 2026-10-11 PDT."
    },
    {
      "path": "research/durable-agents/temporal-workflows-2026-10-11.md",
      "url": "https://docs.temporal.io/workflows",
      "note": "[14] SHA256 verified against research/durable-agents/source-captures.json. Full official documentation capture, retrieved 2026-10-11 PDT."
    },
    {
      "path": "research/durable-agents/temporal-activity-definition-2026-10-11.md",
      "url": "https://docs.temporal.io/activity-definition",
      "note": "[15] SHA256 verified against research/durable-agents/source-captures.json. Full official documentation capture, retrieved 2026-10-11 PDT."
    },
    {
      "path": "research/durable-agents/restate-durable-steps-2026-10-11.md",
      "url": "https://docs.restate.dev/develop/ts/durable-steps",
      "note": "[16] SHA256 verified against research/durable-agents/source-captures.json. Full official documentation capture, retrieved 2026-10-11 PDT."
    },
    {
      "path": "research/durable-agents/langgraph-persistence-2026-10-11.md",
      "url": "https://docs.langchain.com/oss/python/langgraph/persistence",
      "note": "[17] SHA256 verified against research/durable-agents/source-captures.json. Full official documentation capture, retrieved 2026-10-11 PDT."
    }
  ],
  "confidence": "medium",
  "status": "current",
  "summary": "A recovery contract for agent identities, event logs, checkpoints, waits, approvals, cancellation, worker leases, idempotent tool calls, outbox dispatch, reconciliation, replay, versioning, and privacy. Official documentation and episode evidence remain distinct from recommendations.",
  "relationships": [
    {
      "target": "workflow-state",
      "type": "depends-on",
      "evidence": "Editorial classification. Recovery state and prompt projections have distinct responsibilities in this design."
    },
    {
      "target": "human-approval",
      "type": "depends-on",
      "evidence": "Editorial classification. A pending proposal requires authenticated, proposal-bound authorization."
    },
    {
      "target": "autonomous-agents",
      "type": "supports",
      "evidence": "Editorial classification. Durable recovery supplies the restart and external-effect contract for bounded autonomous execution."
    },
    {
      "target": "observability",
      "type": "depends-on",
      "evidence": "Editorial classification. Unknown outcomes and transitions require redacted, inspectable evidence."
    },
    {
      "target": "evals",
      "type": "depends-on",
      "evidence": "Editorial classification. Crash and retry acceptance checks belong in repeatable evaluation."
    },
    {
      "target": "aitw-008",
      "type": "discusses",
      "evidence": "[1][2][3] Notes and code distinguish human interaction, pause boundaries, and stored thread events."
    },
    {
      "target": "aitw-014",
      "type": "contrasts-with",
      "evidence": "[4] Editorial contrast. Compressed prompt memory is not a substitute for exact recovery evidence."
    },
    {
      "target": "aitw-019",
      "type": "contrasts-with",
      "evidence": "[5][6] Cooperative phase interruption and an in-memory registry do not establish durable recovery."
    },
    {
      "target": "aitw-030",
      "type": "supports",
      "evidence": "[7] Notes advocate event projections. This relation does not assert persisted crash recovery."
    },
    {
      "target": "aitw-040",
      "type": "supports",
      "evidence": "[8] The complete transcript argues for code-owned control flow and structured stages."
    },
    {
      "target": "aitw-041",
      "type": "supports",
      "evidence": "[9] The complete transcript distinguishes database rollback from external sends and proposes per-thread coordination."
    },
    {
      "target": "aitw-044",
      "type": "supports",
      "evidence": "[10] The complete transcript recommends learning tests for external contracts before implementation."
    }
  ]
}
---

# Durable agents

As of 2026-10-11. Documented facts describe captured vendor contracts. Episode evidence describes historical notes, code, or transcripts. Recommendation sections propose an untested design. Durability preserves progress, not decision correctness.

## Evidence and evolution

June 2025's [[aitw-008]] notes distinguish code-enforced approval from model-chosen human contact, with separate inner and outer loops.[1]
Its code saves thread events to files and pauses before division or refunds, but the refund executor only records a success string.[2][3]

July's [[aitw-014]] notes describe compression of older memories.[4]
August's [[aitw-019]] notes recommend owning the interaction architecture rather than using a framework.[5]
Its in-memory runtime checks cancellation between phases, not during an in-flight phase.[6]
November's [[aitw-030]] notes advocate append-only events and separate UI and model projections, but those notes do not prove crash recovery.[7]

January 2026's [[aitw-040]] transcript argues for code-owned control flow and smaller structured stages.[8]
[[aitw-041]] discusses queued email ingress, per-thread coordination, and verification before writes or sends.[9]
The speakers distinguish rollback of a database transaction from an external email or calendar operation.[9]
February's [[aitw-044]] advocates learning tests that verify external contracts before implementation.[10]
These arguments motivate the recommendations here, not a shared engine endorsement.

## Documented recovery contracts

Temporal reconstructs workflow state by replaying an ordered Event History.[14]
Workflow decisions must remain deterministic.[14]
External calls, including LLM invocations, belong in Activities, whose recorded results replay without repeating completed work.[14]
Activities can execute again if a worker crashes before reporting completion.[15]
The called service enforces an idempotency key, not Temporal.[15]

LangGraph checkpoints graph state at super-step boundaries and preserves successful nodes' pending writes when another node fails.[12]
Its `sync` durability mode persists before the next step.[12]
`async` risks losing a checkpoint on a process crash, while `exit` cannot recover intermediate execution after that crash.[12]
A RAM checkpointer loses state on restart.[17]

LangGraph `interrupt()` persists a wait and resumes through `Command(resume=...)` with the same `thread_id`.[11]
Resume restarts the interrupted node, including code before the interrupt.[11]
Restate journals operations and results, can suspend FaaS handlers for external input, and uses `ctx.run` to record nondeterministic results.[13][16]

Scope matters. Temporal says an Activity is "observed as completed exactly once" while allowing multiple executions.[15]
Restate describes an invocation as "ensuring it runs exactly once regardless of failures."[13]
Those are vendor-scoped claims, not a guarantee of exactly-once external side effects. A result journal and an unrelated provider's write are not one atomic transaction.

## Recommendation: identities and persisted state

Give each `goal_id` an owner, scope, and acceptance checks. Each `run_id` pins policy, workflow version, model configuration, deadline, and cumulative budget. Run states are `running`, `waiting`, `reconciling`, `succeeded`, `failed`, or `cancelled`. Each logical `step_id` has stable arguments and an operation identity. Retries increment `attempt`, not that identity. A new action gets a new identity. Deduplicate starts against the caller's goal-request key.

Keep [[workflow-state]] separate from prompt memory. Persist versioned events such as `StepProposed`, `ApprovalRequested`, `EffectDispatched`, and `OutcomeReconciled` in a durable, append-only event log. Include tenant, event ID, sequence, argument digest, and artifact references. Commit each transition with its expected sequence so concurrent callbacks cannot overwrite one another. Checkpoints cache the derived state and event cursor, not unrecorded model decisions. Never replace recovery evidence with a lossy summary inspired by memory compression.[4]

Use these application-level interfaces:

```text
start(goal_id, request_key, workflow_version) -> run_id
append(run_id, expected_seq, event_id, event) -> seq
claim(step_id, worker_id, ttl) -> lease_epoch
heartbeat(step_id, lease_epoch, progress_ref) -> expiry
suspend(run_id, wait_id, kind, deadline, proposal_digest)
resume(run_id, wait_id, event_id, actor, response)
cancel(run_id, event_id, actor, reason)
execute(operation_id, argument_digest, idempotency_key) -> receipt
reconcile(operation_id) -> confirmed | absent | unknown
```

## Recommendation: waits, approval, and cancellation

Suspend by committing a pending wait before notifying the person. Release the worker. Resume authenticates the actor, deduplicates the response event, and atomically consumes the matching wait. [[human-approval]] authorizes the exact tool, arguments, resource, and proposal digest. A changed proposal, expired approval, wrong tenant, or cancelled run rejects the response. Clarification is input, not permission.

Persist long timers and deadlines instead of sleeping in a process. Define expiry, reminders, escalation, and retention. Recheck authorization and resource freshness after long waits. A resumed node still needs idempotent tools. Moving an effect after an interrupt avoids pre-approval execution, but does not remove the crash-after-effect window.[11][15]

Cancellation records intent, blocks new dispatches, and signals active attempts. Use bounded cooperative checks and timeouts. Do not label cancellation complete while an external outcome remains unknown. Report confirmed effects and any compensating action separately. A late instruction invalidates downstream plans and approvals rather than silently changing only the prompt.

## Recommendation: worker ownership and external effects

Assume at-least-once execution. Workers acquire expiring leases and send heartbeats with progress references. After expiry, another worker may take over. Fence state commits with a monotonically increasing lease epoch so a stale worker cannot commit. Where a provider cannot check that epoch, the lease alone cannot prevent an already-running external write. Temporal documents activity timeouts and heartbeats as failure-detection tools, not outcome proof.[15]

Keep tool idempotency keys stable across retries. Persist each key and argument digest, and reject reuse with different arguments. Temporal's run-ID plus activity-ID example covers retries within that execution.[15] If your application restarts the same business operation in a new run, preserve its separate `operation_id` to avoid a fresh key. Verify the provider's key scope and retention period before relying on deduplication.

Write approved effect intents into a transactional outbox alongside application state. A dispatcher rechecks cancellation and approval, delivers pending intents, and records provider receipts. When engine state lives elsewhere, reconcile the two stores. The outbox prevents a local commit from losing dispatch intent. It cannot make the provider write atomic with your receipt commit.

After a timeout or crash, query the provider by operation identity or receipt. Record a confirmed outcome, retry a confirmed-absent operation only when safe, and stop for reconciliation if the answer is unknown. For a provider without deduplication or lookup, use manual resolution or an independently authorized compensating action. Never infer failure from missing local success.

## Recommendation: replay, upgrades, and privacy

Record model outputs, observations, time, and randomness before branching on them. Use replay-safe engine operations, not fresh network reads inside replayed control flow. Restate supplies deterministic time and random helpers.[16] Distinguish recovery from a deliberate fork. LangGraph time-travel replay re-executes nodes after the selected checkpoint, including API and LLM calls.[12] Disable writes during diagnostic replay or allocate explicitly authorized new operation identities for a fork.

Pin workflow, event-schema, serializer, and tool-contract versions. Replay representative old histories before deployment. Drain old versions or migrate through an explicit transition with provenance. Never reorder pending interrupts casually because LangGraph matches multiple resume values by their index within a task.[11]

Restrict histories and receipts by tenant and role. Keep credentials out of events. Store sensitive payloads behind encrypted, access-controlled references. Define deletion across checkpoints, logs, artifacts, and backups. LangGraph documents optional checkpoint encryption.[12] Retention must preserve recovery dependencies or end resumability.

## Recommendation: acceptance checks and decision boundary

Fault-inject these cases against real storage and a sandbox provider. These checks are proposed, not executed here.

- Kill before dispatch, after provider success, and before receipt commit. Recovery must preserve the operation key and establish the external outcome without blind duplication.
- Redeliver start events and approval callbacks. Only the matching current proposal may dispatch. Denied, expired, or cross-tenant approvals must fail closed.
- Expire a lease, start a replacement, and let the stale worker return. Reject its state commit and reconcile any external effect.
- Cancel during a tool call, restart during a long wait, and resume after policy changes. Preserve cancellation and wait state, with no unauthorized new work.
- Replay old histories after a code change and diagnostic-fork a checkpoint. Detect incompatible decisions and prevent accidental live writes.

Watch for duplicate effects, lost checkpoints, stale approvals, zombie workers, retry storms, and unbounded histories. Cap concurrent work, retries, and spend. Expose uncertain outcomes through [[observability]] and test recovery through [[evals]].

Use a simple loop when work is short and disposable. Use a job queue for independent, idempotent jobs with bounded retries. Add a workflow engine when dependent steps, durable timers, human waits, and restart recovery justify its storage and versioning obligations. A small persisted state machine remains reasonable if you can prove the same contracts.

## Limits

All seven official capture hashes match. This guide reviewed four early episodes through notes/code and three complete committed transcripts. Recovered captions now inform those early episodes' archive pages, but were not reviewed for this guide. No engines were benchmarked, demos executed, or recovery tests run. Provider deduplication and migration guarantees need implementation evidence.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/README.md | `raw/upstream/2025-06-03-humans-as-tools-async/README.md`
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/agent.ts | `raw/upstream/2025-06-03-humans-as-tools-async/src/agent.ts`
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-03-humans-as-tools-async/src/state.ts | `raw/upstream/2025-06-03-humans-as-tools-async/src/state.ts`
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-07-15-decaying-resolution-memory/README.md | `raw/upstream/2025-07-15-decaying-resolution-memory/README.md`
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/README.md | `raw/upstream/2025-08-19-interruptible-agents/README.md`
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-08-19-interruptible-agents/runtime.py | `raw/upstream/2025-08-19-interruptible-agents/runtime.py`
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-11-05-event-driven-agents/README.md | `raw/upstream/2025-11-05-event-driven-agents/README.md`
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/transcript.md | `raw/upstream/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks/transcript.md`
[9] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-01-20-email-is-all-you-need/transcript.txt | `raw/upstream/2026-01-20-email-is-all-you-need/transcript.txt`
[10] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/transcript.txt | `raw/upstream/2026-02-10-agentic-backpressure-deep-dive/transcript.txt`
[11] https://docs.langchain.com/oss/python/langgraph/interrupts | `research/durable-agents/langgraph-interrupts-2026-10-11.md`
[12] https://docs.langchain.com/oss/python/langgraph/checkpointers | `research/durable-agents/langgraph-checkpointers-2026-10-11.md`
[13] https://docs.restate.dev/foundations/key-concepts | `research/durable-agents/restate-key-concepts-2026-10-11.md`
[14] https://docs.temporal.io/workflows | `research/durable-agents/temporal-workflows-2026-10-11.md`
[15] https://docs.temporal.io/activity-definition | `research/durable-agents/temporal-activity-definition-2026-10-11.md`
[16] https://docs.restate.dev/develop/ts/durable-steps | `research/durable-agents/restate-durable-steps-2026-10-11.md`
[17] https://docs.langchain.com/oss/python/langgraph/persistence | `research/durable-agents/langgraph-persistence-2026-10-11.md`
