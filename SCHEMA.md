# Wiki schema

The source corpus is pinned in `data/manifest.json`. `raw/` is immutable source material. `wiki/` is compiled research. Published episodes, future episodes, workshops, and supplements are distinct records.

Every wiki page begins with a frontmatter block containing a JSON object between `---` lines. JSON is valid YAML and lets the stdlib build validate the format without a dependency.

Required fields: `id`, `title`, `type`, `created`, `updated`, `tags`, `sources`, `confidence`, `status`, `summary`, `relationships`.

Types: episode, concept, design, entity, comparison. Status: historical, current, upcoming, evidence-gap. Confidence: high, medium, low. Tags: autonomous-agents, software-factories, mcp, durable-agents, observability, evals, context-engineering, memory, security, tooling, structured-output, performance, human-approval, multimodal, product-engineering.

Sources are objects with `path`, `url`, and optional `note`. Paths point to captured raw files or captured research. External claims cite inline numbered references whose Sources section maps to those objects. Recommendations are explicitly marked as recommendations, not episode claims. Exact quotes must exist in the captured file. Metadata-only pages cannot make claims about what the speakers said or demonstrated.

Relationships are objects with `target` containing a page id, `type`, and `evidence`. Types: discusses, supports, challenges, supersedes, implements, depends-on, contrasts-with. Evidence is an inline source reference or a clear explanation that the relation is an editorial classification. Use `[[page-id]]` wikilinks. Link at least two relevant pages when evidence permits. No invented semantic links to satisfy a count.

Canonical design ids: autonomous-agents, software-factories, mcp, durable-agents, observability, evals. Episode ids match upstream guids. Extra event id matches the manifest. Historical archive pages remain historical. Current designs have an as-of date and explicit limitations, decision boundaries, failure modes, verification, and cited source evolution. Upcoming pages never supply evidence for current designs.

Source files carry hashes in the source index. Do not edit copied sources. New capture versions use new filenames. Compiled content and recommendations can change. Updates must update the index, graph, coverage report, and log via the build and verification scripts.

Review records are keyed by corpus id. Batch audit files preserve the initial review. An `audit/entries/<id>.json` record replaces that id's batch review after individual re-review. Duplicate ids across batch files are errors. The build and verifier use the same precedence. A reviewed record requires source paths and checked claims; coverage counts records, not promises in worker summaries.
