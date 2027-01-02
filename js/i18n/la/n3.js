/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n3, la. The fields are explained at fill() in js/i18n.js.
export default {
 "n-routing": {
  "title": "Quomodo itineratrum eligat",
  "body": "Itineratrum custos viarum cum brevissima memoria est. Inscriptionem metae fasciculi inspicit, tabulam suam inspicit, fasciculum ad proximum compitum mittit, et eum obliviscitur. Omnia igitur ex tabula pendent. Unde venit?\n\n**Itineratio statica**: homo vias scribit. Nihil improvisum accidit, et nihil se ipsum reparat. Recta pro parvo reti, et pro una via foras in interrete.\n\n**Itineratio dynamica**: itineratra inter se loquuntur, et novam viam inveniunt cum linea rumpitur.\n\n- **OSPF**: intra societatem, pro itineratris omnium fabricatorum. Omne itineratrum totam chartam novit, et optimam viam ex celeritate linearum computat.\n- **EIGRP**: etiam intra societatem, a Cisco. Celer, et plerumque ubi omnia a Cisco sunt invenitur.\n- **BGP**: inter societates et praebitores. Interrete continet. Non viam celerrimam rogat, sed eam quam pacta sinunt.\n\n## Tres quaestiones, hoc ordine\n\nPlura scripta uni inscriptioni convenire possunt. Itineratrum sic decernit:\n\n- **1. Praefixum longissimum.** Signum accuratius vincit. Pro 10.22.10.5 scriptum `10.22.10.0/24` vincit scriptum `10.0.0.0/8`, quidquid aliud dicit. **Via praefinita**, `0.0.0.0/0`, omnium minime accurata est, et ideo ultima spes.\n- **2. Distantia administrativa.** Pro eodem reti, cui magis credis? Parvus numerus vincit. Recta coniunctum 0, staticum 1, BGP extrinsecus 20, EIGRP 90, OSPF 110.\n- **3. Metrica.** Si idem protocollum duas vias novit, vilior vincit.\n\nHomines haec in examine miscent quia a secunda quaestione incipiunt. Semper a longitudine incipe.\n\n## Quomodo eam legas\n\n`show ip route` tabulam enumerat. Littera in fronte fontem tibi dicit: **C** coniunctum, **S** staticum, **O** OSPF, **D** EIGRP, **B** BGP. In uncis `[110/2]` distantia administrativa et metrica stant. Et `Gateway of last resort` via est omnibus quae in indice non sunt. Si «not set» dicit, interrete hic finitur."
 },
 "n-route-add": {
  "title": "Index viae deest",
  "body": "Turma retis novum itineratrum in pegmate posuit, `RTR-HQ`. Nondum data portat, et hoc luxuria est: in eo discere licet. Ad id pervenis ut ad commutatrum, cum `ssh netadmin@RTR-HQ`.\n\nFiliam attingere potest, quia hanc viam a vicino suo per OSPF didicit. Sed clientes in sede principali, `10.20.10.0/24`, non novit. Itaque fasciculos eorum in interrete mittit, ultimum refugium suum, et ibi nemo id curat. Index viae deficiens non significat «nulla via». Significat **falsam viam**.\n\n`ip route` indicem viae scribit: rete, personam eius, et proximum itineratrum in via. Proximum itineratrum meta non est. Proximum compitum est.",
  "task": "In `RTR-HQ` tabulam itinerum inspice, et mitte ping ad `10.20.10.14`. Adde viam staticam ad `10.20.10.0/24` per `10.20.0.1`. Iterum mitte ping donec respondeat, serva cum `write memory`, et abi.",
  "key": "Nullum scriptum significat: via praefinita id capit.",
  "linux": "`ip route add 10.20.10.0/24 via 10.20.0.1`",
  "anatomy": [
   "indicem viae scribere",
   "ad hoc rete",
   "cum hac persona",
   "deinde hoc itineratrum roga"
  ]
 },
 "n-ad-match": {
  "title": "Quam viam fasciculus capit?",
  "body": "Itineratrum quattuor vias novit. **A**: `10.0.0.0/8`, statica. **B**: `10.22.0.0/16`, OSPF, metrica 20. **C**: `10.22.10.0/24`, OSPF, metrica 300. **D**: `0.0.0.0/0`, statica. Quo quemque fasciculum mittit?",
  "key": "Longitudo, deinde fiducia, deinde pretium.",
  "ask": "Scriptum",
  "rows": [
   [
    "Ad 10.22.10.9",
    "C, signum accuratissimum vincit"
   ],
   [
    "Ad 10.22.50.9",
    "B, /16 longissimum est quod convenit"
   ],
   [
    "Ad 10.99.1.1",
    "A, solum /8 convenit"
   ],
   [
    "Ad 198.51.100.7",
    "D, nihil aliud convenit"
   ],
   [
    "Ad 10.22.10.9, dum vicinus viae C mortuus est",
    "B, quia C ex tabula abiit"
   ]
  ],
  "after": "Pro primo fasciculo scriptum C pessimam metricam omnium habet, et tamen vincit. Metrica solum rogatur cum duo scripta eandem longitudinem et eundem fontem habent."
 },
 "n-nat": {
  "title": "Una inscriptio omnibus",
  "body": "Officium tuum 200 computatra et unam inscriptionem publicam habet. Itaque itineratrum in margine aliquid facit quod anno 1981 nemo cogitavit: alium mittentem in omni epistula scribit. Hoc est **NAT**, translatio inscriptionum retis.\n\nIn forma simplici una inscriptio interna unam externam accipit. Forma quam omnes domi habent est **PAT**, translatio inscriptionum per portus: omnes **unam** inscriptionem communicant, et itineratrum eos per portum discernit. In libello eius scriptum est: portus 1024 navigatrum Mariae est, portus 1025 impressorium domini Novak. Cum responsum venit, quaerit cuius sit. Cisco hoc **overload** vocat, neque significat quidquam nimis oneratum esse.\n\nConsequentia quae tirones miratur: extrinsecus nemo colloquium cum computatro intus incipere potest, quia in libello nihil scriptum est. Hoc te paulum tuetur. Murus igneus non est, neque in locum eius succedit.\n\n## Porta quae non moritur\n\nOmne computatrum exacte unam portam praefinitam novit. Si hoc itineratrum moritur, alterum in armario inutile est, quia nemo id novit. **FHRP** (protocollum redundantiae primi saltus, exempli gratia HSRP aut VRRP) hoc solvit: duo itineratra tertiam inscriptionem communicant quae neutrius est, **IP virtualem** (VIP). Computatra VIP utuntur. Unum itineratrum pro ea respondet, alterum audit num collega adhuc spiret. Si non, paucis momentis succedit.\n\n## Unus funis, multa retia\n\nItineratrum paucos portus habet, et tu multa VLAN. Cum **subinterfaciebus** (subinterfaces) unum portum in plures secas: `Gi0/0.30` ad VLAN 30 pertinet, et inscriptionem suam habet. Funis omnia VLAN cum titulis eorum portat, ut truncus (trunk). Homines hoc «router on a stick» (itineratrum in baculo) vocant, et cum semel id pinxisti, scis cur."
 },
 "n-stick": {
  "title": "Rete cameris",
  "body": "Camerae in eodem reti stant ac computatra officii. Camera programma a fabricatore habet de quo numquam audivisti, et ultima renovatio eius anno 2021 fuit. Conclave suum accipit: VLAN 30, cum reti `10.20.30.0/24`.\n\nDuabus rebus eges. In **commutatro** `SW-CORE`: VLAN exsistit, nomen habet, et portus camerae ad id pertinet. In **itineratro** `RTR-HQ`: **subinterfacies** `Gi0/0.30` cum titulo 30 et inscriptione quae porta camerarum erit.\n\nIn itineratro ordo refert: primum `encapsulation dot1Q 30`, et deinde inscriptio. Inverso ordine recusat, quia subinterfacies sine titulo nescit cuius sit.",
  "task": "In `SW-CORE` crea VLAN 30 cum nomine `CAMERAS`, pone portum `Gi1/0/10` in id, et serva. In `RTR-HQ` crea `Gi0/0.30` cum titulo 30 et inscriptione `10.20.30.1/24`, proba cum `show ip interface brief`, et serva.",
  "key": "Primum titulus, deinde inscriptio.",
  "linux": "`ip link add link eth0 name eth0.30 type vlan id 30`",
  "anatomy": [
   "pars portus",
   "pro tabellis cum hoc titulo",
   "porta huius retis"
  ]
 },
 "n-pat": {
  "title": "Omnes per unam ianuam",
  "body": "`RTR-HQ` lineam in interrete habet, `Gi0/2`, cum inscriptione publica `203.0.113.10`. Nunc servitores et clientes per eam exire debent, omnes cum hac una inscriptione. Hoc est PAT, et tribus sententiis eget.\n\n**Quis** transferri potest? Index accessus id dicit: `access-list 1 permit 10.20.0.0 0.0.255.255`. Secundus numerus est **persona inversa** (wildcard mask), persona extrorsum versa: 0 significat «aequale esse debet», 255 significat «nihil curo».\n\n**Ubi** est intus, et ubi est foris? `ip nat inside` in portu ad societatem, `ip nat outside` in eo ad interrete. Si unum eorum oblivisceris, nihil fit, et nullus nuntius tibi dicit. **Quid** faciendum est? `ip nat inside source list 1 interface Gi0/2 overload`: omnes in indice 1 inscriptionem huius portus accipiunt, et multi simul.",
  "task": "Constitue PAT in `RTR-HQ`: index 1 `10.20.0.0/16` permittit, `Gi0/0` intus est, `Gi0/2` foris est, et omnes cum inscriptione `Gi0/2` exeunt. Inspice `show ip nat translations`, et serva.",
  "key": "Quis, ubi, quid. Et unus portus pro quaque parte.",
  "linux": "`nft add rule nat postrouting oif eth2 masquerade`",
  "anatomy": [
   "quis",
   "ubi",
   "transfer eos qui in indice sunt",
   "omnes ad hanc unam inscriptionem"
  ]
 },
 "n-vip": {
  "title": "Inscriptio quae neminis est",
  "body": "Alterum itineratrum, `10.20.0.252`, iuxta `RTR-HQ` stat et iam exspectat. Nunc duo inscriptionem `10.20.0.254` communicare debent. Computatra hac ut porta utentur, et mortem utriusque itineratri superabit.\n\nIn Cisco hoc HSRP est, et mandatum est `standby`. `standby 1 ip 10.20.0.254` inscriptionem communem gregis 1 nominat. `standby 1 priority 110` dicit quantum hoc itineratrum dux esse velit: vicinus 100 habet, et maior numerus vincit.\n\nEt deinde parvum verbum quod homines obliviscuntur: `standby 1 preempt`. Sine eo itineratrum quod afuit, cum redit, comiter in secundo ordine manet, etiam cum maiore prioritate. Cum eo locum suum iterum capit.",
  "task": "Constitue gregem HSRP 1 in `Gi0/0` itineratri `RTR-HQ`: inscriptio virtualis `10.20.0.254`, prioritas 110, cum preempt. `show standby brief` dicere debet hoc itineratrum Active esse. Serva.",
  "key": "Clientes VIP noverunt, et numquam itineratra.",
  "linux": "`keepalived` id cum VRRP facit, norma aperta eiusdem consilii.",
  "anatomy": [
   "inscriptio communis",
   "magis id volo quam alterum",
   "et id recipio"
  ]
 },
 "n-switching": {
  "title": "Quid commutatrum in capite teneat",
  "body": "Iam cum commutatro locutus es. Ecce quid totum diem cogitet, verbis examinis.\n\n**VLAN.** Index omnium VLAN est **repositorium VLAN**. Numerus qui in eo non est non exsistit, etiam si portus ad eum pertinet. **Portus accessus** ad unum VLAN pertinet. **Truncus** (trunk) multa portat, et quaeque tabella parvum titulum cum numero suo accipit. Titulus norma **802.1Q** est. Unum VLAN sine titulo iter facit: **VLAN nativum**. In utroque fine idem esse debet. Alioquin tabellae ex uno reti tacite in alio adveniunt, et hoc unum ex mirissimis vitiis est quae umquam videbis.\n\n**Telephonum in mensa.** Unum foramen, duae machinae: telephonum, et computatrum in id insertum. Portus VLAN datorum et **VLAN vocis** accipit. Telephonum numerum suum a commutatro discit, et colloquia eius viam suam accipiunt.\n\n**Inscriptio pro VLAN.** Portus commutatri inscriptionem IP non habet. Sed **interfacies virtualis commutatri** (SVI) unam habet. `interface vlan 99` cum inscriptione via est ad ipsum commutatrum. In commutatro strati 3 SVI portae retium sunt, et nullo itineratro inter ea opus est.\n\n**Duo funes pro uno munere.** **Aggregatio nexuum** plures lineas in unam colligat. LACP protocollum est quo ambae partes consentiunt. Celeritatem lucraris, et si una linea rumpitur, ceterae pergunt. Omnia membra easdem omnino optiones habere debent, aut dissimile suspenditur.\n\n**Celeritas et duplex.** Relinque utramque partem automatice. Si una pars ad full duplex fixa est et altera coniectat, half coniectat. Tum linea operatur, et pessima est.\n\n## Arbor\n\nDuae lineae inter duo commutatra, sine fasce, circulus sunt. Broadcast in eo in aeternum circumit, in omni circuitu duplicatur, et post pauca momenta totum aedificium mortuum est. **Spanning tree** hoc prohibet. Commutatra ducem eligunt, **pontem radicalem** (root bridge), et omnem lineam obstruunt quae circulum clauderet. Si linea activa rumpitur, obstructa expergiscitur. Dux est commutatrum cum **minima** prioritate, et si omnia eandem habent, cum minima inscriptione MAC. Hoc plerumque vetustissimum commutatrum in aedificio est, ergo ipse ducem elige.\n\n**Magnitudo.** Tabella usque ad 1500 octetos portat, **MTU**. **Tabellae jumbo** fere 9000 portant, et retia repositorii celeriora faciunt. Sed solum si omnis singula machina in via id potest. Una quae non potest sufficit, et tum parvi fasciculi transeunt et magni evanescunt."
 },
 "n-root": {
  "title": "Quis hic dux est?",
  "body": "`SW-CORE` novum et celere est, et in medio stat. Sed dux spanning tree est `SW-OLD`, commutatrum ex conclavi postico quod pulvis vivum tenet. Nemo id decrevit. Omnia prioritatem 32768 habent, et tum minima inscriptio MAC vincit. Veteres machinae inscriptiones MAC parvas habent.\n\n`show spanning-tree vlan 10` tibi dicit quis sit. Si `This bridge is the root` legis, commutatrum est in quo es. Alioquin **portum radicalem** (root port) vides, viam ad ducem. Et inspice ultimum versum: unus ex duobus funibus ad `SW-OLD` est `Altn BLK`, obstructus. Hoc vitium non est. Arbor munus suum facit.\n\n`spanning-tree vlan 10 root primary` prioritatem ponit quae satis parva est ut vincat. Numerum quoque dare potes, sed solum gradibus 4096.",
  "task": "In `SW-CORE` reperi quis radix VLAN 10 sit. Fac `SW-CORE` radicem pro VLAN 10 **et** 20, proba, et serva.",
  "key": "Minimus numerus vincit. Si non eligis, vetustissimum vincit.",
  "linux": "`bridge link show` et `ip link set br0 type bridge priority 24576`.",
  "anatomy": [
   "quis dux est?",
   "pro hoc VLAN",
   "ego esse volo"
  ]
 },
 "n-lag": {
  "title": "Duo funes, una linea",
  "body": "Unus ex duobus funibus ad `SW-OLD` nihil facit, quia spanning tree eum obstruit. Duas lineas solvisti et una uteris. Si eas colligas, arbor **unam** lineam videt, nihil habet quod obstruat, et ambae data portant.\n\nIn quoque portu `channel-group 1 mode active` gregi 1 se adiungit et LACP loquitur. Altera pars iam parata est et exspectat. Deinde `show etherchannel summary` veritatem parvis litteris monstrat: `SU` post fascem significat in usu, `P` post portum significat eum partem eius esse, et parva `s` significat **suspensum**: hic portus alias optiones habet quam ceteri, et foris stat.",
  "task": "Colliga `Gi1/0/23` et `Gi1/0/24` in `SW-CORE` ad gregem 1 cum LACP. Ambo litteram `P` in `show etherchannel summary` habere debent. Serva.",
  "key": "Eaedem optiones in omnibus membris, aut unum foris manet.",
  "linux": "Bond cum `mode=802.3ad`.",
  "anatomy": [
   "primus funis",
   "ad fascem 1 pertinet",
   "et cum LACP agit"
  ]
 },
 "n-voice": {
  "title": "Telephonum et computatrum post id",
  "body": "In receptione telephonum portui `Gi1/0/9` coniunctum est, et computatrum in telephonum insertum. Nunc ambo in VLAN 10 habitant. Cum aliquis magnum aliquid petit, is qui vocat automatum audit.\n\n`switchport voice vlan 40` telephono rete suum in eodem fune dat. Computatrum in VLAN 10 manet et nihil animadvertit. VLAN 40 prius exsistere debet, aut telephonum viam habet quae nusquam ducit.\n\nDum hic es, inspice `show interfaces trunk`. In truncis ad alias machinas omnia VLAN permissa sunt, et VLAN nativum est 1. Haec optio fabricae est, et in capite de impetibus videbis cur bona non sit.",
  "task": "In `SW-CORE` crea VLAN 40 cum nomine `VOICE`. Da portui `Gi1/0/9` VLAN vocis 40, et relinque VLAN datorum eius in 10. Proba cum `show running-config interface Gi1/0/9`, et serva.",
  "key": "Unum foramen, duae viae.",
  "linux": "LLDP-MED telephono VLAN suum dicit. `lldpcli` id monstrare potest.",
  "anatomy": [
   "VLAN exsistere debet",
   "pro computatro, ut antea",
   "pro telephono, cum titulo"
  ]
 },
 "n-mtu": {
  "title": "Parvi transeunt, magni evanescunt",
  "body": "Ex filia nuntiant: «Pagina aperitur, et deinde alba manet.» Ping operatur. DNS operatur. Parva transeunt, et magna evanescunt. Quotiescumque hoc audis, cogita **MTU**.\n\nLinea ad filiam per cuniculum currit. Cuniculus involucrum suum circum omnem fasciculum ponit, ergo minus spatii contentis relinquitur. Alicubi fasciculus iam non convenit.\n\nMetiri potes. `ping -f` vetat fasciculum in partes secari, et `-l` magnitudinem contentorum ponit. Adde 28 octetos pro duobus capitibus, et magnitudinem fasciculi habes: ping cum 1472 plenus fasciculus 1500 est. Descende donec transeat.",
  "task": "Inveni maxima contenta quae `BR2-WS07` adhuc attingunt cum `ping -f -l`. Scribe MTU inde ortam (contenta plus 28) in `C:\\Reports\\mtu.txt`.",
  "key": "Contenta plus 28 fasciculus est.",
  "linux": "`ping -M do -s 1472 br2-ws07`",
  "anatomy": [
   "noli eum in partes secare",
   "1472 octeti contentorum, plus 28 sunt 1500",
   "ex altera parte cuniculi"
  ]
 },
 "n3-check": {
  "title": "Probatio scientiae: itineratra et commutatra",
  "q": [
   [
    "Itineratrum scripta habet pro 10.0.0.0/8 (statica) et 10.5.5.0/24 (OSPF). Quo fasciculum pro 10.5.5.9 mittit?",
    [
     "Ad proximum saltum /24",
     "Ad proximum saltum /8",
     "Ad ambos alternis",
     "Ad portam praefinitam"
    ],
    "Praefixum longissimum ante fiduciam rogatur."
   ],
   [
    "Idem rete ex OSPF et ex via statica notum est. Quae in tabulam venit?",
    [
     "Via statica",
     "Via OSPF",
     "Ambae",
     "Recentior"
    ],
    "Distantia administrativa: statica 1, OSPF 110."
   ],
   [
    "Quod protocollum itinerationis societates cum praebitoribus coniungit?",
    [
     "BGP",
     "OSPF",
     "EIGRP",
     "RSTP"
    ],
    "Interrete continet."
   ],
   [
    "«Gateway of last resort is not set.» Quae consequentia est?",
    [
     "Metae ignotae non attinguntur",
     "Itineratrum mox iterum incipit",
     "Retia coniuncta non attinguntur",
     "OSPF cum vicinis loqui desinit"
    ],
    "Sine via praefinita omnia quae in tabula non sunt abiciuntur."
   ],
   [
    "Quo PAT utitur ut computatra interna discernat?",
    [
     "Numero portus",
     "Inscriptione MAC",
     "Numero VLAN",
     "Valore TTL"
    ],
    "Una inscriptio, et libellus plenus portuum."
   ],
   [
    "Duo itineratra inscriptionem virtualem communicant qua omnes clientes ut porta utuntur. Quomodo hoc vocatur?",
    [
     "Protocollum redundantiae primi saltus",
     "Protocollum spanning tree",
     "Router on a stick",
     "Grex aggregationis nexuum"
    ],
    "HSRP et VRRP duo ex eis sunt."
   ],
   [
    "Itineratrum unum portum ad commutatrum habet, et inter quinque VLAN dirigere debet. Quid constituis?",
    [
     "Subinterfacies cum titulis 802.1Q",
     "Quinque vias staticas ad unum portum",
     "VLAN vocis in portu itineratri",
     "Quinque inscriptiones IP virtuales per HSRP"
    ],
    "Router on a stick."
   ],
   [
    "PAT constitutum est, index accessus rectus est, sed nulla translatio apparet. Quid PROBABILISSIME omissum est?",
    [
     "Portum ut internum aut externum notare",
     "Omni clienti inscriptionem publicam dare",
     "Omnes clientes in officio iterum incipere",
     "Portum 443 in clientibus aperire"
    ],
    "Sine ambabus partibus nihil transfertur, et nullus nuntius tibi dicit."
   ],
   [
    "VLAN nativum in duobus finibus trunci differt. Quid fit?",
    [
     "Tabellae in falsum VLAN perveniunt",
     "Truncus bis tardior fit",
     "Commutatrum tabellas sine titulo occultat",
     "Omnia VLAN novum numerum accipiunt"
    ],
    "Tabellae sine titulo in utraque parte ad diversa retia pertinent."
   ],
   [
    "Quid est SVI?",
    [
     "Interfacies IP alicuius VLAN in commutatro",
     "Funis inter duo commutatra virtualia",
     "Index omnium VLAN in commutatro",
     "Portus qui plura VLAN portat"
    ],
    "Switch virtual interface, ut interface vlan 99."
   ],
   [
    "Omnia commutatra prioritatem praefinitam habent. Quod pons radicalis fit?",
    [
     "Illud cum minima inscriptione MAC",
     "Illud cum maxima inscriptione MAC",
     "Illud cum plurimis portibus in usu",
     "Illud quod ultimum accensum est"
    ],
    "Et hoc plerumque vetustissimum est."
   ],
   [
    "Vis SW-CORE pontem radicalem fieri. Quid mutas?",
    [
     "Prioritatem pontis eius minuere",
     "Prioritatem pontis eius augere",
     "VLAN nativum eius minuere",
     "MTU eius ad 9000 augere"
    ],
    "Minimus valor vincit."
   ],
   [
    "Inter duo commutatra duo funes sunt, et unus tantum data portat. Ambobus uti vis. Quid facis?",
    [
     "Eos cum LACP colligare",
     "Spanning tree exstinguere",
     "Eos in duo VLAN ponere",
     "Ambos ad half duplex ponere"
    ],
    "Sine arbore circulum habes. Cum fasce nihil obstruendum est."
   ],
   [
    "Unus portus fascis statum «suspended» monstrat. Quae est causa PROBABILISSIMA?",
    [
     "Optiones eius a ceteris differunt",
     "Funis eius longior est quam ceteri",
     "Fascis plenam celeritatem attigit",
     "Portus nimiam vim electricam habet"
    ],
    "Omnia membra eisdem VLAN, eadem celeritate, eodem duplex egent."
   ],
   [
    "Telephonum et computatrum unum foramen parietis communicant. Quomodo data eorum separas?",
    [
     "Cum VLAN vocis in portu",
     "Cum altera porta praefinita",
     "Cum tabellis jumbo in portu",
     "Cum translatione inscriptionum per portus"
    ],
    "Telephonum tabellis suis titulum dat, et computatrum non dat."
   ],
   [
    "Ping ad locum operatur, sed magna quae petuntur haerent, et linea cuniculus VPN est. Quid suspicaris?",
    [
     "MTU",
     "TTL",
     "Cache DNS",
     "VLAN nativum"
    ],
    "Cuniculus spatio pro capite suo eget."
   ],
   [
    "Quid opus est antequam tabellas jumbo accendas?",
    [
     "Omnis machina in via eas sustinet",
     "Omnis cliens inscriptionem IP publicam habet",
     "Spanning tree prius exstinguitur",
     "Rete unum solum VLAN habet"
    ],
    "Una quae id non potest sufficit."
   ],
   [
    "Quae norma numerum VLAN in tabellam ponit?",
    [
     "802.1Q",
     "802.1X",
     "802.11h",
     "802.3af"
    ],
    "Q pro titulo, X pro aditu in portu."
   ],
   [
    "Quid persona inversa 0.0.0.255 in indice accessus significat?",
    [
     "Ultimus numerus quilibet esse potest",
     "Solum ultimus numerus comparatur",
     "Index pro una inscriptione valet",
     "Regula per 255 momenta valet"
    ],
    "Persona est extrorsum versa."
   ]
  ]
 }
};
