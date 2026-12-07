import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const baseURL = process.env.ATLAS_URL || 'http://127.0.0.1:4173/';
const round = process.env.QA_ROUND || 'round-1';
const reportPath = path.join(root, 'audit/redesign', `browser-${round}.json`);
const screenshots = path.join(root, 'audit/redesign', round);
process.env.TMPDIR ||= '/Users/morgan/.hermes/cache/scratch';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || '/Users/morgan/.hermes/hermes-agent/node_modules/playwright');
await fs.mkdir(screenshots, { recursive: true });
const report = { startedAt: new Date().toISOString(), baseURL, round, checks: [], screenshots: [], errors: [], warnings: [] };
const sha = value => crypto.createHash('sha256').update(value).digest('hex');
const ensure = (condition, message) => { if (!condition) throw new Error(message); };
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const idFrom = url => decodeURIComponent(new URL(url, baseURL).hash.split('?')[0].split('/')[2] || '');
let browser;
let viewportName = '';
let atlas;
const save = () => fs.writeFile(reportPath, JSON.stringify(report, null, 2) + '\n');
async function check(name, run) {
  try { const result = await run(); report.checks.push({ viewport: viewportName, name, passed: true, ...result }); }
  catch (error) { report.checks.push({ viewport: viewportName, name, passed: false, error: error.message }); }
  await save();
}
async function ready(page) {
  await page.waitForFunction(() => document.querySelector('#main-content')?.getAttribute('aria-busy') === 'false');
  await page.evaluate(() => document.fonts.ready);
}
async function route(page, fragment) {
  await page.goto(new URL(fragment, baseURL).href);
  await ready(page);
}
async function changed(page, expected) {
  await page.waitForFunction(expected => {
    const main = document.querySelector('#main-content');
    return location.hash === expected && main?.getAttribute('aria-busy') === 'false' && main.dataset.route === expected;
  }, expected);
}
async function capture(page, name, fullPage = false) {
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  const file = path.join(screenshots, `${viewportName}-${name}.png`);
  await page.screenshot({ path: file, fullPage, animations: 'disabled' });
  report.screenshots.push({ viewport: viewportName, name, path: file, url: page.url() });
}
async function framing(page, name) {
  if (await page.evaluate(() => innerWidth <= 760)) {
    await page.locator('#main-content').evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
    const file = path.join(screenshots, `${viewportName}-${name}-working.png`);
    await page.screenshot({ path: file, animations: 'disabled' });
    report.screenshots.push({ viewport: viewportName, name: name + '-working', path: file, url: page.url() });
  }
}
async function overflow(page) {
  return page.evaluate(() => ({ width: document.documentElement.clientWidth, content: document.documentElement.scrollWidth, main: document.querySelector('main').clientWidth }));
}
async function recordIDs(page) { return page.locator('.archive-title').evaluateAll(links => links.map(link => decodeURIComponent(link.hash.split('?')[0].split('/')[2]))); }
async function assertRecords(page, expected) {
  const actual = await recordIDs(page);
  ensure(equal([...actual].sort(), expected.map(page => page.id).sort()), `Expected ${expected.length} record IDs, got ${actual.length}.`);
  ensure(new Set(actual).size === actual.length, 'Rendered records contain duplicates.');
  ensure((await page.locator('.result-summary').innerText()).startsWith(`${actual.length} record`), 'Visible count does not match records.');
  return { count: actual.length };
}
const incident = (id, relation = 'all') => atlas.edges.map((edge, index) => ({ ...edge, index })).filter(edge => (edge.source === id || edge.target === id) && (relation === 'all' || edge.type === relation));

