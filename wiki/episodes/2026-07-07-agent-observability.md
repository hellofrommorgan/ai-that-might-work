---
{
  "id": "aitw-064",
  "title": "agent observability",
  "type": "episode",
  "created": "2026-10-12",
  "updated": "2026-10-12",
  "tags": ["observability", "autonomous-agents", "tooling", "performance", "security", "product-engineering"],
  "sources": [
    {
      "path": "raw/upstream/2026-07-07-agent-observability/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-07-agent-observability/transcript.txt",
      "note": "Complete committed transcript reviewed, lines 1-826, 00:00.941-01:00:51.022."
    },
    {
      "path": "raw/upstream/2026-07-07-agent-observability/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-07-agent-observability/README.md",
      "note": "Pinned episode notes; broad instrumentation claims qualified against the transcript."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "A live image-generation tracing demo exposes a missing retry-counter increment, then motivates typed trace queries, selective payload capture, and evidence-focused agent investigation rather than automatic root-cause conclusions.",
  "relationships": [
    {"target": "observability", "type": "supports", "evidence": "[1] 00:19:00-00:47:36 argues for wide events, call traces, typed queries, and instrumentation before incidents; the support is a demo and design discussion, not production benchmarking."},
    {"target": "autonomous-agents", "type": "discusses", "evidence": "[1] 00:58:50-01:00:35 describes subagent telemetry investigation and explicitly warns that agent conclusions can be false."},
    {"target": "agent-security", "type": "discusses", "evidence": "[1] 00:38:17-00:39:08 describes omission of risky headers and environment-variable values; it does not prove comprehensive secret redaction."},
    {"target": "evals", "type": "supports", "evidence": "Editorial classification: [1] 00:55:49-00:56:45 proposes comparing intended call structure with observed execution. Turning this comparison into regression evals is a recommendation, not a demonstrated episode result."}
  ]
}
---

# agent observability

## Synopsis

The July 7, 2026 discussion starts with a problem created by AI-written code.[1][2] If engineers no longer inspect every line, they still need to understand actual execution. Vaibhav describes reading low-level code, invariants, and interfaces while relying on observability for much of the remaining behavior. Dex connects the topic to metrics, wide events, and distributed tracing, arguing that rich captured data allows questions that engineers did not anticipate when they instrumented a service.[1]

The speakers distinguish aggregate health from the experience of particular users. Vaibhav argues that more capable agents can attract harder requests and higher expectations, so more disappointing outcomes need not mean the system deteriorated. This is an interpretation of changing usage, not a measured reliability trend. Their practical concern is hindsight. Instrumentation must exist before an incident if investigators are to reconstruct what happened without reproducing it blindly.[1]

A live image-generation example makes that argument concrete. The pipeline generates an image, evaluates it, and retries a low score, supposedly within three attempts. During execution, Vaibhav notices too many iterations and identifies a missing counter increment. He cancels the run and changes the code. Editing also loses source maps, prompting reruns. The transcript describes a waterfall and flame graph that expose nested function calls and time spent on HTTP sending. These are live debugging observations, not evidence that the beta tooling finished without further problems.[1]

The discussion then asks how agents should consume these traces. Instead of sending whole logs or relying only on visualizations, Vaibhav proposes code-shaped, typed queries over arguments, outputs, function names, and latency. An agent could ask which calls made an HTTP request or filter image-generation runs by input length and elapsed time. The intended benefit is selective retrieval of relevant execution evidence. The notes emphasize instrumentation by default, but the transcript qualifies value capture because copying and exporting payloads consumes resources.[1][2]

The closing conversation connects design-time call structures, code visualization, and execution traces. Observed behavior could expose gaps in the original plan and inform the next design. In the final Q&A, Dex describes shared telemetry instrumentation and subagents that investigate logs and tracing platforms, then produce incident reports. He also warns that Claude sometimes invents conclusions. Asking for an account of what happened, rather than a confident diagnosis, preserves a role for human judgment.[1]

## Technical findings

The image-loop failure demonstrates the value of runtime evidence for [[observability]], including before a function finishes.[1] Typed trace querying remains a proposed interface, not a successfully executed query.[1]

Capture policy is selective. Vaibhav describes recording LLM inputs and outputs, deduplicating repeated images, recording external fetches, and omitting headers and environment-variable values. This connects to [[agent-security]], without establishing complete redaction.[1] His criticism of OpenTelemetry's attribute types and serialization overhead is an episode argument, not an independently verified specification or benchmark.[1]

## Implementation lessons

Editorial recommendations: instrument shared service entry points before incidents, then test whether the captured calls explain failures. Separate execution structure from payload capture, and define privacy, sampling, and export-cost limits. Give [[autonomous-agents]] bounded telemetry queries and require their reports to separate observed events from hypotheses. Convert reviewed plan-versus-execution discrepancies into [[evals]] rather than accepting summaries as proof.

## Limits

No implementation files accompany the captured transcript. Source-map loss and reruns limit claims about the demo's final state. No overhead, diagnosis-accuracy, redaction, or reliability measurement was reproduced. Transcript recognition errors and absent visual review add uncertainty. The broad instruction to trace everything does not remove the stated performance and data-capture tradeoffs.[1]

## Editorial applicability

Use this historical episode when designing agent-assisted incident investigation. It supports evidence retrieval and human review, not deterministic replay, exhaustive capture, or autonomous root-cause authority.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-07-agent-observability/transcript.txt
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-07-agent-observability/README.md
