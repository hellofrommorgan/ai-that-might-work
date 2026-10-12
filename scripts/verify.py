import argparse
import hashlib
import json
import pathlib
import re
import sys
from collections import Counter

parser = argparse.ArgumentParser()
parser.add_argument('--root', type=pathlib.Path, default=pathlib.Path(__file__).resolve().parents[1])
args = parser.parse_args()
root = args.root.resolve()
manifest = json.loads((root / 'data/manifest.json').read_text())
errors = []
entries = manifest['entries']
ids = [entry['id'] for entry in entries]
if len(ids) != len(set(ids)):
    errors.append('Duplicate manifest ids.')
catalog = json.loads((root / 'raw/catalog.json').read_text())['episodes']
catalog_ids = {entry['guid'] for entry in catalog}
if catalog_ids != {entry['id'] for entry in entries if entry['kind'] != 'supplement'}:
    errors.append('Manifest identity differs from the preserved upstream catalog.')
required = {'id', 'title', 'type', 'created', 'updated', 'tags', 'sources', 'confidence', 'status', 'summary', 'relationships'}
tags = {'autonomous-agents', 'software-factories', 'mcp', 'durable-agents', 'observability', 'evals', 'context-engineering', 'memory', 'security', 'tooling', 'structured-output', 'performance', 'human-approval', 'multimodal', 'product-engineering'}
relation_types = {'discusses', 'supports', 'challenges', 'supersedes', 'implements', 'depends-on', 'contrasts-with'}
pages = {}
for path in sorted((root / 'wiki').rglob('*.md')):
    text = path.read_text()
    match = re.match(r'^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$', text)
    if not match:
        errors.append(f'{path.relative_to(root)} lacks JSON frontmatter.')
        continue
    try:
        metadata = json.loads(match.group(1))
    except json.JSONDecodeError as error:
        errors.append(f'{path.relative_to(root)} has invalid JSON frontmatter: {error}')
        continue
    page_id = metadata.get('id')
    if not page_id or required - metadata.keys():
        errors.append(f'{path.relative_to(root)} lacks required metadata.')
        continue
    if page_id in pages:
        errors.append(f'Duplicate page id {page_id}.')
    body = match.group(2)
    pages[page_id] = {'metadata': metadata, 'body': body, 'path': path.relative_to(root).as_posix()}
    if metadata['status'] not in {'historical', 'current', 'upcoming', 'evidence-gap'}:
        errors.append(f'{page_id} has invalid status.')
    if metadata['confidence'] not in {'high', 'medium', 'low'}:
        errors.append(f'{page_id} has invalid confidence.')
    if set(metadata['tags']) - tags:
        errors.append(f'{page_id} uses unknown tags {sorted(set(metadata["tags"])-tags)}.')
    for source in metadata['sources']:
        if not isinstance(source, dict) or not source.get('path') or not source.get('url'):
            errors.append(f'{page_id} has a malformed source.')
            continue
        resolved = (root / source['path']).resolve()
        if not resolved.is_relative_to(root) or not resolved.is_file():
            errors.append(f'{page_id} source path is missing or escapes the project: {source["path"]}')
        if not re.match(r'^https?://', source['url']):
            errors.append(f'{page_id} source lacks an original HTTP URL.')
    source_heading = re.search(r'^#{1,3}\s+(?:Sources|References)\b.*$', body, re.M | re.I)
    if not source_heading:
        errors.append(f'{page_id} lacks a Sources or References section.')
    else:
        prose, references = body[:source_heading.start()], body[source_heading.end():]
        used = set(re.findall(r'(?<!\[)\[(\d+)\](?!\])', prose))
        defined = set(re.findall(r'\[(\d+)\]', references))
        if not used and metadata['status'] != 'upcoming':
            errors.append(f'{page_id} has no numbered evidence citations.')
        if used - defined:
            errors.append(f'{page_id} has undefined numbered citations {sorted(used-defined)}.')
    if len(re.findall(r'\w+', body)) < 150:
        errors.append(f'{page_id} has fewer than 150 words.')
