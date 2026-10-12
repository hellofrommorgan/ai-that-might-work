"""Read-only checks for the observability guide and its captured evidence."""
import hashlib
import json
import pathlib
import re
import sqlite3

ROOT = pathlib.Path(__file__).resolve().parents[2]
GUIDE = ROOT / "wiki/designs/observability.md"
text = GUIDE.read_text()
match = re.fullmatch(r"---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)", text)
assert match, "Missing JSON frontmatter"
metadata = json.loads(match[1])
body = match[2]
prose, references = body.split("## Sources", 1)
required = {
    "id", "title", "type", "created", "updated", "tags", "sources",
    "confidence", "status", "summary", "relationships",
}
assert required <= metadata.keys(), "Missing required metadata"
assert metadata["id"] == "observability"
assert metadata["type"] == "design"
assert metadata["status"] == "current"
assert metadata["created"] == metadata["updated"] == "2026-10-11"
assert metadata["confidence"] in {"high", "medium", "low"}
allowed_tags = {
    "autonomous-agents", "software-factories", "mcp", "durable-agents",
    "observability", "evals", "context-engineering", "memory", "security",
    "tooling", "structured-output", "performance", "human-approval",
    "multimodal", "product-engineering",
}
assert set(metadata["tags"]) <= allowed_tags
word_count = len(prose.split())
assert 900 <= word_count <= 1500, word_count
assert len(body.split()) <= 1500
assert "As of 2026-10-11" in prose
assert "`**Status**: [Development][DocumentStatus]`" in prose
assert "experimental" in prose
assert "—" not in prose

ledger = json.loads((ROOT / "research/observability/ledger.json").read_text())
sources = ledger["sources"]
assert len({source["id"] for source in sources}) == len(sources)
assert len({source["url"] for source in sources}) == len(sources)
used = {int(value) for value in re.findall(r"(?<!\[)\[(\d+)\](?!\])", prose)}
listed = {
    int(number): (url, path)
    for number, url, path in re.findall(r"^\[(\d+)\] (\S+) \| (\S+)$", references, re.M)
}
assert used == set(listed) == {source["id"] for source in sources}
assert len(metadata["sources"]) == len(sources)
for source, frontmatter in zip(sources, metadata["sources"]):
    path = ROOT / source["path"]
    assert path.is_file() and path.resolve().is_relative_to(ROOT)
    assert hashlib.sha256(path.read_bytes()).hexdigest() == source["sha256"]
    original_url = source.get("original_url", source["url"])
    assert listed[source["id"]] == (original_url, source["path"])
    assert frontmatter["path"] == source["path"]
    assert frontmatter["url"] == original_url
    assert source.get("quotes"), source["id"]
    captured = " ".join(path.read_text().split())
    for quote in source["quotes"]:
        assert " ".join(quote["text"].split()) in captured, source["id"]

for source in json.loads((ROOT / "research/observability/captures.json").read_text()):
    assert hashlib.sha256((ROOT / source["path"]).read_bytes()).hexdigest() == source["sha256"]
assert "**Status**: [Development][DocumentStatus]" in (ROOT / sources[0]["path"]).read_text()

entries = json.loads((ROOT / "data/entry-index.json").read_text())
entry_ids = {entry["id"]: entry for entry in entries}
expected_episodes = {"aitw-064", "aitw-047", "aitw-065", "aitw-070", "aitw-074", "aitw-044"}
assert {source.get("episode_id") for source in sources if source.get("episode_id")} == expected_episodes
for source in sources:
    if source.get("episode_id"):
        assert entry_ids[source["episode_id"]]["status"] == "published"
        assert source["path"] in entry_ids[source["episode_id"]]["transcripts"]

pages = {}
for path in (ROOT / "wiki").rglob("*.md"):
    try:
        page = json.loads(path.read_text().split("---", 2)[1])
        pages[page["id"]] = path.relative_to(ROOT).as_posix()
    except (ValueError, IndexError):
        continue
known_ids = set(entry_ids) | set(pages)
allowed_relationships = {
    "discusses", "supports", "challenges", "supersedes", "implements",
    "depends-on", "contrasts-with",
}
links = set(re.findall(r"\[\[([^\]|]+)", prose))
assert links <= known_ids
for relationship in metadata["relationships"]:
    assert set(relationship) == {"target", "type", "evidence"}
    assert relationship["target"] in known_ids
    assert relationship["type"] in allowed_relationships
    assert relationship["evidence"]
    if relationship["target"] in entry_ids:
        assert entry_ids[relationship["target"]]["status"] == "published"
assert expected_episodes <= {relationship["target"] for relationship in metadata["relationships"]}

connection = sqlite3.connect(":memory:")
connection.execute(
    "CREATE TABLE run_summary(run_id TEXT, workflow_version TEXT, outcome TEXT, "
    "retry_cost_usd REAL, total_cost_usd REAL)"
)
sql_match = re.search(r"```sql\n(.*?)\n```", body, re.S)
assert sql_match, "Missing practical SQL queries"
queries = [query.strip() for query in sql_match[1].split(";") if query.strip()]
for query in queries:
    connection.execute("EXPLAIN " + query).fetchall()
connection.close()
report = {
    "result": "PASS",
    "body_words": word_count,
    "words_including_sources": len(body.split()),
    "ledger_sources": len(sources),
    "salvaged_capture_hashes_verified": 5,
    "published_episode_transcripts": len(expected_episodes),
    "relationships": len(metadata["relationships"]),
    "sql_queries_syntax_checked": len(queries),
    "sql_scope": "EXPLAIN against an empty in-memory proposed schema, not production results",
    "missing_compiled_targets": sorted(links - set(pages)),
    "runtime_acceptance_checks_executed": False,
}
print(json.dumps(report, indent=2))
