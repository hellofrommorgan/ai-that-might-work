---
{
  "id": "aitw-045",
  "title": "AI Content Pipeline Revisited",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "episode_date": "2026-02-17",
  "tags": [
    "autonomous-agents",
    "tooling",
    "structured-output",
    "human-approval",
    "multimodal",
    "product-engineering"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-02-17-automating-aitw/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/README.md",
      "note": "Source [16]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2026-02-17-automating-aitw/baml_src/clip.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/baml_src/clip.baml",
      "note": "Source [17]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2026-02-17-automating-aitw/baml_src/deslop.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/baml_src/deslop.baml",
      "note": "Source [18]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2026-02-17-automating-aitw/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/meta.md",
      "note": "Source [19]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2026-02-17-automating-aitw/src/clip_extractor/cli.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/src/clip_extractor/cli.py",
      "note": "Source [20]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2026-02-17-automating-aitw/src/email_generator/core.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/src/email_generator/core.py",
      "note": "Source [21]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2026-02-17-automating-aitw/src/luma/luma_client.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/src/luma/luma_client.py",
      "note": "Source [22]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2026-02-17-automating-aitw/src/riverside/riverside_agent.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/src/riverside/riverside_agent.py",
      "note": "Source [23]; complete capture reviewed; ledger audit/citations-11.json."
    },
    {
      "path": "raw/upstream/2026-02-17-automating-aitw/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/transcript.txt",
      "note": "Source [24]; complete capture reviewed; ledger audit/citations-11.json."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript-and-code",
  "summary": "A repaired podcast-production pipeline combines model-driven command orchestration, deterministic browser and API clients, structured clip extraction, and reviewed multi-pass email drafting.",
  "relationships": [
    {
      "target": "autonomous-agents",
      "type": "implements",
      "evidence": "Claude Code orchestrates specialized CLIs while requesting missing inputs and pausing for human work.[24]"
    },
    {
      "target": "tool-boundaries",
      "type": "implements",
      "evidence": "Riverside browser automation and Luma API operations have distinct implementations.[22][23]"
    },
    {
      "target": "human-approval",
      "type": "supports",
      "evidence": "The producer retains review before public posts and subscriber emails.[24]"
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "Clip extraction and email drafting use typed intermediate outputs.[17][20][21]"
    },
    {
      "target": "aitw-011",
      "type": "supersedes",
      "evidence": "Editorial sequence link: the recording revisits the prior summer content pipeline after its process became stale, not a claim that every earlier implementation was replaced.[24]"
    }
  ]
}
---

# AI Content Pipeline Revisited

## Episode evidence

The February 17, 2026 session has producer Kevin Gregory explain and demonstrate the rebuilt AI That Works production pipeline with Dexter.[19][24] The complete committed transcript, episode notes, and authored automation files support this account.[16][17][18][20][21][22][23][24] Dexter says the earlier summer automation became brittle as their process changed; this page links that explicit historical revisit to [[aitw-011]].[24]

## Findings and speaker claims

Kevin reports that preparation takes about ten minutes once the title and description exist, mostly without active work.[24] Dexter separately recalls three or four hours per week before their first automation, followed by a shorter process that later fell out of use.[24] These are participant estimates across different workflow stages, not a controlled end-to-end efficiency measurement.

The speakers reject an all-or-nothing definition of automation.[24] Thumbnail and subtitle generation include feedback; public social posts and subscriber emails still require review.[24] Kevin also sends suggested clips to the human video editor, who can reject them or choose other moments.[24] [[human-approval]] is therefore an actual workflow boundary discussed here, not merely a recommendation added by this wiki.

## Mechanisms

Claude Code gathers episode details and runs specialized CLIs.[24] Thumbnail preparation generates a subtitle and image instructions, then uses NanoBanana with a base image.[24] Riverside scheduling uses browser automation, not its API; Luma event creation uses an API client.[22][23][24] Kevin explains that an agent's exploratory screenshot-and-click work became mostly deterministic browser code.[24] The committed Riverside client still captures diagnostic screenshots and uses selector and coordinate fallbacks.[23]

`extract_clips` first obtains an email-style summary, then runs high-impact and action-oriented clip extraction concurrently with `asyncio.gather`.[20] Both BAML functions request three short, non-overlapping selections with timestamps, transcript excerpts, rationale, and a hook.[17] The CLI writes separate JSON outputs for the two clip categories.[20]

`generate_email` extracts structured information, composes a draft, identifies artificial writing patterns, and rewrites the draft.[21] A separate generic document prompt also splits pattern detection from rewriting and instructs the model to preserve core claims.[18] The recorded email demo exposes intermediate drafts and critique, then retains an additional structure check and human review.[24]

## Limits

The live Riverside event has the wrong time, which Kevin names as a reason not to auto-publish.[24] The captured scheduler catches date/time errors and still submits; it does not establish that every field was set correctly.[23] Luma separately enforces Tuesday dates, checks slug availability, and constructs event times in the Los Angeles time zone.[22] The clip prompts demand exact excerpts, but the checked CLI does not compare returned text against the transcript.[17][20] The committed recording starts after preliminary setup and ends mid-sentence, so no uncaptured final conclusion is inferred.[24]

## Editorial applicability

Recommendation: adopt the separation between [[tool-boundaries]] and top-level [[autonomous-agents]], but verify saved event fields before publishing. Add deterministic excerpt matching and timestamp checks to [[structured-output]] clip results. Preserve review for communications that cannot be recalled after distribution. Style critique can reduce editing effort, but it is not a factual verification pass or evidence that the pipeline can safely send unattended.

## Sources

[16] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/README.md — aitw-045 README.md
[17] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/baml_src/clip.baml — aitw-045 clip.baml
[18] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/baml_src/deslop.baml — aitw-045 deslop.baml
[19] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/meta.md — aitw-045 meta.md
[20] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/src/clip_extractor/cli.py — aitw-045 cli.py
[21] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/src/email_generator/core.py — aitw-045 core.py
[22] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/src/luma/luma_client.py — aitw-045 luma_client.py
[23] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/src/riverside/riverside_agent.py — aitw-045 riverside_agent.py
[24] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-02-17-automating-aitw/transcript.txt — aitw-045 transcript.txt