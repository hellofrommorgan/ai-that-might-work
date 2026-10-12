import concurrent.futures
import hashlib
import json
import pathlib
import re
from datetime import datetime, timezone
from urllib.parse import parse_qs, urlparse

import requests
from youtube_transcript_api import YouTubeTranscriptApi

root = pathlib.Path(__file__).resolve().parents[1]
manifest = json.loads((root / 'data/manifest.json').read_text())
ledger_path = root / 'data/transcript-recovery.json'
ledger = json.loads(ledger_path.read_text()) if ledger_path.exists() else []
prior = {row['id']: row for row in ledger}

class TimedSession(requests.Session):
    def request(self, *args, **kwargs):
        kwargs.setdefault('timeout', 30)
        return super().request(*args, **kwargs)

def recover(entry):
    row = {'id': entry['id'], 'checked_at': datetime.now(timezone.utc).isoformat(), 'url': entry.get('video_url'), 'result': None}
    if entry['status'] == 'upcoming':
        return {**row, 'result': 'not-eligible', 'reason': 'Upcoming entries are not completed evidence.'}
    if entry['transcripts']:
        return {**row, 'result': 'committed-transcript', 'paths': entry['transcripts']}
    url = entry.get('video_url')
    if not url:
        candidates = []
        for source in entry['source_files']:
            if pathlib.Path(source['path']).name in ('README.md', 'meta.md'):
                text = (root / source['path']).read_text()
                candidates.extend(re.findall(r'https?://(?:www\.)?(?:youtube\.com/watch\?v=[A-Za-z0-9_-]+|youtu\.be/[A-Za-z0-9_-]+)', text))
        candidates = list(dict.fromkeys(candidates))
        if len(candidates) == 1:
            url = candidates[0]
            row['url'] = url
        elif candidates:
            return {**row, 'result': 'ambiguous-recording', 'reason': 'Notes contain multiple recording links, no episode recording selected.', 'candidates': candidates}
        else:
            return {**row, 'result': 'no-recording', 'reason': 'No individual recording URL in the catalog or episode notes.'}
    parsed = urlparse(url)
    video_id = parsed.path.strip('/') if parsed.hostname in ('youtu.be', 'www.youtu.be') else parse_qs(parsed.query).get('v', [''])[0]
    if not re.fullmatch(r'[A-Za-z0-9_-]{11}', video_id):
        return {**row, 'result': 'invalid-recording-id', 'reason': 'Recording identifier is not exactly 11 valid characters. Source value was preserved.'}
    try:
        api = YouTubeTranscriptApi(http_client=TimedSession())
        try:
            result = api.fetch(video_id, languages=['en'])
        except Exception as initial:
            if initial.__class__.__name__ != 'NoTranscriptFound':
                raise
            result = next(iter(api.list(video_id))).fetch()
        language = result.language_code
        segments = len(result)
        body = '\n'.join(f'{int(s.start)//3600:02d}:{int(s.start)%3600//60:02d}:{int(s.start)%60:02d} {s.text}' for s in result) + '\n'
        if segments == 0 or len(body.strip()) < 100:
            raise ValueError('Transcript is empty or implausibly short.')
        path = root / 'raw/captions' / f'{entry["slug"]}.txt'
        path.parent.mkdir(parents=True, exist_ok=True)
        if path.exists() and path.read_text() != body:
            return {**row, 'result': 'source-drift', 'reason': 'Existing immutable caption capture differs from newly fetched transcript.'}
        path.write_text(body)
        return {**row, 'result': 'recovered', 'path': path.relative_to(root).as_posix(), 'sha256': hashlib.sha256(body.encode()).hexdigest(), 'bytes': len(body.encode()), 'segments': segments, 'language': language, 'video_id': video_id}
    except Exception as error:
        return {**row, 'result': 'unavailable', 'reason': f'{error.__class__.__name__}: {str(error)[:600]}'}

pending = [entry for entry in manifest['entries'] if entry['id'] not in prior]
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
    for row in pool.map(recover, pending):
        prior[row['id']] = row
        temporary = ledger_path.with_suffix('.pending')
        temporary.write_text(json.dumps(sorted(prior.values(), key=lambda x: x['id']), indent=2) + '\n')
        temporary.replace(ledger_path)
        print(json.dumps({'id': row['id'], 'result': row['result'], 'segments': row.get('segments'), 'reason': row.get('reason')}), flush=True)
counts = {status: sum(r['result'] == status for r in prior.values()) for status in sorted({r['result'] for r in prior.values()})}
print(json.dumps({'checked': len(prior), 'results': counts}, indent=2))
