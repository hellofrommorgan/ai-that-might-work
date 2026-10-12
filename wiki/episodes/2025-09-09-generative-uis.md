---
{
  "id": "aitw-022",
  "title": "Generative UIs and Structured Streaming",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "episode_date": "2025-09-09",
  "tags": [
    "structured-output",
    "product-engineering",
    "performance",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-09-09-generative-uis/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-09-generative-uis/README.md",
      "note": "Source [6]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2025-09-09-generative-uis/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-09-generative-uis/meta.md",
      "note": "Source [7]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2025-09-09-generative-uis/my-app/baml_src/recipe.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-09-generative-uis/my-app/baml_src/recipe.baml",
      "note": "Source [8]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2025-09-09-generative-uis/my-app/baml_src/resume.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-09-generative-uis/my-app/baml_src/resume.baml",
      "note": "Source [9]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2025-09-09-generative-uis/my-app/src/app/action.ts",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-09-generative-uis/my-app/src/app/action.ts",
      "note": "Source [10]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2025-09-09-generative-uis/my-app/src/app/page.tsx",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-09-generative-uis/my-app/src/app/page.tsx",
      "note": "Source [11]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/captions/2025-09-09-generative-uis.txt",
      "url": "https://www.youtube.com/watch?v=RX8D5oJrV9k",
      "note": "Source [12]; recovered English automatic captions; all 1522 lines reviewed in bounded chunks; entry audit audit/entries/aitw-022.json."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "recovered-transcript-and-code",
  "summary": "Semantic streaming uses field and object completion constraints to expose usable partial data to interactive renderers; the committed React sketch is incomplete.",
  "relationships": [
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "Recipe annotations distinguish required streamed fields from completed array items.[8]"
    },
    {
      "target": "workflow-state",
      "type": "discusses",
      "evidence": "The discussion separates model-generated data from user-controlled state and interruption behavior.[12]"
    },
    {
      "target": "aitw-019",
      "type": "depends-on",
      "evidence": "The speakers explicitly refer to episode 19 for interruption and bidirectional steering.[12]"
    }
  ]
}
---

# Generative UIs and Structured Streaming

## Episode evidence

The September 9, 2025 episode demonstrates partial structured output through resume, recipe, chart, and to-do interfaces.[7][12] Complete recovered captions provide the spoken walkthrough; the pinned Next.js example captures the recipe schema and a small React sketch.[8][10][11][12] The resume schema is also present, but the committed app page concentrates on recipe rendering.[9][11]

## Findings and speaker claims

Vaibhav contrasts raw token streaming with usable partial objects.[12] A numeric plot illustrates why rendering each digit can move a point through incorrect intermediate values.[12] The recipe example makes the problem concrete: an ingredient name alone is insufficient for quantity arithmetic, while instructions may remain useful as incremental text.[12] The speakers prefer controllable granularity rather than one universal rule that every field must stream immediately.[12]

They show a serving-count slider in a prebuilt recipe interface and propose allowing users to edit generated fields before generation finishes.[12] Their claim is about perceived responsiveness and control, not reduced token consumption. The closing questions explicitly say streaming itself does not optimize token usage.[12] The invoice example runs schema generation followed by extraction. Dynamically generating a React renderer from that schema is a proposed third step, not a demonstrated part of that example.[12]

## Mechanisms

`Recipe.name` and `Recipe.servings` carry `@stream.not_null`, and the ingredients array contains `(Ingredient @stream.done)`.[8] These declarations express when a partial result can appear and when an ingredient is complete enough to use its name, integer quantity, and unit.[8][12] Instructions remain a string array without the same completion annotation.[8]

The server-side sketch iterates `b.stream.GenerateRecipe(recipe)` and computes quantity times servings.[10] The React page obtains `streamData` from `useGenerateRecipe`, stores it as recipe state, and renders ingredient quantities multiplied by a local serving scale.[11] In the recording, generated types change as the speaker adds or removes completion constraints, demonstrating how [[structured-output]] rules affect consumer code.[12] The stream supplies accumulated object state rather than merely a token difference.[12]

Completed array elements can also trigger downstream research while later elements are still generating.[12] This is a proposed concurrent workflow, not a benchmarked speedup in the checked-in app.[10][11][12]

## Limits

The local page never invokes a generation action, has no slider control, and extracts `error` without rendering it.[11] Both mapping sketches calculate values without using their results, while the page's visible quantity multiplication occurs in its renderer.[10][11] The speakers acknowledge the live React code needs correction and switch back to a prebuilt example rather than completing and verifying the new slider implementation.[12]

The to-do demo initially fails to follow the request for five chess-improvement steps. Vaibhav says "this did not work", resets it and says he had swapped in a weaker model. He then shows streamed updates and manual checkbox interaction. The later demonstration does not erase the earlier failed request or establish reliable natural-language control.[12]

Completion constraints address partial-data shape; they do not establish the factual correctness of ingredient values or safe disclosure of sensitive output. The security discussion mentions masking sensitive fields and monitoring and interrupting a stream, but provides no tested disclosure-control implementation. The captured page also supplies no implemented mid-stream error UI, cancellation flow or persistence layer. No captured app, parser test or model call was executed during this re-review, and no latency or engagement improvement was measured.[10][11][12]

## Editorial applicability

Recommendation: decide which fields are actionable before selecting a streaming policy. Keep user edits separate from model updates and test interrupted, errored, and empty streams. Consult [[aitw-019]] for the referenced interruption discussion, and model user overrides as [[workflow-state]] rather than allowing each new chunk to overwrite them. Treat the committed sketch as evidence of type-driven rendering mechanics, not a complete production UI.

## Sources

[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-09-generative-uis/README.md — aitw-022 README.md
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-09-generative-uis/meta.md — aitw-022 meta.md
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-09-generative-uis/my-app/baml_src/recipe.baml — aitw-022 recipe.baml
[9] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-09-generative-uis/my-app/baml_src/resume.baml — aitw-022 resume.baml
[10] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-09-generative-uis/my-app/src/app/action.ts — aitw-022 action.ts
[11] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-09-generative-uis/my-app/src/app/page.tsx — aitw-022 page.tsx
[12] https://www.youtube.com/watch?v=RX8D5oJrV9k — aitw-022 2025-09-09-generative-uis.txt