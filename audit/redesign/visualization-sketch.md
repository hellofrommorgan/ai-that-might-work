# Visualization implementation sketch

## Evidence and recommendation

Use a selected record's directed neighborhood as the default. Offer a topic incidence matrix for comparison. Both expose the same recorded relationships and evidence details. This is an implementation proposal, not rendered validation or a final theme choice.

`site/app.js:50-76` owns canonical hash URLs. Its graph selection adds six unrelated hubs and caps concepts at nine and episodes at eleven. Its SVG uses `g role="button"` and does not show edge direction. `scripts/build.mjs:40-62` preserves directed, typed edge records with evidence. Lines 89-91 build the coverage ledger independently of page status.

Measured from `dist/atlas.json`:

- The snapshot is `2026-10-11`. There are 99 pages and 537 edges, with no dangling endpoints or empty edge evidence.
- There are 83 archive records. Their kinds are 79 episodes, three workshops, and one supplement. All currently have `type=episode`. There are also ten concepts and six designs.
- The ledger reports 75 captured transcripts, 83 reviewed records, two upcoming records, and six no-recording recovery gaps. Only four pages have `status=evidence-gap`. These are different predicates.
- `autonomous-agents` has 45 incident edges and 41 distinct neighbors. `context-engineering` has 65 incident edges. A complete one-screen drawing needs explicit bounds.

## Two distinct systems

| System | Structure and meaning | Tradeoff |
| --- | --- | --- |
| Focused neighborhood, recommended | One selected page at the center. Incoming-only neighbors occupy the left lane. Outgoing and bidirectional neighbors occupy the right lane. Bidirectional neighbors appear once, labeled Both, with both directed paths. Every path represents an actual edge. | Best for following one claim to its sources. Dense neighborhoods need drawing batches and a complete list. |
| Topic incidence matrix, alternate | Rows are pages tagged with the selected canonical topic, plus every direct-edge counterpart, excluding the topic itself. Columns are each stored relation type, split into page-to-topic and topic-to-page. Each cell counts exact matching edge records. | Best for comparing the recorded coverage of a topic without crossings. Fourteen current columns need a bounded scroller or a mobile row-detail list. |

The matrix uses a canonical topic from `params.topic` or the selected design ID. Otherwise show a topic chooser. Tagged membership and edge-only inclusion get separate labels. Tags never create edges. Zero means no matching recorded edge, not irrelevance or absent recordings. Other page-to-page edges are outside this matrix. Topic self-links, if present, get a separate labeled row. Topic totals overlap and are not additive.

Use a captioned semantic table with scoped headers. Positive cells contain a native button that exposes the exact matching records. Each record has an edge-detail link and source/type/target label. Zero cells are text. Cell labels identify the page, topic, direction, relation, and count. Row-detail lists expose identical records on mobile.

The neighborhood includes only edges incident to `selectedId`, after the relation filter. Do not retain unrelated hubs or add neighbor-to-neighbor paths. Use fixed layout positions, equal node sizes, and constant stroke widths. Distance, size, and line weight must not imply similarity, maturity, confidence, or strength.

Sort by neighbor title, stable page ID, and original edge index. Draw successive batches bounded by 12 distinct neighbors and 18 edge records. Split a neighbor's records across batches if necessary. Show drawn versus matching edge counts and provide previous/next controls. Every matching edge remains in the complete list. A selected eligible edge opens its batch. Draw parallel records separately and self-links as loops when present.

## Chronology and coverage

Chronology is a month-grouped ordered index with dated rails, full record links, kind labels, and textual evidence states. Row spacing means order, not elapsed time. Use the archive predicate already in `isArchivePage`, and only `page.date` for chronology. `created` and `updated` describe research maintenance. Missing or invalid dates get an explicit undated group, not a fabricated position. Respect the existing filters and newest/oldest order. Title order uses the plain index rather than a false time axis.

Keep upcoming records in dated order with an explicit label. Their status comes from the record, not the current clock. Display the snapshot date. Upcoming records are not evidence.

Coverage uses separate ledger counters and independent horizontal bars for transcript presence and review, each with the explicit catalog denominator. Show `75 of 83 catalog records have captured transcripts` and `83 of 83 catalog records reviewed`. These measures overlap and do not prove recording completeness. Display upcoming and recovery-gap counts separately, never as mutually exclusive slices. List all six ledger gap IDs with page links. Do not send that list through `status=evidence-gap`, which loses two records. Missing ledger fields say `Not reported`. Never substitute page or edge counts. Global coverage stays global when archive filters change.

## Small reusable interface

Propose one dependency-free `site/visualizations.js`, loaded before `app.js` and added to the build's explicit copy list. Its only public operation is:

