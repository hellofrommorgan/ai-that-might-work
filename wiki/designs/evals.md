---
{
  "id": "evals",
  "title": "Agent evals",
  "type": "design",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "tags": [
    "evals",
    "autonomous-agents",
    "observability",
    "security",
    "performance",
    "multimodal"
  ],
  "sources": [
    {
      "path": "research/evals/2026-10-12-01-demystifying-evals-for-ai-agents.md",
      "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
      "note": "[1] Primary source or inspected episode implementation."
    },
    {
      "path": "research/evals/2026-10-12-02-2406.12045v1.md",
      "url": "https://arxiv.org/html/2406.12045v1",
      "note": "[2] Primary source or inspected episode implementation."
    },
    {
      "path": "research/evals/2026-10-12-03-2404.07972v2.md",
      "url": "https://arxiv.org/html/2404.07972v2",
      "note": "[3] Primary source or inspected episode implementation."
    },
    {
      "path": "research/evals/2026-10-12-04-infrastructure-noise.md",
      "url": "https://www.anthropic.com/engineering/infrastructure-noise",
      "note": "[4] Primary source or inspected episode implementation."
    },
    {
      "path": "research/evals/2026-10-12-05-why-we-no-longer-evaluate-swe-bench-verified.md",
      "url": "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified",
      "note": "[5] Primary source or inspected episode implementation."
    },
    {
      "path": "research/evals/2026-10-12-06-judge-calibration.md",
      "url": "https://arxiv.org/html/2306.05685v3",
      "note": "[6] Primary source or inspected episode implementation."
    },
    {
      "path": "research/evals/2026-10-12-07-evaluation-best-practices.md",
      "url": "https://developers.openai.com/api/docs/guides/evaluation-best-practices",
      "note": "[7] Primary source or inspected episode implementation."
    },
    {
      "path": "research/evals/2026-10-12-08-agent-evals.md",
      "url": "https://developers.openai.com/api/docs/guides/agent-evals",
      "note": "[8] Primary source or inspected episode implementation."
    },
    {
      "path": "research/evals/2026-10-12-09-openai-deprecations.md",
      "url": "https://developers.openai.com/api/docs/deprecations",
      "note": "[9] Primary source or inspected episode implementation."
    },
    {
      "path": "raw/upstream/2025-05-13-designing-evals/hello.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/hello.py",
      "note": "[10] Primary source or inspected episode implementation."
    },
    {
      "path": "raw/upstream/2025-09-23-evals-for-classification/tests/integration/test_pipeline_accuracy.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-23-evals-for-classification/tests/integration/test_pipeline_accuracy.py",
      "note": "[11] Primary source or inspected episode implementation."
    },
    {
      "path": "raw/upstream/2025-12-02-multimodal-evals/transcript.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/transcript.md",
      "note": "[12] Parent inspected cited transcript passages; full episode review is in the corpus audit."
    },
    {
      "path": "raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-14-sota-coding-agent-benchmarks/transcript.txt",
      "note": "[13] Parent inspected cited transcript passages; full episode review is in the corpus audit."
    },
    {
      "path": "raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/transcript.txt",
      "note": "[14] Parent inspected cited transcript passages; full episode review is in the corpus audit."
    },
    {
      "path": "raw/upstream/2026-08-04-slop-code-bench/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-04-slop-code-bench/transcript.txt",
      "note": "[15] Parent inspected cited transcript passages; full episode review is in the corpus audit."
    },
    {
      "path": "raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt",
      "note": "[16] Parent inspected cited transcript passages; full episode review is in the corpus audit."
    }
  ],
  "confidence": "medium",
  "status": "current",
  "summary": "Evaluate complete agent configurations through verified outcomes, calibrated graders, repeated trials, controlled environments, and explicit release limits. Includes current benchmark and platform caveats.",
  "relationships": [
    {
      "target": "aitw-005",
      "type": "supports",
      "evidence": "[10] The early lesson-plan harness makes rubric fields executable but has a cost assertion mismatch."
    },
    {
      "target": "aitw-024",
      "type": "challenges",
      "evidence": "[11] The classification harness excludes exceptions from its collected-result accuracy denominator."
    },
    {
      "target": "verification-gates",
      "type": "depends-on",
      "evidence": "Editorial classification. Independent outcome and forbidden-effect checks must reject known bad results."
    },
    {
      "target": "observability",
      "type": "depends-on",
      "evidence": "[8] Trace grading depends on captured workflow evidence; recommendations connect traces to outcomes."
    },
    {
      "target": "software-factories",
      "type": "supports",
      "evidence": "Editorial classification. Exact-commit outcome verification and protected acceptance checks gate unattended changes."
    },
    {
      "target": "durable-agents",
      "type": "discusses",
      "evidence": "Editorial classification. Duplicate delivery, recovery, cancellation, and uncertain writes require representative end-to-end trials."
    },
    {
      "target": "model-selection",
      "type": "supports",
      "evidence": "[1][4][5] Model and harness comparisons need workload fit and controlled trial conditions."
    },
    {
      "target": "aitw-035",
      "type": "supports",
      "evidence": "[12] Historical episode evidence informs the scoped evaluation recommendations. Speaker reports are not independently reproduced benchmarks."
    },
    {
      "target": "aitw-065",
      "type": "supports",
      "evidence": "[13] Historical episode evidence informs the scoped evaluation recommendations. Speaker reports are not independently reproduced benchmarks."
    },
    {
      "target": "aitw-067",
      "type": "supports",
      "evidence": "[14] Historical episode evidence informs the scoped evaluation recommendations. Speaker reports are not independently reproduced benchmarks."
    },
    {
      "target": "aitw-068",
      "type": "supports",
      "evidence": "[15] Historical episode evidence informs the scoped evaluation recommendations. Speaker reports are not independently reproduced benchmarks."
    },
    {
      "target": "aitw-070",
      "type": "supports",
      "evidence": "[16] Historical episode evidence informs the scoped evaluation recommendations. Speaker reports are not independently reproduced benchmarks."
    }
  ]
}
---


