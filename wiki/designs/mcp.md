---
{
  "id": "mcp",
  "title": "MCP design guide",
  "type": "design",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "mcp",
    "tooling",
    "security",
    "context-engineering",
    "durable-agents",
    "observability",
    "evals"
  ],
  "sources": [
    {
      "path": "research/mcp/2026-10-11-official-initial-1.md",
      "url": "https://blog.modelcontextprotocol.io/posts/2026-07-28",
      "note": "[1] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-12-verified-draft-changelog.md",
      "url": "https://modelcontextprotocol.io/specification/draft/changelog",
      "note": "[2] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-12-verified-changelog.md",
      "url": "https://modelcontextprotocol.io/specification/2026-07-28/changelog",
      "note": "[3] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-11-specification-2026-07-28-architecture-index.md",
      "url": "https://modelcontextprotocol.io/specification/2026-07-28/architecture/index.md",
      "note": "[6] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-11-specification-2026-07-28-basic-index.md",
      "url": "https://modelcontextprotocol.io/specification/2026-07-28/basic/index.md",
      "note": "[7] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-12-verified-http.md",
      "url": "https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http.md",
      "note": "[8] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-12-verified-stdio.md",
      "url": "https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio.md",
      "note": "[9] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-11-specification-2026-07-28-basic-versioning.md",
      "url": "https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning.md",
      "note": "[10] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-11-specification-2026-07-28-basic-authorization-security-considerations.md",
      "url": "https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations.md",
      "note": "[11] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-11-specification-2026-07-28-server-tools.md",
      "url": "https://modelcontextprotocol.io/specification/2026-07-28/server/tools.md",
      "note": "[13] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-12-verified-authorization.md",
      "url": "https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/index.md",
      "note": "[14] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-12-verified-security.md",
      "url": "https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices.md",
      "note": "[15] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-11-specification-2026-07-28-basic-patterns-mrtr.md",
      "url": "https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/mrtr.md",
      "note": "[16] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-11-registry-about.md",
      "url": "https://modelcontextprotocol.io/registry/about.md",
      "note": "[18] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-11-official-extra-25.md",
      "url": "https://github.com/modelcontextprotocol/ext-tasks",
      "note": "[25] Captured official document"
    },
    {
      "path": "raw/upstream/2025-05-27-mcp-with-10000-tools/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-27-mcp-with-10000-tools/README.md",
      "note": "[29] Pinned episode evidence"
    },
    {
      "path": "raw/upstream/2025-05-27-mcp-with-10000-tools/tools.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-27-mcp-with-10000-tools/tools.py",
      "note": "[30] Pinned episode evidence"
    },
    {
      "path": "raw/upstream/2025-09-16-coding-agent-tools-bash-vs-mcp/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/README.md",
      "note": "[31] Pinned episode evidence"
    },
    {
      "path": "raw/upstream/2026-03-24-mcp-is-dead/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-24-mcp-is-dead/transcript.txt",
      "note": "[32] Pinned episode evidence"
    },
    {
      "path": "raw/upstream/2026-05-12-code-mode-deep-dive/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-12-code-mode-deep-dive/transcript.txt",
      "note": "[33] Pinned episode evidence"
    },
    {
      "path": "raw/upstream/2026-09-01-code-mode-extensible-software/transcript.txt",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-01-code-mode-extensible-software/transcript.txt",
      "note": "[34] Pinned episode evidence"
    },
    {
      "path": "research/mcp/2026-10-11-tasks-stable-spec.md",
      "url": "https://github.com/modelcontextprotocol/ext-tasks/blob/899c1bbc869567670093face3591b39c28ce3219/specification/2026-07-28/tasks.md",
      "note": "[35] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-12-verified-versions.md",
      "url": "https://modelcontextprotocol.io/specification/versioning",
      "note": "[36] Captured official document"
    },
    {
      "path": "research/mcp/2026-10-11-specification-2025-11-25-basic-authorization.md",
      "url": "https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization.md",
      "note": "[24] Captured earlier released authorization specification"
    }
  ],
  "confidence": "medium",
  "status": "current",
  "summary": "Released MCP 2026-07-28 architecture and authorization, historical interface debates, and current recommendations for discovery, code execution, durability and verification.",
  "relationships": [
    {
      "target": "aitw-007",
      "type": "supports",
      "evidence": "[29][30] Historical catalog and schema-selection example; support is limited to selection, not execution."
    },
    {
      "target": "aitw-023",
      "type": "supports",
      "evidence": "[31] Context overhead examples motivate measurement; no controlled universal comparison."
    },
    {
      "target": "aitw-050",
      "type": "contrasts-with",
      "evidence": "[32][24][14] Preserve the title and authorization criticism as episode arguments, contrasting them with prior and current released authorization."
    },
    {
      "target": "aitw-057",
      "type": "supports",
      "evidence": "[33] Code composition and output filtering arguments; type checking is implementation-specific."
    },
    {
      "target": "aitw-072",
      "type": "supports",
      "evidence": "[34] Scoped bindings and contract checks inform the editorial execution boundary."
    },
    {
      "target": "tool-boundaries",
      "type": "depends-on",
      "evidence": "Editorial classification. Discovery, presentation, authorization and execution remain separate boundaries; historical concept reviewed at lines 73-105."
    },
    {
      "target": "context-engineering",
      "type": "depends-on",
      "evidence": "Editorial classification based on [30][31][32]. Schema retrieval and context cost require separate evaluation."
    },
    {
      "target": "durable-agents",
      "type": "depends-on",
      "evidence": "Editorial classification. Tasks handles [35] still require application persistence and recovery policy."
    },
    {
      "target": "observability",
      "type": "depends-on",
      "evidence": "Editorial classification. Request and side-effect traceability, with released trace metadata [7]."
    },
    {
      "target": "evals",
      "type": "depends-on",
      "evidence": "Editorial classification. Compare selection recall and task completion, not anecdotal token counts [30][31]."
    }
  ]
}
---