for entry in entries:
    for source in entry['source_files']:
        path = root / source['path']
        if not path.exists() or hashlib.sha256(path.read_bytes()).hexdigest() != source['sha256']:
            errors.append(f'Raw source hash mismatch: {source["path"]}')
    page = pages.get(entry['id'])
    if not page:
        errors.append(f'Missing corpus page {entry["id"]}.')
        continue
    if page['path'] != entry['page']:
        errors.append(f'Corpus page path differs from manifest: {entry["id"]}')
    metadata = page['metadata']
    if entry['status'] == 'upcoming' and metadata['status'] != 'upcoming':
        errors.append(f'Upcoming status lost: {entry["id"]}')
    if entry['evidence_level'] == 'metadata-only' and entry['status'] != 'upcoming' and metadata['status'] != 'evidence-gap':
        errors.append(f'Evidence gap hidden: {entry["id"]}')
for page_id, page in pages.items():
    for link in re.findall(r'\[\[([^\]|]+)(?:\|[^\]]+)?\]\]', page['body']):
        if link not in pages:
            errors.append(f'{page_id} has a broken wikilink: {link}')
    for relation in page['metadata']['relationships']:
        if not isinstance(relation, dict) or relation.get('target') not in pages or relation.get('type') not in relation_types or not relation.get('evidence'):
            errors.append(f'{page_id} has a malformed, unsupported, or dangling relationship: {relation}')
        elif page['metadata']['type'] == 'design' and pages[relation['target']]['metadata']['status'] == 'upcoming':
            if relation['type'] in {'supports', 'implements', 'depends-on'}:
                errors.append(f'{page_id} uses upcoming content as supporting evidence.')
reviews = {}
for path in sorted((root / 'audit').glob('batch-*.json')):
    data = json.loads(path.read_text())
    rows = data if isinstance(data, list) else data.get('entries', data.get('reviews', []))
    for row in rows:
        if row['id'] in reviews:
            errors.append(f'Duplicate batch review for {row["id"]}.')
        reviews[row['id']] = row
for path in sorted((root / 'audit/entries').glob('*.json')):
    row = json.loads(path.read_text())
    if path.stem != row.get('id'):
        errors.append(f'Entry audit filename differs from its id: {path.name}')
    reviews[row['id']] = row
review_counts = Counter()
for page_id, row in reviews.items():
    if row.get('review_status') != 'reviewed':
        continue
    review_counts[page_id] = 1
    if not row.get('read_files') or not row.get('claims_checked'):
        errors.append(f'{page_id} review lacks read-file or claim evidence.')
    for source in row.get('read_files', []):
        source_path = source.get('path') if isinstance(source, dict) else source
        resolved = (root / source_path).resolve() if source_path else None
        if not resolved or not resolved.is_relative_to(root) or not resolved.is_file():
            errors.append(f'{page_id} audit read-file path does not resolve: {source_path}')
if set(review_counts) != set(ids):
    errors.append(f'Audit coverage mismatch, missing {sorted(set(ids)-set(review_counts))}, extra {sorted(set(review_counts)-set(ids))}.')
for design in ('autonomous-agents', 'software-factories', 'mcp', 'durable-agents', 'observability', 'evals'):
    page = pages.get(design)
    if not page or page['metadata']['type'] != 'design' or page['metadata']['status'] != 'current':
        errors.append(f'Missing current design {design}.')
    elif len(re.findall(r'\w+', page['body'])) < 700:
        errors.append(f'Design {design} has fewer than 700 words.')
    audit_path = root / f'audit/design-{design}.json'
    if not audit_path.is_file():
        errors.append(f'Missing design audit {design}.')
        continue
    audit = json.loads(audit_path.read_text())
    completed = audit.get('review_status') == 'reviewed' or audit.get('status') in {'completed', 'complete-verified'}
    if not completed or not audit.get('read_files') or not audit.get('claims_checked') or not (audit.get('limits') or audit.get('limitations')):
        errors.append(f'Design audit {design} lacks completed source review or limitations.')
    if audit.get('guide_sha256') and page:
        digest = hashlib.sha256((root / page['path']).read_bytes()).hexdigest()
        if digest != audit['guide_sha256']:
            errors.append(f'Design audit is stale: {design}')