# Agent evals

As of 2026-10-12. This is a reference design, not a benchmark run. It separates documented methods, inspected episode code, and editorial recommendations. No model ranking or production reliability estimate is claimed.

## Current evidence and its limits

Anthropic's January 2026 engineering guide distinguishes a task, repeated trials, graders, a complete trace, and the final environment outcome.[1]
A booking confirmation in chat is not the same as a reservation in the database.[1]
The evaluated system includes the model and agent harness together.[1]
The older tau-bench paper supplies a concrete end-state database comparison and repeated-trial consistency metric. Its 2024 model scores are historical, not today's frontier ranking.[2]
OSWorld similarly uses initial environment setup and execution-based checks of real computer tasks.[3]

February 2026 primary reports complicate leaderboard interpretation. Anthropic reports a six-percentage-point spread across its Terminal-Bench resource configurations, with smaller effects under moderate headroom.[4] OpenAI reports flawed tests in an audited hard subset of SWE-bench Verified and evidence of training contamination, then recommends another benchmark.[5] The reported flaw rate is not a random-sample estimate for every benchmark. Both reports motivate local validation rather than treating any replacement leaderboard as universal proof.

There is also a current platform boundary. OpenAI's deprecation page schedules existing Evals to become read-only on October 31, 2026 and the dashboard and API to shut down on November 30, 2026.[9] Its evaluation-method guidance remains useful, but a new durable evaluation system should not depend on the retiring product. That is an editorial recommendation based on the captured timeline. Recheck the dates before migration.

## Lessons from inspected episode implementations

The [[aitw-005]] lesson-plan example preserves the generated plan and structured evaluation together, then checks pacing, bias fields, and estimated cost. Its committed assertion requires `estimatedCosts < 0`, not a free plan's zero cost. The file defines test functions without calling them through an entry point.[10] This is inspected code, not evidence of a successful live test suite.

