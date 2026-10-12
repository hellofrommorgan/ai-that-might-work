---
{
  "id": "observability",
  "title": "Agent observability",
  "type": "design",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "observability",
    "evals",
    "security",
    "performance",
    "durable-agents",
    "human-approval",
    "multimodal"
  ],
  "sources": [
    {
      "path": "research/observability/recovered-primary-01.md",
      "url": "https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/6fd0d763a092db245a54104fc1124031eb3c51d2/docs/gen-ai/README.md",
      "note": "Semantic conventions for generative AI systems | Experimental: Development"
    },
    {
      "path": "research/observability/recovered-primary-02-full.md",
      "url": "https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/6fd0d763a092db245a54104fc1124031eb3c51d2/docs/gen-ai/gen-ai-agent-spans.md",
      "note": "Semantic Conventions for GenAI agent and framework spans | Experimental: Development"
    },
    {
      "path": "research/observability/recovered-primary-03.md",
      "url": "https://arize-ai.github.io/openinference/spec/semantic_conventions.html",
      "note": "OpenInference semantic conventions"
    },
    {
      "path": "research/observability/recovered-primary-04.md",
      "url": "https://opentelemetry.io/docs/collector/resiliency/",
      "note": "Resiliency"
    },
    {
      "path": "research/observability/recovered-primary-05.md",
      "url": "https://opentelemetry.io/docs/concepts/sampling/",
      "note": "Sampling"
    },
    {
      "path": "raw/upstream/2026-07-07-agent-observability/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-07-agent-observability/transcript.txt",
      "note": "agent observability"
    },
    {
      "path": "raw/upstream/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/transcript.txt",
      "note": "PII Redaction and Sensitive Data Scrubbing"
    },
    {
      "path": "raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-14-sota-coding-agent-benchmarks/transcript.txt",
      "note": "SOTA Coding Agent Benchmarks"
    },
    {
      "path": "raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt",
      "note": "syncs and A/B testing 200 agents"
    },
    {
      "path": "raw/upstream/2026-09-15-performance-engineering/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-15-performance-engineering/transcript.txt",
      "note": "performance engineering"
    },
    {
      "path": "raw/upstream/2026-02-10-agentic-backpressure-deep-dive/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/transcript.txt",
      "note": "Agentic Backpressure Deep Dive"
    },
    {
      "path": "research/observability/primary-06-traces.md",
      "url": "https://opentelemetry.io/docs/concepts/signals/traces/",
      "note": "OpenTelemetry traces"
    }
  ],
  "confidence": "medium",
  "status": "current",
  "summary": "As-of 2026-10-11 design for causally linked agent traces, private-payload boundaries, delivery and sampling controls, and reviewed production-to-eval feedback. GenAI conventions remain experimental.",
  "relationships": [
    {
      "target": "aitw-064",
      "type": "supports",
      "evidence": "[6] Rich execution traces and observed limits of agent incident summaries."
    },
    {
      "target": "aitw-047",
      "type": "supports",
      "evidence": "[7] Risk-dependent redaction, checker uncertainty, and production-to-eval feedback."
    },
    {
      "target": "aitw-065",
      "type": "supports",
      "evidence": "[8] One-off benchmark success does not measure delayed maintainability effects."
    },
    {
      "target": "aitw-070",
      "type": "supports",
      "evidence": "[9] Green tests can miss bad state representations; cancellation acknowledgement differs from request."
    },
    {
      "target": "aitw-074",
      "type": "supports",
      "evidence": "[10] Telemetry overhead requires measurement and selective coverage."
    },
    {
      "target": "aitw-044",
      "type": "supports",
      "evidence": "[11] Learning tests check vendor contracts before integration and after upgrades."
    },
    {
      "target": "evals",
      "type": "supports",
      "evidence": "Editorial classification. Reviewed production failures become versioned evaluation cases, motivated by [7][8]."
    },
    {
      "target": "durable-agents",
      "type": "depends-on",
      "evidence": "Editorial classification. Durable run and workflow records supply identities; telemetry is not the recovery database."
    },
    {
      "target": "software-factories",
      "type": "supports",
      "evidence": "Editorial classification. Observed production outcomes supply feedback rather than proof from one-off benchmarks [8]."
    },
    {
      "target": "workflow-state",
      "type": "depends-on",
      "evidence": "Editorial classification. Persisted execution identity is separate from trace storage."
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "Editorial classification. Approval wait and decision telemetry remain separate from verified action completion."
    },
    {
      "target": "agent-security",
      "type": "depends-on",
      "evidence": "Editorial classification. Pre-export data minimization and authorization define the telemetry boundary, motivated by [7]."
    }
  ]
}
---

# Agent observability

As of 2026-10-11. This design explains which telemetry makes agent failures diagnosable without turning a trace into a private-data archive. Documented conventions, episode claims, and editorial recommendations remain separate.

## Documented conventions and their limits

