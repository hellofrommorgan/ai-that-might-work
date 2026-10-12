# September code-mode episode notes

- transcript.txt L260-L324: Kyle describes untrusted cloud code, QuickJS bindings; user/session-restricted calls at L281-L285; many procedure calls without inference round trips at L311-L312.
- L475-L549: code is assembled and type-checked before execution; clear agent errors and preflight contract checks reduce risk of partial side effects, not transactional proof.
- L696-L735: speakers distinguish compile-time guarantees from sandbox security, mention infinite loops, API key leakage, memory limits, I/O restrictions, side effects. Some defaults explicitly uncertain.
