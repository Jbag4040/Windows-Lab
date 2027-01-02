/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The seven languages. English is the source: it stands in the program and in the lesson files, and nothing there knows
// about the other languages. Two kinds of text are swapped:
//   1. The interface. js/i18n/ui-xx.js is a list { English: translation }. Whatever the program puts on the page is looked
//      up there, before the browser draws it. {n} stands for a number, {x} for any text, <0>...</0> for a part inside of the
//      sentence (bold, a link), and <1/> for a part without text of its own, or a command.
//   2. The lessons. js/i18n/xx/CHAPTER.js has the texts of one chapter. localize() puts them into the lessons. The checks
//      look at the simulated machines and not at words, so a translated lesson works exactly like the English one.
// What is missing stays English, and a lesson without a translation says so. The terminal always speaks English, as on a real server.
export const LANGS = [['en', 'English'], ['es', 'Español'], ['th', 'ไทย'], ['ja', '日本語'], ['zh', '中文'], ['de', 'Deutsch'], ['la', 'Latina']];
export const CHAPTERS = ['t1', 't2', 't3', 't4', 'tm', 't5', 't6', 't7', 'td', 'tp', 'tf', 's1', 's2', 's3', 's4', 's5', 's6', 's11', 's7', 's8', 's9', 's10', 'p1', 'p2', 'pc', 'p3', 'p4', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9', 'a10', 'ax', 'n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'n8', 'nx']; // the chapters that are translated into all of them
const V = new URL(import.meta.url).search, KEY = 'windowslab-lang', known = c => LANGS.some(l => l[0] === c);
let lang = 'en', exact = new Map(), patterns = [], done = new Set();

export const language = () => lang, locale = () => ({ en: 'en-GB', zh: 'zh-CN' })[lang] ?? lang;
export const translated = id => lang === 'en' || done.has(id);
// The choice in this lab, or the one in Linux Lab, or the language of the browser
export function firstLanguage() { let c = null; try { c = localStorage.getItem(KEY) || localStorage.getItem('linuxlab-lang'); } catch { /* storage is closed */ } c ??= (navigator.languages ?? [navigator.language]).map(x => x?.slice(0, 2)).find(known); return known(c) ? c : 'en'; }

// ---------------------------------------------------------------- one sentence
const quote = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function compile(ui) {
  const e = new Map(), p = []; for (const [en, to] of Object.entries(ui)) { if (!/\{[nx]\}/.test(en)) { e.set(en, to); continue; } const kinds = []; p.push([new RegExp('^' + en.split(/(\{[nx]\})/).map(s => s === '{n}' ? (kinds.push('n'), '(\\d+)') : s === '{x}' ? (kinds.push('x'), '(.+?)') : quote(s)).join('') + '$', 's'), to, kinds, en.replace(/\{[nx]\}/g, '').length]); }
  return [e, p.sort((a, b) => b[3] - a[3])]; // the most exact pattern first
}
// In a translation, {1} {2} {3} are the gaps of the English sentence in their order, because other languages turn sentences around
function look(s) {
  const hit = exact.get(s); if (hit !== undefined) return hit;
  for (const [re, to, kinds] of patterns) { const m = re.exec(s); if (m) return to.replace(/\{(\d)\}/g, (_, i) => { const g = m[i] ?? ''; return kinds[i - 1] === 'x' ? exact.get(g) ?? g : g; }); } return null;
}
export const t = s => { if (lang === 'en' || !s) return s; const k = s.trim().replace(/\s+/g, ' '), r = look(k); return r === null ? s : s.match(/^\s*/)[0] + r + s.match(/\s*$/)[0]; };

