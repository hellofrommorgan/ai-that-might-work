# Wiki log

## 2026-10-11 create | Corpus and delivery gates

Pinned upstream commit `738a9c18b0302737d5d354d9988f34482966cce6`. Captured the 82 catalog entries and one supplemental dated event into immutable raw sources and a manifest. Created the authorized private GitHub repository. No compiled research has been declared verified and no content has been pushed.

## 2026-10-11 update | Shared worker failure

All 20 original workers ended with the same HTTP 400 parse error. The cause remains unconfirmed. Replacement groups use bounded source reads and compact identity lookup. The parent runs transcript recovery directly with a timestamped capture ledger. See `audit/decisions.tsv` and `audit/provider-census.json`.

## 2026-10-12 ingest | Complete captured corpus and research synthesis

Compiled all 83 manifest entries into `wiki/episodes/`, ten reviewed pages into `wiki/concepts/`, and six dated guides into `wiki/designs/`. Transcript recovery preserved 33 additional caption files, for 75 entries with committed or recovered transcripts. Six entries have no individual recording and two are upcoming. Every record has an audit. These counts account for evidence gaps, not full audiovisual review.

The evals guide integrates historical invariant checks, evaluator defects, model migration, sequential requirements, and representation review with current primary documentation. MCP records the released `2026-07-28` specification separately from earlier episode arguments. The autonomous-agent and concept audits preserve scoped source reviews and no-runtime-validation limits.

## 2026-10-12 lint | Source, graph, and browser checks

`bun run check` passes for 99 wiki pages and 537 typed relationships. All six guide citation ledgers pass strict quote-evidence verification. The parent checked 90 research capture hashes without mismatch. `audit/concepts.json` records review of all ten concept pages. The site passed 40 real Chrome checks at desktop and mobile sizes after fixes to selection state, skip-link routing, and inspector scrolling. The browser report records the build hash it tested. No public deployment exists. The private repository has not yet received a commit.

## 2026-10-12 update | Final integration and private-push gate

The bounded release audit found no blockers to a private push. Corrected the durable guide's stale transcript-availability caveat. Its historical review used notes/code for four early episodes; their archive pages now separately use recovered captions. Preserved worker-time failures in historical audits and recorded the current passing result in `audit/final-integration.json`. Rebuilt the final atlas and reran all 40 browser checks against its exact asset hashes. The temporary servers were stopped. Only the authorized private repository is a publication target.

## 2026-10-12 publish | Private repository verified

Published initial commit `97c1d6e67a16e6cadea6ca33c311c1a93d9f9c64` to the authorized private repository. Large HTTPS pushes timed out, so temporary staging uploads sent the verified Git objects in small batches. GitHub's Git API recreated the exact original commit and set `main` to it. The parent compared all 1,880 remote file blob identities to the local commit. Privacy, default branch, and disabled Pages were read back. The temporary staging branch is removed after final publication checks. GitHub Actions run `38228967703` did not start because an account Actions budget prevents further use. No Linux CI result is claimed. Local checks pass. No site deployment occurred.
