/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The whole program in a real browser: opens every page, solves every task through the page itself, and looks for
// errors, dead links and text that does not fit.   node tests/browser.mjs [chromium|firefox|webkit|phone] [pattern]
// Needs Playwright (npx playwright install). It is not a part of npm test; .github/workflows/tests.yml runs it.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), require = createRequire(import.meta.url), pw = require(process.env.PLAYWRIGHT ?? 'playwright');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };
const server = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html')); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404).end(); return; } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] ?? 'application/octet-stream' }).end(fs.readFileSync(f)); });
await new Promise(ok => server.listen(0, '127.0.0.1', ok)); const U = `http://127.0.0.1:${server.address().port}/`;
const [, , what = 'chromium', pattern = '.'] = process.argv, phone = what === 'phone', engine = phone ? 'webkit' : what;
const b = await pw[engine].launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--no-sandbox'] } : {}), cx = await b.newContext(phone ? { ...pw.devices['iPhone 13'], reducedMotion: 'reduce' } : { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }), p = await cx.newPage(); p.setDefaultTimeout(8000);
const err = []; let cur = 'start'; const bad = t => err.push(`${cur}: ${t}`);
p.on('console', m => m.type() === 'error' && bad(m.text())); p.on('pageerror', e => bad('crash ' + e.message)); p.on('response', r => r.status() >= 400 && bad(r.status() + ' ' + r.url()));
const { courses } = await import('../js/course/index.js'), every = courses.flatMap(c => c.chapters.flatMap(k => k.items)), ids = new Set(every.map(i => i.id)), all = every.filter(i => new RegExp(pattern).test(i.id)), user = 'alex', own = t => t.replaceAll('{user}', user);
const onTerm = () => p.evaluate(() => document.body.classList.contains('termpane'));
let twice = 0;
const pane = async t => { if (!phone || !await p.isVisible('#mtabs')) return; for (let i = 0; i < 4; i++) { if (await onTerm() === (t === 'term')) { twice += i > 1; return; } await p.click(t === 'term' ? '#tabTerm' : '#tabLesson', { timeout: 3000 }).catch(() => {}); } bad(`the ${t} tab does not open; at its place is ` + await p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e ? e.tagName + '#' + e.id + '.' + e.className : 'nothing'; }, t === 'term' ? '#tabTerm' : '#tabLesson')); }, wide = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
const type = async l => { await p.fill('#in', l); await p.press('#in', 'Enter'); };
let done = 0, need = 0;
for (const h of ['', 'employers', 'record/sample', 'guide/network', 'guide/commands', 'guide/numbers', 'guide/people', 'guide/words', 'guide/ideas']) { cur = h || 'start page'; await p.goto(U + '#/' + h); await p.waitForTimeout(150); if (!await p.locator('h1:visible').count()) bad('no heading'); if (await wide() > 1) bad('wider than the screen'); }
for (const it of all) {
  cur = it.id; try {
    await p.goto(U + '#/' + it.id); await p.waitForFunction(t => document.querySelector('#lesson h1')?.textContent === t, it.title);
    const s = await p.evaluate(() => ({ text: document.querySelector('#lesson').innerText, links: [...document.querySelectorAll('#lesson a,#nav a')].map(a => a.getAttribute('href')) }));
    if (/\{user\}|undefined|\[object|NaN/.test(s.text)) bad('a gap in the text'); if (await wide() > 1) bad('wider than the screen'); for (const l of s.links) if (l?.startsWith('#/') && !ids.has(l.slice(2)) && l !== '#/' && !l.startsWith('#/record')) bad('dead link ' + l);
    const steps = it.kind === 'talk' ? it.talk.steps.map((q, n) => ({ say: [n, q.opts.findIndex(o => o.v === 2)] })) : it.sol; if (!steps) continue; need++;
    for (const c of steps) {
      if (c.say) { await pane('lesson'); const n = await p.locator('.bub.me').count(); await p.click(`.say[data-j="${c.say[1]}"]`); await p.waitForFunction(k => document.querySelectorAll('.bub.me').length > k, n); } else if (typeof c === 'string') { await pane('term'); await type(own(c)); }
      else { await pane('term'); await type('notepad ' + own(c.edit)); await p.waitForSelector('#editor[open]'); await p.fill('#editor textarea', own(c.text)); await p.click('.edsave'); await p.click('.edclose'); }
    }
    await pane('lesson'); if (it.kind === 'practice') await p.click('.handrow .handin');
    if (await p.locator(it.kind === 'practice' ? '#verdict.pass' : it.kind === 'talk' ? '.bend' : '#solved').count()) done++; else bad('not solved');
  } catch (e) { bad('stopped: ' + e.message.split('\n')[0]); }
}
// A solved task takes a phone back to the lesson after a moment. Whoever has opened the next one by then must stay where they are.
if (phone && pattern === '.') { cur = 'moving on quickly'; const [x, y] = all.filter(i => i.kind === 'lesson' && Array.isArray(i.sol) && i.sol.every(s => typeof s === 'string')); await p.goto(U + '#/' + x.id); await p.click('#restart').catch(() => {}); await pane('term'); for (const c of x.sol) await type(own(c)); await p.goto(U + '#/' + y.id); await pane('term'); await p.waitForTimeout(1300); if (!await onTerm()) bad('the terminal of the next lesson was closed'); }
cur = 'work record'; if (all.some(i => i.kind === 'practice')) { await p.goto(U + '#/record/work'); await p.waitForTimeout(200); const n = await p.locator('.jobs li').count(); if (n !== all.filter(i => i.kind === 'practice').length) bad(`shows ${n} tickets`); await p.reload(); await p.waitForTimeout(300); if (await p.locator('.jobs li').count() !== n) bad('is gone after a reload'); }
console.log(`${what} ${b.version()}: ${all.length} pages, ${done} of ${need} tasks solved through the page, ${err.length} problems${twice ? `, a tab needed a second tap ${twice} times` : ''}`); for (const e of [...new Set(err)].slice(0, 25)) console.log('  ' + e);
await b.close(); server.close(); process.exit(err.length || done !== need ? 1 : 0);
