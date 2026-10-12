---
{
  "id": "aitw-002",
  "title": "S01E02 – Reasoning Models vs Reasoning Prompts",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "autonomous-agents",
    "context-engineering",
    "structured-output",
    "tooling",
    "performance"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-04-07-reasoning-models-vs-prompts/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-07-reasoning-models-vs-prompts/README.md"
    },
    {
      "path": "raw/upstream/2025-04-07-reasoning-models-vs-prompts/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-07-reasoning-models-vs-prompts/meta.md"
    },
    {
      "path": "raw/upstream/2025-04-07-reasoning-models-vs-prompts/baml_src/chat_with_graph.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-07-reasoning-models-vs-prompts/baml_src/chat_with_graph.baml"
    },
    {
      "path": "raw/upstream/2025-04-07-reasoning-models-vs-prompts/src/actions/chat.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-07-reasoning-models-vs-prompts/src/actions/chat.ts"
    },
    {
      "path": "raw/upstream/2025-04-07-reasoning-models-vs-prompts/src/lib/neo4j.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-07-reasoning-models-vs-prompts/src/lib/neo4j.ts"
    },
    {
      "path": "raw/captions/2025-04-07-reasoning-models-vs-prompts.txt",
      "url": "https://youtu.be/D-pcKduKdYM",
      "note": "Recovered English YouTube captions; speech recognition may misrecognize words."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Recovered captions and authored movie-graph code show reasoning-model substitution, guided query criticism, and user-facing summaries, without a controlled performance benchmark.",
  "relationships": [
    {
      "target": "autonomous-agents",
      "type": "implements",
      "evidence": "The graph-query and tool-result loop is visible in the server action.[4]"
    },
    {
      "target": "context-engineering",
      "type": "implements",
      "evidence": "The prompt supplies a graph schema and asks for initial reasoning, criticism, and improved reasoning.[3]"
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "Response and GraphQuery are the declared output alternatives.[3]"
    },
    {
      "target": "model-selection",
      "type": "discusses",
      "evidence": "The speakers frame model choice as an engineering-time, cost, and speed tradeoff.[33]"
    },
    {
      "target": "tool-boundaries",
      "type": "discusses",
      "evidence": "Editorial classification: generated Cypher crosses directly into the database wrapper.[4][5]"
    }
  ]
}
---

# Reasoning models vs reasoning prompts

## Synopsis

This historical episode has recovered English YouTube captions, published notes, and authored code.[33] Metadata dates the event to 2025-04-08, although the preserved directory and this page retain the 2025-04-07 slug.[2] The presenters use a movie-chat agent to compare reasoning-model substitution with task-specific guidance.[33] The code preserves a typed graph-query loop, not a controlled comparative benchmark.

## Findings

At 00:27:37 the presenters switch to o3-mini, then return to a smaller model and develop query-specific reasoning instructions.[33] The notes describe choosing a reasoning model when engineering time matters, and improving prompts when speed, cost, or small-model deployment matters.[1] Those are recommendations about [[model-selection]], not established performance rankings. The explanation of reasoning tokens is explicitly qualified as a possible implementation, not inside knowledge of provider architecture.[33]

`ChatWithGraph` calls `openai/gpt-4o-mini` with conversation messages and a Neo4j movie schema.[3] Its prompt asks for an initial proposed query, problems with that reasoning, and an improved query.[3] `GraphQuery` includes separate user-facing summary fields, while the output union permits either a reply or a graph query.[3] At 00:36:41 through 00:38:12, the presenters distinguish task reasoning from shorter summaries useful in the UI.[33] These are separate purposes for [[context-engineering]] and [[structured-output]], rather than evidence that visible reasoning proves correctness.

The server repeatedly calls the model, runs a generated query, and appends the query and database response to a working context.[4] An empty result adds a tool message asking whether the query is wrong, misspelled, or needs clarification. A database exception becomes another tool message for the next call.[4] The captions show the presenters adding that empty-result guidance near 01:14:14.[33] The stopping guard checks whether the context contains more than forty messages, not whether exactly forty errors occurred.[4] These are concrete mechanics for [[autonomous-agents]].

## Implementation lessons

Editorial recommendation: separate comparisons of prompts from comparisons of models. Hold tasks, schema, output contract, and database constant before selecting a deployment configuration. The episode motivates that experiment but does not supply its results.[1][33]

Editorial recommendation: enforce database permissions and query restrictions outside the prompt. The server passes a generated query to `Neo4jSession.run`, whose wrapper passes it directly to the driver.[4][5] The inspected call path has no explicit read-only query validation.[4][5] That connects to [[tool-boundaries]] because displaying improved reasoning is not a security check.

## Limits

Recovered captions contain recognition errors in names and technical terms. No API calls, database queries, or model benchmarks were run for this review. The final `NotRelevant` class is outside the return union.[3] The captions record removing that alternative after it broke the chat integration.[33] The notes' warning about actor-checker cost provides no measurements or validated scaling law.[1]

## Editorial applicability

Use this page to explain the historical choice between model capability and domain-specific guidance. It provides code and live prompt-edit evidence. Do not cite it as a benchmark, a safe database gateway, or proof that a cheaper model consistently wins.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-07-reasoning-models-vs-prompts/README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-07-reasoning-models-vs-prompts/meta.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-07-reasoning-models-vs-prompts/baml_src/chat_with_graph.baml
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-07-reasoning-models-vs-prompts/src/actions/chat.ts
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-07-reasoning-models-vs-prompts/src/lib/neo4j.ts
[33] https://youtu.be/D-pcKduKdYM
