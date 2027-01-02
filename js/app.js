/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
import { courses } from './course/index.js?v=20270102020527';
import { createShell } from './sim/shell.js?v=20270102020527';
import { createTerminal } from './terminal.js?v=20270102020527';
import { createEditor } from './editor.js?v=20270102020527';
import { createScenery } from './scenery.js?v=20270102020527';
import { initMobile } from './mobile.js?v=20270102020527';
import { startDemo } from './demo.js?v=20270102020527';
import { store } from './store.js?v=20270102020527';
import { LANGS, language, locale, setLanguage, firstLanguage, translated, original, t as tr } from './i18n.js?v=20270102020527';
import { html, line, esc, words } from './text.js?v=20270102020527';
import { netmap } from './netmap.js?v=20270102020527';
import { COMMANDS, EVENTS, PORTS, WORDS, PEOPLE } from './guide-data.js?v=20270102020527';
import { PRIORITIES, judgePriority, judgeNote } from './desk.js?v=20270102020527';
import { due, next as plan, today, PER_DAY, STEPS, DAY } from './review.js?v=20270102020527';
import { ACRONYMS } from './acronyms.js?v=20270102020527';
import { EXAMS, CHECKED, PREP } from './exams.js?v=20270102020527';
import { QUESTIONS, story } from './interview.js?v=20270102020527';
import { createReport } from './report.js?v=20270102020527';
import { createAccount } from './account.js?v=20270102020527';
import { accountBox } from './account-ui.js?v=20270102020527';
import { recordHtml, employersHtml, sample, pack, unpack, SITE } from './work.js?v=20270102020527';

const $ = id => document.getElementById(id), index = new Map(), flat = {};
for (const c of courses) { flat[c.id] = c.chapters.flatMap(k => k.items.map(item => ({ course: c, chapter: k, item }))); flat[c.id].forEach((x, i) => { x.i = i; index.set(x.item.id, x); }); }
const SUB = { basics: 'Part 1. Files, objects, users, services, networking, scripts, customer service and the work at a ticket desk, from the first command to your own diagnosis.', remote: 'Part 2. Run a network that you never touch: sessions, Active Directory, DNS and DHCP, servers, security, Microsoft 365, automation, and one night on call.', aplus: 'For everybody who wants the certificate. All 36 objectives of CompTIA A+ Core 2 (220-1202): what the first two parts do not teach, from macOS to fire safety, with matching tasks, and a practice exam with a clock.', netplus: 'The next step after A+. All 25 objectives of CompTIA Network+ (N10-009), with a router and switches that you configure yourself: subnets, routes, VLANs, spanning tree, access lists, and faults to find. With a practice exam and a clock.', practice: 'A hundred tickets, as administrators know them from real life, from a locked account to a company without names, with customers who are not always at their best. Nobody tells you the commands. You hand in your work, it is a pass or a fail, and then you close the ticket in writing.' };
const KIND = { reading: 'Reading', lesson: 'Lesson', scenario: 'Scenario', quiz: 'Knowledge check', practice: 'Ticket', talk: 'Conversation', match: 'Matching task' }, kindOf = it => it.kind === 'quiz' && (it.draw || /exam/i.test(original(it).title)) ? 'Exam' : KIND[it.kind];
const LETTER = { deny: 'Access is denied.', denied: 'Access is denied. An elevated window could save here.', path: 'The folder does not exist.', isdir: 'This is a folder.' };

let shell = null, open = null, solved = false, hint = 0, quiz = null, match = null, ticking = 0, verdict = null, spoiled = false, chat = null, rev = null;
const me = () => store.user, own = t => String(t ?? '').replaceAll('{user}', me()), live = t => { $('live').textContent = ''; setTimeout(() => { $('live').textContent = t; }, 60); };
const scenery = createScenery({ backdrop: $('scene'), plate: $('plate') }), mobile = initMobile();
const edit = createEditor({ root: $('editor'), onSave: () => check(), onClose: () => { term.prompt(); if (!mobile.phone()) term.focus(); } });
const term = createTerminal({ out: $('out'), input: $('in'), promptEl: $('prompt'), titleEl: $('termtitle'), box: $('term'), onCommand: () => check() });
const lab = it => it.kind === 'lesson' || it.kind === 'scenario' || it.kind === 'practice', isTicket = it => it.kind === 'practice';

// ---------------------------------------------------------------- progress
const total = c => flat[c].length, count = c => flat[c].filter(x => store.done(x.item.id)).length, full = c => flat[c].every(x => store.done(x.item.id) || x.item.kind === 'reading');
const bar = c => { const n = count(c), t = total(c); $('progwrap').hidden = false; $('progress').textContent = `${n} of ${t}`; $('progressfill').style.width = `${100 * n / t}%`; };
const complete = id => { if (store.mark(id)) { outline(); bar(open.course.id); } };

// ---------------------------------------------------------------- opening screen
function home() {
  show('home'); scenery.home(); $('progwrap').hidden = true; document.title = 'Windows Lab';
  $('name').value = store.name; const acc = () => { $('account').textContent = `Your account in the lab: HARBORPINE\\${me()}`; }; acc(); $('name').oninput = () => { store.name = $('name').value; open = null; acc(); }; $('who').onsubmit = e => { e.preventDefault(); $('name').blur(); };
  reviewLine(); $('courses').replaceChildren(...courses.map(c => {
    const n = count(c.id), at = store.last(c.id), next = index.get(at)?.item.id ?? flat[c.id][0].item.id, a = document.createElement('article'); a.className = c.id === 'practice' ? 'course wide' : 'course';
    a.innerHTML = `<a class="cardlink" href="#/${next}"><span class="art"></span><span class="ctext"><span class="cname">${esc(c.title)}</span><span class="csub">${esc(SUB[c.id])}</span><span class="cstate">${n ? `<span class="bar"><i style="width:${100 * n / total(c.id)}%"></i></span><span>${n} of ${total(c.id)} ${c.id === 'practice' ? 'passed' : 'done'}</span>` : `<span>${c.id === 'practice' ? `${total(c.id)} tickets in five levels` : `${PREP[c.id] ? `${flat[c.id].filter(x => x.item.kind === 'reading').length} readings, ${flat[c.id].filter(x => lab(x.item)).length} hands-on lessons, ${flat[c.id].filter(x => x.item.kind === 'match').length} matching tasks, ${flat[c.id].reduce((n, x) => n + (x.item.questions?.length ?? 0), 0)} questions` : `${flat[c.id].filter(x => x.item.kind === 'lesson').length} lessons, ${flat[c.id].filter(x => x.item.kind === 'scenario').length} scenarios, ${flat[c.id].filter(x => x.item.kind === 'reading').length} readings`}`}</span>`}</span><span class="cgo">${n ? `Continue: ${esc(index.get(next).item.title)}` : 'Start'}</span></span></a>${c.id === 'practice' ? n ? '<a class="recordlink" href="#/record/work">Your work record, to show to an employer</a>' : '' : full(c.id) ? `<a class="recordlink" href="#/record/${c.id}">Your completion record</a>` : ''}`;
    a.querySelector('.art').append(scenery.courseThumb(c.id)); return a;
  }));
}

