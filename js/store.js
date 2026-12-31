/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Progress lives in this browser. If the browser does not allow storage, the lab works and forgets.
const KEY = 'windows-lab', empty = () => ({ v: 1, name: '', done: {}, best: {}, last: {}, work: {} });
let state = empty(); try { const s = JSON.parse(localStorage.getItem(KEY) ?? 'null'); if (s?.v === 1) state = { ...empty(), ...s }; } catch { /* no storage */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; } };
export const userOf = name => { const u = String(name ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '').slice(0, 14); return u.length < 2 || /^(administrator|guest|adm|system|public|default|labtech|con|nul|aux|prn)$/.test(u) ? 'alex' : u; };
export const store = {
  get name() { return state.name; }, set name(v) { state.name = String(v).trim().slice(0, 24); save(); }, get user() { return userOf(state.name); },
  done: id => !!state.done[id], when: id => state.done[id], mark(id) { if (!state.done[id]) { state.done[id] = Date.now(); save(); return true; } return false; },
  // the commands of a passed ticket, for the work record
  work: id => state.work?.[id], keep(id, lines) { state.work = { ...(state.work ?? {}), [id]: lines.slice(-60).map(l => String(l).slice(0, 600)) }; save(); },
  best: id => state.best[id] ?? 0, score(id, n) { state.best[id] = Math.max(state.best[id] ?? 0, n); save(); },
  last: c => state.last[c], visit(c, id) { state.last[c] = id; save(); }, reset() { const { name } = state; state = { ...empty(), name }; save(); },
  // The code is short enough to send yourself in a message, and carries the progress to another browser
  export: () => btoa(unescape(encodeURIComponent(JSON.stringify({ ...state, work: undefined })))), import(code) { try { const s = JSON.parse(decodeURIComponent(escape(atob(code.trim())))); if (s?.v !== 1 || !s.done || typeof s.done !== 'object' || Array.isArray(s.done)) return false; state = { ...empty(), work: state.work ?? {}, name: String(s.name ?? '').slice(0, 24), done: Object.fromEntries(Object.entries(s.done).filter(([, t]) => Number.isFinite(t) && t > 0 && t < 8e15)), best: Object.fromEntries(Object.entries(s.best ?? {}).filter(([, t]) => Number.isFinite(t)).map(([k, t]) => [k, Math.max(0, Math.min(100, Math.round(t)))])), last: Object.fromEntries(Object.entries(s.last ?? {}).filter(([, t]) => typeof t === 'string')) }; return save(); } catch { return false; } },
};
