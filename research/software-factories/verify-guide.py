#!/usr/bin/env python3
"""Read-only checks for the software-factories guide and evidence audit."""
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
GUIDE = ROOT / "wiki/designs/software-factories.md"
LEDGER = ROOT / "research/software-factories/ledger.json"
CAPTURES = ROOT / "research/software-factories/captures.json"
AUDIT = ROOT / "audit/design-software-factories.json"
REQUIRED = {
    "id", "title", "type", "created", "updated", "tags", "sources",
    "confidence", "status", "summary", "relationships",
}
TAGS = {
    "autonomous-agents", "software-factories", "mcp", "durable-agents",
    "observability", "evals", "context-engineering", "memory", "security",
    "tooling", "structured-output", "performance", "human-approval",
    "multimodal", "product-engineering",
}
RELATIONS = {
    "discusses", "supports", "challenges", "supersedes", "implements",
    "depends-on", "contrasts-with",
}
EPISODES = {
    "aitw-044", "aitw-055", "aitw-063", "aitw-065", "aitw-068",
    "aitw-070", "aitw-071", "aitw-073",
}
errors = []


def check(condition, message):
    if not condition:
        errors.append(message)


def normalize(text):
    text = re.sub(r"\[([^\]]*)\]\((?:[^()\s]|\([^()]*\))*\)", r"\1", text)
    text = re.sub(r"[*_`~]|\\(?=[^\w\s])", "", text)
    return " ".join(text.split()).casefold()


text = GUIDE.read_text()
match = re.fullmatch(r"---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)", text)
if not match:
    raise SystemExit("Invalid JSON frontmatter delimiters")
metadata = json.loads(match.group(1))
body, references = match.group(2).split("## Sources", 1)
check(REQUIRED <= metadata.keys(), "Missing metadata fields")
for key, value in {
    "id": "software-factories", "type": "design", "status": "current",
    "created": "2026-10-11", "updated": "2026-10-11",
}.items():
    check(metadata.get(key) == value, f"Invalid {key}")
check(metadata.get("confidence") in {"high", "medium", "low"}, "Invalid confidence")
check(set(metadata["tags"]) <= TAGS, "Unknown tags")
word_count = len(body.split())
with_sources_word_count = len(match.group(2).split())
check(900 <= word_count <= 1500, "Guide body outside word range")
check(900 <= with_sources_word_count <= 1500, "Guide including Sources outside word range")
check(len(re.findall(r"^# ", body, re.M)) == 1, "Expected one h1")
check("2026-10-11" in body, "Missing as-of date")
check("no manual line-by-line coding, not no accountability" in body, "Missing dark definition")
for phrase in (
    "Specification.", "Plan.", "Isolated execution.", "Independent verification.",
    "Review and merge.", "Release.", "leases", "fencing", "idempotent",
    "toolchain", "secrets", "SLSA", "Rollback", "cost per accepted change",
    "Do not build a factory", "acceptance checks", "Evidence limits",
    "editorial recommendation", "upcoming, not evidence",
):
    check(phrase in body, f"Missing required coverage: {phrase}")

ledger = json.loads(LEDGER.read_text())
by_id = {source["id"]: source for source in ledger["sources"]}
check(len(by_id) == len(ledger["sources"]), "Duplicate ledger ids")
cited = {int(n) for n in re.findall(r"(?<!\[)\[(\d+)\](?!\])", body)}
listed = {
    int(n): url for n, url in re.findall(r"^\[(\d+)\] (https?://\S+)", references, re.M)
}
check(cited == set(listed), "Citation and Sources mismatch")
check(cited <= by_id.keys(), "Unknown ledger citation")
source_map = {source["url"].rstrip("/"): source for source in metadata["sources"]}
check(len(source_map) == len(metadata["sources"]), "Duplicate metadata sources")
check(set(source_map) == {by_id[n]["url"] for n in cited}, "Metadata source URLs differ from citations")
for sid in cited:
    source = by_id[sid]
    check(listed[sid].rstrip("/") == source["url"], f"Source URL mismatch [{sid}]")
    capture = source_map[source["url"]]
    path = ROOT / capture["path"]
    check(path.is_file(), f"Missing capture [{sid}]")
    check(capture["path"].startswith(("raw/", "research/")), f"Uncaptured source [{sid}]")
    check(f"`{capture['path']}`" in references, f"Missing Sources capture path [{sid}]")
    check(bool(source.get("quotes")), f"Missing evidence quote [{sid}]")
    evidence = normalize(path.read_text())
    for quote in source.get("quotes", []):
        check(normalize(quote["text"]) in evidence, f"Non-verbatim evidence [{sid}]")

