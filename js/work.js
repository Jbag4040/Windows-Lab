/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The work record (your own, a sample, or one that somebody shares by a link) and the page for employers.
import { esc } from './text.js?v=20270101215553';

export const SITE = 'jmayo-dev.com/Windows-Lab', day = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const DAY = 864e5, b64 = { to: s => btoa(unescape(encodeURIComponent(s))).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, ''), from: s => decodeURIComponent(escape(atob(s.replaceAll('-', '+').replaceAll('_', '/')))) };

// A shared record is the name, and the number of the day for each ticket. It stands in the part of the address after the
// #, which browsers do not send to any server. Whoever has the link can read it, and whoever can write JSON can forge it.
export const pack = (name, done) => { const o = {}; for (const [id, t] of done) (o[Math.floor(t / DAY)] ??= []).push(id.replace(/^p-/, '')); return b64.to(JSON.stringify({ v: 1, n: name, d: o })); };
export function unpack(code, known) {
  try {
    const o = JSON.parse(b64.from(String(code).slice(0, 12000))); if (o?.v !== 1 || typeof o.d !== 'object' || !o.d) return null; const done = new Map(), now = Date.now() + 2 * DAY;
    for (const [d, l] of Object.entries(o.d)) { const t = +d * DAY; if (!Number.isInteger(+d) || t < Date.UTC(2026, 0, 1) || t > now || !Array.isArray(l)) continue; for (const x of l) if (typeof x === 'string' && known.has('p-' + x)) done.set('p-' + x, t + DAY / 2); }
    return done.size ? { name: String(o.n ?? '').trim().slice(0, 40) || 'No name given', done } : null;
  } catch { return null; }
}

// data: {kind: 'own' | 'sample' | 'shared', name, done: Map of ticket and time, log: id => lines, parts: html}
export function recordHtml(practice, data) {
  const all = practice.chapters.flatMap(k => k.items), L = all.filter(i => data.done.has(i.id)), times = L.map(i => data.done.get(i.id)), first = day(Math.min(...times)), last = day(Math.max(...times));
  const areas = [...new Set(all.map(i => i.area))].map(a => [a, all.filter(i => i.area === a).length, L.filter(i => i.area === a).length]).filter(a => a[2]).sort((a, b) => b[2] - a[2] || a[0].localeCompare(b[0]));
  const note = { sample: `<p class="wnote"><b>This is a sample.</b> ${esc(data.name)} is an invented person. A real record looks the same, with the learner's own dates and commands. <a href="#/employers">Back to the page for employers</a></p>`, shared: '<p class="wnote"><b>Shared by the learner.</b> The link carries the name and the dates, and nobody has verified them. The commands and the notes are only in the learner\'s own copy. <a href="#/employers">How to check a record in ten minutes</a></p>', own: '' }[data.kind];
  return `${note}<article class="work"><header><p class="rlab">Windows Lab, work record</p><h1>${esc(data.name)}</h1><p class="wsum">${L.length} of ${all.length} support tickets and incidents resolved in a simulated company network, ${first === last ? first : `from ${first} to ${last}`}.</p></header>
  <section><h2>What this stands for</h2><p>Every ticket starts with the words of a user and a network in which something is wrong. The commands are not given. Some of the callers are upset, and the conversation counts as much as the repair. The work is done on a command line, in PowerShell or the Command Prompt, on remote Windows servers and workstations, with Active Directory, DNS, DHCP, a firewall, IIS, Hyper-V and a switch. It is judged by the result: the problem is solved, the cause is removed, and nothing else was damaged. The answer is pass or fail, and opening the solution ends the attempt.</p></section>
  <section><h2>Fields of work</h2><ul class="areas">${areas.map(([a, n, d]) => `<li><span>${esc(a)}</span><span class="bar" aria-hidden="true"><i style="width:${100 * d / n}%"></i></span><span>${d} of ${n}</span></li>`).join('')}</ul></section>
  ${practice.chapters.map(k => { const l = k.items.filter(i => data.done.has(i.id)); return l.length ? `<section><h2>Level ${k.n}: ${esc(k.title)}</h2><ol class="jobs">${l.map(i => { const log = data.log(i.id), note = data.note?.(i.id); return `<li><h3>${data.kind === 'own' ? esc(i.title) : `<a href="#/${i.id}">${esc(i.title)}</a>`}</h3><p>${esc(i.resume)}. <span class="jd">${day(data.done.get(i.id))}</span></p>${log?.length ? `<details><summary>The commands that were used</summary><pre class="file">${esc(log.join('\n'))}</pre></details>` : ''}${note ? `<details open><summary>The note in the ticket</summary><dl class="tnote">${[['n', 'Priority'], ['s', 'Symptom'], ['c', 'Cause'], ['f', 'Fix'], ['p', 'Proof'], ['r', 'Answer to the customer']].map(([k, t]) => note[k] ? `<div><dt>${t}</dt><dd>${esc(note[k])}</dd></div>` : '').join('')}</dl></details>` : ''}</li>`; }).join('')}</ol></section>` : ''; }).join('')}
  ${data.parts ? `<section><h2>Course work</h2><ul>${data.parts}</ul></section>` : ''}
  <p class="rnote">Kept by the learner in the browser, for self-paced work in a simulated network. It is not an accredited certificate. For employers: ${SITE}/#/employers explains what a pass shows, and every ticket is open there, so every line can be repeated in an interview.</p></article>`;
}

