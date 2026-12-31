/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The plan of the simulated network, drawn as one picture.
const NODE = {
  DC01: ['10.20.0.10', 'Domain controller, DNS, DHCP'], DC02: ['10.20.0.11', 'Domain controller, DNS'], FS01: ['10.20.0.20', 'File server'], WEB01: ['10.20.0.30', 'Web server, portal and intranet'], HV01: ['10.20.0.40', 'Hyper-V host'], PRN01: ['10.20.0.50', 'Print server'], ADM01: ['10.20.0.5', 'Administration, your seat in Part 2'],
  'WS-014': ['10.20.10.14', 'Your workstation in Part 1'], 'WS-021': ['10.20.10.21', 'Daniel Okafor, Finance'], 'WS-033': ['10.20.10.33', 'Priya Nair, Sales'], 'WS-047': ['10.20.10.47', 'Sofia Brandt, Finance'], 'PRT-HQ': ['10.20.10.60', 'Office printer'],
  'BR2-WS03': ['10.22.10.103', 'Lucia Santos, Dispatch'], 'BR2-WS07': ['10.22.10.107', 'Tomas Weber, Shift lead'], 'PRT-BR2': ['10.22.10.60', 'Label printer'],
};
const box = (n, x, y, w = 168) => `<g class="n${/ADM01|WS-014/.test(n) ? ' you' : ''}"><rect x="${x}" y="${y}" width="${w}" height="54" rx="4"/><text class="nm" x="${x + 11}" y="${y + 21}">${n}</text><text class="ip" x="${x + w - 10}" y="${y + 21}" text-anchor="end">${NODE[n][0]}</text><text class="ds" x="${x + 11}" y="${y + 41}">${NODE[n][1]}</text></g>`;
export function netmap() {
  const W = 228, G = 16, X = 24, row = (l, y) => l.map((n, i) => box(n, X + i * (W + G), y, W)).join('');
  return `<svg class="netmap" viewBox="0 0 1016 668" role="img" aria-labelledby="nmt"><title id="nmt">Plan of the network of Harborpine: the headquarters with a server network and a client network, and Branch 2 behind a leased line</title>
  <g class="zone"><rect x="8" y="8" width="1000" height="400" rx="6"/><text x="24" y="34">Headquarters</text></g>
  <text class="net" x="24" y="62">Servers, 10.20.0.0/24, gateway 10.20.0.1, switch SW-HQ</text><line class="bus" x1="24" y1="74" x2="992" y2="74"/>
  ${row(['DC01', 'DC02', 'FS01', 'WEB01'], 88)}${row(['HV01', 'PRN01', 'ADM01'], 156)}
  <text class="net" x="24" y="246">Clients, 10.20.10.0/24, gateway 10.20.10.1, addresses from DHCP</text><line class="bus" x1="24" y1="258" x2="992" y2="258"/>
  ${row(['WS-014', 'WS-021', 'WS-033', 'WS-047'], 272)}${row(['PRT-HQ'], 340)}
  <g class="cloud"><path d="M700 170h180a30 30 0 0 1 0 60h-180a30 30 0 0 1 0-60z" transform="translate(82 -17)"/><text x="872" y="188" text-anchor="middle">Internet</text></g>
  <path class="wan" d="M508 408v58"/><text class="wanl" x="522" y="442">Leased line, 10.255.0.0/30, about 18 ms</text>
  <g class="zone"><rect x="8" y="466" width="1000" height="194" rx="6"/><text x="24" y="492">Branch 2, the warehouse</text></g>
  <text class="net" x="24" y="520">10.22.10.0/24, gateway 10.22.10.1, switch SW-BR2 at 10.22.10.2</text><line class="bus" x1="24" y1="532" x2="992" y2="532"/>
  ${row(['BR2-WS03', 'BR2-WS07', 'PRT-BR2'], 546)}
  </svg>`;
}
