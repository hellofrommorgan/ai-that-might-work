# Application redesign

## Outcome

Replace the entire visual system, application shell, reader, archive, search results, evidence inspector, coverage display, and relationship visualizations. Choose the direction through a local visual Q&A. Keep the research corpus, source captures, evidence classifications, typed relationships, canonical page URLs, search, filtering, and browser history intact.

## Data shape and boundaries

The existing build produces one Atlas object with meta, pages, and edges. Pages have stable IDs, types, dates, status, confidence, tags, source provenance, compiled HTML, and backlinks. Edges have source, target, type, and evidence. Route state is view, selected page ID, and query parameters. The data stays unchanged. Visualizations consume this shape and emit native links or controls. URL state remains authoritative for navigation and filters.

The build copies the static site and compiled data to dist. The browser indexes page text, reads the hash route, renders the view and inspector, and updates the hash for user actions. There is no runtime API or database. Captured source links remain separate from original URLs.

## Scope and gates

This is a reversible local redesign. No deployment, remote push, source deletion, provider changes, new paid services, or research rewrites are authorized. The existing local server stays available while directions are explored.

Completion requires a full replacement design across every route, working controls against the real compiled atlas, truthful visualization counts, visible evidence gaps, keyboard operation, reduced-motion behavior, and responsive reflow at 320, 375, 768, and 1280 pixels. An independent rendered review and updated DESIGN.md and design sidecar close the work.

## Workflow

1. Inspect design-taste, current code, real data, and baseline rendered states.
2. Show materially different directions in a browser visual Q&A using real corpus samples. Record the choice and direction contract.
3. Build the chosen shell and shared tokens. Replace graph, chronology, coverage, and relationship presentations. Keep the existing corpus and route contract.
4. Run corpus/build checks and real-browser behavior checks. Batch rendered QA across all routes, states, and target widths. Fix material findings together, then confirm.
5. Obtain an independent finish review. Resolve its material findings, document the implemented system, and leave the redesigned app served locally.

## Throughput checkpoint

Keep application state and the CSS system under one writer. Delegate only bounded independent probes, a visualization module with a fixed interface, and verification. Persist primary artifacts after each unit. Do not introduce a framework or duplicate the corpus for a visual-only task.

## Direction exploration

Seven grounded worlds span publication, operator software, data graphics, and physical research artifacts. The category rut is a sidebar, generic cards, and an unlabeled force-directed hairball. Its predictable opposite is a cream editorial page with ornamental rules. Neither is the default.

1. Evidence ledger. A source-first engineering review desk with an indexed relationship matrix and generous reading measure.
2. Conference proceedings. A typographic session program that unfolds into papers and their research lineage.
3. Signal diagram. A structured block-diagram language with explicit relationship direction and reusable circuit-like grouping.
4. Version history. A revision-review workspace comparing current recommendations with dated evidence.
5. Analysis bench. A measurement-instrument workspace with a deep cobalt control band, pale plotting field, and a selected record's evidence neighborhood. This is the assigned direction, seed 2dbbcd05.
6. Collection cabinet. An archival finding aid with numbered records, navigable collections, and compact provenance.
7. Scientific plate. Full-field, labeled graph plates beside a quiet reading column.

Code-led rendered HTML previews establish direction. They are interface studies with actual corpus data, not images presented as a completed application.
