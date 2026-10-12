---
{
  "id": "aitw-065",
  "title": "SOTA Coding Agent Benchmarks",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "evals",
    "software-factories",
    "observability",
    "autonomous-agents",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-07-14-sota-coding-agent-benchmarks/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-14-sota-coding-agent-benchmarks/README.md"
    },
    {
      "path": "raw/upstream/2026-07-14-sota-coding-agent-benchmarks/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-14-sota-coding-agent-benchmarks/meta.md"
    },
    {
      "path": "raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-14-sota-coding-agent-benchmarks/transcript.txt"
    }
  ],
  "confidence": "high",
  "status": "historical",
  "summary": "The speakers distinguish one-off benchmark success from evolving-codebase quality and discuss richer test signals, delivery outcomes, and a proposed sequential-ticket benchmark.",
  "relationships": [
    {
      "target": "evals",
      "type": "discusses",
      "evidence": "[26][28]"
    },
    {
      "target": "software-factories",
      "type": "challenges",
      "evidence": "Editorial classification of concerns about repeated agent changes and long-term maintainability [28]."
    },
    {
      "target": "observability",
      "type": "supports",
      "evidence": "Editorial classification of delivery and customer-outcome measurement discussion [28]."
    },
    {
      "target": "model-selection",
      "type": "discusses",
      "evidence": "Workload fit and limits of leaderboard proxies are discussed [28]."
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "Functional, regression, pre-patch-test, and rule-specific checks are discussed [28]."
    },
    {
      "target": "autonomous-agents",
      "type": "discusses",
      "evidence": "Coding-agent convergence and bounded feedback loops are discussed [28]."
    }
  ]
}
---

# SOTA coding agent benchmarks

## Evidence and scope

The metadata dates `aitw-065` to July 14, 2026.[27] The complete transcript surveys benchmark designs and discusses what they fail to reveal about maintaining software over time.[28] The README is a condensed episode summary.[26] This is evidence of the speakers' analysis, not an independent audit of the named benchmarks or a fresh leaderboard comparison.

## What a passing task leaves out

Dex describes the usual task-and-verifier setup: an agent receives a challenge, changes code, and a check decides whether the result passes.[28] The discussion covers Terminal-Bench and several SWE-bench generations, including checks for solving the target bug and preserving previously passing behavior.[28] Vaibhav questions whether mimicking an anonymized binary, as he describes Program Bench, resembles the workload a user actually wants to delegate.[28] These examples frame [[evals]] as a choice of target behavior, not a universal ranking of software-engineering ability.

Their main concern is adaptability. A one-off ticket can pass while the resulting architecture makes future changes harder.[28] Longer tasks test continued work, and black-box checks allow different implementations to satisfy the same behavior.[28] But the speakers argue that even a long task with a known destination differs from a product whose requirements emerge during development.[28] This is a criticism of the discussed measurement setup, not proof that no benchmark can ever measure maintainability.

## Richer verification signals

Dex describes Frontier Code as combining functional checks, regression checks, an adjudicator comparing the solution to a golden patch, and a separate quality judge guided by written rules.[28] He also describes ignoring agent test modifications during functional verification, then separately running the agent's new tests against the pre-patch code to see whether they fail.[28] That last check is presented as a way to detect tests that do not exercise the bug. The transcript does not demonstrate mutation operators or independently validate the entire evaluation pipeline, despite the README's mutation-testing shorthand.[26][28]

The speakers distinguish useful rule-specific checks from a reliable generic judge of architecture.[28] They argue that architectural damage may become visible only after later features or production incidents, which makes short-feedback training and evaluation an imperfect proxy for long-term consequences.[28] These are attributed judgments rather than established limits on all model training.

## Delivery and future work

Dex contrasts code volume and shipped features with customer outcomes, and both speakers emphasize getting useful changes into users' hands.[28] They discuss deployment frequency, lead time, change failure, and recovery as delivery concerns.[28] The [[software-factories]] and [[observability]] connections are editorial classifications of that focus on the complete delivery loop.

Dex proposes a benchmark that gives an agent sequential feature tickets without revealing future requirements in advance.[28] That proposal is not a reported benchmark run. Near the end, the discussion returns to types, linters, unit tests, integration checks, and human feedback as ways to keep coding [[autonomous-agents]] directed toward a verifiable goal.[28]

## Applicability

Recommendation: choose [[model-selection]] criteria that resemble the team's repository and change workflow, then report functional success separately from maintainability and delivery outcomes. Add pre-patch failure checks for generated regression tests and explicit [[verification-gates]] for the rules that matter locally. Keep human architectural review where the available judges cannot assess a decision. Do not use this episode to claim a current best model, numerical performance advantage, or measured benefit from the proposed sequential-ticket benchmark.

## Sources

[26] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-14-sota-coding-agent-benchmarks/README.md — SOTA Coding Agent Benchmarks / README.md
[27] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-14-sota-coding-agent-benchmarks/meta.md — SOTA Coding Agent Benchmarks / meta.md
[28] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-07-14-sota-coding-agent-benchmarks/transcript.txt — SOTA Coding Agent Benchmarks / transcript.txt