The captured OpenTelemetry GenAI README's exact status line is `**Status**: [Development][DocumentStatus]`.[1] Treat these GenAI conventions as experimental, not Stable. The pinned agent document also says Development and distinguishes remote `invoke_agent` CLIENT spans, local INTERNAL spans, and `invoke_workflow` spans for coordinated processes rather than standalone invocations.[2]

OpenTelemetry traces carry span context, parentage, timestamps, attributes, events, links, and status.[12]
Links express causality across asynchronous traces.[12]
OpenInference requires `openinference.span.kind`, with kinds including AGENT, LLM, TOOL, RETRIEVER, GUARDRAIL, and EVALUATOR.[3]
Its specification defines token counts, USD costs, indexed document attributes, and multimodal content fields.[3]
These are different semantic vocabularies, not evidence that every backend implements interchangeable queries.

Recommendation: pin instrumentation and convention versions. Keep a documented adapter between application fields, experimental `gen_ai.*`, and OpenInference attributes. Do not emit duplicate spans merely to support both vocabularies.

## Episode evidence and evolution

February's [[aitw-044]] proposes executable learning tests for external contracts, including changed session-continuation behavior.[11] March's [[aitw-047]] treats redaction as a risk-dependent trade-off, acknowledges checker failure, and proposes post-execution review feeding an evolving eval suite.[7] These discussions support testing vendor behavior and reviewing privacy failures, not a compliance guarantee.

July's [[aitw-064]] argues for rich, queryable execution traces, describes omitted headers and environment values, and warns that agent incident summaries can reach false conclusions.[6]
[[aitw-065]] argues that one-off benchmark success misses maintainability and delayed production consequences.[8]
August's [[aitw-070]] reports data-structure problems despite green tests and distinguishes cancellation requests from daemon acknowledgement.[9]
September's [[aitw-074]] makes telemetry overhead and isolated measurement explicit, including built-ins that should not be traced by default.[10]
Speaker reports are historical evidence, not independently reproduced measurements.

## Recommended identity and trace schema

Keep span context, parent, links, name, kind, timestamps, status, and typed attributes queryable. Record service, environment, deployment revision, and schema version. Use low-cardinality operation names and metric dimensions. Run IDs belong in traces, not metric labels. The application owns these identifiers independently of a vendor:

- `app.run.id` names one requested outcome across retries and restarts.
- `app.workflow.id` names a persisted workflow execution. `app.workflow.version` identifies its definition.
- `app.attempt.id` names one execution attempt, with `app.attempt.number` and a retry reason.
- `app.step.id` names a logical action within the workflow. `app.step.execution.id` distinguishes repeated executions of that action.

Persist identities with [[workflow-state]]. Keep conversation identity separate. The experimental GenAI convention explicitly rejects a newly generated UUID, trace ID, or content hash as a fallback conversation ID.[2]

Use ordinary parent-child spans within an attempt. On a queued retry or resumed attempt with a new trace, link the new attempt span to the previous attempt's span context and triggering enqueue span. Record `app.retry.of` and `app.resume.from` for queryability. This retry policy is editorial; OpenTelemetry documents the underlying link mechanism.[12] Never reuse span IDs or reparent an already completed span. Carry allowed context across worker and tool boundaries, without propagating private baggage to an untrusted service.

## Recommended operation spans and measurements

Create spans for workflow execution, agent invocation, model calls, tool execution, retrieval, memory reads and writes, and approval waits. Record tool name, schema version, call ID, authorization decision, and a verified effect identifier. Retrieval spans record collection version, document IDs, ranks, and scores, not document bodies by default. Memory spans record operation, namespace, revision, hit count, and expiry. Approval spans record request ID, policy version, decision, timeout, and pseudonymous approver. Keep [[human-approval]] distinct from successful execution.

Record queue wait, execution latency, first-token latency, approval wait, retry count, and cancellation acknowledgement. Store requested and effective model identifiers when observable. Collect provider-reported input and output tokens, cache details, and usage provenance. The experimental GenAI document treats detailed usage counts as subsets of totals.[2] Do not add those subsets again. Compute estimated cost with currency and a price-table version. Distinguish missing usage from zero and estimates from invoices.

Maintain a business outcome field separate from span error status: success, partial, rejected, cancelled, timeout, or unknown. Attach verifier result and version, deployment revision, prompt version, and experiment assignment. Sum billable model-call costs once across attempts, not both leaf and aggregate spans.

## Recommended privacy and multimodal boundaries

Apply allowlists and [[agent-security]] policy before export, including local exporter queues, disk spools, crash logs, and alternate vendor routes. Omit credentials, headers, environment values, private prompts, and raw tool arguments by default. Redact approved content inside the trusted boundary. Record policy version, content omission, redaction count, and truncation, without copying removed values into diagnostic messages.

OpenInference permits image URLs or base64 content, audio transcripts, video references, and opaque provider reasoning fields.[3] Permission to represent a payload is not permission to retain it. Export MIME type, size, transformation version, and an access-controlled artifact ID instead. Strip signed URLs. Keep originals, OCR, thumbnails, audio, and redaction maps in a separate authorized store. If a format lacks a tested scrubber, omit it. Check leakage and false positives using synthetic canaries and approved samples. A model-based scrubber or checker cannot establish zero leakage.[7]