concept_path = root / 'audit/concepts.json'
concept_ids = {page_id for page_id, page in pages.items() if page['metadata']['type'] == 'concept'}
if not concept_path.is_file():
    errors.append('Concept review audit is absent.')
else:
    concept_rows = json.loads(concept_path.read_text())['entries']
    if len(concept_rows) != len(concept_ids) or {row['id'] for row in concept_rows} != concept_ids:
        errors.append('Concept audit identity differs from compiled concepts.')
    for row in concept_rows:
        if row.get('review_status') != 'reviewed' or not row.get('read_files') or not row.get('claims_checked'):
            errors.append(f'Concept {row["id"]} has incomplete review.')
        for source in row.get('read_files', []):
            source_path = source.get('path') if isinstance(source, dict) else source
            if not source_path or not (root / source_path).is_file():
                errors.append(f'Concept {row["id"]} has a missing audited source: {source_path}')
recovery_path = root / 'data/transcript-recovery.json'
recovery = []
if recovery_path.exists():
    recovery = json.loads(recovery_path.read_text())
    if {row['id'] for row in recovery} != set(ids):
        errors.append('Transcript recovery ledger does not account for every entry.')
    for row in recovery:
        if row['result'] == 'recovered':
            path = root / row['path']
            if not path.exists() or hashlib.sha256(path.read_bytes()).hexdigest() != row['sha256']:
                errors.append(f'Recovered transcript hash mismatch: {row["id"]}')
else:
    errors.append('Transcript recovery ledger is absent.')
recovered_by_id = {row['id']: row for row in recovery} if recovery_path.exists() else {}
for entry in entries:
    transcripts = list(entry['transcripts'])
    recovered = recovered_by_id.get(entry['id'])
    if recovered and recovered['result'] == 'recovered':
        transcripts.append(recovered['path'])
    review = reviews.get(entry['id'], {})
    read_paths = {
        source.get('path') if isinstance(source, dict) else source
        for source in review.get('read_files', [])
    }
    if transcripts and review.get('review_status') == 'reviewed' and not set(transcripts).intersection(read_paths):
        errors.append(f'{entry["id"]} reviewed audit omits its available transcript.')
    page = pages.get(entry['id'])
    if transcripts and page and not set(transcripts).intersection(source['path'] for source in page['metadata']['sources']):
        errors.append(f'{entry["id"]} page omits its available transcript source.')
atlas_path = root / 'dist/atlas.json'
if atlas_path.exists():
    atlas = json.loads(atlas_path.read_text())
    atlas_ids = {page['id'] for page in atlas['pages']}
    if atlas_ids != set(pages):
        errors.append('Built atlas identity differs from compiled wiki.')
    for edge in atlas['edges']:
        if edge['source'] not in atlas_ids or edge['target'] not in atlas_ids:
            errors.append(f'Dangling atlas edge: {edge}')
    for key, expected in {'total': len(entries), 'reviewed': len(review_counts), 'upcoming': sum(e['status'] == 'upcoming' for e in entries)}.items():
        if atlas['meta']['coverage'][key] != expected:
            errors.append(f'Computed atlas coverage disagrees for {key}.')
    for page in atlas['pages']:
        for source in page['sources']:
            if not (root / 'dist/source' / source['path']).is_file():
                errors.append(f'Built source link does not resolve: {source["path"]}')
else:
    errors.append('Built atlas is absent.')
report = {'entries': len(entries), 'pages': len(pages), 'reviewed': len(review_counts), 'errors': errors, 'result': 'FAIL' if errors else 'PASS'}
print(json.dumps(report, indent=2))
sys.exit(1 if errors else 0)
