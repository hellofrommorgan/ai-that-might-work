'use strict';

(() => {
  const routes = [
    { id: 'autonomous-agents', label: 'Autonomous agents', code: 'A', color: '#006a83' },
    { id: 'software-factories', label: 'Software factories', code: 'F', color: '#96502b' },
    { id: 'mcp', label: 'MCP', code: 'M', color: '#6c50a0' },
    { id: 'durable-agents', label: 'Durable agents', code: 'D', color: '#296e50' },
    { id: 'observability', label: 'Observability', code: 'O', color: '#9a3f61' },
    { id: 'evals', label: 'Evals', code: 'E', color: '#48638e' }
  ];
  const relationTypes = ['discusses', 'supports', 'challenges', 'supersedes', 'implements', 'depends-on', 'contrasts-with'];
  const main = document.getElementById('main-content');
  const inspector = document.getElementById('inspector');
  const searchInput = document.getElementById('search');
  const announcer = document.getElementById('announcer');
  let atlas = null;
  let pageById = new Map();
  let textById = new Map();
  let graphViewBox = null;
  let searchTimer;
  let renderedView = '';
  let renderedId = '';

  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const titleCase = value => String(value ?? '').replaceAll('-', ' ').replace(/^./, c => c.toUpperCase());
  const formatDate = value => {
    if (!value) return 'Undated';
    const date = new Date(String(value).slice(0, 10) + 'T12:00:00Z');
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
  };
  const shortDate = value => {
    if (!value) return 'Undated';
    const date = new Date(String(value).slice(0, 10) + 'T12:00:00Z');
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
  };
  const clip = (value, length = 160) => String(value ?? '').length > length ? String(value).slice(0, length - 1).trimEnd() + '…' : String(value ?? '');
  const originalUrl = value => {
    try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.href : null; } catch { return null; }
  };
  const capturedUrl = path => {
    const segments = String(path ?? '').split('/').filter(Boolean);
    if (!segments.length || segments.some(segment => segment === '..' || segment === '.')) return null;
    return './source/' + segments.map(encodeURIComponent).join('/');
  };
  const routeFor = page => routes.find(route => route.id === page?.id) || routes.find(route => page?.tags?.includes(route.id));
  const pageColor = page => routeFor(page)?.color || '#4d6376';
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';

  function href(view, id = '', params = {}) {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== '' && value !== null && value !== undefined && value !== 'all') query.set(key, String(value));
    });
    return '#/' + view + (id ? '/' + encodeURIComponent(id) : '') + (query.size ? '?' + query.toString() : '');
  }

  function readLocation() {
    const raw = location.hash.replace(/^#\/?/, '');
    const [path, query = ''] = raw.split('?');
    const [view, encodedId] = path.split('/');
    let id = '';
    try { id = decodeURIComponent(encodedId || ''); } catch { id = encodedId || ''; }
    const params = Object.fromEntries(new URLSearchParams(query));
    if (!['map', 'archive', 'page'].includes(view)) {
      return { view: 'map', id: pageById.has(path) ? path : routes.find(route => pageById.has(route.id))?.id || atlas?.pages[0]?.id || '', params };
    }
    return { view, id: id || (view === 'map' ? routes.find(route => pageById.has(route.id))?.id || atlas?.pages[0]?.id || '' : ''), params };
  }

  function navigate(view, id, params = {}, replace = false) {
    const next = href(view, id, params);
    if (replace) { history.replaceState(null, '', next); render(); }
    else if (location.hash === next) render();
    else location.hash = next;
  }

  function announce(message) { announcer.textContent = message; }

  function evidenceLabel(page) {
    const evidence = page.evidence_level || '';
    if (page.status === 'upcoming') return 'Upcoming';
    if (page.status === 'evidence-gap') return 'Evidence gap';
    if (evidence.includes('transcript')) return 'Transcript';
    if (evidence === 'notes-and-code') return 'Notes + code';
    if (evidence.includes('notes')) return 'Notes';
    if (evidence === 'metadata-only') return 'Metadata only';
    if (evidence) return titleCase(evidence);
    return page.type === 'design' ? 'Design guide' : page.type === 'episode' ? 'Source notes' : 'Research';
  }

  function badges(page) {
    return '<div class="badges"><span class="badge ' + (page.status === 'evidence-gap' ? 'badge-gap' : page.status === 'upcoming' ? 'badge-upcoming' : '') + '">' + escape(titleCase(page.status || 'Unclassified')) + '</span><span class="badge">' + escape(titleCase(page.confidence || 'Unrated')) + ' confidence</span>' + (page.evidence_level ? '<span class="badge">' + escape(evidenceLabel(page)) + '</span>' : '') + '</div>';
  }

  function sourceEntry(source) {
    const captured = capturedUrl(source.path);
    const original = originalUrl(source.url);
    const name = source.path?.split('/').slice(-2).join('/') || (original ? new URL(original).hostname : 'Source');
    return '<li><div class="source-name">' + escape(name) + '</div>' + (source.note ? '<p class="source-note">' + escape(source.note) + '</p>' : '') + '<div class="source-links">' + (captured ? '<a href="' + escape(captured) + '" target="_blank" rel="noopener">Captured file</a>' : '') + (original ? '<a href="' + escape(original) + '" target="_blank" rel="noopener noreferrer">Original source</a>' : '') + '</div></li>';
  }

  function sourceList(page, compact = true) {
    const sources = page.sources || [];
    if (!sources.length) return '<p>No captured source is attached. Treat this page as an evidence gap.</p>';
    const first = compact ? sources.slice(0, 3) : sources;
    return '<ul class="source-list">' + first.map(sourceEntry).join('') + '</ul>' + (compact && sources.length > 3 ? '<details class="source-details"><summary>Show ' + (sources.length - 3) + ' more sources</summary><ul class="source-list">' + sources.slice(3).map(sourceEntry).join('') + '</ul></details>' : '');
  }

  function connectedEdges(id) {
    return atlas.edges.filter(edge => edge.source === id || edge.target === id);
  }

  function renderInspector(id, params = {}) {
    const page = pageById.get(id);
    if (!page) {
      inspector.innerHTML = '<div class="inspector-placeholder"><h2>Follow the evidence</h2><p>Select a station to inspect its sources and relationships. The archive retains every source record.</p></div>';
      return;
    }
    const edges = connectedEdges(id);
    const selectedEdge = Number.isInteger(Number(params.edge)) && params.edge !== undefined ? atlas.edges[Number(params.edge)] : null;
    const actualEdge = selectedEdge && (selectedEdge.source === id || selectedEdge.target === id) ? selectedEdge : null;
    const selectedTarget = actualEdge ? pageById.get(actualEdge.source === id ? actualEdge.target : actualEdge.source) : null;
    const edgeDetail = actualEdge ? '<section class="edge-evidence" aria-label="Relationship evidence"><h3>' + escape(titleCase(actualEdge.type)) + '</h3><p><strong>' + escape(pageById.get(actualEdge.source)?.title || actualEdge.source) + '</strong> ' + escape(actualEdge.type.replaceAll('-', ' ')) + ' <strong>' + escape(pageById.get(actualEdge.target)?.title || actualEdge.target) + '</strong>.</p><p class="source-note">' + escape(actualEdge.evidence || 'No edge evidence was recorded.') + '</p>' + (selectedTarget ? '<a href="' + href('page', selectedTarget.id) + '">Read ' + escape(selectedTarget.title) + '</a>' : '') + '</section>' : '';
    const relationships = edges.length ? '<ul class="relationship-list">' + edges.map(edge => {
      const index = atlas.edges.indexOf(edge);
      const incoming = edge.target === id;
      const other = pageById.get(incoming ? edge.source : edge.target);
      return '<li><button class="relationship-button" data-edge="' + index + '" data-page="' + escape(id) + '" aria-expanded="' + (actualEdge === edge) + '"><span class="relationship-type">' + (incoming ? 'Incoming · ' : 'Outgoing · ') + escape(edge.type) + '</span><span class="relationship-title">' + escape(other?.title || (incoming ? edge.source : edge.target)) + '</span></button></li>';
    }).join('') + '</ul>' : '<p>No semantic relationships have been recorded.</p>';
    const backlinks = (page.backlinks || []).filter(backlink => pageById.has(backlink.id));
    const url = originalUrl(page.url);
    inspector.innerHTML = '<div class="inspector-heading"><span><span class="route-dot" style="--route-color:' + pageColor(page) + '"></span>' + escape(titleCase(page.type)) + ' station</span><a href="' + href('map', id) + '" class="subtle-link">On map</a></div><h2>' + escape(page.title) + '</h2><p class="inspector-summary">' + escape(page.summary || 'No summary has been recorded.') + '</p>' + badges(page) + '<a class="primary-button" href="' + href('page', id) + '">Read this page' + arrow + '</a>' + (url ? '<div class="source-links"><a href="' + escape(url) + '" target="_blank" rel="noopener noreferrer">Original episode or resource</a></div>' : '') + edgeDetail + '<section class="inspector-section"><h3>Source provenance<span>' + (page.sources || []).length + '</span></h3>' + sourceList(page) + '</section><section class="inspector-section"><h3>Relationships<span>' + edges.length + '</span></h3>' + relationships + '</section><section class="inspector-section"><h3>Backlinks<span>' + backlinks.length + '</span></h3>' + (backlinks.length ? '<ul class="backlink-list">' + backlinks.map(backlink => '<li><a href="' + href('page', backlink.id) + '">' + escape(backlink.title || pageById.get(backlink.id).title) + '</a></li>').join('') + '</ul>' : '<p>No pages link back to this station.</p>') + '</section><section class="inspector-section"><h3>Record details</h3><dl class="page-meta">' + (page.date ? '<div><dt>Episode date</dt><dd>' + escape(formatDate(page.date)) + '</dd></div>' : '') + '<div><dt>Updated</dt><dd>' + escape(formatDate(page.updated)) + '</dd></div>' + (page.number ? '<div><dt>Episode</dt><dd>' + escape(page.number) + '</dd></div>' : '') + '</dl></section>';
    inspector.scrollTop = 0;
  }

  function graphSelection(id, relation = 'all') {
    const designIds = routes.filter(route => pageById.has(route.id)).map(route => route.id);
    const filteredEdges = atlas.edges.filter(edge => relation === 'all' || edge.type === relation);
    const adjacent = new Set([id]);
    filteredEdges.forEach(edge => { if (edge.source === id) adjacent.add(edge.target); if (edge.target === id) adjacent.add(edge.source); });
    const degree = new Map();
    filteredEdges.forEach(edge => { degree.set(edge.source, (degree.get(edge.source) || 0) + 1); degree.set(edge.target, (degree.get(edge.target) || 0) + 1); });
    const rank = (a, b) => Number(adjacent.has(b.id)) - Number(adjacent.has(a.id)) || (degree.get(b.id) || 0) - (degree.get(a.id) || 0) || a.title.localeCompare(b.title);
    const linkedToDesign = new Set();
    filteredEdges.forEach(edge => { if (designIds.includes(edge.source)) linkedToDesign.add(edge.target); if (designIds.includes(edge.target)) linkedToDesign.add(edge.source); });
    const available = atlas.pages.filter(page => adjacent.has(page.id) || linkedToDesign.has(page.id));
    const concepts = available.filter(page => !designIds.includes(page.id) && page.type !== 'episode').sort(rank).slice(0, 9);
    const episodes = available.filter(page => page.type === 'episode').sort(rank).slice(0, 11);
    const selected = pageById.get(id);
    if (selected && !designIds.includes(id) && !concepts.some(page => page.id === id) && !episodes.some(page => page.id === id)) {
      (selected.type === 'episode' ? episodes : concepts).unshift(selected);
    }
    const ids = new Set([...designIds, ...concepts.map(page => page.id), ...episodes.map(page => page.id)]);
    const edges = filteredEdges.filter(edge => ids.has(edge.source) && ids.has(edge.target));
    return { designIds, concepts, episodes, edges, ids, filteredEdges };
  }

  function graphSvg(selection, selectedId, selectedEdge) {
    const positions = new Map();
    const rows = (pages, x) => pages.forEach((page, index) => positions.set(page.id, { x, y: pages.length === 1 ? 300 : 68 + index * (496 / Math.max(pages.length - 1, 1)), page }));
    rows(selection.designIds.map(id => pageById.get(id)), 48);
    rows(selection.concepts, 304);
    rows(selection.episodes, 560);
    const paths = selection.edges.map(edge => {
      const start = positions.get(edge.source);
      const end = positions.get(edge.target);
      const index = atlas.edges.indexOf(edge);
      const color = pageColor(start.page);
      let d;
      if (start.x === end.x) {
        const offset = 28 + (index % 4) * 9;
        d = 'M' + start.x + ',' + start.y + ' C' + (start.x - offset) + ',' + start.y + ' ' + (end.x - offset) + ',' + end.y + ' ' + end.x + ',' + end.y;
      } else {
        const bend = (start.x + end.x) / 2;
        d = 'M' + start.x + ',' + start.y + ' C' + bend + ',' + start.y + ' ' + bend + ',' + end.y + ' ' + end.x + ',' + end.y;
      }
      const dash = ['challenges', 'contrasts-with'].includes(edge.type) ? ' stroke-dasharray="5 4"' : edge.type === 'supersedes' ? ' stroke-dasharray="2 5"' : '';
      const selected = Number(selectedEdge) === index && selectedEdge !== undefined;
      const focused = edge.source === selectedId || edge.target === selectedId;
      return '<g><path class="graph-edge' + (selected ? ' selected' : '') + (focused ? ' route-focus' : ' route-muted') + '" d="' + d + '" stroke="' + color + '"' + dash + '/><path class="edge-hit" d="' + d + '" data-graph-edge="' + index + '" aria-hidden="true"><title>' + escape(start.page.title + ' ' + edge.type + ' ' + end.page.title) + '</title></path></g>';
    }).join('');
    const stations = [...positions].map(([id, { x, y, page }]) => {
      const route = routes.find(item => item.id === id);
      const label = route?.label || page.title.replace(/^S\d+E\d+\s*[–—-]\s*/i, '');
      const color = pageColor(page);
      const kind = page.type === 'episode' ? page.number ? 'EPISODE ' + page.number : titleCase(page.evidence_level || 'Archive') : route ? 'DESIGN ' + route.code : titleCase(page.type);
      const current = id === selectedId;
      const shape = page.type === 'episode' ? '<rect class="station-ring' + (page.status === 'upcoming' || page.status === 'evidence-gap' ? ' gap-ring' : '') + '" x="-5" y="-5" width="10" height="10" rx="1" stroke="' + color + '"/>' : '<circle class="station-ring' + (page.status === 'evidence-gap' ? ' gap-ring' : '') + '" r="' + (route ? 7 : 5) + '" stroke="' + color + '"/>';
      return '<g class="graph-node' + (current ? ' selected' : '') + '" transform="translate(' + x + ',' + y + ')" data-node="' + escape(id) + '" role="button" tabindex="0" aria-label="' + escape(page.title + ', ' + page.type + (current ? ', selected' : '')) + '" aria-pressed="' + current + '" style="--route-color:' + color + '"><title>' + escape(page.title) + '</title><rect x="12" y="-18" width="225" height="40" fill="#f7fafb" opacity=".93"/><circle class="station-focus" r="14"/>' + shape + '<text class="station-label" x="16" y="-2">' + escape(clip(label, 28)) + '</text><text class="station-kind" x="16" y="14">' + escape(kind) + '</text></g>';
    }).join('');
    return '<svg class="graph-svg" id="graph" viewBox="0 0 800 612" role="group" aria-label="Evidence relationship map. Select stations, or use the station list below."><text class="graph-column-title" x="48" y="28">Design guides</text><text class="graph-column-title" x="304" y="28">Concepts &amp; systems</text><text class="graph-column-title" x="560" y="28">Episodes &amp; workshops</text><path class="map-guide" d="M286 43V582M541 43V582"/>' + paths + stations + '</svg>';
  }

  function stationList(pages, view = 'map', params = {}) {
    return '<ul class="station-list">' + pages.map(page => '<li><a href="' + href(view, page.id, params) + '"><span class="route-dot" style="--route-color:' + pageColor(page) + '"></span><span><span class="station-list-title">' + escape(page.title) + '</span><span class="station-list-meta">' + escape(page.type === 'episode' ? formatDate(page.date) + ' · ' + evidenceLabel(page) : clip(page.summary, 110)) + '</span></span><span class="station-list-type">' + escape(page.type) + '</span></a></li>').join('') + '</ul>';
  }

  function renderMap(state) {
    const relation = relationTypes.includes(state.params.rel) ? state.params.rel : 'all';
    const selection = graphSelection(state.id, relation);
    const isList = state.params.display === 'list';
    const visiblePages = [...selection.ids].map(id => pageById.get(id)).filter(Boolean);
    const selected = pageById.get(state.id);
    const displayNote = selection.ids.size < atlas.pages.length ? 'A focused map, not the full archive.' : 'All captured stations are shown.';
    main.innerHTML = '<div class="panel-heading"><div><h2>Evidence map</h2><p>Six design routes. Follow a station back to the episodes and sources behind it.</p></div><a class="subtle-link" href="' + href('archive') + '">Browse the archive</a></div><div class="map-toolbar"><div class="segmented" role="group" aria-label="Map presentation"><button data-display="graph" aria-pressed="' + !isList + '">Map</button><button data-display="list" aria-pressed="' + isList + '">Station list</button></div><label class="small-select" for="relationship-filter">Relationships<select id="relationship-filter"><option value="all">All types</option>' + relationTypes.map(type => '<option value="' + type + '"' + (type === relation ? ' selected' : '') + '>' + escape(titleCase(type)) + '</option>').join('') + '</select></label></div>' + (isList ? '<p class="result-summary">' + visiblePages.length + ' stations in this focused map. Select any station to inspect it.</p>' + stationList(visiblePages, 'map', { rel: state.params.rel, display: state.params.display }) : '<div class="map-frame"><div class="map-note"><strong>' + escape(routeFor(selected)?.label || 'Research network') + '</strong><span>' + selection.ids.size + ' stations · ' + selection.edges.length + ' recorded relationships</span></div><div class="graph-scroll">' + graphSvg(selection, state.id, state.params.edge) + '</div><div class="map-actions"><button data-zoom="in" aria-label="Zoom in on map"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg></button><button data-zoom="out" aria-label="Zoom out of map"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button><button data-zoom="reset" aria-label="Reset map zoom"><svg viewBox="0 0 24 24"><path d="M5 9V5h4m6 0h4v4m0 6v4h-4M9 19H5v-4"/></svg></button></div><div class="map-footer"><span class="symbol"><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="none" stroke="#4d6376" stroke-width="2"/></svg>Design / concept</span><span class="symbol"><svg viewBox="0 0 16 16"><rect x="3" y="3" width="10" height="10" rx="1" fill="none" stroke="#4d6376" stroke-width="2"/></svg>Archive record</span><span class="symbol"><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="none" stroke="#4d6376" stroke-width="2" stroke-dasharray="2 2"/></svg>Upcoming / gap</span></div></div><p class="map-bottom-note">' + displayNote + ' Every line is a recorded, typed relationship. Select a line for its evidence. On smaller screens, scroll the map horizontally or use the station list.</p><details class="station-directory"><summary>Keyboard-accessible station list · ' + visiblePages.length + '</summary>' + stationList(visiblePages, 'map', { rel: state.params.rel, display: state.params.display }) + '</details>');
    graphViewBox = [0, 0, 800, 612];
    renderInspector(state.id, state.params);
    announce('Evidence map. ' + selection.ids.size + ' stations. ' + (selected ? selected.title + ' selected.' : ''));
  }

  function isArchivePage(page) {
    return page.type === 'episode' || Boolean(page.date && page.evidence_level);
  }

  function matchesEvidence(page, filter) {
    if (filter === 'transcript') return (page.evidence_level || '').includes('transcript');
    if (filter === 'notes') return (page.evidence_level || '').includes('notes');
    if (filter === 'metadata-only') return page.evidence_level === 'metadata-only';
    return true;
  }

  function filteredPages(params) {
    const query = (params.q || '').trim().toLocaleLowerCase();
    const type = params.type || (query ? 'all' : 'archive');
    const matches = atlas.pages.filter(page => {
      if (type === 'archive' && !isArchivePage(page)) return false;
      if (['workshop', 'supplement'].includes(type) && page.kind !== type) return false;
      if (type === 'episode' && (page.type !== 'episode' || (page.kind && page.kind !== 'episode'))) return false;
      if (!['all', 'archive', 'episode', 'workshop', 'supplement'].includes(type) && page.type !== type) return false;
      if (params.status && params.status !== 'all' && page.status !== params.status) return false;
      if (params.topic && params.topic !== 'all' && !page.tags?.includes(params.topic) && page.id !== params.topic) return false;
      if (!matchesEvidence(page, params.evidence)) return false;
      if (query && !textById.get(page.id)?.includes(query)) return false;
      return true;
    });
    const sort = params.sort || 'newest';
    matches.sort((a, b) => sort === 'title' ? a.title.localeCompare(b.title) : (sort === 'oldest' ? 1 : -1) * String(a.date || a.updated || '').localeCompare(String(b.date || b.updated || '')) || a.title.localeCompare(b.title));
    return matches;
  }

  function selectField(id, label, selected, options) {
    return '<label class="filter-field" for="' + id + '">' + escape(label) + '<select id="' + id + '" data-filter="' + id.replace('filter-', '') + '">' + options.map(([value, text]) => '<option value="' + escape(value) + '"' + (value === selected ? ' selected' : '') + '>' + escape(text) + '</option>').join('') + '</select></label>';
  }

  function highlighted(value, query) {
    const text = String(value || '');
    if (!query) return escape(text);
    const index = text.toLocaleLowerCase().indexOf(query.toLocaleLowerCase());
    if (index === -1) return escape(text);
    return escape(text.slice(0, index)) + '<mark>' + escape(text.slice(index, index + query.length)) + '</mark>' + escape(text.slice(index + query.length));
  }

  function excerpt(page, query) {
    if (!query) return clip(page.summary, 180);
    const text = textById.get(page.id) || '';
    const index = text.indexOf(query.toLocaleLowerCase());
    if ((page.summary || '').toLocaleLowerCase().includes(query.toLocaleLowerCase()) || index < 0) return clip(page.summary, 200);
    const content = page.searchText || '';
    const inContent = content.toLocaleLowerCase().indexOf(query.toLocaleLowerCase());
    if (inContent < 0) return clip(page.summary, 180);
    const start = Math.max(0, inContent - 65);
    return (start ? '…' : '') + clip(content.slice(start), 200);
  }

  function renderArchive(state) {
    const params = state.params;
    const query = (params.q || '').trim();
    const pages = filteredPages(params);
    const type = params.type || (query ? 'all' : 'archive');
    const gapView = params.status === 'evidence-gap';
    main.innerHTML = '<div class="panel-heading"><div><h2>' + (query ? 'Search the research' : gapView ? 'Evidence gaps' : 'Episode archive') + '</h2><p>' + (query ? 'Search titles, summaries, captured page text, and source metadata.' : gapView ? 'Missing evidence is part of the record. These pages do not support transcript-level claims.' : 'Every catalog record, in date order. Notes, transcripts, and upcoming sessions remain distinct.') + '</p></div></div><div class="filter-bar">' + selectField('filter-type', 'Collection', type, [['archive', 'All archive records'], ['all', 'All research pages'], ['episode', 'Episodes'], ['workshop', 'Workshops'], ['supplement', 'Supplements'], ['design', 'Design guides'], ['concept', 'Concepts'], ['entity', 'Entities'], ['comparison', 'Comparisons']]) + selectField('filter-status', 'Status', params.status || 'all', [['all', 'All statuses'], ['historical', 'Historical'], ['current', 'Current'], ['upcoming', 'Upcoming'], ['evidence-gap', 'Evidence gap']]) + selectField('filter-evidence', 'Evidence', params.evidence || 'all', [['all', 'All evidence'], ['transcript', 'Has transcript'], ['notes', 'Has notes'], ['metadata-only', 'Metadata only']]) + selectField('filter-topic', 'Topic route', params.topic || 'all', [['all', 'All routes'], ...routes.map(route => [route.id, route.label])]) + selectField('filter-sort', 'Order', params.sort || 'newest', [['newest', 'Newest first'], ['oldest', 'Oldest first'], ['title', 'Title A to Z']]) + '<button class="reset-filters" data-reset-filters>Reset filters</button></div><p class="result-summary">' + pages.length + ' ' + (pages.length === 1 ? 'record' : 'records') + (query ? ' matching <strong>&quot;' + escape(query) + '&quot;</strong>' : '') + ' · ' + (type === 'archive' ? 'complete catalog' : 'research index') + '</p>' + (pages.length ? '<table class="archive-table"><thead><tr><th scope="col">Date</th><th scope="col">Record</th><th scope="col">Evidence</th></tr></thead><tbody>' + pages.map(page => '<tr><td class="archive-date"><time datetime="' + escape(page.date || page.updated || '') + '">' + escape(shortDate(page.date || page.updated)) + '</time></td><td><a class="archive-title" href="' + href('page', page.id) + '">' + highlighted(page.title, query) + '</a><span class="archive-kind">' + escape(titleCase(page.kind || page.type)) + ' · ' + escape(titleCase(page.status)) + '</span><p class="archive-description">' + highlighted(excerpt(page, query), query) + '</p></td><td class="archive-evidence"><span class="badge ' + (page.status === 'evidence-gap' ? 'badge-gap' : page.status === 'upcoming' ? 'badge-upcoming' : '') + '">' + escape(evidenceLabel(page)) + '</span></td></tr>').join('') + '</tbody></table>' : '<div class="empty-state"><h3>No records match these filters</h3><p>Try a shorter search, another route, or reset the filters to see the complete catalog.</p><button data-reset-filters>Reset filters</button></div>');
    renderInspector(state.id, state.params);
    announce(pages.length + ' records' + (query ? ' matching ' + query : '') + '.');
  }

  function normalizeReaderLinks(container) {
    container.querySelectorAll('a').forEach(link => {
      const raw = link.getAttribute('href') || '';
      const id = link.dataset.pageId || (raw.startsWith('#/page/') ? null : raw.replace(/^(#|\.\/pages\/|pages\/)/, '').replace(/\.html$/, ''));
      if (id && pageById.has(id)) link.setAttribute('href', href('page', id));
      if (/^https?:\/\//i.test(raw)) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    });
    const first = container.firstElementChild;
    if (first?.tagName === 'H1') first.remove();
  }

  function renderReader(state) {
    const page = pageById.get(state.id);
    if (!page) {
      main.innerHTML = '<div class="empty-state"><h3>This station is not in the atlas</h3><p>The page may have moved or the identifier is incomplete.</p><a class="primary-button" href="' + href('archive') + '">Browse the archive' + arrow + '</a></div>';
      renderInspector('');
      announce('Page not found.');
      return;
    }
    main.innerHTML = '<div class="reader-top"><a href="' + href('map', page.id) + '">Back to the evidence map</a><a href="' + href('archive') + '">Archive</a></div><article><header class="reader-header"><h2>' + escape(page.title) + '</h2>' + badges(page) + '<p class="reader-summary">' + escape(page.summary || '') + '</p></header><div class="reader-content" id="reader-content">' + (page.html || '<p>No compiled reading text is available. Inspect the captured sources for this record.</p>') + '</div><footer class="reader-end"><h3>Captured sources</h3>' + sourceList(page, false) + '</footer></article>';
    normalizeReaderLinks(document.getElementById('reader-content'));
    renderInspector(page.id, state.params);
    announce(page.title + ', ' + titleCase(page.status) + '.');
  }

  function renderNav(state) {
    document.querySelectorAll('[data-view]').forEach(link => {
      const current = link.dataset.view === (state.view === 'archive' && state.params.status === 'evidence-gap' ? 'gaps' : state.view);
      if (current) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-route]').forEach(link => {
      const selected = link.dataset.route === (routeFor(pageById.get(state.id))?.id || state.params.topic);
      link.classList.toggle('selected', selected);
      if (selected) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
    });
    if (searchInput !== document.activeElement || state.view !== 'archive') searchInput.value = state.params.q || '';
    document.title = (state.view === 'page' && pageById.has(state.id) ? pageById.get(state.id).title + ' | ' : '') + 'AI that might work';
  }

  function render() {
    if (!atlas) return;
    const state = readLocation();
    const active = document.activeElement;
    const restoreFocus = active && (main.contains(active) || inspector.contains(active));
    const focused = restoreFocus ? { id: active.id, node: active.dataset?.node, edge: active.dataset?.edge, display: active.dataset?.display } : null;
    renderNav(state);
    if (state.view === 'archive') renderArchive(state);
    else if (state.view === 'page') renderReader(state);
    else renderMap(state);
    main.setAttribute('aria-busy', 'false');
    if (focused) {
      const candidates = [...document.querySelectorAll('[data-node], [data-edge], [data-display]')];
      const nextFocus = focused.id ? document.getElementById(focused.id) : candidates.find(element => focused.node ? element.dataset.node === focused.node : focused.edge !== undefined ? element.dataset.edge === focused.edge : focused.display ? element.dataset.display === focused.display : false);
      (nextFocus || main).focus({ preventScroll: true });
    }
    if (renderedView && renderedView !== state.view) {
      if (window.matchMedia('(max-width: 760px)').matches && document.activeElement !== searchInput) main.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
    if (state.view === 'page' && (renderedView !== 'page' || renderedId !== state.id)) {
      if (window.matchMedia('(max-width: 760px)').matches) main.scrollIntoView({ behavior: 'instant', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    }
    renderedView = state.view;
    renderedId = state.id;
  }

  function indexData(data) {
    if (!data || !Array.isArray(data.pages) || !Array.isArray(data.edges) || !data.meta) throw new Error('atlas.json does not match the expected pages, edges, and meta contract.');
    if (!data.pages.length) throw new Error('The compiled atlas has no research pages. Rebuild the source index and retry.');
    atlas = data;
    pageById = new Map(data.pages.map(page => [page.id, page]));
    textById = new Map();
    const parser = new DOMParser();
    data.pages.forEach(page => {
      page.searchText = (parser.parseFromString(page.html || '', 'text/html').body.textContent || '').replace(/\s+/g, ' ').trim();
      textById.set(page.id, [page.title, page.summary, page.searchText, ...(page.tags || []), ...(page.sources || []).map(source => [source.path, source.note].filter(Boolean).join(' '))].join(' ').toLocaleLowerCase());
    });
    atlas.edges = data.edges.filter(edge => pageById.has(edge.source) && pageById.has(edge.target));
    const coverage = data.meta.coverage || {};
    if (window.matchMedia('(max-width: 760px)').matches) document.querySelector('.coverage').open = false;
    const archiveCount = data.pages.filter(isArchivePage).length;
    document.getElementById('archive-count').textContent = String(archiveCount);
    document.getElementById('gap-count').textContent = String(data.pages.filter(page => page.status === 'evidence-gap').length);
    document.getElementById('route-nav').innerHTML = routes.map(route => '<a href="' + href('map', route.id) + '" data-route="' + route.id + '"><span class="route-dot" style="--route-color:' + route.color + '"></span><span>' + escape(route.label) + '</span><span class="route-short">' + route.code + '</span></a>').join('');
    const stats = [['Source records', coverage.total ?? archiveCount], ['With transcripts', coverage.transcripts ?? 'Not reported'], ['Upcoming', coverage.upcoming ?? data.pages.filter(page => page.status === 'upcoming').length], ['Reviewed', coverage.reviewed ?? 'Not reported']];
    document.getElementById('coverage-stats').innerHTML = stats.map(([label, count]) => '<div><dt>' + escape(label) + '</dt><dd>' + escape(count) + '</dd></div>').join('');
    document.getElementById('snapshot').innerHTML = '<time datetime="' + escape(data.meta.as_of || '') + '">As of ' + escape(formatDate(data.meta.as_of)) + '</time><span>Pinned source ' + escape(clip(data.meta.upstream_commit || 'not reported', 9)) + '</span>';
  }

  async function load() {
    main.setAttribute('aria-busy', 'true');
    try {
      const response = await fetch('./atlas.json');
      if (!response.ok) throw new Error('atlas.json returned HTTP ' + response.status + '.');
      indexData(await response.json());
      render();
    } catch (error) {
      main.setAttribute('aria-busy', 'false');
      main.innerHTML = '<div class="empty-state" role="alert"><h3>The atlas could not load</h3><p>Check that atlas.json is included in this static build. Serve the site over HTTP, then retry.</p><p class="error-detail">' + escape(error.message) + '</p><button data-retry>Retry loading</button></div>';
      announce('The atlas could not load. Retry is available.');
    }
  }

  function selectNode(id) {
    const state = readLocation();
    const params = { ...state.params };
    delete params.edge;
    navigate('map', id, params);
  }

  document.addEventListener('click', event => {
    if (event.target.closest('.skip-link')) {
      event.preventDefault();
      main.focus({ preventScroll: true });
      main.scrollIntoView({ behavior: 'instant', block: 'start' });
      return;
    }
    const target = event.target.closest('[data-node], [data-graph-edge], [data-edge], [data-display], [data-zoom], [data-reset-filters], [data-retry]');
    if (!target) return;
    if (target.hasAttribute('data-retry')) { load(); return; }
    if (!atlas) return;
    const state = readLocation();
    if (target.dataset.node) selectNode(target.dataset.node);
    else if (target.dataset.graphEdge !== undefined || target.dataset.edge !== undefined) {
      const index = Number(target.dataset.graphEdge ?? target.dataset.edge);
      const edge = atlas.edges[index];
      if (!edge) return;
      const id = target.dataset.page || (edge.source === state.id || edge.target === state.id ? state.id : edge.source);
      navigate(state.view === 'page' ? 'page' : 'map', id, { ...state.params, edge: index });
      if (window.matchMedia('(max-width: 1180px)').matches) inspector.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (target.dataset.display) navigate('map', state.id, { ...state.params, display: target.dataset.display === 'list' ? 'list' : '' });
    else if (target.dataset.zoom) {
      const graph = document.getElementById('graph');
      if (!graph) return;
      if (target.dataset.zoom === 'reset') graphViewBox = [0, 0, 800, 612];
      else {
        const factor = target.dataset.zoom === 'in' ? .8 : 1.25;
        const width = Math.max(320, Math.min(800, graphViewBox[2] * factor));
        const height = width * 612 / 800;
        graphViewBox = [(800 - width) / 2, (612 - height) / 2, width, height];
      }
      graph.setAttribute('viewBox', graphViewBox.join(' '));
      announce('Map zoom ' + Math.round(800 / graphViewBox[2] * 100) + ' percent.');
    } else if (target.hasAttribute('data-reset-filters')) navigate('archive', '', {});
  });

  document.addEventListener('change', event => {
    const state = readLocation();
    if (event.target.id === 'relationship-filter') navigate('map', state.id, { ...state.params, rel: event.target.value, edge: '' });
    if (event.target.dataset.filter) navigate('archive', '', { ...state.params, [event.target.dataset.filter]: event.target.value });
  });

  document.addEventListener('keydown', event => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(event.target.tagName) || event.target.isContentEditable;
    if (event.key === '/' && !typing) { event.preventDefault(); searchInput.focus(); }
    if (event.key === 'Escape' && event.target === searchInput) { searchInput.value = ''; navigate('archive', '', {}); searchInput.blur(); }
    const node = event.target.closest('[data-node]');
    if (node && ['Enter', ' '].includes(event.key)) { event.preventDefault(); selectNode(node.dataset.node); }
  });

  function runSearch(replace = false) {
    const query = searchInput.value.trim();
    const state = readLocation();
    const params = state.view === 'archive' ? { ...state.params } : { type: 'all' };
    params.q = query;
    if (!params.type || params.type === 'archive') params.type = 'all';
    navigate('archive', '', params, replace && state.view === 'archive' && Boolean(state.params.q));
  }
  searchInput.addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => runSearch(true), 180); });
  document.getElementById('search-form').addEventListener('submit', event => { event.preventDefault(); clearTimeout(searchTimer); runSearch(false); });
  window.addEventListener('hashchange', render);
  load();
})();
