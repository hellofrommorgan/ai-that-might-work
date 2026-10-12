---
{
  "id": "aitw-059",
  "title": "No Vibes Allowed: Performance Engineering",
  "type": "episode",
  "status": "evidence-gap",
  "evidence_level": "metadata-only",
  "confidence": "low",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": ["performance", "observability", "evals"],
  "sources": [
    {
      "path": "raw/upstream/2026-05-26-no-vibes-allowed-performance-engineering/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-26-no-vibes-allowed-performance-engineering/meta.md",
      "note": "Only preserved episode file. Announcement metadata, not a transcript or technical report."
    },
    {
      "path": "raw/catalog.json",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/data.json",
      "note": "Preserved upstream catalog, restricted here to the record with guid aitw-059. It repeats the announcement metadata."
    }
  ],
  "summary": "Metadata identifies a May 26, 2026 performance-engineering episode, but the preserved corpus has no individual recording URL or transcript. This page records the evidence gap and does not report speaker claims or demonstrated results.",
  "relationships": [
    {
      "target": "observability",
      "type": "discusses",
      "evidence": "Editorial topic classification only: the announcement mentions latency, memory bottlenecks, and compute costs [1][2]. This relationship is not evidence that speakers discussed observability or endorsed the linked design."
    },
    {
      "target": "evals",
      "type": "discusses",
      "evidence": "Editorial topic classification only: performance engineering is filed beside evaluation of operating budgets and measured results. This relationship does not establish that speakers discussed evals or supplied benchmarks."
    }
  ]
}
---

# No Vibes Allowed: Performance Engineering

## What the preserved sources contain

The only preserved episode file is `meta.md`. It identifies `aitw-059`, the title, an event time of `2026-05-26T18:00:00Z`, season 2, episode 59, and the event type `episode`.[1] It also contains a Luma event link, a YouTube playlist URL, and a link to the upstream repository.[1] The catalog record repeats these fields and marks the event as past and not a workshop.[2] These are metadata facts, not evidence of the session's contents.

The description announces performance engineering on virtual machines. It names heavy LLM workloads, complex pipelines, latency, memory bottlenecks, compute costs, environment configuration, resource management, and overhead.[1][2] Its promises about practical techniques and models running under pressure are promotional description text. This page does not treat those promises as verified techniques, outcomes, or statements delivered by speakers.

## What is missing

The preserved `meta.md` contains no transcript, speaker attribution, benchmark results, configuration examples, or technical session notes.[1] Its media link is a playlist, not an individual recording, and the catalog record supplies no individual YouTube recording link.[1][2] The local manifest therefore records `metadata-only`, an empty transcript list, and `video_url: null`. The local recovery record in `data/transcript-recovery.json` reports `no-recording` because no individual recording URL appears in the catalog or episode notes. This describes the captured evidence and the recovery result, not proof that no recording exists elsewhere.

Without session content, this page cannot establish what anyone said, recommended, demonstrated, or measured. It cannot support conclusions about VM settings, performance improvements, or production behavior. The page remains `evidence-gap` with low confidence rather than converting announcement copy into an episode summary.

## Editorial classification and closing the gap

The links to [[observability]] and [[evals]] are editorial topic classification only. They organize this performance-engineering announcement beside measurement topics; they do not assert that either topic appeared in the session or that the episode supports either design.

To close the gap, preserve an individual recording associated with `aitw-059` and a checked transcript, or substantive attributable session notes. Capture any code and benchmark artifacts before reporting technical results. Confirm the recording's identity against the event metadata, add provenance to the evidence inventory, and review each proposed claim against the captured material. These are editorial requirements for a future revision, not claims about the episode.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-26-no-vibes-allowed-performance-engineering/meta.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/data.json
