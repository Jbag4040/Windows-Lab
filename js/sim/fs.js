/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Paths and files. Handles C:\..., relative paths, ~, UNC paths (\\FS01\Finance) and mapped drives, and answers whether
// the current account may read or change what a path points to.
import { D, F, allowed, findMachine, connect, idsOf, LEVEL, aclOf, isLocalAdmin } from './world.js?v=20270101223709';
export const size = n => n.t === 'f' ? n.size ?? n.d.length : 0;
export const child = (n, k) => { if (!n?.c) return undefined; const l = k.toLowerCase(); for (const x of Object.keys(n.c)) if (x.toLowerCase() === l) return x; return undefined; };
export function norm(s, p) {
  p = String(p).trim().replace(/\//g, '\\').replace(/^"(.*)"$/, '$1').replace(/^(microsoft\.powershell\.core\\)?filesystem::/i, ''); if (p === '~' || p.startsWith('~\\')) p = s.home + p.slice(1);
  let base, rest; const map = p.match(/^([a-z]):(.*)$/i);
  if (p.startsWith('\\\\')) { const q = p.slice(2).split('\\').filter(Boolean); base = '\\\\' + q.slice(0, 2).join('\\'); rest = q.slice(2); }
  else if (map) { const L = map[1].toUpperCase(); if (s.maps?.[L]) return norm(s, s.maps[L] + '\\' + map[2]); base = L + ':'; rest = map[2].split('\\'); if (map[2] && !map[2].startsWith('\\')) rest = [...(s.cwds?.[L] ?? '').split('\\'), ...rest]; }
  else { const c = s.cwd.startsWith('\\\\') ? (() => { const q = s.cwd.slice(2).split('\\'); return ['\\\\' + q.slice(0, 2).join('\\'), q.slice(2)]; })() : [s.cwd.slice(0, 2), s.cwd.slice(3).split('\\')]; base = c[0]; rest = p.startsWith('\\') ? p.split('\\') : [...c[1], ...p.split('\\')]; }
  const parts = []; for (const x of rest) { if (!x || x === '.') continue; if (x === '..') parts.pop(); else parts.push(x.replace(/[. ]+$/, '') || x); }
  return { base, parts, full: base + '\\' + parts.join('\\') };
}
export const trimFull = f => /^[A-Z]:\\$/i.test(f) ? f : f.replace(/\\$/, '');
// Finds a path. The result always says where it would be; `node` is there only if it exists
export function locate(s, p) {
  const q = norm(s, p); let m = s.m, root, chain, share = null, off = [];
  if (q.base.startsWith('\\\\')) {
    const [h, sh] = q.base.slice(2).split('\\'); if (!sh) return { ...q, err: 'path' }; const f = findMachine(s.W, s.m, h); if (!f.m) return { ...q, err: 'net' }; if (!f.self && !connect(s.W, s.m, h, 445).ok) return { ...q, err: 'net' }; m = f.m;
    if (s.remote && !s.fullCred && !f.self) return { ...q, m, err: 'hop' };
    const k = Object.keys(m.shares).find(x => x.toLowerCase() === sh.toLowerCase()); share = k ? m.shares[k] : /^[a-z]\$$/i.test(sh) && m.drives[sh[0].toUpperCase()] && m.shares['C$'] ? { ...m.shares['C$'], path: sh[0].toUpperCase() + ':\\' } : null; if (!share) return { ...q, err: 'net' }; const w = norm({ cwd: 'C:\\', home: 'C:\\' }, share.path); root = m.drives[w.base[0]]; off = w.parts; if (!root) return { ...q, err: 'net' };
  } else { root = m.drives[q.base[0].toUpperCase()]; if (!root) return { ...q, m, err: 'drive' }; }
  let n = root, real = []; chain = [root]; for (const x of [...off, ...q.parts]) { const k = n?.t === 'd' ? child(n, x) : undefined; if (k === undefined) { const at = real.length, all = [...off, ...q.parts]; return { ...q, m, share, chain, parent: at === all.length - 1 && n.t === 'd' ? n : null, name: q.parts.at(-1), local: norm({ cwd: 'C:\\', home: '' }, (share ? share.path : q.base) + '\\' + q.parts.join('\\')).full }; } n = n.c[k]; real.push(k); chain.push(n); }
  const shown = real.slice(off.length); return { ...q, parts: shown, full: trimFull(q.base + '\\' + shown.join('\\')), m, share, node: n, chain, parent: chain.at(-2) ?? null, name: shown.at(-1) ?? q.base, local: (share ? share.path[0] + ':' : q.base) + '\\' + real.join('\\') };
}
const SHR = { Read: 'RX', Change: 'M', Full: 'F' };
export function shareRight(s, m, share) { const ids = idsOf(s.W, m, s.who); let best = 0; for (const a of share.acl) { const id = a.id.toLowerCase(); if (ids.includes(id) || ids.includes(id.replace(/^builtin\\/, ''))) { if (a.deny) return 0; best = Math.max(best, LEVEL[SHR[a.r]]); } } return best; }
export function can(s, loc, need, own = true) { // `own`: ask the item itself; otherwise ask the folder that holds it
  if (loc.share && shareRight(s, loc.m, loc.share) < LEVEL[need]) return false; const ch = own ? loc.chain : loc.chain.slice(0, -1); const el = s.elevated || loc.m !== s.m; return allowed(s.W, loc.m, s.who, el, ch.length ? ch : loc.chain, need);
}
// large files count on the volume (small ones would only make the numbers jitter)
export const weigh = (loc, node, sign) => { const v = loc?.m?.vols?.[loc.local?.[0]?.toUpperCase()], b = v && node ? total(node) : 0; if (b > 5e7) v.used = Math.max(0, v.used + sign * b); };
export const put = (s, loc, node) => { if (loc.parent.c[loc.name] !== node) { weigh(loc, loc.parent.c[loc.name], -1); weigh(loc, node, 1); } node.mt = s.W.clock; loc.parent.c[loc.name] = node; loc.parent.mt = s.W.clock; loc.node = node; loc.chain = [...loc.chain, node]; return node; };
export function mkdirs(s, p) { const q = norm(s, p); let cur = q.base; let l = locate(s, cur + '\\'); for (const x of q.parts) { cur += '\\' + x; l = locate(s, cur); if (l.err) return l; if (!l.node) { if (!l.parent) return { ...l, err: 'path' }; if (!can(s, l, 'M')) return { ...l, err: 'denied' }; put(s, l, D()); } else if (l.node.t !== 'd') return { ...l, err: 'exists' }; } return l; }
export function write(s, p, text, append = false) { const l = locate(s, p); if (l.err) return l.err; if (l.node) { if (l.node.t === 'd') return 'isdir'; if (!can(s, l, 'M')) return 'denied'; if (l.node.ro) return 'denied'; l.node.d = append ? l.node.d + text : text; delete l.node.size; l.node.mt = s.W.clock; } else { if (!l.parent) return 'path'; if (!can(s, l, 'W') && !can(s, l, 'M')) return 'denied'; put(s, l, F(text)); } return null; }
export const clone = n => n.t === 'f' ? { ...n, acl: undefined, own: undefined } : { t: 'd', mt: n.mt, c: Object.fromEntries(Object.entries(n.c).map(([k, v]) => [k, clone(v)])), hidden: n.hidden };
export const walk = function* (n, p) { for (const [k, v] of Object.entries(n.c ?? {}).sort((a, b) => a[0].localeCompare(b[0]))) { yield [k, v, p + '\\' + k, n]; } };
export const total = n => n.t === 'f' ? size(n) : Object.values(n.c).reduce((a, b) => a + total(b), 0);
export { D, F, aclOf, isLocalAdmin };
