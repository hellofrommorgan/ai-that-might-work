---
{
  "id": "aitw-068",
  "title": "SlopCodeBench",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "episode_date": "2026-08-04",
  "tags": [
    "evals",
    "software-factories",
    "performance",
    "context-engineering",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-08-04-slop-code-bench/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-04-slop-code-bench/README.md",
      "note": "Source [29]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2026-08-04-slop-code-bench/email.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-04-slop-code-bench/email.md",
      "note": "Source [30]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2026-08-04-slop-code-bench/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-04-slop-code-bench/meta.md",
      "note": "Source [31]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2026-08-04-slop-code-bench/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-04-slop-code-bench/transcript.txt",
      "note": "Source [32]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/captions/2025-11-25-no-vibes-allowed-using-codelayer-to-build-codelayer.txt",
      "url": "https://www.youtube.com/watch?v=fF3GssyaTcc",
      "note": "Source [15]; complete capture reviewed; ledger audit/citations-11.json."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "A discussion of incremental coding checkpoints separates regression-aware strict passes from isolated passes and treats code-quality metrics, model comparisons, and proposed autonomy tests as limited evidence.",
  "relationships": [
    {
      "target": "evals",
      "type": "supports",
      "evidence": "Strict passing requires both the new checkpoint and earlier behavior to keep working.[32]"
    },
    {
      "target": "software-factories",
      "type": "discusses",
      "evidence": "The hosts ask what evidence would justify unattended software changes and propose further experiments.[32]"
    },
    {
      "target": "verification-gates",
      "type": "discusses",
      "evidence": "Deterministic linting feedback and smaller-model continuation are proposed as additional tests, not completed results.[32]"
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "The final discussion distinguishes repository information from potentially stale workflow instructions.[32]"
    },
    {
      "target": "aitw-033",
      "type": "contrasts-with",
      "evidence": "Editorial comparison: the November session argues over phased planning, while this episode questions what a generic planning prompt actually contributes.[15][32]"
    }
  ]
}
---

# SlopCodeBench

## Episode evidence

The August 4, 2026 recording has Dexter walk Vaibhav through SlopCodeBench and a limited set of runs he has analyzed.[31][32] Complete committed transcript, episode notes, and newsletter are available, but the episode folder contains no benchmark implementation or captured result tables.[29][30][32] The benchmark discussion focuses on extending a model's own earlier code rather than solving a fixed specification once.[32]

## Findings and speaker claims

Dexter explains isolated passing as solving the current checkpoint and strict passing as also preserving every earlier checkpoint.[32] In his example, a model can add the fourth requirement successfully while failing strict passing because it regressed the third.[32] He describes an XML-query challenge that expands into CSS selection, JSON handling, file input, and export.[32] This provides an [[evals]] mechanism grounded in the recording, not merely the episode title.

Reported rankings and costs require caution. Dexter says he ran six challenges, did not repeat them, and compared some older results with different challenge sets.[32] He explicitly says the provider comparison is not statistically significant.[32] The README and newsletter call the 33-percent tie Sonnet and Fable, while the spoken transcript identifies Soul and Fable.[29][30][32] The summaries also call an approximately two-point advantage a strict-pass difference; the spoken passage discusses defect rate and later says strict passes tied.[29][30][32] These discrepancies prevent this page from presenting a clean model leaderboard.

## Mechanisms discussed

Checkpoints preserve the prior codebase and add requirements, while black-box tests exercise the resulting CLI or HTTP service.[32] Defect counts represent failing tests; strict pass results impose a stronger no-regression condition than partial improvement.[32] Code-quality inspection includes cyclomatic complexity, duplicated lines, and Python-specific AST rules.[32] Dexter cautions that a rule firing does not automatically mean the code is bad.[32]

The runs use different runtimes for Soul, Fable, and Kimi, so model weights are not the only changing factor.[32] The hosts hypothesize that testing style persists because later contexts inherit the first checkpoint's patterns.[32] Dexter also qualifies his claim that planning has little benefit by saying he only skimmed those results.[32] This contrasts with the detailed planning debate in [[aitw-033]], but does not experimentally refute that episode's workflow.[15][32]

They propose future comparisons: disclose the whole specification initially, require a smaller model to extend earlier code, and add deterministic linting feedback during generation.[32] None is a completed result in the captured discussion.

## Limits

There are no repeated trials, uncertainty estimates, audited run configurations, or raw results in these episode sources.[29][30][32] Python code-quality metrics do not directly validate another language, and lower duplication may accompany worse architecture rather than greater maintainability.[32] The late discussion about discarding skills and instruction files is advice and debate, not evidence that all such instructions hurt performance.[32]

## Editorial applicability

Recommendation: require regression-aware [[verification-gates]] before using benchmark success to justify unattended [[software-factories]]. Separate functional passing, code quality, costs, and ease of future changes. Use matched tasks and repeated runs before drawing model or provider conclusions. For [[context-engineering]], retain repository facts and demonstrated constraints, then evaluate workflow instructions instead of either accumulating them indefinitely or deleting them without testing.

## Sources

[15] https://www.youtube.com/watch?v=fF3GssyaTcc — aitw-033 2025-11-25-no-vibes-allowed-using-codelayer-to-build-codelayer.txt
[29] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-04-slop-code-bench/README.md — aitw-068 README.md
[30] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-04-slop-code-bench/email.md — aitw-068 email.md
[31] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-04-slop-code-bench/meta.md — aitw-068 meta.md
[32] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-08-04-slop-code-bench/transcript.txt — aitw-068 transcript.txt