The [[aitw-024]] classification harness records intermediate candidates and distinguishes candidate-retrieval misses from final-selection errors. However, it catches per-case exceptions and continues without adding a result. Accuracy and `total_tests` use the number of collected results.[11] An execution failure can therefore disappear from that displayed denominator. Recommendation: every scheduled case must have a terminal result, and completion rate must accompany conditional accuracy. These examples show that the evaluator itself needs review. They do not establish any current product accuracy.

## Evolution toward full-system evaluation

In December's [[aitw-035]], the receipt dashboard checks arithmetic invariants, yet a discount classified as a negative product line can still produce the correct total.[12]
Consistency is useful evidence, not ground-truth extraction accuracy. The speakers discuss building reviewed examples from failures rather than assuming a perfect answer key already exists.[12]

July's [[aitw-065]] distinguishes functional and regression checks from test-quality checks that run generated tests against pre-patch code.[13]
It also questions whether a completed ticket predicts the codebase's ability to accommodate future work. That is an attributed argument, not a measured maintainability limit.[13]

In [[aitw-067]], Kevin proposes comparing structured outputs from incumbent and candidate models, then asking humans to label disagreements.[14]
This measures similarity before independent correctness. Recommendation: also sample agreements, since both systems can share the same error. In August's [[aitw-068]], Dex presents incremental requirements and historical-regression checks, but calls his provider comparison a single run without statistical significance.[15]
Do not use its displayed percentages as a current provider ranking.

The [[aitw-070]] discussion reports invalid-state representations despite green agent-written tests.[16]
Its compounding forecasts remain speculation, not measured results. Recommendation: compare evolving requirements, protected behavior checks, and human representation review. A changed success definition, a passing invariant, and a verified user outcome are different results.

## Recommended evaluation contract

The following architecture is editorial recommendation informed by the cited sources.

Version a task record containing the user goal, authorized effects, forbidden effects, initial state, permitted tools, reference outcome, grader revision, provenance, and risk class. Version the candidate configuration too: model snapshot, instructions, tool schemas, retrieval and memory policy, runtime image, dependency versions, and budgets. A prompt-only comparison cannot establish the behavior of a changed orchestration system.

Keep distinct outcome, policy, and operational results. Check persisted artifacts or receiving-system state for success. Check unauthorized writes, cross-tenant access, secret leakage, and approval bypass independently. Record refusal or safe escalation as the expected outcome when the task is impermissible. Do not award an aggregate quality score that compensates for a failed mandatory safety condition.

Use deterministic [[verification-gates]] where requirements are executable. Allow different valid implementations and action sequences. Constrain a trajectory only when ordering is part of the requirement, such as authorization before a payment. Anthropic warns that exact tool-sequence checks can reject valid alternatives.[1] For GUI tasks, verify the saved file or backend state rather than a success toast alone.[3]

Reserve model graders for dimensions that need judgment. Use explicit rubrics, blinded examples, an unknown outcome, and human calibration. The LLM-as-a-judge paper documents position, verbosity, and self-preference biases in its studied setting.[6] Its historical agreement result is not a guarantee for another domain or judge. Recommendation: randomize answer order, compare disagreement by failure class, retain grader inputs and outputs, and rerun calibration after changing the rubric or judge. Human agreement can also be imperfect; document adjudication rather than hiding it.[7]

## Dataset and harness boundaries

Recommendation: combine representative tasks, real incidents, edge cases, negative cases, and adversarial inputs. Keep source consent, redaction, retention, and access controls with each example. Separate a development set, regression set, and protected holdout. Group near-duplicates and related incidents before splitting. Record synthetic examples as synthetic, and confirm that a human or reference implementation can actually satisfy the task and its grader.

Each trial needs a clean environment, independent task identity, and bounded model, tool, elapsed-time, and spend budgets. Pin CPU and memory guarantees separately from hard limits. Anthropic's resource experiments show why runtime conditions are experimental variables, not neutral details.[4] Record provider incidents and harness failures without quietly deleting them. Report agent-only diagnosis alongside end-to-end service reliability so neither interpretation hides the other.

