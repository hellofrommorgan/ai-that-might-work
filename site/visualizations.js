'use strict';

(() => {
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const label = value => String(value || 'record').replaceAll('-', ' ').replace(/^./, ch => ch.toUpperCase());
  const guideIds = ['autonomous-agents', 'software-factories', 'mcp', 'durable-agents', 'observability', 'evals'];
  const guideLabels = ['Agents', 'Factories', 'MCP', 'Durability', 'Observability', 'Evals'];
  const dateLabel = value => {
    if (!value || !/^\d{4}-\d{2}-\d{2}/.test(value)) return 'Undated';
    const date = new Date(value.slice(0, 10) + 'T12:00:00Z');
    return Number.isNaN(date.getTime()) ? 'Undated' : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  };
  const edgeRows = (atlas, id, relation) => atlas.edges.map((edge, index) => ({ ...edge, index })).filter(edge => (edge.source === id || edge.target === id) && (relation === 'all' || !relation || edge.type === relation));
  const typeOrder = page => page.type === 'design' ? 0 : page.type === 'concept' ? 1 : 2;

  function neighborhood({ atlas, selectedId, relation = 'all', params = {} }, href) {
    const byId = new Map(atlas.pages.map(page => [page.id, page]));
    const selected = byId.get(selectedId);
    if (!selected) return { markup: '<div class="empty-state"><h3>No record selected</h3><p>Choose a design or a research record to explore its relationships.</p></div>', counts: { drawn: 0, matching: 0 } };
    const edges = edgeRows(atlas, selectedId, relation);
    const groups = new Map();
    for (const edge of edges) {
      const otherId = edge.source === selectedId ? edge.target : edge.source;
      if (!groups.has(otherId)) groups.set(otherId, { id: otherId, page: byId.get(otherId), edges: [] });
      groups.get(otherId).edges.push(edge);
    }
    const sorted = [...groups.values()].sort((a, b) => typeOrder(a.page) - typeOrder(b.page) || a.page.title.localeCompare(b.page.title) || a.id.localeCompare(b.id));
    const batches = [];
    let batch = [];
    let count = 0;
    for (const group of sorted) {
      let remaining = [...group.edges];
      while (remaining.length) {
        if (batch.length >= 8 || count >= 12) { batches.push(batch); batch = []; count = 0; }
        const part = remaining.splice(0, Math.min(12 - count, remaining.length));
        batch.push({ ...group, edges: part });
        count += part.length;
      }
    }
    if (batch.length || !batches.length) batches.push(batch);
    const requested = Number.parseInt(params.batch || '0', 10);
    const selectedEdge = params.edge === undefined ? null : Number(params.edge);
    const edgeBatch = selectedEdge === null ? -1 : batches.findIndex(items => items.some(item => item.edges.some(edge => edge.index === selectedEdge)));
    const batchIndex = edgeBatch >= 0 ? edgeBatch : Math.max(0, Math.min(batches.length - 1, Number.isFinite(requested) ? requested : 0));
    const shown = batches[batchIndex];
    const drawn = shown.reduce((total, item) => total + item.edges.length, 0);
    const height = Math.max(390, 100 + shown.length * 62);
    const centerY = height / 2;
    const nodes = shown.map((item, i) => ({ ...item, x: 416, y: 60 + i * 62 }));
    const paths = nodes.flatMap(node => node.edges.map((edge, i) => {
      const offset = (i - (node.edges.length - 1) / 2) * 14;
      const outgoing = edge.source === selectedId;
      const from = outgoing ? { x: 264, y: centerY + offset } : { x: 416, y: node.y + offset };
      const to = outgoing ? { x: 416, y: node.y + offset } : { x: 264, y: centerY + offset };
      const d = node.id === selectedId ? `M264 ${centerY - 14}C340 ${centerY - 100} 340 ${centerY + 100} 264 ${centerY + 14}` : `M${from.x} ${from.y}C340 ${from.y} 340 ${to.y} ${to.x} ${to.y}`;
      const isSelected = edge.index === selectedEdge;
      const edgeHref = href('map', selectedId, { ...params, batch: batchIndex || '', edge: edge.index });
      const edgeLabel = `${byId.get(edge.source).title} ${edge.type.replaceAll('-', ' ')} ${byId.get(edge.target).title}`;
      return `<a class="graph-edge-link${isSelected ? ' selected' : ''}" href="${escape(edgeHref)}" aria-label="Inspect relationship: ${escape(edgeLabel)}"><title>${escape(edgeLabel)}</title><path class="graph-edge ${['challenges', 'contrasts-with'].includes(edge.type) ? 'edge-contrast' : ''}" d="${d}" marker-end="url(#edge-arrow)"/><path class="edge-hit" d="${d}" data-graph-edge="${edge.index}"/></a>`;
    })).join('');
    const nodeMarkup = nodes.filter(node => node.id !== selectedId).map(node => {
      const incoming = node.edges.some(edge => edge.target === selectedId);
      const outgoing = node.edges.some(edge => edge.source === selectedId);
      const direction = incoming && outgoing ? 'Both directions' : incoming ? 'To selected record' : 'From selected record';
      return `<foreignObject x="${node.x}" y="${node.y - 27}" width="320" height="55"><div xmlns="http://www.w3.org/1999/xhtml"><a class="graph-node" data-node="${escape(node.id)}" href="${escape(href('map', node.id, { ...params, batch: '', edge: '' }))}" aria-label="${escape(node.page.title)}, ${escape(node.page.type)}" ><span class="node-kind">${escape(label(node.page.type))} · ${direction}</span><strong>${escape(node.page.title)}</strong></a></div></foreignObject>`;
    }).join('');
    const current = `<foreignObject x="24" y="${centerY - 80}" width="240" height="162"><div xmlns="http://www.w3.org/1999/xhtml"><a class="graph-node selected" data-node="${escape(selectedId)}" href="${escape(href('page', selectedId))}" aria-current="true" aria-label="Read ${escape(selected.title)}, selected record"><span class="node-kind">${escape(label(selected.type))}</span><strong>${escape(selected.title)}</strong><span class="node-direction">${drawn} of ${edges.length} matching edges shown</span></a></div></foreignObject>`;
    const controls = batches.length > 1 ? `<nav class="plot-pagination" aria-label="Graph batches">${batchIndex ? `<a href="${escape(href('map', selectedId, { ...params, edge: '', batch: batchIndex - 1 || '' }))}">Previous</a>` : '<span>Previous</span>'}<span>Batch ${batchIndex + 1} of ${batches.length}</span>${batchIndex + 1 < batches.length ? `<a href="${escape(href('map', selectedId, { ...params, edge: '', batch: batchIndex + 1 }))}">Next</a>` : '<span>Next</span>'}</nav>` : '';
    const plot = edges.length ? `<div class="graph-scroll" role="region" aria-label="Scrollable relationship plot" tabindex="0"><svg id="graph" class="graph-svg" viewBox="0 0 760 ${height}" data-base-height="${height}" role="group" aria-label="Directed recorded relationships around ${escape(selected.title)}"><defs><marker id="edge-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse"><path d="M1 1L7 4L1 7" class="arrowhead"/></marker></defs><text class="graph-column-title" x="24" y="25">Selected record</text><text class="graph-column-title" x="416" y="25">Connected records</text><path class="plot-guide" d="M378 38V${height - 20}"/>${paths}${current}${nodeMarkup}</svg></div>` : `<div class="plot-empty"><h3>No matching relationships</h3><p>${escape(selected.title)} has no recorded ${relation === 'all' ? '' : escape(relation.replaceAll('-', ' ')) + ' '}edges in this snapshot.</p><a href="${escape(href('map', selectedId, { ...params, rel: '', edge: '' }))}">Show all relation types</a></div>`;
    const markup = `<section class="plot-frame" aria-label="Relationship neighborhood"><div class="plot-caption"><strong>${escape(selected.title)}</strong><span>${drawn} of ${edges.length} edges · ${shown.length} of ${groups.size} connected records</span></div>${plot}<footer class="plot-footer"><span><span class="legend-line"></span>Arrow follows the recorded direction</span><span><span class="legend-line dashed"></span>Challenge or contrast</span>${edges.length ? '<div class="plot-zoom" role="group" aria-label="Plot zoom"><button data-zoom="in" aria-label="Zoom in on map"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg></button><button data-zoom="out" aria-label="Zoom out of map"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg></button><button data-zoom="reset" aria-label="Reset map zoom"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9V5h4m6 0h4v4m0 6v4h-4M9 19H5v-4"/></svg></button></div>' : ''}</footer>${controls}</section><p class="visual-note">Every line is a recorded typed relationship, not a similarity score. The evidence pane lists all ${edges.length} matching edges.</p>`;
    return { markup, counts: { drawn, matching: edges.length, shownNeighbors: shown.length, neighbors: groups.size, batches: batches.length, batch: batchIndex }, announcement: `${selected.title}. Showing ${drawn} of ${edges.length} recorded relationships.` };
  }

  function matrix({ atlas, selectedId, relation = 'all', params = {} }, href) {
    const byId = new Map(atlas.pages.map(page => [page.id, page]));
    const guides = guideIds.filter(id => byId.has(id));
    const records = [...atlas.pages].sort((a, b) => typeOrder(a) - typeOrder(b) || a.title.localeCompare(b.title));
    const filtered = atlas.edges.map((edge, index) => ({ ...edge, index })).filter(edge => relation === 'all' || edge.type === relation);
    const cells = new Map();
    for (const edge of filtered) {
      for (const guide of guides) {
        if (edge.source !== guide && edge.target !== guide) continue;
        const record = edge.source === guide ? edge.target : edge.source;
        const key = `${record}\t${guide}`;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(edge);
      }
    }
    const activeTopic = guides.includes(params.matrix) ? params.matrix : null;
    const cellEdges = activeTopic ? cells.get(`${selectedId}\t${activeTopic}`) || [] : [];
    const detail = activeTopic ? `<section class="matrix-detail" aria-label="Selected matrix cell"><h3>${escape(byId.get(selectedId)?.title)} and ${escape(byId.get(activeTopic).title)}</h3><p>${cellEdges.length} recorded ${cellEdges.length === 1 ? 'edge' : 'edges'} in this cell. Direction is shown in each record.</p><ul>${cellEdges.map(edge => `<li><a href="${escape(href('map', selectedId, { ...params, edge: edge.index }))}" data-cell-edge="${edge.index}"><span>${escape(byId.get(edge.source).title)}</span><strong>${escape(edge.type.replaceAll('-', ' '))}</strong><span>${escape(byId.get(edge.target).title)}</span></a></li>`).join('')}</ul></section>` : '';
    const rows = records.map(page => `<tr${page.id === selectedId ? ' class="selected-row"' : ''}><th scope="row"><a href="${escape(href('map', page.id, { ...params, edge: '', matrix: '' }))}" data-matrix-record="${escape(page.id)}">${escape(page.title)}</a><span>${escape(label(page.type))}${page.status === 'upcoming' ? ' · Upcoming, not evidence' : ''}</span></th>${guides.map(guide => {
      const matches = cells.get(`${page.id}\t${guide}`) || [];
      const indices = matches.map(edge => edge.index).join(',');
      return `<td>${matches.length ? `<a class="matrix-cell${page.id === selectedId && activeTopic === guide ? ' active' : ''}" data-matrix-row="${escape(page.id)}" data-matrix-topic="${guide}" data-edge-indices="${indices}" href="${escape(href('map', page.id, { ...params, matrix: guide, edge: '' }))}" aria-label="${escape(page.title)} and ${escape(byId.get(guide).title)}, ${matches.length} recorded ${matches.length === 1 ? 'edge' : 'edges'}">${matches.length}</a>` : '<span class="matrix-zero">0</span>'}</td>`;
    }).join('')}</tr>`).join('');
    const markup = `${detail}<div class="matrix-scroll" role="region" aria-label="Scrollable relationship matrix" tabindex="0"><table class="relationship-matrix"><caption>Recorded connections to the six design guides. A cell counts edges in either direction. Zero means no matching recorded edge.</caption><thead><tr><th scope="col">Research record</th>${guides.map(id => `<th scope="col"><a href="${escape(href('map', id, { ...params, edge: '', matrix: '' }))}" title="${escape(byId.get(id).title)}">${guideLabels[guideIds.indexOf(id)]}</a></th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div><p class="visual-note">${records.length} real records. Counts are not evidence strength. One edge may appear in more than one guide column.</p>`;
    return { markup, counts: { rows: records.length, columns: guides.length, activeCell: cellEdges.length }, announcement: `Relationship matrix. ${records.length} records and ${guides.length} design guides.` };
  }

  function chronology({ pages, params = {}, evidenceLabel, availabilityLabel, badges, highlighted, excerpt }, href) {
    const groups = new Map();
    for (const page of pages) {
      const valid = page.date && /^\d{4}-\d{2}-\d{2}/.test(page.date) && dateLabel(page.date) !== 'Undated';
      const key = valid ? page.date.slice(0, 7) : 'undated';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(page);
    }
    const monthLabel = key => key === 'undated' ? 'Undated records' : new Date(key + '-01T12:00:00Z').toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    const max = Math.max(1, ...[...groups.values()].map(items => items.length));
    const overview = `<div class="timeline-overview" role="group" aria-label="Jump to a month">${[...groups].map(([key, items]) => `<button data-scroll-section="month-${key}" aria-label="${escape(monthLabel(key))}, ${items.length} records"><span class="month-bar" style="--month-fill:${items.length / max * 100}%"></span><span>${escape(key === 'undated' ? 'No date' : key.slice(2))}</span><strong>${items.length}</strong></button>`).join('')}</div>`;
    const sections = [...groups].map(([key, items]) => `<section class="chronology-month" id="month-${key}"><h3>${escape(monthLabel(key))}<span>${items.length} ${items.length === 1 ? 'record' : 'records'}</span></h3><ol>${items.map(page => `<li class="chronology-row"><time class="record-date" datetime="${escape(page.date || '')}">${escape(page.date ? new Date(page.date.slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }) : 'No date')}</time><div class="record-text"><a class="archive-title" href="${escape(href('page', page.id))}">${highlighted(page.title, params.q || '')}</a><p class="archive-description">${highlighted(excerpt(page, params.q || ''), params.q || '')}</p><span class="archive-kind">${escape(label(page.kind || page.type))}${page.number ? ' · ' + escape(page.number) : ''}</span></div><div class="record-evidence"><span class="badge${page.status === 'upcoming' ? ' badge-upcoming' : page.status === 'evidence-gap' ? ' badge-gap' : ''}">${escape(page.status === 'upcoming' ? 'Upcoming' : evidenceLabel(page))}</span>${availabilityLabel(page) ? `<span class="availability-label">${escape(availabilityLabel(page))}</span>` : ''}</div></li>`).join('')}</ol></section>`).join('');
    return { markup: overview + '<div class="chronology">' + sections + '</div><p class="visual-note">Position shows date order, not elapsed time. Upcoming records remain in the index but are not evidence.</p>', counts: { records: pages.length, months: groups.size }, announcement: `${pages.length} records in dated groups.` };
  }

  function coverage({ atlas, compact = false }, href) {
    const ledger = atlas.meta.coverage || {};
    const total = Number.isInteger(ledger.total) ? ledger.total : null;
    const rows = [['Captured transcripts', ledger.transcripts], ['Reviewed records', ledger.reviewed]];
    const measures = rows.map(([name, count]) => {
      const reported = Number.isInteger(count) && total !== null && total > 0;
      return `<div class="coverage-measure"><div><span>${name}</span><strong>${reported ? `${count}<span> / ${total}</span>` : 'Not reported'}</strong></div>${reported ? `<div class="coverage-track" role="img" aria-label="${count} of ${total} catalog records, ${name.toLowerCase()}"><span style="--coverage-fill:${Math.min(count / total, 1) * 100}%"></span></div>` : ''}</div>`;
    }).join('');
    const gaps = Array.isArray(ledger.gaps) ? ledger.gaps : [];
    const markup = `<div class="coverage-visual">${measures}<dl class="coverage-other"><div><dt>Unavailable recordings</dt><dd>${Array.isArray(ledger.gaps) ? gaps.length : 'Not reported'}</dd></div><div><dt>Upcoming records</dt><dd>${Number.isInteger(ledger.upcoming) ? ledger.upcoming : 'Not reported'}</dd></div></dl><p>A transcript may be partial. These are record-level counts, not recording completeness.</p>${compact ? `<a href="${escape(href('archive', '', { availability: 'missing', type: 'archive' }))}">Inspect recording gaps</a>` : `<ul class="coverage-gap-list">${gaps.map(id => { const page = atlas.pages.find(page => page.id === id); return `<li><a href="${escape(href('page', id))}">${escape(page?.title || id)}</a></li>`; }).join('')}</ul>`}</div>`;
    return { markup, counts: { total, transcripts: ledger.transcripts ?? null, reviewed: ledger.reviewed ?? null, unavailable: Array.isArray(ledger.gaps) ? gaps.length : null, upcoming: ledger.upcoming ?? null } };
  }

  const renderers = { neighborhood, matrix, chronology, coverage };
  window.AtlasVisuals = Object.freeze({ render(kind, input, href) { if (!renderers[kind]) throw new Error('Unknown visualization ' + kind); return renderers[kind](input, href); } });
})();
