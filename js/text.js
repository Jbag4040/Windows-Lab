/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The small language of the lesson texts: paragraphs, ## headings, - lists, **bold**, *italics* and `code`.
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// A command wraps between its words and never at the hyphen of a parameter
export const words = s => s.split(/(\s+)/).map(w => /\S/.test(w) && w.includes('-') ? `<span class="tk">${esc(w)}</span>` : esc(w)).join('');
export const line = s => s.split(/(`[^`]+`)/).map(p => p[0] === '`' && p.length > 1 ? `<code>${words(p.slice(1, -1))}</code>` : esc(p).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(])\*([^*\s][^*]*)\*(?=[\s.,;:!?)]|$)/g, '$1<em>$2</em>')).join('');
export const html = t => t.split(/\n\n+/).map(b => b.startsWith('## ') ? `<h3>${line(b.slice(3))}</h3>` : /^- /.test(b) ? `<ul>${b.split('\n').map(l => `<li>${line(l.replace(/^- /, ''))}</li>`).join('')}</ul>` : `<p>${line(b)}</p>`).join('');
