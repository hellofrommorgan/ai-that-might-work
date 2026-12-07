import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

// Use real Chrome against the built HTTP site. No browser profile is reused.
const scratch = process.env.HERMES_SCRATCH || '/Users/morgan/.hermes/cache/scratch';
process.env.TMPDIR = scratch;
await fs.mkdir(scratch, { recursive: true });
const require = createRequire(import.meta.url);
const playwrightPath = process.env.PLAYWRIGHT_MODULE || '/Users/morgan/.hermes/hermes-agent/node_modules/playwright';
const { chromium } = require(playwrightPath);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const baseURL = process.env.ATLAS_URL || 'http://127.0.0.1:4173/';
const screenshotDir = path.join(root, 'audit/screenshots');
const reportPath = path.join(root, 'audit/browser-verification.json');
await fs.mkdir(screenshotDir, { recursive: true });
const report = {
  baseURL,
  command: 'node scripts/verify-browser.mjs',
  startedAt: new Date().toISOString(),
  browser: {},
  atlas: {},
  checks: [],
  defects: [],
  screenshots: [],
  consoleErrors: [],
  pageErrors: [],
  failedRequests: [],
  httpErrors: [],
  notes: ['Draft text and incomplete evidence are not treated as UI defects.', 'External original-source websites are not crawled. Captured local source files are checked.', 'Native select popup ArrowDown behavior is unavailable in headless Chrome on this macOS host. Select changes use Playwright selectOption, with actual Tab focus verified before and after.', 'Mobile horizontal map clipping is intentional. Real horizontal wheel input is verified inside the map frame.'],
};
let browser;
let currentViewport = '';
let currentCheck = '';
const relative = p => path.relative(root, p);
const save = async () => fs.writeFile(reportPath, JSON.stringify(report, null, 2) + '\n');
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ensure = (condition, message) => { if (!condition) throw new Error(message); };
const hash = url => new URL(url).hash;
const pageId = url => decodeURIComponent(hash(url).split('?')[0].split('/')[2] || '');

async function shot(page, name, options = {}) {
  const file = path.join(screenshotDir, `${name}.png`);
  await page.screenshot({ path: file, animations: 'disabled', ...options });
  const artifact = relative(file);
  report.screenshots.push(artifact);
  return artifact;
}
async function check(page, name, run, defect = null) {
  currentCheck = name;
  try {
    const data = await run();
    report.checks.push({ viewport: currentViewport, name, passed: true, ...data });
  } catch (error) {
    let screenshot;
    try { screenshot = await shot(page, `${currentViewport}-failure-${report.defects.length + 1}`); } catch {}
    const failure = { viewport: currentViewport, name, passed: false, error: error.message, url: page.url(), screenshot };
    report.checks.push(failure);
    report.defects.push({ id: `browser-${report.defects.length + 1}`, severity: 'medium', ...defect, ...failure });
  }
  await save();
}
async function route(page, fragment) {
  await page.goto(baseURL + fragment);
  await page.waitForFunction(() => document.querySelector('#main-content')?.getAttribute('aria-busy') === 'false');
  await settled(page);
}
async function settled(page) {
  await page.waitForTimeout(80);
  await page.waitForFunction(() => document.querySelector('#main-content')?.getAttribute('aria-busy') === 'false');
}
async function rowIds(page) {
  await settled(page);
  return page.locator('.archive-title').evaluateAll(links => links.map(a => decodeURIComponent(a.getAttribute('href').split('?')[0].split('/')[2])));
}
async function overflow(page) {
  return page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    return {
      viewportWidth: width,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      offenders: [...document.querySelectorAll('body *')].filter(el => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.left < -1 || r.right > width + 1) && getComputedStyle(el).position !== 'absolute' && !el.closest('.graph-scroll, pre, table');
      }).slice(0, 8).map(el => ({ tag: el.tagName, className: String(el.className), text: el.textContent.slice(0, 90) })),
    };
  });
}
async function assertRows(page, expected) {
  const ids = await rowIds(page);
  ensure(same([...ids].sort(), expected.map(p => p.id).sort()), `Rendered IDs differ. Expected ${expected.length}, actual ${ids.length}.`);
  const summary = await page.locator('.result-summary').innerText();
  ensure(summary.startsWith(`${expected.length} record`), `Count summary does not match rows: ${summary}`);
  return { count: ids.length, summary };
}

