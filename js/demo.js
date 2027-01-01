/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The decorative terminal on the opening screen. It runs a short tour in the shell of the lab itself, so what you see is
// what the lab answers. It pauses when nobody can see it, and it stands still for people who asked for less motion.
import { createShell, CLEAR } from './sim/shell.js?v=20270101172807';
const SCRIPT = ['hostname', 'Test-Connection FS01 -Count 1 -Quiet', 'Invoke-Command DC01, FS01, WEB01 { Get-Service WinRM }', '(Get-ADUser -Filter *).Count', 'Test-NetConnection WEB01 -Port 443 | Select-Object RemoteAddress, TcpTestSucceeded'];
const TYPE_MS = 34, ECHO_MS = 340, GAP_MS = 1100, HOLD_MS = 5200, sleep = ms => new Promise(r => setTimeout(r, ms));
export function startDemo(root, isVisible) {
  const body = root.querySelector('.demobody'), title = root.querySelector('.termtitle'); if (!body) return;
  const sh = createShell('alex'), fresh = () => { sh.reset({ on: 'ADM01', admin: true, elevated: true, cwd: 'C:\\' }); sh.setWidth(58); title.textContent = sh.title(); };
  const span = (t, c) => { const e = document.createElement('span'); e.className = c; e.textContent = t; return e; }, trim = () => { while (body.scrollHeight > body.clientHeight && body.children.length > 1) body.firstChild.remove(); };
  const prompt = () => { const l = document.createElement('div'); l.className = 'dl'; l.append(span(sh.prompt() + ' ', 'o-prompt'), span('', 'o-cmd'), span('', 'ty'), span('', 'caret')); body.append(l); trim(); return l; };
  const answer = c => { const r = sh.run(c); for (const x of [].concat(r)) if (x !== CLEAR && x?.t) { const d = document.createElement('div'); d.className = 'dl dim'; d.textContent = x.t.replace(/^\n+|\n+$/g, ''); body.append(d); } trim(); };
  const type = (l, t) => { const m = t.match(/^[\w-]+/)?.[0].length ?? 0; l.children[1].textContent = t.slice(0, m); l.children[2].textContent = t.slice(m); };
  fresh(); if (matchMedia('(prefers-reduced-motion: reduce)').matches) { for (const c of SCRIPT.slice(0, 3)) { const l = prompt(); type(l, c); l.lastChild.remove(); answer(c); } prompt(); return; }
  (async () => { for (;;) { body.textContent = ''; fresh(); await sleep(400); for (const c of SCRIPT) { while (!isVisible()) await sleep(500); const l = prompt(); for (let i = 1; i <= c.length; i++) { type(l, c.slice(0, i)); await sleep(TYPE_MS); } await sleep(ECHO_MS); l.lastChild.remove(); answer(c); await sleep(GAP_MS); } prompt(); await sleep(HOLD_MS); } })();
}
