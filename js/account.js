/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// One account for all labs. It is optional: without it, the progress stays in this browser.
//
// The labs share one address, so they share the session that the sign-in of any lab has written. The part that handles
// passwords is the module of Linux Lab; it is fetched from there only when somebody signs in, and never copied. This file
// does one thing: it keeps the progress of Windows Lab in the account, under `labs.windows`, and merges two devices.
export const API = (() => { try { return localStorage.getItem('linuxlab-dev-api') || 'https://linux-lab-api.jmayo-dev.workers.dev'; } catch { return 'https://linux-lab-api.jmayo-dev.workers.dev'; } })();
const SESSION = 'linuxlab-session', AUTH = new URL('../../linux-lab/js/auth.js', import.meta.url).href, MAX = 56000;
export const session = () => { try { const s = JSON.parse(localStorage.getItem(SESSION) ?? 'null'); return s?.user && s.token && s.token !== 'local' ? s : null; } catch { return null; } };
export const ERRORS = { userBad: 'Use small letters, numbers, - or _, and begin with a letter (20 characters at most).', userTaken: 'This name is taken. Try another one.', signinBad: 'The name and the password do not match.', recoverBad: 'The six words do not match this name.', passShort: 'The password needs at least 8 characters.', tooMany: 'Too many attempts. Wait a quarter of an hour and try again.', offline: 'The account server cannot be reached. Your progress is still safe in this browser.', session: 'Your session has ended. Please sign in again.' };
export const errorText = c => ERRORS[c] ?? 'The account server has a problem. Please try again later.';
async function call(path, method, body) { let r; const s = session(); try { r = await fetch(API + path, { method, cache: 'no-store', signal: AbortSignal.timeout?.(8000), headers: { ...(body ? { 'content-type': 'application/json' } : {}), ...(s ? { authorization: 'Bearer ' + s.token } : {}) }, body: body ? JSON.stringify(body) : undefined }); } catch { throw Object.assign(new Error('offline'), { code: 'offline' }); } const d = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(d.error ?? 'server'), { code: d.error ?? 'server' }); return d; }

/** Two copies of the progress become one, and nothing that somebody has done is lost. Whoever deletes everything (z) means
 *  it for all devices: what an older copy contains from before that moment does not come back. */
export function merge(a, b) {
  if (!b || typeof b !== 'object') return a; const num = v => Number.isFinite(v) && v > 0 && v < 8e15, pairs = (x, f) => Object.entries(x && typeof x === 'object' && !Array.isArray(x) ? x : {}).filter(([k, v]) => /^[\w-]{1,40}$/.test(k) && f(v));
  const za = a.z || 0, zb = num(b.z) ? b.z : 0, z = Math.max(za, zb), after = (s, zs) => zs === z ? s : { name: s.name, done: Object.fromEntries(pairs(s.done, t => num(t) && t > z)), note: Object.fromEntries(pairs(s.note, n => n?.t > z)) };
  const A = after(a, za), B = after(b, zb), o = { ...a, z };
  o.done = { ...A.done }; for (const [k, t] of pairs(B.done, num)) o.done[k] = Math.min(o.done[k] ?? t, t);
  o.best = { ...A.best }; for (const [k, n] of pairs(B.best, Number.isFinite)) o.best[k] = Math.max(o.best[k] ?? 0, Math.min(100, Math.max(0, n)));
  o.last = { ...Object.fromEntries(pairs(B.last, v => typeof v === 'string' && v.length < 41)), ...A.last }; o.name = A.name || String(B.name ?? '').slice(0, 24);
  o.rv = { ...A.rv }; for (const [k, v] of pairs(B.rv, v => Array.isArray(v) && v.length === 2 && v.every(Number.isInteger))) if (!o.rv[k] || v[1] > o.rv[k][1]) o.rv[k] = v;
  o.note = { ...A.note }; for (const [k, v] of pairs(B.note, v => v && Number.isFinite(v.t))) if (!o.note[k] || v.t > o.note[k].t) o.note[k] = Object.fromEntries(Object.entries(v).filter(([q, x]) => q === 't' || q === 'n' ? Number.isFinite(x) : /^[scfpr]$/.test(q) && typeof x === 'string').map(([q, x]) => [q, typeof x === 'string' ? x.slice(0, 800) : x]));
  return o;
}
const sorted = v => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(k => [k, sorted(v[k])])) : v, same = (a, b) => JSON.stringify(sorted(a)) === JSON.stringify(sorted(b)), blob = s => { const { name, done, best, last, rv, note, z } = s; const d = { v: 1, name, done, best, last, rv, note, z }; return JSON.stringify(d).length > MAX ? { ...d, note: {} } : d; }; // notes are the only part that can become long

/** store: the progress; onChange: called after another device has brought something; onState: 'off' | 'on' | 'saving' | 'offline' | 'expired' */
export function createAccount({ store, onChange, onState }) {
  let state = 'off', timer = 0, busy = false, again = false, mod = null; const set = s => { state = s; onState?.(s); }, auth = () => (mod ??= import(AUTH).then(m => m.createAuth(), e => { mod = null; throw Object.assign(e, { code: 'offline' }); }));
  async function sync() {
    if (!session()) { set('off'); return false; } if (busy) { again = true; return false; } busy = true; set('saving');
    try { const at = session().user, old = (await call('/api/progress', 'GET')).progress?.labs?.windows, got = old?.data; if (session()?.user !== at) return false; const mine = store.raw(); store.belong(at); const was = store.raw(), now = merge(was, got); if (!same(blob(now), blob(was)) || was !== mine) { store.take(now); onChange?.(); } if (!same(blob(now), got)) await call('/api/progress', 'PUT', { labs: { windows: { updated: Math.max(Date.now(), (old?.updated ?? 0) + 1), data: blob(now) } } }); set('on'); return true; }
    catch (e) { if (e.code === 'session') { try { localStorage.removeItem(SESSION); } catch { /* blocked */ } set('expired'); } else set('offline'); return false; } finally { busy = false; if (again) { again = false; sync(); } }
  }
  const later = () => { if (!session()) return; clearTimeout(timer); timer = setTimeout(sync, 1500); };
  addEventListener('online', () => later()); addEventListener('storage', e => { if (e.key === SESSION) sync(); });
  const enter = async f => { const a = await auth(), out = await f(a); await sync(); return out; };
  return { get state() { return state; }, get user() { return session()?.user ?? null; }, sync, later, signIn: (n, p) => enter(a => a.signIn(n, p)), register: (n, p) => enter(a => a.register(n, p)), recover: (n, w, p) => enter(a => a.recover(n, w, p)), async signOut() { await call('/api/logout', 'POST').catch(() => {}); try { localStorage.removeItem(SESSION); } catch { /* blocked */ } set('off'); } };
}