try {
  browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  report.browser = { name: 'Google Chrome', version: browser.version(), isolatedProfile: true, headless: true, transport: 'Playwright pipe' };
  const network = await browser.newContext();
  const initialHashes = {};
  for (const asset of ['atlas.json', 'app.js', 'style.css', 'index.html', 'visualizations.js']) {
    const response = await network.request.get(new URL(asset, baseURL).href);
    ensure(response.ok(), `${asset} HTTP ${response.status()}`);
    const bytes = await response.body();
    initialHashes[asset] = sha(bytes);
    if (asset === 'atlas.json') atlas = JSON.parse(bytes);
  }
  report.assetHashes = initialHashes;
  const baseline = JSON.parse(await fs.readFile(path.join(root, 'audit/redesign/corpus-baseline.json'), 'utf8'));
  ensure(initialHashes['atlas.json'] === baseline.atlas_sha256, 'Research corpus changed during presentation-only redesign.');
  report.atlas = { pages: atlas.pages.length, edges: atlas.edges.length, coverage: atlas.meta.coverage, sha256: initialHashes['atlas.json'] };
  const archive = atlas.pages.filter(page => page.type === 'episode' || Boolean(page.date && page.evidence_level));
  const guides = ['autonomous-agents', 'software-factories', 'mcp', 'durable-agents', 'observability', 'evals'];
  const relations = [...new Set(atlas.edges.map(edge => edge.type))].sort();
  const byId = new Map(atlas.pages.map(page => [page.id, page]));

  for (const [name, width, height] of [['desktop', 1440, 1000], ['desktop-1280', 1280, 900], ['tablet', 768, 1024], ['mobile', 375, 812], ['reflow', 320, 800]]) {
    viewportName = name;
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', deviceScaleFactor: 1, acceptDownloads: true });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    page.on('pageerror', error => report.errors.push({ viewport: name, type: 'javascript', message: error.message, url: page.url() }));
    page.on('console', message => { if (message.type() === 'error') report.errors.push({ viewport: name, type: 'console', message: message.text(), url: page.url() }); });
    page.on('requestfailed', request => report.errors.push({ viewport: name, type: 'request', url: request.url(), error: request.failure()?.errorText }));
    const allInteractions = name === 'desktop' || name === 'mobile';

    await check('Initial view, coverage, fonts, graph identity and reflow', async () => {
      await route(page, '#/map/autonomous-agents');
      const edges = await page.locator('[data-graph-edge]').evaluateAll(paths => paths.map(path => Number(path.dataset.graphEdge)));
      ensure(edges.length > 0 && edges.length <= 12, 'Graph edge batch is empty or unbounded.');
      ensure(edges.every(index => incident('autonomous-agents').some(edge => edge.index === index)), 'Graph draws unrelated or fabricated edges.');
      ensure(await page.locator('#inspector h2').innerText() === 'Autonomous agents', 'Inspector selected record differs.');
      ensure((await page.locator('.plot-caption').innerText()).includes(`${edges.length} of ${incident('autonomous-agents').length} edges`), 'Subset denominator is not explicit.');
      ensure(await page.locator('#archive-count').innerText() === String(archive.length), 'Archive count differs.');
      ensure(await page.locator('#gap-count').innerText() === String(atlas.meta.coverage.gaps.length), 'Recording gap count differs from ledger.');
      const fonts = await page.evaluate(() => ({ body: getComputedStyle(document.body).fontFamily, heading: getComputedStyle(document.querySelector('main h2')).fontFamily, loaded: document.fonts.check('15px Barlow') && document.fonts.check('40px "Barlow Condensed"') }));
      ensure(fonts.loaded && fonts.heading.includes('Barlow Condensed'), 'Self-hosted typography did not load.');
      const dimensions = await overflow(page);
      ensure(dimensions.content <= width, `Page overflows ${JSON.stringify(dimensions)}.`);
      await capture(page, 'graph');
      await framing(page, 'graph');
      return { edges: edges.length, matching: incident('autonomous-agents').length, dimensions, fonts };
    });

    if (allInteractions) {
      await check('Graph pointer and native keyboard selection retain focus', async () => {
        await route(page, '#/map/autonomous-agents');
        const target = page.locator('[data-node="durable-agents"]');
        await target.click();
        await page.waitForFunction(() => location.hash.startsWith('#/map/durable-agents') && document.querySelector('#inspector h2')?.textContent === 'Durable agents');
        const keyboardTarget = page.locator('#route-nav [data-route="mcp"]');
        if (name === 'mobile') await page.locator('[data-toggle-navigation]').click();
        await keyboardTarget.focus();
        await page.keyboard.press('Enter');
        await page.waitForFunction(() => location.hash === '#/map/mcp' && document.querySelector('#inspector h2')?.textContent === 'MCP design guide');
        await route(page, '#/map/autonomous-agents');
        const node = page.locator('[data-node="durable-agents"]');
        await node.focus();
        await page.keyboard.press('Enter');
        await page.waitForFunction(() => document.querySelector('#inspector h2')?.textContent === 'Durable agents');
        const focus = await page.evaluate(() => ({ id: document.activeElement.dataset.node, visible: document.activeElement.matches(':focus-visible'), outline: getComputedStyle(document.activeElement).outlineWidth }));
        ensure(focus.id === 'durable-agents' && focus.visible && focus.outline !== '0px', `Native keyboard focus lost ${JSON.stringify(focus)}.`);
        return { focus };
      });

      await check('All relation filters and batches cover every matching edge exactly once', async () => {
        const results = [];
        for (const relation of ['all', ...relations]) {
          await route(page, '#/map/autonomous-agents' + (relation === 'all' ? '' : `?rel=${encodeURIComponent(relation)}`));
          const collected = [];
          let batches = 0;
          while (true) {
            const indices = await page.locator('[data-graph-edge]').evaluateAll(paths => paths.map(path => Number(path.dataset.graphEdge)));
            ensure(indices.length <= 12, 'Graph batch is not bounded.');
            collected.push(...indices);
            batches++;
            const next = page.locator('.plot-pagination a').filter({ hasText: 'Next' });
            if (!await next.count()) break;
            ensure(batches < 30, 'Graph pagination does not terminate.');
            const destination = await next.getAttribute('href');
            await next.click(); await changed(page, destination);
          }
          const expected = incident('autonomous-agents', relation).map(edge => edge.index);
          ensure(new Set(collected).size === collected.length, `Duplicate drawn edge in ${relation}.`);
          ensure(equal(collected.sort((a,b) => a-b), expected.sort((a,b) => a-b)), `Graph lost edge identities for ${relation}.`);
          results.push({ relation, edges: collected.length, batches });
        }
        return { results };
      });

      await check('Literal edge evidence survives pointer, keyboard and reload', async () => {
        await route(page, '#/map/autonomous-agents?rel=depends-on');
        const edge = page.locator('[data-graph-edge]').first();
        const index = Number(await edge.getAttribute('data-graph-edge'));
        const link = edge.locator('..');
        await link.scrollIntoViewIfNeeded();
        const point = await edge.evaluate(path => { const p = path.getPointAtLength(path.getTotalLength() * .62); const q = new DOMPoint(p.x,p.y).matrixTransform(path.getScreenCTM()); return {x:q.x,y:q.y}; });
        await page.mouse.click(point.x, point.y);
        await page.waitForSelector('.edge-evidence');
        ensure((await page.locator('.edge-evidence').innerText()).includes(atlas.edges[index].evidence), 'Clicked edge did not expose its literal evidence.');
        const before = new URL(page.url()).hash;
        await page.reload(); await ready(page);
        ensure(new URL(page.url()).hash === before && (await page.locator('.edge-evidence').innerText()).includes(atlas.edges[index].evidence), 'Edge deep link lost evidence on reload.');
        await route(page, '#/map/autonomous-agents');
        const button = page.locator('.relationship-button').last();
        const otherIndex = Number(await button.getAttribute('data-edge'));
        await button.focus(); await page.keyboard.press('Enter');
        await page.waitForSelector('.edge-evidence');
        ensure((await page.locator('.edge-evidence').innerText()).includes(atlas.edges[otherIndex].evidence), 'Keyboard edge button lost evidence.');
        const visible = await page.locator('.edge-evidence').evaluate(el => {const r=el.getBoundingClientRect();return {top:r.top,bottom:r.bottom,viewport:innerHeight};});
        ensure(visible.top < visible.viewport && visible.bottom > 0, 'Selected evidence is outside the visible panel.');
        await capture(page, 'edge-evidence');
        return { index, otherIndex, visible };
      });

      await check('Zoom is reversible and graph contains native link controls', async () => {
        await route(page, '#/map/autonomous-agents');
        const initial = await page.locator('#graph').getAttribute('viewBox');
        await page.locator('[data-zoom="in"]').click();
        const zoomed = await page.locator('#graph').getAttribute('viewBox');
        ensure(zoomed !== initial, 'Zoom did not change the rendered plot.');
        await page.locator('[data-zoom="out"]').click();
        ensure(await page.locator('#graph').getAttribute('viewBox') === initial, 'Zoom out did not reverse zoom.');
        await page.locator('[data-zoom="in"]').click(); await page.locator('[data-zoom="reset"]').click();
        ensure(await page.locator('#graph').getAttribute('viewBox') === initial, 'Zoom reset failed.');
        ensure(await page.locator('#graph [role="button"]').count() === 0, 'Graph uses fake button semantics.');
        ensure(await page.locator('#graph a[href]').count() > 0, 'Graph has no native navigable relationships.');
        return { initial, zoomed };
      });

      await check('Complete list preserves selected page and relationship filter', async () => {
        await route(page, '#/map/autonomous-agents?rel=supports');
        await page.locator('[data-display="list"]').click();
        await page.waitForSelector('.station-list');
        ensure(await page.locator('.station-list li').count() === atlas.pages.length, 'Complete list omits records.');
        const destination = await page.locator('.station-list a').nth(2).getAttribute('href');
        await page.locator('.station-list a').nth(2).click(); await changed(page, destination);
        const query = new URLSearchParams(new URL(page.url()).hash.split('?')[1]);
        ensure(query.get('display') === 'list' && query.get('rel') === 'supports', 'Record selection discarded presentation or relation filter.');
        await capture(page, 'record-list');
        return { records: atlas.pages.length, destination };
      });
    }

    await check('Matrix uses every real row and exact cell edge identities', async () => {
      await route(page, '#/map/autonomous-agents?display=matrix');
      ensure(await page.locator('.relationship-matrix tbody tr').count() === atlas.pages.length, 'Matrix omits records.');
      const cells = await page.locator('[data-matrix-row][data-matrix-topic]').evaluateAll(elements => elements.map(el => ({ row: el.dataset.matrixRow, topic: el.dataset.matrixTopic, indices: el.dataset.edgeIndices.split(',').map(Number), value: Number(el.textContent) })));
      for (const cell of cells) {
        const expected = atlas.edges.map((edge,index) => ({ ...edge,index })).filter(edge => (edge.source===cell.row && edge.target===cell.topic)||(edge.target===cell.row && edge.source===cell.topic)).map(edge=>edge.index);
        ensure(equal(cell.indices, expected) && cell.value===expected.length, `Matrix cell differs for ${cell.row} and ${cell.topic}.`);
      }
      const first = page.locator('[data-matrix-row][data-matrix-topic]').first();
      const destination = await first.getAttribute('href');
      const indices = (await first.getAttribute('data-edge-indices')).split(',').map(Number);
      await first.click(); await changed(page,destination);
      const actual = await page.locator('[data-cell-edge]').evaluateAll(links=>links.map(link=>Number(link.dataset.cellEdge)));
      ensure(equal(actual,indices),'Matrix detail lost edge identities.');
      const dimensions=await overflow(page); ensure(dimensions.content<=width,'Matrix overflows the document.');
      await capture(page,'matrix'); await framing(page,'matrix');
      return { rows:atlas.pages.length,positiveCells:cells.length,selectedEdges:actual,dimensions };
    });

    await check('Archive chronology and index each render the complete catalog',async()=>{
      await route(page,'#/archive');
      const count=await assertRecords(page,archive);
      const months=await page.locator('.chronology-month').count();
      ensure(months>0,'No dated chronology groups.');
      ensure(await page.locator('.timeline-overview button').count()===months,'Chronology chart month counts differ.');
      await capture(page,'archive'); await framing(page,'archive');
      await page.locator('[data-layout="index"]').click();
      await page.waitForSelector('.archive-table');
      await assertRecords(page,archive);
      const dimensions=await overflow(page);ensure(dimensions.content<=width,`Archive overflows ${JSON.stringify(dimensions)}.`);
      return {...count,months,dimensions};
    });

    if(allInteractions){
      await check('All collection, status, evidence, topic and recording filters match the corpus',async()=>{
        const filters=[
          ['type','episode',archive.filter(p=>!p.kind||p.kind==='episode')],
          ['type','workshop',archive.filter(p=>p.kind==='workshop')],
          ['type','supplement',archive.filter(p=>p.kind==='supplement')],
          ['type','design',atlas.pages.filter(p=>p.type==='design')],
          ['type','concept',atlas.pages.filter(p=>p.type==='concept')],
          ['status','historical',archive.filter(p=>p.status==='historical')],
          ['status','upcoming',archive.filter(p=>p.status==='upcoming')],
          ['status','evidence-gap',archive.filter(p=>p.status==='evidence-gap')],
          ['evidence','transcript',archive.filter(p=>(p.evidence_level||'').includes('transcript'))],
          ['evidence','notes',archive.filter(p=>(p.evidence_level||'').includes('notes'))],
          ['evidence','metadata-only',archive.filter(p=>p.evidence_level==='metadata-only')],
          ['availability','missing',archive.filter(p=>atlas.meta.coverage.gaps.includes(p.id))],
          ...guides.map(topic=>['topic',topic,archive.filter(p=>p.tags?.includes(topic))])
        ];
        const results=[];
        for(const[key,value,expected]of filters){await route(page,'#/archive');await page.locator(`#filter-${key}`).selectOption(value);await page.waitForFunction(({key,value})=>location.hash.includes(`${key}=${value}`),{key,value});await page.waitForTimeout(25);results.push({key,value,...await assertRecords(page,expected)});}
        await route(page,'#/archive?status=upcoming&topic=evals');await assertRecords(page,archive.filter(p=>p.status==='upcoming'&&p.tags?.includes('evals')));
        await page.locator('.reset-filters').click();await changed(page,'#/archive');await assertRecords(page,archive);
        return {results};
      });

      await check('Ordering, month navigation, filter focus and browser history work',async()=>{
        await route(page,'#/archive');await page.locator('#filter-sort').selectOption('oldest');await page.waitForTimeout(40);
        const oldest=await recordIDs(page);ensure(oldest.every((id,i)=>!i||(byId.get(id).date||'')>=(byId.get(oldest[i-1]).date||'')),'Date ordering differs.');
        await page.locator('#filter-sort').selectOption('title');await page.waitForTimeout(40);
        const titles=(await recordIDs(page)).map(id=>byId.get(id).title);ensure(titles.every((t,i)=>!i||titles[i-1].localeCompare(t)<=0),'Title ordering differs.');
        await route(page,'#/archive');const month=page.locator('.timeline-overview button').last();const section=await month.getAttribute('data-scroll-section');await month.click();
        ensure(await page.evaluate(()=>document.activeElement.id)===section,'Month navigation does not focus its group.');
        ensure(new URL(page.url()).hash==='#/archive','Month navigation replaces route.');
        await page.locator('#filter-status').focus();await page.keyboard.press('Shift+Tab');await page.keyboard.press('Tab');await page.locator('#filter-status').selectOption('historical');await page.waitForTimeout(40);
        const focus=await page.evaluate(()=>({id:document.activeElement.id,visible:document.activeElement.matches(':focus-visible')}));ensure(focus.id==='filter-status'&&focus.visible,'Filter focus was lost.');
        await route(page,'#/archive');const first=page.locator('.archive-title').first();const destination=await first.getAttribute('href');await first.click();await changed(page,destination);await page.goBack();await changed(page,'#/archive');await assertRecords(page,archive);await page.goForward();await changed(page,destination);
        return {oldest:oldest[0],focus,destination};
      });

      await check('Search includes body text, escapes query markup and supports shortcuts',async()=>{
        await route(page,'#/map/autonomous-agents');await page.keyboard.press('/');ensure(await page.locator('#search').evaluate(el=>el===document.activeElement),'Slash did not focus search.');
        await page.locator('#search').fill('cumulative budgets');await page.waitForFunction(()=>location.hash.includes('q=cumulative+budgets'));await page.waitForTimeout(30);
        const ids=await recordIDs(page);ensure(equal(ids,['autonomous-agents']),'Full body search differs for cumulative budgets.');
        await page.locator('#search').fill('<img src=x onerror=alert(1)>');await page.waitForFunction(()=>location.hash.includes('q=%3Cimg'));await page.waitForSelector('.empty-state');ensure(await page.locator('main img').count()===0,'Unescaped query injected markup.');
        await capture(page,'empty');await framing(page,'empty');
        await page.keyboard.press('Escape');await changed(page,'#/archive');await assertRecords(page,archive);
        return {matchingIDs:ids,escaped:true};
      });
    }

    await check('All 99 reader pages preserve literal titles, provenance and responsive reflow',async()=>{
      const failures=[];let internalLinks=0;let tables=0;let codeBlocks=0;
      for(const item of atlas.pages){
        await route(page,`#/page/${encodeURIComponent(item.id)}`);
        ensure(await page.locator('.reader-header h2').innerText()===item.title,`Reader title differs for ${item.id}.`);
        const dimensions=await overflow(page);if(dimensions.content>width)failures.push({id:item.id,...dimensions});
        const links=await page.locator('#reader-content a[href^="#/page/"]').evaluateAll(links=>links.map(link=>link.hash));
        for(const href of links){ensure(byId.has(idFrom(href)),`Broken reader wikilink ${href}.`);internalLinks++;}
        const sources=await page.locator('.reader-end a[href^="./source/"]').count();ensure(sources===item.sources.length,`Source count differs for ${item.id}.`);
        tables+=await page.locator('#reader-content table').count();codeBlocks+=await page.locator('#reader-content pre').count();
      }
      ensure(!failures.length,`Reader overflow ${JSON.stringify(failures.slice(0,6))}.`);
      await route(page,'#/page/autonomous-agents');await capture(page,'reader');await framing(page,'reader');
      return {readers:atlas.pages.length,internalLinks,tables,codeBlocks,overflow:failures};
    });

    await check('Gap records and upcoming entries preserve their different evidence limits',async()=>{
      await route(page,'#/archive?availability=missing');const expected=archive.filter(p=>atlas.meta.coverage.gaps.includes(p.id));await assertRecords(page,expected);
      ensure(await page.locator('.availability-label').count()===expected.length,'Recording gap labels missing.');
      await route(page,'#/page/aitw-059');ensure((await page.locator('.reader-header').innerText()).includes('Evidence gap'),'Gap status hidden.');await capture(page,'gap-reader');await framing(page,'gap-reader');
      await route(page,'#/archive?status=upcoming');const upcoming=archive.filter(p=>p.status==='upcoming');await assertRecords(page,upcoming);ensure((await page.locator('#main-content').innerText()).includes('Not evidence'),'Upcoming presented as evidence.');
      return {recordingGaps:expected.map(p=>p.id),statusGaps:archive.filter(p=>p.status==='evidence-gap').length,upcoming:upcoming.length};
    });

    if(allInteractions){
      await check('Reader links, source popup, section navigation and skip link work',async()=>{
        await route(page,'#/page/autonomous-agents');
        const toc=page.locator('.article-toc button').first();const section=await toc.getAttribute('data-scroll-section');const before=new URL(page.url()).hash;await toc.click();ensure(await page.evaluate(()=>document.activeElement.id)===section,'TOC did not focus heading.');ensure(new URL(page.url()).hash===before,'TOC changed reader route.');
        const source=page.locator('.reader-end .source-links a').filter({hasText:'Captured file'}).first();const popupPromise=context.waitForEvent('page');await source.click();const popup=await popupPromise;await popup.waitForLoadState('domcontentloaded');ensure(popup.url().includes('/source/'),'Captured file did not open preserved source.');ensure((await popup.locator('body').innerText()).length>100,'Sample captured source has no readable body.');await popup.close();
        const wiki=page.locator('#reader-content a[href^="#/page/"]').first();const destination=await wiki.getAttribute('href');await wiki.click();await changed(page,destination);ensure(await page.locator('.reader-header h2').innerText()===byId.get(idFrom(destination)).title,'Wikilink reader title differs.');
        await page.goto('about:blank');await route(page,'#/page/mcp');await page.keyboard.press('Tab');ensure(await page.locator('.skip-link').evaluate(el=>el===document.activeElement),'First tab misses skip link.');await page.keyboard.press('Enter');ensure(await page.evaluate(()=>document.activeElement.id)==='main-content','Skip did not focus main.');ensure(new URL(page.url()).hash==='#/page/mcp','Skip replaced reader route.');
        await route(page,'#/page/no-such-record');ensure((await page.locator('.empty-state').innerText()).includes('not in the atlas'),'No not-found state.');await page.locator('.empty-state a').click();await changed(page,'#/archive');await assertRecords(page,archive);
        await route(page,'#/page/%E0%A4%A');ensure(await page.locator('.empty-state').count()===1,'Malformed reader ID crashed.');
        return {section,destination,skipRoute:'#/page/mcp'};
      });
    }

    await check('Visible control sizing, text contrast and reduced motion',async()=>{
      await route(page,'#/map/autonomous-agents');
      const result=await page.evaluate(()=>{
        const rgb=value=>{const values=value.match(/[\d.]+/g)?.map(Number);return values?.length>=3?values:null;};
        const composite=(front,back)=>{const alpha=front[3]??1;return front.slice(0,3).map((c,i)=>c*alpha+back[i]*(1-alpha));};
        const background=element=>{let current=element;let result=[255,255,255];const stack=[];while(current){stack.push(getComputedStyle(current).backgroundColor);current=current.parentElement;}for(const value of stack.reverse()){const c=rgb(value);if(c)result=composite(c,result);}return result;};
        const lum=c=>c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
        const low=[];const undersized=[];let measured=0;
        for(const element of document.querySelectorAll('body *')){
          if(element.closest('svg')||!element.getClientRects().length||['SCRIPT','STYLE','OPTION'].includes(element.tagName))continue;
          const r=element.getBoundingClientRect();if(r.width<=0||r.height<=0||r.right<0||r.left>innerWidth)continue;
          const text=[...element.childNodes].filter(node=>node.nodeType===3).map(node=>node.textContent.trim()).join('');
          const css=getComputedStyle(element);
          if(text){const fg=rgb(css.color);if(fg){const bg=background(element);const a=lum(fg),b=lum(bg);const contrast=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);const size=parseFloat(css.fontSize);const large=size>=24||(size>=18.66&&Number(css.fontWeight)>=700);if(contrast<(large?3:4.5)-.02)low.push({tag:element.tagName,class:element.className,text:text.slice(0,70),contrast:Number(contrast.toFixed(2)),size});measured++;}}
          if(element.matches('button,select,input,.view-nav a,.route-nav a,.primary-button')){if(r.width<24||r.height<24)undersized.push({text:element.textContent.slice(0,40),width:r.width,height:r.height});}
        }
        return {lowContrast:low,undersized,measured,transition:getComputedStyle(document.querySelector('.graph-edge')).transitionDuration,minimumUIText:Math.min(...[...document.querySelectorAll('.node-kind,.node-direction,.visual-note,.source-links,.coverage-visual,.route-code')].filter(el=>el.getClientRects().length).map(el=>parseFloat(getComputedStyle(el).fontSize)))};
      });
      ensure(!result.lowContrast.length,`Text contrast violations ${JSON.stringify(result.lowContrast.slice(0,8))}.`);
      ensure(!result.undersized.length,'Control below 24px absolute floor.');
      ensure(result.transition==='0s','Reduced motion did not disable graph transition.');
      ensure(result.minimumUIText>=12,'Small UI text below 12px.');
      return result;
    });
    await context.close();
  }

  viewportName='accessibility';
  await check('Mobile navigation hover retains rail contrast and reveals real destinations',async()=>{
    const context=await browser.newContext({viewport:{width:375,height:812},reducedMotion:'reduce',isMobile:false,hasTouch:false});
    const page=await context.newPage();await route(page,'#/map/autonomous-agents');
    const control=page.locator('[data-toggle-navigation]');await control.hover();
    const colors=await control.evaluate(el=>({foreground:getComputedStyle(el).color,background:getComputedStyle(el).backgroundColor}));
    const ratio=([foreground,background])=>{const lum=value=>value.match(/[\d.]+/g).slice(0,3).map(Number).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);const a=lum(foreground),b=lum(background);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);};
    const contrast=ratio([colors.foreground,colors.background]);ensure(contrast>=4.5,`Navigation hover contrast ${contrast}.`);
    await control.click();ensure(await control.getAttribute('aria-expanded')==='true','Mobile navigation did not open.');ensure(await page.locator('#route-nav a').count()===6,'Mobile navigation omits design destinations.');
    await page.locator('[data-route="mcp"]').click();await page.waitForFunction(()=>document.querySelector('#inspector h2')?.textContent==='MCP design guide');
    await context.close();return {colors,contrast,designDestinations:6};
  });
  await check('Intrinsic plot scrolling works with keyboard at narrow width',async()=>{
    const context=await browser.newContext({viewport:{width:375,height:812},reducedMotion:'reduce'});const page=await context.newPage();
    await route(page,'#/map/autonomous-agents');const scroll=page.locator('.graph-scroll');await scroll.focus();await page.keyboard.press('ArrowRight');await page.keyboard.press('ArrowRight');await page.waitForTimeout(160);
    const result=await scroll.evaluate(el=>({left:el.scrollLeft,viewport:el.clientWidth,total:el.scrollWidth}));ensure(result.left>0,'Keyboard did not pan the bounded graph.');ensure((await overflow(page)).content===375,'Graph panning overflows page.');
    await context.close();return result;
  });
  await check('Two-hundred-percent zoom equivalent retains ordinary-content reflow',async()=>{
    const context=await browser.newContext({viewport:{width:640,height:450},deviceScaleFactor:2,reducedMotion:'reduce'});const page=await context.newPage();const measures=[];
    for(const fragment of ['#/map/autonomous-agents','#/archive','#/page/autonomous-agents']){await route(page,fragment);const dimensions=await overflow(page);ensure(dimensions.content<=640,`Zoom-equivalent overflow ${fragment}.`);measures.push({fragment,...dimensions});}
    await context.close();return {method:'1280px display represented as 640 CSS pixels at scale2, not an unverified browser-menu zoom',measures};
  });

  viewportName='states';
  await check('Loading and error states are real and retry restores the atlas',async()=>{
    const context=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});const page=await context.newPage();
    let release;const hold=new Promise(resolve=>release=resolve);let fail=false;
    await page.route('**/atlas.json',async route=>{await hold;if(fail)await route.fulfill({status:503,body:'Unavailable'});else await route.continue();});
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});await page.waitForSelector('.load-state');ensure(await page.locator('#main-content').getAttribute('aria-busy')==='true','Loading state not busy.');await capture(page,'loading');
    fail=true;release();await page.waitForSelector('[data-retry]');ensure(await page.locator('#main-content').getAttribute('aria-busy')==='false','Error state stays busy.');await capture(page,'error');
    fail=false;await page.locator('[data-retry]').click();await page.waitForSelector('#graph');ensure(await page.locator('#inspector h2').innerText()==='Autonomous agents','Retry did not recover.');await context.close();return {loading:true,error:true,retry:true};
  });

  viewportName='shared';
  await check('Every captured source resolves over the real local server',async()=>{
    const sources=[...new Set(atlas.pages.flatMap(page=>page.sources.map(source=>source.path)))];const failed=[];const empty=[];
    for(const source of sources){const response=await network.request.get(new URL('source/'+source.split('/').map(encodeURIComponent).join('/'),baseURL).href);if(!response.ok())failed.push({source,status:response.status()});else if(!(await response.body()).length)empty.push(source);}
    ensure(!failed.length,`Captured source URLs failed ${JSON.stringify(failed)}.`);
    report.warnings.push(...empty.map(source=>({type:'preserved-upstream-empty-file',source})));
    return {total:sources.length,failed,empty};
  });
  await check('All tested assets stayed unchanged and equal source build output',async()=>{
    const finalHashes={};for(const asset of Object.keys(initialHashes)){const response=await network.request.get(new URL(asset,baseURL).href);finalHashes[asset]=sha(await response.body());ensure(finalHashes[asset]===sha(await fs.readFile(path.join(root,'dist',asset))),`${asset} served bytes differ from disk.`);}
    ensure(equal(initialHashes,finalHashes),'Built assets changed during browser QA.');return {hashes:finalHashes};
  });
  await network.close();
}catch(error){report.fatalError={message:error.message,stack:error.stack};process.exitCode=2;}
finally{
  if(browser)await browser.close();report.browserClosed=Boolean(browser);report.finishedAt=new Date().toISOString();
  report.summary={passed:report.checks.filter(check=>check.passed).length,failed:report.checks.filter(check=>!check.passed).length,errors:report.errors.length,screenshots:report.screenshots.length};
  await save();console.log(JSON.stringify({report:reportPath,summary:report.summary,failures:report.checks.filter(check=>!check.passed),errors:report.errors,fatalError:report.fatalError},null,2));
  if((report.summary.failed||report.errors.length)&&!process.exitCode)process.exitCode=1;
}
