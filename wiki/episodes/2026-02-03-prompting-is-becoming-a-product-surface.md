---
{
  "id": "aitw-043",
  "title": "Prompting Is Becoming a Product Surface",
  "type": "episode",
  "created": "2026-10-12",
  "updated": "2026-10-12",
  "tags": [
    "product-engineering",
    "structured-output",
    "context-engineering",
    "security",
    "multimodal"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-02-03-prompting-is-becoming-a-product-surface/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-03-prompting-is-becoming-a-product-surface/transcript.txt"
    },
    {
      "path": "raw/upstream/2026-02-03-prompting-is-becoming-a-product-surface/main.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-03-prompting-is-becoming-a-product-surface/main.py"
    },
    {
      "path": "raw/upstream/2026-02-03-prompting-is-becoming-a-product-surface/baml_src/generate_schema.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-03-prompting-is-becoming-a-product-surface/baml_src/generate_schema.baml"
    },
    {
      "path": "raw/upstream/2026-02-03-prompting-is-becoming-a-product-surface/baml_src/transcript.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-03-prompting-is-becoming-a-product-surface/baml_src/transcript.baml"
    },
    {
      "path": "raw/upstream/2026-02-03-prompting-is-becoming-a-product-surface/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-03-prompting-is-becoming-a-product-surface/meta.md"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Domain-friendly schema choices translate user intent into dynamic extraction types while application code separately controls rendering, with live-demo and safety limitations.",
  "relationships": [
    {
      "target": "structured-output",
      "type": "discusses",
      "evidence": "[1][2][3] Dynamic contracts and generated schema fields are the demonstrated mechanism."
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "Editorial classification of user descriptions and engineering-owned field instructions in [1][2]."
    },
    {
      "target": "agent-security",
      "type": "discusses",
      "evidence": "[1][4] Injection discussion and an authored adversarial input test; no general safety guarantee."
    }
  ]
}
---

# Prompting is becoming a product surface

## Synopsis

The February 3, 2026 episode translates a doctor's preferences into an extraction contract rather than asking the doctor to maintain a prompt.[5][1] Vaibhav demonstrates dynamic BAML fields for temperature and notes, while Dex asks how a nontechnical user can control those fields without understanding JSON Schema.[1] The session progresses from a proposed form builder to a natural-language schema generator, structured extraction, and deterministic rendering.[1] Vaibhav argues that domain-specific defaults matter more than a universal interface, because a medical note and a slide deck need different meanings for the same bullet-list control.[1]

## Technical findings

The temperature example switches between numeric temperature with units and a union of literal categories such as normal and elevated.[1][4] Bullet points become a list of strings instead of a string instructed to contain bullets. Vaibhav reports different levels of detail across those representations and adds short-phrase guidance owned by the engineering team.[1] The committed caller maps schema choices to BAML types and appends that guidance before extraction.[2]

`GenerateSchema` returns a map whose values distinguish text, number, dropdown, and bulleted-list fields.[3] The caller builds dynamic properties on `Note`, whose patient name remains statically declared, then passes the type builder to `NotesFromTranscript`.[2][4] `UpdateSchema` accepts the existing schema and an amendment, but the main caller does not invoke it.[3][2]

The session separates extraction descriptions from display metadata. A height unit can belong to the renderer without entering the model prompt, while a bullet-list choice affects both model output and presentation.[1] In the committed code, a separate `doctor_target` map supplies the height display label, and `print_result` formats list values.[2] This is a console example, not a captured interactive form-builder application.[2]

## Implementation lessons

The speakers distinguish the doctor's specification from patient notes. The specification generates the schema; patient notes then populate it.[1] Vaibhav proposes saving that schema and regenerating it when the doctor changes preferences, rather than on every extraction.[1] He also proposes deriving an initial template from earlier notes and editing it through structured controls or chat. Dex suggests a change view that makes amendments visible.[1] These are proposed product interactions, not proof that persistence or a review interface was implemented.[2][3]

## Limits

The complete transcript begins after an interrupted broadcast and ends at 43:48.59. It records missing height and weight receiving defaults, rendering-order concerns, and repeated live-coding corrections.[1] The committed caller mixes attribute access with `value["options"]` for dropdowns and concatenates a nullable description with a string for bullet lists; this review did not execute those paths.[2][3]

The injection discussion describes parser rejection when output violates the schema, but also includes a hallucinated response and a prompt revision.[1] A parseable record therefore does not establish factual correctness or injection resistance. The multimodal function signature and image test are examples, not verification that every listed media type works with the selected client.[4] No clinical validation, benchmark, or current-provider test was performed.

## Editorial applicability

Editorial recommendation: use [[structured-output]] to implement user-facing choices and keep [[context-engineering]] separate from rendering policy. Preserve missing values explicitly and validate requested units before presenting medical measurements. Treat [[agent-security]] as a separate requirement; schema parsing is only one check. These recommendations extend the demonstrated separation of schema and display logic, not a demonstrated safety guarantee.[1][2][4]

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-03-prompting-is-becoming-a-product-surface/transcript.txt
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-03-prompting-is-becoming-a-product-surface/main.py
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-03-prompting-is-becoming-a-product-surface/baml_src/generate_schema.baml
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-03-prompting-is-becoming-a-product-surface/baml_src/transcript.baml
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-03-prompting-is-becoming-a-product-surface/meta.md
