---
{
  "id": "aitw-075",
  "title": "All About Jev",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": ["structured-output", "tooling", "evals", "context-engineering", "performance"],
  "sources": [
    {
      "path": "raw/upstream/2026-09-22-all-about-jev/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-22-all-about-jev/README.md"
    },
    {
      "path": "raw/upstream/2026-09-22-all-about-jev/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-22-all-about-jev/meta.md"
    },
    {
      "path": "raw/upstream/2026-09-22-all-about-jev/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-22-all-about-jev/transcript.txt"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "A transcript-backed discussion of Jev's predefined decision outputs, BAML classifier helpers, and an unsuccessful code-search experiment. Provider limits and third-party performance figures remain historical speaker reports.",
  "relationships": [
    {"target": "structured-output", "type": "discusses", "evidence": "The speakers describe choice probabilities, rubric scores, binary questions, and typed helpers rather than generated prose.[3]"},
    {"target": "model-selection", "type": "discusses", "evidence": "Jev handles classification while a separate generative model drafts text in the described BAML library.[3]"},
    {"target": "tool-boundaries", "type": "challenges", "evidence": "Dex's experiment must enumerate concrete tool actions because the classifier cannot generate arbitrary arguments.[3]"},
    {"target": "evals", "type": "supports", "evidence": "The speakers recommend task-specific evaluation and describe swapping classifier implementations after the surrounding design is established.[3]"}
  ]
}
---

# All About Jev

## Synopsis

The September 22, 2026 episode asks where Jev's classification interface fits beside BAML and generative models.[2]
The README frames the discussion around routing, type safety, and fast decisions.[1]
The transcript describes predefined outputs, Vaibhav's BAML helper library, and Dex's unsuccessful code-search experiment.[3]
The useful connection is to [[structured-output]] and [[model-selection]], rather than treating a classifier as a replacement for all language-model work.[3]

## Supported findings

At 06:56 to 18:05, the speakers describe a text-input model that returns probabilities for supplied choices, rubric-based scores, or binary questions called nools.[3]
Choices correspond to enumerations or literal unions, while the score interface combines probabilities over described rubric levels.[3]
They explain that the interface does not generate an email or a reasoning trace.[3]
Their suggestions about internal log probabilities and confidence calculations are explicitly speculative.[3]

Vaibhav describes a library built on BAML interfaces, not new language syntax, that gives values methods such as `.feels()` and `.ask()`.[3]
Classification answers a predicate, while `.ask()` calls a separate generative model to draft text.[3]
He also describes filling independent fields with parallel Jev calls, including a team choice and a churn-risk score.[3]
A dependent sequence is discussed as a possible modification, not shown as an implemented capability.[3]
The `grep_with_vibes` example checks lines of standard input in parallel and prints semantic matches.[3]
These are discussed code examples, not independently executed results.

Dex's experiment models code search as a sequence of choices such as reading a directory or a specific file, with previously read files accumulating in state.[3]
Unlike a generative tool call, Jev cannot invent arbitrary arguments, so the surrounding program must offer concrete actions.[3]
Dex tentatively describes a roughly 32K-token input limit and about 255 options, and says his experiment limits each step to about 80 files.[3]
Ranking and selecting the next candidate actions therefore remain work for the surrounding program.[3]
This is a [[tool-boundaries]] constraint. A fast decision cannot choose a useful file that the program never offers.

In the closing questions, Vaibhav proposes a watchdog that inspects context and corrects a fast voice-agent loop when a smaller model gets a decision wrong.[3]
This is a suggested safeguard, not a measured deployment outcome.[3]
Dex says that once the surrounding logic is established, an evaluation can compare different implementations.[3]
That connects [[evals]] to the complete task rather than a provider's headline latency.[3]

## Implementation lessons

These are editorial recommendations, not additional episode findings.

Evaluate an existing bounded classifier before redesigning a whole agent. Specify option descriptions and scoring rubrics as part of the application contract. Keep generation separate from classification so each operation has an appropriate fallback. Test ambiguous inputs and errors, and check whether returned probabilities justify the thresholds your application uses. For state-based search, measure candidate coverage as well as the classifier's choice quality. Add a retry or escalation limit to rewrite-until-acceptable loops.

## Limits

No authored implementation files are captured in the episode directory. The transcript and README cannot establish that the helper library compiles or that the code-search experiment succeeds. The Rippling accuracy and speed figures are a third-party report recited during the session, without a captured dataset, baseline configuration, or benchmark artifact.[3]
They are not independently audited measurements. The Snake example is identified during discussion as an open-source alternative, so it does not establish Jev performance.[3]
Pricing, capacity limits, and compatibility remarks remain historical reports, not current guarantees.

## Editorial applicability

Use this episode to reason about routing and decisions over a finite action set. Retain a generative model when the task requires new text or arguments. A typed output limits representation errors. It does not prove that the selected action is semantically correct.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-22-all-about-jev/README.md — All About Jev README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-22-all-about-jev/meta.md — All About Jev meta.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-22-all-about-jev/transcript.txt — All About Jev transcript.txt
