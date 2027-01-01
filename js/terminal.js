/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
import { CLEAR } from './sim/shell.js?v=20270101211132';
// Terminal window: prints colored output, reads input, keeps the history, and completes with Tab as PowerShell does.
export function createTerminal({ out, input, promptEl, titleEl, box, onCommand }) {
  let shell = null, cmds = [], pos = 0, tab = null, leave = false;
  const end = () => { out.scrollTop = out.scrollHeight; };
  const piece = (t, cls) => { const e = document.createElement('span'); if (cls) e.className = 'o-' + cls; e.textContent = t.replace(/\n?$/, '\n'); out.append(e); };
  // a typed line, with the command in another color, as PowerShell shows it
  const echo = (p, line) => { const a = document.createElement('span'), m = shell.view.s.kind === 'ps' ? line.match(/^(\s*(?:\$[\w:]+\s*=\s*)?)([\w.\\:-]+)(.*)$/s) : null; a.className = 'o-line'; const s = (t, c) => { const e = document.createElement('span'); e.className = c; e.textContent = t; return e; }; a.append(s(p + ' ', 'o-prompt')); const rest = t => t.split(/(\s+)/).forEach(w => a.append(w.includes('-') ? s(w, 'tk') : w)); if (m) { a.append(m[1], s(m[2], 'o-cmd tk')); rest(m[3]); } else rest(line); a.append('\n'); out.append(a); };
  const label = () => shell.prompt(), prompt = () => { promptEl.textContent = label(); titleEl.textContent = shell.title(); box.classList.toggle('cmd', shell.view.s.kind === 'cmd'); };
  const columns = () => { const p = document.createElement('span'); p.textContent = 'M'.repeat(40); p.style.cssText = 'position:absolute;visibility:hidden;white-space:pre'; out.append(p); const w = p.getBoundingClientRect().width / 40; p.remove(); const st = getComputedStyle(out), full = out.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight); if (w > 0 && full > 80) shell.setWidth(Math.floor(full / w)); };
  const complete = dir => { const at = input.selectionStart ?? input.value.length; if (!tab || tab.value !== input.value) { const r = shell.complete(input.value.slice(0, at)); if (!r.list.length) return; tab = { ...r, rest: input.value.slice(at), i: dir < 0 ? 0 : -1 }; } tab.i = (tab.i + dir + tab.list.length) % tab.list.length; let w = tab.list[tab.i]; if (tab.quote && /[\s&()]/.test(w)) w = `${shell.view.s.kind === 'ps' && /^\.\\/.test(w) && !tab.pre.trim() ? '& ' : ''}${shell.view.s.kind === 'ps' ? "'" : '"'}${w}${shell.view.s.kind === 'ps' ? "'" : '"'}`; input.value = tab.pre + w + tab.rest; tab.value = input.value; const c = (tab.pre + w).length; input.setSelectionRange(c, c); input.scrollLeft = 1e5; };
  const run = line => {
    echo(label(), line); if (line.trim()) { if (cmds.at(-1) !== line) cmds.push(line); pos = cmds.length; } columns(); let r;
    // a mistake in one command must never freeze the terminal
    try { r = shell.run(line); } catch (err) { console.error(err); r = [{ t: 'The lab could not run this command. Please try it in another form.', cls: 'err' }]; }
    for (const x of [].concat(r ?? [])) { if (x === CLEAR) out.textContent = ''; else if (x?.t !== undefined) piece(x.t, x.cls); } while (out.childNodes.length > 900) out.firstChild.remove(); prompt(); end();
    try { onCommand(line); } catch (err) { console.error(err); }
  };
  input.addEventListener('keydown', e => {
    if (e.isComposing || e.keyCode === 229) return; const k = e.key, ctrl = e.ctrlKey && !e.altKey;
    if (k === 'Tab') { if (leave) { leave = false; return; } e.preventDefault(); complete(e.shiftKey ? -1 : 1); return; } leave = k === 'Escape';
    if (k === 'ArrowUp') { e.preventDefault(); if (pos > 0) { input.value = cmds[--pos]; requestAnimationFrame(() => input.setSelectionRange(1e5, 1e5)); } }
    else if (k === 'ArrowDown') { e.preventDefault(); input.value = pos < cmds.length - 1 ? cmds[++pos] : (pos = cmds.length, ''); }
    else if (k === 'Escape') { input.value = ''; pos = cmds.length; }
    else if (ctrl && k.toLowerCase() === 'c' && input.selectionStart === input.selectionEnd && !getSelection().toString()) { e.preventDefault(); echo(label(), input.value + '^C'); input.value = ''; shell.cancel(); prompt(); end(); }
    else if (ctrl && k.toLowerCase() === 'l') { e.preventDefault(); out.textContent = ''; }
    else if (ctrl && k.toLowerCase() === 'u') { e.preventDefault(); input.value = input.value.slice(input.selectionStart); }
    else if (k === 'Enter') { e.preventDefault(); const l = input.value; input.value = ''; tab = null; run(l); }
  });
  // text with several lines from the clipboard is typed line by line
  input.addEventListener('paste', e => { const t = e.clipboardData?.getData('text') ?? ''; if (!/\n/.test(t.trim())) return; e.preventDefault(); const l = t.replace(/\r/g, '').replace(/\n+$/, '').split('\n'); const first = input.value; input.value = ''; l.forEach((x, i) => run(i ? x : first + x)); if (shell.more) run(''); });
  out.addEventListener('click', () => { if (!getSelection().toString() && !input.disabled) input.focus({ preventScroll: true }); });
  return { open(s) { shell = s; cmds = []; pos = 0; tab = null; out.textContent = ''; input.value = ''; prompt(); }, print: (t, cls) => { piece(t, cls); end(); }, prompt, run, focus: () => input.focus({ preventScroll: true }) };
}
