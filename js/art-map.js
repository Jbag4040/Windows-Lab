/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Which plate each lesson has, chosen by its subject, and which inks each chapter is printed in. Two items in a row
// never have the same subject; tests/art.test.mjs checks this.
export const INK_OF = {
  t1: 'navy', t2: 'indigo', t3: 'wine', t4: 'graphite', tm: 'chart', t5: 'sea', t6: 'pine', t7: 'chart', tf: 'navy',
  s1: 'navy', s2: 'sea', s3: 'wine', s4: 'indigo', s5: 'graphite', s6: 'wine', s7: 'pine', s8: 'graphite', s9: 'indigo', s10: 'chart',
  p1: 'sea', p2: 'indigo', p3: 'graphite', p4: 'wine',
};
export const PLATE_OF = {
  // First Contact
  'r-welcome': 'chart', 'r-company': 'quay', 'r-letters': 'platter', 't1-where': 'consoles', 't1-move': 'tree', 't1-create': 'treemap', 't1-copy': ['flow', { stages: 1 }], 'r-star': 'hexes', 't1-wild': 'sorting', 't1-pipe': ['strands', { n: 3 }], 't1-vars': 'table', 't1-sc-lost': 'contours', 't1-sc-evidence': 'print', 't1-check': 'decide',
  // PowerShell
  'r-objects': 'pipeline', 't2-verbs': 'chords', 't2-help': 'consoles', 't2-files': 'treemap', 't2-objects': 'hexes', 't2-where': 'pipeline', 't2-sort': 'sorting', 'r-format': 'table', 't2-export': ['flow', { stages: 1 }], 't2-text': 'text', 't2-whatif': 'passage', 't2-sc-inventory': 'stacks', 't2-sc-log': 'text', 't2-check': 'decide',
  // Users and Permissions
  'r-token': 'guilloche', 't3-whoami': 'print', 't3-elevate': 'vault', 't3-users': 'table', 't3-groups': 'graph', 'r-acl': 'bits', 't3-icacls': 'tumbler', 't3-grant': 'treemap', 't3-sc-newdesk': 'orbits', 't3-sc-denied': 'tumbler', 't3-check': 'decide',
  // The Running Machine
  'r-process': 'schedule', 't4-ps': 'curves', 't4-kill': 'schedule', 't4-services': 'gears', 't4-sc': 'registry', 'r-events': 'text', 't4-events': 'print', 't4-info': 'rack', 't4-disk': 'platter', 't4-tasks': 'dial', 't4-sc-print': 'gears', 't4-sc-slow': 'traces', 't4-check': 'decide',
  midterm: ['chart', { x: .5 }],
  // Networking
  'r-packets': ['globe', { hops: 6 }], 't5-address': 'hilbert', 't5-near': 'orbits', 't5-ping': 'waves', 'r-dns': 'forest', 't5-dns': 'graph', 't5-cache': 'bits', 't5-trace': ['globe', { hops: 9 }], 't5-port': ['barrier', { gaps: 1 }], 't5-listen': 'chords', 't5-dhcp': 'table', 't5-static': 'switchport', 't5-firewall': ['barrier', { gaps: 3 }], 't5-sc-meeting': 'waves', 't5-sc-hosts': 'fault', 't5-sc-port': 'passage', 't5-check': 'decide',
  // Scripting
  'r-script': 'gears', 't6-first': 'text', 't6-vars': 'bits', 't6-if': 'decide', 't6-loop': 'orbits', 't6-func': 'gears', 't6-errors': 'fault', 't6-batch': 'consoles', 't6-sc-broken': 'traces', 't6-sc-morning': 'dial', 't6-check': 'decide',
  // Troubleshooting
  'r-method': 'contours', 't7-gather': 'table', 't7-perf': 'traces', 'r-registry': ['registry', {}], 't7-registry': 'hexes', 't7-repair': 'platter', 't7-updates': 'branches', 't7-ticket': 'text', 't7-sc-monday': 'fault', 't7-check': 'decide',
  // Final Exam and Capstone
  final: 'chart', 't8-capstone': 'quay', 'r-next': 'beacon',
  // Remote Foundations
  's-welcome': 'beacon', 's1-trust': 'passage', 's1-cred': 'tumbler', 's1-enable': ['barrier', { gaps: 1 }], 's1-enter': 'consoles', 's1-many': ['sessions', { n: 12 }], 's1-using': 'flow', 's1-hop': ['globe', { hops: 3 }], 's1-ssh': ['guilloche', { two: true }], 's1-rdp': ['sessions', { n: 1 }], 's1-sc-silent': 'vault', 's1-sc-inventory': 'rack', 's1-check': 'decide',
  // The Remote Help Desk
  's2-person': 'waves', 's2-triage': 'traces', 's2-sessions': 'sessions', 's2-restart': 'dial', 's2-software': 'stacks', 's2-print': 'schedule', 's2-sc-strange': 'fault', 's2-sc-label': 'quay', 's2-check': 'decide',
  // Active Directory
  's3-tree': 'forest', 's3-find': 'print', 's3-unlock': 'tumbler', 's3-new': 'forest', 's3-bulk': 'sorting', 's3-leave': 'passage', 's3-trust': ['guilloche', { two: true }], 's3-policy': 'registry', 's3-gpo': 'forest', 's3-health': 'orbits', 's3-sc-lockout': 'vault', 's3-sc-monday': 'graph', 's3-check': 'decide',
  // Network Services
  's4-layers': 'contours', 's4-records': 'graph', 's4-move': ['branches', { back: true }], 's4-dhcp': 'hilbert', 's4-switch': 'switchport', 's4-vlan': ['strands', { n: 5, hot: 2 }], 's4-route': ['globe', { hops: 4 }], 's4-capture': 'waves', 's4-vpn': 'passage', 's4-safe': 'fault', 's4-sc-vanished': ['switchport', { port: 12 }], 's4-sc-full': 'hexes', 's4-check': 'decide',
  // Servers and Storage
  's5-server': 'rack', 's5-features': 'stacks', 's5-disk': 'platter', 's5-share': 'treemap', 's5-open': 'chords', 's5-robocopy': ['flow', { stages: 1 }], 's5-iis': 'waves', 's5-cert': 'guilloche', 's5-patch': 'gears', 's5-window': 'curves', 's5-sc-denied': 'tumbler', 's5-sc-503': 'fault', 's5-check': 'decide',
  // Security
  's6-think': 'print', 's6-defender': 'hexes', 's6-laps': 'tumbler', 's6-smb': 'barrier', 's6-4625': 'text', 's6-audit': 'registry', 's6-bitlocker': 'vault', 's6-jea': ['barrier', { gaps: 1 }], 's6-sc-guess': 'traces', 's6-sc-audit': 'table', 's6-check': 'decide',
  // Monitoring and Diagnosis
  's7-normal': 'curves', 's7-counter': 'traces', 's7-space': 'platter', 's7-logs': 'text', 's7-reboot': 'dial', 's7-report': 'table', 's7-sc-portal': 'treemap', 's7-sc-three': 'rack', 's7-check': 'decide',
  // Automation
  's8-trust': 'gears', 's8-whatif': 'pipeline', 's8-errors': 'branches', 's8-parallel': ['sessions', { n: 16 }], 's8-module': 'stacks', 's8-schedule': 'dial', 's8-api': 'chords', 's8-sc-fleet': 'sessions', 's8-sc-robot': 'gears', 's8-check': 'decide',
  // Virtual Machines and Recovery
  's9-inside': 'treemap', 's9-vms': ['stacks', { tall: 12 }], 's9-new': 'rack', 's9-checkpoint': ['branches', { back: true }], 's9-ghana': ['globe', { big: true, hops: 3 }], 's9-backup': 'vault', 's9-restore': 'flow', 's9-cloud': 'contours', 's9-sc-update': 'orbits', 's9-sc-deleted': 'treemap', 's9-check': 'decide',
  // Professional Practice
  's10-change': 'curves', 's10-plan': 'passage', 's10-doc': 'text', 's10-message': 'waves', 's10-oncall': 'beacon', 's10-night': ['dial', { jobs: 1 }], 's10-project': 'quay', 's10-career': 'chart', 's10-exam': 'decide',
  // Practice Scenarios
  'p-holiday': 'tumbler', 'p-forgot': 'passage', 'p-printall': 'schedule', 'p-locked': 'chords', 'p-dns': 'forest', 'p-full': 'platter', 'p-uptime': 'dial', 'p-rdp': 'sessions', 'p-drive': 'table', 'p-excel': 'traces', 'p-vpn': 'guilloche', 'p-clock': 'orbits',
  'p-oldsecret': 'vault', 'p-trust': 'passage', 'p-ou': 'registry', 'p-newprinter': 'switchport', 'p-contractor': 'consoles', 'p-temporary': 'bits', 'p-suspended': 'tumbler', 'p-exclusion': 'hexes', 'p-phish': 'waves', 'p-startup': 'gears', 'p-moved': 'treemap', 'p-twochairs': 'stacks', 'p-stolen': 'globe',
  'p-expired': 'guilloche', 'p-twoaddresses': 'branches', 'p-forwarder': 'beacon', 'p-rogue': 'sorting', 'p-iislogs': 'text', 'p-svcpass': 'gears', 'p-backup': 'flow', 'p-public': 'barrier', 'p-diskoffline': 'platter', 'p-checkpoints': 'stacks', 'p-gpo': 'forest', 'p-taskpath': 'dial', 'p-doublelock': 'treemap',
  'p-ransom': 'fault', 'p-nonames': 'graph', 'p-timeroot': 'curves', 'p-replication': 'strands', 'p-massdisable': 'table', 'p-nightadmin': 'print', 'p-shares': 'treemap', 'p-switch': 'switchport', 'p-lockout': 'barrier', 'p-growing': 'traces', 'p-hostpatch': 'rack', 'p-friday': 'chart',
};
// Everything paint() needs for one lesson
export function plateOf(chapterId, itemId) { const v = PLATE_OF[itemId] ?? 'contours', [plate, opt = {}] = Array.isArray(v) ? v : [v]; return { id: itemId, plate, opt, ink: INK_OF[chapterId] ?? 'navy' }; }
