# Schema and capture catalog notes

- SCHEMA.md:5-7 requires JSON frontmatter with twelve fields.
- SCHEMA.md:9-13 defines current design status, approved tags, source objects, typed relationships, and inline citation mapping.
- SCHEMA.md:15 requires dated designs, decision boundaries, failure modes, verification, limitations, and source evolution.
- PRODUCT.md:15-27 asks for traceable research and separates historical episodes from editorial current designs.
- source-ledger.json:4-82 records eight research captures with SHA-256 values and original URLs; filenames use the next UTC day, while the guide date is 2026-10-11 PDT.
- citations.json:3-201 preserves ids 1-33; continue this ledger rather than renumbering.
- episode-sources.json:4-201 records 25 episode artifacts with hashes and pinned upstream URLs, mapped to eight episode ids.
- episode-sources.json:5,29,61,77,109,125,141,157 maps designing evals to aitw-005, classification to aitw-024, cross-model to aitw-016, multimodal to aitw-035, coding benchmarks to aitw-065, SlopCodeBench to aitw-068, A/B testing to aitw-070, migration gate to aitw-067.