# MCP design guide

As of 2026-10-11. The official version page identifies **`2026-07-28`** as current; the release announcement is dated **July 28, 2026**.[36][1]
Fresh checks at 2026-10-12 07:16 UTC, still October 11 in PDT, corroborate the captured release. Draft revisions are not ready for consumption, and the separate draft changelog only tracks changes since release.[36][2]
Specification facts, episode arguments, and recommendations below have different authority.

## Documented architecture and lifecycle

MCP uses JSON-RPC between a host, its clients, and servers.[6]
The host owns consent, model integration, and context aggregation.[6]
Each client communicates with one server, which exposes tools, resources, and prompts.[6]
The architecture places conversation history and cross-server isolation with the host, not arbitrary servers.[6]

The released core is stateless.[3]
Every request supplies protocol version and client capabilities in `_meta`; `initialize`, `notifications/initialized`, and protocol-level HTTP sessions are gone.[3]
Servers must implement `server/discover`, but clients may skip discovery and handle an unsupported-version error by retrying a supported version.[10]
Application state still exists through explicit handles.[3]
A conversation session is not a transport session or authorization credential.[3][15]

With stdio, the client launches a subprocess and exchanges newline-delimited messages through stdin/stdout.[9]
Only protocol messages belong on stdout; diagnostics use stderr.[9]
Streamable HTTP uses individual POSTs, returning JSON or request-scoped SSE.[8]
Change notifications use `subscriptions/listen`.[8]
HTTP requires `MCP-Protocol-Version`, `Mcp-Method`, and the applicable `Mcp-Name`; servers reject header/body disagreement.[8]
Servers validate Origin against DNS rebinding.[8]
Closing a request's SSE stream cancels that request; the released changelog removes resumable SSE delivery.[8][3]

Multi Round-Trip Requests replace independent server-initiated requests.[16]
A server returns an input-required result; the host gathers authorized input and retries the original request with the answers.[16]
Earlier releases used a handshake.[10]
Supporting both eras requires explicit compatibility behavior; legacy clients cannot automatically fall forward to modern-only servers.[10]
Roots, Sampling, and Logging remain deprecated features, not recommendations for new implementations.[3]

## Documented discovery and authorization

Registry discovery and runtime tool discovery are distinct. The official Registry is preview metadata pointing to packages or remote servers; namespace verification does not audit server code.[18]
`tools/list` supports pagination and caching.[13]
Lists may depend on request authorization, must not depend on connection history, and should have deterministic ordering.[13]
Definitions contain an input schema and optional output schema.[13]
JSON Schema 2020-12 is the default; declared output schemas constrain structured results.[7][13]
Annotations are untrusted unless the server is trusted.[13][7]

Authorization is optional overall.[14]
HTTP implementations supporting it should follow the specified flow; stdio instead obtains credentials from its environment.[14]
A protected server's 401 challenge leads the client to resource metadata and authorization-server discovery.[14]
The client obtains authorization with PKCE, validates issuer information before code exchange, and sends an audience-bound Bearer token on each request.[14][11]
Invalid or expired tokens produce 401; insufficient permission produces 403.[14]
Upstream APIs require separate tokens, never passthrough of the MCP client's token.[11]

