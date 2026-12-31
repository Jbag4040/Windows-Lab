/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Phones and small tablets: the lesson and the terminal become two panes, the outline becomes a drawer, and the terminal
// gets a strip of the keys that a phone keyboard hides. It also stays above the on-screen keyboard.
const PHONE = '(max-width:820px),(max-width:1100px) and (max-height:520px)', $ = id => document.getElementById(id);
const KEYS = [{ label: 'Tab', key: 'Tab', wide: true, hint: 'Complete' }, { label: '↑', key: 'ArrowUp', hint: 'Previous command' }, ...['\\', '|', '-', '$', '"', "'", '{', '}', '_', '*', '@', '='].map(c => ({ label: c, ins: c }))];
export function initMobile() {
  const app = $('app'), aside = $('side'), back = $('navback'), input = $('in'), mini = $('minitask'), tabs = { lesson: $('tabLesson'), term: $('tabTerm') }, mq = matchMedia(PHONE), sig = () => $('lesson').querySelector('.task,.goals')?.innerHTML ?? ''; let last = null, later = 0;
  const measure = () => requestAnimationFrame(() => { if (!mini.hidden && mini.clientHeight) mini.classList.toggle('fits', mini.scrollHeight <= mini.clientHeight + 1); });
  const pane = () => app.dataset.pane, setPane = (p, focus) => {
    clearTimeout(later); app.dataset.pane = p; for (const k of ['lesson', 'term']) tabs[k].setAttribute('aria-pressed', String(p === k)); document.body.classList.toggle('termpane', p === 'term' && mq.matches && !app.hidden);
    if (p === 'lesson') { tabs.lesson.classList.remove('nudge'); if (mq.matches) scrollTo({ top: 0 }); } else { last = sig(); measure(); if (focus) input.focus({ preventScroll: true }); $('out').scrollTop = $('out').scrollHeight; }
  };
  tabs.lesson.onclick = () => setPane('lesson'); tabs.term.onclick = () => setPane('term', true);
  const drawer = open => { aside.classList.toggle('open', open); if (open) setTimeout(() => aside.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' }), 0); back.hidden = !open; $('tabChapters').setAttribute('aria-expanded', String(open)); document.body.classList.toggle('noscroll', open); };
  $('tabChapters').onclick = () => drawer(!aside.classList.contains('open')); back.onclick = $('navClose').onclick = () => drawer(false); mini.onclick = () => { if (!mini.classList.contains('fits')) mini.classList.toggle('open'); };
  $('nav').addEventListener('click', e => { if (e.target.closest('a') && mq.matches) { drawer(false); setPane('lesson'); } }); addEventListener('keydown', e => { if (e.key === 'Escape' && aside.classList.contains('open')) drawer(false); });
  $('keys').replaceChildren(...KEYS.map(k => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = k.label; b.tabIndex = -1; if (k.wide) b.className = 'wide'; b.setAttribute('aria-label', k.hint ?? k.label);
    // pointerdown, not click: the input must never lose the focus, or the keyboard closes between two taps
    b.addEventListener('pointerdown', e => { e.preventDefault(); input.focus({ preventScroll: true }); if (k.key) return void input.dispatchEvent(new KeyboardEvent('keydown', { key: k.key, bubbles: true, cancelable: true })); input.setRangeText(k.ins, input.selectionStart, input.selectionEnd, 'end'); }); return b;
  }));
  const vv = window.visualViewport; if (vv) { const f = () => document.documentElement.style.setProperty('--vvh', Math.round(vv.height) + 'px'); vv.addEventListener('resize', f); vv.addEventListener('scroll', f); f(); }
  mq.addEventListener('change', () => { drawer(false); setPane(pane()); });
  return {
    phone: () => mq.matches, lesson: () => setPane('lesson'), leave() { clearTimeout(later); drawer(false); document.body.classList.remove('termpane', 'noscroll'); },
    // Repeats the task above the terminal, so the goal stays in view while you type
    sync(text) { mini.hidden = !text; mini.innerHTML = text ?? ''; mini.classList.remove('open'); measure(); if (pane() === 'term') { if (last !== null && sig() !== last) tabs.lesson.classList.add('nudge'); last = sig(); } },
    // Back to the lesson after a moment, unless somebody has moved on by then (every setPane stops this clock)
    solved() { if (!mq.matches || pane() !== 'term') return; later = setTimeout(() => { setPane('lesson'); document.querySelector('#lesson .solved')?.scrollIntoView({ block: 'center' }); }, 900); },
  };
}