// An invented learner with 23 tickets. The commands are the ones of the reference solutions.
const SAMPLE = [['p-holiday', 0], ['p-forgot', 0], ['p-printall', 1], ['p-locked', 1], ['p-dns', 2], ['p-vpn', 3], ['p-newhire', 3], ['p-oldsecret', 6], ['p-trust', 6], ['p-contractor', 7], ['p-phish', 8], ['p-transfer', 8], ['p-sound', 10], ['p-onlytidied', 10], ['p-ninedays', 13], ['p-boss', 13], ['p-expired', 15], ['p-forwarder', 16], ['p-rogue', 17], ['p-svcpass', 20], ['p-scopefull', 21], ['p-massdisable', 24], ['p-recyclebin', 27]];
export const sample = index => ({ kind: 'sample', name: 'Sam Example', done: new Map(SAMPLE.filter(([id]) => index.has(id)).map(([id, d]) => [id, Date.UTC(2026, 10, 30, 15) + d * DAY])), log: id => index.get(id).item.sol.filter(s => typeof s === 'string').map(s => s.replaceAll('{user}', 'sam')) });

export function employersHtml(practice) {
  const all = practice.chapters.flatMap(k => k.items), areas = [...new Set(all.map(i => i.area))].map(a => all.filter(i => i.area === a)).sort((a, b) => b.length - a.length), pick = l => l[Math.floor(l.length / 2)];
  return `<article class="work emp"><p class="rlab">For employers</p><h1>Somebody has shown you a work record. Here is what it is worth.</h1>
  <p class="wsum">Windows Lab is a free course in Windows administration. Its last part is ${all.length} support tickets in a simulated company network. A work record lists the tickets that somebody has solved.</p>
  <p class="ebtn"><a class="btn primary" href="#/p-holiday">Try a ticket yourself</a> <a class="btn" href="#/record/sample">See a sample record</a></p>
  <p>The first ticket takes a few minutes, needs no account, and opens in this browser. If PowerShell is new to you, press “Where do I begin?”.</p>
  <section><h2>What a pass shows</h2><ul>
  <li><b>The fault was found, not announced.</b> The ticket contains what a user would say on the phone. It does not name the commands.</li>
  <li><b>The result was right.</b> The lab looks at the network afterwards, and not at the typed text. Every sound way counts.</li>
  <li><b>Nothing else was broken.</b> Giving everybody full access also makes an error message go away. Here, that is a fail.</li>
  <li><b>The person was treated well.</b> In ${practice.chapters.find(k => k.id === 'pc')?.items.length ?? 15} tickets there is an angry, frightened or stubborn customer, and a harmful answer is a fail as well.</li></ul></section>
  <section><h2>What it does not show</h2><ul>
  <li><b>Who sat at the keyboard.</b> Nobody was watching, and there is no proof of identity. The record is kept by the learner, and could be forged.</li>
  <li><b>That no help was used.</b> Opening the solution ends an attempt, but somebody could read it, start again and copy it.</li>
  <li><b>Work under real conditions.</b> The network is simulated. It behaves like Windows in what the tickets need, and it is smaller, quieter and more patient than yours.</li>
  <li><b>An accredited certificate.</b> It is not one, and it is not connected with Microsoft.</li></ul></section>
  <section><h2>How to check it in ten minutes</h2><ol class="steps3">
  <li><b>Choose a ticket from the record.</b> Level 3 or higher is a good choice. In a shared or sample record, each title opens the ticket.</li>
  <li><b>Let the applicant solve it while you watch.</b> The network starts fresh every time. Ask them to say out loud what they expect before they press Enter.</li>
  <li><b>Ask three questions.</b> What did you look at first, and why? What would have happened if you had been wrong? How would you have told the customer?</li></ol>
  <p>Somebody who did the work will enjoy this. You will also learn more in these ten minutes than from any list of keywords.</p></section>
  <section><h2>What the ${all.length} tickets cover</h2><div class="tw" tabindex="0" role="region" aria-label="Fields of work"><table><thead><tr><th scope="col">Field</th><th scope="col">Tickets</th><th scope="col">For example</th></tr></thead><tbody>${areas.map(l => { const x = pick(l); return `<tr><th scope="row">${esc(l[0].area)}</th><td>${l.length}</td><td><a href="#/${x.id}">${esc(x.resume)}</a></td></tr>`; }).join('')}</tbody></table></div>
  <p>They come in five levels: ${practice.chapters.map(k => `${esc(k.title)} (${k.items.length})`).join(', ')}.</p></section>
  <p class="rnote">Windows Lab was made by Jonathan Philip Mayo. It is independent and free, needs no account. Whoever wants one can keep the progress in it, to continue on another device. The commands that a learner types never leave the browser.</p></article>`;
}
