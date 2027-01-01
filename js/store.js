/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Progress lives in this browser. If the browser does not allow storage, the lab works and forgets. With an account, a
// copy is kept there as well (account.js).
//   done: when a lesson was solved first. best: results of exams. last: where somebody left off. work: the commands of a
//   ticket. rv: the daily review, [step, due day]. note: how a ticket was closed. z: when everything was deleted last.
//   owner: the account that this progress belongs to.
const KEY = 'windows-lab', empty = () => ({ v: 1, name: '', done: {}, best: {}, last: {}, work: {}, rv: {}, note: {}, z: 0, owner: '' });
const read = k => { try { const s = JSON.parse(localStorage.getItem(k) ?? 'null'); return s?.v === 1 ? { ...empty(), ...s } : null; } catch { return null; } };
let state = read(KEY) ?? empty(), listener = null;
const save = (tell = true) => { let ok = true; try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { ok = false; } if (tell) listener?.(); return ok; };
export const userOf = name => { const u = String(name ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '').slice(0, 14); return u.length < 2 || /^(administrator|guest|adm|system|public|default|labtech|con|nul|aux|prn)$/.test(u) ? 'alex' : u; };
export const store = {
  get name() { return state.name; }, set name(v) { state.name = String(v).trim().slice(0, 24); save(); }, get user() { return userOf(state.name); },
  done: id => !!state.done[id], when: id => state.done[id], mark(id) { if (!state.done[id]) { state.done[id] = Date.now(); save(); return true; } return false; },
  // the commands of a passed ticket, for the work record. They stay in this browser
  work: id => state.work?.[id], keep(id, lines) { state.work = { ...(state.work ?? {}), [id]: lines.slice(-60).map(l => String(l).slice(0, 600)) }; save(false); },
  best: id => state.best[id] ?? 0, score(id, n) { state.best[id] = Math.max(state.best[id] ?? 0, n); save(); },
  last: c => state.last[c], visit(c, id) { if (state.last[c] !== id) { state.last[c] = id; save(false); } },
  review: () => state.rv, plan(id, entry) { state.rv = { ...state.rv, [id]: entry }; save(); },
  note: id => state.note[id], write(id, n) { state.note = { ...state.note, [id]: { ...n, t: Date.now() } }; save(); },
  reset() { const { name, owner } = state; state = { ...empty(), name, owner, z: Date.now() }; save(); },
  // for account.js: the whole progress, a newer one from another device, and who it belongs to
  raw: () => state, take(s) { state = { ...state, ...s, v: 1, work: state.work }; save(false); }, onSave(f) { listener = f; },
  get owner() { return state.owner; },
  belong(user) { if (state.owner === user) return; if (state.owner) { try { localStorage.setItem(`${KEY}:${state.owner}`, JSON.stringify(state)); } catch { /* full */ } state = read(`${KEY}:${user}`) ?? empty(); } state.owner = user; save(false); },
  // The code is short enough to send yourself in a message, and carries the progress to another browser
  export: () => btoa(unescape(encodeURIComponent(JSON.stringify({ ...state, work: undefined, note: undefined, owner: undefined, z: undefined })))), import(code) { try { const s = JSON.parse(decodeURIComponent(escape(atob(code.trim())))); if (s?.v !== 1 || !s.done || typeof s.done !== 'object' || Array.isArray(s.done)) return false; state = { ...empty(), work: state.work ?? {}, note: state.note ?? {}, owner: state.owner, name: String(s.name ?? '').slice(0, 24), done: Object.fromEntries(Object.entries(s.done).filter(([, t]) => Number.isFinite(t) && t > 0 && t < 8e15)), best: Object.fromEntries(Object.entries(s.best ?? {}).filter(([, t]) => Number.isFinite(t)).map(([k, t]) => [k, Math.max(0, Math.min(100, Math.round(t)))])), last: Object.fromEntries(Object.entries(s.last ?? {}).filter(([, t]) => typeof t === 'string')), rv: Object.fromEntries(Object.entries(s.rv ?? {}).filter(([, t]) => Array.isArray(t) && t.length === 2 && t.every(Number.isInteger))) }; return save(); } catch { return false; } },
};
