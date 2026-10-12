import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

here = Path(__file__).resolve().parent
root = here.parents[2]
page_id = here.name
page = root / "wiki" / "concepts" / f"{page_id}.md"
manifest = json.loads((root / "data/manifest.json").read_text())
entries = {entry["id"]: entry for entry in manifest["entries"]}
source_index = {
    source["path"]: (entry, source)
    for entry in entries.values()
    for source in entry["source_files"]
}
text = page.read_text()
match = re.fullmatch(r"---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)", text)
assert match, "Missing JSON frontmatter"
metadata = json.loads(match.group(1))
required = {"id", "title", "type", "created", "updated", "tags", "sources", "confidence", "status", "summary", "relationships"}
assert required <= metadata.keys(), "Missing frontmatter field"
assert metadata["id"] == page_id
assert metadata["type"] == "concept"
assert metadata["created"] == metadata["updated"] == "2026-10-11"
assert metadata["confidence"] == "medium"
assert metadata["status"] == "historical"
schema = (root / "SCHEMA.md").read_text()
tag_match = re.search(r"Tags: ([^\n]+)", schema)
assert tag_match, "Schema has no tag taxonomy"
tags = set(tag_match.group(1).rstrip(".").split(", "))
assert set(metadata["tags"]) <= tags, "Tag outside taxonomy"
concept_ids = {"context-engineering", "memory-systems", "tool-boundaries", "verification-gates", "human-approval", "structured-output", "agent-security", "model-selection", "workflow-state", "multimodal-systems"}
design_ids = {"autonomous-agents", "software-factories", "mcp", "durable-agents", "observability", "evals"}
known_ids = set(entries) | concept_ids | design_ids
relation_types = {"discusses", "supports", "challenges", "supersedes", "implements", "depends-on", "contrasts-with"}
for relation in metadata["relationships"]:
    assert relation["target"] in known_ids
    assert relation["type"] in relation_types
    assert relation["evidence"]
assert "\n## Sources\n" in match.group(2)
body, sources_block = match.group(2).split("\n## Sources\n", 1)
words = re.findall(r"\b\w+(?:[-']\w+)*\b", re.sub(r"\[\d+\]", "", body))
assert 300 <= len(words) <= 600, "Body word count outside limits"
links = set(re.findall(r"\[\[([^\]|]+)", body))
assert len(links) >= 2 and links <= known_ids
assert "## Editorial synthesis" in body
assert "inference" in body.lower()
assert "—" not in body and "–" not in body
body_lines = [line for line in body.splitlines() if line.strip() and not line.startswith("#")]
for line in body_lines:
    assert re.search(r"\[\d+\]\s*$", line), "Uncited body sentence"
    assert len(re.findall(r"\[\d+\]", line)) <= 3, "More than three citations on sentence line"
ledger = json.loads((here / "ledger.json").read_text())
ledger_by_url = {source["url"]: source for source in ledger["sources"]}
source_pairs = {(source["path"], source["url"]) for source in metadata["sources"]}
assert len(source_pairs) == len(metadata["sources"])
episodes = set()
for source in metadata["sources"]:
    entry, raw_source = source_index[source["path"]]
    assert source["url"] == raw_source["url"], "Source URL differs from manifest"
    assert f"/blob/{manifest['commit']}/" in source["url"], "Source URL is not commit pinned"
    assert entry["status"] == "published" and entry["kind"] == "episode"
    assert entry["evidence_level"] != "metadata-only"
    assert Path(source["path"]).name not in {"meta.md", "email.md"}
    captured = root / source["path"]
    assert hashlib.sha256(captured.read_bytes()).hexdigest() == raw_source["sha256"]
    registered = ledger_by_url[source["url"]]
    assert registered.get("quotes"), "Source has no evidence quote"
    raw_text = captured.read_text()
    for quote in registered["quotes"]:
        assert " ".join(quote["text"].split()) in " ".join(raw_text.split()), "Evidence quote does not match raw file"
    episodes.add(entry["id"])
    assert entry["date"] in body, "Episode progression missing manifest date"
assert len(episodes) >= 2, "Fewer than two published primary episodes"
assert set(ledger_by_url) == {url for _, url in source_pairs}
listed_urls = set(re.findall(r"^\[\d+\] (https?://\S+)", sources_block, re.M))
assert listed_urls == set(ledger_by_url), "Rendered Sources differ from frontmatter"
audit = json.loads((here / "audit.json").read_text())
assert audit["id"] == page_id
assert set(audit["read_files"]) == {path for path, _ in source_pairs}
assert audit["claim_checks"] and audit["limits"] and audit["checks"]
script = Path("/Users/morgan/.hermes/skills/research/grounded-citations/scripts/sources.py")
command = [sys.executable, str(script), "--ledger", str(here / "ledger.json"), "verify", str(page), "--strict", "--evidence", "--min-coverage", "0.9"]
checked = subprocess.run(command, text=True, capture_output=True)
assert checked.returncode == 0, checked.stdout + checked.stderr
print(json.dumps({"id": page_id, "page": str(page), "body_words": len(words), "published_episode_ids": sorted(episodes), "source_count": len(source_pairs), "read_file_count": len(audit["read_files"]), "wikilinks": sorted(links), "claim_check_count": len(audit["claim_checks"]), "citation_verification": {"exit_code": checked.returncode, "stdout": checked.stdout.strip()}, "artifact_sha256": hashlib.sha256(page.read_bytes()).hexdigest(), "checks_passed": True}, indent=2))
