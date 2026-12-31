/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The window that `notepad file` opens. It writes into the simulated machine, not onto your computer.
export function createEditor({ root, onSave, onClose }) {
  const $ = s => root.querySelector(s), area = $('textarea'), title = $('.edname'), state = $('.edstate'); let cur = null, clean = '';
  const dirty = () => area.value !== clean, paint = () => { title.textContent = `${dirty() ? '*' : ''}${cur?.path ?? ''}`; $('.edsave').disabled = !dirty(); };
  const save = () => { const e = cur.save(area.value.replace(/\r/g, '')); if (e) { state.textContent = typeof e === 'string' ? e : 'The file could not be saved.'; state.className = 'edstate bad'; return false; } clean = area.value; state.textContent = 'Saved'; state.className = 'edstate'; paint(); onSave(cur.path); return true; };
  const close = () => { root.close(); cur = null; onClose(); };
  const ask = () => { if (!dirty()) return close(); state.className = 'edstate bad'; state.innerHTML = 'Not saved yet. <button type="button" class="edx1">Save and close</button> <button type="button" class="edx2">Close without saving</button>'; $('.edx1').onclick = () => { if (save()) close(); }; $('.edx2').onclick = close; };
  $('.edsave').onclick = save; $('.edclose').onclick = ask; area.addEventListener('input', () => { if (state.textContent) state.textContent = ''; paint(); });
  root.addEventListener('cancel', e => { e.preventDefault(); ask(); });
  area.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); save(); }
    else if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); area.setRangeText('    ', area.selectionStart, area.selectionEnd, 'end'); paint(); }
    else if (e.key === 'Enter') { const a = area.selectionStart, pre = area.value.slice(area.value.lastIndexOf('\n', a - 1) + 1, a), ind = pre.match(/^ */)[0] + (/[{(]\s*$/.test(pre) ? '    ' : ''); if (ind) { e.preventDefault(); area.setRangeText('\n' + ind, a, area.selectionEnd, 'end'); paint(); } }
    else if (e.key === '}') { const a = area.selectionStart, st = area.value.lastIndexOf('\n', a - 1) + 1; if (/^ {4,}$/.test(area.value.slice(st, a))) area.setRangeText('', a - 4, a, 'end'); }
  });
  return file => { cur = file; clean = file.text ?? ''; area.value = clean; state.textContent = file.text === undefined || file.isNew ? 'New file' : ''; state.className = 'edstate'; paint(); root.showModal(); area.focus(); area.setSelectionRange(0, 0); area.scrollTop = 0; };
}
