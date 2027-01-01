/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Does the lab cover CompTIA A+ Core 2 (220-1202) and Network+ (N10-009)? Every subject of the word lists must occur in a text,
// and nearly all of them in the lesson of their own objective. Every objective has a reading and questions, the practice exams have
// the weights of the real ones, and the right answer of a question must not give itself away by its length.
import { courses } from '../js/course/index.js'; import { PREP } from '../js/exams.js'; import { ACRONYMS } from '../js/acronyms.js'; import { TERMS as A } from './aplus-terms.mjs'; import { TERMS as N } from './netplus-terms.mjs';
let bad = 0; const fail = (...t) => { bad++; console.log('  ' + t.join(' ')); };
const items = courses.flatMap(c => c.chapters.flatMap(k => k.items.map(i => ({ c: c.id, i, t: [i.title, i.body, i.task, i.key, i.after, i.direction, i.debrief, i.linux, ...(i.anatomy ?? []).flat(), ...(i.goals ?? []).map(g => g.text), ...(i.rows ?? []).flat(), ...(i.talk?.steps ?? []).flatMap(s => [s.say, ...s.opts.flatMap(o => [o.t, o.note])]), ...(i.questions ?? []).flatMap(q => [q.s, ...q.o, q.why])].join('\n') })))), by = new Map(items.map(x => [x.i.id, x]));
for (const [id, TERMS, count, weights, least] of [['aplus', A, 36, [28, 28, 23, 21], 200], ['netplus', N, 25, [23, 20, 19, 14, 24], 155]]) {
  const p = PREP[id], own = items.filter(x => x.c === id), obj = q => by.get(q.ref)?.c === id ? by.get(q.ref).i.obj : undefined; let n = 0, home = 0; const away = [];
  for (const [o, list] of Object.entries(TERMS)) { const mine = own.filter(x => x.i.obj === o || (x.i.questions ?? []).some(q => obj(q) === o)); for (const r of list) { n++; if (mine.some(x => r.test(x.t))) home++; else if (items.some(x => r.test(x.t))) away.push(`${o} ${r.source}`); else fail(id, o, 'does not mention', r.source); } }
  if (p.objectives.length !== count || p.objectives.some(([o]) => !TERMS[o])) fail(id, 'the page does not show all objectives');
  const qs = own.flatMap(x => x.i.questions ?? []); for (const q of qs) if (!obj(q)) fail(id, 'a question belongs to no objective:', q.s);
  for (const [o, , more] of p.objectives) { if (!own.some(x => x.i.obj === o && x.i.kind === 'reading')) fail(id, o, 'has no reading'); if (qs.filter(q => obj(q) === o).length < 3) fail(id, o, 'has fewer than three questions'); for (const m of more) if (!by.has(m)) fail(id, o, 'points to a lesson that does not exist:', m); }
  const parts = by.get(p.exam).i.draw.parts, sum = parts.reduce((s, x) => s + x[2], 0); if (sum !== 90) fail(id, 'the practice exam has', sum, 'questions');
  parts.forEach(([a, from, k], i) => { const pool = from.reduce((s, x) => s + by.get(x).i.questions.length, 0), pc = Math.round(100 * k / sum); if (Math.abs(pc - weights[i]) > 1) fail(a, 'has', pc, 'percent'); if (pool < k * 1.15) fail(a, `has only ${pool} questions, and the exam wants ${k}`); });
  const long = qs.filter(q => q.o[0].length > Math.max(...q.o.slice(1).map(x => x.length)) * 1.25), share = Math.round(100 * long.length / qs.length); if (share > 20) fail(id, `in ${share} percent of the questions the right answer is clearly the longest`);
  if (new Set(qs.map(q => q.s)).size !== qs.length) fail(id, 'a question appears twice'); const ac = ACRONYMS.filter(a => a[3].includes(p.list)); if (ac.length < least || new Set(ac.map(a => a[0])).size !== ac.length) fail(id, 'the list of acronyms is not complete:', ac.length);
  if (process.argv.includes('list')) console.log(away.join('\n') + '\n' + long.map(q => '  long: ' + q.o[0]).join('\n'));
  console.log(`${p.name}: ${p.objectives.length} objectives, ${n} subjects, ${home} of them in their own lesson, ${qs.length} questions (${share}% with a long right answer), ${ac.length} acronyms`);
}
if (ACRONYMS.some(a => a.length !== 4 || a.some(x => !x))) fail('an acronym is incomplete'); console.log(`${bad} problems`); process.exit(bad ? 1 : 0);
