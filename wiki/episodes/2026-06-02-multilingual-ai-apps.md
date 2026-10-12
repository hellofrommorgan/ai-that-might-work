---
{
  "id": "aitw-060",
  "title": "How to Build AI Agents that Work in Any Language",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "episode_date": "2026-06-02",
  "tags": [
    "context-engineering",
    "evals",
    "structured-output",
    "multimodal",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-06-02-multilingual-ai-apps/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-02-multilingual-ai-apps/transcript.txt",
      "note": "Source [1]; pinned capture, evidence quotes in audit/citations-03.json."
    },
    {
      "path": "raw/upstream/2026-06-02-multilingual-ai-apps/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-02-multilingual-ai-apps/README.md",
      "note": "Source [2]; pinned capture, evidence quotes in audit/citations-03.json."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "A multilingual travel demo separates translation from shared English logic and illustrates language drift, schema-name effects, and unresolved evaluation needs.",
  "relationships": [
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "The wrapper preserves original input while normalizing business logic into English.[1]"
    },
    {
      "target": "evals",
      "type": "discusses",
      "evidence": "The discussion separates business-logic evaluation from trusted language and domain judgments.[1]"
    },
    {
      "target": "model-selection",
      "type": "discusses",
      "evidence": "Auxiliary small-model choices are weighed against stronger-model engineering savings.[1]"
    },
    {
      "target": "structured-output",
      "type": "discusses",
      "evidence": "Output field names can steer response language; combined and separate outputs require comparison.[1]"
    },
    {
      "target": "multimodal-systems",
      "type": "discusses",
      "evidence": "The speakers analogize normalization to staged speech processing; no audio comparison is demonstrated.[1]"
    }
  ]
}
---

# How to Build AI Agents that Work in Any Language

## Synopsis and evidence scope

Vaibhav and Dex propose translating user input into a shared English business pipeline, then localizing the reply using the original message. The transcript follows a generated travel-information demo, prompt and schema inspection, an English bypass, and comparison with direct handling.[1] The README recaps the same approach, but its broad language is not an independent multilingual benchmark.[2]

## Findings

The proposed wrapper keeps normalized and original text separate. English input supports the shared application logic; the original message helps the response translation preserve tone and mixed-language phrasing. Intent capture is optional rather than a required extra stage.[1] This supplies a concrete [[context-engineering]] design, not a guarantee that translation retains every relevant distinction.

The speakers argue that separate business pipelines for each language multiply maintenance and evaluation work.[1] They propose shared logic to reduce that burden, while acknowledging that a team cannot certify translation quality in unfamiliar languages without trusted evidence. Medical terminology is an example requiring domain-specific evaluation data.[1] This connects the architecture to [[evals]], with residual translation risk made explicit.

In the live Hindi/English example, the hosts observe that some English phrases remain English in the localized reply. The English bypass then sends an English request directly to the core pipeline.[1] A later direct-path comparison answers the mixed-language request in English, including after prompt edits.[1] Those observations support specific local behavior, not a general claim that multilingual models cannot follow language instructions.

Schema names influence the prompt as well as the parsed output. The hosts discuss how naming a reply field for English can steer the model toward English. They also consider combining translation and intent in one structured result, but say the combined and separate approaches need evaluation.[1] The [[structured-output]] lesson is to inspect field names for accidental behavioral instructions, rather than assuming a schema only describes storage.

The generated design uses a small model for auxiliary work, while the discussion also recommends starting with stronger models when saved engineering time outweighs token costs.[1] That is task-specific [[model-selection]] advice, not evidence of a winning translation model. An English-word heuristic is introduced to bypass unnecessary translation, without a measured threshold, latency benefit, or misclassification rate.[1]

## Implementation lessons and editorial applicability

Editorial recommendation: evaluate intent, entity preservation, register, and code-switching separately from the shared business response. Test the bypass on short messages, names, and mixed-language inputs before tuning its threshold. Use qualified language reviewers and domain examples when mistranslation has consequential effects. Report uncertainty when those reviewers are unavailable.

The speakers compare language normalization with speech-to-text, text reasoning, and text-to-speech.[1] That is an editorial connection to [[multimodal-systems]], not an audio experiment or proof that a staged audio pipeline outperforms every end-to-end model.

## Limits

The demo includes hard-coded turns, lacks tool calls, and does not establish working travel searches or bookings.[1] There is no multilingual dataset, accuracy table, controlled repeated comparison, cost accounting, or latency measurement. Prompt edits complicate causal interpretation of the direct-path result. Transcript errors and promotional universal claims further limit generalization.[1][2] Historical status and medium confidence retain the difference between a useful architecture example and a validated multilingual service.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-02-multilingual-ai-apps/transcript.txt | transcript.txt
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-06-02-multilingual-ai-apps/README.md | README.md
