---
{
  "id": "aitw-058",
  "title": "How AI Agents Can Safely Ship Code to Production",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "software-factories",
    "evals",
    "observability",
    "human-approval",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-05-19-feature-flag-everything/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-19-feature-flag-everything/README.md"
    },
    {
      "path": "raw/upstream/2026-05-19-feature-flag-everything/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-19-feature-flag-everything/meta.md"
    },
    {
      "path": "raw/upstream/2026-05-19-feature-flag-everything/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-19-feature-flag-everything/transcript.txt"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "The full transcript treats feature flags as measured rollout controls with cohort and time limits, distinguishes deployment from activation, and warns about migrations and abandoned experiments.",
  "relationships": [
    {
      "target": "software-factories",
      "type": "supports",
      "evidence": "The transcript outlines deployment, experiment measurement, rollback, and iterative agent changes.[29]"
    },
    {
      "target": "observability",
      "type": "depends-on",
      "evidence": "The proposed rollout loop requires production metrics and traces, not only code generation.[29]"
    },
    {
      "target": "evals",
      "type": "discusses",
      "evidence": "The speakers contrast deterministic local checks with product outcomes and offline evaluation on production data.[29]"
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "The transcript separates authority to deploy from authority to activate and debates bounded automated ramps.[29]"
    },
    {
      "target": "verification-gates",
      "type": "discusses",
      "evidence": "Editorial classification: rollout measurements and rollback criteria create additional checks after deployment.[29]"
    },
    {
      "target": "workflow-state",
      "type": "discusses",
      "evidence": "The speakers discuss experiment cleanup and a speculative side-channel deployment scheme.[29]"
    }
  ]
}
---

# How AI agents can safely ship code to production

## Synopsis

This historical 2026-05-19 episode has a complete transcript and a sparse README.[28][27] The speakers examine feature flags as a way to deploy code separately from exposing its behavior, then sketch an agent-assisted experiment loop.[29] The title is a topic, not a guarantee that the session establishes safe autonomous deployment.

## Findings

The opening discussion describes shipping pieces of a feature behind a flag, enabling them for internal or beta users, and disabling behavior without redeploying the application.[29] At 00:10:16, Vaibhav connects cohorts to contemporaneous control groups and explicitly notes that sampling affects interpretation.[29] The aim is to measure defined product or operational outcomes, not merely wait for complaints.

The agent-specific argument compares local deterministic feedback with outcomes that require users. Dex describes compilation and API assertions as useful automatic checks, while visual quality and user happiness are harder to assess in that way.[29] Feature experiments can expose conversion or other defined outcomes to the agent.[29] This connects [[evals]] with [[observability]], but a favorable metric is evidence only for the behavior and population actually measured.

At 00:19:01, Vaibhav argues that agents may merge or deploy without automatically receiving permission to enable features broadly.[29] Dex proposes bounded, gradual ramps as another possibility.[29] The transcript presents a design debate, not a single settled [[human-approval]] policy. The proposed loop includes offline experiments on production data, limited activation, metric collection, rollback or expansion, and further code changes.[29]

At 00:24:31 through 00:26:12, the speakers identify two activation dimensions: how many users receive the change and how long the experiment runs.[29] That distinction gives a [[software-factories]] workflow finer controls than deployment environments alone. The discussion also warns that database changes can require dual writes, compatibility between old and new paths, extra cost, and consistency work.[29] A flag does not make an irreversible schema change reversible.

## Implementation lessons

Editorial recommendation: define activation authority, outcome metrics, acceptable regressions, cohort assignment, and a stopping rule before automating a ramp. The episode's proposed feedback loop depends on trustworthy data and the ability to turn behavior off.[29] Use [[verification-gates]] before deployment and after activation, rather than treating the flag as a substitute for review.

Editorial recommendation: give every experiment an owner and a cleanup decision. Dex describes flags left at small rollout percentages or turned off indefinitely, with obsolete branches accumulating in the code.[29] Vaibhav sketches experiments outside the main deployment branch that reset on merges, but later says those ideas need interesting runtime semantics.[29] That sketch is not a shipped [[workflow-state]] mechanism.

## Limits

No runnable feature-flag integration or measured rollout result is included among this entry's sources.[27][29] This review did not deploy code or reproduce customer examples. Vaibhav's model-migration cost story is an anecdote without disclosed customer data.[29] The session ends by warning against building a fully automated factory on day one and favors starting with a query interface and manual iteration.[29]

## Editorial applicability

Use this episode for the separation of deployment, activation, measurement, and cleanup. It helps define rollout decision boundaries. It does not establish that flags isolate every side effect or that agent-managed production changes are safe without additional controls.

## Sources

[27] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-19-feature-flag-everything/README.md
[28] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-19-feature-flag-everything/meta.md
[29] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-19-feature-flag-everything/transcript.txt