The threat model includes confused deputies, credential theft, malicious OAuth discovery URLs, local command execution, and stolen state handles.[11][15]
Security guidance covers SSRF restrictions, explicit local-command approval, sandboxing, and binding state handles to authenticated callers.[15]
Editorial interpretation: OAuth authorizes resource access. It does not prove that tool descriptions, returned content, or downstream server actions are safe.

## Episode evidence and disagreements

[[aitw-007]] reports a catalog of 10,674 tools across 1,285 servers.[29]
Its code considers only the first 100 tools, retrieves ten by embedding similarity, and prints a proposed call rather than executing it.[30]
This supports schema shortlisting, not catalog-wide recall or production routing claims. [[aitw-023]] records 13,225 versus 18,957 cache-creation tokens in examples without and with added MCP tools.[31]
Different prompts and permission configurations make these demonstrations, not a controlled universal CLI advantage.[31]

[[aitw-050]], titled "MCP is Dead?", is an argument, not proof of protocol abandonment. Dex attributes context cost to tool design and favors MCP for user-supplied extensibility, while recommending SDKs for known application functionality.[32]
Vaibhav's blanket objection that MCP lacks authorization conflicts with authorization documented even in the earlier `2025-11-25` specification.[32][24]
His concern about chained delegation remains a security question, not evidence that OAuth makes arbitrary servers trustworthy.[32][14][11]

In [[aitw-057]], Dex describes code mode composing calls and filtering intermediate results before model exposure.[33]
Rhys says his implementation skips type-checking for latency, so code mode does not inherently imply preflight checking.[33]
In [[aitw-072]], Kyle reports tenant-scoped QuickJS bindings, while Vaibhav demonstrates pre-execution contract checks in BAML. The discussion distinguishes compile-time guarantees from sandbox limits and risks such as infinite loops or secret access.[34]
These are implementation accounts, not comparative performance benchmarks.

## Editorial recommendations and decision boundaries

Use a native API or SDK for controlled first-party functionality when you own integration, retry policy, and data contracts. Use a CLI for a coding environment with useful machine-readable output and a restricted process boundary. Use MCP for interoperable, user-configured capabilities whose discovery and authorization justify another integration layer. These are recommendations informed by the episodes, not protocol requirements.[32][33]
Compare equivalent tasks under equivalent permissions before choosing.

Treat [[tool-boundaries]] and [[context-engineering]] as separate from authority. Keep a catalog outside model context, retrieve relevant descriptions, then load complete schemas only for shortlisted calls. Measure retrieval misses, schema tokens, result volume, latency, and success rate. A small shortlist cannot recover a correct tool excluded before retrieval.[30]
Cache catalogs with authorization-aware keys and stable ordering; never share one tenant's tool visibility with another.[13]

Prefer direct tool calls for isolated actions or approval checkpoints. Consider code execution when loops, joins, or several calls would otherwise send bulky intermediates through the model.[33]
Execute generated code with bounded time/memory and tenant-scoped bindings. Recheck authorization at every binding, retain per-call evidence, and define partial-failure recovery. Type checking is not a sandbox, transaction, or permission grant.[34]

## Durable work, verification, and limits

The stable `2026-07-28` Tasks extension is separate from core; its repository distinguishes released schemas from development drafts.[3][25]
It returns a durable handle, supports polling and input updates, and requires authorization on task operations.[35]
Servers must make the task retrievable before returning its handle.[35]
Cancellation is cooperative, not a guarantee that work stopped.[35]
Editorial recommendation: use [[durable-agents]] persistence for jobs surviving disconnects, persist handles, and define idempotency, expiry, ownership, retry, and compensation explicitly. SSE progress is not durable execution.

Editorial recommendation: test both protocol eras you claim to support, absent capabilities, pagination, catalog changes, unsupported schemas, header mismatches, broken streams, OAuth issuer/audience failures, cross-tenant handles, and output-schema violations. Exercise approval denial and generated-code partial failure. Connect [[evals]] to selection recall and end-to-end task success, not token savings alone.

For [[observability]], record protocol/SDK versions, schema hashes, JSON-RPC IDs, approvals, authorization decisions, tool errors, and side-effect verification. The released base protocol reserves OpenTelemetry trace metadata; redact tokens and sensitive arguments rather than storing raw requests indiscriminately.[7]
A successful response does not establish that an external write happened.

