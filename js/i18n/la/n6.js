/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n6, la. The fields are explained at fill() in js/i18n.js.
export default {
 "n-dhcp": {
  "title": "Inscriptiones omnibus",
  "body": "Servitorem DHCP in secundo cursu administravisti. Itaque haec pagina solum verba colligit, et duas res addit quibus ibi non egebas.\n\n- **Ambitus** (scope): series ex qua servitor inscriptiones dat.\n- **Exclusio**: pars eius quae intacta manet, exempli gratia impressoriis cum inscriptionibus fixis.\n- **Reservatio**: haec inscriptio MAC semper hanc inscriptionem accipit.\n- **Tempus conductionis** (lease time): quamdiu quis eam tenere possit. Octo dies in officio, duae horae in Wi-Fi hospitum.\n- **Optiones**: quae simul mittuntur, ut porta (3) et servitores DNS (6).\n\n## Quaestio quae domi manet\n\nNovum computatrum inscriptionem non habet, itaque omnibus clamat: «Estne servitor DHCP?» Hoc est **broadcast**, et itineratrum numquam broadcast transmittit. Ergo quodque rete servitore DHCP suo egeret. Aut itineratrum adiuvat. **Relay DHCP**, quem Cisco **IP helper** vocat, clamorem audit et eum ut epistulam communem ad servitorem in altero reti portat. Epistula dicit ex quo reti clamor venerit, et sic servitor rectum ambitum eligit.\n\nErgo si novum VLAN nullas inscriptiones accipit, quamquam ambitus perfectus est, roga: habetne itineratrum helper?\n\n## IPv6 solum id potest\n\nCum **SLAAC** (stateless address autoconfiguration) itineratrum nuntiat: «Hoc rete 2001:db8:30::/64 vocatur.» Machina alteram partem fingit, probat neminem alium eam habere, et perfecit. Nullus servitor, nullus index. Et nullus index tibi quoque, si scire vis quis fuerit."
 },
 "n-relay": {
  "title": "Clamor quem nemo audit",
  "body": "Camerae nunc rete suum habent, `10.20.30.0/24`, cum porta `10.20.30.1`. Sed nullas inscriptiones accipiunt. Servitor DHCP `DC01` in alio reti stat, et de hoc numquam audivit.\n\nDuae res desunt. **In servitore**: ambitus, cum serie et porta ut optione. Tene primas decem inscriptiones seriei liberas cum exclusione, quia opifex machinis scribentibus fixas dare vult.\n\n**In itineratro**: helper. `ip helper-address 10.20.0.10` in interfacie stat ubi **clamatur**, ergo in `Gi0/0.30`, et servitorem nominat. Homines eum libenter in altera parte ponunt, et ibi neminem adiuvat.",
  "task": "In `DC01` crea ambitum `Cameras` a `10.20.30.50` ad `10.20.30.99` cum larva `255.255.255.0`, exclude `.50` ad `.59`, et pone itineratrum `10.20.30.1`. In `RTR-HQ` pone helper `10.20.0.10` in `Gi0/0.30`, et serva.",
  "key": "Helper stat ubi clamatur.",
  "linux": "`dhcrelay -4 -i eth0.30 10.20.0.10`",
  "anatomy": [
   "series",
   "et quod liberum manet",
   "porta",
   "porta clamores ad hunc servitorem"
  ]
 },
 "n-dns-time": {
  "title": "Nomina et tempus accuratum",
  "body": "DNS ex duobus cursibus nosti. Ecce tabellae pro examine uno loco:\n\n| Tabella | Quaestioni respondet | Exemplum |\n| --- | --- | --- |\n| A | nomen ad inscriptionem IPv4 | web01 est 10.20.0.30 |\n| AAAA | nomen ad inscriptionem IPv6 | web01 est 2001:db8::30 |\n| CNAME | aliud nomen pro nomine | portal est web01 |\n| MX | quis epistulas accipit? | mail, praelatio 10 |\n| TXT | textus liber, saepe ad aliquid probandum | v=spf1 mx -all |\n| NS | qui servitores hanc zonam noverunt? | dc01, dc02 |\n| PTR | inscriptio ad nomen, retro | 10.20.0.30 est web01 |\n\nZona **prorsa** (forward) nomina in inscriptiones vertit, zona **inversa** (reverse) inscriptiones in nomina. Servitor **primarius** zonam tenet et eam mutare potest. **Secundarius** exemplar habet quod solum legere potest. Responsum **auctoritativum** a servitore venit qui ipse zonam tenet. **Non auctoritativum** ab aliquo venit qui rogavit et meminit. Et servitor **recursivus** quaestionem tuam accipit, per totum mundum pro te currit, et cum responso redit.\n\n**Fasciculus hosts** his omnibus vetustior est. Omne computatrum eum adhuc primum legit, et fere unum ex decem aenigmatibus DNS explicat.\n\n## DNS cum sigillo, et DNS in involucro\n\nHaec tria facile confunduntur. **DNSSEC** *subscriptio* est: probare potes neminem responsum mutavisse. Omnes id adhuc legere possunt. **DNS over HTTPS** (DoH) et **DNS over TLS** (DoT) *involucrum* sunt: nemo in via id legere potest. DoH portu 443 utitur, et ut quaevis pagina interretialis videtur. DoT portu 853 utitur, et agnosci et obstrui potest.\n\n## Tempus\n\nSi horologia differunt, diaria nihil valent, testimonia deficiunt, et in dominio nemo inire potest. **NTP** ea coniungit, ad paucas millesimas momenti. **Stratum** dicit quam longe quis a vero horologio absit: 1 iuxta id stat. **PTP** multo subtilius est, infra millionesimam partem momenti, pro mercatibus argentariis, retibus electricis, officinis televisionis. **NTS** protocollo NTP subscriptionem dat, ne quis tibi falsum tempus mittere possit. Nam qui horologium tuum retro vertere potest testimonium exspiratum iterum validum facere potest."
 },
 "n-records": {
  "title": "Tres quaestiones ad librum telephonicum",
  "body": "Emptor dicit epistulas vestras in folium spam pervenire. Antequam quemquam vocas, inspice quid dominium tuum mundo narret. `Resolve-DnsName` quodvis genus tabellae rogat cum `-Type`, et `nslookup -type=txt` idem facit.\n\nTabella **TXT** cum `v=spf1` enumerat quis epistulas pro dominio tuo mittere possit. Tabella **MX** dicit quis eas accipiat. Et tabella **PTR** inscriptionem iterum in nomen vertit: simpliciter roga de inscriptione pro nomine. Servitores epistularum libenter probant num duae viae conveniant.",
  "task": "Scribe tres versus in `C:\\Reports\\dns.txt`: `Mail: <the server that receives mail>` (servitor qui epistulas accipit), `Sender: <the address that may send, from the SPF text>` (inscriptio quae mittere potest, ex textu SPF), et `Name: <which name belongs to 10.20.0.11>` (quod nomen ad 10.20.0.11 pertineat).",
  "key": "TXT probat, MX accipit, PTR retro it.",
  "linux": "`dig harborpine.example TXT` et `dig -x 10.20.0.11`",
  "anatomy": [
   "de dominio nostro",
   "textus liberi",
   "retro, ab inscriptione ad nomen"
  ]
 },
 "n-records-match": {
  "title": "Quae tabella, quod verbum?",
  "body": "DHCP, DNS, tempus, omnia mixta, ut in examine.",
  "key": "DNSSEC sigillum est, DoH involucrum.",
  "ask": "Verbum",
  "rows": [
   [
    "Quo epistulae dominii nostri eunt?",
    "MX"
   ],
   [
    "Quod nomen ad hanc inscriptionem pertinet?",
    "PTR"
   ],
   [
    "Quam inscriptionem novi protocolli hoc nomen habet?",
    "AAAA"
   ],
   [
    "Nemo responsum in via mutare debet",
    "DNSSEC"
   ],
   [
    "Nemo quaestionem in via legere debet, per portum 443",
    "DoH"
   ],
   [
    "Horologia quae ad millionesimam momenti conveniunt",
    "PTP"
   ],
   [
    "Subscriptio pro tempore",
    "NTS"
   ],
   [
    "Servitor DHCP in alio reti est",
    "Relay"
   ],
   [
    "Hoc impressorium semper eandem inscriptionem accipit",
    "Reservatio"
   ],
   [
    "Inscriptio IPv6 sine ullo servitore",
    "SLAAC"
   ]
  ]
 },
 "n-access": {
  "title": "Viae in aedificium",
  "body": "Domi sedes, et itineratrum in armario 200 milia passuum abest. Quomodo ad id pervenis? Et quomodo ad id pervenis cum hoc ipsum itineratrum fractum est?\n\n## VPN\n\n- **Site-to-site**: duo officia, semper coniuncta. Homines nihil animadvertunt, itineratra inter se id faciunt.\n- **Client-to-site**: unus homo cum programmate in computatro portatili.\n- **Clientless** (sine cliente): unus homo nihil nisi navigatrum habens. Bonum pro computatro alieno, et ad id finitum quod pagina interretialis facere potest.\n\nIn **cuniculo diviso** (split tunnel) sola data societatis per VPN eunt, et pellicula recta in interrete. Celer, sed societas cetera non videt. In **cuniculo pleno** (full tunnel) omnia per societatem eunt. Tutior, tardior, et linea societatis pelliculam solvit.\n\n## Ad machinam\n\n- **SSH**: textus, occultatus. Via tua solita.\n- **GUI**: pagina interretialis, eis qui libenter premunt, et muris igneis cum mille regulis.\n- **API**: programmatibus. Scriptum non premit.\n- **Consola**: funis recta in machinam. Operatur etiam cum nihil aliud operatur, quia nullo reti eget.\n\n## Ianitor\n\n**Jump box** (aut jump host) unum computatrum est, bene munitum, per quod omnis administrator ire debet. Machinae solum ab eo conexiones accipiunt. Sic una ianua custodienda est, et unus locus ubi omnia in diario scribuntur. `ADM01` jump box huius societatis est.\n\n## Altera via\n\n**In-band**: rete per ipsum rete administras. Commodum, et tum ipsum finitur cum maxime eo eges. **Out-of-band**: via separata, exempli gratia servitor consolarum cum modem cellulari. Singulis mensibus paulum constat. Eo die quo te ipsum uno falso versu exclusisti, tibi iter 200 milium passuum servat."
 },
 "n-access-match": {
  "title": "Qua via intro?",
  "body": "Cuique condicioni una via optime convenit.",
  "key": "In-band tum ipsum finitur cum eo eges.",
  "ask": "Via intro",
  "rows": [
   [
    "Filia et sedes principalis, die noctuque coniunctae",
    "VPN site-to-site"
   ],
   [
    "Consultrix cum computatro alieno, et solo navigatro",
    "VPN sine cliente"
   ],
   [
    "Omnia data computatri portatilis per murum igneum nostrum ire debent",
    "Cuniculus plenus"
   ],
   [
    "Colloquium per cameram per societatem ire non debet",
    "Cuniculus divisus"
   ],
   [
    "Itineratrum in nulla inscriptione iam respondet, et iuxta id stas",
    "Funis consolae"
   ],
   [
    "Scriptum 300 machinas de versione rogat",
    "API"
   ],
   [
    "Omnes administratores per unum computatrum custoditum ire debent",
    "Jump box"
   ],
   [
    "Modem cellulare pro die quo linea principalis mortua est",
    "Administratio out-of-band"
   ]
  ]
 },
 "n6-check": {
  "title": "Probatio scientiae: ministeria et viae intro",
  "q": [
   [
    "Novum VLAN nullas inscriptiones accipit. Servitor DHCP in alio reti est, et ambitus eius rectus est. Quid deest?",
    [
     "Relay in itineratro",
     "Reservatio pro itineratro",
     "Alter ambitus pro servitore",
     "Longius tempus conductionis"
    ],
    "Broadcast itineratrum non transit."
   ],
   [
    "Ubi IP helper constituis?",
    [
     "In interfacie ad clientes",
     "In interfacie ad servitorem",
     "In ipso servitore DHCP",
     "In omni cliente eius VLAN"
    ],
    "Helper stat ubi clamatur."
   ],
   [
    "Rete hospitum 250 inscriptiones habet, et cotidie mille homines praetereunt. Quid primum mutas?",
    [
     "Tempus conductionis brevius facere",
     "Tempus conductionis longius facere",
     "Optionem DNS delere",
     "Reservationem cuique addere"
    ],
    "Qui abierunt inscriptionem suam mox reddere debent."
   ],
   [
    "Quomodo machina inscriptionem IPv6 cum SLAAC accipit?",
    [
     "Itineratrum rete nuntiat, machina cetera addit",
     "Servitor inscriptionem liberam eligit et scribit",
     "Administrator inscriptionem in machinam scribit",
     "Servitor DNS inscriptionem ex nomine ducit"
    ],
    "Sine servitore, et sine indice."
   ],
   [
    "Decem inscriptiones in medio ambitu machinarum cum inscriptionibus fixis sunt. Quid constituis?",
    [
     "Exclusionem",
     "Relay",
     "Superambitum",
     "Tabellam PTR"
    ],
    "Servitor eas non tangit."
   ],
   [
    "Quae tabella 10.20.0.30 iterum in nomen vertit?",
    [
     "PTR",
     "CNAME",
     "TXT",
     "NS"
    ],
    "In zona inversa habitat."
   ],
   [
    "nslookup dicit «Non-authoritative answer». Quid significat?",
    [
     "Responsum ex memoria venit",
     "Responsum probabiliter falsum est",
     "Servitori respondere non licet",
     "Nomen nullam omnino inscriptionem habet"
    ],
    "Aliquis antea rogavit, et servitor meminit."
   ],
   [
    "Contra quid DNSSEC tuetur?",
    [
     "Responsum mutatum",
     "Lectorem curiosum",
     "Servitorem DNS tardum",
     "Dominium exspiratum"
    ],
    "Sigillum est, non involucrum."
   ],
   [
    "DNS occultatum in officio obstruere vis. Cur DoT facilius obstruitur quam DoH?",
    [
     "Portum suum habet, 853",
     "Nullam omnino occultationem habet",
     "Solum cum IPv6 operatur",
     "Semper aditu eget"
    ],
    "DoH ut quaevis pagina in 443 videtur."
   ],
   [
    "Societas electrica horologiis eget quae minus quam microsecundo differant. Quod protocollum?",
    [
     "PTP",
     "NTP",
     "NTS",
     "SNTP"
    ],
    "NTP millesimas momenti attingit."
   ],
   [
    "Epistulae ex dominio tuo ut spam tractantur. Quae tabella enumerat quis mittere possit?",
    [
     "TXT",
     "MX",
     "PTR",
     "AAAA"
    ],
    "Textus SPF. MX dicit quis accipiat."
   ],
   [
    "Computatrum portatile domi sola data societatis per VPN mittit. Quomodo hoc vocatur?",
    [
     "Cuniculus divisus (split tunnel)",
     "Cuniculus plenus (full tunnel)",
     "Cuniculus sine cliente",
     "Cuniculus site-to-site"
    ],
    "Cetera recta in interrete eunt."
   ],
   [
    "Murum igneum mutavisti, et nunc nulla conexio retis ad eum succedit. Quid adhuc operatur?",
    [
     "Portus consolae",
     "Sessio SSH",
     "Interfacies interretialis",
     "API"
    ],
    "Nullo reti eget."
   ],
   [
    "Cur societates jump box utuntur?",
    [
     "Una ianua custodita, et unus locus diarii",
     "Conexiones multo celeriores facit",
     "Tesseras secretas machinarum substituit",
     "Operatur cum rete iacet"
    ],
    "Machinae neminem alium accipiunt."
   ],
   [
    "Quod commodum administratio out-of-band habet?",
    [
     "Operatur cum rete principale iacet",
     "Vilior est quam via solita",
     "Neque aditu neque tessera secreta eget",
     "Rete principale celerius facit"
    ],
    "In-band tum ipsum finitur cum eo eges."
   ]
  ]
 }
};
