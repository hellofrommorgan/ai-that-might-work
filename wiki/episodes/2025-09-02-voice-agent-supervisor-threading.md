---
{
  "id": "aitw-021",
  "title": "Voice Agents and Supervisor Threading",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "autonomous-agents",
    "multimodal",
    "context-engineering",
    "observability",
    "structured-output",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/captions/2025-09-02-voice-agent-supervisor-threading.txt",
      "url": "https://youtu.be/UCqD_KUyUJA",
      "note": "Recovered English captions; automatic speech-recognition text."
    },
    {
      "path": "raw/upstream/2025-09-02-voice-agent-supervisor-threading/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-02-voice-agent-supervisor-threading/README.md"
    },
    {
      "path": "raw/upstream/2025-09-02-voice-agent-supervisor-threading/baml_src/clients.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-02-voice-agent-supervisor-threading/baml_src/clients.baml"
    },
    {
      "path": "raw/upstream/2025-09-02-voice-agent-supervisor-threading/baml_src/functions.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-02-voice-agent-supervisor-threading/baml_src/functions.baml"
    },
    {
      "path": "raw/upstream/2025-09-02-voice-agent-supervisor-threading/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-02-voice-agent-supervisor-threading/meta.md"
    },
    {
      "path": "raw/upstream/2025-09-02-voice-agent-supervisor-threading/voice_agent.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-02-voice-agent-supervisor-threading/voice_agent.py"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Voice-agent supervision separates fast replies from slower snapshot reviews, but the live demo and committed code expose incomplete interruption and review-timing behavior.",
  "relationships": [
    {
      "target": "aitw-019",
      "type": "depends-on",
      "evidence": "[8][9] explicitly identify the earlier interruptible-agents session."
    },
    {
      "target": "workflow-state",
      "type": "discusses",
      "evidence": "[8]"
    },
    {
      "target": "observability",
      "type": "discusses",
      "evidence": "[8] timeline and off-track-state proposal."
    },
    {
      "target": "model-selection",
      "type": "discusses",
      "evidence": "[10][11] separate response and supervisor clients."
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "[8]"
    },
    {
      "target": "multimodal-systems",
      "type": "discusses",
      "evidence": "Editorial classification of the speech-to-text and text-to-speech pipeline."
    },
    {
      "target": "structured-output",
      "type": "discusses",
      "evidence": "[11]"
    }
  ]
}
---

# Voice agents and supervisor threading

## Episode evidence

This September 2, 2025 session develops an interruptible voice architecture using conversation timelines, a fast response model, and a slower compliance reviewer.[12][8]
The complete recovered captions end at 00:54:42.[8]
The README advertises a 1h30m video, so its duration is not a verified measure of the captured conversation.[8][9]
The session explicitly builds on the earlier interruptible-agents discussion, [[aitw-019]].[8][9]

## Findings and mechanisms

The hosts distinguish a speech-to-text, text-model, text-to-speech pipeline from an integrated speech-to-speech model.[8]
They argue that separate components permit better control over context and debugging, while acknowledging extra latency.[8]
Their negative judgments about contemporary speech-to-speech systems are historical opinions, not current model evaluations.

Two latency proposals precede the supervisor demo.[8]
A prerecorded acknowledgment can cover the model's initial wait, provided the continuation knows what the user has already heard.[8]
Speculative calls can start at likely semantic boundaries, with stale responses discarded or reused only if later speech adds nothing material.[8]
The discussion explicitly sets cost aside for the speculative approach.[8]
Neither proposal is a demonstrated performance result in this capture.[8]

The implemented prompts divide responsibilities. `SmallTalk` asks Tony, a dog-daycare assistant, for a brief conversational reply.[11]
`CheckCompliance` checks the last assistant message against booking, animal, vaccine, pricing, and scope rules, returning a discriminated `ON_TRACK` or `NEEDS_ADJUSTMENT` result with a correction.[11]
The clients select `gpt-oss-120b` through Cerebras and `gpt-5` for supervision.[10]
This is the committed configuration; caption references to a smaller model are not a reason to silently change the identifier.

The Python implementation launches response streaming and a supervisor task concurrently, copies the current conversation into a review snapshot, and can replace an in-progress response with a correction.[13]
However, that snapshot is taken before the new assistant response is appended, while the compliance prompt targets the last assistant message.[13][11]
The current reply therefore is not necessarily what the concurrent check reviews.[13][11]
Late corrections are spoken and printed but the late-handler path does not append them to shared history.[13]

The hosts describe supervision more broadly as state extraction over a frozen conversation.[8]
Checks may run per message, periodically, or only during critical collection phases.[8]
They propose a timeline of on-track and off-track states, then use recurring failure categories to refine prompts or specialized checks.[8]
The final discussion suggests preserving a filled form or checkpoint instead of every utterance.[8]

## Limits

The live presenter calls the demo buggy, says the text-to-speech side has not been tested, and stops the attempted voice example rather than proving complete barge-in behavior.[8]
The main Python loop waits for a turn before collecting the next input, and supervisor exceptions default to `ON_TRACK`.[13]
These code observations limit the README's immediate-interruption claims. Captions contain recognition errors; this review did not execute audio or provider calls.

## Editorial applicability

Recommendation: model [[workflow-state]] and [[context-engineering]] explicitly before adding a stronger reviewer. Use [[observability]] to record snapshot identity, correction time, and which utterance the check evaluated. [[model-selection]] can separate response speed from reviewer capability, but neither a larger model nor valid [[structured-output]] is a compliance guarantee. The [[multimodal-systems]] classification concerns the speech pipeline, not proof that the captured demo implements a complete production voice system.

## Sources

[8] https://youtu.be/UCqD_KUyUJA - Voice Agents and Supervisor Threading / 2025-09-02-voice-agent-supervisor-threading.txt
[9] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-02-voice-agent-supervisor-threading/README.md - Voice Agents and Supervisor Threading / README.md
[10] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-02-voice-agent-supervisor-threading/baml_src/clients.baml - Voice Agents and Supervisor Threading / clients.baml
[11] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-02-voice-agent-supervisor-threading/baml_src/functions.baml - Voice Agents and Supervisor Threading / functions.baml
[12] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-02-voice-agent-supervisor-threading/meta.md - Voice Agents and Supervisor Threading / meta.md
[13] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-02-voice-agent-supervisor-threading/voice_agent.py - Voice Agents and Supervisor Threading / voice_agent.py
