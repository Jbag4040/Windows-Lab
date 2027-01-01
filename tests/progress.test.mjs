/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Review, closing of tickets, merging of two devices, exams and interview questions: everything without a page.
import { due, next, today, STEPS } from '../js/review.js';
import { PRIO, judgePriority, judgeNote, secrets } from '../js/desk.js';
import { merge } from '../js/account.js';
import { EXAMS } from '../js/exams.js';
import { QUESTIONS, story } from '../js/interview.js';
import { courses } from '../js/course/index.js';
let bad = 0, n = 0; const ok = (t, c) => { n++; if (!c) { bad++; console.log('  FAIL', t); } }, eq = (t, a, b) => ok(`${t}: ${JSON.stringify(a)}`, JSON.stringify(a) === JSON.stringify(b));
const items = courses.flatMap(c => c.chapters.flatMap(k => k.items)), ids = new Set(items.map(i => i.id)), tickets = courses.find(c => c.id === 'practice').chapters.flatMap(k => k.items), chapters = new Set(courses.flatMap(c => c.chapters.map(k => k.id)));

const d = today(), t = Date.now(); eq('a lesson from today waits until tomorrow', due([['a', t]], {}, d), []); eq('one from yesterday is due', due([['a', t - 864e5]], {}, d), ['a']); eq('the longest overdue comes first', due([['a', t - 2 * 864e5], ['b', t - 9 * 864e5], ['c', 1]], { c: [3, d + 1] }, d), ['b', 'a']);
let e = null, days = []; for (let i = 0; i < 8; i++) { e = next(e, 0, true); days.push(e[1]); } eq('the breaks grow', days.slice(0, 5), STEPS.slice(1)); eq('and then stay', days.slice(-3), [90, 90, 90]); eq('with help it is tomorrow', next([4, 9], 100, false), [0, 101]); eq('the calendar day is the one of the learner', today(new Date(2026, 11, 31, 23, 59).getTime()), today(new Date(2026, 11, 31, 0, 1).getTime()));

for (const x of tickets) { ok('no priority: ' + x.id, PRIO.has(x.id)); const s = story(x); ok('interview: ' + x.id, s.length === 5 && !/undefined/.test(JSON.stringify(s))); } ok('no priority too many', PRIO.size === tickets.length);
ok('the same priority', judgePriority('p-ransom', 1).ok); ok('one step apart', judgePriority('p-ransom', 2).near); ok('two steps apart', !judgePriority('p-ransom', 3).near && /said 1/.test(judgePriority('p-ransom', 3).text));
const good = { s: 'Nobody could print in accounting', c: 'The spooler on PRN01 had crashed on a damaged job', f: 'Deleted the job, started Spooler', p: 'Test page printed, confirmed by d.okafor', r: 'One damaged document had blocked all others. I removed it, and your printer works again.' }, all = (o, log) => judgeNote({ ...good, ...o }, log).filter(x => !x[0]).length;
eq('a good note', all({}), 0); eq('no cause', all({ c: '' }), 1); eq('an honest “not found”', all({ c: 'not found' }), 0); eq('no proof', all({ p: 'ok' }), 1); eq('no machine', judgeNote({ s: 'could not print today', c: 'service crashed', f: 'started it', p: 'user says it works' }).filter(x => !x[0]).length, 1); eq('a command for the customer', all({ r: 'I used Restart-Service on the print server and now it should work again.' }), 1); eq('no answer is allowed', judgeNote({ ...good, r: '' }).length, 6);
const log = ["$p = ConvertTo-SecureString 'Harbor-7319-Temp' -AsPlainText -Force", "$q = 'Second-Secret-1' | ConvertTo-SecureString -AsPlainText -Force", 'cmdkey /add:FS01 /user:x /pass:Third-Secret']; eq('passwords are found', secrets(log), ['Harbor-7319-Temp', 'Second-Secret-1', 'Third-Secret']); eq('a password in the note', all({ f: 'New password Harbor-7319-Temp for d.okafor' }, log), 1);

const S = o => ({ v: 1, name: '', done: {}, best: {}, last: {}, rv: {}, note: {}, z: 0, ...o }), m = merge(S({ name: 'Ann', done: { a: 5, b: 9 }, best: { q: 80 }, rv: { a: [1, 10] }, note: { p: { n: 1, s: 'old', t: 3 } } }), S({ name: 'Bea', done: { b: 7, c: 8 }, best: { q: 70, r: 100 }, rv: { a: [2, 20] }, note: { p: { n: 2, s: 'new', t: 4, evil: {} } }, last: { basics: 'x' } }));
eq('nothing is lost', m.done, { a: 5, b: 7, c: 8 }); eq('the best result counts', m.best, { q: 80, r: 100 }); eq('the later review counts', m.rv, { a: [2, 20] }); eq('the later note counts', m.note, { p: { n: 2, s: 'new', t: 4 } }); eq('the name of this device', m.name, 'Ann'); eq('where somebody was', m.last, { basics: 'x' });
const w = merge(S({ z: 100 }), S({ done: { a: 50, b: 150 }, best: { q: 90 }, rv: { a: [1, 2] } })); eq('deleted means deleted', [w.done, w.best, w.rv, w.z], [{ b: 150 }, {}, {}, 100]); const w2 = merge(S({ done: { a: 50 }, best: { q: 9 } }), S({ z: 100, done: { k: 120 } })); eq('also on the other device', [w2.done, w2.best, w2.z], [{ k: 120 }, {}, 100]);
for (const x of [null, 5, 'x', [], { done: 7, best: [], rv: { a: 5 }, note: { p: null } }, { done: { '<b>': 5, a: 'x', c: -1 } }]) eq('nonsense from the server', merge(S({ done: { a: 1 } }), x).done, { a: 1 });
ok('merging twice changes nothing', JSON.stringify(merge(m, m)) === JSON.stringify(merge(merge(m, m), m)));

for (const x of EXAMS) for (const a of x.areas) { ok(`exam ${x.id}: ${a[0]}`, a[2].length && a[2].every(c => chapters.has(c)) && a[3] >= 0 && a[3] <= 3); } for (const q of QUESTIONS) ok('question: ' + q[0], q.length === 4 && ids.has(q[3]));
for (const f of ['desk', 'exams', 'interview', 'review', 'report', 'account', 'account-ui', 'app']) ok('a long dash in ' + f, !(await import('node:fs')).readFileSync(new URL(`../js/${f}.js`, import.meta.url), 'utf8').includes('\u2014'));
console.log(`progress: ${n} checks, ${bad} problems`); process.exit(bad ? 1 : 0);
