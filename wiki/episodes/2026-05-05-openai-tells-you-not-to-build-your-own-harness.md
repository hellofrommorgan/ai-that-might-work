---
{
  "id": "aitw-056",
  "title": "OpenAI tells you not to build your own harness",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "episode_date": "2026-05-05",
  "tags": [
    "autonomous-agents",
    "software-factories",
    "context-engineering",
    "tooling",
    "structured-output",
    "evals"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-05-05-openai-tells-you-not-to-build-your-own-harness/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-05-openai-tells-you-not-to-build-your-own-harness/README.md",
      "note": "Source [25]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2026-05-05-openai-tells-you-not-to-build-your-own-harness/email.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-05-openai-tells-you-not-to-build-your-own-harness/email.md",
      "note": "Source [26]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2026-05-05-openai-tells-you-not-to-build-your-own-harness/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-05-openai-tells-you-not-to-build-your-own-harness/meta.md",
      "note": "Source [27]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2026-05-05-openai-tells-you-not-to-build-your-own-harness/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-05-openai-tells-you-not-to-build-your-own-harness/transcript.txt",
      "note": "Source [28]; complete capture reviewed; ledger audit/citations-11.json."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "The hosts distinguish model-specific tool-call post-training from application-owned orchestration and argue for task-specific evaluation rather than treating a lab runtime as an unbeatable default.",
  "relationships": [
    {
      "target": "autonomous-agents",
      "type": "discusses",
      "evidence": "The recording separates the model, inner tool runtime, and outer orchestration.[28]"
    },
    {
      "target": "tool-boundaries",
      "type": "discusses",
      "evidence": "Edit-tool shapes and returned context are discussed as model-runtime contracts.[28]"
    },
    {
      "target": "context-engineering",
      "type": "supports",
      "evidence": "The hosts argue that domain-specific outer loops can add information and constrain work.[28]"
    },
    {
      "target": "model-selection",
      "type": "discusses",
      "evidence": "The discussion recommends testing new models against customer value rather than choosing from generic benchmark ranks.[28]"
    },
    {
      "target": "evals",
      "type": "discusses",
      "evidence": "The hosts disagree about benchmark relevance and distinguish evaluation tasks from training use.[28]"
    }
  ]
}
---

# OpenAI tells you not to build your own harness

## Episode evidence

The May 5, 2026 episode responds to a quoted Ryan Lopopolo statement that alternative coding runtimes may lose their advantage to model-lab post-training.[25][28] The complete committed transcript records a conceptual discussion, not a live comparative experiment or new implementation.[28] Metadata advertises a review of OpenAI's February article, but the conversation mainly examines the shorter claim, tool calling, and orchestration; the hosts choose more questions instead of a detailed article walkthrough.[27][28]

## Findings and speaker claims

Vaibhav grants that post-training can favor a specific tool-call format while rejecting the conclusion that independent builders must stop building.[28] Dexter initially describes switching a model into an unfamiliar edit-tool environment as producing terrible performance; Vaibhav immediately moderates that to a possible smaller difference because models are general-purpose.[28] This disagreement matters. The page does not treat either assessment as a measured effect.

The hosts use hypothetical per-call accuracy changes to illustrate why repeated tool use may amplify small differences.[28] The README and email express those examples differently, so neither the 1-percent nor 0.01-percent figure is recorded here as a benchmark result.[25][26][28] Vaibhav also says his research/planning workflow felt more useful than a particular model upgrade, which is a personal experience claim without a matched baseline.[28]

## Mechanisms discussed

The discussion separates an inner runtime's tool definitions, implementations, response formatting, and context controls from an outer loop that supplies task-specific knowledge and organizes engineering work.[28] For example, returning context after edits or moving lengthy shell output into files belongs to the inner runtime; a research/plan/implement sequence constrains the work that runtime receives.[28] This distinction links [[tool-boundaries]] to [[context-engineering]] without asserting that nesting loops always improves performance.

The hosts argue that tool shapes can be inspected when a coding runtime operates in a user-controlled environment.[28] Vaibhav sketches special-token delimiters for old and new code to explain a non-JSON grammar that could avoid string escaping. He explicitly presents this as a theory, not a verified description of a provider's implementation.[28] Recursive types and discriminated unions illustrate tasks for which they believe generic tool-call training may be insufficient.[28]

For [[model-selection]], Vaibhav recommends testing new models against customer value and replacing them when the application improves.[28] Dexter closes by emphasizing solving a product problem rather than merely constructing another orchestrator.[28]

## Limits

The archive contains notes, promotional email, metadata, and the recording transcript, but no authored benchmark code, comparison dataset, or observed replication of a provider runtime.[25][26][27][28] Statements about current API support, private training procedures, prompt leaks, and provider enforcement are speaker claims from this historical conversation, not independently checked current facts.[28] Dexter and Vaibhav disagree about whether benchmark tasks describe relevant engineering work and about the relationship between evaluation and training.[28] No universal ranking of lab and custom runtimes follows from these sources.

## Editorial applicability

Recommendation: treat this as a framework for deciding what to customize within [[autonomous-agents]], not permission to disregard provider terms or a promise that custom orchestration wins. Use [[evals]] to isolate tool-format compatibility from workflow design, record failure recovery and costs, and keep model changes comparable. Favor an outer workflow only when its added information or constraints solve a demonstrated task problem.

## Sources

[25] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-05-openai-tells-you-not-to-build-your-own-harness/README.md — aitw-056 README.md
[26] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-05-openai-tells-you-not-to-build-your-own-harness/email.md — aitw-056 email.md
[27] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-05-openai-tells-you-not-to-build-your-own-harness/meta.md — aitw-056 meta.md
[28] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-05-openai-tells-you-not-to-build-your-own-harness/transcript.txt — aitw-056 transcript.txt