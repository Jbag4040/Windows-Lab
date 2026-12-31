/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The work record: a shared link survives the journey, a damaged one is refused, and nothing in it becomes markup.
import { pack, unpack, recordHtml, employersHtml, sample } from '../js/work.js';
import { courses } from '../js/course/index.js';
let bad = 0; const ok = (t, c) => { if (!c) { bad++; console.log('  FAIL', t); } };
const practice = courses.find(c => c.id === 'practice'), index = new Map(courses.flatMap(c => c.chapters.flatMap(k => k.items.map(item => [item.id, { item }])))), all = practice.chapters.flatMap(k => k.items.map(i => i.id));
const t = Date.UTC(2026, 10, 30, 15), full = new Map(all.map((id, i) => [id, t + (i % 9) * 864e5])), code = pack('Zoë Müller-Ōta', full), back = unpack(code, index);
ok('all tickets arrive', back?.done.size === all.length); ok('the name arrives', back?.name === 'Zoë Müller-Ōta'); ok('the day stays the same', [...full].every(([id, x]) => Math.floor(x / 864e5) === Math.floor(back.done.get(id) / 864e5))); ok('the link is short enough for a message', code.length < 2600); ok('the link needs no escaping', /^[\w-]+$/.test(code));
for (const c of ['', 'x', code.slice(0, -9), code.slice(9), '%%%', btoa('null'), btoa('{"v":1}'), btoa('{"v":1,"n":"a","d":{}}'), btoa('{"v":1,"n":"a","d":{"20000":"p"}}'), btoa('{"v":1,"n":"a","d":{"99999999":["holiday"]}}'), btoa('{"v":1,"n":"a","d":{"20800":["nonsense",5,null]}}'), 'A'.repeat(1e6)]) ok('refused: ' + c.slice(0, 30), unpack(c, index) === null);
const evil = unpack(pack('<img src=x onerror=alert(1)>', new Map([['p-holiday', t]])), index); ok('a name is only text', !/<img/.test(recordHtml(practice, { kind: 'shared', ...evil, log: () => null })));
const s = recordHtml(practice, sample(index)); ok('the sample says that it is one', /This is a sample/.test(s)); ok('the sample shows commands', /Unlock-ADAccount/.test(s)); ok('no gaps in the text', !/undefined|NaN|\{user\}/.test(s + employersHtml(practice)));
for (const h of (s + employersHtml(practice)).matchAll(/href="#\/([\w-]+)"/g)) ok('a link leads nowhere: ' + h[1], index.has(h[1]) || h[1] === 'employers');
console.log(`record: ${bad} problems, a full record is a link of ${code.length} characters`); process.exit(bad ? 1 : 0);