// ---------------------------------------------------------------- the daily review
const lessonsDone = () => [...index.values()].filter(x => x.item.kind === 'lesson' && store.done(x.item.id)), waiting = () => due(lessonsDone().map(x => [x.item.id, store.when(x.item.id)]), store.review(), today());
function reviewLine() { const n = waiting().length, any = n || lessonsDone().length; $('review').hidden = !any; if (any) $('review').innerHTML = n ? `<a href="#/review"><b>Daily review</b><span>${n === 1 ? 'One lesson that you know is' : `${n} lessons that you know are`} back. ${n > PER_DAY ? `Five of them are enough for today` : 'A few minutes, without the explanation'}.</span></a>` : `<a href="#/review"><b>Daily review</b><span>Nothing is due today.</span></a>`; }
function review() {
  if (!rev?.list[rev.i]) { const list = waiting().slice(0, PER_DAY); if (rev?.out.length || !list.length) return reviewEnd(); rev = { list, i: 0, peek: false, out: [] }; }
  lesson(index.get(rev.list[rev.i]), true);
}
function reviewEnd() {
  const out = rev?.out ?? [], n = waiting().length, rows = lessonsDone().map(x => store.review()[x.item.id]?.[1] ?? today(store.when(x.item.id)) + 1).sort((a, b) => a - b), nextDay = rows.find(d => d > today()); rev = null; open = null; page('Daily review');
  $('record').innerHTML = `<article class="work emp"><p class="rlab">Daily review</p><h1>${out.length ? out.every(x => x[1]) ? 'All of it, from your own head.' : 'Done for today.' : n ? 'Ready when you are.' : 'Nothing is due today.'}</h1>
  ${out.length ? `<ul class="rvlist">${out.map(([id, ok]) => `<li class="${ok ? 'ok' : 'no'}"><a href="#/${id}">${esc(index.get(id).item.title)}</a><span>${ok ? `back in ${store.review()[id][1] - today()} days` : 'with help, back tomorrow'}</span></li>`).join('')}</ul>` : ''}
  <p>${n ? `${n} more ${n === 1 ? 'lesson is' : 'lessons are'} waiting. They will not run away.` : nextDay ? `The next lesson comes back on ${new Date(nextDay * DAY).toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })}.` : 'Solve your first lesson, and it will come back here tomorrow.'}</p>
  <p class="ebtn">${n ? `<button type="button" class="btn${out.length ? '' : ' primary'}" id="more">${out.length ? 'Five more' : 'Begin'}</button>` : ''}<a class="btn primary" href="#/">To the start page</a></p>
  <section><h2>Why lessons come back</h2><p>A command that you have used once is gone after a few days. One that you had to dig out of your memory several times, with growing breaks in between, stays. That is one of the best-proven findings about learning. So every lesson comes back after ${STEPS.slice(0, -1).join(', ')} and ${STEPS.at(-1)} days, as long as you solve it without help. If you need help, it comes back the next day, and that is not a failure. It is the point.</p></section></article>`;
  $('more')?.addEventListener('click', () => { rev = null; review(); });
}

// ---------------------------------------------------------------- course outline
function outline() {
  const c = open.course, lv = c.id === 'practice'; $('coursename').textContent = c.title; const shut = new Map([...$('nav').querySelectorAll('details')].map(d => [d.dataset.id, d.open]));
  $('nav').replaceChildren(...c.chapters.map(k => {
    const d = document.createElement('details'), n = k.items.filter(i => store.done(i.id)).length, cur = k === open.chapter; d.className = 'chap' + (cur ? ' cur' : ''); d.dataset.id = k.id; d.open = cur || (shut.get(k.id) ?? false);
    const s = document.createElement('summary'); s.append(scenery.chapterThumb(k)); s.insertAdjacentHTML('beforeend', `<span class="chtext">${k.n ? `<span class="chn">${lv ? 'Level ' : ''}${k.n}</span> ` : ''}${esc(k.title)}</span><span class="chcount">${n}/${k.items.length}</span><span class="bar chbar" aria-hidden="true"><i style="width:${100 * n / k.items.length}%"></i></span>`); d.append(s);
    d.insertAdjacentHTML('beforeend', k.items.map(i => `<a href="#/${i.id}" class="${{ reading: 'rd', scenario: 'sc', quiz: 'ex', lesson: 'ls', practice: 'pt', talk: 'tk2', match: 'sc' }[i.kind]}${store.done(i.id) ? ' done' : ''}"${i === open.item ? ' aria-current="page"' : ''}>${esc(i.title)}${store.done(i.id) ? `<span class="sr">, ${lv ? 'passed' : 'done'}</span>` : ''}</a>`).join('')); return d;
  }));
}

