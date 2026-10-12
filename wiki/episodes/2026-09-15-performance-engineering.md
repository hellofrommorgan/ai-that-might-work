---
{
  "id": "aitw-074",
  "title": "performance engineering",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "performance",
    "observability",
    "context-engineering",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-09-15-performance-engineering/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-15-performance-engineering/README.md"
    },
    {
      "path": "raw/upstream/2026-09-15-performance-engineering/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-15-performance-engineering/meta.md"
    },
    {
      "path": "raw/upstream/2026-09-15-performance-engineering/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-15-performance-engineering/transcript.txt"
    },
    {
      "path": "raw/upstream/2026-09-15-performance-engineering/email.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-15-performance-engineering/email.md"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Runtime performance work separates deletion, redesign, and isolated measurement; per-core span-ID blocks illustrate reduced coordination without a captured benchmark or patch.",
  "relationships": [
    {
      "target": "observability",
      "type": "discusses",
      "evidence": "[49] Process and per-core counters reduce span-ID allocation overhead."
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "[49] Separate deletion checks, isolated measurements, and empirical hypothesis tests."
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "[49] Annotations, read-only questions, and repeated constraint restatement."
    },
    {
      "target": "aitw-039",
      "type": "contrasts-with",
      "evidence": "Editorial comparison of runtime overhead with the earlier application-latency topic."
    }
  ]
}
---

# performance engineering

## Episode evidence

The September 15, 2026 session has a committed transcript and authored notes.[48][49][46]
Vaibhav is joined in the discussion by Boundary runtime engineer Kai and Tomas Senart, identified as building PerfLoop in the authored email.[49][47]
Although the metadata markets optimization of AI workloads, the substantive examples concern BAML runtime overhead, telemetry identifiers, measurement discipline, and the limits of coding-agent implementation.[49]

## Findings and speaker claims

Vaibhav describes separating performance design from implementation and says agents struggle when asked to preserve an old system while constructing its replacement.[49]
His reported remedy is a deletion-only pass, repeated checks that obsolete fields are gone, and a fresh context for the new design.[49]
Kai gives a related account of agents copying nearby legacy patterns.[49]
These are practitioner reports, not a controlled comparison of model reliability.

The speakers say reliable measurements become the constrained resource once agents can generate changes rapidly.[49]
They describe avoiding other worktrees and noisy local applications during fine-grained benchmarks and doing planning work while measurements run.[49]
Tomas describes a hypothesis-driven optimization loop and contrasts finding some security weaknesses with eliminating the specific bottleneck that still dominates performance.[49]
That analogy does not establish a universal rule that every remaining slowdown makes every optimization worthless.

## Mechanisms in the runtime example

The telemetry example replaces per-call UUID generation with a process-level identity and a cheaper incrementing span identifier.[49]
Each core reserves a chunk from a shared 64-bit counter, issues local identifiers, and returns to the atomic counter only when that allocation runs out.[49]
The transcript describes chunks of two to the twelfth power; the notes name 4096 identifiers.[49][46]
This amortizes coordination rather than requiring shared atomic work on every span.[49]
It is a concrete connection between [[observability]] and a performance budget, not a recommendation to remove tracing indiscriminately.

For difficult edits, Vaibhav annotates code directly, asks a read-only side agent clarifying questions, and periodically has the model restate important decisions.[49]
These techniques preserve constraints during ongoing revision.[49]
Tomas describes his service collecting candidate performance patterns from code and telemetry and testing hypotheses, including suggestions submitted through MCP.[49]
That description does not supply the service's implementation or independently verified speedups.

## Limits and verification boundary

The capture contains no runtime patch, benchmark harness, raw timing distribution, hardware configuration, or stress test for identifier uniqueness. The described local counter strategy is therefore a speaker-explained mechanism, not code verified by this compilation. The metadata lists Dex in its speaker boilerplate, whereas the transcript and email identify Kai and Tomas as participants.[48][49]
Neither historical provider capabilities nor claimed nanosecond costs should be read as current measured facts.

## Editorial applicability

Recommendation: delete obsolete behavior in a separately checked change, preserve correctness and compatibility invariants, then measure the replacement on an isolated representative workload. [[verification-gates]] should require raw measurements and semantic checks before accepting a faster-looking design. [[context-engineering]] is an editorial connection for explicit constraints and restatement. [[aitw-039]] offers an archive contrast with application-level latency and semantic streaming. This episode contributes a detailed engineering method and one telemetry design, while leaving reproducibility and general performance gains unproven.

## Sources

[46] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-15-performance-engineering/README.md — aitw-074 README.md
[47] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-15-performance-engineering/email.md — aitw-074 email.md
[48] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-15-performance-engineering/meta.md — aitw-074 meta.md
[49] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-15-performance-engineering/transcript.txt — aitw-074 transcript.txt
