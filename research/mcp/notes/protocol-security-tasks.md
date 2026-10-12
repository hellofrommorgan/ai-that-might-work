# Protocol, security, tasks and verification notes

- Fresh HTTP L25-L66: per-message POST, JSON or request-scoped SSE, MRTR and subscriptions; required Origin check, local loopback binding recommended. L233-L300: disconnect cancels request, version/header metadata match, required method/name headers. L581-L640: reject header/body mismatch, required/malformed headers.
- Fresh stdio L5-L67: subprocess, newline JSON-RPC, stdout protocol-only and stderr diagnostics; input-required replies instead of independent server requests.
- Tools capture L45-L84, L280-L309, L492-L514: authorization-dependent lists, deterministic order/pagination/cache; input schema, optional output schema, untrusted annotations, validate structured results.
- Versioning capture L1-L125: per-request version, modern/legacy definitions, discover optional client/mandatory server, unsupported-version retry; extensions capability opt-in and fallback/error.
- Stable tasks capture L254-L310, L383-L411, L900-L911: durable before handle returned, persist handles across restart, poll interval, cooperative cancellation, auth each operation, task input not higher trust.
- Fresh security L416-L477, L519-L561, L609-L653: HTTPS/private address and redirect SSRF protections, handles not authentication and bind to user, local command approval/sandbox restrictions.
- Base capture L249-L296, L424-L463: default JSON Schema 2020-12, unsupported dialect error, reserved trace metadata follows W3C formats.
- scripts/verify.py L23-L73 and L90-L123 checks metadata, source resolution, citations, typed links/current designs; L136-L153 checks built atlas. No build run allowed here because it writes unowned files.
