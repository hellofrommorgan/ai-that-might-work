import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const root = '/Users/morgan/Developer/ai-that-might-work';
const dist = path.join(root, 'dist');
const output = path.join(root, 'audit/redesign/baseline');
const reportPath = path.join(output, 'evidence.json');
const scratch = '/Users/morgan/.hermes/cache/scratch';
process.env.TMPDIR = scratch;
const { chromium } = createRequire(import.meta.url)('/Users/morgan/.hermes/hermes-agent/node_modules/playwright');
const origin = 'http://127.0.0.1:4173';
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const assets = ['index.html', 'app.js', 'style.css', 'atlas.json'];
const initialHashes = Object.fromEntries(await Promise.all(assets.map(async name => [name, digest(await fs.readFile(path.join(dist, name)))])));
const atlas = JSON.parse(await fs.readFile(path.join(dist, 'atlas.json'), 'utf8'));
const catalog = atlas.pages.filter(p => p.type === 'episode' || Boolean(p.date && p.evidence_level));
const pageById = new Map(atlas.pages.map(p => [p.id, p]));
const gaps = atlas.pages.filter(p => p.status === 'evidence-gap');
const gap = gaps.find(p => p.id === 'aitw-059') || gaps[0];
const countBy = (items, field) => Object.fromEntries([...new Set(items.map(p => p[field] || 'unset'))].sort().map(v => [v, items.filter(p => (p[field] || 'unset') === v).length]));
const report = {
  baseURL: origin,
  startedAt: new Date().toISOString(),
  throughputCheckpoint: 'n/a, read-only investigation',
  overview: 'Rendered baseline of the existing built atlas. App and research content are read-only.',
  browser: {},
  data: {
    pages: atlas.pages.length,
    uniquePageIDs: pageById.size,
    edges: atlas.edges.length,
    catalog: catalog.length,
    pageTypes: countBy(atlas.pages, 'type'),
    catalogKinds: countBy(catalog, 'kind'),
    statuses: countBy(atlas.pages, 'status'),
    catalogStatuses: countBy(catalog, 'status'),
    transcripts: catalog.filter(p => (p.evidence_level || '').includes('transcript')).length,
    upcoming: catalog.filter(p => p.status === 'upcoming').length,
    statusEvidenceGaps: gaps.map(p => p.id),
    coverage: atlas.meta.coverage,
    relationshipTypes: countBy(atlas.edges, 'type'),
    invalidEdgeEndpoints: atlas.edges.filter(e => !pageById.has(e.source) || !pageById.has(e.target)),
    assetHashes: initialHashes
  },
  routeContracts: {
    map: '#/map/{encoded-page-id}?rel={relationship-type}&display=list&edge={atlas-edge-index}',
    archive: '#/archive?q={query}&type={collection}&status={status}&evidence={evidence}&topic={design-route-id}&sort={newest|oldest|title}',
    reader: '#/page/{encoded-page-id}',
    evidenceGaps: '#/archive?status=evidence-gap&type=all',
    capturedSource: './source/{segment-encoded-source-path}',
    defaults: 'Empty hash opens Autonomous agents. Default archive is the complete catalog. Search defaults to all research pages.'
  },
  selectors: {
    ready: '#main-content[aria-busy="false"]',
    main: '#main-content',
    announcer: '#announcer',
    search: '#search',
    searchForm: '#search-form',
    skip: '.skip-link',
    navigation: '[data-view], [data-route]',
    map: '#graph',
    station: '[data-node]',
    graphEdge: '[data-graph-edge]',
    relationshipFilter: '#relationship-filter',
    presentation: '[data-display]',
    zoom: '[data-zoom]',
    stationList: '.station-list a',
    inspector: '#inspector',
    relationship: '.relationship-button[data-edge]',
    evidence: '.edge-evidence',
    archiveRow: '.archive-title',
    archiveCount: '#archive-count',
    gapCount: '#gap-count',
    filter: '#filter-{type|status|evidence|topic|sort}',
    resultSummary: '.result-summary',
    emptyState: '.empty-state',
    readerTitle: '.reader-header h2',
    readerBody: '#reader-content',
    sources: '.reader-end .source-links a',
    backlinks: '.backlink-list a'
  },
  checks: [],
  screenshots: [],
  testedRoutes: [],
  consoleErrors: [],
  pageErrors: [],
  failedRequests: [],
  httpErrors: [],
  risks: [],
  resources: {
    createdFiles: [path.join(output, 'capture-baseline.mjs'), reportPath, path.join(root, 'audit/redesign/baseline.json')],
    browserProfiles: 'Playwright temporary isolated profiles. Removed by browser.close().',
    serversCreated: [],
    existingServerPID: 78075,
    existingServerLeftRunning: true,
    scratchDirectory: scratch
  },
  principlesApplied: [
    { name: 'Prove It Works', choice: 'Assertions and screenshots inspect the actual Chrome-rendered built assets.' },
    { name: 'Model the Domain', choice: 'Checks and artifact records use one structured report keyed by viewport and named behavior.' }
  ],
  notes: [
    'Reuses behavior assertions and selectors from scripts/verify-browser.mjs without editing it.',
    'External original-source websites are not crawled. Actual captured-source links are opened and local source bytes are checked.',
    'Native select changes use Playwright selectOption. Keyboard Tab focus is tested separately.'
  ]
};
await fs.mkdir(output, { recursive: true });
let browser;
let viewportName = '';
let currentCheck = '';
let useDiskFulfillment = false;
try {
  const response = await fetch(origin + '/', { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  report.server = { reachable: true, status: response.status };
} catch (error) {
  useDiskFulfillment = true;
  report.server = { reachable: false, error: error.message, cause: error.cause?.message, fallback: 'Playwright fulfills same-origin requests with unchanged dist files. No server was started or modified.' };
  report.risks.push({ category: 'environment', message: 'Existing PID 78075 listens on port 4173 but closes HTTP connections without a response. Screenshots and assertions render exact dist files through read-only Playwright route fulfillment, not the broken server.' });
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ensure = (condition, message) => { if (!condition) throw new Error(message); };
const hash = page => new URL(page.url()).hash;
const settled = async page => {
  await page.waitForFunction(() => document.querySelector('#main-content')?.getAttribute('aria-busy') === 'false');
  await page.waitForTimeout(70);
};
const route = async (page, fragment) => {
  const url = origin + '/' + fragment;
  report.testedRoutes.push({ viewport: viewportName, url });
  await page.goto(url);
  await settled(page);
};
const rows = async page => {
  await settled(page);
  return page.locator('.archive-title').evaluateAll(links => links.map(a => decodeURIComponent(a.getAttribute('href').split('?')[0].split('/')[2])));
};
const assertRows = async (page, expected) => {
  const actual = await rows(page);
  ensure(same(actual.toSorted(), expected.map(p => p.id).toSorted()), `Expected ${expected.length} records, got ${actual.length} or different IDs.`);
  const summary = await page.locator('.result-summary').innerText();
  ensure(summary.startsWith(`${expected.length} record`), `Summary differs from row count. ${summary}`);
  return { count: actual.length, summary };
};
const dimensions = async page => page.evaluate(() => ({ viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth, body: document.body.scrollWidth }));
const shot = async (page, name, extra = {}) => {
  const file = path.join(output, `${viewportName}-${name}.png`);
  await page.screenshot({ path: file, animations: 'disabled' });
  report.screenshots.push({ path: file, viewport: viewportName, url: page.url(), width: page.viewportSize().width, height: page.viewportSize().height, scrollY: await page.evaluate(() => scrollY), ...extra });
  report.resources.createdFiles.push(file);
  return file;
};
const check = async (page, name, run) => {
  currentCheck = name;
  try { report.checks.push({ viewport: viewportName, name, passed: true, ...await run() }); }
  catch (error) {
    let screenshot;
    try { screenshot = await shot(page, `failure-${report.checks.filter(c => !c.passed).length + 1}`, { primary: false }); } catch {}
    report.checks.push({ viewport: viewportName, name, passed: false, message: error.message, url: page.url(), screenshot });
  }
  await fs.writeFile(reportPath, JSON.stringify(report, null, 2) + '\n');
};
const contentTypes = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.txt': 'text/plain', '.md': 'text/plain' };
try {
  browser = await chromium.launch({ headless: true, executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  report.browser = { name: 'Google Chrome', version: browser.version(), headless: true, isolatedProfile: true, transport: 'Playwright launch pipe', requestTransport: useDiskFulfillment ? 'Unchanged dist files fulfilled at the original local HTTP origin' : 'Existing HTTP server' };
  for (const [name, viewport] of [['desktop', { width: 1440, height: 1000 }], ['mobile', { width: 375, height: 812 }]]) {
    viewportName = name;
    const context = await browser.newContext({ viewport, deviceScaleFactor: 1, reducedMotion: 'reduce', acceptDownloads: true });
    if (useDiskFulfillment) await context.route(origin + '/**', async intercepted => {
      const requestPath = decodeURIComponent(new URL(intercepted.request().url()).pathname);
      const candidate = path.resolve(dist, '.' + requestPath);
      if (candidate !== dist && !candidate.startsWith(dist + path.sep)) return intercepted.fulfill({ status: 403, body: 'Outside build directory' });
      try {
        const stat = await fs.stat(candidate);
        const target = stat.isDirectory() ? path.join(candidate, 'index.html') : candidate;
        await intercepted.fulfill({ status: 200, body: await fs.readFile(target), contentType: contentTypes[path.extname(target)] || 'application/octet-stream' });
      } catch { await intercepted.fulfill({ status: 404, body: 'Not found' }); }
    });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    const event = data => ({ viewport: name, check: currentCheck, url: page.url(), ...data });
    page.on('console', msg => { if (msg.type() === 'error') report.consoleErrors.push(event({ text: msg.text() })); });
    page.on('pageerror', error => report.pageErrors.push(event({ message: error.message })));
    page.on('requestfailed', request => report.failedRequests.push(event({ requestURL: request.url(), error: request.failure()?.errorText })));
    page.on('response', response => { if (response.status() >= 400) report.httpErrors.push(event({ responseURL: response.url(), status: response.status() })); });

    await check(page, 'Primary rendered baseline screenshots', async () => {
      const captures = [
        ['map', '#/map/autonomous-agents', 'Evidence map'],
        ['archive', '#/archive', 'Episode archive'],
        ['reader-canonical', '#/page/autonomous-agents', 'Autonomous agents'],
        ['reader-evidence-gap', '#/page/' + encodeURIComponent(gap.id), gap.title]
      ];
      for (const [label, fragment, title] of captures) {
        await route(page, fragment);
        ensure(await page.locator('#main-content h2').first().innerText() === title, `Baseline ${label} rendered a different title.`);
        if (name === 'mobile') {
          await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
          if (label === 'map') await shot(page, 'home-entry', { primary: false, description: 'Top-of-document mobile navigation.' });
          await page.evaluate(() => window.scrollTo({ top: document.querySelector('#main-content').getBoundingClientRect().top + scrollY, behavior: 'instant' }));
        } else await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        const size = await dimensions(page);
        ensure(size.document === viewport.width, `Baseline ${label} overflows the document. ${JSON.stringify(size)}`);
        await shot(page, label, { primary: true, title, dimensions: size });
      }
      return { captures: 4, evidenceGapID: gap.id };
    });

    await check(page, 'Initial graph, station pointer and keyboard selection', async () => {
      await route(page, '');
      ensure(await page.locator('#archive-count').innerText() === String(catalog.length), 'Catalog nav count differs from source data.');
      ensure(await page.locator('#gap-count').innerText() === String(gaps.length), 'Gap nav count differs from source data.');
      ensure(await page.locator('#inspector h2').innerText() === 'Autonomous agents', 'Default map selection differs.');
      const nodes = await page.locator('[data-node]').count();
      const edges = await page.locator('[data-graph-edge]').count();
      ensure(nodes > 6 && edges > 0, 'Graph has no real stations or relationships.');
      await page.locator('[data-node="durable-agents"]').click();
      await page.waitForFunction(() => location.hash.startsWith('#/map/durable-agents'));
      await settled(page);
      ensure(await page.locator('#inspector h2').innerText() === 'Durable agents', 'Pointer selection did not update inspector.');
      await page.locator('[data-node="mcp"]').focus();
      await page.keyboard.press('Enter');
      await page.waitForFunction(() => location.hash.startsWith('#/map/mcp'));
      await settled(page);
      ensure(await page.locator('[data-node="mcp"]').getAttribute('aria-pressed') === 'true', 'Keyboard selected station lacks pressed state.');
      const active = await page.evaluate(() => ({ node: document.activeElement.dataset.node, visible: document.activeElement.matches(':focus-visible'), stroke: getComputedStyle(document.activeElement.querySelector('.station-focus')).stroke }));
      ensure(active.node === 'mcp' && active.visible && active.stroke !== 'rgba(0, 0, 0, 0)', 'Keyboard station focus is not visible or retained.');
      await page.locator('[data-node="autonomous-agents"]').focus();
      await page.keyboard.press('Space');
      await page.waitForFunction(() => location.hash.startsWith('#/map/autonomous-agents'));
      await settled(page);
      ensure(await page.locator('[data-node="autonomous-agents"]').getAttribute('aria-pressed') === 'true', 'Space did not select a station.');
      return { nodes, edges, active, spaceSelects: true };
    });

    await check(page, 'Map zoom reverses and resets its viewBox', async () => {
      await route(page, '#/map/autonomous-agents');
      const initial = await page.locator('#graph').getAttribute('viewBox');
      await page.getByRole('button', { name: 'Zoom in on map', exact: true }).click();
      const zoomed = await page.locator('#graph').getAttribute('viewBox');
      ensure(initial !== zoomed, 'Zoom did not change viewBox.');
      await page.getByRole('button', { name: 'Zoom out of map', exact: true }).click();
      ensure(await page.locator('#graph').getAttribute('viewBox') === initial, 'Zoom out did not reverse zoom in.');
      await page.getByRole('button', { name: 'Zoom in on map', exact: true }).click();
      await page.getByRole('button', { name: 'Reset map zoom', exact: true }).click();
      ensure(await page.locator('#graph').getAttribute('viewBox') === initial, 'Reset did not restore viewBox.');
      return { initial, zoomed };
    });

    await check(page, 'Every relationship type filters actual atlas edges', async () => {
      const counts = {};
      for (const type of Object.keys(countBy(atlas.edges, 'type'))) {
        await route(page, '#/map/autonomous-agents');
        await page.locator('#relationship-filter').selectOption(type);
        await page.waitForFunction(type => location.hash.includes(`rel=${type}`), type);
        await settled(page);
        const indices = await page.locator('[data-graph-edge]').evaluateAll(nodes => nodes.map(n => Number(n.dataset.graphEdge)));
        ensure(indices.every(i => atlas.edges[i].type === type), `Relationship filter ${type} shows another type.`);
        counts[type] = indices.length;
      }
      return { visibleEdgesByFilter: counts };
    });

    await check(page, 'Graph line pointer selection exposes typed source evidence', async () => {
      await route(page, '#/map/autonomous-agents?rel=challenges');
      const target = page.locator('[data-graph-edge]').first();
      const index = Number(await target.getAttribute('data-graph-edge'));
      await page.locator('#graph').scrollIntoViewIfNeeded();
      const point = await target.evaluate(el => {
        const p = el.getPointAtLength(el.getTotalLength() * 0.43);
        const screen = new DOMPoint(p.x, p.y).matrixTransform(el.getScreenCTM());
        return { x: screen.x, y: screen.y };
      });
      await page.mouse.click(point.x, point.y);
      await page.waitForSelector('.edge-evidence');
      ensure(Number(new URLSearchParams(hash(page).split('?')[1]).get('edge')) === index, 'Pointer selected a different graph edge.');
      ensure((await page.locator('.edge-evidence').innerText()).includes(atlas.edges[index].evidence), 'Evidence text differs from selected atlas edge.');
      if (name === 'mobile') await page.locator('#inspector').scrollIntoViewIfNeeded();
      await shot(page, 'edge-evidence', { primary: false });
      return { index, source: atlas.edges[index].source, target: atlas.edges[index].target, type: atlas.edges[index].type, evidence: atlas.edges[index].evidence };
    });

    await check(page, 'Inspector relationship evidence survives reload and resets scroll', async () => {
      await route(page, '#/map/autonomous-agents');
      await page.locator('#inspector').hover();
      await page.mouse.wheel(0, 600);
      await page.waitForTimeout(120);
      const before = await page.locator('#inspector').evaluate(el => el.scrollTop);
      const button = page.locator('.relationship-button').first();
      const index = Number(await button.getAttribute('data-edge'));
      await button.click();
      await settled(page);
      ensure(await page.locator(`.relationship-button[data-edge="${index}"]`).getAttribute('aria-expanded') === 'true', 'Selected relationship is not expanded.');
      const after = await page.locator('#inspector').evaluate(el => el.scrollTop);
      ensure(after === 0, 'Inspector retains stale scroll position.');
      const beforeHash = hash(page);
      await page.reload();
      await settled(page);
      ensure(hash(page) === beforeHash, 'Edge deep link differs after reload.');
      ensure((await page.locator('.edge-evidence').innerText()).includes(atlas.edges[index].evidence), 'Selected edge evidence lost after reload.');
      return { index, deepLink: beforeHash, inspectorScrollBefore: before, inspectorScrollAfter: after };
    });

    await check(page, 'Station list selection preserves list mode and relationship filter', async () => {
      await route(page, '#/map/autonomous-agents?rel=supports');
      await page.getByRole('button', { name: 'Station list', exact: true }).click();
      await settled(page);
      const count = await page.locator('.station-list li').count();
      const target = page.locator('.station-list a').nth(1);
      const destination = await target.getAttribute('href');
      await target.click();
      await settled(page);
      const params = new URLSearchParams(hash(page).split('?')[1]);
      ensure(params.get('display') === 'list' && params.get('rel') === 'supports', 'Station selection dropped presentation or relationship filter.');
      ensure(await page.locator('[data-display="list"]').getAttribute('aria-pressed') === 'true', 'List selection returned to spatial graph.');
      await shot(page, 'station-list', { primary: false });
      return { count, destination, hash: hash(page) };
    });

    await check(page, 'Archive is complete, unique, and filters equal source-record sets', async () => {
      await route(page, '#/archive');
      await assertRows(page, catalog);
      ensure(new Set(await rows(page)).size === catalog.length, 'Archive duplicate IDs.');
      const routeIDs = ['autonomous-agents', 'software-factories', 'mcp', 'durable-agents', 'observability', 'evals'];
      const filters = [
        ['type', 'episode', catalog.filter(p => p.type === 'episode' && (!p.kind || p.kind === 'episode'))],
        ['type', 'workshop', catalog.filter(p => p.kind === 'workshop')],
        ['type', 'supplement', catalog.filter(p => p.kind === 'supplement')],
        ['type', 'design', atlas.pages.filter(p => p.type === 'design')],
        ['type', 'concept', atlas.pages.filter(p => p.type === 'concept')],
        ['status', 'historical', catalog.filter(p => p.status === 'historical')],
        ['status', 'upcoming', catalog.filter(p => p.status === 'upcoming')],
        ['status', 'evidence-gap', catalog.filter(p => p.status === 'evidence-gap')],
        ['evidence', 'transcript', catalog.filter(p => (p.evidence_level || '').includes('transcript'))],
        ['evidence', 'notes', catalog.filter(p => (p.evidence_level || '').includes('notes'))],
        ['evidence', 'metadata-only', catalog.filter(p => p.evidence_level === 'metadata-only')],
        ...routeIDs.map(id => ['topic', id, catalog.filter(p => p.tags?.includes(id) || p.id === id)])
      ];
      const results = [];
      for (const [key, value, expected] of filters) {
        await route(page, '#/archive');
        await page.locator(`#filter-${key}`).selectOption(value);
        await page.waitForFunction(({ key, value }) => location.hash.includes(`${key}=${value}`), { key, value });
        results.push({ filter: key, value, count: (await assertRows(page, expected)).count });
      }
      await route(page, '#/archive?status=upcoming&topic=evals');
      const combined = await assertRows(page, catalog.filter(p => p.status === 'upcoming' && p.tags?.includes('evals')));
      await page.getByRole('button', { name: 'Reset filters', exact: true }).click();
      await page.waitForFunction(() => location.hash === '#/archive');
      await assertRows(page, catalog);
      return { catalogRows: catalog.length, filters: results, combinedCount: combined.count };
    });

    await check(page, 'Evidence gaps navigation preserves all research scope and disclosures', async () => {
      await route(page, '#/archive');
      await page.locator('[data-view="gaps"]').click();
      await settled(page);
      ensure(hash(page) === '#/archive?status=evidence-gap&type=all', 'Gap navigation changed scope or status.');
      await assertRows(page, gaps);
      ensure(await page.locator('[data-view="gaps"]').getAttribute('aria-current') === 'page', 'Gap navigation is not marked current.');
      if (name === 'mobile') await page.evaluate(() => window.scrollTo({ top: document.querySelector('#main-content').getBoundingClientRect().top + scrollY, behavior: 'instant' }));
      await shot(page, 'gaps-archive', { primary: false });
      return { statusGapRows: gaps.length, coverageGapIDs: atlas.meta.coverage.gaps.length, hash: hash(page) };
    });

    await check(page, 'Archive ordering and filtered URL survive reload', async () => {
      await route(page, '#/archive');
      await page.locator('#filter-sort').selectOption('oldest');
      await settled(page);
      const oldest = await rows(page);
      const dates = oldest.map(id => pageById.get(id).date || pageById.get(id).updated);
      ensure(dates.every((d, i) => !i || d >= dates[i - 1]), 'Oldest chronology is wrong.');
      await page.locator('#filter-sort').selectOption('title');
      await settled(page);
      const titles = (await rows(page)).map(id => pageById.get(id).title);
      ensure(titles.every((t, i) => !i || titles[i - 1].localeCompare(t) <= 0), 'Title order is wrong.');
      await route(page, '#/archive?type=workshop&sort=oldest');
      await page.reload();
      await settled(page);
      await assertRows(page, catalog.filter(p => p.kind === 'workshop'));
      ensure(await page.locator('#filter-type').inputValue() === 'workshop', 'Reload lost collection filter.');
      return { oldestFirst: oldest[0], filteredHash: hash(page) };
    });

    await check(page, 'Full-text search, slash focus, escaped no-results, and Escape reset', async () => {
      await route(page, '#/map/autonomous-agents');
      await page.keyboard.press('/');
      ensure(await page.locator('#search').evaluate(el => el === document.activeElement), 'Slash did not focus search.');
      const query = 'cumulative budgets';
      const expectedIDs = await page.evaluate(({ pages, query }) => {
        const parser = new DOMParser();
        return pages.filter(p => [p.title, p.summary, (parser.parseFromString(p.html || '', 'text/html').body.textContent || '').replace(/\s+/g, ' ').trim(), ...(p.tags || []), ...(p.sources || []).map(s => [s.path, s.note].filter(Boolean).join(' '))].join(' ').toLowerCase().includes(query)).map(p => p.id);
      }, { pages: atlas.pages, query });
      await page.locator('#search').fill(query);
      await page.waitForFunction(() => location.hash.includes('q=cumulative+budgets'));
      ensure(same((await rows(page)).toSorted(), expectedIDs.toSorted()), 'Search result IDs differ from indexed rendered text.');
      if (name === 'mobile') await page.locator('#main-content').scrollIntoViewIfNeeded();
      await shot(page, 'search', { primary: false });
      await page.locator('#search').fill('<img src=x onerror=alert(1)>');
      await page.waitForFunction(() => location.hash.includes('q=%3Cimg'));
      await settled(page);
      ensure(await page.locator('.empty-state').count() === 1, 'No-results state missing.');
      ensure(await page.locator('#main-content img').count() === 0, 'Query inserted markup.');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => location.hash === '#/archive');
      await assertRows(page, catalog);
      return { query, matchingIDs: expectedIDs, escapedQuery: true, escapeResets: true };
    });

    await check(page, 'Reader wikilinks, backlinks, original-source attributes, and captured file popup', async () => {
      await route(page, '#/page/autonomous-agents');
      ensure((await page.locator('#reader-content').innerText()).length > 100, 'Reader is empty.');
      const source = page.locator('.reader-end .source-links a').filter({ hasText: 'Captured file' }).first();
      const capturedHref = await source.getAttribute('href');
      const popupPromise = context.waitForEvent('page');
      await source.click();
      const popup = await popupPromise;
      await popup.waitForLoadState('domcontentloaded');
      ensure(popup.url().includes('/source/'), 'Captured link did not open source file.');
      ensure((await popup.locator('body').innerText()).length > 100, 'Captured source file is empty.');
      const sourceURL = popup.url();
      await popup.close();
      const originalLinks = await page.locator('.reader-end .source-links a').filter({ hasText: 'Original source' }).evaluateAll(links => links.map(a => ({ href: a.href, target: a.target, rel: a.rel })));
      ensure(originalLinks.every(a => /^https?:/.test(a.href) && a.target === '_blank' && a.rel.includes('noopener') && a.rel.includes('noreferrer')), 'Original source links lack safe external target attributes.');
      const wiki = page.locator('#reader-content a[href^="#/page/"]:not([href="#/page/autonomous-agents"])').first();
      const wikiHref = await wiki.getAttribute('href');
      await wiki.click();
      await settled(page);
      const id = decodeURIComponent(hash(page).split('?')[0].split('/')[2]);
      ensure(await page.locator('.reader-header h2').innerText() === pageById.get(id).title, 'Wikilink destination title mismatch.');
      await page.reload();
      await settled(page);
      ensure(hash(page) === wikiHref, 'Reader deep link lost after reload.');
      const backlink = page.locator('.backlink-list a').first();
      const backlinkHref = await backlink.getAttribute('href');
      await backlink.click();
      await settled(page);
      ensure(hash(page) === backlinkHref, 'Backlink did not navigate.');
      return { capturedHref, sourceURL, originalSourceLinks: originalLinks.length, wikilink: wikiHref, backlink: backlinkHref, popupClosed: true };
    });

    await check(page, 'Browser back and forward restore archive and reader', async () => {
      await route(page, '#/archive');
      const link = page.locator('.archive-title').first();
      const destination = await link.getAttribute('href');
      await link.click();
      await settled(page);
      ensure(hash(page) === destination, 'Archive link did not navigate.');
      await page.goBack();
      await settled(page);
      ensure(hash(page) === '#/archive', 'Back did not restore archive URL.');
      await assertRows(page, catalog);
      await page.goForward();
      await settled(page);
      ensure(hash(page) === destination && await page.locator('.reader-header').count() === 1, 'Forward did not restore reader.');
      return { destination, restoredArchiveCount: catalog.length };
    });

    await check(page, 'Unknown and malformed page routes recover without crashing', async () => {
      await route(page, '#/page/not-a-real-atlas-page');
      ensure((await page.locator('.empty-state h3').innerText()).includes('not in the atlas'), 'Unknown page recovery state missing.');
      await page.locator('.empty-state a').click();
      await settled(page);
      await assertRows(page, catalog);
      await route(page, '#/page/%E0%A4%A');
      ensure(await page.locator('.empty-state').count() === 1, 'Malformed identifier is not handled.');
      return { recoveredCount: catalog.length, malformedHandled: true };
    });

    await check(page, 'Keyboard filter focus stays visible after rerender', async () => {
      await route(page, '#/archive');
      await page.locator('#filter-status').focus();
      await page.keyboard.press('Shift+Tab');
      await page.keyboard.press('Tab');
      ensure(await page.locator('#filter-status').evaluate(el => el === document.activeElement), 'Tab did not return to status filter.');
      await page.locator('#filter-status').selectOption('historical');
      await settled(page);
      const active = await page.evaluate(() => ({ id: document.activeElement.id, visible: document.activeElement.matches(':focus-visible'), outline: getComputedStyle(document.activeElement).outlineStyle }));
      ensure(active.id === 'filter-status' && active.visible && active.outline !== 'none', 'Filter focus is lost or invisible.');
      return { active };
    });

    await check(page, 'Skip link focuses main without changing a reader deep link', async () => {
      await page.goto('about:blank');
      await route(page, '#/page/mcp');
      await page.keyboard.press('Tab');
      ensure(await page.locator('.skip-link').evaluate(el => el === document.activeElement), 'First Tab did not reach skip link.');
      await page.keyboard.press('Enter');
      await settled(page);
      const active = await page.evaluate(() => document.activeElement.id);
      ensure(active === 'main-content', 'Skip link did not focus main.');
      ensure(hash(page) === '#/page/mcp' && await page.locator('.reader-header h2').innerText() === 'MCP design guide', 'Skip link changed reader route.');
      return { active, preservedRoute: hash(page) };
    });

    if (name === 'mobile') await check(page, 'Mobile horizontal map scroll stays inside its frame', async () => {
      await route(page, '#/map/autonomous-agents');
      await page.evaluate(() => window.scrollTo({ top: document.querySelector('#main-content').getBoundingClientRect().top + scrollY, behavior: 'instant' }));
      const frame = page.locator('.graph-scroll');
      const before = await frame.evaluate(el => ({ left: el.scrollLeft, width: el.clientWidth, total: el.scrollWidth }));
      await frame.hover();
      await page.mouse.wheel(500, 0);
      await page.waitForTimeout(150);
      const after = await frame.evaluate(el => ({ left: el.scrollLeft, width: el.clientWidth, total: el.scrollWidth }));
      ensure(after.left > before.left && after.total > after.width, 'Map horizontal wheel scroll did not move.');
      const size = await dimensions(page);
      ensure(size.document === viewport.width, 'Map scroll overflows the document.');
      await shot(page, 'map-scrolled', { primary: false });
      return { before, after, dimensions: size };
    });

    await check(page, 'Every reader renders its real title without overflow or invalid internal targets', async () => {
      const overflowPages = [];
      const invalidLinks = [];
      let tables = 0;
      let codeBlocks = 0;
      for (const item of atlas.pages) {
        await route(page, '#/page/' + encodeURIComponent(item.id));
        ensure(await page.locator('.reader-header h2').innerText() === item.title, 'Reader title differs for ' + item.id);
        const size = await dimensions(page);
        if (size.document > viewport.width) overflowPages.push({ id: item.id, ...size });
        const links = await page.locator('#reader-content a[href^="#/page/"]').evaluateAll(links => links.map(a => a.getAttribute('href')));
        for (const href of links) if (!pageById.has(decodeURIComponent(href.split('?')[0].split('/')[2]))) invalidLinks.push({ id: item.id, href });
        tables += await page.locator('#reader-content table').count();
        codeBlocks += await page.locator('#reader-content pre').count();
      }
      ensure(overflowPages.length === 0, `Reader document overflow on ${overflowPages.length} pages. ${JSON.stringify(overflowPages.slice(0, 4))}`);
      ensure(invalidLinks.length === 0, `Invalid internal links. ${JSON.stringify(invalidLinks.slice(0, 4))}`);
      return { rendered: atlas.pages.length, tables, codeBlocks, overflowPages, invalidLinks };
    });
    await context.close();
  }
  const sourcePaths = [...new Set(atlas.pages.flatMap(p => (p.sources || []).map(s => s.path)).filter(Boolean))];
  const sourceFailures = [];
  for (const sourcePath of sourcePaths) {
    try { if (!(await fs.readFile(path.join(dist, 'source', sourcePath))).length) sourceFailures.push({ path: sourcePath, error: 'Empty captured source' }); }
    catch (error) { sourceFailures.push({ path: sourcePath, error: error.message }); }
  }
  report.checks.push({ viewport: 'shared', name: 'Every unique captured-source target exists and contains bytes in the actual build', passed: sourceFailures.length === 0, sources: sourcePaths.length, failures: sourceFailures });
  const finalHashes = Object.fromEntries(await Promise.all(assets.map(async name => [name, digest(await fs.readFile(path.join(dist, name)))])));
  report.checks.push({ viewport: 'shared', name: 'Built assets did not change during capture', passed: same(initialHashes, finalHashes), finalHashes });
} catch (error) {
  report.fatalError = { message: error.message, stack: error.stack };
  process.exitCode = 2;
} finally {
  if (browser) {
    await browser.close();
    report.browserClosed = !browser.isConnected();
  } else report.browserClosed = true;
  report.finishedAt = new Date().toISOString();
  const uniqueRoutes = new Map(report.testedRoutes.map(r => [r.viewport + r.url, r]));
  report.testedRoutes = [...uniqueRoutes.values()];
  report.summary = {
    passed: report.checks.filter(c => c.passed).length,
    failed: report.checks.filter(c => !c.passed).length,
    primaryScreenshots: report.screenshots.filter(s => s.primary).length,
    screenshots: report.screenshots.length,
    consoleErrors: report.consoleErrors.length,
    pageErrors: report.pageErrors.length,
    failedRequests: report.failedRequests.length,
    httpErrors: report.httpErrors.length,
    uniqueTestedRoutes: report.testedRoutes.length
  };
  await fs.writeFile(reportPath, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ report: reportPath, server: report.server, data: report.data, summary: report.summary, failures: report.checks.filter(c => !c.passed), fatalError: report.fatalError, browserClosed: report.browserClosed }, null, 2));
  if (report.summary.failed && !process.exitCode) process.exitCode = 1;
}