For [[durable-agents]], exercise a crash after an external effect but before acknowledgment, duplicate delivery, expired approval, stale worker writes, cancellation, and resumption. The verifier must inspect the receiving system for one logical effect. A replayed transcript is not proof of safe replay. For [[software-factories]], protect acceptance policy from the generating worker and verify the exact candidate commit. Include later change requests to expose representations that pass today's tests but impede tomorrow's work. That last criterion is a local recommendation, not a validated generic maintainability metric.

## Comparison, release, and feedback

Recommendation: compare candidates on the same tasks and conditions, repeat trials, and publish per-task outcomes plus uncertainty. Distinguish first-attempt success from success after a stated retry budget. `pass@k` asks whether at least one attempt succeeds; `pass^k` asks whether all trials succeed.[1][2] Neither metric substitutes for cost per accepted result or the actual retry policy users experience. Do not infer independent trial probabilities when shared outages or state cause correlated failures.

Set release requirements before inspecting candidate scores. Keep critical negative cases as hard gates, then apply workload-specific quality, completion, latency, and cost limits. Run regressions whenever model, instructions, tools, memory, runtime, dataset, or grader changes. A changed grader invalidates an unexplained before/after comparison.

Connect [[observability]] to the trial record. OpenAI describes traces as the workflow record of model calls, tool calls, guardrails, and handoffs, with graders for structured criteria.[8] Recommendation: trace ids must resolve to task, attempt, configuration, approval, and verified outcome. Sample both successes and failures for human review. After offline acceptance, a separately authorized, restricted canary and controlled live experiment can check distribution drift and user outcomes. Offline success is not permission to deploy.

## Acceptance checks and remaining uncertainty

Before relying on this design, demonstrate that the grader rejects a narrated success with no external effect, a missing trial, a leaked secret, an unauthorized write, and a known incorrect artifact. Confirm that a correct alternative solution passes. Restore a clean environment between trials and reproduce a reference result. Check that the holdout and protected grader cannot be read or changed by the candidate. Record disagreements and ungradable cases explicitly.

No benchmark, paid API evaluation, user study, or deployment was executed for this guide. Research captures support the documented methods and attributed reports. Episode-code findings support only the inspected implementations. Release thresholds and reliability claims require measurements on the reader's system. The upcoming October 20 production-data episode supplies no evidence.

## Sources

[1] https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents — Demystifying evals for AI agents \ Anthropic
[2] https://arxiv.org/html/2406.12045v1 — 𝜏-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains
[3] https://arxiv.org/html/2404.07972v2 — OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments
[4] https://www.anthropic.com/engineering/infrastructure-noise — Quantifying infrastructure noise in agentic coding evals \ Anthropic
[5] https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified — Why SWE-bench Verified no longer measures frontier coding capabilities | OpenAI
[6] https://arxiv.org/html/2306.05685v3 — Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena
[7] https://developers.openai.com/api/docs/guides/evaluation-best-practices — Evaluation best practices
[8] https://developers.openai.com/api/docs/guides/agent-evals — Evaluate agent workflows
[9] https://developers.openai.com/api/docs/deprecations — Deprecations
[10] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/hello.py — raw/upstream/2025-05-13-designing-evals/hello.py
[11] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-23-evals-for-classification/tests/integration/test_pipeline_accuracy.py — raw/upstream/2025-09-23-evals-for-classification/tests/integration/test_pipeline_accuracy.py
[12] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-02-multimodal-evals/transcript.md — Multimodal Evals
[13] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-14-sota-coding-agent-benchmarks/transcript.txt — SOTA Coding Agent Benchmarks
[14] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-28-your-model-is-already-obsolete/transcript.txt — Your Model is Already Obsolete
[15] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-04-slop-code-bench/transcript.txt — SlopCodeBench
[16] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt — syncs and A/B testing 200 agents
