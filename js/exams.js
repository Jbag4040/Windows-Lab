/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Which chapters help with which exam. The names and the percentages of the areas were checked on 31 December 2026 on the
// pages of CompTIA and Microsoft. Exams change: the official page always wins.
// A+ has its own course (js/course/c1.js to c4.js), written after the objectives, document version 4.0.
//   [area, percentage, chapters, how much of it is in the lab: 3 a lot, 2 a part, 1 a little, 0 nothing]
export const CHECKED = '31 December 2026';
export const EXAMS = [
  { id: 'aplus', name: 'CompTIA A+ Core 2 (220-1202)', who: 'The usual first certificate for a job at a help desk. It needs a second exam, Core 1, about hardware and networks.', url: 'https://www.comptia.org/en/certifications/a/core-2-v15/', areas: [
    ['Operating systems', '28%', ['a1', 'a2', 'a3', 't1', 't2', 't4', 't5'], 3, 'All eleven objectives, from file systems to macOS. The commands are practiced in depth in Part 1.'],
    ['Security', '28%', ['a4', 'a5', 'a6', 't3', 's6'], 3, 'All eleven objectives: accounts, Wi-Fi, malware, attacks, phones, disposal, routers, browsers.'],
    ['Software troubleshooting', '23%', ['a7', 't7', 's2', 'p1', 'p2'], 3, 'All four objectives, and a hundred tickets that are exactly this.'],
    ['Operational procedures', '21%', ['a8', 'a9', 'a10', 'td', 'tp', 't6', 's10'], 3, 'All ten objectives: documents, changes, backups, safety, law, people, scripts, remote access, AI.'] ] },
  { id: 'az802', name: 'Microsoft AZ-802, Windows Server', who: 'For administrators of Windows servers, in the building and in the cloud. Much harder than A+, and it expects experience.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-802', areas: [
    ['Deploy and manage AD DS', '20–25%', ['s3'], 2, 'Accounts, groups, Group Policy, replication, recycle bin. Not here: several forests and sites.'],
    ['Windows Server in a hybrid environment', '10–15%', ['s1', 's8'], 1, 'PowerShell remoting and JEA. Not here: Azure Arc.'],
    ['Virtual machines', '10–15%', ['s9'], 2, 'Hyper-V and checkpoints. Not here: virtual machines in Azure.'],
    ['Networking', '10–15%', ['s4', 't5'], 3, 'DNS and DHCP in depth. Not here: Azure DNS.'],
    ['Storage and file services', '15–20%', ['s5'], 2, 'Shares, permissions, disks. Not here: Azure Files, Storage Spaces Direct.'],
    ['Security', '10–15%', ['s6'], 2, 'Firewall, BitLocker, LAPS, Defender, hardening.'],
    ['Monitoring and troubleshooting', '15–20%', ['s7', 'p3', 'p4'], 3, 'Event logs, counters, and 45 server tickets.'] ] },
  { id: 'md102', name: 'Microsoft MD-102, Endpoint Administrator', who: 'For people who look after hundreds of workstations. Most of it happens in Microsoft Intune, and Intune is not in this lab.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/modern-desktop/', areas: [
    ['Prepare infrastructure for devices', '', ['s11'], 1, 'Accounts, licences and sign-in methods in Entra ID.'],
    ['Manage and maintain devices', '', ['s2', 't4'], 1, 'Repairing Windows from a distance. Not here: Intune and Autopilot.'],
    ['Manage applications', '', ['s8'], 1, 'Silent installation with PowerShell. Not here: applications in Intune.'],
    ['Protect devices', '', ['s6'], 1, 'Defender, BitLocker and updates on the machine itself.'] ] },
];
// The 36 objectives of A+ Core 2, in our own words, with the lessons of the other parts that practice the same thing.
// The items of the A+ course are added by themselves: they carry the number of their objective.
export const OBJECTIVES = [
  ['1.1', 'Operating systems and file systems', ['s5-disk']], ['1.2', 'Installing and upgrading', ['s5-disk', 's5-grow', 's9-new']], ['1.3', 'Editions of Windows', ['t4-info', 't5-domain']], ['1.4', 'Tools with a window', ['t4-ps', 't4-events', 't4-tasks', 't7-registry', 't7-perf']],
  ['1.5', 'Commands of Windows', ['t1-move', 't1-create', 't5-address', 't5-ping', 't5-dns', 't5-trace', 't5-listen', 's5-robocopy', 't7-repair', 's3-policy']], ['1.6', 'Settings of Windows', ['t1-hidden', 't7-registry']], ['1.7', 'Network settings on a client', ['t5-address', 't5-static', 't5-dhcp', 't5-firewall', 't5-subnet', 's4-vpn', 's5-share']], ['1.8', 'macOS', []],
  ['1.9', 'Linux', ['s1-ssh']], ['1.10', 'Installing applications', ['t7-updates', 's2-software']], ['1.11', 'Productivity in the cloud', ['s11-hybrid', 's11-licence', 's11-mailbox', 's9-cloud']],
  ['2.1', 'Measures of protection', ['s6-think', 's6-powerful', 's11-mfa', 's6-jea']], ['2.2', 'Security settings of Windows', ['t3-elevate', 't3-users', 't3-groups', 't3-icacls', 's5-share', 's6-bitlocker', 's6-defender', 's3-gpo', 't5-domain']], ['2.3', 'Security of Wi-Fi', []], ['2.4', 'Malware, and what helps', ['s6-defender', 't4-path']], ['2.5', 'Attacks and weak points', ['s6-friendly', 's6-4625', 's6-sc-guess', 's11-stolen']], ['2.6', 'Removing malware', ['s6-sc-listener']],
  ['2.7', 'Hardening a workstation', ['r-secrets', 's6-laps', 's6-smb', 's3-ends', 's6-sc-audit']], ['2.8', 'Mobile devices', ['s11-mfa']], ['2.9', 'Destroying data', []], ['2.10', 'Router and Wi-Fi in a small office', ['s6-scope', 's4-vpn']], ['2.11', 'The browser', ['t5-http', 's5-cert']],
  ['3.1', 'Problems of Windows', ['t7-gather', 't7-perf', 't7-crash', 't7-repair', 't4-services', 't4-sc-slow', 's7-reboot']], ['3.2', 'Problems of phones', []], ['3.3', 'Security problems of phones', []], ['3.4', 'Signs of an attack on a PC', ['t5-cache', 't5-sc-hosts', 't4-path', 's6-sc-listener']],
  ['4.1', 'Tickets, devices, documents', ['td-anatomy', 'td-priority', 'td-note', 'td-escalate', 's8-sc-robot', 's10-runbook', 's10-doc', 's3-leave']], ['4.2', 'Changes', ['s10-change', 's10-plan', 's5-window']], ['4.3', 'Backup and recovery', ['s9-backup', 's9-restore', 's9-drill', 's9-sc-drill']], ['4.4', 'Safety at work', []], ['4.5', 'Environment and power', []], ['4.6', 'Law, licenses, private data', ['s10-after']],
  ['4.7', 'Communication', ['tp-why', 'tp-angry', 'tp-words', 'tp-vague', 'tp-no', 'tp-mistake', 's10-message']], ['4.8', 'Scripts', ['r-script', 't6-first', 't6-loop', 't6-batch', 't6-errors', 's8-whatif']], ['4.9', 'Remote access', ['s1-trust', 's1-enter', 's1-ssh', 's1-rdp', 's4-vpn']], ['4.10', 'Artificial intelligence', []],
];
