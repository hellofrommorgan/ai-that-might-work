import json
import pathlib

folder = pathlib.Path('/Users/morgan/.hermes/cache/delegation/live/deleg_68b65ecb')
rows = []
for path in sorted(folder.glob('task-*.log'), key=lambda p: int(p.stem.split('-')[1])):
    text = path.read_text()
    terminal = [line for line in text.splitlines() if 'final    |' in line]
    rows.append({'task': path.stem, 'terminal': terminal[-1] if terminal else None, 'tool_calls': text.count(' tool     |'), 'parse_error': 'failed to parse request' in text})
print(json.dumps({'original_workers': len(rows), 'parse_failures': sum(r['parse_error'] for r in rows), 'workers': rows}, indent=2))
