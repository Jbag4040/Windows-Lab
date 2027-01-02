/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Closing a ticket: the priority, the note for the colleagues and the answer to the customer. Nothing here is a pass or a
// fail. The lab looks at what can be looked at, and says what a colleague would miss.
export const PRIORITIES = ['1, everything stops for it', '2, today, and soon', '3, today', '4, this week'];
const WHY = {
  A: 'Many people cannot work right now. Everything else waits.', S: 'Security comes first, even if nobody is stopped yet.', T: 'A whole team, or an important service, is standing still.', F: 'Hardly anybody is stopped yet, but soon it will be everybody.',
  D: 'It is one person, but the clock is running.', O: 'One person cannot work properly.', W: 'Nobody is stopped today, but it must not lie around for weeks.', R: 'A request: nothing is broken, and somebody has approved it.',
};
// The priority that we would have given, and the reason
const P = `p-holiday 3O p-forgot 2D p-printall 2T p-locked 3O p-dns 3O p-full 3O p-uptime 4W p-rdp 3R p-drive 3O p-excel 3O p-vpn 2D p-clock 3O p-readonly 3O p-updates 3W p-install 4R p-newhire 3R p-namechange 4R p-guest 4R p-reminder 4W p-warranty 4R
p-oldsecret 3O p-trust 3O p-ou 3W p-newprinter 3O p-contractor 2S p-temporary 2S p-suspended 2S p-exclusion 2S p-phish 1S p-startup 3O p-moved 3O p-twochairs 3O p-stolen 1S p-undelete 2D p-transfer 3R p-agent 3W p-appport 3O p-stalepcs 4W p-spacehog 2F p-strayright 2S
p-sound 2D p-countdown 2D p-talker 3O p-onlytidied 3O p-knowitall 3O p-private 3O p-ninedays 3O p-queuejump 1A p-tenoclock 2T p-boss 3R p-supplier 2T p-impostor 1S p-insult 3O p-ourfault 2T p-conference 1A
p-expired 1A p-twoaddresses 2T p-forwarder 1A p-rogue 1A p-iislogs 1A p-svcpass 1A p-backup 2F p-public 1S p-diskoffline 1A p-checkpoints 1F p-gpo 1A p-taskpath 3O p-doublelock 4R p-scopefull 2F p-twosites 1A p-biggerdisk 2F p-nightfall 2T p-sameaddress 3O p-rdpworld 2S p-logforgets 3W p-autostart 2T p-certlist 4W p-newname 4R p-patchlist 1S p-ghostjobs 3W
p-ransom 1S p-nonames 1A p-timeroot 1A p-replication 2F p-massdisable 1A p-nightadmin 1S p-shares 1A p-switch 1A p-lockout 1A p-growing 1F p-hostpatch 1A p-friday 1A p-badupdate 1A p-recyclebin 2D p-dnsfake 1S p-defaced 1S p-powerout 1A p-exfil 1S p-spray 1S p-inspection 2F`;
export const PRIO = new Map([...P.matchAll(/(p-[a-z]+) ([1-4])([A-Z])/g)].map(m => [m[1], { n: +m[2], why: WHY[m[3]] }]));
/** What is said about the chosen priority: one step away is a matter of opinion, two steps are not. */
export function judgePriority(id, n) { const p = PRIO.get(id); if (!p) return null; const d = Math.abs(p.n - n); return { ok: !d, near: d === 1, text: `${!d ? 'We would have said the same.' : d === 1 ? `We would have said ${p.n}. One step apart, people may differ.` : `We would have said ${p.n}.`} ${p.why}` }; }

const NAMED = /\b(WS-\d{3}|BR2-\w+|ADM01|DC0[12]|FS01|WEB01|PRN01|HV01|SW\d*|[a-z]\.[a-z]{2,}|GG-[\w-]+|svc-[\w-]+|(HQ|BR2)-[A-Z]\w+|[a-z]+\.harborpine\.example|\d{1,3}(\.\d{1,3}){3})\b/i, LOOSE = /[\u0e00-\u0e7f]+|[\u3040-\u30ff\u3400-\u9fff]+/g;
// Words: counted at the spaces. Chinese, Japanese and Thai write without spaces, so two characters, or four Thai ones, count as a word
const count = s => { const t = String(s ?? ''); let n = 0; for (const [m] of t.matchAll(LOOSE)) n += Math.ceil(m.length / (m < '\u3000' ? 4 : 2)); return n + t.replace(LOOSE, ' ').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length; };
// A command in the answer to a customer. “Excel-Datei” or “Start-Menü” is a word and no command
const COMMAND = /\b(Get|Set|New|Remove|Stop|Restart|Enable|Disable|Add|Invoke|Clear|Unlock|Move|Rename|Copy|Resolve|Repair|Revoke|Restore|Resume|Suspend|Close|Enter|Connect|Install|Uninstall|Register|Unregister|Checkpoint|Resize|Grant|Search|Compare|Receive|Send)-[A-Z][A-Za-z]+\b|\b(Start|Update|Backup|Test|Reset|Format|Export|Import|Show|Wait)-(Service|Computer|Process|AD[A-Z]\w+|Net\w+|VM\b|Mp\w+|Website|ScheduledTask|Job|Table|List|Csv|ComputerSecureChannel)\w*|\bevent\s*(id)?\s*\d{3,}/;
// Passwords that were typed in this ticket: 'text' | ConvertTo-SecureString, net user name password, cmdkey /pass:
export const secrets = log => [...new Set((log ?? []).flatMap(l => [...String(l).matchAll(/ConvertTo-SecureString\s+(?:-String\s+)?(['"])(.+?)\1|(['"])([^'"]+)\3\s*\|\s*ConvertTo-SecureString|\/pass:(\S+)|Password\s*=\s*(['"])(.+?)\6/gi)].map(m => m[2] ?? m[4] ?? m[5] ?? m[7])).filter(x => x && x.length > 5))];
/** note: {s, c, f, p, r}: symptom, cause, fix, proof, reply. Returns [[good, sentence]]. */
export function judgeNote(note, log) {
  const inside = [note.s, note.c, note.f, note.p].join('\n'), out = [], add = (ok, yes, no) => out.push([ok, ok ? yes : no]);
  add(count(note.s) >= 3, 'The symptom is there.', 'What did the person see? Write it so that a stranger would recognize it.');
  add(count(note.c) >= 2 || /not found|unknown/i.test(note.c ?? ''), 'The cause is there.', 'The cause is missing. If you do not know it, write “not found”: that is honest, and it helps.');
  add(count(note.f) >= 2, 'The fix is there.', 'What did you change? With the command, if it was one.');
  add(count(note.p) >= 3, 'The proof is there.', 'How do you know that it works, and who has confirmed it?');
  add(NAMED.test(inside), 'A machine or an account is named.', 'No machine and no account is named. In six months, nobody will know where this was.');
  add(!secrets(log).some(x => [inside, note.r].join('\n').includes(x)), 'There is no password in it.', 'There is a password in the note. Take it out: tickets are read by many people, and kept for years.');
  if (String(note.r ?? '').trim()) add(count(note.r) >= 6 && !COMMAND.test(note.r), 'The customer can understand the answer.', count(note.r) < 6 ? 'The answer to the customer is very short. What was it, is it over, and what now?' : 'There is a command or an event number in the answer to the customer. Say it in words that the person knows.');
  return out;
}