## Recommended sampling, retention, and delivery

Head sampling cannot ensure retention of every error; tail sampling can inspect later spans but needs stateful capacity.[5] Start with unsampled aggregate outcome counters and histograms. Retain error, timeout, retry-exhaustion, approval-denial, and unusual-cost traces plus a random baseline. If upstream head sampling drops a trace, downstream tail sampling cannot recover it. Record sampling policy and probability. Do not estimate population failure rates from an error-enriched sample alone.

Use bounded asynchronous export, sending queues, retries, and persistent storage where justified. Collector documentation lists queue overflow, retry expiry, crashes, and storage failures as data-loss paths.[4] Alert on queue capacity, failed sends, dropped spans, disk exhaustion, and ingestion delay. If the vendor is unavailable, preserve business execution and expose telemetry loss rather than blocking every tool call.

Choose retention by data class and incident-response needs, not vendor defaults. A proposed starting policy is 14 days for sanitized traces, 90 days for aggregate metrics, and no raw payload retention without authorization. Enforce deletion in artifacts, spools, backups, and eval copies. Extend incident retention only through an explicit hold.

## Recommended replay, feedback, and queries

A trace is not durable execution state or an exact replay guarantee. Redaction, sampling, missing spans, changed models, and mutable external systems limit reconstruction. Debug replay uses versioned inputs and sandboxed tools, with external writes disabled or stubbed. Store necessary opaque continuation data only under an approved replay policy. Require agent summaries to cite span IDs and separate observations from hypotheses.

Turn reviewed production failures into versioned [[evals]] cases with consent, lineage, a failure label, and an expected outcome. Preserve a representative baseline and holdout set. [[software-factories]] use those cases as release feedback, not automatic permission to deploy a proposed fix. Link [[durable-agents]] recovery records to traces without making telemetry the recovery database.

Provide read-only, tenant-scoped queries that answer:

- Which workflow versions have higher failed-run rates and p95 latency?
- Which runs spend most cost on retries, and which step repeats?
- Which retrieval revisions correlate with failed verification?
- Which approvals time out, and which cancellations lack acknowledgement?
- Which exported records violate payload policy or arrive with missing spans?

For a proposed per-run `run_summary` view, these SQL queries group outcomes and identify runs dominated by retry cost. The view is an application adapter, not an OTel table or an implemented database here.

```sql
SELECT workflow_version, outcome, COUNT(*) AS runs
FROM run_summary
GROUP BY workflow_version, outcome;

SELECT run_id, retry_cost_usd, total_cost_usd
FROM run_summary
WHERE retry_cost_usd > total_cost_usd / 2
ORDER BY retry_cost_usd DESC;
```

## Acceptance checks and decision boundaries

Before adoption, demonstrate retry and restart identity continuity, links across attempts, complete operation coverage, and cost reconciliation without double counting. Inject secrets into text, errors, images, audio, and tool results. Confirm that no canary reaches any exporter or spool. Test tenant access, artifact deletion, and replay isolation.

Force exporter outage, queue overflow, and disk exhaustion. Verify loss alerts and bounded application overhead on representative workloads. Validate sampling with late errors and long approval waits. Rerun vendor learning tests after SDK upgrades. Reconstruct one incident and promote an authorized failure into an eval with a passing regression check.

These are acceptance criteria, not claims of tests executed here. No runtime instrumentation, privacy audit, or vendor comparison was performed. Refresh experimental conventions when versions change. This guide does not endorse the episode's numerical serialization-overhead estimates or its broad legal statements.

## Sources

[1] https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/6fd0d763a092db245a54104fc1124031eb3c51d2/docs/gen-ai/README.md | research/observability/recovered-primary-01.md
[2] https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/6fd0d763a092db245a54104fc1124031eb3c51d2/docs/gen-ai/gen-ai-agent-spans.md | research/observability/recovered-primary-02-full.md
[3] https://arize-ai.github.io/openinference/spec/semantic_conventions.html | research/observability/recovered-primary-03.md
[4] https://opentelemetry.io/docs/collector/resiliency/ | research/observability/recovered-primary-04.md
[5] https://opentelemetry.io/docs/concepts/sampling/ | research/observability/recovered-primary-05.md
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-07-agent-observability/transcript.txt | raw/upstream/2026-07-07-agent-observability/transcript.txt
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/transcript.txt | raw/upstream/2026-03-03-pii-redaction-and-sensitive-data-scrubbing/transcript.txt
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-14-sota-coding-agent-benchmarks/transcript.txt | raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt
[9] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt | raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt
[10] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-15-performance-engineering/transcript.txt | raw/upstream/2026-09-15-performance-engineering/transcript.txt
[11] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-10-agentic-backpressure-deep-dive/transcript.txt | raw/upstream/2026-02-10-agentic-backpressure-deep-dive/transcript.txt
[12] https://opentelemetry.io/docs/concepts/signals/traces/ | research/observability/primary-06-traces.md