capture_records = json.loads(CAPTURES.read_text())
checked_captures = 0
for record in capture_records:
    if "citation_id" not in record:
        continue
    blob = (ROOT / record["path"]).read_bytes()
    check(hashlib.sha256(blob).hexdigest() == record["sha256"], f"Capture hash mismatch {record['path']}")
    check(len(blob) == record["bytes"], f"Capture byte count mismatch {record['path']}")
    checked_captures += 1

pages = {}
for path in (ROOT / "wiki").rglob("*.md"):
    page_match = re.match(r"^---\s*\n([\s\S]*?)\n---", path.read_text())
    if page_match:
        try:
            page_meta = json.loads(page_match.group(1))
        except json.JSONDecodeError:
            continue
        pages[page_meta["id"]] = page_meta
for target in re.findall(r"\[\[([^\]|]+)(?:\|[^\]]+)?\]\]", body):
    check(target in pages, f"Broken wikilink {target}")
relationship_targets = {rel["target"] for rel in metadata["relationships"]}
check(EPISODES <= relationship_targets, "Missing episode relationships")
check({"verification-gates", "workflow-state", "evals", "durable-agents", "observability"} <= relationship_targets,
      "Missing concept or design relationships")
for rel in metadata["relationships"]:
    check(set(rel) == {"target", "type", "evidence"}, "Malformed relationship fields")
    check(rel["target"] in pages, f"Missing relationship target {rel['target']}")
    check(rel["type"] in RELATIONS and bool(rel["evidence"]), "Invalid relationship type or evidence")
    check(pages.get(rel["target"], {}).get("status") != "upcoming", "Upcoming relationship used as evidence")

manifest = json.loads((ROOT / "data/manifest.json").read_text())
raw_hashes = {
    source["path"]: source["sha256"]
    for entry in manifest["entries"] for source in entry["source_files"]
}
for capture in metadata["sources"]:
    if capture["path"].startswith("raw/"):
        check(capture["path"] in raw_hashes, "Transcript absent from pinned manifest")
        check(hashlib.sha256((ROOT / capture["path"]).read_bytes()).hexdigest() == raw_hashes.get(capture["path"]),
              f"Pinned raw hash mismatch {capture['path']}")

audit = json.loads(AUDIT.read_text())
check(audit.get("status") == "completed", "Audit incomplete")
for path in audit["read_files"]:
    check((ROOT / path).is_file(), f"Audit read path missing {path}")
reviews = audit["transcript_review"]
check({row["id"] for row in reviews} == EPISODES, "Audit transcript coverage mismatch")
for row in reviews:
    count = len((ROOT / row["path"]).read_text().splitlines())
    covered_lines = [line for start, end in row["chunks"] for line in range(start, end + 1)]
    check(covered_lines == list(range(1, count + 1)), f"Incomplete bounded transcript read {row['id']}")
check(len(audit["captured_sources"]) == checked_captures, "Audit capture count mismatch")
check(audit.get("claims_checked") and audit.get("limits"), "Missing audit claims or limits")
report = {
    "result": "FAIL" if errors else "PASS",
    "body_words": word_count,
    "body_and_sources_words": with_sources_word_count,
    "cited_sources": len(cited),
    "verified_research_captures": checked_captures,
    "full_transcripts": len(reviews),
    "relationships": len(metadata["relationships"]),
    "errors": errors,
}
print(json.dumps(report, indent=2))
raise SystemExit(1 if errors else 0)
