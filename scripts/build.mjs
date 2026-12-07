import { readFile, readdir, mkdir, writeFile, cp } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(await readFile(path.join(root, 'data/manifest.json'), 'utf8'));
const recovery = new Map(JSON.parse(await readFile(path.join(root, 'data/transcript-recovery.json'), 'utf8')).map(row => [row.id, row]));
for (const entry of manifest.entries) {
  const recovered = recovery.get(entry.id);
  if (recovered?.result === 'recovered') { entry.transcripts = [...entry.transcripts, recovered.path]; entry.evidence_level = 'transcript'; }
}
const entries = new Map(manifest.entries.map(entry => [entry.id, entry]));
const required = ['id', 'title', 'type', 'created', 'updated', 'tags', 'sources', 'confidence', 'status', 'summary', 'relationships'];
const designIds = ['autonomous-agents', 'software-factories', 'mcp', 'durable-agents', 'observability', 'evals'];
const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const pages = [];
for (const folder of ['episodes', 'concepts', 'designs', 'entities', 'comparisons']) {
  const directory = path.join(root, 'wiki', folder);
  const names = await readdir(directory).catch(error => error.code === 'ENOENT' ? [] : Promise.reject(error));
  for (const name of names.filter(name => name.endsWith('.md')).sort()) {
    const relative = `wiki/${folder}/${name}`;
    const text = await readFile(path.join(root, relative), 'utf8');
    const match = text.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
    if (!match) throw new Error(`${relative}: missing frontmatter`);
    let metadata;
    try { metadata = JSON.parse(match[1]); } catch (error) { throw new Error(`${relative}: frontmatter must be JSON. ${error.message}`); }
    for (const field of required) if (!(field in metadata)) throw new Error(`${relative}: missing ${field}`);
    if (!Array.isArray(metadata.sources) || !Array.isArray(metadata.relationships)) throw new Error(`${relative}: malformed source or relationship array`);
    pages.push({ ...metadata, path: relative, markdown: match[2], ...(entries.has(metadata.id) ? { date: entries.get(metadata.id).date, number: entries.get(metadata.id).number, evidence_level: entries.get(metadata.id).evidence_level, kind: entries.get(metadata.id).kind } : {}) });
  }
}
const byId = new Map();
for (const page of pages) {
  if (byId.has(page.id)) throw new Error(`Duplicate page id ${page.id}`);
  byId.set(page.id, page);
}
for (const entry of manifest.entries) if (!byId.has(entry.id)) throw new Error(`Missing episode ${entry.id}`);
for (const id of designIds) if (!byId.has(id) || byId.get(id).type !== 'design') throw new Error(`Missing canonical design ${id}`);
const edges = [];
const edgeKeys = new Set();
for (const page of pages) {
  page.backlinks = [];
  for (const relation of page.relationships) {
    if (!byId.has(relation.target)) throw new Error(`${page.id}: dangling relation ${relation.target}`);
    if (!relation.type || !relation.evidence) throw new Error(`${page.id}: relationship lacks type or evidence`);
    const key = `${page.id}\t${relation.target}\t${relation.type}`;
    if (!edgeKeys.has(key)) { edges.push({ source: page.id, ...relation }); edgeKeys.add(key); }
  }
  for (const match of page.markdown.matchAll(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g)) {
    if (!byId.has(match[1])) throw new Error(`${page.id}: broken wikilink ${match[1]}`);
  }
  for (const source of page.sources) {
    if (!source.path || !source.url) throw new Error(`${page.id}: source needs path and URL`);
    const sourcePath = path.resolve(root, source.path);
    if (!sourcePath.startsWith(root + path.sep)) throw new Error(`${page.id}: source path escapes project`);
    await readFile(sourcePath);
  }
}
for (const edge of edges) {
  const page = byId.get(edge.source);
  byId.get(edge.target).backlinks.push({ id: page.id, title: page.title, type: edge.type });
}
marked.use({ async: false, gfm: true, walkTokens(token) { if (token.type === 'html') { token.type = 'text'; token.text = token.raw; token.escaped = false; } }, renderer: { link({ href, title, tokens }) {
  if (!href || !/^(https?:\/\/|#|\.\/)/i.test(href)) return this.parser.parseInline(tokens);
  return `<a href="${escape(href)}"${title ? ` title="${escape(title)}"` : ''}${/^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${this.parser.parseInline(tokens)}</a>`;
}, image({ text, href }) { return `<span class="image-reference">${escape(text || 'Image reference')} ${/^https?:\/\//.test(href || '') ? `<a href="${escape(href)}" target="_blank" rel="noopener noreferrer">Open image</a>` : ''}</span>`; } } });
for (const page of pages) {
  const linked = page.markdown.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, id, label) => `[${(label || byId.get(id).title).replaceAll('[', '').replaceAll(']', '')}](#/page/${encodeURIComponent(id)})`);
  page.html = marked.parse(linked);
  const entry = entries.get(page.id);
  page.url = entry ? (entry.video_url || entry.source_url) : null;
  page.searchText = page.markdown.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, id, label) => label || byId.get(id).title).replace(/[#*_`>\[\]]/g, ' ').replace(/\s+/g, ' ').trim();
}
const audits = new Map();
for (const filename of (await readdir(path.join(root, 'audit'))).filter(name => /^batch-\d+\.json$/.test(name)).sort()) {
  const data = JSON.parse(await readFile(path.join(root, 'audit', filename), 'utf8'));
  const rows = Array.isArray(data) ? data : (data.entries || data.reviews || []);
  for (const row of rows) {
    if (audits.has(row.id)) throw new Error(`Duplicate batch review ${row.id}`);
    audits.set(row.id, row);
  }
}
for (const filename of (await readdir(path.join(root, 'audit/entries'))).filter(name => name.endsWith('.json')).sort()) {
  const row = JSON.parse(await readFile(path.join(root, 'audit/entries', filename), 'utf8'));
  if (filename !== `${row.id}.json`) throw new Error(`Audit filename differs from id ${filename}`);
  audits.set(row.id, row);
}
const reviewedIds = new Set([...audits.values()].filter(row => row.review_status === 'reviewed').map(row => row.id));
const coverage = { total: manifest.entries.length, episodes: manifest.entries.filter(e => e.kind === 'episode').length, workshops: manifest.entries.filter(e => e.kind === 'workshop').length, supplements: manifest.entries.filter(e => e.kind === 'supplement').length, transcripts: manifest.entries.filter(e => e.transcripts.length).length, upcoming: manifest.entries.filter(e => e.status === 'upcoming').length, reviewed: manifest.entries.filter(e => reviewedIds.has(e.id)).length, gaps: manifest.entries.filter(e => e.status !== 'upcoming' && recovery.get(e.id)?.result === 'no-recording' && !e.transcripts.length).map(e => e.id) };
const atlas = { meta: { as_of: '2026-10-11', upstream_commit: manifest.commit, retrieved_at: manifest.retrieved_at, coverage }, pages, edges };
await mkdir(path.join(root, 'dist'), { recursive: true });
for (const file of ['index.html', 'style.css', 'app.js', 'visualizations.js', 'favicon.svg']) await cp(path.join(root, 'site', file), path.join(root, 'dist', file));
await cp(path.join(root, 'site/fonts'), path.join(root, 'dist/fonts'), { recursive: true });
await writeFile(path.join(root, 'dist/atlas.json'), JSON.stringify(atlas));
await writeFile(path.join(root, 'data/graph.json'), JSON.stringify({ nodes: pages.map(({ markdown, html, ...page }) => page), edges }, null, 2) + '\n');
await writeFile(path.join(root, 'data/coverage.json'), JSON.stringify(coverage, null, 2) + '\n');
await mkdir(path.join(root, 'dist/source'), { recursive: true });
for (const directory of ['raw', 'research', 'wiki']) await cp(path.join(root, directory), path.join(root, 'dist/source', directory), { recursive: true });
const groups = new Map();
for (const page of pages) {
  if (!groups.has(page.type)) groups.set(page.type, []);
  groups.get(page.type).push(page);
}
let index = `# Wiki index\n\nAs of 2026-10-11. ${pages.length} pages. ${coverage.reviewed}/${coverage.total} corpus entries reviewed. ${coverage.transcripts} entries have captured transcripts. ${coverage.upcoming} upcoming entries are not evidence.\n\n`;
for (const [type, group] of [...groups].sort()) {
  index += `## ${type}\n\n`;
  for (const page of group.sort((a, b) => a.title.localeCompare(b.title))) index += `- [[${page.id}]] ${page.summary.replaceAll('\n', ' ')}\n`;
  index += '\n';
}
await writeFile(path.join(root, 'index.md'), index);
console.log(JSON.stringify({ pages: pages.length, edges: edges.length, coverage, output: path.join(root, 'dist') }, null, 2));