// ---------------------------------------------------------------- the page
const OFF = '#out,.demobody,pre,code,#prompt,textarea,.edname,svg,.langbox,.langchips,.sixwords,.match option[value=""]~option,script,style', ATTR = ['placeholder', 'aria-label', 'title'], was = new WeakMap();
const leaf = e => e.matches(OFF) || !e.textContent.trim();
const write = (e, els) => [...e.childNodes].map(c => { if (c.nodeType === 3) return c.data; if (c.nodeType !== 1) return ''; const i = els.push(c) - 1; return leaf(c) ? `<${i}/>` : `<${i}>${write(c, els)}</${i}>`; }).join('');
function build(s, els) { const root = document.createDocumentFragment(), at = [root]; for (const x of s.split(/(<\/?\d+\/?>)/)) { const m = x.match(/^<(\/?)(\d+)(\/?)>$/); if (!m) { if (x) at.at(-1).append(x); } else if (m[1]) { const [e, f] = [els[m[2]], at.pop()]; e.replaceChildren(f); at.at(-1).append(e); } else if (m[3]) at.at(-1).append(els[m[2]]); else at.push(document.createDocumentFragment()); } return root; }
function one(e) { // an element with words of its own; true when the whole of it was found
  const els = [], key = write(e, els), to = t(key); if (to === key) return false; e.replaceChildren(build(to, els)); was.set(e, { key, els, out: write(e, []) }); return true;
}
function walk(e) {
  if (e.nodeType === 3) { const to = t(e.data); if (to !== e.data) { was.set(e, { data: e.data, out: to }); e.data = to; } return; }
  if (e.nodeType !== 1) return; for (const a of ATTR) { const s = e.getAttribute(a); if (!s) continue; const to = t(s); if (to !== s) { (was.get(e.attributes) ?? was.set(e.attributes, {}).get(e.attributes))[a] = [s, to]; e.setAttribute(a, to); } }
  if (e.matches(OFF)) return; const own = [...e.childNodes].some(c => c.nodeType === 3 && c.data.trim()); if (own && one(e)) { for (const c of e.querySelectorAll('[placeholder],[aria-label],[title]')) for (const a of ATTR) { const s = c.getAttribute(a); if (s) { const to = t(s); if (to !== s) c.setAttribute(a, to); } } return; } for (const c of [...e.childNodes]) walk(c);
}
function back(e) { // to the English words, before another language comes
  const r = was.get(e); if (e.nodeType === 3) { if (r && e.data === r.out) e.data = r.data; return; } if (e.nodeType !== 1) return;
  const at = was.get(e.attributes); if (at) for (const [a, [s, to]] of Object.entries(at)) if (e.getAttribute(a) === to) e.setAttribute(a, s);
  if (r && write(e, []) === r.out) e.replaceChildren(build(r.key, r.els)); for (const c of [...e.childNodes]) back(c);
}
const seen = typeof MutationObserver === 'undefined' ? null : new MutationObserver(L => { const S = new Set(); for (const m of L) { if (m.type === 'childList') { const words = [...m.target.childNodes].some(c => c.nodeType === 3 && c.data.trim()); if (words) S.add(m.target); else for (const n of m.addedNodes) S.add(n); } else S.add(m.type === 'characterData' ? m.target.parentElement : m.target); } for (const e of S) if (e?.isConnected && !e.parentElement?.closest(OFF)) walk(e); seen.takeRecords(); });
const watch = () => seen.observe(document.documentElement, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ATTR });

/** Every text that is on the page, in the form of the lists. For the tests. */
export function texts(e, out = new Set()) { if (e.nodeType !== 1) return out; for (const a of ATTR) { const s = e.getAttribute(a)?.trim(); if (s) out.add(s); } if (e.matches(OFF)) return out; if ([...e.childNodes].some(c => c.nodeType === 3 && c.data.trim())) { out.add(write(e, []).trim().replace(/\s+/g, ' ')); return out; } for (const c of e.children) texts(c, out); return out; }

