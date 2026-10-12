import hashlib
import json
from pathlib import Path
import re
import subprocess

base = Path(__file__).resolve().parent
root = base.parents[2]
cid = base.name
page = root / 'wiki' / 'concepts' / f'{cid}.md'
manifest = json.loads((root / 'data' / 'manifest.json').read_text())
schema = (root / 'SCHEMA.md').read_text()
source_map = {f['path']: (e, f) for e in manifest['entries'] for f in e['source_files']}
design_match = re.search(r'Canonical design ids: ([^.]+)\.', schema)
tags_match = re.search(r'Tags: ([^.]+)\.', schema)
assert design_match and tags_match, 'schema taxonomy missing'
known = {e['id'] for e in manifest['entries']} | set(design_match[1].split(', ')) | set('context-engineering memory-systems tool-boundaries verification-gates human-approval structured-output agent-security model-selection workflow-state multimodal-systems'.split())
tags = set(tags_match[1].split(', '))
text = page.read_text()
match = re.fullmatch(r'---\n(.*?)\n---\n\n(.*)', text, re.S)
assert match, 'invalid JSON frontmatter delimiter'
meta = json.loads(match[1])
required = set('id title type created updated tags sources confidence status summary relationships'.split())
assert required <= meta.keys(), 'missing metadata fields'
assert meta['id'] == cid and meta['type'] == 'concept'
assert meta['created'] == meta['updated'] == '2026-10-11'
assert meta['confidence'] == 'medium' and meta['status'] == 'historical'
assert set(meta['tags']) <= tags and meta['tags']
assert isinstance(meta['summary'], str) and meta['summary']
body, sources = match[2].split('\n## Sources\n', 1)
counts = {'whitespace': len(body.split()), 'regex': len(re.findall(r'\b\w+\b', body))}
assert all(300 <= n <= 600 for n in counts.values()), counts
links = sorted(set(re.findall(r'\[\[([^\]]+)\]\]', body)))
assert len(links) >= 2 and set(links) <= known, links
assert '## Editorial synthesis' in body and 'editorial inference' in body
assert '## Evidence limits' in body and '## Tensions and decision boundary' in body
allowed_relations = set('discusses supports challenges supersedes implements depends-on contrasts-with'.split())
for rel in meta['relationships']:
    assert rel['target'] in known and rel['type'] in allowed_relations and rel['evidence']
for source in meta['sources']:
    entry, captured = source_map[source['path']]
    assert source['url'] == captured['url'] and manifest['commit'] in source['url']
    assert entry['status'] == 'published' and entry['evidence_level'] != 'metadata-only'
    assert hashlib.sha256((root / source['path']).read_bytes()).hexdigest() == captured['sha256']
ledger = json.loads((base / 'ledger.json').read_text())
assert {s['url'] for s in ledger['sources']} == {s['url'] for s in meta['sources']}
for registered in ledger['sources']:
    source = next(s for s in meta['sources'] if s['url'] == registered['url'])
    evidence = (root / source['path']).read_text()
    assert registered.get('quotes'), registered['id']
    for quote in registered['quotes']:
        assert re.sub(r'\s+', ' ', quote['text']).strip() in re.sub(r'\s+', ' ', evidence), registered['id']
claims = [line.strip() for line in body.splitlines() if line.strip() and not line.startswith('#')]
for claim in claims:
    refs = re.findall(r'\[(\d+)\]', claim)
    assert 1 <= len(refs) <= 3, claim
    assert set(map(int, refs)) <= {s['id'] for s in ledger['sources']}, claim
for date, eid in re.findall(r'(\d{4}-\d{2}-\d{2}), \[\[(aitw-\d+)\]\]', body):
    assert date == next(e['date'] for e in manifest['entries'] if e['id'] == eid)
script = Path('/Users/morgan/.hermes/skills/research/grounded-citations/scripts/sources.py')
command = ['python3', str(script), '--ledger', str(base / 'ledger.json'), 'verify', str(page), '--strict', '--evidence', '--min-coverage', '0.9']
verified = subprocess.run(command, capture_output=True, text=True)
assert verified.returncode == 0, verified.stdout + verified.stderr
rendered = subprocess.run(['python3', str(script), '--ledger', str(base / 'ledger.json'), 'render', '--cited-in', str(page)], capture_output=True, text=True, check=True)
assert ('## Sources\n' + sources).strip() == rendered.stdout.strip(), 'rendered Sources mismatch'
audit = json.loads((base / 'audit.json').read_text())
assert audit['id'] == cid and audit['page_sha256'] == hashlib.sha256(page.read_bytes()).hexdigest()
assert audit['ledger_sha256'] == hashlib.sha256((base / 'ledger.json').read_bytes()).hexdigest()
assert [item['claim'] for item in audit['claim_checks']] == claims
assert len({source_map[f][0]['id'] for f in audit['read_files']}) >= 2
assert all(f.startswith('raw/upstream/') and (root / f).is_file() for f in audit['read_files'])
assert all(source['path'] in audit['read_files'] for source in meta['sources'])
assert all(item['hash_verified'] and item['read_complete'] for item in audit['read_details'])
assert all(value['passed'] for value in audit['checks'].values())
print(json.dumps({'id': cid, 'passed': True, 'body_word_counts': counts, 'source_count': len(meta['sources']), 'published_episodes': sorted({source_map[s['path']][0]['id'] for s in meta['sources']}), 'claim_checks': len(claims), 'wikilinks': links, 'citations': verified.stdout.strip()}, indent=2))
