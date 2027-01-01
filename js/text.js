/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The small language of the lesson texts: paragraphs, ## headings, - lists, | tables |, **bold**, *italics* and `code`.
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// A command wraps between its words and never at the hyphen of a parameter
export const words = s => s.split(/(\s+)/).map(w => /\S/.test(w) && w.includes('-') ? `<span class="tk">${esc(w)}</span>` : esc(w)).join('');
// The code is taken out first, so that bold text may contain it
export const line = s => { const code = []; const t = esc(s.replace(/`([^`]+)`/g, (m, c) => { code.push(c); return `\u0001${code.length - 1}\u0002`; })).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(])\*([^*\s][^*]*)\*(?=[\s.,;:!?)]|$)/g, '$1<em>$2</em>'); return t.replace(/\u0001(\d+)\u0002/g, (m, i) => `<code>${words(code[i])}</code>`); };
const grid = b => { const [h, ...r] = b.split('\n').filter(l => !/^\| ?-/.test(l)).map(l => l.slice(1, -1).split(' | ').map(c => line(c.trim()))); return `<div class="tw" tabindex="0" role="region" aria-label="Table"><table class="intext"><thead><tr>${h.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${r.map(l => `<tr><th scope="row">${l[0]}</th>${l.slice(1).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; };
export const html = t => t.split(/\n\n+/).map(b => b.startsWith('## ') ? `<h2>${line(b.slice(3))}</h2>` : /^- /.test(b) ? `<ul>${b.split('\n').map(l => `<li>${line(l.replace(/^- /, ''))}</li>`).join('')}</ul>` : /^\| /.test(b) ? grid(b) : `<p>${line(b)}</p>`).join('');
