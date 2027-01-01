/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The daily review: finished lessons come back after 1, 3, 7, 16, 35 and 90 days. Only the task is shown, and the work is
// done in the terminal again. Whoever needs the explanation sees the lesson again tomorrow.
export const STEPS = [1, 3, 7, 16, 35, 90], PER_DAY = 5, DAY = 864e5;
export const today = (now = Date.now()) => { const d = new Date(now); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); }; // the calendar day of the learner
/** items: [[id, time of the first solution]], state: {id: [step, due day]}. The longest overdue first. */
export function due(items, state, day) { return items.map(([id, t]) => [id, state[id]?.[1] ?? today(t) + 1]).filter(x => x[1] <= day).sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0])).map(x => x[0]); }
export function next(entry, day, alone) { const s = alone ? Math.min((entry?.[0] ?? 0) + 1, STEPS.length - 1) : 0; return [s, day + STEPS[s]]; }
