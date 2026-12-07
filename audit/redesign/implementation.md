# Implementation contract

The failed provider run still saved a usable visualization sketch. The parent inspected it and independently checked the core Atlas identities and counts. Its self-reported simulation results do not count as final verification.

## Data and ownership

Atlas stays unchanged. The browser owns URL RouteState, search indexes, and selected-record evidence. A single pure AtlasVisuals module receives the Atlas, route state, filtered pages, and the URL serializer. It returns markup and explicit counts. It never fetches, navigates, attaches events, or mutates the corpus. Native links carry page and edge navigation. The source files have one parent writer.

## Views

- Neighborhood draws at most eight counterpart records and twelve edges per batch. Every path maps to an original edge index, has a directed arrow and a native evidence link. The complete relationship list remains in the inspector. Visible counts distinguish displayed edges, matching edges, and unique counterparts. Selection automatically opens the batch containing its edge. Spatial positions do not encode strength or semantic similarity.
- Matrix has actual records as rows and the six canonical guides as columns. Positive cells count exact edge records in either direction, after the relation filter. A selected cell exposes each matching record. Zero means no recorded matching edge. The matrix is not a semantic-similarity score.
- Record list is a complete nonspatial index. Selecting a record preserves presentation and relation filter.
- Archive chronology groups genuine episode dates by month. All filters and the original archive identity remain. Title order uses the plain table. A second index presentation is always available. Upcoming and missing-recording labels remain textual.
- Coverage shows transcript presence and review as independent measures against catalog total. Upcoming and unavailable-recording counts are separate. The gap view lists every ledger gap ID, not only pages carrying status evidence-gap. Page status and recording availability are different predicates.

## Visual system

The user chose Analysis bench in the visual Q&A. A 220px cobalt navigation band, fluid pale plot, and 294px white evidence pane anchor desktop. The masthead is white. Self-hosted Barlow and Barlow Condensed replace system display typography. Deep emerald is an action and selection color, not evidence quality. Reading text has a 70ch maximum. Mobile navigation and evidence use a linear, reachable order, with internal scrolling confined to graphs and tables.

## Verification

Build and corpus checks preserve every page and relationship. Real Chrome checks compare rendered identities and counts to the served Atlas. Check pointer and keyboard selection, line evidence, matrix cells, batching, zoom, complete list, all filters, chronology, escaping, source links, browser history, section navigation, invalid IDs, loading/error/retry, coverage gaps, no page overflow, focus, motion, and text contrast. Inspect rendered desktop, tablet, mobile, and 320px states in a batched round. Independently review valid screenshots and update DESIGN.md and its sidecar after the finished build.
