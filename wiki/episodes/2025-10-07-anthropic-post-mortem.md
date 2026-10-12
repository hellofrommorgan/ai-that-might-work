---
{
  "id": "aitw-026",
  "title": "Anthropic Post Mortem",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "episode_date": "2025-10-07",
  "tags": [
    "observability",
    "evals",
    "context-engineering",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-10-07-anthropic-post-mortem/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-07-anthropic-post-mortem/README.md",
      "note": "Source [1]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2025-10-07-anthropic-post-mortem/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-07-anthropic-post-mortem/meta.md",
      "note": "Source [2]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/captions/2025-10-07-anthropic-post-mortem.txt",
      "url": "https://youtu.be/bLx-UlRTiEw",
      "note": "Source [3]; recovered full English captions, hash pinned in data/transcript-recovery.json; evidence quotes in audit/citations-03.json."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "Vaibhav and Aaron discuss reported provider-quality failures, rollback and user-derived evaluation; full captions qualify the recap’s vocabulary example, context advice, and unsupported diagnostic claims.",
  "relationships": [
    {
      "target": "observability",
      "type": "discusses",
      "evidence": "The speakers recommend product-quality proxies, customer feedback, and rapid separation of application, prompt, and provider faults.[3]"
    },
    {
      "target": "evals",
      "type": "discusses",
      "evidence": "The discussion emphasizes continuously sampled production cases spanning actual user behavior, not a fixed universal test count.[3]"
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "The context advice is qualified as using the least tokens needed to represent the problem, not blindly truncating useful information.[3]"
    },
    {
      "target": "tool-boundaries",
      "type": "discusses",
      "evidence": "Editorial classification: the notes on integrations and visual-workflow complexity concern application/tool boundaries.[1]"
    }
  ]
}
---

# Anthropic Post Mortem

## Synopsis and evidence scope

Vaibhav and guest Aaron discuss a provider postmortem, then visual agent builders and coding workflows.[2][3] Recovered full captions supply the conversation behind the README recap. The hosts explicitly say there is no code today.[3] This page records their interpretations and advice, not an independently reproduced Anthropic incident analysis.

The discussion connects [[observability]], [[evals]], and [[context-engineering]] to subtle answer-quality failures. A successful HTTP response need not mean a correct output, and provider changes can affect an otherwise unchanged application.[3]

## Findings and recap corrections

The hosts discuss context-window routing, output corruption, and precision-sensitive token selection as separate failure topics.[3] Their explanations mix commentary on the report with inference about internals. Vaibhav explicitly labels the proposed short-context and long-context model variants as a suspicion, not confirmed architecture.[3] The two-million-token vocabulary and machine partition sizes are illustrative; he says he does not know the actual vocabulary size.[3] The README's unqualified architecture wording therefore overstates the recording.[1][3]

The context advice also has a boundary. After recommending less context, Vaibhav clarifies that he means the least tokens needed to represent the problem, not artificially removing useful context.[3] That supports intentional representation, not a universal accuracy gain from truncation. Traffic percentages and incident dates remain uncorroborated because the underlying report was not independently captured. The recap's date and numerical labels should not become provider facts.[1]

For detection, Aaron gives a concrete bank-statement example: calculate whether line items add up to the claimed total.[3] The README expands this into checksums and structured-output validation, but the full conversation does not demonstrate those diagnostic mechanisms.[1][3] The supported example is a task-specific arithmetic consistency check, not a general hallucination detector.

The hosts recommend customer feedback and product-quality proxies, such as retention or conversation length, because failures can be subtler than server errors.[3] They want debugging to distinguish application infrastructure, prompt, and provider behavior quickly.[3] These are operating recommendations, not a tested monitoring implementation or proof that social sentiment alone is sufficient.

Aaron favors slow rollout, feature flags, and rollback before prolonged diagnosis. The hosts use persistence of a failure after rollback as a lead for investigating provider behavior or switching models.[3] That narrows investigation but cannot uniquely prove a provider fault.

The evaluation discussion rejects quantity as the only criterion. Cases must span actual user behavior, and new production examples should continuously refresh the dataset.[3] A briefly mentioned test-count heuristic is not a universal coverage rule. The speakers acknowledge that task quality can be hard to define.[3]

Visual-builder integrations can help nontechnical users produce familiar artifacts, but complex schemas and reusable operations recreate programming concerns.[3] This provides a connection to [[tool-boundaries]], not a tested builder architecture. In the closing discussion, the hosts report dynamic schema use and propose engineers fixing type contracts while non-engineers edit other behavior. They frame that separation as an idea under consideration.[3]

## Implementation lessons and editorial applicability

Editorial recommendation: record application revisions, prompts, context settings, provider versions, and affected tasks when quality changes. Keep rollback independent of causal diagnosis. Pair structural validation with task-specific correctness checks, and turn concrete user failures into regression cases. Treat social reports and model swaps as investigative leads rather than conclusive attribution.

## Limits

Full captions remove the no-transcript limitation, but do not independently verify the provider report, hardware explanations, percentages, product timelines, or anecdotal outcomes. Caption errors affect exact terminology. No benchmark or runnable diagnostic code is captured. Historical status and medium confidence apply to the discussion, not to every external factual assertion.[1][3]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-07-anthropic-post-mortem/README.md | README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-10-07-anthropic-post-mortem/meta.md | meta.md
[3] https://youtu.be/bLx-UlRTiEw | Recovered full English captions: aitw-026
