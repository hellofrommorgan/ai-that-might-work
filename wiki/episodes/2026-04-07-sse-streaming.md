---
{
  "id": "aitw-052",
  "title": "SSE Streaming",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "observability",
    "structured-output",
    "product-engineering",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2026-04-07-sse-streaming/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-07-sse-streaming/transcript.txt"
    },
    {
      "path": "raw/upstream/2026-04-07-sse-streaming/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-07-sse-streaming/README.md"
    },
    {
      "path": "raw/upstream/2026-04-07-sse-streaming/main.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-07-sse-streaming/main.py"
    },
    {
      "path": "raw/upstream/2026-04-07-sse-streaming/baml_src/functions.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-07-sse-streaming/baml_src/functions.baml"
    }
  ],
  "confidence": "high",
  "status": "historical",
  "summary": "A historical walkthrough of streaming workflow progress and partial page summaries over SSE. The captured FastAPI example uses fixed batches and an asynchronous queue, with BAML annotations delaying titles until completion. Cancellation and durable recovery remain design discussion.",
  "relationships": [
    {
      "target": "observability",
      "type": "supports",
      "evidence": "The speakers distinguish visible workflow progress from token-level streaming and demonstrate batch and summary updates.[1][3]"
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "PageSummary applies @stream.done and @stream.not_null to the title while the summary can stream.[4]"
    },
    {
      "target": "workflow-state",
      "type": "discusses",
      "evidence": "The whiteboard distinguishes pending, empty, and error states and associates interleaved updates with stable identifiers.[1]"
    },
    {
      "target": "durable-agents",
      "type": "discusses",
      "evidence": "The speakers propose database-backed cancellation and a separate write path for long-running work, without implementing them in the captured example.[1][3]"
    }
  ]
}
---

# SSE Streaming

## Synopsis

Dex and Vaibhav replace a planned evaluation demo with a walkthrough of Server-Sent Events and a site summarizer.[1]
They distinguish progress across agent turns from streaming within an individual model call.[1]
The transcript describes fixing an initially unsuccessful crawl, adding parallel batches, then showing summaries fill in while complete titles appear together.[1]
These are observations reported in the recording, not results independently reproduced for this compilation.

## Supported findings

The whiteboard connects streaming to [[observability]] and user control over long-running work.[1]
It assigns stable identifiers to websites and pages so interleaved events update the correct item, and distinguishes pending data from an empty result or an error.[1]
Dex also points out that review checkpoints can exist without streaming, so streaming is not itself a prerequisite for human approval.[1]

The captured FastAPI endpoint returns a `StreamingResponse` with `text/event-stream`.[3]
Its generator sends JSON in SSE `data` records, using a payload `type` field rather than named SSE events.[3]
It announces each batch, starts one task per page in that batch, and sends partial or final events through a shared asynchronous queue.[3]
A URL identifies each page, and the generator counts final events before advancing to the next batch.[3]

The [[structured-output]] contract marks `PageSummary.title` with `@stream.done` and `@stream.not_null`, while the summary has no completion annotation.[4]
The worker suppresses partial events whose title is null, then forwards the current title and summary and finally the completed result.[3]
Although the whiteboard discusses string deltas, Vaibhav explicitly says the demonstration sends the whole accumulated summary each time.[1]
The captured code likewise forwards `partial.summary`, not a computed delta.[3]

The implementation bounds concurrency with fixed chunks of ten pages and waits for a whole chunk to finish.[3]
The README recommends `asyncio.Semaphore`, but the captured server contains no semaphore.[2][3]
This distinction matters when reading the episode as implementation evidence rather than copying its takeaway list.

## Implementation lessons

The following are editorial recommendations, not demonstrated production guarantees.

Define an event contract that covers batch announcements, partial summaries, completion, and failure. Treat the existing summary payload as a replacement value unless a later protocol explicitly adds deltas. The captured BAML union covers partial and final summaries but not the batch-start payload emitted by Python.[4][3]

Add terminal error events and cancellation cleanup around workers. As a code-review inference, a worker that raises before sending its final event can leave the consumer waiting on `queue.get()`.[3] The consumer reaches `asyncio.gather` only after counting every final event.[3]

Use a separate write API for cancellation and store authoritative [[workflow-state]] if work must outlive a connection. The speakers propose database-backed cancellation and acknowledge the race between cancellation and starting a request, but they do not build that extension.[1]

## Limits

The captured crawler extracts matching anchor links from one page and truncates extracted page text to 3,000 characters.[3]
It is not evidence of an exhaustive crawler. The root route expects `index.html`, which this batch does not capture.[3]
No durable job store, replay identifier, or cancellation endpoint appears in the reviewed backend.[3]
The [[durable-agents]] connection therefore records a design discussion, not an implemented recovery mechanism. The transcript's comments about speed and ease do not establish a benchmark.[1]

## Editorial applicability

Use this episode for a small dashboard that shows per-item progress during parallel model work. It offers a concrete way to distinguish an item becoming available from its text becoming complete. Add explicit failure and reconnect behavior before using the example for unattended jobs or expensive crawls.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-07-sse-streaming/transcript.txt
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-07-sse-streaming/README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-07-sse-streaming/main.py
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-04-07-sse-streaming/baml_src/functions.baml