// ---------------------------------------------------------------- the lessons
const english = new Map(), FIELDS = ['title', 'body', 'task', 'key', 'linux', 'after', 'ask', 'direction', 'debrief', 'from'], copy = i => structuredClone({ ...Object.fromEntries(FIELDS.map(f => [f, i[f]])), hint1: i.hint1, anatomy: i.anatomy, goals: i.goals?.map(g => g.text), expect: i.expect?.map(e => [e.text, e.miss]), rows: i.rows, questions: i.questions, talk: i.talk });
// x: { title, body, task, key, hint, anatomy: [right sides], goals: [texts], expect: [[text, miss]], rows: [[given, answer]], q: [[question, [answers], why]], who, talk: [[say, [[answer, reaction, note]]]] }
export function fill(i, x) {
  for (const f of FIELDS) if (x[f] !== undefined) i[f] = x[f]; if (x.hint) i.hint1 = x.hint; if (x.anatomy) i.anatomy = i.anatomy.map(([a], n) => [a, x.anatomy[n]]); if (x.goals) i.goals.forEach((g, n) => { g.text = x.goals[n]; }); if (x.expect) i.expect.forEach((e, n) => { [e.text, e.miss] = x.expect[n]; });
  if (x.rows) i.rows = i.order ? i.rows.map(([, n], k) => [x.rows[k], n]) : x.rows; if (x.q) i.questions = i.questions.map((q, n) => ({ ...q, s: x.q[n][0], o: x.q[n][1], why: x.q[n][2] })); if (x.who) i.talk = { ...i.talk, who: x.who }; if (x.talk) i.talk = { ...i.talk, steps: i.talk.steps.map((s, n) => ({ ...s, say: x.talk[n][0], opts: s.opts.map((o, k) => ({ ...o, t: x.talk[n][1][k][0], re: x.talk[n][1][k][1], note: x.talk[n][1][k][2] })) })) };
}
function restore(i) { const o = english.get(i); if (!o) return; for (const f of FIELDS) i[f] = o[f]; i.hint1 = o.hint1; i.anatomy = o.anatomy; i.rows = o.rows; i.questions = o.questions; i.talk = o.talk; i.goals?.forEach((g, n) => { g.text = o.goals[n]; }); i.expect?.forEach((e, n) => { [e.text, e.miss] = o.expect[n]; }); }
export const original = i => english.get(i) ?? i;

/** Switches the whole lab. Only the course that is open is waited for; the texts of the others follow by themselves, and onMore is called when they are there. False when the texts could not be fetched: then everything stays as it was. */
const fetched = new Map(), get = (c, k) => { const u = `./i18n/${k === 'ui' ? `ui-${c}` : `${c}/${k}`}.js${V}`; if (!fetched.has(u)) fetched.set(u, import(u).then(m => m.default, e => { fetched.delete(u); throw e; })); return fetched.get(u); };
let turn = 0;
export async function setLanguage(c, courses, { keep = true, first = null, onMore = null } = {}) {
  if (!known(c)) c = 'en'; const mine = ++turn, items = courses.flatMap(k => k.chapters.flatMap(x => x.items)), by = new Map(items.map(i => [i.id, i])), now = CHAPTERS.filter(k => !first || courses.find(x => x.id === first)?.chapters.some(x => x.id === k)), later = CHAPTERS.filter(k => !now.includes(k));
  const put = x => { for (const [id, v] of Object.entries(x)) { const i = by.get(id); if (!i) continue; if (!english.has(i)) english.set(i, copy(i)); fill(i, v); done.add(id); } };
  let ui = {}, texts = []; try { if (c !== 'en') [ui, ...texts] = await Promise.all([get(c, 'ui'), ...now.map(k => get(c, k))]); } catch { return false; } if (mine !== turn) return true;
  seen.disconnect(); if (lang !== 'en') back(document.documentElement); items.forEach(restore); done = new Set(); lang = c; [exact, patterns] = compile(ui); texts.forEach(put);
  document.documentElement.lang = c; if (keep) try { localStorage.setItem(KEY, c); } catch { /* storage is closed */ } if (c !== 'en') { walk(document.documentElement); watch(); }
  if (c !== 'en' && later.length) Promise.allSettled(later.map(k => get(c, k))).then(L => { if (mine !== turn) return; for (const r of L) if (r.status === 'fulfilled') put(r.value); onMore?.(); }); return true;
}
