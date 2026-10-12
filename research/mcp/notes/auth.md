# Authorization notes

- Fresh authorization capture L9-L83: optional overall; HTTP should conform, stdio uses environment credentials; protected resource/server metadata discovers authorization server; CIMD recommended and DCR deprecated.
- L192-L221: record validated issuer; validate authorization response before token exchange, compare present issuer exactly; issuer inclusion currently SHOULD, not future MUST. Resource indicators required.
- Security considerations capture L15-L35, L46-L62, L108-L132: audience binding, secure token storage, PKCE S256/support verification, exact redirects, consent for proxy clients, no token passthrough to upstream.