try {
  browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  });
  report.browser = { name: 'Google Chrome', version: browser.version(), headless: true, isolatedProfile: true, transport: 'Playwright launch pipe' };
  const networkContext = await browser.newContext();
  const response = await networkContext.request.get(new URL('atlas.json', baseURL).href);
  ensure(response.ok(), `Atlas returned HTTP ${response.status()}`);
  const atlasBody = await response.body();
  const assetHashes = {};
  for (const asset of ['app.js', 'style.css']) {
    const assetResponse = await networkContext.request.get(new URL(asset, baseURL).href);
    ensure(assetResponse.ok(), `Built asset ${asset} is unavailable`);
    assetHashes[asset] = crypto.createHash('sha256').update(await assetResponse.body()).digest('hex');
  }
  report.assetHashes = assetHashes;
  const atlas = JSON.parse(atlasBody.toString());
  report.atlas = { pages: atlas.pages.length, edges: atlas.edges.length, archive: atlas.pages.filter(p => p.type === 'episode').length, sha256: crypto.createHash('sha256').update(atlasBody).digest('hex') };
  const archive = atlas.pages.filter(p => p.type === 'episode');
  ensure(archive.length === 83, `Built archive contains ${archive.length}, not 83 entries`);
  const pageById = new Map(atlas.pages.map(p => [p.id, p]));
  const designs = ['autonomous-agents', 'software-factories', 'mcp', 'durable-agents', 'observability', 'evals'];

  for (const [name, viewport] of [['desktop', { width: 1440, height: 1000 }], ['mobile', { width: 360, height: 800 }]]) {
    currentViewport = name;
    const context = await browser.newContext({ viewport, deviceScaleFactor: 1, reducedMotion: 'reduce', acceptDownloads: true });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    const tag = data => ({ viewport: currentViewport, check: currentCheck, url: page.url(), ...data });
    page.on('console', msg => { if (msg.type() === 'error') report.consoleErrors.push(tag({ text: msg.text(), location: msg.location() })); });
    page.on('pageerror', error => report.pageErrors.push(tag({ message: error.message })));
    page.on('requestfailed', request => report.failedRequests.push(tag({ requestURL: request.url(), method: request.method(), error: request.failure()?.errorText })));
    page.on('response', response => { if (response.status() >= 400) report.httpErrors.push(tag({ responseURL: response.url(), status: response.status() })); });

    await check(page, 'Initial map renders its real graph and counts', async () => {
      await route(page, '');
      const nodes = await page.locator('[data-node]').count();
      const edges = await page.locator('[data-graph-edge]').count();
      ensure(nodes > 6 && edges > 0, 'Graph has no rendered stations or edges');
      ensure(await page.locator('#archive-count').innerText() === '83', 'Archive count is not 83');
      const title = await page.locator('#inspector h2').innerText();
      ensure(title === 'Autonomous agents', `Unexpected default selection ${title}`);
      const dimensions = await overflow(page);
      ensure(dimensions.documentWidth <= viewport.width, `Document overflows: ${JSON.stringify(dimensions)}`);
      await shot(page, `${name}-home`);
      if (name === 'mobile') await page.evaluate(() => window.scrollTo({ top: document.querySelector('#main-content').getBoundingClientRect().top + scrollY, behavior: 'instant' }));
      await shot(page, `${name}-map`);
      return { nodes, edges, dimensions };
    });

    await check(page, 'Map station pointer and keyboard selection', async () => {
      await route(page, '#/map/autonomous-agents');
      const target = page.locator('[data-node="durable-agents"]');
      await target.click();
      await page.waitForFunction(() => location.hash.startsWith('#/map/durable-agents'));
      await settled(page);
      ensure(await page.locator('#inspector h2').innerText() === 'Durable agents', 'Pointer selection did not update inspector');
      const keyboardTarget = page.locator('[data-node="mcp"]');
      await keyboardTarget.focus();
      await page.keyboard.press('Enter');
      await page.waitForFunction(() => location.hash.startsWith('#/map/mcp'));
      await settled(page);
      ensure(await page.locator('[data-node="mcp"]').getAttribute('aria-pressed') === 'true', 'Keyboard node does not mark selected');
      const active = await page.evaluate(() => ({ node: document.activeElement.dataset.node, focusVisible: document.activeElement.matches(':focus-visible'), stroke: getComputedStyle(document.activeElement.querySelector('.station-focus')).stroke }));
      ensure(active.node === 'mcp' && active.focusVisible && active.stroke !== 'rgba(0, 0, 0, 0)', `Keyboard focus not visible or retained: ${JSON.stringify(active)}`);
      return { active };
    });

    if (name === 'desktop') await check(page, 'New inspector selection and relationship evidence are visible after inspector scrolling', async () => {
      await route(page, '#/map/autonomous-agents');
      await page.locator('#inspector').hover();
      await page.mouse.wheel(0, 600);
      await page.waitForTimeout(120);
      const before = await page.locator('#inspector').evaluate(el => el.scrollTop);
      ensure(before > 0, 'Inspector wheel input did not scroll');
      await page.locator('[data-node="durable-agents"]').click();
      await settled(page);
      const station = await page.locator('#inspector').evaluate(el => ({ scrollTop: el.scrollTop, title: el.querySelector('h2').textContent, titleY: el.querySelector('h2').getBoundingClientRect().y, panelY: el.getBoundingClientRect().y }));
      await shot(page, 'desktop-inspector-hidden-selection');
      await route(page, '#/map/autonomous-agents');
      await page.locator('.relationship-button').last().click();
      await settled(page);
      const relationship = await page.locator('#inspector').evaluate(el => ({ scrollTop: el.scrollTop, evidenceY: el.querySelector('.edge-evidence').getBoundingClientRect().y, evidenceBottom: el.querySelector('.edge-evidence').getBoundingClientRect().bottom, panelY: el.getBoundingClientRect().y }));
      await shot(page, 'desktop-inspector-hidden-edge-evidence');
      ensure(station.titleY >= station.panelY && relationship.evidenceBottom > relationship.panelY, `New inspector details are above the visible panel. station=${JSON.stringify(station)}, relationship=${JSON.stringify(relationship)}`);
      return { before, station, relationship };
    }, { title: 'Desktop inspector retains scroll after selection, hiding the new page heading and relationship evidence', category: 'functional', steps: ['Open #/map/autonomous-agents at 1440px.', 'Hover the inspector and scroll down about 600px.', 'Click Durable agents on the map. Its new title is above the visible inspector.', 'Alternatively click the last relationship button. Its evidence is inserted above the visible inspector.'], expected: 'A new selection reveals its heading, and a selected relationship reveals its evidence.' });

    await check(page, 'Map zoom in, out, and reset', async () => {
      await route(page, '#/map/autonomous-agents');
      const initial = await page.locator('#graph').getAttribute('viewBox');
      await page.getByRole('button', { name: 'Zoom in on map', exact: true }).click();
      const zoomed = await page.locator('#graph').getAttribute('viewBox');
      ensure(zoomed !== initial, 'Zoom in did not change SVG viewBox');
      await page.getByRole('button', { name: 'Zoom out of map', exact: true }).click();
      ensure(await page.locator('#graph').getAttribute('viewBox') === initial, 'Zoom out did not reverse first zoom');
      await page.getByRole('button', { name: 'Zoom in on map', exact: true }).click();
      await page.getByRole('button', { name: 'Reset map zoom', exact: true }).click();
      ensure(await page.locator('#graph').getAttribute('viewBox') === initial, 'Reset did not restore viewBox');
      return { initial, zoomed };
    });

    await check(page, 'Every relationship type filters map edges', async () => {
      const counts = {};
      for (const type of ['discusses', 'supports', 'challenges', 'supersedes', 'implements', 'depends-on', 'contrasts-with']) {
        await route(page, '#/map/autonomous-agents');
        await page.locator('#relationship-filter').selectOption(type);
        await page.waitForFunction(type => location.hash.includes(`rel=${type}`), type);
        const indices = await page.locator('[data-graph-edge]').evaluateAll(nodes => nodes.map(n => Number(n.dataset.graphEdge)));
        ensure(indices.every(i => atlas.edges[i].type === type), `Filter ${type} contains other types`);
        counts[type] = indices.length;
      }
      return { counts };
    });

    await check(page, 'Actual graph line pointer selection shows typed evidence', async () => {
      await route(page, '#/map/autonomous-agents?rel=challenges');
      const target = await page.locator('[data-graph-edge]').first().evaluate(el => {
        const p = el.getPointAtLength(el.getTotalLength() * 0.43);
        const screen = new DOMPoint(p.x, p.y).matrixTransform(el.getScreenCTM());
        return { index: Number(el.dataset.graphEdge), x: screen.x, y: screen.y };
      });
      await page.locator('#graph').scrollIntoViewIfNeeded();
      const fresh = await page.locator(`[data-graph-edge="${target.index}"]`).evaluate(el => {
        const p = el.getPointAtLength(el.getTotalLength() * 0.43);
        const screen = new DOMPoint(p.x, p.y).matrixTransform(el.getScreenCTM());
        return { x: screen.x, y: screen.y };
      });
      await page.mouse.click(fresh.x, fresh.y);
      await page.waitForFunction(() => Boolean(document.querySelector('.edge-evidence')));
      const selectedIndex = Number(new URLSearchParams(hash(page.url()).split('?')[1]).get('edge'));
      ensure(selectedIndex === target.index, `Pointer hit edge ${selectedIndex}, expected ${target.index}`);
      const text = await page.locator('.edge-evidence').innerText();
      ensure(text.includes(atlas.edges[target.index].evidence), 'Selected edge evidence not rendered');
      await shot(page, `${name}-edge-evidence`);
      return { selectedIndex, evidence: atlas.edges[target.index].evidence };
    });

    await check(page, 'Inspector relationship button shows evidence and survives reload', async () => {
      await route(page, '#/map/autonomous-agents');
      const button = page.locator('.relationship-button').first();
      const index = Number(await button.getAttribute('data-edge'));
      await button.click();
      await page.waitForFunction(() => Boolean(document.querySelector('.edge-evidence')));
      ensure(await page.locator(`.relationship-button[data-edge="${index}"]`).getAttribute('aria-expanded') === 'true', 'Relationship button is not expanded');
      const before = hash(page.url());
      await page.reload();
      await page.waitForSelector('.edge-evidence');
      ensure(hash(page.url()) === before, 'Edge deep link changed on reload');
      ensure((await page.locator('.edge-evidence').innerText()).includes(atlas.edges[index].evidence), 'Evidence lost after reload');
      return { index, deepLink: before };
    });

    await check(page, 'Station list selection retains presentation and relationship filter', async () => {
      await route(page, '#/map/autonomous-agents?rel=supports');
      await page.getByRole('button', { name: 'Station list', exact: true }).click();
      await page.waitForSelector('.station-list');
      const count = await page.locator('.station-list li').count();
      const destination = await page.locator('.station-list a').nth(1).getAttribute('href');
      await page.locator('.station-list a').nth(1).click();
      await settled(page);
      const params = new URLSearchParams(hash(page.url()).split('?')[1] || '');
      ensure(params.get('display') === 'list' && params.get('rel') === 'supports', `Station selection discarded state. href=${destination}, resulting hash=${hash(page.url())}`);
      ensure(await page.locator('[data-display="list"]').getAttribute('aria-pressed') === 'true', 'Station selection returns to spatial map');
      return { count, destination };
    }, { title: 'Selecting a station in list mode discards list presentation and relationship filter', category: 'functional', steps: ['Open #/map/autonomous-agents?rel=supports.', 'Select Station list.', 'Select the second station.'], expected: 'The selected station changes while list mode and Supports filter remain active.' });

    await check(page, 'Archive renders exactly every one of the 83 catalog entries', async () => {
      await route(page, '#/archive');
      const result = await assertRows(page, archive);
      const ids = await rowIds(page);
      ensure(new Set(ids).size === 83, 'Archive duplicates an entry');
      const dimensions = await overflow(page);
      ensure(dimensions.documentWidth <= viewport.width, `Archive document overflows: ${JSON.stringify(dimensions)}`);
      if (name === 'mobile') await page.evaluate(() => window.scrollTo({ top: document.querySelector('#main-content').getBoundingClientRect().top + scrollY, behavior: 'instant' }));
      await shot(page, `${name}-archive`);
      return { ...result, uniqueIDs: ids.length, ids, dimensions };
    });

    await check(page, 'Archive collection, status, evidence, and topic filters match source records', async () => {
      const results = [];
      const filters = [
        ['type', 'episode', archive.filter(p => !p.kind || p.kind === 'episode')],
        ['type', 'workshop', archive.filter(p => p.kind === 'workshop')],
        ['type', 'supplement', archive.filter(p => p.kind === 'supplement')],
        ['type', 'design', atlas.pages.filter(p => p.type === 'design')],
        ['type', 'concept', atlas.pages.filter(p => p.type === 'concept')],
        ['status', 'historical', archive.filter(p => p.status === 'historical')],
        ['status', 'upcoming', archive.filter(p => p.status === 'upcoming')],
        ['status', 'evidence-gap', archive.filter(p => p.status === 'evidence-gap')],
        ['evidence', 'transcript', archive.filter(p => (p.evidence_level || '').includes('transcript'))],
        ['evidence', 'notes', archive.filter(p => (p.evidence_level || '').includes('notes'))],
        ['evidence', 'metadata-only', archive.filter(p => p.evidence_level === 'metadata-only')],
        ...designs.map(topic => ['topic', topic, archive.filter(p => p.tags?.includes(topic))]),
      ];
      for (const [key, value, expected] of filters) {
        await route(page, '#/archive');
        await page.locator(`#filter-${key}`).selectOption(value);
        await page.waitForFunction(({key, value}) => location.hash.includes(`${key}=${value}`), {key, value});
        const actual = await assertRows(page, expected);
        results.push({ filter: key, value, count: actual.count });
      }
      await route(page, '#/archive?status=upcoming&topic=evals');
      const combined = await assertRows(page, archive.filter(p => p.status === 'upcoming' && p.tags?.includes('evals')));
      await page.getByRole('button', { name: 'Reset filters', exact: true }).click();
      await page.waitForFunction(() => location.hash === '#/archive');
      await assertRows(page, archive);
      return { results, combined: combined.count, resetCount: 83 };
    });

    await check(page, 'Chronology ordering and filtered deep-link reload', async () => {
      await route(page, '#/archive');
      await page.locator('#filter-sort').selectOption('oldest');
      await page.waitForFunction(() => location.hash.includes('sort=oldest'));
      const ids = await rowIds(page);
      const dates = ids.map(id => pageById.get(id).date || pageById.get(id).updated);
      ensure(dates.every((d, i) => !i || d >= dates[i - 1]), 'Oldest ordering is not chronological');
      await page.locator('#filter-sort').selectOption('title');
      await page.waitForFunction(() => location.hash.includes('sort=title'));
      const titleIDs = await rowIds(page);
      const titles = titleIDs.map(id => pageById.get(id).title);
      ensure(titles.every((t, i) => !i || titles[i - 1].localeCompare(t) <= 0), 'Title ordering is wrong');
      await route(page, '#/archive?type=workshop&sort=oldest');
      await page.reload();
      await page.waitForSelector('.result-summary');
      const result = await assertRows(page, archive.filter(p => p.kind === 'workshop'));
      ensure(await page.locator('#filter-type').inputValue() === 'workshop', 'Reload lost filter value');
      return { oldestFirst: ids[0], titleFirst: titleIDs[0], reloadCount: result.count };
    });

    await check(page, 'Text search indexes rendered body text and escapes arbitrary queries', async () => {
      await route(page, '#/map/autonomous-agents');
      await page.keyboard.press('/');
      ensure(await page.locator('#search').evaluate(el => el === document.activeElement), 'Slash did not focus search');
      const query = 'cumulative budgets';
      const expected = await page.evaluate(({pages, query}) => {
        const parser = new DOMParser();
        return pages.filter(p => [p.title, p.summary, (parser.parseFromString(p.html || '', 'text/html').body.textContent || '').replace(/\s+/g, ' ').trim(), ...(p.tags || []), ...(p.sources || []).map(s => [s.path, s.note].filter(Boolean).join(' '))].join(' ').toLowerCase().includes(query)).map(p => p.id);
      }, { pages: atlas.pages, query });
      await page.locator('#search').fill(query);
      await page.waitForFunction(() => location.hash.includes('q=cumulative+budgets'));
      ensure(same((await rowIds(page)).sort(), expected.sort()), 'Full text search does not match rendered page text');
      const results = await rowIds(page);
      await page.locator('#search').fill('<img src=x onerror=alert(1)>');
      await page.waitForFunction(() => location.hash.includes('q=%3Cimg'));
      ensure(await page.locator('.empty-state').count() === 1, 'No-result search lacks empty state');
      ensure(await page.locator('#main-content img').count() === 0, 'Search query created markup');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => location.hash === '#/archive');
      await assertRows(page, archive);
      return { query, matchingIDs: results, escapedQuery: true, escapeClears: true };
    });

    await check(page, 'Reader wikilinks, backlinks, captured source, and reload', async () => {
      await route(page, '#/page/autonomous-agents');
      ensure(await page.locator('.reader-header h2').innerText() === 'Autonomous agents', 'Reader title missing');
      ensure(await page.locator('#reader-content').innerText() !== '', 'Reader body empty');
      const source = page.locator('.reader-end .source-links a').filter({ hasText: 'Captured file' }).first();
      const sourceHref = await source.getAttribute('href');
      const popupPromise = context.waitForEvent('page');
      await source.click();
      const popup = await popupPromise;
      await popup.waitForLoadState('domcontentloaded');
      ensure(popup.url().includes('/source/'), `Captured-file click opened ${popup.url()}`);
      ensure((await popup.locator('body').innerText()).length > 100, 'Captured source file has no body');
      await popup.close();
      const wikilink = page.locator('#reader-content a[href^="#/page/"]').first();
      const wikiHref = await wikilink.getAttribute('href');
      await wikilink.click();
      await page.waitForFunction(expected => location.hash === expected, wikiHref);
      await settled(page);
      ensure(await page.locator('.reader-header h2').innerText() === pageById.get(pageId(page.url())).title, 'Wikilink destination title mismatch');
      await page.reload();
      await page.waitForSelector('.reader-header');
      ensure(hash(page.url()) === wikiHref, 'Reader deep link lost after reload');
      const backlink = page.locator('.backlink-list a').first();
      const backlinkHref = await backlink.getAttribute('href');
      await backlink.click();
      await page.waitForFunction(expected => location.hash === expected, backlinkHref);
      await settled(page);
      ensure(await page.locator('.reader-header h2').innerText() === pageById.get(pageId(page.url())).title, 'Backlink title mismatch');
      await route(page, '#/page/autonomous-agents');
      if (name === 'mobile') await page.evaluate(() => window.scrollTo({ top: document.querySelector('#main-content').getBoundingClientRect().top + scrollY, behavior: 'instant' }));
      await shot(page, `${name}-reader`);
      return { sourceHref, wikilink: wikiHref, backlink: backlinkHref };
    });

    await check(page, 'Captured binary source downloads through its actual link', async () => {
      await route(page, '#/page/aitw-001');
      let resolveDownload;
      const downloading = new Promise(resolve => { resolveDownload = resolve; });
      const listen = popup => popup.once('download', resolveDownload);
      context.on('page', listen);
      page.once('download', resolveDownload);
      try {
        const source = page.locator('.reader-end a[href^="./source/"][href$=".baml"]');
        const url = new URL(await source.getAttribute('href'), page.url()).href;
        await source.click();
        const downloaded = await Promise.race([downloading, new Promise((_, reject) => setTimeout(() => reject(new Error('Captured source did not download')), 8000))]);
        ensure(await downloaded.failure() === null, 'Source download failed');
        const downloadedBody = await fs.readFile(await downloaded.path());
        const expectedBody = await (await context.request.get(url)).body();
        ensure(downloadedBody.equals(expectedBody), 'Downloaded bytes differ from source file response');
        return { filename: downloaded.suggestedFilename(), bytes: downloadedBody.length, sha256: crypto.createHash('sha256').update(downloadedBody).digest('hex') };
      } finally {
        context.off('page', listen);
        page.off('download', resolveDownload);
      }
    });

    await check(page, 'Browser back and forward restores reader and archive navigation', async () => {
      await route(page, '#/archive');
      const first = page.locator('.archive-title').first();
      const destination = await first.getAttribute('href');
      await first.click();
      await settled(page);
      ensure(hash(page.url()) === destination, 'Archive title did not navigate to reader');
      await page.goBack();
      await settled(page);
      ensure(hash(page.url()) === '#/archive', 'Back did not restore archive route');
      await assertRows(page, archive);
      await page.goForward();
      await settled(page);
      ensure(hash(page.url()) === destination && await page.locator('.reader-header').count() === 1, 'Forward did not restore reader');
      return { destination, backArchiveCount: 83 };
    });

    if (name === 'mobile') await check(page, 'Mobile map scrolls inside its frame without document overflow', async () => {
      await route(page, '#/map/autonomous-agents');
      await page.evaluate(() => window.scrollTo({ top: document.querySelector('#main-content').getBoundingClientRect().top + scrollY, behavior: 'instant' }));
      const scroll = page.locator('.graph-scroll');
      const before = await scroll.evaluate(el => ({ left: el.scrollLeft, width: el.clientWidth, total: el.scrollWidth }));
      await scroll.hover();
      await page.mouse.wheel(500, 0);
      await page.waitForTimeout(150);
      const after = await scroll.evaluate(el => ({ left: el.scrollLeft, width: el.clientWidth, total: el.scrollWidth }));
      ensure(after.left > before.left && after.total > after.width, 'Map does not horizontally scroll with pointer input');
      const dimensions = await overflow(page);
      ensure(dimensions.documentWidth === 360, 'Map scrolling overflows the document');
      await shot(page, 'mobile-map-scrolled');
      return { before, after, dimensions };
    });

    await check(page, 'Unknown page has recovery and malformed identifier does not crash', async () => {
      await route(page, '#/page/not-a-real-atlas-page');
      ensure((await page.locator('.empty-state h3').innerText()).includes('not in the atlas'), 'Unknown-page state missing');
      await shot(page, `${name}-unknown-page`);
      await page.locator('.empty-state a').click();
      await page.waitForFunction(() => location.hash === '#/archive');
      await assertRows(page, archive);
      await route(page, '#/page/%E0%A4%A');
      ensure(await page.locator('.empty-state').count() === 1, 'Malformed identifier does not show unknown-page state');
      return { recoveryCount: 83, malformedHandled: true };
    });

    await check(page, 'Keyboard filter focus remains visible after render', async () => {
      await route(page, '#/archive');
      await page.locator('#filter-status').focus();
      await page.keyboard.press('Shift+Tab');
      await page.keyboard.press('Tab');
      ensure(await page.locator('#filter-status').evaluate(el => el === document.activeElement), 'Tab did not return to the status select');
      // Headless Chrome on macOS does not operate native popup menus with ArrowDown.
      // selectOption fires the real change event while retaining keyboard focus.
      await page.locator('#filter-status').selectOption('historical');
      await page.waitForFunction(() => location.hash.includes('status=historical'));
      await settled(page);
      const active = await page.evaluate(() => ({ id: document.activeElement.id, focusVisible: document.activeElement.matches(':focus-visible'), outline: getComputedStyle(document.activeElement).outlineStyle, width: getComputedStyle(document.activeElement).outlineWidth }));
      ensure(active.id === 'filter-status' && active.focusVisible && active.outline !== 'none', `Filter lost focus visibility: ${JSON.stringify(active)}`);
      return { active };
    });

    await check(page, 'Skip link focuses main without changing the current reader', async () => {
      await page.goto('about:blank');
      await route(page, '#/page/mcp');
      await page.keyboard.press('Tab');
      ensure(await page.locator('.skip-link').evaluate(el => el === document.activeElement), 'First Tab on fresh document did not reach skip link');
      await page.keyboard.press('Enter');
      await settled(page);
      const active = await page.evaluate(() => document.activeElement.id);
      const title = await page.locator('#main-content h2').first().innerText();
      ensure(await page.locator('.reader-header').count() === 1 && title === 'MCP design guide', `Skip changed the reader to ${title}, resulting hash ${hash(page.url())}, active ${active}`);
      ensure(active === 'main-content', `Skip did not focus main, active=${active}`);
      return { active, title };
    }, { title: 'The skip link changes a reader deep link into the default map', category: 'accessibility', steps: ['Open #/page/mcp.', 'Press Tab once in the freshly loaded document to focus Skip to the atlas.', 'Press Enter.'], expected: 'Focus moves to the main reading text without changing the current page.' });

    await check(page, 'All 99 reader pages render without document overflow or invalid internal targets', async () => {
      const failures = [];
      const missingLinks = [];
      let rendered = 0;
      let bodyTables = 0;
      let bodyCodeBlocks = 0;
      for (const item of atlas.pages) {
        await route(page, `#/page/${encodeURIComponent(item.id)}`);
        ensure(await page.locator('.reader-header h2').innerText() === item.title, `Reader title differs for ${item.id}`);
        const dimensions = await overflow(page);
        if (dimensions.documentWidth > viewport.width) failures.push({ id: item.id, ...dimensions });
        const links = await page.locator('#reader-content a').evaluateAll(nodes => nodes.map(a => a.getAttribute('href')));
        for (const href of links) {
          if (href?.startsWith('#/page/')) {
            const destination = decodeURIComponent(href.split('?')[0].split('/')[2]);
            if (!pageById.has(destination)) missingLinks.push({ id: item.id, href });
          }
        }
        bodyTables += await page.locator('#reader-content table').count();
        bodyCodeBlocks += await page.locator('#reader-content pre').count();
        rendered++;
      }
      ensure(!failures.length, `Reader overflow on ${failures.length} pages: ${JSON.stringify(failures.slice(0, 5))}`);
      ensure(!missingLinks.length, `Invalid internal reader links: ${JSON.stringify(missingLinks.slice(0, 8))}`);
      return { rendered, tables: bodyTables, codeBlocks: bodyCodeBlocks, overflowPages: failures, invalidInternalLinks: missingLinks };
    });
    await context.close();
  }

  currentViewport = 'shared';
  const capturedPaths = [...new Set(atlas.pages.flatMap(p => (p.sources || []).map(s => s.path)).filter(Boolean))];
  const sourceFailures = [];
  const emptyCaptures = [];
  let successfulCaptures = 0;
  for (const sourcePath of capturedPaths) {
    const url = new URL('source/' + sourcePath.split('/').map(encodeURIComponent).join('/'), baseURL).href;
    const r = await networkContext.request.get(url);
    if (!r.ok()) sourceFailures.push({ path: sourcePath, status: r.status() });
    else {
      successfulCaptures++;
      if ((await r.body()).length === 0) emptyCaptures.push(sourcePath);
    }
  }
  report.checks.push({ viewport: 'shared', name: 'All unique captured-source URLs return successfully', passed: !sourceFailures.length, total: capturedPaths.length, successful: successfulCaptures, failures: sourceFailures, emptyCaptures });
  if (sourceFailures.length) report.defects.push({ id: `browser-${report.defects.length + 1}`, severity: 'high', category: 'functional', title: 'Some captured-source URLs fail', failures: sourceFailures });
  const finalHashes = {};
  for (const asset of ['atlas.json', 'app.js', 'style.css']) {
    const assetResponse = await networkContext.request.get(new URL(asset, baseURL).href);
    finalHashes[asset] = crypto.createHash('sha256').update(await assetResponse.body()).digest('hex');
  }
  const initialHashes = { 'atlas.json': report.atlas.sha256, ...assetHashes };
  report.checks.push({ viewport: 'shared', name: 'Built assets did not change during browser verification', passed: same(initialHashes, finalHashes), initialHashes, finalHashes });
  if (!same(initialHashes, finalHashes)) report.defects.push({ id: 'browser-moving-build', severity: 'high', category: 'verification', title: 'Built assets changed during verification. Rerun against a fixed build.' });
  await networkContext.close();
} catch (error) {
  report.fatalError = { message: error.message, stack: error.stack };
  process.exitCode = 2;
} finally {
  if (browser) await browser.close();
  const uniqueDefects = new Map();
  for (const defect of report.defects) {
    const key = defect.title || defect.name;
    const existing = uniqueDefects.get(key);
    if (existing) {
      existing.reproductions.push({ viewport: defect.viewport, url: defect.url, error: defect.error, screenshot: defect.screenshot });
    } else {
      uniqueDefects.set(key, { ...defect, reproductions: [{ viewport: defect.viewport, url: defect.url, error: defect.error, screenshot: defect.screenshot }] });
    }
  }
  report.defects = [...uniqueDefects.values()];
  if (report.consoleErrors.some(error => error.location?.url?.endsWith('/favicon.ico'))) {
    report.defects.push({ id: 'browser-favicon', severity: 'low', category: 'console', title: 'Default favicon request returns 404', steps: ['Open the atlas in a fresh Chrome context.', 'Inspect the console.'], expected: 'The browser tab icon request does not produce a missing-resource console error.', actual: 'Chrome requests /favicon.ico and logs HTTP 404.', reproductions: report.consoleErrors.filter(error => error.location?.url?.endsWith('/favicon.ico')) });
  }
  report.browserClosed = Boolean(browser);
  report.finishedAt = new Date().toISOString();
  report.summary = {
    passed: report.checks.filter(c => c.passed).length,
    failed: report.checks.filter(c => !c.passed).length,
    defects: report.defects.length,
    consoleErrors: report.consoleErrors.length,
    pageErrors: report.pageErrors.length,
    failedRequests: report.failedRequests.length,
    httpErrors: report.httpErrors.length,
  };
  await save();
  console.log(JSON.stringify({ report: relative(reportPath), browser: report.browser, atlas: report.atlas, summary: report.summary, defects: report.defects.map(d => ({ name: d.name, viewport: d.viewport, title: d.title, error: d.error })), fatalError: report.fatalError }, null, 2));
  if (report.summary.failed && !process.exitCode) process.exitCode = 1;
}
