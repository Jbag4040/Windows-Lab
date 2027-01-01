/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Which chapters help with which exam. The names and the percentages of the areas were checked on 1 January 2027 on the
// pages of CompTIA and Microsoft. Exams change: the official page always wins.
// A+ Core 2 (js/course/c1.js to c4.js) and Network+ (n1.js to n4.js) have courses of their own, written after the objectives.
//   [area, percentage, chapters, how much of it is in the lab: 3 a lot, 2 a part, 1 a little, 0 nothing]
export const CHECKED = '1 January 2027';
export const EXAMS = [
  { id: 'aplus', name: 'CompTIA A+ Core 2 (220-1202)', who: 'The usual first certificate for a job at a help desk. It needs a second exam, Core 1, about hardware and networks.', url: 'https://www.comptia.org/en/certifications/a/core-2-v15/', areas: [
    ['Operating systems', '28%', ['a1', 'a2', 'a3', 't1', 't2', 't4', 't5'], 3, 'All eleven objectives, from file systems to macOS. The commands are practiced in depth in Part 1.'],
    ['Security', '28%', ['a4', 'a5', 'a6', 't3', 's6'], 3, 'All eleven objectives: accounts, Wi-Fi, malware, attacks, phones, disposal, routers, browsers.'],
    ['Software troubleshooting', '23%', ['a7', 't7', 's2', 'p1', 'p2'], 3, 'All four objectives, and a hundred tickets that are exactly this.'],
    ['Operational procedures', '21%', ['a8', 'a9', 'a10', 'td', 'tp', 't6', 's10'], 3, 'All ten objectives: documents, changes, backups, safety, law, people, scripts, remote access, AI.'] ] },
  { id: 'netplus', name: 'CompTIA Network+ (N10-009)', who: 'The usual second step after A+, for everybody who wants to work with networks. One exam, 720 of 900 points. A new version, N10-010, is expected in the second quarter of 2027.', url: 'https://www.comptia.org/en/certifications/network/', areas: [
    ['Networking concepts', '23%', ['n1', 'n2', 't5'], 3, 'All eight objectives, from the OSI model to infrastructure as code, with subnetting by hand.'],
    ['Network implementation', '20%', ['n3', 'n4'], 3, 'All four objectives. You configure a simulated router and two switches: routes, NAT, VLANs, trunks, spanning tree.'],
    ['Network operations', '19%', ['n5', 'n6', 's4', 's7', 's9'], 3, 'All five objectives: documents, monitoring, recovery, DHCP and DNS, remote access.'],
    ['Network security', '14%', ['n7', 's6'], 3, 'All three objectives: terms, attacks, port security, access lists.'],
    ['Network troubleshooting', '24%', ['n8', 't7', 'p2', 'p3'], 3, 'All five objectives, with faults on the switch and the router that you repair yourself.'] ] },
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
const APLUS = [
  ['1.1', 'Operating systems and file systems', ['s5-disk']], ['1.2', 'Installing and upgrading', ['s5-disk', 's5-grow', 's9-new']], ['1.3', 'Editions of Windows', ['t4-info', 't5-domain']], ['1.4', 'Tools with a window', ['t4-ps', 't4-events', 't4-tasks', 't7-registry', 't7-perf']],
  ['1.5', 'Commands of Windows', ['t1-move', 't1-create', 't5-address', 't5-ping', 't5-dns', 't5-trace', 't5-listen', 's5-robocopy', 't7-repair', 's3-policy']], ['1.6', 'Settings of Windows', ['t1-hidden', 't7-registry']], ['1.7', 'Network settings on a client', ['t5-address', 't5-static', 't5-dhcp', 't5-firewall', 't5-subnet', 's4-vpn', 's5-share']], ['1.8', 'macOS', []],
  ['1.9', 'Linux', ['s1-ssh']], ['1.10', 'Installing applications', ['t7-updates', 's2-software']], ['1.11', 'Productivity in the cloud', ['s11-hybrid', 's11-licence', 's11-mailbox', 's9-cloud']],
  ['2.1', 'Measures of protection', ['s6-think', 's6-powerful', 's11-mfa', 's6-jea']], ['2.2', 'Security settings of Windows', ['t3-elevate', 't3-users', 't3-groups', 't3-icacls', 's5-share', 's6-bitlocker', 's6-defender', 's3-gpo', 't5-domain']], ['2.3', 'Security of Wi-Fi', []], ['2.4', 'Malware, and what helps', ['s6-defender', 't4-path']], ['2.5', 'Attacks and weak points', ['s6-friendly', 's6-4625', 's6-sc-guess', 's11-stolen']], ['2.6', 'Removing malware', ['s6-sc-listener']],
  ['2.7', 'Hardening a workstation', ['r-secrets', 's6-laps', 's6-smb', 's3-ends', 's6-sc-audit']], ['2.8', 'Mobile devices', ['s11-mfa']], ['2.9', 'Destroying data', []], ['2.10', 'Router and Wi-Fi in a small office', ['s6-scope', 's4-vpn']], ['2.11', 'The browser', ['t5-http', 's5-cert']],
  ['3.1', 'Problems of Windows', ['t7-gather', 't7-perf', 't7-crash', 't7-repair', 't4-services', 't4-sc-slow', 's7-reboot']], ['3.2', 'Problems of phones', []], ['3.3', 'Security problems of phones', []], ['3.4', 'Signs of an attack on a PC', ['t5-cache', 't5-sc-hosts', 't4-path', 's6-sc-listener']],
  ['4.1', 'Tickets, devices, documents', ['td-anatomy', 'td-priority', 'td-note', 'td-escalate', 's8-sc-robot', 's10-runbook', 's10-doc', 's3-leave']], ['4.2', 'Changes', ['s10-change', 's10-plan', 's5-window']], ['4.3', 'Backup and recovery', ['s9-backup', 's9-restore', 's9-drill', 's9-sc-drill']], ['4.4', 'Safety at work', []], ['4.5', 'Environment and power', []], ['4.6', 'Law, licenses, private data', ['s10-after']],
  ['4.7', 'Communication', ['tp-why', 'tp-angry', 'tp-words', 'tp-vague', 'tp-no', 'tp-mistake', 's10-message']], ['4.8', 'Scripts', ['r-script', 't6-first', 't6-loop', 't6-batch', 't6-errors', 's8-whatif']], ['4.9', 'Remote access', ['s1-trust', 's1-enter', 's1-ssh', 's1-rdp', 's4-vpn']], ['4.10', 'Artificial intelligence', []],
];
// The same for Network+, 25 objectives.
const NETPLUS = [
  ['1.1', 'The seven layers', ['s4-layers', 'r-packets']], ['1.2', 'Devices and their jobs', ['a-proxy', 'r-packets']], ['1.3', 'Networks in the cloud', ['s9-cloud', 'a-cloud']], ['1.4', 'Ports, protocols, kinds of traffic', ['t5-port', 't5-listen', 't5-http', 's6-scope']],
  ['1.5', 'Cables, plugs, modules', ['s4-cable']], ['1.6', 'The shape of a network', []], ['1.7', 'IPv4 addresses and subnets', ['t5-address', 't5-subnet', 't5-static']], ['1.8', 'SDN, zero trust, code, IPv6', ['r-ipv6', 's8-whatif', 's6-jea']],
  ['2.1', 'Routing, NAT, gateways', ['t5-near', 't5-trace', 's4-route']], ['2.2', 'Switching and VLANs', ['s4-switch', 's4-vlan']], ['2.3', 'Wi-Fi', ['a-wifi', 'a-airlock']], ['2.4', 'The server room', ['a-climate']],
  ['3.1', 'Documents, life of a device, changes', ['s10-doc', 's10-change', 's10-plan', 'a-change']], ['3.2', 'Monitoring', ['s7-normal', 's7-wolf', 's7-trend', 's4-capture']], ['3.3', 'Recovery', ['s9-backup', 's9-drill', 'a-backup']], ['3.4', 'DHCP, DNS, time', ['t5-dhcp', 't5-dns', 's4-dhcp', 's4-records', 's4-options', 's4-sc-full']], ['3.5', 'Ways into the network', ['s1-ssh', 's4-vpn', 's4-safe']],
  ['4.1', 'Basic ideas of security', ['a-locks', 'a-law', 's5-cert']], ['4.2', 'Attacks', ['a-tricks', 't5-cache', 's6-4625']], ['4.3', 'Defense', ['s6-scope', 't5-firewall', 'a-router']],
  ['5.1', 'The method', ['r-method', 't7-gather', 't7-halves']], ['5.2', 'Cables and ports', ['s4-cable', 's4-errors']], ['5.3', 'Switching, routing, addresses', ['s4-sc-vanished', 's4-sc-full', 's4-sc-labels', 's4-route']], ['5.4', 'Slow networks', ['s4-errors', 't7-perf']], ['5.5', 'The tools', ['t5-ping', 't5-trace', 't5-dns', 't5-listen', 's4-capture']],
];
// The courses that prepare for one exam: how the page names them, and where their practice exam is.
export const PREP = {
  aplus: { name: 'A+ Core 2', course: 'the A+ course', exam: 'a-exam', list: 'A+', objectives: APLUS, text: 'CompTIA publishes what the exam may ask, in 36 numbered objectives. The short names here are ours, and the numbers are theirs (document version 4.0). On the right you see where each of them is taught, and where you can do it with your own hands.' },
  netplus: { name: 'Network+', course: 'the Network+ course', exam: 'n-exam', list: 'Network+', objectives: NETPLUS, text: 'The same for Network+ (N10-009, document version 5.0), with 25 objectives. On the right you find the lessons of the other courses that practice the same thing.' },
};