// ---------------------------------------------------------------- one lesson
function lesson(x, back = false) {
  const fresh = back || !!rev || !(open?.item === x.item && shell); if (back) rev.peek = false; else { rev = null; store.visit(x.course.id, x.item.id); } open = x; show('app'); scenery.lesson(x.chapter, x.item); bar(x.course.id); outline(); document.title = `${x.item.title} · Windows Lab`;
  $('main').classList.toggle('solo', !lab(x.item)); $('mtabs').classList.toggle('solo', !lab(x.item));
  if (fresh) { chat = null; solved = false; hint = 0; quiz = null; verdict = null; spoiled = false; if (lab(x.item)) start(); if (x.item.kind === 'talk') chat = newChat(x.item); if (x.item.kind === 'quiz') quiz = draw(x.item); match = x.item.kind === 'match' ? newMatch(x.item) : null; }
  paint(); clock(); mobile.lesson(); scrollTo({ top: 0 }); $('side').querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' }); if (lab(x.item) && !mobile.phone()) term.focus();
}
function start() {
  shell = createShell(me()); shell.editor = f => edit({ ...f, save: t => { const e = f.save(t); return e ? LETTER[e] ?? 'The file could not be saved.' : null; } }); shell.reset(open.item.start); chat = open.item.talk ? newChat(open.item) : null; shell.view.talk = chat; term.open(shell);
  const s = shell.view.s; term.print(`${s.m.name}, ${s.m.role || s.m.os.replace('Microsoft ', '')}, signed in as ${s.who}${s.elevated ? ', elevated' : ''}`, 'info');
}
const still = it => translated(it.id) ? '' : '<p class="still">This lesson is still in English. The translation is in progress.</p>';
const meta = () => { const { chapter, item, course } = open, i = chapter.items.indexOf(item); return `<p class="pmeta"><span>${chapter.n ? `${course.id === 'practice' ? 'Level' : 'Chapter'} ${chapter.n}: ` : ''}${esc(chapter.title)}</span><span>${kindOf(item)} ${chapter.items.length > 1 ? `, ${i + 1} of ${chapter.items.length}` : ''}</span>${item.obj ? `<span>Objective ${item.obj}</span>` : ''}${store.done(item.id) ? `<span class="isdone">${item.kind === 'practice' ? 'Passed' : 'Done'}</span>` : ''}</p>`.replace(' ,', ','); };
const stepText = s => typeof s === 'object' && 'say' in s ? chat ? `<p class="stepnote">Say: ${line(own(chat.steps[s.say[0]].opts[s.say[1]].t))}</p>` : '' : typeof s === 'string' ? `<pre class="cmdline">${words(own(s))}</pre>` : `<p class="stepnote">Open the editor and write this file:</p><pre class="cmdline">notepad ${esc(own(s.edit))}</pre><pre class="file">${esc(own(s.text))}</pre>`;
function hints(it) {
  const L = [it.hint1 ? `<p>${line(own(it.hint1))}</p>` : `<p>You need ${it.tools.length === 1 ? 'one command' : `${it.tools.length} different commands`}. ${it.anatomy ? 'The line under “Anatomy” has the shape that you need.' : 'All of them are in the text above.'} <code>Get-Help NAME -Examples</code> shows how a command is used.</p>`, `<p>Your tools, in this order:</p><p class="tools">${it.tools.map(t => `<code>${esc(own(t))}</code>`).join(' ')}</p>`, `<p>The complete solution. Type it yourself, even now, because your fingers learn too.</p><div class="steps">${it.sol.map(stepText).join('')}</div>`], names = ['Give me a direction', 'Show me the tools', 'Show me the solution'];
  return `<div class="hints">${L.slice(0, hint).map((h, i) => `<div class="hint"><h2>${['Direction', 'Tools', 'Solution'][i]}</h2>${h}</div>`).join('')}${hint < 3 ? `<button type="button" id="hint">${names[hint]}</button>` : ''}</div>`;
}
const pager = () => { const L = flat[open.course.id], p = L[open.i - 1], n = L[open.i + 1]; return `<div class="pager">${p ? `<a class="btn" href="#/${p.item.id}" rel="prev">Back</a>` : '<span></span>'}${n ? `<a class="btn primary" id="next" href="#/${n.item.id}" rel="next">Next: ${esc(n.item.title)}</a>` : `<a class="btn primary" id="next" href="${full(open.course.id) ? `#/record/${open.course.id}` : '#/'}">${full(open.course.id) ? 'See your record' : 'To the start page'}</a>`}</div>`; };
const wrong = () => '<p class="wrong"><button type="button" class="wrongbtn">Something is wrong here</button></p>';
function paintReview(it) {
  const n = rev.i + 1, N = rev.list.length, last = n === N;
  $('lesson').innerHTML = `<p class="pmeta"><span>Daily review, ${n} of ${N}</span><span>${esc(open.chapter.title)}</span></p><h1>${esc(it.title)}</h1><div class="task" id="task"><h2>Your task, without the explanation</h2>${html(own(it.task))}</div>
  <div class="solved" id="solved"${solved ? '' : ' hidden'}><h2>${rev.peek ? 'Done, with help' : 'Still there'}</h2><p>${line(own(it.key))}</p><p>${rev.peek ? 'This lesson comes back tomorrow.' : `This lesson comes back in ${store.review()[it.id]?.[1] - today()} days.`}</p></div>
  ${solved ? '' : rev.peek ? html(own(it.body)) + (it.anatomy ? `<div class="anatomy"><h2>Anatomy</h2><dl>${it.anatomy.map(([a, b]) => `<div><dt>${words(own(a))}</dt><dd>${line(own(b))}</dd></div>`).join('')}</dl></div>` : '') + hints(it) : '<div class="hints"><button type="button" id="peek">Show me the explanation</button></div><p class="muted">If you look, the lesson comes back tomorrow instead of later. That is allowed.</p>'}
  <div class="pager"><a class="btn" href="#/">Stop for today</a>${solved ? `<button type="button" class="btn primary" id="rvnext">${last ? 'Finish' : 'Next one'}</button>` : `<button type="button" class="btn" id="rvnext">Skip it</button>`}</div>${wrong()}`.replace('in undefined days', 'later').replace('in 1 days', 'tomorrow');
  $('peek')?.addEventListener('click', () => { rev.peek = true; paint(); }); $('rvnext').onclick = () => { if (!solved) { store.plan(it.id, [0, today() + 1]); rev.out.push([it.id, false]); } rev.i++; review(); }; tie(); mini(); tieWrong();
}
function paint() {
  const it = open.item, was = store.done(it.id); if (rev) return paintReview(it); setTimeout(tieWrong, 0); if (it.kind === 'practice') { $('lesson').innerHTML = meta() + `<h1>${esc(it.title)}</h1>` + still(it) + practice(it) + pager() + wrong(); tiePractice(); mini(); return; } let h = meta() + `<h1>${esc(it.title)}</h1>` + still(it);
  if (it.body) h += html(own(it.body)); if (chat) h += chatHtml(it.kind === 'talk'); if (it.kind === 'talk') h += (solved ? `<div class="solved" id="solved"><h2>Well said</h2><p>${line(own(it.key))}</p></div>${html(own(it.after))}` : '') + (chat.picks.length ? '<p class="again"><button type="button" id="retalk">Begin the conversation again</button></p>' : '');
  if (it.kind === 'match') h += matchHtml(it); if (it.kind === 'quiz') h += quizHtml();
  if (it.anatomy) h += `<div class="anatomy"><h2>Anatomy</h2><dl>${it.anatomy.map(([a, b]) => `<div><dt>${words(own(a))}</dt><dd>${line(own(b))}</dd></div>`).join('')}</dl></div>`;
  if (it.linux) h += `<p class="linux"><b>Coming from Linux?</b> ${line(own(it.linux))}</p>`;
  if (it.task) h += `<div class="task" id="task"><h2>Your task</h2>${html(own(it.task))}</div>`;
  if (it.goals) h += `<div class="task goals" id="task"><h2>Your goals</h2><ol>${it.goals.map(() => '<li></li>').join('')}</ol></div>`;
  if (lab(it)) h += `<div class="solved" id="solved"${solved ? '' : ' hidden'}><h2>${it.kind === 'scenario' ? 'Case closed' : 'Done'}</h2><p>${line(own(it.key))}</p></div>` + (solved ? '' : hints(it)) + (was && !solved ? `<p class="keep"><b>Remember:</b> ${line(own(it.key))}</p>` : '') + `<p class="again"><button type="button" id="restart">Reset the network</button><span>The machines go back to the start of this ${it.kind === 'scenario' ? 'scenario' : 'lesson'}.</span></p>`;
  $('lesson').innerHTML = h + pager() + wrong(); if (it.goals) goals(); tie(); mini();
}
// ---------------------------------------------------------------- conversations
const newChat = it => ({ ...it.talk, picks: [], order: it.talk.steps.map(s => mix(s.opts.map((_, i) => i))) }), talkBad = () => chat.picks.some((p, i) => !chat.steps[i].opts[p].v);
function chatHtml(teach) {
  const n = chat.picks.length, end = n === chat.steps.length, judge = teach || verdict || solved, bub = (cls, who, t) => `<div class="bub ${cls}"><span class="bwho">${esc(own(who))}</span><p>${line(own(t))}</p></div>`;
  let h = ''; chat.steps.slice(0, n + 1).forEach((s, i) => { h += s.say ? bub('them', chat.who, s.say) : ''; if (i >= n) return; const o = s.opts[chat.picks[i]]; h += bub('me', 'You', o.t) + (judge && o.note ? `<p class="bnote v${o.v}">${line(own(o.note))}</p>` : '') + (o.re ? bub('them', chat.who, o.re) : ''); });
  const stuck = teach && n && !chat.steps[n - 1].opts[chat.picks[n - 1]].v;
  return `<section class="chat" aria-label="Conversation"><div class="log" role="log">${h}</div>${stuck ? '<p class="bask"><button type="button" class="btn primary" id="rephrase">Say it differently</button></p>' : end ? '<p class="bask bend">The conversation has ended.</p>' : `<div class="bask"><p>What do you say?</p>${chat.order[n].map(j => `<button type="button" class="say" data-j="${j}">${line(own(chat.steps[n].opts[j].t))}</button>`).join('')}</div>`}</section>`;
}
function tieChat() {
  if (!chat) return; const it = open.item, again = () => { const y = scrollY; paint(); scrollTo({ top: y }); const q = document.querySelector('.chat .bask'); if (q) { const r = q.getBoundingClientRect(); if (r.bottom > innerHeight) q.scrollIntoView({ block: 'end', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); q.querySelector('button')?.focus({ preventScroll: true }); } };
  for (const b of document.querySelectorAll('.say')) b.onclick = () => { chat.picks.push(+b.dataset.j); if (it.kind === 'talk') { if (chat.picks.length === chat.steps.length && !talkBad()) { solved = true; complete(it.id); live(`${it.title}: done.`); } } else check(); if (it.kind === 'talk' || !solved) again(); };
  if ($('rephrase')) $('rephrase').onclick = () => { chat.picks.pop(); again(); };
}

// ---------------------------------------------------------------- closing a ticket, and the interview question about it
const FIELDS = [['s', 'Symptom', 'What did the person see?'], ['c', 'Cause', 'What was behind it?'], ['f', 'Fix', 'What did you change?'], ['p', 'Proof', 'How do you know that it works?'], ['r', 'Your answer to the customer', 'Two or three sentences, in their words. You may leave it empty.']];
function closing(it) {
  const n = store.note(it.id), j = n && judgePriority(it.id, n.n), L = n ? judgeNote(n, store.work(it.id)) : [];
  return `<section class="closing" id="closing"><h2>Close the ticket</h2>${n ? `<div class="feedback"><p class="${j.ok ? 'ok' : j.near ? 'near' : 'no'}"><b>Priority ${n.n}.</b> ${esc(j.text)}</p><ul>${L.map(([ok, t]) => `<li class="${ok ? 'ok' : 'no'}">${esc(t)}</li>`).join('')}</ul><p>${L.every(x => x[0]) ? 'A colleague can work with this.' : 'You can improve it and save it again.'} Your note is in your <a href="#/record/work">work record</a>.</p></div>` : '<p>The repair is half of the job. Write the other half as you would for a colleague who was not there. It changes nothing about your pass.</p>'}
  <form id="cform"><fieldset class="prio"><legend>Which priority did this ticket deserve?</legend>${PRIORITIES.map((t, i) => `<label><input type="radio" name="prio" value="${i + 1}"${n?.n === i + 1 ? ' checked' : ''}> <span>${t}</span></label>`).join('')}</fieldset>
  ${FIELDS.map(([k, t, q]) => `<label for="c-${k}">${t}</label><textarea id="c-${k}" rows="2" maxlength="800" placeholder="${q}">${esc(n?.[k] ?? '')}</textarea>`).join('')}<p class="handrow"><button type="submit" class="btn${n ? '' : ' primary'}">${n ? 'Save the changes' : 'Close the ticket'}</button><span id="cmsg" role="status"></span></p></form></section>
  <details class="way" id="talkwork"><summary>In an interview: “Tell me about a problem that you solved.”</summary><p>Take this ticket. Say your answers aloud before you open ours. It feels silly, and it works.</p>${story(it).map(([q, a]) => `<details class="iq"><summary>${esc(q)}</summary><p>${line(own(a))}</p></details>`).join('')}<p><a href="#/interview">More interview questions</a></p></details>`;
}
function tieClosing(it) {
  const f = $('cform'); if (!f) return; f.onsubmit = e => { e.preventDefault(); const n = +(f.querySelector('[name=prio]:checked')?.value ?? 0), v = Object.fromEntries(FIELDS.map(([k]) => [k, $('c-' + k).value.trim()])); if (!n) { $('cmsg').textContent = 'Please choose a priority first.'; f.querySelector('[name=prio]').focus(); return; } if (!v.s && !v.c && !v.f && !v.p) { $('cmsg').textContent = 'Please write something into the note.'; $('c-s').focus(); return; } store.write(it.id, { n, ...v }); paint(); $('closing').scrollIntoView({ block: 'start' }); live('The ticket is closed.'); };
}

// ---------------------------------------------------------------- practice scenarios: a ticket, the work, pass or fail
function practice(it) {
  const pass = verdict?.every(Boolean), E = it.expect.map((e, i) => `<li${verdict ? ` class="${verdict[i] ? 'ok' : 'no'}"` : ''}>${line(own(e.text))}${verdict ? verdict[i] ? '<span class="sr"> (met)</span>' : `<span class="miss">${line(own(e.miss))}</span>` : ''}</li>`).join('');
  const way = `<h2>One way to do it</h2><div class="steps">${it.sol.map(stepText).join('')}</div>`, after = `<h2>What was behind it</h2>${html(own(it.debrief))}${it.source ? `<p class="source">From the field: <a href="${esc(it.source[1])}" target="_blank" rel="noopener noreferrer">${esc(it.source[0])}</a></p>` : ''}`;
  return `<div class="ticket"><p class="tfrom"><b>${esc(own(it.from[0]))}</b><span>${esc(own(it.from[1]))}</span></p>${html(own(it.body))}</div>
  ${chat ? chatHtml(false) : ''}
  ${verdict ? `<div class="verdict ${pass ? 'pass' : 'fail'}" id="verdict" tabindex="-1"><h2>${pass ? 'Pass' : 'Fail'}</h2><p>${pass ? line(own(it.key)) : `${verdict.filter(Boolean).length ? 'Part of it is right.' : 'Not yet.'} Below you can see what is missing. The network is as you left it: go on, and hand in again.${chat && talkBad() ? ' What was said cannot be taken back, though: for another conversation, reset the network.' : ''}`}</p></div>` : ''}
  <div class="task expect" id="task"><h2>What is expected</h2><ul>${E}</ul></div>
  ${pass || spoiled ? '' : `<p class="handrow"><button type="button" class="btn primary handin">Hand in my work</button><span>Work in the terminal until you are satisfied. Nothing is checked before you hand it in.</span></p>`}
  ${pass ? closing(it) + after + `<details class="way"><summary>One way to do it</summary><div class="steps">${it.sol.map(stepText).join('')}</div></details>` : spoiled ? `<p class="spoil">This attempt is over, because you have opened the solution. Read it, reset the network, and then do it from your own head. A pass always stands for your own work.</p>${way}${after}` : `<div class="hints">${hint ? `<div class="hint"><h2>Where to begin</h2><p>${line(own(it.direction))}</p></div>` : '<button type="button" id="hint">Where do I begin?</button> '}<button type="button" id="spoil">Show me the solution</button></div>`}
  <p class="again"><button type="button" id="restart">Reset the network</button><span>The machines go back to the start of this ticket.</span></p>`;
}
function tiePractice() {
  const it = open.item; tieChat(); tieClosing(it); for (const b of document.querySelectorAll('.handin')) b.onclick = handIn; $('handbar').hidden = spoiled || !!verdict?.every(Boolean); $('hint')?.addEventListener('click', () => { hint = 1; const y = scrollY; paint(); scrollTo({ top: y }); });
  $('spoil')?.addEventListener('click', () => { if ($('spoil').dataset.sure !== '1') { $('spoil').dataset.sure = '1'; $('spoil').textContent = 'End this attempt and show it'; return; } spoiled = true; verdict = null; const y = scrollY; paint(); scrollTo({ top: y }); });
  $('restart').addEventListener('click', () => { verdict = null; spoiled = false; start(); paint(); if (!mobile.phone()) term.focus(); live('The network is reset.'); });
}
function handIn() {
  if (!isTicket(open.item) || spoiled) return; const it = open.item, L = shell.view.history; verdict = it.expect.map(e => safe(() => e.check(shell.view))); const pass = verdict.every(Boolean), n = verdict.filter(x => !x).length;
  if (pass) { store.keep(it.id, L); complete(it.id); } term.print(tr(pass ? 'PASS. The ticket is closed.' : `FAIL. ${n} of ${verdict.length} expectations ${n === 1 ? 'is' : 'are'} not met yet. The network is as you left it.`), pass ? 'good' : 'warn'); paint(); live(pass ? 'Pass.' : `Fail. ${n} expectations are not met.`);
  if (mobile.phone()) mobile.lesson(); const v = $('verdict'); v.scrollIntoView({ block: mobile.phone() ? 'start' : 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); if (!mobile.phone()) v.focus({ preventScroll: true });
}
function goals() { const it = open.item, ok = it.goals.map(g => solved || safe(() => g.check(shell.view))); $('task').querySelectorAll('li').forEach((li, i) => { li.className = ok[i] ? 'ok' : ''; const t = line(own(it.goals[i].text)) + (ok[i] ? '<span class="sr"> (reached)</span>' : ''); if (li.innerHTML !== t) li.innerHTML = t; }); return ok; }
const safe = f => { try { return !!f(); } catch (e) { console.warn(e); return false; } };
function mini() { const it = open.item; $('handbar').hidden = !isTicket(it) || spoiled || !!verdict?.every(Boolean); if (!lab(it)) return mobile.sync(null); if (isTicket(it)) return mobile.sync(`<b>${esc(it.title)}</b> ${it.expect.map((e, i) => `${i + 1}. ${line(own(e.text))}`).join(' ')}`); if (solved) return mobile.sync(`<b>Done.</b> ${line(own(it.key))}`); if (it.task) return mobile.sync(`<b>Task</b> ${line(own(it.task))}`); const i = it.goals.findIndex(g => !safe(() => g.check(shell.view))); mobile.sync(`<b>Goal ${i + 1} of ${it.goals.length}</b> ${line(own(it.goals[Math.max(0, i)].text))}`); }
function check() {
  if (!open || !lab(open.item) || solved || isTicket(open.item)) return; const it = open.item, ok = it.goals ? goals().every(Boolean) : safe(() => it.check(shell.view));
  if (ok) { solved = true; if (rev) { store.plan(it.id, plan(store.review()[it.id], today(), !rev.peek)); rev.out.push([it.id, !rev.peek]); } else complete(it.id); term.print(`${tr(it.kind === 'scenario' ? 'Case closed.' : 'Task complete.')} ${own(it.key).replace(/[`*]/g, '')}`, 'good'); paint(); live(`${it.title}: done.`); const s = $('solved'), r = s.getBoundingClientRect(); if (!mobile.phone() && (r.bottom > innerHeight || r.top < 0)) s.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); mobile.solved(); } else mini();
}
function tie() {
  const it = open.item; $('hint')?.addEventListener('click', () => { hint++; const y = scrollY; paint(); scrollTo({ top: y }); }); $('restart')?.addEventListener('click', () => { solved = false; start(); paint(); if (!mobile.phone()) term.focus(); live('The network is reset.'); });
  tieChat(); $('retalk')?.addEventListener('click', () => { solved = false; chat = newChat(it); paint(); });
  $('next')?.addEventListener('click', () => { if (it.kind === 'reading') complete(it.id); }); if (it.kind === 'quiz') tieQuiz(); if (it.kind === 'match') tieMatch(it);
}

// ---------------------------------------------------------------- knowledge checks and exams
const mix = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const pick = (from, n, area) => mix(from.flatMap(id => index.get(id).item.questions)).slice(0, n).map(q => area ? { ...q, area } : q);
function draw(it) { let q = it.questions ?? []; if (it.draw) q = [...q, ...(it.draw.parts ? it.draw.parts.flatMap(([a, from, n]) => pick(from, n, a)) : pick(it.draw.from, it.draw.n))]; return { exam: !!it.draw, over: false, t0: 0, used: 0, list: mix(q).map(x => ({ ...x, opts: mix(x.o), pick: null })) }; }
const right = q => q.pick === q.o[0], shown = q => quiz.exam ? quiz.over : q.pick !== null;
const why = q => { const r = index.get(q.ref); return `<div class="why${right(q) ? ' yes' : ''}"><p><b>${q.pick === null ? 'No answer.' : right(q) ? 'Right.' : 'Not quite.'}</b> ${right(q) ? '' : `The answer is: ${line(q.o[0])}. `}${line(q.why)}</p>${right(q) || !r ? '' : `<p><a href="#/${r.item.id}">Read it again: ${esc(r.item.title)}</a></p>`}</div>`; };
function quizHtml() {
  const it = open.item, n = quiz.list.length, pass = it.pass ?? 80, got = quiz.list.filter(right).length, answered = quiz.list.filter(q => q.pick !== null).length, all = quiz.exam ? quiz.over : answered === n, pct = Math.round(100 * got / n), best = store.best(it.id);
  return `${all ? `<div class="result ${pct >= pass ? 'pass' : ''}" role="status"><p class="score">${pct}%</p><p>${got} of ${n} right. ${pct >= pass ? quiz.exam ? 'You have passed.' : 'That is solid.' : `You need ${pass} percent. The explanations below show where to look again.`}</p></div>` : best ? `<p class="best">Your best result so far: ${best} percent.</p>` : ''}
  ${all && it.draw?.parts ? areas(it) : ''}<form id="quiz">${quiz.list.map((q, i) => `<fieldset class="mcq"><legend><span class="qn">${i + 1}</span> ${line(q.s)}</legend>${q.opts.map((o, j) => `<label class="${shown(q) ? o === q.o[0] ? 'right' : o === q.pick ? 'wrong' : '' : ''}"><input type="radio" name="q${i}" value="${j}"${q.pick === o ? ' checked' : ''}${shown(q) ? ' disabled' : ''}> <span>${line(o)}</span></label>`).join('')}${shown(q) ? why(q) : ''}</fieldset>`).join('')}</form>
  <div class="qbar">${all ? '<button type="button" id="again" class="btn">Try again with a new order</button>' : quiz.exam ? `<button type="button" id="hand" class="btn primary">Hand in</button><span id="qleft">${answered} of ${n} answered</span>${it.minutes ? '<span id="clock" role="timer"></span>' : ''}` : `<span id="qleft">${answered} of ${n} answered</span>`}</div>`;
}
// The result of the practice exam: each area, and the objectives in which something was wrong
function areas(it) {
  const weak = new Map(); for (const q of quiz.list) if (!right(q)) { const o = index.get(q.ref)?.item.obj; if (o) weak.set(o, (weak.get(o) ?? 0) + 1); } const t = quiz.used ? `${Math.max(1, Math.round(quiz.used / 6e4))} of ${it.minutes} minutes used. ` : '', say = new Map(PREP[open.course.id].objectives.map(o => [o[0], o[1]]));
  return `<section class="areas"><h2>Your result by area</h2><p>${t}The real exam counts on a scale from 100 to 900, and nobody outside of CompTIA knows the formula. So take the percentages as a compass.</p><ul>${it.draw.parts.map(([a]) => { const l = quiz.list.filter(q => q.area === a), g = l.filter(right).length; return `<li><b>${esc(a)}</b><span class="bar" aria-hidden="true"><i style="width:${100 * g / l.length}%"></i></span><span>${g} of ${l.length}</span></li>`; }).join('')}</ul>${weak.size ? `<h2>Read these again first</h2><ul class="weak">${[...weak].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([o, n]) => `<li><a href="#/${flat[open.course.id].find(x => x.item.obj === o).item.id}">${o} ${esc(say.get(o) ?? '')}</a> <span>${n} wrong</span></li>`).join('')}</ul>` : ''}</section>`;
}
function clock() {
  clearInterval(ticking); const it = open?.item; if (!quiz?.exam || !it?.minutes || quiz.over) return; quiz.t0 ||= Date.now();
  const show = () => { const e = $('clock'); if (!e || quiz?.over) return; const left = it.minutes * 6e4 - (Date.now() - quiz.t0), s = Math.floor(Math.abs(left) / 1000), t = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; e.textContent = left >= 0 ? `${t} left` : `${t} over the time`; e.classList.toggle('late', left < 3e5); }; show(); ticking = setInterval(show, 1000);
}
function finishQuiz() { const it = open.item, pct = Math.round(100 * quiz.list.filter(right).length / quiz.list.length); store.score(it.id, pct); if (pct >= (it.pass ?? 80)) complete(it.id); live(`${pct} percent.`); }
function tieQuiz() {
  $('quiz').addEventListener('change', e => { const [i, j] = [+e.target.name.slice(1), +e.target.value], q = quiz.list[i]; if (shown(q)) return; q.pick = q.opts[j]; if (quiz.exam) { $('qleft').textContent = `${quiz.list.filter(x => x.pick !== null).length} of ${quiz.list.length} answered`; return; } const done = quiz.list.every(x => x.pick !== null); if (done) finishQuiz(); const y = scrollY; paint(); scrollTo({ top: y }); if (done) document.querySelector('.result')?.scrollIntoView({ block: 'center' }); });
  $('hand')?.addEventListener('click', () => { const left = quiz.list.filter(q => q.pick === null).length; if (left && $('hand').dataset.sure !== '1') { $('hand').dataset.sure = '1'; $('hand').textContent = 'Hand in anyway'; $('qleft').textContent = `${left} ${left === 1 ? 'question has' : 'questions have'} no answer yet.`; return; } quiz.over = true; quiz.used = quiz.t0 ? Date.now() - quiz.t0 : 0; clearInterval(ticking); finishQuiz(); paint(); scrollTo({ top: 0 }); });
  $('again')?.addEventListener('click', () => { quiz = draw(open.item); paint(); clock(); scrollTo({ top: 0 }); });
}

// ---------------------------------------------------------------- matching tasks: give each line its answer, or its number
const newMatch = it => ({ order: mix(it.rows.map((_, i) => i)), opts: it.order ? it.rows.map((_, i) => String(i + 1)) : [...new Set(it.rows.map(r => r[1]))].sort((a, b) => a.localeCompare(b)), got: it.rows.map(() => ''), shown: null, tries: 0 });
function matchHtml(it) {
  const S = match.shown, bad = S ? S.filter(x => !x).length : 0;
  return `<div class="match" role="group" aria-label="${esc(it.title)}">${match.order.map(i => { const k = S ? S[i] ? 'ok' : 'no' : ''; return `<div class="mrow ${k}"><label for="m${i}">${line(own(it.rows[i][0]))}</label><select id="m${i}" data-i="${i}"${S?.[i] && solved ? ' disabled' : ''}><option value="">${esc(it.ask)}...</option>${match.opts.map(o => `<option${match.got[i] === o ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>${S ? `<span class="sr">${S[i] ? 'right' : 'not right'}</span>` : ''}</div>`; }).join('')}</div>
  <p id="mmsg" role="status">${S ? solved ? '' : `${bad} of ${S.length} ${bad === 1 ? 'is' : 'are'} not right yet. The others stay as they are.` : ''}</p>
  ${solved ? `<div class="solved" id="solved"><h2>All of them are right</h2><p>${line(own(it.key))}</p></div>${it.after ? html(own(it.after)) : ''}` : `<p class="handrow"><button type="button" class="btn primary" id="mcheck">Check my answers</button>${match.tries > 1 ? '<button type="button" class="btn" id="mshow">Show me the right ones</button>' : ''}</p>`}${match.shown || solved ? '<p class="again"><button type="button" id="mnew">Begin again</button></p>' : ''}`;
}
function tieMatch(it) {
  const again = () => { const y = scrollY; paint(); scrollTo({ top: y }); };
  for (const s of document.querySelectorAll('.match select')) s.onchange = () => { match.got[+s.dataset.i] = s.value; if (match.shown) { match.shown = null; s.closest('.match').querySelectorAll('.mrow').forEach(r => r.classList.remove('ok', 'no')); $('mmsg').textContent = ''; } };
  $('mcheck')?.addEventListener('click', () => { if (match.got.some(g => !g)) { const n = match.got.filter(g => !g).length; $('mmsg').textContent = `${n} ${n === 1 ? 'line has' : 'lines have'} no answer yet.`; document.querySelector('.match select:has(option[value=""]:checked)')?.focus(); return; } match.tries++; match.shown = it.rows.map((r, i) => r[1] === match.got[i]); if (match.shown.every(Boolean)) { solved = true; complete(it.id); live(`${it.title}: done.`); } again(); });
  $('mshow')?.addEventListener('click', () => { match.got = it.rows.map(r => r[1]); match.shown = null; again(); $('mmsg').textContent = 'These are the right ones. Look at them for a moment, and then begin again without them.'; $('mcheck')?.remove(); $('mshow')?.remove(); });
  $('mnew')?.addEventListener('click', () => { solved = false; match = newMatch(it); again(); });
}

// ---------------------------------------------------------------- field guide
const TABS = [['network', 'Network'], ['commands', 'Commands'], ['numbers', 'Events and ports'], ['people', 'People'], ['words', 'Words'], ['acronyms', 'Acronyms'], ['ideas', 'Key ideas']];
function guide(tab) {
  if (!TABS.some(t => t[0] === tab)) tab = 'network'; show('guide'); scenery.guide(); document.title = 'Field Guide · Windows Lab'; if (!open) $('progwrap').hidden = true;
  const g = $('guide'), find = ph => `<label class="find"><span class="sr">Search</span><input type="search" id="find" placeholder="${ph}" autocomplete="off" spellcheck="false"></label>`;
  const ideas = courses.map(c => { const k = c.chapters.map(ch => [ch, ch.items.filter(i => i.key && store.done(i.id))]).filter(x => x[1].length), left = flat[c.id].filter(x => x.item.key && !store.done(x.item.id)).length; return `<h2>${esc(c.title)}</h2>${k.map(([ch, l]) => `<h3>${esc(ch.title)}</h3><ul class="ideas">${l.map(i => `<li>${line(own(i.key))} <a href="#/${i.id}">${esc(i.title)}</a></li>`).join('')}</ul>`).join('')}<p class="muted">${left ? `${left} more ${left === 1 ? 'idea is' : 'ideas are'} waiting in this part. Each lesson that you finish adds one.` : 'All ideas of this part are here.'}</p>`; }).join('');
  const body = {
    network: `<p>These machines exist in every lesson. The names always work, on the command line and in the scripts.</p><div class="mapwrap" tabindex="0" role="region" aria-label="Plan of the network">${netmap()}</div><p>In the Network+ course, headquarters has two more devices: the router <b>RTR-HQ</b> (10.20.0.253) and the switch <b>SW-CORE</b> (10.20.0.3). You reach both of them from ADM01 with <code>ssh netadmin@RTR-HQ</code> and <code>ssh netadmin@SW-CORE</code>.</p>`,
    commands: `<p>The same job in three languages. Not every one of these commands runs in the lab, but all of them exist in the wild.</p>${find('Search, for example dns or copy')}${COMMANDS.map(([t, r]) => `<section class="cgroup"><h2>${t}</h2><div class="tw" tabindex="0" role="region" aria-label="${t}"><table><thead><tr><th scope="col">Job</th><th scope="col">Command Prompt</th><th scope="col">PowerShell</th><th scope="col">Linux</th></tr></thead><tbody>${r.map(x => `<tr>${x.map((c, i) => i ? `<td data-l="${['', 'Command Prompt', 'PowerShell', 'Linux'][i]}">${c ? `<code>${esc(c)}</code>` : ''}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div></section>`).join('')}<p id="nohit" hidden>Nothing found. Try a shorter word.</p>`,
    numbers: `<h2>Event numbers worth knowing</h2><table class="plain"><tbody>${EVENTS.map(([n, l, t]) => `<tr><th scope="row">${n}</th><td class="log">${l}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table><h2>Ports worth knowing</h2><table class="plain"><tbody>${PORTS.map(([n, t]) => `<tr><th scope="row">${n}</th><td>${esc(t)}</td></tr>`).join('')}</tbody></table>`,
    people: `<p>Sentences for difficult moments on the phone. Do not read them out. Say them in your own words, and mean them.</p>${find('Search, for example angry or password')}${PEOPLE.map(([t, r]) => `<section class="cgroup"><h2>${t}</h2><div class="tw" tabindex="0" role="region" aria-label="${t}"><table class="say3"><thead><tr><th scope="col">When</th><th scope="col">Say</th><th scope="col">Better not</th></tr></thead><tbody>${r.map(([w, y, n]) => `<tr><th scope="row">${esc(w)}</th><td data-l="Say">${esc(y)}</td><td data-l="Better not" class="notso">${esc(n)}</td></tr>`).join('')}</tbody></table></div></section>`).join('')}<p>Practice them: <a href="#/tp-angry">the conversations in Part 1</a> and <a href="#/p-sound">the tickets with difficult customers</a>.</p><p id="nohit" hidden>Nothing found. Try a shorter word.</p>`,
    words: `${find('Search a word')}<dl class="words">${WORDS.map(([w, t]) => `<div><dt>${esc(w)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl><p id="nohit" hidden>Nothing found. Try a shorter word.</p>`, ideas,
    acronyms: `<p>${ACRONYMS.length} short names, from the lists of CompTIA A+ Core 2 (220-1202) and Network+ (N10-009). The explanations are ours. Cover the right side with your hand, and see how far you get.</p>${find('Search, for example TPM, backup or Network+')}<dl class="words">${ACRONYMS.map(([a, m, t, l]) => `<div><dt>${esc(a)}</dt><dd><b>${esc(m)}.</b> ${esc(t)} <span class="lst">${l}</span></dd></div>`).join('')}</dl><p id="nohit" hidden>Nothing found. Try a shorter word.</p>`,
  }[tab];
  g.innerHTML = `${open && !rev ? `<p class="backto"><a href="#/${open.item.id}">Back to: ${esc(open.item.title)}</a></p>` : ''}<h1>Field Guide</h1><nav class="tabs" aria-label="Field Guide">${TABS.map(([k, t]) => `<a href="#/guide/${k}"${k === tab ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav><div class="gbody">${body}</div>${wrong()}`; tieWrong();
  $('find')?.addEventListener('input', e => { const w = e.target.value.toLowerCase().trim().split(/\s+/), hit = el => w.every(q => el.textContent.toLowerCase().includes(q)); let n = 0; g.querySelectorAll('tbody tr,.words>div').forEach(r => { r.hidden = !hit(r); n += !r.hidden; }); g.querySelectorAll('.cgroup').forEach(s => { s.hidden = !s.querySelector('tbody tr:not([hidden])'); }); $('nohit').hidden = n > 0; });
}

// ---------------------------------------------------------------- the record of a finished part
function record(id) {
  if (id === 'work') return workRecord(); if (id === 'sample') return sampleRecord();
  const c = courses.find(x => x.id === id); if (!c || id === 'practice' || !full(id)) return go(''); show('record'); scenery.home(); document.title = 'Completion record · Windows Lab'; const L = flat[id], when = Math.max(...L.map(x => store.when(x.item.id) ?? 0)), ex = L.filter(x => x.item.kind === 'quiz').map(x => store.best(x.item.id)), n = k => L.filter(x => x.item.kind === k).length;
  $('record').innerHTML = `<div class="paper"><div class="rart" aria-hidden="true"></div><p class="rlab">Windows Lab</p><h1>${esc(store.name || 'Alex')}</h1><p class="rwhat">has completed <strong>${esc(c.title)}</strong></p><p class="rlist">${c.chapters.map(k => esc(k.title)).join(', ')}</p><p class="rnum">${n('lesson')} lessons and ${n('scenario')} scenarios solved, ${Math.round(ex.reduce((a, b) => a + b, 0) / ex.length)} percent on average in ${ex.length} checks and exams</p><p class="rdate">${new Date(when).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' })}</p><p class="rnote">A personal record of a self-paced course. It is not an accredited certificate.</p></div><p class="backto"><a class="btn" href="#/">To the start page</a></p>`;
  $('record').querySelector('.rart').append(scenery.record(id, 1300, 860));
}

// The work record: what was resolved, in which field, and with which commands. It is written for somebody who hires.
const practiceCourse = courses.find(c => c.id === 'practice'), page = t => { show('record'); scenery.home(); document.title = `${t} · Windows Lab`; if (!open) $('progwrap').hidden = true; };
function workRecord() {
  const L = flat.practice.filter(x => store.done(x.item.id)); if (!L.length) return go(''); page('Work record');
  const parts = courses.filter(c => c.id !== 'practice').map(c => { const d = flat[c.id].filter(x => store.done(x.item.id) && lab(x.item)).length, all = flat[c.id].filter(x => lab(x.item)).length, ex = flat[c.id].filter(x => kindOf(x.item) === 'Exam' && store.best(x.item.id)).map(x => `${x.item.title}: ${store.best(x.item.id)} percent`); return d ? `<li><b>${esc(c.title)}</b>: ${d} of ${all} hands-on exercises solved${ex.length ? `. ${esc(ex.join(', '))}` : ''}</li>` : ''; }).join(''), done = new Map(L.map(x => [x.item.id, store.when(x.item.id)]));
  $('record').innerHTML = `${recordHtml(practiceCourse, { kind: 'own', name: store.name || 'Alex', done, log: store.work, note: store.note, parts })}
  <p class="wbtn"><button type="button" class="btn primary" id="wprint">Print or save as PDF</button> <button type="button" class="btn" id="wcopy">Copy as text for a résumé</button> <button type="button" class="btn" id="wlink">Copy a link to this record</button> <a class="btn" href="#/employers">The page for employers</a></p><p id="wmsg" role="status"></p>`;
  const say = t => { $('wmsg').textContent = t; }, copy = async (t, ok) => { try { await navigator.clipboard.writeText(t); say(ok); } catch { say('The browser does not allow copying here. Mark the text and copy it with Ctrl+C.'); } };
  $('wprint').onclick = () => print(); $('wcopy').onclick = () => copy(`Windows Lab: ${L.length} support tickets and incidents resolved in a simulated Windows Server network (${SITE}/#/employers)\n` + L.map(x => `- ${x.item.resume}`).join('\n'), `Copied: ${L.length} lines. Choose the ones that you can talk about.`);
  $('wlink').onclick = () => copy(`${location.origin}${location.pathname}#/shared/${pack(store.name || 'Alex', done)}`, 'Copied. Whoever has the link sees your name, the tickets and the dates, but not your commands.');
}
function sampleRecord() { page('Sample record'); $('record').innerHTML = recordHtml(practiceCourse, sample(index)) + '<p class="wbtn"><a class="btn primary" href="#/employers">The page for employers</a> <a class="btn" href="#/">To the start page</a></p>'; }
function sharedRecord(code) { const d = unpack(code, index); if (!d) { page('Shared record'); $('record').innerHTML = '<article class="work"><h1>This link is not complete</h1><p>A piece of it was probably lost when it was copied. Ask for the link again, and copy all of it.</p></article><p class="wbtn"><a class="btn" href="#/employers">The page for employers</a></p>'; return; } page('Shared record'); $('record').innerHTML = recordHtml(practiceCourse, { kind: 'shared', ...d, log: () => null }) + '<p class="wbtn"><a class="btn primary" href="#/employers">The page for employers</a></p>'; }
function employers() { page('For employers'); $('record').innerHTML = employersHtml(practiceCourse) + '<p class="wbtn"><a class="btn" href="#/">To the start page</a></p>'; }

function interview() {
  page('Interview practice'); const mine = flat.practice.filter(x => store.done(x.item.id));
  $('record').innerHTML = `<article class="work emp"><p class="rlab">Interview practice</p><h1>Twelve questions that you will be asked</h1><p class="wsum">An interview for the help desk is rarely about commands. They want to know how you think, and how you treat people.</p>
  <p>Read a question, close your eyes, and answer it aloud in less than two minutes. Then open our answer and compare. Do not learn it by heart: they can hear that. Every answer has a ticket in which you can do the thing yourself, and then the story belongs to you.</p>
  <div class="qs">${QUESTIONS.map(([q, w, a, id], i) => `<section><h2><span class="qn">${i + 1}</span> ${esc(q)}</h2><details class="iq"><summary>What they want to find out</summary><p>${esc(w)}</p></details><details class="iq"><summary>A strong answer</summary><p>${esc(a)}</p><p class="muted">Say it like this only if you have done it. <a href="#/${id}">${store.done(id) ? 'You have: ' : 'Do it: '}${esc(index.get(id).item.title)}</a></p></details></section>`).join('')}</div>
  <section><h2>Your own stories</h2><p>${mine.length ? 'You have passed these tickets. Under each of them there are five questions that turn it into a story.' : 'After every practice ticket that you pass, five questions help you to turn it into a story for an interview.'}</p>${mine.length ? `<ul>${mine.slice(-12).map(x => `<li><a href="#/${x.item.id}">${esc(x.item.title)}</a>: ${esc(x.item.resume)}</li>`).join('')}</ul>` : ''}</section>
  <section><h2>One honest sentence</h2><p>This is a simulated network. Say so before they ask: “I did this in a training lab.” It costs you nothing, and an exaggeration that is found out costs you the job.</p></section></article><p class="wbtn">${mine.length ? '<a class="btn primary" href="#/record/work">Your work record</a>' : '<a class="btn primary" href="#/p-holiday">To the first ticket</a>'} <a class="btn" href="#/">To the start page</a></p>`;
}
function exams() {
  page('Exams'); const chap = new Map(courses.flatMap(c => c.chapters.map(k => [k.id, k]))), share = l => { const it = l.flatMap(id => chap.get(id).items); return [it.filter(i => store.done(i.id)).length, it.length]; }, FIT = ['Not in this lab', 'A little', 'A part of it', 'A lot of it'];
  $('record').innerHTML = `<article class="work emp"><p class="rlab">Exams</p><h1>Which exams this fits</h1><p class="wsum">Two courses of Windows Lab were written for an exam, CompTIA A+ Core 2 and Network+, and cover all of their objectives. The rest was made for the job. This page shows what helps with which exam, and where it is not enough.</p>
  <p>The lab is independent: neither CompTIA nor Microsoft has checked or endorsed it. The areas and percentages are theirs, as of ${CHECKED}. Look at the official page before you pay for an exam, because they change.</p>
  ${EXAMS.map(x => `<section><h2>${esc(x.name)}</h2><p>${esc(x.who)} <a href="${x.url}" target="_blank" rel="noopener noreferrer">The official page</a></p><div class="tw" tabindex="0" role="region" aria-label="${esc(x.name)}"><table class="exams"><thead><tr><th scope="col">Area</th><th scope="col">In this lab</th><th scope="col">Chapters</th></tr></thead><tbody>${x.areas.map(([a, pc, l, f, t]) => { const [d, n] = share(l); return `<tr><th scope="row">${esc(a)}${pc ? `<span class="pc">${pc} of the exam</span>` : ''}</th><td><span class="fit f${f}" aria-hidden="true"><i></i><i></i><i></i></span><b>${FIT[f]}.</b> ${esc(t)}</td><td>${l.map(id => `<a href="#/${chap.get(id).items[0].id}">${esc(chap.get(id).title)}</a>`).join('<br>')}<span class="pc">${d} of ${n} done</span></td></tr>`; }).join('')}</tbody></table></div></section>`).join('')}
  ${Object.entries(PREP).map(([id, p]) => `<section id="objectives-${id}"><h2>${p.name}, objective by objective</h2><p>${p.text}</p>
  <div class="tw" tabindex="0" role="region" aria-label="The ${p.objectives.length} objectives of ${p.name}"><table class="exams objs"><thead><tr><th scope="col">Objective</th><th scope="col">In ${p.course}</th><th scope="col">Also practiced in</th></tr></thead><tbody>${p.objectives.map(([o, t, more]) => { const mine = flat[id].filter(x => x.item.obj === o), a = x => `<a href="#/${x.item.id}"${store.done(x.item.id) ? ' class="seen"' : ''}>${esc(x.item.title)}</a>`; return `<tr><th scope="row">${o} ${esc(t)}</th><td>${mine.map(a).join('<br>')}</td><td>${more.filter(i => index.has(i)).map(i => a(index.get(i))).join('<br>')}</td></tr>`; }).join('')}</tbody></table></div>
  <p><a class="btn primary" href="#/${p.exam}">The practice exam</a> <a class="btn" href="#/guide/acronyms">The ${ACRONYMS.filter(a => a[3].includes(p.list)).length} acronyms</a></p></section>`).join('')}
  <section><h2>What this lab cannot give you</h2><p>Three things. <b>Core 1</b>, the second exam of A+, about hardware and mobile devices: you need it for that certificate, and it is not in this lab. Devices in your hand: screws, a phone, a cable that you have made yourself, a real switch. And the style of the real questions: ours are our own. For the last one, do several practice exams from different authors, with a clock.</p></section></article><p class="wbtn"><a class="btn primary" href="#/interview">Interview practice</a> <a class="btn" href="#/">To the start page</a></p>`;
}

// ---------------------------------------------------------------- pages
function show(id) { for (const k of ['home', 'app', 'guide', 'record']) $(k).hidden = k !== id; if (id !== 'app') { mobile.leave(); $('scene').classList.toggle('home', id === 'home'); } $('guidelink').toggleAttribute('aria-current', id === 'guide'); }
$('handbar').querySelector('button').onclick = () => handIn();
const go = h => { location.hash = '#/' + h; };
function route() { let h = location.hash.replace(/^#\/?/, ''); try { h = decodeURIComponent(h); } catch { h = ''; } const [a, b] = h.split('/'); if (a === 'guide') { guide(b ?? 'network'); scrollTo({ top: 0 }); } else if (a === 'record') { record(b); scrollTo({ top: 0 }); } else if (a === 'review') { review(); } else if (a === 'interview') { interview(); scrollTo({ top: 0 }); } else if (a === 'exams') { exams(); scrollTo({ top: 0 }); } else if (a === 'employers') { employers(); scrollTo({ top: 0 }); } else if (a === 'shared') { sharedRecord(b); scrollTo({ top: 0 }); } else if (index.has(a)) lesson(index.get(a)); else { home(); scrollTo({ top: 0 }); } }
// The pages whose long texts exist only in English so far say so
const englishPage = () => { const [a, b] = location.hash.replace(/^#\/?/, '').split('/'), box = a === 'guide' ? $('guide').querySelector('.gbody') : ['interview', 'exams', 'employers', 'record', 'shared'].includes(a) ? $('record').firstElementChild : null; if (language() !== 'en' && box && !['network', 'ideas', undefined].includes(a === 'guide' ? b : 'x')) box.insertAdjacentHTML('afterbegin', '<p class="still">This page is still in English. The translation is in progress.</p>'); };
addEventListener('hashchange', () => { route(); englishPage(); });

// ---------------------------------------------------------------- reports and the account
const VERSION = new URL(import.meta.url).searchParams.get('v') ?? 'local', report = createReport({ dialog: $('repdlg'), version: VERSION, where: () => $('app').hidden || !open ? { id: location.hash.slice(2, 60) || 'start', title: document.querySelector('main:not([hidden]) h1')?.textContent ?? '' } : { id: open.item.id, title: open.item.title } });
const tieWrong = () => { for (const b of document.querySelectorAll('.wrongbtn')) b.onclick = report; };
const arrived = () => { if (!$('home').hidden) { if (document.activeElement !== $('name')) home(); } else if (open) { bar(open.course.id); outline(); } }, account = createAccount({ store, onChange: arrived, onState: s => { acbox?.draw(); $('openprogress').classList.toggle('synced', s === 'on'); } });
let acbox = null; acbox = accountBox($('acct'), account); store.onSave(() => account.later());

const dlg = $('progdlg'), msg = t => { $('codemsg').textContent = t; };
$('openprogress').onclick = () => { $('code').value = store.export(); msg(''); acbox.reset(); dlg.showModal(); }; $('progclose').onclick = () => dlg.close();
$('codecopy').onclick = async () => { $('code').value = store.export(); $('code').select(); try { await navigator.clipboard.writeText($('code').value); msg('Copied.'); } catch { msg('The code is selected. Copy it with Ctrl+C.'); } };
$('codeload').onclick = () => { if (store.import($('code').value)) { msg('Loaded. Your progress is here now.'); open = null; route(); } else msg('This is not a progress code. Paste the whole text.'); };
$('wipe').onclick = () => { if ($('wipe').dataset.sure !== '1') { $('wipe').dataset.sure = '1'; $('wipe').textContent = 'Yes, delete everything'; return; } store.reset(); delete $('wipe').dataset.sure; $('wipe').textContent = 'Delete my progress'; msg('Your progress was deleted.'); $('code').value = store.export(); open = null; if (location.hash.length > 2) go(''); else route(); };

// ---------------------------------------------------------------- languages
// The simulated machines stay as they are. Questions and matching tasks begin again, because their answers are words.
function inLanguage() {
  const it = open?.item, name = LANGS.find(l => l[0] === language())[1]; $('lang').value = language(); $('langname').textContent = name; $('langcode').textContent = language().toUpperCase(); for (const b of $('langchips').children) b.setAttribute('aria-pressed', String(b.dataset.l === language())); acbox.draw();
  if (!it || $('app').hidden) { route(); return englishPage(); } if (it.kind === 'quiz' && !quiz?.over) quiz = draw(it); if (it.kind === 'match') match = newMatch(it); if (chat) { chat = { ...it.talk, picks: chat.picks, order: chat.order }; if (shell) shell.view.talk = chat; } const y = scrollY; outline(); document.title = `${it.title} · Windows Lab`; paint(); clock(); scrollTo({ top: y });
}
// The course of the open lesson comes first. When the others arrive, a page that shows their lessons is drawn again; a translated lesson is left in peace.
const hereNow = () => index.get(location.hash.replace(/^#\/?/, ''))?.course.id ?? courses[0].id, more = () => { if ($('app').hidden) { if (document.activeElement !== $('name')) inLanguage(); } else if (open && document.querySelector('#lesson .still') && translated(open.item.id)) inLanguage(); else outline(); };
const speak = async (c, keep = true) => { $('lang').disabled = true; const ok = await setLanguage(c, courses, { keep, first: hereNow(), onMore: more }); $('lang').disabled = false; if (ok) inLanguage(); else { $('lang').value = language(); live('The language could not be loaded. Please try again.'); } };
$('lang').replaceChildren(...LANGS.map(([c, n]) => Object.assign(document.createElement('option'), { value: c, textContent: n }))); $('lang').onchange = () => speak($('lang').value);
$('langchips').replaceChildren(...LANGS.map(([c, n]) => { const b = Object.assign(document.createElement('button'), { type: 'button', textContent: n, lang: c }); b.dataset.l = c; b.onclick = () => speak(c); return b; }));

await speak(firstLanguage(), false); if (!$('langcode').textContent) inLanguage(); account.sync(); startDemo(document.querySelector('.demo'), () => !$('home').hidden && !document.hidden);
