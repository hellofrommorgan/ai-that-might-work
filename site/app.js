'use strict';

(() => {
  const routes = [
    { id: 'autonomous-agents', label: 'Autonomous agents', code: '01', color: '#08776b' },
    { id: 'software-factories', label: 'Dark software factories', code: '02', color: '#08776b' },
    { id: 'mcp', label: 'MCP', code: '03', color: '#08776b' },
    { id: 'durable-agents', label: 'Durable agents', code: '04', color: '#08776b' },
    { id: 'observability', label: 'Agent observability', code: '05', color: '#08776b' },
    { id: 'evals', label: 'Agent evals', code: '06', color: '#08776b' }
  ];
  let relationTypes = ['discusses', 'supports', 'challenges', 'supersedes', 'implements', 'depends-on', 'contrasts-with'];
  const main = document.getElementById('main-content');
  const inspector = document.getElementById('inspector');
  const searchInput = document.getElementById('search');
  const announcer = document.getElementById('announcer');
  let atlas = null;
  let pageById = new Map();
  let textById = new Map();
  let graphZoom = 1;
  let unavailableIds = new Set();
  let searchTimer;
  let renderedView = '';
  let renderedId = '';
  let renderedEdge = null;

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
  const pageColor = page => routeFor(page)?.color || '#52616e';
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
    return '<div class="badges"><span class="badge ' + (page.status === 'evidence-gap' ? 'badge-gap' : page.status === 'upcoming' ? 'badge-upcoming' : '') + '">' + escape(titleCase(page.status || 'Unclassified')) + '</span><span class="badge">' + escape(titleCase(page.confidence || 'Unrated')) + ' confidence</span>' + (page.evidence_level ? '<span class="badge">' + escape(evidenceLabel(page)) + '</span>' : '') + (unavailableIds.has(page.id) ? '<span class="badge badge-gap">Recording unavailable</span>' : '') + '</div>';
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

  function renderInspector(id, params = {}, reader = false) {
    const page = pageById.get(id);
    if (!page) {
      inspector.innerHTML = '<div class="inspector-placeholder"><h2>The evidence record.</h2><p>Select a record to inspect its sources and recorded relationships.</p><section class="inspector-section"><h3>Corpus coverage</h3>' + AtlasVisuals.render('coverage', { atlas, compact: true }, href).markup + '</section></div>';
      inspector.scrollTop = 0;
      return;
    }
    const allEdges = connectedEdges(id);
    const relation = relationTypes.includes(params.rel) ? params.rel : 'all';
    const edges = reader ? allEdges : allEdges.filter(edge => relation === 'all' || edge.type === relation);
    const selectedIndex = params.edge === undefined ? null : Number(params.edge);
    const selectedEdge = Number.isInteger(selectedIndex) ? atlas.edges[selectedIndex] : null;
    const actualEdge = selectedEdge && (selectedEdge.source === id || selectedEdge.target === id) ? selectedEdge : null;
    const edgeDetail = actualEdge ? '<section class="edge-evidence" aria-label="Relationship evidence"><div class="edge-heading"><h3>Recorded relationship</h3><a href="' + href(reader ? 'page' : 'map', id, { ...params, edge: '' }) + '" aria-label="Close relationship evidence">Close</a></div><div class="edge-statement"><a href="' + href('page', actualEdge.source) + '">' + escape(pageById.get(actualEdge.source).title) + '</a><strong>' + escape(actualEdge.type.replaceAll('-', ' ')) + '</strong><a href="' + href('page', actualEdge.target) + '">' + escape(pageById.get(actualEdge.target).title) + '</a></div><p>' + escape(actualEdge.evidence) + '</p><p class="source-note">Citation markers belong to the source record.</p><a href="' + href('page', actualEdge.source) + '">Read the source record' + arrow + '</a></section>' : '';
    const relationships = edges.length ? '<ul class="relationship-list">' + edges.map(edge => {
      const index = atlas.edges.indexOf(edge);
      const incoming = edge.target === id;
      const other = pageById.get(incoming ? edge.source : edge.target);
      return '<li><button class="relationship-button" data-edge="' + index + '" data-page="' + escape(id) + '" aria-expanded="' + (actualEdge === edge) + '"><span class="relationship-type">' + (incoming ? 'Incoming · ' : 'Outgoing · ') + escape(edge.type.replaceAll('-', ' ')) + '</span><span class="relationship-title">' + escape(other.title) + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button></li>';
    }).join('') + '</ul>' : '<p class="source-note">No matching relationships were recorded.</p>';
    const backlinks = (page.backlinks || []).filter(backlink => pageById.has(backlink.id));
    const url = originalUrl(page.url);
    const headings = reader ? [...document.querySelectorAll('#reader-content h2, #reader-content h3')].map((heading, i) => {
      heading.id = 'section-' + i;
      return { id: heading.id, title: heading.textContent, sub: heading.tagName === 'H3' };
    }) : [];
    const toc = headings.length ? '<nav class="article-toc" aria-label="On this page"><h3>On this page</h3><ol>' + headings.map(item => '<li' + (item.sub ? ' class="toc-sub"' : '') + '><button data-scroll-section="' + item.id + '">' + escape(item.title) + '</button></li>').join('') + '</ol></nav>' : '';
    const title = reader ? toc + '<div class="reader-evidence-heading"><h2>Evidence record</h2><a href="' + href('map', id) + '">Explore connections' + arrow + '</a></div>' : '<div class="inspector-heading"><span>' + escape(titleCase(page.type)) + '</span><a href="' + href('map', id) + '">On graph' + arrow + '</a></div><h2>' + escape(page.title) + '</h2><p class="inspector-summary">' + escape(page.summary || 'No summary has been recorded.') + '</p>' + badges(page) + '<a class="primary-button" href="' + href('page', id) + '">Read ' + (page.type === 'design' ? 'this design' : 'this record') + arrow + '</a>';
    inspector.innerHTML = title + (url ? '<div class="source-links original-record"><a href="' + escape(url) + '" target="_blank" rel="noopener noreferrer">Original episode or resource' + arrow + '</a></div>' : '') + edgeDetail + '<section class="inspector-section"><h3>Source provenance<span>' + (page.sources || []).length + '</span></h3>' + sourceList(page) + '</section><section class="inspector-section"><h3>Relationships<span>' + (edges.length === allEdges.length ? edges.length : edges.length + ' / ' + allEdges.length) + '</span></h3>' + relationships + '</section><section class="inspector-section"><h3>Backlinks<span>' + backlinks.length + '</span></h3>' + (backlinks.length ? '<ul class="backlink-list">' + backlinks.map(backlink => '<li><a href="' + href('page', backlink.id) + '">' + escape(backlink.title || pageById.get(backlink.id).title) + '</a></li>').join('') + '</ul>' : '<p class="source-note">No pages link back to this record.</p>') + '</section><section class="inspector-section"><h3>Record details</h3><dl class="page-meta">' + (page.date ? '<div><dt>Episode date</dt><dd>' + escape(formatDate(page.date)) + '</dd></div>' : '') + '<div><dt>Updated</dt><dd>' + escape(formatDate(page.updated)) + '</dd></div>' + (page.number ? '<div><dt>Episode</dt><dd>' + escape(page.number) + '</dd></div>' : '') + '<div><dt>Status</dt><dd>' + escape(titleCase(page.status)) + '</dd></div></dl></section>';
    inspector.scrollTop = 0;
  }



  function stationList(pages, view = 'map', params = {}) {
    return '<ul class="station-list">' + pages.map(page => '<li><a href="' + href(view, page.id, { ...params, edge: '', batch: '', matrix: '' }) + '"><span class="record-symbol record-symbol-' + escape(page.type) + '" aria-hidden="true"></span><span><span class="station-list-title">' + escape(page.title) + '</span><span class="station-list-meta">' + escape(page.type === 'episode' ? formatDate(page.date) + ' · ' + evidenceLabel(page) : clip(page.summary, 110)) + '</span></span><span class="station-list-type">' + escape(page.type) + '</span>' + arrow + '</a></li>').join('') + '</ul>';
  }

  function renderMap(state) {
    if (!pageById.has(state.id)) { renderNotFound(); return; }
    const relation = relationTypes.includes(state.params.rel) ? state.params.rel : 'all';
    const display = ['list', 'matrix'].includes(state.params.display) ? state.params.display : 'graph';
    const tabs = '<div class="presentation-tabs" role="group" aria-label="Graph presentation"><button data-display="graph" aria-pressed="' + (display === 'graph') + '">Neighborhood</button><button data-display="matrix" aria-pressed="' + (display === 'matrix') + '">Relationship matrix</button><button data-display="list" aria-pressed="' + (display === 'list') + '">Record list</button></div>';
    const filter = '<label class="small-select" for="relationship-filter"><span>Relationships</span><select id="relationship-filter"><option value="all">All types</option>' + relationTypes.map(type => '<option value="' + escape(type) + '"' + (type === relation ? ' selected' : '') + '>' + escape(titleCase(type)) + '</option>').join('') + '</select></label>';
    const records = [...atlas.pages].sort((a, b) => a.title.localeCompare(b.title));
    const result = display === 'list' ? { markup: '<p class="result-summary">' + records.length + ' research records. Selection preserves presentation and relationship filters.</p>' + stationList(records, 'map', state.params), announcement: 'Complete record list. ' + records.length + ' records.' } : AtlasVisuals.render(display === 'matrix' ? 'matrix' : 'neighborhood', { atlas, selectedId: state.id, relation, params: state.params }, href);
    main.innerHTML = '<div class="panel-heading"><div><h2>Follow the evidence.</h2><p>Explore the episodes, concepts, and sources behind each agent-system design.</p></div><div class="index-totals"><span>' + atlas.pages.length + ' research pages</span><span>' + atlas.edges.length + ' typed relationships</span></div></div><div class="map-toolbar">' + tabs + filter + '</div>' + (state.params.rel && !relationTypes.includes(state.params.rel) && state.params.rel !== 'all' ? '<p class="filter-notice">Unknown relationship type &quot;' + escape(state.params.rel) + '&quot;. Showing all types.</p>' : '') + result.markup + (display === 'graph' ? '<details class="station-directory"><summary>Open the complete record index<span>' + records.length + '</span></summary>' + stationList(records, 'map', state.params) + '</details>' : '');
    graphZoom = 1;
    renderInspector(state.id, state.params);
    announce(result.announcement);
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
      if (params.availability === 'missing' && !unavailableIds.has(page.id)) return false;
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

  function availabilityLabel(page) {
    return page.status === 'upcoming' ? 'Not evidence' : unavailableIds.has(page.id) ? 'Recording unavailable' : '';
  }

  function archiveTable(pages, params) {
    return '<div class="archive-table-wrap" role="region" aria-label="Research record table" tabindex="0"><table class="archive-table"><caption class="sr-only">Filtered research records</caption><thead><tr><th scope="col">Date</th><th scope="col">Record</th><th scope="col">Evidence</th></tr></thead><tbody>' + pages.map(page => '<tr><td class="archive-date">' + escape(formatDate(page.date || page.updated)) + '</td><td><a class="archive-title" href="' + href('page', page.id) + '">' + highlighted(page.title, params.q || '') + '</a><p class="archive-description">' + highlighted(excerpt(page, params.q || ''), params.q || '') + '</p><span class="archive-kind">' + escape(titleCase(page.kind || page.type)) + (page.number ? ' · ' + escape(page.number) : '') + '</span></td><td class="archive-evidence"><span class="badge ' + (page.status === 'evidence-gap' ? 'badge-gap' : page.status === 'upcoming' ? 'badge-upcoming' : '') + '">' + escape(evidenceLabel(page)) + '</span>' + (availabilityLabel(page) ? '<span class="availability-label">' + escape(availabilityLabel(page)) + '</span>' : '') + '</td></tr>').join('') + '</tbody></table></div>';
  }

  function renderArchive(state) {
    const params = state.params;
    const query = (params.q || '').trim();
    const pages = filteredPages(params);
    const type = params.type || (query ? 'all' : 'archive');
    const chronological = !query && params.sort !== 'title' && params.layout !== 'index' && pages.every(isArchivePage);
    const title = query ? 'Search the research.' : params.availability === 'missing' ? 'Recording gaps.' : params.status === 'evidence-gap' ? 'Evidence gaps.' : ['design', 'concept', 'entity', 'comparison'].includes(type) ? titleCase(type) + ' index.' : 'The episode archive.';
    const description = query ? 'Search the full reading text, titles, summaries, and source metadata.' : params.availability === 'missing' ? 'Every unavailable recording, including records preserved through notes or code.' : params.status === 'evidence-gap' ? 'These records lack sufficient captured evidence. Recording availability is a separate filter.' : 'Every catalog record, in date order. Historical arguments stay separate from current designs.';
    const filters = selectField('filter-type', 'Collection', type, [['archive', 'All archive records'], ['all', 'All research pages'], ['episode', 'Episodes'], ['workshop', 'Workshops'], ['supplement', 'Supplements'], ['design', 'Design guides'], ['concept', 'Concepts'], ['entity', 'Entities'], ['comparison', 'Comparisons']]) + selectField('filter-topic', 'Topic', params.topic || 'all', [['all', 'All topics'], ...routes.map(route => [route.id, route.label])]) + selectField('filter-status', 'Status', params.status || 'all', [['all', 'All statuses'], ['historical', 'Historical'], ['current', 'Current'], ['upcoming', 'Upcoming'], ['evidence-gap', 'Evidence gap']]) + selectField('filter-evidence', 'Evidence', params.evidence || 'all', [['all', 'All evidence'], ['transcript', 'Has transcript'], ['notes', 'Has notes'], ['metadata-only', 'Metadata only']]) + selectField('filter-availability', 'Recording', params.availability || 'all', [['all', 'All records'], ['missing', 'Unavailable']]) + selectField('filter-sort', 'Order', params.sort || 'newest', [['newest', 'Newest first'], ['oldest', 'Oldest first'], ['title', 'Title A to Z']]);
    const presentation = '<div class="archive-presentation"><span class="result-summary">' + pages.length + ' ' + (pages.length === 1 ? 'record' : 'records') + (query ? ' matching <strong>&quot;' + escape(query) + '&quot;</strong>' : '') + '</span>' + (!query && pages.every(isArchivePage) ? '<div class="presentation-tabs" role="group" aria-label="Archive presentation"><button data-layout="chronology" aria-pressed="' + chronological + '"' + (params.sort === 'title' ? ' disabled' : '') + '>Chronology</button><button data-layout="index" aria-pressed="' + !chronological + '">Index</button></div>' : '') + '</div>';
    const content = !pages.length ? '<div class="empty-state"><h3>No matching records</h3><p>Nothing in the captured research matches these filters. Clear them to return to the complete catalog.</p><button class="primary-button" data-reset-filters>Reset filters' + arrow + '</button></div>' : chronological ? AtlasVisuals.render('chronology', { pages, params, evidenceLabel, availabilityLabel, highlighted, excerpt }, href).markup : archiveTable(pages, params);
    main.innerHTML = '<div class="panel-heading"><div><h2>' + title + '</h2><p>' + description + '</p></div></div><div class="filter-bar">' + filters + '<button class="reset-filters" data-reset-filters>Reset filters</button></div>' + presentation + content;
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

  function renderNotFound() {
    main.innerHTML = '<div class="empty-state"><h2>This record is not in the atlas.</h2><p>The identifier may be incomplete. Search the captured research or browse the full archive.</p><a class="primary-button" href="' + href('archive') + '">Browse the archive' + arrow + '</a></div>';
    renderInspector('');
    announce('Record not found.');
  }

  function renderReader(state) {
    const page = pageById.get(state.id);
    if (!page) { renderNotFound(); return; }
    main.innerHTML = '<div class="reader-top"><a href="' + href('map', page.id) + '">' + arrow + 'Explore connections</a><span>' + escape(titleCase(page.kind || page.type)) + ' · ' + escape(formatDate(page.date || page.updated)) + '</span></div><article><header class="reader-header"><h2>' + escape(page.title) + '</h2>' + badges(page) + '<p class="reader-summary">' + escape(page.summary || '') + '</p></header><div class="reader-content" id="reader-content">' + (page.html || '<p>No reading text is available. Inspect the captured sources for this record.</p>') + '</div><footer class="reader-end"><h3>Captured sources</h3><p>Preserved files and original publications are listed separately.</p>' + sourceList(page, false) + '</footer></article><div class="reader-close"><a href="' + href('map', page.id) + '">Trace this record on the graph' + arrow + '</a><a href="' + href('archive') + '">Browse all episodes' + arrow + '</a></div>';
    normalizeReaderLinks(document.getElementById('reader-content'));
    renderInspector(page.id, state.params, true);
    announce(page.title + ', ' + titleCase(page.status) + '.');
  }

  function renderNav(state) {
    document.querySelectorAll('[data-view]').forEach(link => {
      const current = link.dataset.view === (state.view === 'archive' && (state.params.status === 'evidence-gap' || state.params.availability === 'missing') ? 'gaps' : state.view);
      if (current) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-route]').forEach(link => {
      const selected = link.dataset.route === (routeFor(pageById.get(state.id))?.id || state.params.topic);
      link.classList.toggle('selected', selected);
      if (selected) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
    });
    if (searchInput !== document.activeElement || state.view !== 'archive') searchInput.value = state.params.q || '';
    document.body.dataset.view = state.view;
    document.getElementById('view-context').textContent = state.view === 'page' ? 'Reading the research' : state.view === 'archive' ? 'Research archive' : 'Evidence workbench';
    document.title = (state.view === 'page' && pageById.has(state.id) ? pageById.get(state.id).title + ' | ' : '') + 'AI that might work';
  }

  function render() {
    if (!atlas) return;
    const state = readLocation();
    const active = document.activeElement;
    const restoreFocus = active && (main.contains(active) || inspector.contains(active));
    const focusKeys = ['node', 'edge', 'display', 'layout', 'matrixRow', 'matrixTopic'];
    const focused = restoreFocus ? { id: active.id, data: Object.fromEntries(focusKeys.filter(key => active.dataset?.[key] !== undefined).map(key => [key, active.dataset[key]])) } : null;
    renderNav(state);
    if (state.view === 'archive') renderArchive(state);
    else if (state.view === 'page') renderReader(state);
    else renderMap(state);
    main.setAttribute('aria-busy', 'false');
    if (focused) {
      const nextFocus = focused.id ? document.getElementById(focused.id) : Object.keys(focused.data).length ? [...document.querySelectorAll('a, button')].find(element => Object.entries(focused.data).every(([key, value]) => element.dataset[key] === value)) : null;
      (nextFocus || main).focus({ preventScroll: true });
    }
    if (renderedView && renderedView !== state.view) {
      if (window.matchMedia('(max-width: 760px)').matches && document.activeElement !== searchInput) main.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
    if (state.view === 'page' && (renderedView !== 'page' || renderedId !== state.id)) {
      if (window.matchMedia('(max-width: 760px)').matches) main.scrollIntoView({ behavior: 'instant', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    }
    if (state.params.edge !== undefined && state.params.edge !== renderedEdge) {
      const evidence = inspector.querySelector('.edge-evidence');
      if (evidence) {
        if (matchMedia('(max-width: 1180px)').matches) evidence.scrollIntoView({ behavior: 'instant', block: 'start' });
        else inspector.scrollTop = Math.max(0, evidence.offsetTop - inspector.offsetTop - 24);
      }
    }
    renderedView = state.view;
    renderedId = state.id;
    renderedEdge = state.params.edge;
    main.dataset.route = href(state.view, state.id, state.params);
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
    if (pageById.size !== data.pages.length || data.edges.some(edge => !pageById.has(edge.source) || !pageById.has(edge.target) || !edge.type || !edge.evidence)) throw new Error('Duplicate records or malformed relationships in the captured atlas.');
    relationTypes = [...new Set([...relationTypes, ...data.edges.map(edge => edge.type)])];
    const coverage = data.meta.coverage || {};
    unavailableIds = new Set(coverage.gaps || []);
    if (window.matchMedia('(max-width: 760px)').matches) {
      document.querySelector('.coverage').open = false;
      document.getElementById('expanded-navigation').hidden = true;
      document.querySelector('[data-toggle-navigation]').setAttribute('aria-expanded', 'false');
    }
    const archiveCount = data.pages.filter(isArchivePage).length;
    document.getElementById('archive-count').textContent = String(archiveCount);
    document.getElementById('gap-count').textContent = String(coverage.gaps?.length ?? 'Not reported');
    document.getElementById('route-nav').innerHTML = routes.map(route => '<a href="' + href('map', route.id) + '" data-route="' + route.id + '"><span class="route-code">' + route.code + '</span><span>' + escape(route.label) + '</span>' + arrow + '</a>').join('');
    document.getElementById('coverage-stats').innerHTML = AtlasVisuals.render('coverage', { atlas, compact: true }, href).markup;

    document.getElementById('snapshot').innerHTML = '<time datetime="' + escape(data.meta.as_of || '') + '">As of ' + escape(formatDate(data.meta.as_of)) + '</time><span>Pinned source ' + escape(clip(data.meta.upstream_commit || 'not reported', 9)) + '</span>';
  }

  async function load() {
    main.setAttribute('aria-busy', 'true');
    main.innerHTML = '<div class="load-state" role="status"><div class="loading-plot" aria-hidden="true"><span></span><span></span><span></span></div><h2>Opening the research.</h2><p>Reading the preserved records and their evidence.</p></div>';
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

  function scrollToSection(id) {
    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  }

  document.addEventListener('click', event => {
    if (event.target.closest('.skip-link')) {
      event.preventDefault();
      main.focus({ preventScroll: true });
      main.scrollIntoView({ behavior: 'instant', block: 'start' });
      return;
    }
    const target = event.target.closest('[data-edge], [data-display], [data-zoom], [data-reset-filters], [data-retry], [data-layout], [data-scroll-section], [data-toggle-navigation]');
    if (!target) return;
    if (target.hasAttribute('data-retry')) { load(); return; }
    if (target.hasAttribute('data-toggle-navigation')) {
      const nav = document.getElementById('expanded-navigation');
      nav.hidden = !nav.hidden;
      target.setAttribute('aria-expanded', String(!nav.hidden));
      return;
    }
    if (target.dataset.scrollSection) { scrollToSection(target.dataset.scrollSection); return; }
    if (!atlas) return;
    const state = readLocation();
    if (target.dataset.edge !== undefined) {
      const index = Number(target.dataset.edge);
      if (!atlas.edges[index]) return;
      navigate(state.view === 'page' ? 'page' : 'map', target.dataset.page || state.id, { ...state.params, edge: index });
      if (matchMedia('(max-width: 1180px)').matches) inspector.scrollIntoView({ behavior: 'instant', block: 'start' });
    } else if (target.dataset.display) navigate('map', state.id, { ...state.params, display: target.dataset.display === 'graph' ? '' : target.dataset.display, edge: '', matrix: '', batch: '' });
    else if (target.dataset.layout) navigate('archive', state.id, { ...state.params, layout: target.dataset.layout === 'index' ? 'index' : '' });
    else if (target.dataset.zoom) {
      const graph = document.getElementById('graph');
      if (!graph) return;
      graphZoom = target.dataset.zoom === 'reset' ? 1 : Math.min(2.5, Math.max(1, graphZoom * (target.dataset.zoom === 'in' ? 1.25 : .8)));
      const height = Number(graph.dataset.baseHeight);
      const width = 760 / graphZoom;
      graph.setAttribute('viewBox', [(760 - width) / 2, (height - height / graphZoom) / 2, width, height / graphZoom].join(' '));
      announce('Plot zoom ' + Math.round(graphZoom * 100) + ' percent.');
    } else if (target.hasAttribute('data-reset-filters')) { searchInput.value = ''; navigate('archive', '', {}); }
  });

  document.addEventListener('change', event => {
    const state = readLocation();
    if (event.target.id === 'relationship-filter') navigate('map', state.id, { ...state.params, rel: event.target.value, edge: '', batch: '', matrix: '' });
    if (event.target.dataset.filter) navigate('archive', '', { ...state.params, [event.target.dataset.filter]: event.target.value });
  });

  document.addEventListener('keydown', event => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(event.target.tagName) || event.target.isContentEditable;
    if (event.key === '/' && !typing) { event.preventDefault(); searchInput.focus(); }
    if (event.key === 'Escape' && event.target === searchInput) { searchInput.value = ''; navigate('archive', '', {}); searchInput.blur(); }
    const node = event.target.closest('[data-node]');
    if (node && event.key === ' ') { event.preventDefault(); node.click(); }
  });

  function runSearch(replace = false) {
    if (!atlas) return;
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
