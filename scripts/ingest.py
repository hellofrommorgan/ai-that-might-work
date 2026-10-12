import argparse
import hashlib
import json
import pathlib
import re
import subprocess
from datetime import datetime, timezone

parser = argparse.ArgumentParser()
parser.add_argument('source', type=pathlib.Path)
parser.add_argument('--root', type=pathlib.Path, default=pathlib.Path(__file__).resolve().parents[1])
args = parser.parse_args()
root, source = args.root, args.source
commit = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=source, text=True).strip()
now = datetime.now(timezone.utc).isoformat()
catalog = json.loads((source / 'data.json').read_text())['episodes']
known = {x['folder'] for x in catalog}
for folder in sorted(source.iterdir()):
    if folder.is_dir() and re.match(r'^\d{4}-\d{2}-\d{2}-', folder.name) and folder.name not in known:
        catalog.append({'guid': 'extra-' + folder.name, 'folder': folder.name, 'title': folder.name[11:].replace('-', ' ').title(), 'eventDate': folder.name[:10], 'event_type': 'supplement', 'isPast': folder.name[:10] <= now[:10], 'links': {}})
records = []
allowed = {'.md', '.txt', '.py', '.ts', '.tsx', '.js', '.baml', '.toml', '.yaml', '.yml', '.go', '.sh', '.sql'}
excluded = {'node_modules', '.git', 'baml_client', 'uv.lock', 'bun.lock', 'pnpm-lock.yaml', 'package-lock.json'}
for item in sorted(catalog, key=lambda x: (x['eventDate'], x['guid'])):
    folder = source / item['folder']
    files = []
    for path in sorted(folder.rglob('*')):
        if not path.is_file() or path.suffix not in allowed or any(part in excluded for part in path.parts) or path.name.startswith('.env'):
            continue
        relative = path.relative_to(source).as_posix()
        data = path.read_bytes()
        try:
            text = data.decode('utf-8')
        except UnicodeDecodeError:
            continue
        dest = root / 'raw' / 'upstream' / relative
        dest.parent.mkdir(parents=True, exist_ok=True)
        if dest.exists() and dest.read_bytes() != data:
            raise RuntimeError(f'Immutable source changed: {relative}')
        dest.write_bytes(data)
        files.append({'path': dest.relative_to(root).as_posix(), 'url': f'https://github.com/ai-that-works/ai-that-works/blob/{commit}/{relative}', 'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data)})
    transcripts = [x for x in files if pathlib.Path(x['path']).name in ('transcript.txt', 'transcript.md')]
    readmes = [x for x in files if pathlib.Path(x['path']).name == 'README.md']
    past = item['eventDate'][:10] <= now[:10] and item.get('isPast', False)
    record = {'id': item['guid'], 'slug': item['folder'], 'title': item['title'], 'date': item['eventDate'][:10], 'kind': item['event_type'], 'number': item.get('episode'), 'status': 'published' if past else 'upcoming', 'evidence_level': 'transcript' if transcripts else ('notes-and-code' if readmes else 'metadata-only'), 'description': item.get('description', '').split('Meet the Speakers')[0].strip(), 'video_url': item.get('links', {}).get('youtube'), 'source_url': f'https://github.com/ai-that-works/ai-that-works/tree/{commit}/{item["folder"]}', 'source_files': files, 'transcripts': [x['path'] for x in transcripts], 'page': f'wiki/episodes/{item["folder"]}.md', 'review_status': 'pending', 'transcript_recovery': 'not-needed' if transcripts else 'pending'}
    records.append(record)
for directory in ('data', 'wiki/episodes', 'wiki/concepts', 'wiki/designs', 'wiki/entities', 'research', 'audit', 'site', 'tests'):
    (root / directory).mkdir(parents=True, exist_ok=True)
(root / 'data/manifest.json').write_text(json.dumps({'upstream': 'https://github.com/ai-that-works/ai-that-works', 'commit': commit, 'retrieved_at': now, 'entries': records}, indent=2) + '\n')
(root / 'raw/catalog.json').write_bytes((source / 'data.json').read_bytes())
(root / 'data/source-index.json').write_text(json.dumps([f for r in records for f in r['source_files']], indent=2) + '\n')
for batch in range(12):
    entries = records[batch::12]
    (root / f'data/batch-{batch:02d}.json').write_text(json.dumps(entries, indent=2) + '\n')
print(json.dumps({'entries': len(records), 'kinds': {kind: sum(r['kind'] == kind for r in records) for kind in ('episode', 'workshop', 'supplement')}, 'transcripts': sum(bool(r['transcripts']) for r in records), 'upcoming': sum(r['status'] == 'upcoming' for r in records), 'files': sum(len(r['source_files']) for r in records), 'commit': commit}))
