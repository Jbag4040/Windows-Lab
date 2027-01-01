/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The four courses, the practice scenarios, and their chapters. A chapter is a list of items made with the helpers of lib.js.
import * as t1 from './t1.js?v=20270101172807';
import * as t2 from './t2.js?v=20270101172807';
import * as t3 from './t3.js?v=20270101172807';
import * as t4 from './t4.js?v=20270101172807';
import * as t5 from './t5.js?v=20270101172807';
import * as t6 from './t6.js?v=20270101172807';
import * as t7 from './t7.js?v=20270101172807';
import * as tp from './tp.js?v=20270101172807';
import * as td from './td.js?v=20270101172807';
import * as s1 from './s1.js?v=20270101172807';
import * as s2 from './s2.js?v=20270101172807';
import * as s3 from './s3.js?v=20270101172807';
import * as s4 from './s4.js?v=20270101172807';
import * as s5 from './s5.js?v=20270101172807';
import * as s6 from './s6.js?v=20270101172807';
import * as s7 from './s7.js?v=20270101172807';
import * as s8 from './s8.js?v=20270101172807';
import * as s9 from './s9.js?v=20270101172807';
import * as s10 from './s10.js?v=20270101172807';
import * as s11 from './s11.js?v=20270101172807';
import { systems, byHand, others } from './c1.js?v=20270101172807';
import { locks, attacks, edges } from './c2.js?v=20270101172807';
import { failures } from './c3.js?v=20270101172807';
import { paper, rules, people, mock } from './c4.js?v=20270101172807';
import { shape, addresses } from './n1.js?v=20270101172807';
import { switching, places } from './n2.js?v=20270101172807';
import { keeping, reaching } from './n3.js?v=20270101172807';
import { guarding, finding, mockNet } from './n4.js?v=20270101172807';
import { level1, level2 } from './p1.js?v=20270101172807';
import { level3, level4 } from './p2.js?v=20270101172807';
import { level1b, level2b } from './p3.js?v=20270101172807';
import { levelCare } from './p4.js?v=20270101172807';
import { level3b, level4b } from './p5.js?v=20270101172807';
import { lessons1, scenarios1, questions1 } from './x1.js?v=20270101172807';
import { lessons2, scenarios2, questions2 } from './x2.js?v=20270101172807';
export const courses = [
  { id: 'basics', title: 'Command Line Foundations', chapters: [
    { id: 't1', title: 'First Contact', items: [t1.welcome, t1.company, ...t1.items] },
    { id: 't2', title: 'PowerShell', items: t2.items },
    { id: 't3', title: 'Users and Permissions', items: t3.items },
    { id: 't4', title: 'The Running Machine', items: t4.items },
    { id: 'tm', title: 'Midterm', items: t7.midterm },
    { id: 't5', title: 'Networking', items: t5.items },
    { id: 't6', title: 'Scripting', items: t6.items },
    { id: 't7', title: 'Troubleshooting', items: t7.items },
    { id: 'tp', title: 'Difficult Customers', items: tp.items },
    { id: 'td', title: 'The Ticket Desk', items: td.items },
    { id: 'tf', title: 'Final Exam and Capstone', items: t7.final },
  ] },
  { id: 'remote', title: 'Remote Administration and Support', chapters: [
    { id: 's1', title: 'Remote Foundations', items: s1.items },
    { id: 's2', title: 'The Remote Help Desk', items: s2.items },
    { id: 's3', title: 'Active Directory', items: s3.items },
    { id: 's4', title: 'Network Services', items: s4.items },
    { id: 's5', title: 'Servers and Storage', items: s5.items },
    { id: 's6', title: 'Security', items: s6.items },
    { id: 's11', title: 'Microsoft 365', items: s11.items },
    { id: 's7', title: 'Monitoring and Diagnosis', items: s7.items },
    { id: 's8', title: 'Automation', items: s8.items },
    { id: 's9', title: 'Virtual Machines and Recovery', items: s9.items },
    { id: 's10', title: 'Professional Practice', items: s10.items },
  ] },
  { id: 'aplus', title: 'Exam Preparation: A+ Core 2', chapters: [
    { id: 'a1', title: 'Systems and Installations', items: systems },
    { id: 'a2', title: 'Windows by Hand', items: byHand },
    { id: 'a3', title: 'Mac, Linux, and the Cloud', items: others },
    { id: 'a4', title: 'Locks and Accounts', items: locks },
    { id: 'a5', title: 'Malware and Attacks', items: attacks },
    { id: 'a6', title: 'Phones, Routers, Browsers', items: edges },
    { id: 'a7', title: 'When Software Fails', items: failures },
    { id: 'a8', title: 'Documents, Changes, Backups', items: paper },
    { id: 'a9', title: 'Safety, Environment, Law', items: rules },
    { id: 'a10', title: 'People, Scripts, Remote Tools, AI', items: people },
    { id: 'ax', title: 'The Practice Exam', items: mock },
  ] },
  { id: 'netplus', title: 'Exam Preparation: Network+', chapters: [
    { id: 'n1', title: 'The Shape of a Network', items: shape },
    { id: 'n2', title: 'Doors, Cables, Addresses', items: addresses },
    { id: 'n3', title: 'Routers and Switches', items: switching },
    { id: 'n4', title: 'Wi-Fi and the Server Room', items: places },
    { id: 'n5', title: 'Keeping It Running', items: keeping },
    { id: 'n6', title: 'Services and Ways In', items: reaching },
    { id: 'n7', title: 'Security in the Network', items: guarding },
    { id: 'n8', title: 'Finding the Fault', items: finding },
    { id: 'nx', title: 'The Practice Exam', items: mockNet },
  ] },
  { id: 'practice', title: 'Practice Scenarios', chapters: [
    { id: 'p1', title: 'The Help Desk', items: [...level1, ...level1b] },
    { id: 'p2', title: 'The Remote Desk', items: [...level2, ...level2b] },
    { id: 'pc', title: 'Difficult Customers', items: levelCare },
    { id: 'p3', title: 'Servers and the Network', items: [...level3, ...level3b] },
    { id: 'p4', title: 'Major Incidents', items: [...level4, ...level4b] },
  ] },
];
// The second edition: more lessons before the first scenario of a chapter, more scenarios before its knowledge check
const more = { ...lessons1, ...lessons2 }, cases = { ...scenarios1, ...scenarios2 }, asks = { ...questions1, ...questions2 };
for (const c of courses) for (const k of c.chapters) {
  const l = [...k.items], cut = (i, d) => i < 0 ? d : i, first = cut(l.findIndex(x => x.kind === 'scenario'), cut(l.findIndex(x => x.kind === 'quiz'), l.length)); l.splice(first, 0, ...(more[k.id] ?? []));
  const quiz = cut(l.findIndex(x => x.kind === 'quiz'), l.length); l.splice(quiz, 0, ...(cases[k.id] ?? [])); k.items = l; for (const x of l) if (asks[x.id]) x.questions = [...x.questions, ...asks[x.id]];
}
// The chapters are numbered inside of their course; the midterm and the final part have no number
for (const c of courses) { let n = 0; for (const k of c.chapters) k.n = /^t[mf]$|^[an]x$/.test(k.id) ? '' : ++n; }
