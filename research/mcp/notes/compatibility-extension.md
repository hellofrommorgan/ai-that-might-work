# Compatibility and extension follow-up notes

- Extension overview L9-L13, L47-L80: optional identified additions, official Tasks, experimental repositories distinct. Task repository capture L35-L60: 2026-07-28 schema Stable, draft Development, immutable releases.
- Versioning L126-L185: dual-era compatibility required for old clients, recognized modern errors trigger version retry not legacy fallback; legacy clients cannot fall forward.
- Authorization L118-L160 and L262-L325: 401 metadata discovery, minimum scopes, Bearer every request, no URI tokens, audience validation, refresh confidentiality; 401 invalid/expired token, 403 permissions.
- MRTR capture L5-L54: input required then retry original request with gathered information and new request ID.
