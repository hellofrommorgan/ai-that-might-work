# Official architecture and registry notes

- Architecture capture L9-L15, L52-L84: stateless JSON-RPC, host manages clients/security/context; client per server; servers expose resources/tools/prompts and can return input-required results. L103-L109: full conversation stays with host, isolation enforced there.
- Registry capture L7-L25, L35-L47, L65-L84: preview metadata catalog, package registries host code, hosts use downstream registries, namespace authentication is not code security scanning.
- Release post capture L14-L18, L38-L50, L56-L89: exact version 2026-07-28, publication July 28, 2026. Removes initialize/session headers, MRTR, cacheable lists and authorization hardening.
