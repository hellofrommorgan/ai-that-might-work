---
{
  "id": "aitw-011",
  "title": "S02E07 – Building an AI Content Pipeline",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "tags": [
    "product-engineering",
    "structured-output",
    "observability",
    "evals",
    "human-approval",
    "security",
    "durable-agents"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-06-24-ai-content-pipeline/specs/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-24-ai-content-pipeline/specs/README.md",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2025-06-24-ai-content-pipeline/backend/job_processor.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-24-ai-content-pipeline/backend/job_processor.py",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2025-06-24-ai-content-pipeline/backend/video_processor.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-24-ai-content-pipeline/backend/video_processor.py",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2025-06-24-ai-content-pipeline/backend/main.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-24-ai-content-pipeline/backend/main.py",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2025-06-24-ai-content-pipeline/backend/schema.sql",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-24-ai-content-pipeline/backend/schema.sql",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/upstream/2025-06-24-ai-content-pipeline/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-24-ai-content-pipeline/meta.md",
      "note": "Pinned captured source reviewed for this episode."
    },
    {
      "path": "raw/captions/2025-06-24-ai-content-pipeline.txt",
      "url": "https://www.youtube.com/watch?v=Xece-W7Xf48",
      "note": "Recovered YouTube captions, read completely; automatic speech recognition may contain errors."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "A transcript-backed content workflow study that separates prompt replay and draft review from publishing, durability, and tenant-isolation guarantees.",
  "relationships": [
    {
      "target": "workflow-state",
      "type": "implements",
      "evidence": "Backend code records processing stages and persists summary and draft updates.[11]"
    },
    {
      "target": "observability",
      "type": "discusses",
      "evidence": "Recovered captions describe turning a logged input/output pair into a prompt test at 47:03 through 47:34.[43]"
    },
    {
      "target": "human-approval",
      "type": "discusses",
      "evidence": "V0 supports human edits and explicitly excludes automatic publishing.[7]"
    },
    {
      "target": "durable-agents",
      "type": "contrasts-with",
      "evidence": "Editorial classification. In-memory JobProcessor state and FastAPI BackgroundTasks do not establish restart-safe execution.[9][11]"
    },
    {
      "target": "agent-security",
      "type": "challenges",
      "evidence": "The SQL installs allow-all RLS policies rather than the per-user isolation target in the specification.[7][12]"
    },
    {
      "target": "evals",
      "type": "supports",
      "evidence": "Editorial classification. Intermediate call replay provides narrower tests without proving measured output quality."
    }
  ]
}
---

# Building an AI content pipeline

## Synopsis

The June 24, 2025 session demonstrates recording import and poor generated drafts, then works on the iteration loop.[14][43] The hosts inspect Zoom recordings, background processing, summaries, and email, X, and LinkedIn drafts before tuning the AI components.[43] Captured code supports the workflow, while the V0 specification explicitly excludes automatic publishing and scheduling.[7]

## Findings

At 09:17 through 14:15, Vaibhav describes a command-oriented backend that writes database state and a frontend that renders updates.[43] The discussion identifies a shared data contract across Python and TypeScript as necessary to keep the stack consistent.[43] This is useful [[workflow-state]] evidence, but it is an architectural explanation rather than a proof that every implemented route follows the diagram.

Streaming exposes an important distinction. At 20:31, Vaibhav explains that a populated field may contain unfinished streamed output, so nullable fields alone cannot distinguish started, streaming, and completed work.[43] In `main.py`, summary updates write `processing_stage`, and completed summaries feed parallel generation tasks that update a shared draft.[11] Human edits create a new version, while refinement requests preserve other channels in a placeholder draft.[11]

At 47:03 through 47:34, the hosts turn a captured model input and output into a prompt test without rerunning the entire pipeline.[43] They then iterate on summary instructions, model choice, output fields, and timestamps.[43] They notice suspiciously uniform chapter boundaries around 55:16, and later acknowledge that deterministic transcript chunking is a proposal rather than an implemented pipeline.[43] This is a direct link between [[observability]] and [[evals]], not a measured quality gain.

The code and specification disagree in consequential places. The specification says unlisted YouTube upload, but `_upload_to_youtube` sets `privacyStatus` to `private`.[7][10] The schema enables RLS yet installs policies that allow all operations, despite the specification's per-user isolation target.[7][12]

## Implementation lessons

Editorial recommendation. Capture real intermediate inputs and outputs, then replay the smallest relevant prompt. The session distinguishes that loop from full resummarization, which regenerates downstream drafts and costs more time.[43] Use [[structured-output]] contracts for summary and draft fields, while keeping incomplete stream state explicit.

Editorial recommendation. Treat channel failures as separate terminal outcomes. The implementation catches exceptions inside each generation task and still marks the video completed after `asyncio.gather`.[11] A completion badge therefore does not prove that every channel produced content. Apply [[verification-gates]] to required outputs before marking a job ready.

## Limits

This compilation did not execute the service, authenticate upstream integrations, or reproduce quality comparisons. The live demonstration encounters a missing transcript argument, an incorrect asynchronous call, and a UI that does not render the new time data.[43] The recovered captions contain speech-recognition errors and end mid-conversation. The legacy `JobProcessor` stores its queue and jobs in process memory, and the main import route uses FastAPI background tasks.[9][11] Neither artifact demonstrates restart-safe [[durable-agents]]. Resummarization also deletes existing drafts, so preservation requires separate attention.[11]

## Editorial applicability

Use the episode as evidence for inspectable workflow stages, typed data, and human draft review. [[human-approval]] here means editable drafts and a no-auto-publish V0 boundary, not a verified approval service.[7][11] For [[software-factories]] and [[agent-security]], the editorial lesson is to separate an automated content workflow from guarantees about publishing safety, persistence, or tenant isolation.

## Sources

[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-24-ai-content-pipeline/specs/README.md | aitw-011 specs/README.md
[9] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-24-ai-content-pipeline/backend/job_processor.py | aitw-011 backend/job_processor.py
[10] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-24-ai-content-pipeline/backend/video_processor.py | aitw-011 backend/video_processor.py
[11] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-24-ai-content-pipeline/backend/main.py | aitw-011 backend/main.py
[12] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-24-ai-content-pipeline/backend/schema.sql | aitw-011 backend/schema.sql
[14] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-06-24-ai-content-pipeline/meta.md | aitw-011 meta.md
[43] https://www.youtube.com/watch?v=Xece-W7Xf48 | aitw-011 recovered YouTube captions