Limits: this guide verifies documents and bounded episode excerpts, not SDK interoperability or live-server safety. Registry preview, deprecated features, optional extensions, retrieval errors, and untrusted plugins remain deployment constraints.[18][3][10]
No upcoming episode supplies evidence; the historical token examples and code-mode accounts establish neither a universal interface winner nor exactly-once execution.[31][33][34]

## Sources

[1] https://blog.modelcontextprotocol.io/posts/2026-07-28 — The 2026-07-28 Specification | Model Context Protocol Blog · `research/mcp/2026-10-11-official-initial-1.md`
[2] https://modelcontextprotocol.io/specification/draft/changelog — Changelog · `research/mcp/2026-10-12-verified-draft-changelog.md`
[3] https://modelcontextprotocol.io/specification/2026-07-28/changelog — Key Changes · `research/mcp/2026-10-12-verified-changelog.md`
[6] https://modelcontextprotocol.io/specification/2026-07-28/architecture/index.md — Architecture · `research/mcp/2026-10-11-specification-2026-07-28-architecture-index.md`
[7] https://modelcontextprotocol.io/specification/2026-07-28/basic/index.md — Overview · `research/mcp/2026-10-11-specification-2026-07-28-basic-index.md`
[8] https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http.md — Streamable HTTP · `research/mcp/2026-10-12-verified-http.md`
[9] https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio.md — stdio · `research/mcp/2026-10-12-verified-stdio.md`
[10] https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning.md — Versioning and Compatibility · `research/mcp/2026-10-11-specification-2026-07-28-basic-versioning.md`
[11] https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations.md — Authorization Security Considerations · `research/mcp/2026-10-11-specification-2026-07-28-basic-authorization-security-considerations.md`
[13] https://modelcontextprotocol.io/specification/2026-07-28/server/tools.md — Tools · `research/mcp/2026-10-11-specification-2026-07-28-server-tools.md`
[14] https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/index.md — Authorization · `research/mcp/2026-10-12-verified-authorization.md`
[15] https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices.md — Security Best Practices · `research/mcp/2026-10-12-verified-security.md`
[16] https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/mrtr.md — Multi Round-Trip Requests · `research/mcp/2026-10-11-specification-2026-07-28-basic-patterns-mrtr.md`
[18] https://modelcontextprotocol.io/registry/about.md — The MCP Registry · `research/mcp/2026-10-11-registry-about.md`
[24] https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization.md — Authorization · `research/mcp/2026-10-11-specification-2025-11-25-basic-authorization.md`
[25] https://github.com/modelcontextprotocol/ext-tasks — GitHub - modelcontextprotocol/ext-tasks: This repository provides a reference for the tasks extensions to the MCP protocol, allowing for long-running operations, such as Agent communication, in MCP. · GitHub · `research/mcp/2026-10-11-official-extra-25.md`
[29] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-27-mcp-with-10000-tools/README.md — S02E03 – 12-factor agents: selecting from thousands of MCP tools README.md · `raw/upstream/2025-05-27-mcp-with-10000-tools/README.md`
[30] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-27-mcp-with-10000-tools/tools.py — S02E03 – 12-factor agents: selecting from thousands of MCP tools tools.py · `raw/upstream/2025-05-27-mcp-with-10000-tools/tools.py`
[31] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-09-16-coding-agent-tools-bash-vs-mcp/README.md — Bash vs. MCP - token efficient coding agent tooling README.md · `raw/upstream/2025-09-16-coding-agent-tools-bash-vs-mcp/README.md`
[32] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-24-mcp-is-dead/transcript.txt — MCP is Dead? transcript.txt · `raw/upstream/2026-03-24-mcp-is-dead/transcript.txt`
[33] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-05-12-code-mode-deep-dive/transcript.txt — "Code Mode" Deep Dive transcript.txt · `raw/upstream/2026-05-12-code-mode-deep-dive/transcript.txt`
[34] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-09-01-code-mode-extensible-software/transcript.txt — Code Mode for Extensible Software transcript.txt · `raw/upstream/2026-09-01-code-mode-extensible-software/transcript.txt`
[35] https://github.com/modelcontextprotocol/ext-tasks/blob/899c1bbc869567670093face3591b39c28ce3219/specification/2026-07-28/tasks.md — Stable Tasks extension specification · `research/mcp/2026-10-11-tasks-stable-spec.md`
[36] https://modelcontextprotocol.io/specification/versioning — Versions · `research/mcp/2026-10-12-verified-versions.md`
