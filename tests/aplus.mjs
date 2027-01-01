/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Does the lab cover CompTIA A+ Core 2 (220-1202)? Every subject of tests/aplus-terms.mjs must occur in a text, and nearly
// all of them in the lesson of their own objective. Every objective has a reading and questions, the practice exam has the
// weights of the real one, and the right answer of a question must not give itself away by its length.
import { courses } from '../js/course/index.js'; import { TERMS } from './aplus-terms.mjs'; import { OBJECTIVES } from '../js/exams.js'; import { ACRONYMS } from '../js/acronyms.js';
let bad = 0; const fail = (...t) => { bad++; console.log('  ' + t.join(' ')); };
const items = courses.flatMap(c => c.chapters.flatMap(k => k.items.map(i => ({ c: c.id, i, t: [i.title, i.body, i.task, i.key, i.after, i.direction, i.debrief, i.linux, ...(i.anatomy ?? []).flat(), ...(i.goals ?? []).map(g => g.text), ...(i.rows ?? []).flat(), ...(i.talk?.steps ?? []).flatMap(s => [s.say, ...s.opts.flatMap(o => [o.t, o.note])]), ...(i.questions ?? []).flatMap(q => [q.s, ...q.o, q.why])].join('\n') })))), by = new Map(items.map(x => [x.i.id, x]));
let n = 0, own = 0; const away = [];
for (const [o, list] of Object.entries(TERMS)) { const mine = items.filter(x => x.i.obj === o || (x.i.questions ?? []).some(q => by.get(q.ref)?.i.obj === o)); for (const r of list) { n++; if (mine.some(x => r.test(x.t))) own++; else if (items.some(x => r.test(x.t))) away.push(`${o} ${r.source}`); else fail(o, 'does not mention', r.source); } }
if (OBJECTIVES.length !== 36 || OBJECTIVES.some(([o]) => !TERMS[o])) fail('the page does not show the 36 objectives');
const qs = items.filter(x => x.c === 'aplus').flatMap(x => x.i.questions ?? []);
for (const [o, , more] of OBJECTIVES) { if (!items.some(x => x.i.obj === o && x.i.kind === 'reading')) fail(o, 'has no reading'); if (qs.filter(q => by.get(q.ref)?.i.obj === o).length < 3) fail(o, 'has fewer than three questions'); for (const id of more) if (!by.has(id)) fail(o, 'points to a lesson that does not exist:', id); }
const parts = by.get('a-exam').i.draw.parts, sum = parts.reduce((s, p) => s + p[2], 0); if (sum !== 90) fail('the practice exam has', sum, 'questions'); parts.forEach(([a, from, k], i) => { const pool = from.reduce((s, id) => s + by.get(id).i.questions.length, 0), pc = Math.round(100 * k / sum); if (Math.abs(pc - [28, 28, 23, 21][i]) > 1) fail(a, 'has', pc, 'percent'); if (pool < k) fail(a, `has only ${pool} questions, and the exam wants ${k}`); });
const longest = qs.filter(q => q.o[0].length > Math.max(...q.o.slice(1).map(x => x.length)) * 1.25).length, share = Math.round(100 * longest / qs.length); if (share > 40) fail(`in ${share} percent of the questions the right answer is clearly the longest`);
if (new Set(qs.map(q => q.s)).size !== qs.length) fail('a question appears twice'); if (ACRONYMS.length < 200 || ACRONYMS.some(a => a.length !== 3 || a.some(x => !x)) || new Set(ACRONYMS.map(a => a[0])).size !== ACRONYMS.length) fail('the list of acronyms is not complete');
if (process.argv.includes('list')) console.log(away.join('\n'));
console.log(`A+ Core 2: ${OBJECTIVES.length} objectives, ${n} subjects, ${own} of them in their own lesson, ${qs.length} questions (${share}% with a long right answer), ${ACRONYMS.length} acronyms, ${bad} problems`); process.exit(bad ? 1 : 0);
