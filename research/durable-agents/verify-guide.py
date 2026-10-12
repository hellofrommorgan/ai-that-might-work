#!/usr/bin/env python3
"""Read-only provenance and structure checks for the durable agent guide."""

import hashlib
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
GUIDE = ROOT / "wiki/designs/durable-agents.md"
CAPTURES = ROOT / "research/durable-agents/source-captures.json"
LEDGER = ROOT / "research/durable-agents/ledger.json"
AUDIT = ROOT / "audit/design-durable-agents.json"
REQUIRED = {
    "id", "title", "type", "created", "updated", "tags", "sources",
    "confidence", "status", "summary", "relationships",
}
RELATION_TYPES = {
    "discusses", "supports", "challenges", "supersedes", "implements",
    "depends-on", "contrasts-with",
}
TAGS = {
    "autonomous-agents", "software-factories", "mcp", "durable-agents",
    "observability", "evals", "context-engineering", "memory", "security",
    "tooling", "structured-output", "performance", "human-approval",
    "multimodal", "product-engineering",
}


def parse_page(path):
    match = re.match(r"^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$", path.read_text())
    if match is None:
        raise ValueError(f"Invalid frontmatter: {path}")
    return json.loads(match.group(1)), match.group(2)


def main():
    errors = []
    meta, body = parse_page(GUIDE)
    captures = json.loads(CAPTURES.read_text())["sources"]
    ledger = json.loads(LEDGER.read_text())["sources"]
    audit = json.loads(AUDIT.read_text())
    indexed = json.loads((ROOT / "data/entry-index.json").read_text())
    pages = {}
    for path in (ROOT / "wiki").rglob("*.md"):
        page_meta, _ = parse_page(path)
        pages[page_meta["id"]] = page_meta

    def check(condition, message):
        if not condition:
            errors.append(message)

    check(REQUIRED <= meta.keys(), "Required SCHEMA fields missing.")
    for field, expected in {
        "id": "durable-agents", "type": "design", "status": "current",
        "created": "2026-10-11", "updated": "2026-10-12",
    }.items():
        check(meta.get(field) == expected, f"Unexpected {field}.")
    check(meta.get("confidence") in {"high", "medium", "low"}, "Invalid confidence.")
    check(set(meta["tags"]) <= TAGS, "Unknown tags.")
    prose, sources = body.split("## Sources", 1)
    words = len(re.findall(r"\w+", prose))
    check(900 <= words <= 1500, f"Guide prose has {words} words, outside 900-1500.")
    check("As of 2026-10-11" in prose, "As-of date missing.")
    check("incomplete" not in prose and "pending capture" not in prose, "Draft marker remains.")
    used = {int(n) for n in re.findall(r"(?<!\[)\[(\d+)\](?!\])", prose)}
    source_lines = {}
    for line in sources.splitlines():
        match = re.match(r"^\[(\d+)\]\s+(https?://\S+)\s+\|\s+`([^`]+)`$", line)
        if match:
            source_lines[int(match.group(1))] = (match.group(2), match.group(3))
    by_id = {s["id"]: s for s in ledger}
    by_url = {s["url"]: s for s in captures}
    check(len(captures) == len(ledger) == 17, "Capture/ledger count differs from 17.")
    check(used == set(source_lines) == set(by_id), "Inline/list/ledger citation IDs differ.")
    check({(s["path"], s["url"]) for s in meta["sources"]} ==
          {(s["path"], s["url"]) for s in captures}, "Frontmatter source mapping differs.")
    verified_hashes = 0
    checked_quotes = 0
    for source in captures:
        raw = (ROOT / source["path"]).read_bytes()
        valid = hashlib.sha256(raw).hexdigest() == source["sha256"]
        check(valid, f"SHA256 mismatch: {source['path']}")
        check(len(raw) == source["bytes"], f"Byte length mismatch: {source['path']}")
        verified_hashes += valid
    for sid in sorted(used):
        entry = by_id[sid]
        captured = by_url[entry["url"]]
        check(source_lines[sid] == (entry["url"], captured["path"]), f"Bad source [{sid}].")
        lines = (ROOT / captured["path"]).read_text().splitlines()
        check(bool(entry.get("quotes")), f"No evidence for [{sid}].")
        for quote in entry.get("quotes", []):
            line = quote["line"]
            valid = quote["path"] == captured["path"] and 1 <= line <= len(lines)
            check(valid, f"Invalid evidence location for [{sid}].")
            if valid:
                check(quote["text"] == lines[line - 1].strip(), f"Non-verbatim quote for [{sid}].")
            checked_quotes += 1
    for target in re.findall(r"\[\[([^\]|]+)(?:\|[^\]]+)?\]\]", body):
        check(target in pages, f"Broken wikilink: {target}")
    for relation in meta["relationships"]:
        target = relation.get("target")
        check(target in pages, f"Dangling relationship: {target}")
        check(relation.get("type") in RELATION_TYPES, f"Bad relation type: {target}")
        evidence = relation.get("evidence", "")
        check(bool(evidence), f"Missing relationship evidence: {target}")
        ids = {int(n) for n in re.findall(r"\[(\d+)\]", evidence)}
        check(ids <= used, f"Unknown relationship evidence: {target}")
        check(bool(ids) or "Editorial classification" in evidence, f"Unclassified relation: {target}")
        if target in pages:
            check(pages[target]["status"] != "upcoming", f"Upcoming relationship: {target}")
    episode_ids = {"aitw-008", "aitw-014", "aitw-019", "aitw-030", "aitw-040", "aitw-041", "aitw-044"}
    coverage = audit["episode_coverage"]
    check({e["id"] for e in coverage} == episode_ids, "Requested episode coverage differs.")
    complete = [e for e in coverage if e["indexed_transcripts"]]
    check(len(complete) == 3, "Expected three available indexed transcripts.")
    for entry in indexed:
        if entry["id"] in episode_ids:
            check(entry["status"] == "published", f"Unpublished evidence: {entry['id']}")
    audit_sources = {s["path"]: s for s in audit["captured_sources"]}
    check(set(audit_sources) == {s["path"] for s in captures}, "Audit capture mapping differs.")
    for source in captures:
        recorded = audit_sources.get(source["path"], {})
        check(recorded.get("sha256") == source["sha256"], "Audit hash mismatch.")
        check(recorded.get("sha256_verified") is True, "Audit hash verification absent.")
    for field in ("read_files", "captured_sources", "claims_checked", "limits"):
        check(bool(audit.get(field)), f"Audit lacks {field}.")
    for quote, sid in (
        ("observed as completed exactly once", 15),
        ("ensuring it runs exactly once regardless of failures.", 13),
    ):
        check(bool(re.search(r'"' + re.escape(quote) + r'"[^\n]*?\[' + str(sid) + r'\]', prose)),
              f"Scoped vendor quote missing or unattributed: {quote}")
        check(quote in (ROOT / by_url[by_id[sid]["url"]]["path"]).read_text(), "Vendor quote not verbatim.")
    check("not a guarantee of exactly-once external side effects" in prose, "Effect guarantee limit missing.")
    for term in (
        "goal_id", "run_id", "step_id", "operation_id", "outbox", "reconcile",
        "lease", "heartbeat", "at-least-once", "idempotency", "suspend", "resume",
        "cancel", "privacy", "version", "checkpoint", "replay", "job queue", "simple loop",
    ):
        check(term.lower() in prose.lower(), f"Required topic absent: {term}")
    integration_errors = [error for error in errors if error.startswith(("Broken wikilink:", "Dangling relationship:"))]
    content_errors = [error for error in errors if error not in integration_errors]
    report = {
        "result": "FAIL" if errors else "PASS",
        "content_and_provenance_result": "FAIL" if content_errors else "PASS",
        "wiki_integration_result": "BLOCKED" if integration_errors else "PASS",
        "guide": str(GUIDE.relative_to(ROOT)),
        "word_count_excluding_frontmatter_and_sources": words,
        "capture_hashes_verified": verified_hashes,
        "sources": len(used),
        "verbatim_evidence_quotes_checked": checked_quotes,
        "relationships": len(meta["relationships"]),
        "requested_episodes_accounted_for": len(coverage),
        "available_transcripts_read_completely": len(complete),
        "errors": errors,
        "content_errors": content_errors,
        "integration_errors": integration_errors,
        "limits": ["Structural and provenance validation, not workflow-runtime fault injection."],
    }
    print(json.dumps(report, indent=2))
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
