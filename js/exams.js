/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Which chapters help with which exam. The names and the percentages of the areas were checked on 31 December 2026 on the
// pages of CompTIA and Microsoft. Exams change: the official page always wins.
//   [area, percentage, chapters, how much of it is in the lab: 3 a lot, 2 a part, 1 a little, 0 nothing]
export const CHECKED = '31 December 2026';
export const EXAMS = [
  { id: 'aplus', name: 'CompTIA A+ Core 2 (220-1202)', who: 'The usual first certificate for a job at a help desk. It needs a second exam, Core 1, about hardware and networks.', url: 'https://www.comptia.org/en/certifications/a/core-2-v15/', areas: [
    ['Operating systems', '28%', ['t1', 't2', 't4', 't5'], 2, 'Command line, services, disks, network settings. Not here: installing Windows, macOS, mobile systems.'],
    ['Security', '28%', ['t3', 's3', 's6', 's11'], 2, 'Accounts, permissions, encryption, malware, stolen accounts. Not here: wireless security, destroying data carriers.'],
    ['Software troubleshooting', '23%', ['t7', 's2', 'p1', 'p2'], 3, 'The practice scenarios are exactly this.'],
    ['Operational procedures', '21%', ['td', 'tp', 't6', 's10'], 3, 'Tickets, documentation, changes, scripts, and talking to customers. Not here: safety and electricity.'] ] },
  { id: 'az802', name: 'Microsoft AZ-802, Windows Server', who: 'For administrators of Windows servers, in the building and in the cloud. Much harder than A+, and it expects experience.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-802', areas: [
    ['Deploy and manage AD DS', '20–25%', ['s3'], 2, 'Accounts, groups, Group Policy, replication, recycle bin. Not here: several forests and sites.'],
    ['Windows Server in a hybrid environment', '10–15%', ['s1', 's8'], 1, 'PowerShell remoting and JEA. Not here: Azure Arc.'],
    ['Virtual machines', '10–15%', ['s9'], 2, 'Hyper-V and checkpoints. Not here: virtual machines in Azure.'],
    ['Networking', '10–15%', ['s4', 't5'], 3, 'DNS and DHCP in depth. Not here: Azure DNS.'],
    ['Storage and file services', '15–20%', ['s5'], 2, 'Shares, permissions, disks. Not here: Azure Files, Storage Spaces Direct.'],
    ['Security', '10–15%', ['s6'], 2, 'Firewall, BitLocker, LAPS, Defender, hardening.'],
    ['Monitoring and troubleshooting', '15–20%', ['s7', 'p3', 'p4'], 3, 'Event logs, counters, and 45 server tickets.'] ] },
  { id: 'md102', name: 'Microsoft MD-102, Endpoint Administrator', who: 'For people who look after hundreds of workstations. Most of it happens in Microsoft Intune, and Intune is not in this lab.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/m365-endpoint-administrator', areas: [
    ['Prepare infrastructure for devices', '', ['s11'], 1, 'Accounts, licences and sign-in methods in Entra ID.'],
    ['Manage and maintain devices', '', ['s2', 't4'], 1, 'Repairing Windows from a distance. Not here: Intune and Autopilot.'],
    ['Manage applications', '', ['s8'], 1, 'Silent installation with PowerShell. Not here: applications in Intune.'],
    ['Protect devices', '', ['s6'], 1, 'Defender, BitLocker and updates on the machine itself.'] ] },
];
