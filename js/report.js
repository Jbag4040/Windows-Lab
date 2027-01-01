/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// "Something is wrong here": a learner tells the owner about a mistake. It works without an account, and sends only the
// lesson, the version and what was written. The receiving end is worker/src/reports.js in the repository of Linux Lab.
import { API } from './account.js?v=20270101174157';
import { esc } from './text.js?v=20270101174157';
const KINDS = [['wrong', 'Something is not correct'], ['broken', 'Something does not work'], ['unclear', 'I do not understand it'], ['other', 'Something else']];
export function createReport({ dialog, where, version }) {
  dialog.addEventListener('close', () => { dialog.innerHTML = ''; });
  return () => {
    const w = where(); dialog.innerHTML = `<h2 id="rph">Something is wrong here</h2><p>${w.title ? `About: <b>${esc(w.title)}</b>. ` : ''}Write what you have seen, and what you expected. It goes to the person who makes this lab, without your name. That also means: you will not get an answer.</p>
    <form method="dialog"><label for="rpk">What is it?</label><select id="rpk">${KINDS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select><label for="rpt">What did you see?</label><textarea id="rpt" rows="5" maxlength="1000"></textarea><p id="rpm" role="status"></p><div class="dlgrow end"><button type="button" id="rpc">Cancel</button><button type="button" id="rps" class="primary">Send</button></div></form>`;
    dialog.showModal(); const $ = i => dialog.querySelector('#' + i), say = t => { $('rpm').textContent = t; }; $('rpc').onclick = () => dialog.close(); $('rpt').focus();
    $('rps').onclick = async () => {
      const text = $('rpt').value.trim(); if (text.length < 4) { say('Please write one sentence at least.'); $('rpt').focus(); return; } $('rps').disabled = true; say('Sending …');
      try { const r = await fetch(API + '/api/report', { method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout?.(9000), body: JSON.stringify({ lab: 'windows', item: w.id, lang: document.documentElement.lang, kind: $('rpk').value, version, text }) }); if (!r.ok) throw new Error(String(r.status)); $('rps').hidden = true; $('rpt').disabled = true; $('rpc').textContent = 'Close'; say('Thank you. It has arrived.'); }
      catch (e) { $('rps').disabled = false; say(e.message === '429' ? 'Too many reports are coming in right now. Please try again in a quarter of an hour.' : 'It could not be sent. Your text is still here: please try again later.'); }
    };
  };
}
