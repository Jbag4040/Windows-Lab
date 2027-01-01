/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Puts the plates of art.js on the page: large and quiet behind everything, sharp at the head of a lesson, and small in
// the course outline. They are decoration, so screen readers skip them.
import { paint } from './art.js?v=20270101202646';
import { plateOf } from './art-map.js?v=20270101202646';

const media = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme:dark)') : { matches: false, addEventListener() {} };
// A page that shows this one may choose the theme with data-theme on the root element; otherwise the system decides.
export const isDark = () => { const t = document.documentElement.dataset.theme; return t === 'dark' || (t !== 'light' && media.matches); };
const COURSES = { basics: { id: 'course-basics', plate: 'consoles', ink: 'navy' }, remote: { id: 'course-remote', plate: 'sessions', ink: 'indigo', opt: { n: 9, x: .1 } }, aplus: { id: 'course-aplus', plate: 'decide', ink: 'pine' }, netplus: { id: 'course-netplus', plate: 'spine', ink: 'sea' }, practice: { id: 'course-practice', plate: 'fault', ink: 'wine' } };
const HOME = { id: 'harborpine-6', plate: 'chart', ink: 'navy', opt: { x: .86, y: .64 } }, GUIDE = { id: 'guide', plate: 'chart', ink: 'navy', opt: { x: .5, y: .5 } };

export function createScenery({ backdrop, plate }) {
  const all = new Set(), thumbs = new Map();
  // A canvas that remembers what it shows, so it is painted again only when the lesson or the theme changes.
  const sheet = (w, h, cls, weight = 1) => { const c = Object.assign(document.createElement('canvas'), { width: w, height: h, className: cls }), s = { c, weight, what: null, shown: '' }; all.add(s); return s; };
  const show = (s, what) => { s.what = what; const night = isDark(), key = what.id + what.plate + night; if (s.shown === key) return; s.shown = key; const g = s.c.getContext?.('2d'); if (g) paint(g, s.c.width, s.c.height, { ...what, weight: s.weight, night }); };
  const wide = sheet(1600, 1000, 'wide', .55), close = sheet(1240, 500, 'close');
  backdrop.append(wide.c); plate.append(close.c);
  const again = () => { for (const s of all) if (s.what) { s.shown = ''; show(s, s.what); } };
  media.addEventListener('change', again); new MutationObserver(again).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  // The plates made of text need the typeface of the site; it may arrive after the first picture.
  document.fonts?.load?.('12px "Atkinson Mono"').then(again, () => { });
  const thumb = (key, what, w, h, weight) => { if (!thumbs.has(key)) { const s = sheet(w, h, 'thumb', weight); thumbs.set(key, s); show(s, what); } return thumbs.get(key).c; };
  return {
    home() { backdrop.className = 'home'; show(wide, HOME); }, guide() { backdrop.className = ''; show(wide, GUIDE); },
    lesson(chapter, item) { backdrop.className = ''; const p = plateOf(chapter.id, item.id); show(close, p); show(wide, p); },
    // The same element is handed out every time, so redrawing the outline after a command does not make it blink.
    chapterThumb: c => thumb('ch-' + c.id, plateOf(c.id, (c.items.find(x => x.kind !== 'reading') ?? c.items[0]).id), 220, 220, 2.4),
    courseThumb: id => thumb('co-' + id, COURSES[id], 1100, 420, 1.1),
    record: (id, w, h) => thumb('rec-' + id, { id: 'record-' + id, plate: 'guilloche', ink: COURSES[id].ink, opt: {} }, w, h, .9),
  };
}
