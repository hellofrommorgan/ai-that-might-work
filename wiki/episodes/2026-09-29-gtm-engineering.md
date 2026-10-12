---
{
  "id": "aitw-076",
  "title": "GTM Engineering and AI at Rippling",
  "type": "episode",
  "created": "2026-10-12",
  "updated": "2026-10-12",
  "tags": ["autonomous-agents", "context-engineering", "tooling", "evals", "performance", "product-engineering", "human-approval"],
  "sources": [
    {
      "path": "raw/upstream/2026-09-29-gtm-engineering/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-29-gtm-engineering/transcript.txt"
    },
    {
      "path": "raw/upstream/2026-09-29-gtm-engineering/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-29-gtm-engineering/README.md"
    },
    {
      "path": "raw/upstream/2026-09-29-gtm-engineering/email.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-29-gtm-engineering/email.md"
    },
    {
      "path": "raw/upstream/2026-09-29-gtm-engineering/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-29-gtm-engineering/meta.md"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "John Kutay describes Rippling's internal GTM agents evolving from fixed retrieval tools to text-to-SQL, with warehouse controls, task-specific model tests, and CI evaluations corrected by user feedback.",
  "relationships": [
    {"target": "context-engineering", "type": "discusses", "evidence": "Semantic mappings, skills and retrieved warehouse data supply context for internal GTM questions [1]."},
    {"target": "tool-boundaries", "type": "discusses", "evidence": "Fixed-query retrieval tools precede agent-written SQL with parser-based checks [1]."},
    {"target": "verification-gates", "type": "discusses", "evidence": "SQL validation and CI evaluations are described, without captured enforcement code [1]."},
    {"target": "model-selection", "type": "discusses", "evidence": "Jev performed differently for answer sufficiency and classification in John's internal tests [1]."},
    {"target": "evals", "type": "discusses", "evidence": "Internal benchmarks, CI and user feedback form a reported evaluation loop [1]."},
    {"target": "software-factories", "type": "contrasts-with", "evidence": "Editorial classification. John reports a user-request-to-PR pipeline but explicitly declines to call it a software factory yet [1]."}
  ]
}
---

# GTM Engineering and AI at Rippling

## Synopsis

On September 29, 2026, John Kutay joins the hosts to describe internal growth and go-to-market AI engineering at Rippling.[4][1] The README and follow-up email summarize a shift from BI reports toward conversational analysis in sales and marketing work.[2][3] John's example is a marketer asking what performed well, then using historical email results and job-title segments to inform campaign copy.[1] He frames this as data engineering plus an operational interface, not replacing the need to organize warehouse data.[1]

## Technical findings

The first phase exposes retrieval as tools. Deterministic code executes predefined SQL, such as a specific query behind a get-leads operation, then supplies results to the agent for account or campaign planning.[1] The next phase lets the agent write SQL and explore a question through multiple queries before checking whether it answered the request.[1] John reports roughly five to twenty queries depending on the question, with warehouse strain compared with prepared, cacheable BI workloads.[1]

Rippling adds SQLGlot in the agent path to parse generated queries.[1] John distinguishes this from database query planning or index inspection. His team separately observes frequently requested data and builds aggregated tables through Databricks pipelines.[1] Skills and tools direct the agent to these prepared datasets.[1] Humans decide which rollups deserve investment, since a temporary exploration and a recurring business process imply different future demand.[1] These are [[tool-boundaries]] and [[verification-gates]] concerns, with semantic mappings supplying [[context-engineering]].

Jev illustrates task-specific [[model-selection]]. John says it sped up the text-to-SQL loop's answer-sufficiency check but produced worse answers and failed their evaluation rubric.[1] He allows that his implementation might explain the failure.[1] In a separate classification workload, it worked well enough to enter their internal agent system, turning loosely described data into structured categories.[1] He supplies no exact costs or numerical scores.[1]

## Implementation lessons

John describes [[evals]] as part of CI before major agent changes, supplemented by thumbs-up/down signals and Slack complaints.[1] If benchmarks approve behavior users reject, the team revises the benchmark.[1] His near-equal weighting of tests and feedback is a conceptual description, not a measured allocation.[1]

The team also reports a pipeline that triages user asks and creates PRs, but John explicitly says he would not yet call it a [[software-factories]] implementation.[1] The broader aspiration is one internally owned GTM application rather than a collection of disconnected tools.[1] He narrows automation claims around email: account executives can send their own messages, and SDRs still write emails with AI assistance for research and analysis.[1] The described product supports their work rather than establishing autonomous control of every communication.

## Evidence limits

This is a complete transcript review and an attributed production account, not a reproduced deployment. Although the notes label a session-code link, the captured episode directory contains no executable example.[2] No SQL validation rules, permission policy, benchmark dataset, numerical outcome or rollout result is inspected. John says fabricated hallucinations rarely arise in their guarded system, but acknowledges inaccurate or unintended output.[1] That is his observation, not evidence that hallucination is generally solved. The referenced blog and screen-shared diagrams are not captured as separate artifacts.

## Editorial applicability

Editorial recommendation: begin with scoped, predefined retrieval for known business questions. Introduce generated SQL only with observable query controls and workload budgets. Promote recurring questions into prepared datasets when expected demand justifies them. Evaluate replacements per operation, and convert user-reported failures into benchmark cases. PR creation and accurate-looking prose remain separate from verified downstream effects.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-29-gtm-engineering/transcript.txt
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-29-gtm-engineering/README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-29-gtm-engineering/email.md
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-29-gtm-engineering/meta.md
