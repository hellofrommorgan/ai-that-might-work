# AI that might work

An evidence-backed research atlas of AI That Works, with an interlinked Markdown wiki, a typed relationship graph, and six dated engineering design guides.

## Read the atlas

```sh
bun install --frozen-lockfile
bun run check
bun run serve
```

Open http://127.0.0.1:4173. The site uses only the generated files in `dist/`. Search, filtering, graph navigation, backlinks, the reader, and the episode archive do not need an API, database, or model at runtime.

## Explore the evidence

The Analysis bench interface has a directed neighborhood graph, a relationship matrix, and a complete nonspatial record list. Graph batches label the edges displayed against the matching total. A matrix cell counts recorded edges in either direction, not semantic similarity or confidence.

The episode archive has dated month groups and a tabular index. Search includes compiled page text and source metadata. Page links, filters, and graph selections stay in the URL. The reader includes section navigation, backlinks, separate captured and original sources, and literal evidence states.

Recording availability is separate from page status. The recording-gap view includes all six IDs in the coverage ledger, including records that still have useful notes or code. Transcript presence and review coverage are independent measures. Neither establishes a complete audiovisual capture.

Fonts are self-hosted under `site/fonts/`, with their SIL Open Font License. No external font service is called at runtime.

## Verify the interface

After `bun run check`, start the local server and run:

```sh
node scripts/verify-redesign.mjs
```

The browser check uses installed Google Chrome and Playwright. `CHROME_PATH`, `PLAYWRIGHT_MODULE`, and `ATLAS_URL` override their local defaults. The report and screenshots live under `audit/redesign/`. Set `QA_ROUND` to choose a report directory. The check exercises the real static site, all readers at five widths, graph batches and filters, matrix edge identities, source links, search, browser history, keyboard focus, and load failure recovery.

## Content model

- `raw/upstream/` preserves authored source text at the commit in `data/manifest.json`.
- `raw/catalog.json` preserves the upstream episode catalog.
- `raw/captions/` holds recovered transcripts when retrieval succeeds.
- `research/` holds retrieved primary research and documentation.
- `wiki/episodes/` holds historical episode pages, planned upcoming entries, and explicit evidence gaps.
- `wiki/concepts/` holds cross-episode synthesis.
- `wiki/designs/` holds the six canonical design guides.
- `data/graph.json` holds typed nodes and edges. Relationships carry evidence or an explicit editorial classification.
- `data/coverage.json` holds computed coverage counts.
- `audit/` holds the workflow, review records, verification reports, and decision trail.

Read `SCHEMA.md` before changing content. Every external claim needs captured evidence. Recommendations are editorial judgments, not claims that an episode demonstrated them. An upcoming episode cannot support a current recommendation. Missing transcripts do not become invented transcripts.

The catalog snapshot contains 79 numbered episodes, three workshops, and one supplemental dated event. Two numbered episodes are upcoming as of 2026-10-11. All 83 records have reviewed pages. Seventy-five have captured transcripts; six have no individual recording. A captured transcript is not necessarily a complete recording. The multimodality captions cover an 11-minute fragment, and some other caption durations differ from the advertised session lengths. Episode pages disclose those limits. The catalog is a coverage denominator, not proof of full audiovisual review.

## Canonical designs

- Autonomous agent design.
- Dark software factories.
- Current MCP state and integration design.
- Durable agents.
- Agent observability.
- Agent evaluation systems.

Each guide records its as-of date, evidence, historical evolution, recommendations, failure modes, verification, and limits. "Current" means checked against the captured primary sources at that date. It is not an automatic promise of ongoing freshness.

## Refresh

Capture a fresh upstream clone and inspect its catalog before changing the denominator. `scripts/ingest.py` refuses to overwrite changed immutable source text. A new source revision needs a separately versioned capture rather than an in-place edit. Assign every new entry for full evidence review, update concepts and designs, and rerun `bun run check`. Preserve contradictions and superseded recommendations in the history. Do not silently mark new entries reviewed.

## Deployment

`dist/` is the deployment artifact. Any static host can serve it with no build-time secrets or runtime services. No host, domain, public URL, or automated production deployment is configured. A private GitHub repository does not make a deployed site private. Choose an authentication and access policy before publishing private content. Captured research and source files ship with the atlas to make its evidence inspectable, so the access policy covers them too.

## Attribution

Original AI That Works episodes, transcripts, code, and notes belong to their respective authors. This project preserves attribution through pinned source URLs and captured paths. No new license is asserted over copied upstream material. See `ATTRIBUTION.md`. This is an independent synthesis, not an official AI That Works publication.
