/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Which plate each lesson has, chosen by its subject, and which inks each chapter is printed in. Two items in a row
// never have the same subject; tests/art.test.mjs checks this.
export const INK_OF = {
  t1: 'navy', t2: 'indigo', t3: 'wine', t4: 'graphite', tm: 'chart', t5: 'sea', t6: 'pine', t7: 'chart', tp: 'pine', tf: 'navy',
  s1: 'navy', s2: 'sea', s3: 'wine', s4: 'indigo', s5: 'graphite', s6: 'wine', s7: 'pine', s8: 'graphite', s9: 'indigo', s10: 'chart', s11: 'sea', td: 'graphite',
  p1: 'sea', p2: 'indigo', pc: 'pine', p3: 'graphite', p4: 'wine',
  a1: 'navy', a2: 'graphite', a3: 'sea', a4: 'wine', a5: 'chart', a6: 'indigo', a7: 'graphite', a8: 'pine', a9: 'chart', a10: 'sea', ax: 'navy',
  n1: 'indigo', n2: 'sea', n3: 'graphite', n4: 'chart', n5: 'pine', n6: 'navy', n7: 'wine', n8: 'chart', nx: 'indigo',
};
export const PLATE_OF = {
  // The A+ course
  'a-os': 'tree', 'a-os-match': 'sorting', 'a-stick': 'platter', 'a-install': 'flow', 'a-diskpart': 'treemap', 'a-editions': 'hexes', 'a-ready': 'bits', 'a-apps': 'stacks', 'a1-check': 'decide',
  'a-tools': 'consoles', 'a-tools-match': 'chords', 'a-commands': 'text', 'a-netuse': 'graph', 'a-settings': 'table', 'a-power': 'waves', 'a-network': 'hilbert', 'a-public': 'barrier', 'a2-check': 'dial',
  'a-mac': 'orbits', 'a-mac-match': 'strands', 'a-linux': 'branches', 'a-linux-match': 'sorting', 'a-cloud': 'globe', 'a3-check': 'contours',
  'a-locks': 'passage', 'a-factor-match': 'guilloche', 'a-winsec': 'bits', 'a-homefolder': 'tree', 'a-efs': 'print', 'a-wifi': 'waves', 'a-airlock': 'globe', 'a-harden': 'barrier', 'a-hours': 'dial', 'a-sc-harden': 'fault', 'a4-check': 'decide',
  'a-malware': 'graph', 'a-tricks': 'strands', 'a-tricks-match': 'chords', 'a-tensteps': 'flow', 'a-ten-order': 'schedule', 'a-sc-coupons': 'traces', 'a5-check': 'hexes',
  'a-phones': 'orbits', 'a-t-lostphone': 'contours', 'a-destroy': 'platter', 'a-destroy-match': 'treemap', 'a-wipe': 'curves', 'a-router': 'passage', 'a-router-match': 'stacks', 'a-browser': 'table', 'a-hash': 'guilloche', 'a-proxy': 'barrier', 'a6-check': 'decide',
  'a-winfail': 'fault', 'a-winfail-match': 'sorting', 'a-sc-safeboot': 'consoles', 'a-mobilefail': 'waves', 'a-mobilesec': 'traces', 'a7-check': 'dial', 'a-pcsec': 'print', 'a-pcsec-match': 'chords', 'a-notify': 'graph', 'a7-check2': 'contours',
  'a-records': 'table', 'a-records-match': 'strands', 'a-change': 'passage', 'a-changeplan': 'text', 'a-backup': 'stacks', 'a-backup-match': 'schedule', 'a8-check': 'decide',
  'a-safety': 'fault', 'a-climate': 'contours', 'a-climate-match': 'hexes', 'a-law': 'guilloche', 'a-volatile-order': 'curves', 'a-t-evidence': 'print', 'a9-check': 'dial',
  'a-manners': 'chords', 'a-scripts': 'text', 'a-scripts-match': 'sorting', 'a-remote': 'sessions', 'a-ai': 'orbits', 'a-t-ai': 'branches', 'a10-check': 'decide',
  'a-plan': 'chart', 'a-exam': 'dial',
  // The Network+ course
  'n-osi': ['strata', { x: .6 }], 'n-osi-order': 'sorting', 'n-osi-match': 'chords', 'n-osi-walk': 'strata', 'n-boxes': 'rack', 'n-boxes-match': 'switchport', 'n-cloud': 'globe', 'n-cloud-match': 'hexes', 'n-shapes': 'spine', 'n-shapes-match': 'graph', 'n1-check': 'decide',
  'n-ports': ['barrier', { gaps: 4 }], 'n-ports-match': 'table', 'n-nmap': ['barrier', { gaps: 2 }], 'n-cables': 'fiber', 'n-plugs-match': 'strands', 'n-subnets': 'subnets', 'n-step': 'hilbert', 'n-vlsm': 'subnets', 'n-kind-match': 'bits', 'n-modern': 'orbits', 'n-v6': 'hexes', 'n-template': 'text', 'n-modern-match': 'chords', 'n2-check': 'decide',
  'n-routing': ['globe', { hops: 8 }], 'n-route-add': 'branches', 'n-ad-match': 'decide', 'n-nat': 'passage', 'n-stick': ['strands', { n: 6, hot: 3 }], 'n-pat': 'barrier', 'n-vip': 'orbits', 'n-switching': 'switchport', 'n-root': 'tree', 'n-lag': ['strands', { n: 2 }], 'n-voice': ['switchport', { port: 9 }], 'n-mtu': 'pipeline', 'n3-check': 'dial',
  'n-wifi': 'spectrum', 'n-air': 'waves', 'n-wifi-match': 'spectrum', 'n-room': 'rack', 'n-room-match': 'table', 'n4-check': 'decide',
  'n-paper': 'chart', 'n-map': 'graph', 'n-save': 'stacks', 'n-watch': 'traces', 'n-syslog-order': 'text', 'n-watch-match': 'sorting', 'n-drift': 'contours', 'n-disaster': 'fault', 'n-disaster-match': 'schedule', 'n-table': 'curves', 'n5-check': 'dial',
  'n-dhcp': 'hilbert', 'n-relay': 'flow', 'n-dns-time': 'forest', 'n-records': 'table', 'n-records-match': 'strands', 'n-access': 'sessions', 'n-access-match': 'passage', 'n6-check': 'decide',
  'n-secure': 'vault', 'n-secure-match': 'guilloche', 'n-attacks': 'graph', 'n-attacks-match': 'traces', 'n-t-donuts': 'passage', 'n-defend': 'barrier', 'n-portsec': ['switchport', { port: 5 }], 'n-dark-ports': 'tumbler', 'n-acl': ['barrier', { gaps: 2 }], 'n7-check': 'decide',
  'n-method': 'contours', 'n-method-order': 'schedule', 'n-t-sometimes': 'waves', 'n-wires': 'fiber', 'n-wires-match': 'strands', 'n-sc-dark': ['switchport', { port: 6 }], 'n-sc-power': 'curves', 'n-wrong': 'fault', 'n-wrong-match': 'chords', 'n-sc-trunk': 'spine', 'n-sc-exit': ['globe', { hops: 5 }], 'n-slow': 'pipeline', 'n-slow-match': 'hexes', 'n-sc-half': 'traces', 'n-tools': 'gears', 'n-tools-match': 'consoles', 'n-sc-three': 'quay', 'n8-check': 'dial',
  'n-next': 'beacon', 'n-plan': 'chart', 'n-exam': 'dial',
  // The Ticket Desk
  'td-anatomy': 'text', 'td-priority': 'sorting', 'td-sort': 'dial', 'td-note': 'print', 'td-write': 'table', 'td-handover': 'passage', 'td-escalate': 'decide', 'td-closing': 'stacks',
  // Microsoft 365
  's11-hybrid': 'globe', 's11-connect': 'sessions', 's11-find': 'hexes', 's11-licence': 'table', 's11-mfa': 'tumbler', 's11-signin': 'globe', 's11-mailbox': 'stacks', 's11-trace': 'strands', 's11-forward': 'passage', 's11-rules': 'sorting', 's11-stolen': 'vault', 's11-sc-stolen': 'barrier', 's11-sc-leaver': 'branches', 's11-sc-nolicence': 'treemap', 's11-careful': 'guilloche', 's11-check': 'decide',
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
  // First Contact, second edition
  'r-prompt': 'beacon', 't1-hidden': 'contours', 't1-search': 'sorting', 't1-chain': 'decide', 't1-for': 'sessions', 't1-sc-inbox': 'stacks',
  // PowerShell, second edition
  't2-calc': 'curves', 't2-compare': 'branches', 't2-json': 'tree', 't2-dates': 'dial', 't2-sc-licenses': 'registry',
  // Users and Permissions, second edition
  'r-secrets': 'vault', 't3-owner': 'print', 't3-sid': 'registry', 't3-copyacl': 'strands', 't3-sc-intern': 'passage',
  // The Running Machine, second edition
  'r-memory': 'stacks', 't4-path': 'tree', 't4-depend': 'graph', 't4-recovery': 'branches', 't4-sc-port': 'switchport',
  // Networking, second edition
  't5-subnet': 'hilbert', 't5-http': 'pipeline', 't5-domain': 'forest', 'r-ipv6': 'hexes', 't5-sc-slow': 'waves',
  // Scripting, second edition
  't6-params': 'rack', 't6-switch': 'decide', 't6-log': 'text', 't6-until': 'orbits', 't6-sc-photos': 'treemap',
  // Troubleshooting, second edition
  't7-crash': 'fault', 't7-healthy': 'beacon', 't7-halves': 'branches', 'r-calm': 'contours', 't7-sc-update': 'schedule',
  // Difficult Customers, second edition
  'tp-why': 'waves', 'tp-angry': 'traces', 'tp-words': 'strands', 'tp-panic': 'beacon', 'tp-expert': 'decide', 'tp-vague': 'contours', 'tp-mail': 'text', 'tp-line': 'barrier', 'tp-no': 'passage', 'tp-mistake': 'branches', 'tp-note': 'print', 'tp-sc-loud': 'curves', 'tp-check': 'decide',
  // Remote Foundations, second edition
  's1-cim': 'registry', 's1-carry': 'flow', 's1-winrs': 'consoles', 's1-sc-fivefiles': 'stacks',
  // The Remote Help Desk, second edition
  's2-question': 'decide', 's2-notes': 'text', 's2-compare': 'chords', 's2-sc-onlyme': 'strands',
  // Active Directory, second edition
  's3-groups': 'graph', 's3-ageing': 'curves', 's3-ends': 'dial', 's3-sc-rename': 'table',
  // Network Services, second edition
  's4-cable': 'traces', 's4-errors': 'fault', 's4-options': 'table', 's4-sc-labels': 'switchport',
  // Servers and Storage, second edition
  's5-grow': 'platter', 's5-hosthead': 'passage', 's5-weblog': 'print', 's5-sc-archive': 'vault',
  // Security, second edition
  's6-friendly': 'waves', 's6-scope': 'barrier', 's6-powerful': 'orbits', 's6-sc-listener': 'hexes',
  // Monitoring and Diagnosis, second edition
  's7-wolf': 'beacon', 's7-probe': 'rack', 's7-trend': 'chart', 's7-sc-green': 'contours',
  // Automation, second edition
  's8-config': 'registry', 's8-twice': 'gears', 's8-splat': 'table', 's8-sc-standard': 'rack',
  // Virtual Machines and Recovery, second edition
  's9-wake': 'schedule', 's9-wire': 'switchport', 's9-drill': 'dial', 's9-sc-drill': 'flow',
  // Professional Practice, second edition
  's10-runbook': 'text', 's10-order': 'sorting', 's10-after': 'contours', 's10-sc-handover': 'passage',
  // The Help Desk, second edition
  'p-readonly': 'vault', 'p-updates': 'curves', 'p-install': 'flow', 'p-newhire': 'graph', 'p-namechange': 'text', 'p-guest': 'schedule', 'p-reminder': 'dial', 'p-warranty': 'registry',
  // The Remote Desk, second edition
  'p-undelete': 'branches', 'p-transfer': 'passage', 'p-agent': 'beacon', 'p-appport': 'barrier', 'p-stalepcs': 'stacks', 'p-spacehog': 'treemap', 'p-strayright': 'chords',
  // Difficult Customers, second edition
  'p-sound': 'waves', 'p-countdown': 'dial', 'p-talker': 'strands', 'p-onlytidied': 'stacks', 'p-knowitall': 'forest', 'p-private': 'vault', 'p-ninedays': 'schedule', 'p-queuejump': 'sorting', 'p-tenoclock': 'orbits', 'p-boss': 'guilloche', 'p-supplier': 'fault', 'p-impostor': 'print', 'p-insult': 'switchport', 'p-ourfault': 'graph', 'p-conference': 'chords',
  // Servers and the Network, second edition
  'p-scopefull': 'hilbert', 'p-twosites': 'passage', 'p-biggerdisk': 'platter', 'p-nightfall': 'curves', 'p-sameaddress': 'chords', 'p-rdpworld': 'barrier', 'p-logforgets': 'stacks', 'p-autostart': 'beacon', 'p-certlist': 'guilloche', 'p-newname': 'forest', 'p-patchlist': 'registry', 'p-ghostjobs': 'gears',
  // Major Incidents, second edition
  'p-badupdate': 'fault', 'p-recyclebin': 'branches', 'p-dnsfake': 'forest', 'p-defaced': 'print', 'p-powerout': 'sessions', 'p-exfil': 'flow', 'p-spray': 'hexes', 'p-inspection': 'chart',
};
// Everything paint() needs for one lesson
export function plateOf(chapterId, itemId) { const v = PLATE_OF[itemId] ?? 'contours', [plate, opt = {}] = Array.isArray(v) ? v : [v]; return { id: itemId, plate, opt, ink: INK_OF[chapterId] ?? 'navy' }; }
