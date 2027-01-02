/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Helpers for the lesson files. A lesson starts on a prepared network, so it can be opened at any time.
//   on: { on: machine, kind: 'cmd' | 'ps', elevated, admin, cwd }     sol: the reference solution; the tests replay it
// A step of a solution is a command, or { edit: path, text } for a file that is written in the editor (notepad).
const cmds = l => l.filter(s => typeof s === 'string' || s.edit);
const first = s => typeof s === 'string' ? s : `notepad ${s.edit}`;
const word = s => { if (typeof s === 'object' && 'say' in s) return 'talk'; const t = first(s).trim().replace(/^\$[\w.:]+\s*[+]?=\s*/, '').replace(/^[(&\s]+/, ''); const w = t.split(/\s+/), two = { net: 2, sc: 2, reg: 2, netsh: 3, schtasks: 2, wevtutil: 2, ssh: 2, winrm: 2, wbadmin: 2, pktmon: 2, auditpol: 2, repadmin: 2, dism: 1, shutdown: 1 }[w[0].toLowerCase()] ?? 1; return w.slice(0, two).join(' ').replace(/[;)]+$/, ''); };
const ps = a => (Array.isArray(a) ? a : [a]).join('\n\n');
export const L = (id, title, o) => ({ id, title, kind: 'lesson', start: { ...o.on, setup: o.setup, cwd: o.cwd }, body: ps(o.body), anatomy: o.anatomy, linux: o.linux, key: o.key, task: o.task, sol: o.sol, tools: [...new Set(cmds(o.sol).map(word))], check: o.check, expectErrors: o.expectErrors });
export const S = (id, title, o) => ({ id, title, kind: 'scenario', start: { ...o.on, setup: o.setup, cwd: o.cwd }, body: ps(o.body), key: o.key, talk: o.talk, goals: o.goals.map(([text, check]) => ({ text, check })), sol: o.sol, tools: [...new Set(cmds(o.sol).map(word))], check: v => o.goals.every(g => g[1](v)), hint1: o.hint, expectErrors: o.expectErrors });
export const R = (id, title, ...body) => ({ id, title, kind: 'reading', body: ps(body) });
export const Q = (s, o, why, ref) => ({ s, o, why, ref }); // the first option is the right one; the page shuffles them
export const K = (id, title, qs, o = {}) => ({ id, title, kind: 'quiz', pass: 80, questions: qs, ...o });
export const same = (a, b) => String(a ?? '').toLowerCase() === String(b ?? '').toLowerCase();
export const has = (s, ...ws) => ws.every(w => w instanceof RegExp ? w.test(s ?? '') : (s ?? '').toLowerCase().includes(w.toLowerCase()));
export const labels = (t, ...ks) => ks.every(k => new RegExp(`^\\s*${k}\\s*[:：]\\s*\\S+`, 'mi').test(t ?? '')); // "Cause: ..." lines in a note
// A practice scenario: a ticket, and what is expected of the work. Nothing is checked while the learner works. The
// work is handed in, and then it is a pass or a fail.   expect: [[what must be true, check, what is said if it is not]]
export const P = (id, title, o) => ({ id, title, kind: 'practice', start: { ...o.on, setup: o.setup, cwd: o.cwd }, from: o.from, body: ps(o.body), expect: o.expect.map(([text, check, miss]) => ({ text, check, miss })), sol: o.sol, tools: [...new Set(cmds(o.sol).map(word))], check: v => o.expect.every(e => e[1](v)), talk: o.talk, direction: o.direction, debrief: ps(o.debrief), key: o.key, source: o.source, area: o.area, resume: o.resume, expectErrors: o.expectErrors });
// A conversation: the customer says something, and the learner chooses an answer.
//   steps: [{ say, opts: [[answer, value, reaction, note], ...] }]     value: 2 good, 1 acceptable, 0 does harm
// On its own it is a lesson (T). A ticket or a scenario may contain one as well (talk: ...).
export const talk = (who, ...steps) => ({ who, steps: steps.map(([say, ...opts]) => ({ say, opts: opts.map(([t, v, re, note]) => ({ t, v, re, note })) })) });
export const T = (id, title, o) => ({ id, title, kind: 'talk', body: ps(o.body), talk: o.talk, key: o.key, after: ps(o.after ?? []) });
export const talked = v => !!v.talk && v.talk.picks.length === v.talk.steps.length && v.talk.picks.every((p, i) => v.talk.steps[i].opts[p].v > 0); // a finished conversation without harm
// A matching exercise, like the performance-based questions of an exam. rows: [[what is given, the right answer], ...]
// With order: true the rows are steps, given here in the right order, and the learner gives each step its number.
export const M = (id, title, o) => ({ id, title, kind: 'match', body: ps(o.body), rows: o.order ? o.rows.map((t, i) => [t, String(i + 1)]) : o.rows, order: !!o.order, ask: o.ask, key: o.key, after: ps(o.after ?? []) });
export const O = (obj, item) => Object.assign(item, { obj }); // the objective of CompTIA A+ Core 2 that an item belongs to