`AtlasVisuals.render(kind, input, href) -> { markup, detailsMarkup, announcement, counts }`

- `kind` is `neighborhood`, `matrix`, `chronology`, or `coverage`.
- `input.state` is `loading`, `error`, or `ready`. Ready supplies the unchanged `atlas`, `selectedId`, `relation`, route `view` and `params`, optional filtered `pageIds` for chronology, and transient plot zoom/offset. Error supplies an escaped message.
- `href` is the existing `href(view, id, params)` function. The module does not navigate, fetch, attach listeners, or own application state.
- `markup` contains declarative HTML and SVG. `detailsMarkup` contains the applicable relationship detail/list, or coverage gap list. `counts` distinguishes drawn, matching, and catalog totals. Loading/error counts are null, not zero. `announcement` is plain text for the existing live region.

Keep indexing, layout, grouping, evidence lookup, and count derivation private. Preserve each edge's original `atlas.edges` array index before filtering or sorting. Do not mutate or silently filter the atlas. The page inspector owns page summary and provenance, and inserts the returned relationship section rather than implementing another edge list.

Preserve `#/map/<id>`, `#/archive`, and `#/page/<id>`. Preserve `rel`, `edge`, `display=list`, and existing archive parameters. An optional `display=matrix` extends presentation without replacing any route. Drawing batch may use `batch`; zoom stays transient. Edge-detail links carry the original `edge` index and retain other relevant parameters. Node navigation clears stale edge selection. Browser Back restores selection and filters.

## Predicates, states, and operation

Supported relation predicates are exact equality with `all` or a stored type. Currently they are `discusses`, `supports`, `challenges`, `supersedes`, `implements`, `depends-on`, and `contrasts-with`. Arrowheads and textual source/type/target labels preserve direction for every type, including `contrasts-with`. Add unfamiliar stored types to the choices instead of dropping them. A malformed or unsupported filter gets an explanation and a clear-filter control, not invented semantics.

Use literal ID/tag topic membership and existing archive type, kind, status, evidence, and search predicates. Support episode, concept, design, entity, comparison, and unfamiliar page types with a generic labeled record presentation. Confidence remains categorical metadata.

Loading shows text and nonnumeric placeholders. Fetch or validation errors expose Retry. Empty filtering exposes Reset filters. A valid isolated page remains visible with `No recorded matching relationships`. An invalid selected ID gets a not-found state. A selected edge excluded by the filter gets an explicit explanation. Missing source or edge evidence remains an evidence gap. Preserve the recorded evidence text and link its source page's provenance, without inventing citation targets.

Use native HTML anchors for pages and edge-detail navigation. Plot nodes can be positioned HTML anchors over decorative SVG paths. No `g role=button` or click-only paths. Preserve modifier-click and native Enter activation. Use native buttons for batch, zoom, reset, and presentation controls. Zoom transforms paths and node anchors together. A labeled plot scroller provides keyboard and pointer panning. Tab focus reveals offscreen targets. Do not intercept typing keys. Retain the full relationship list at every zoom level.

At 320px, use wrapping list or matrix row-detail presentations from the same records. The optional plot/table scrolls within its own labeled region, never the whole page. Keep visible focus, WCAG AA contrast, 44px touch targets, full accessible names, and text labels alongside status shapes. Escape metadata in text and attributes. Retain the existing safe captured/original source URL helpers. Honor reduced motion for zoom, scrolling, and selection. Do not animate search input or layout.

## Handoff checks and unknowns

The proposed selection and batching predicates passed 792 page/filter combinations against the real atlas without losing or repeating an edge. All six topic matrices preserved their incident edge counts. `data/coverage.json` matched the compiled ledger. These are data checks, not browser validation.

At implementation, verify that each rendered edge resolves to the original record and that matrix cell counts equal their edge-index list lengths. Test high-degree pages, every filter, gaps, upcoming records, unknown types, invalid IDs, empty/loading/error states, Back/Forward, keyboard zoom/pan, and list parity. Render at 320, 375, 768, and 1280px, plus 200% browser zoom.

Exact palette, font, density, and default presentation await the visual Q&A. Bind to the chosen shared tokens. The proposed analysis-bench colors do not encode evidence. Layout readability has not yet been tested in a browser. Numeric edge URLs remain build-local because the data has no stable edge ID. Neither source availability beyond this snapshot nor recording completeness can be established from this atlas.

Model the Domain keeps the atlas and load state explicit. Laziness Protocol keeps one renderer and one route serializer. Prove It Works requires record identity checks and rendered behavior before implementation is called complete.

Throughput checkpoint is n/a for this read-only investigation. Only this sketch is written. No application code or corpus changes are included.
