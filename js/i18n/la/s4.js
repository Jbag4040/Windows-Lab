/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s4, la. The fields are explained at fill() in js/i18n.js.
export default {
 "s4-layers": {
  "title": "A fune ad nomen",
  "body": "Vitium retis tabulatum habet in quo habitat. Si in falso tabulato quaeris, ingeniosissimus esse potes et tamen nihil invenire. Ambula igitur per aedificium ab imo ad summum, et noli machina scansoria uti.\n\n- **Tabulatum imum: funis et portus.** Ardetne lux? Estne portus commutatoris habilis, et in recto VLAN? Si hoc falsum est, nihil supra valere potest.\n- **Primum tabulatum: inscriptio.** Habetne machina inscriptionem ex recto reti, an unam quae a 169.254 incipit? Vivitne DHCP, et restantne ei inscriptiones?\n- **Secundum tabulatum: via.** Estne porta exitus? Ducitne via ad metam, **et ducitne retro**?\n- **Tertium tabulatum: ianua.** Auditne ministerium, et sinitne te murus ignifer intrare?\n- **Summum tabulatum: nomen.** Datne DNS rectum responsum, et creditne ei cliens?\n\nSententia «ducitne retro» minutum praeterea meretur, quia in arte retium saepissime oblivioni datur. Omne colloquium duabus viis eget. Perfectum fasciculum ad servitorem mittere potes, et servitor eum accipere, ei respondere, et responsum suum in vacuum mittere potest quia **eius** iter ad te falsum est. A latere tuo hoc prorsus ut mortuus servitor videtur. Cum machina ex uno reti attingi potest et ex altero non potest, inspice itinera **metae**.\n\nIn hoc capite in omnibus quinque tabulatis laboras, et e longinquo id facis. Hoc aliquid secum fert quod in charta scribere et quadro tuo affigere debes: **noli ramum secare in quo sedes.** Si inscriptionem, iter, murum igniferum, aut portum commutatoris mutas per quem coniunctus es, et erras, sola reparatio raeda est. Proba igitur ante, muta unam rem, et habe viam retro quae sine te valet."
 },
 "s4-records": {
  "title": "Scribe in librum telephonicum",
  "body": "Servitor DNS in moderatoribus dominii currit, et eum administras per cmdlets quae `DnsServer` continent. Quia in servitore non es, nomina eum semper: `-ComputerName DC01`. `Get-DnsServerResourceRecord -ZoneName harborpine.example` notas zonae nostrae enumerat.\n\nUtere nota **A** pro machina (nomen ad inscriptionem), et **CNAME** pro ministerio (nomen ad nomen). Discrimen die migrationis prodest. Si omnes usores `reports.harborpine.example` noverunt, CNAME quod ad WEB01 spectat, unum versum mutas cum ministerium migrat. Si omnes nomen servitoris noverunt, ducenta computatra mutas. Da ministeriis propria nomina, et serva nomina machinarum tibi ipsi.",
  "task": "Adde notam A `scale01` cum inscriptione `10.22.10.70`, et CNAME `reports` quod ad `WEB01.harborpine.example` spectat. Deinde proba utrumque per `Resolve-DnsName`.",
  "key": "Machinae notam A accipiunt. Ministeria CNAME accipiunt, ut migrare possint.",
  "linux": "Fasciculum zonae BIND mutares et numerum serialem augeres. Hic servitor utrumque facit.",
  "anatomy": [
   "nomen additum",
   "reports.harborpine.example",
   "re vera hanc machinam significat",
   "in hac zona, in hoc servitore"
  ]
 },
 "s4-move": {
  "title": "Migra inscriptionem sine lacrimis",
  "body": "`PRN01` proxima nocte ad novam inscriptionem `10.20.0.51` migravit. DNS adhuc `.50` dicit; itaque nemo imprimere potest. Notam corrigere facilis pars est: remove veterem, adde novam.\n\nAltera pars clientes sunt. Veteris responsi meminerunt donec **tempus vitae** eius (TTL) exactum est, hic 20 minuta. Pro uno usore impatienti memoriam celerem e longinquo vacuefacis: `Invoke-Command WS-033 { Clear-DnsClientCache }`. Pro tota societate peritus ante consulit. Pridie migrationis pone TTL notae quinque minuta. Ipso die totus mundus celeriter obliviscitur. Postea restitue.",
  "task": "Substitue notam A `PRN01` in DNS: `10.20.0.51` pro `10.20.0.50`. Vacuefac memoriam celerem DNS in `WS-033`, et proba `WS-033` nunc `PRN01` attingere.",
  "key": "Minue TTL pridie. Tum mundus in tempore obliviscitur.",
  "linux": "`dig +noall +answer prn01` reliquum TTL ostendit, quod te spectante decrescit.",
  "anatomy": [
   "dele",
   "notam A huius machinae",
   "ex zona nostra",
   "in hoc servitore, sine quaestione"
  ]
 },
 "s4-dhcp": {
  "title": "Quis in qua inscriptione habitat?",
  "body": "Servitor DHCP in `DC01` pro quoque reti clientium unum **ambitum** (scope) habet: seriem inscriptionum, larvam, portam exitus, tempus conductionis. `Get-DhcpServerv4Scope -ComputerName DC01` eos enumerat, `Get-DhcpServerv4Lease` ostendit quae machina quam inscriptionem habeat, et `Get-DhcpServerv4ScopeStatistics` quam pleni sint.\n\nQuaedam instrumenta eandem inscriptionem cotidie requirunt, exempli gratia machina impressoria. In ipsum instrumentum eam scribere potes, et tum haec scientia in cista cana in horreo habitat. Aut **reservationem** facis: instrumentum per DHCP ut solet rogat, et servitor inscriptionem MAC eius agnoscit et semper idem responsum dat. Tum consilium uno loco est, et is locus exemplar servatum habet.",
  "task": "Enumera ambitus et conductiones horrei (`10.22.10.0`). Machina titulorum `PRT-BR2` inscriptionem MAC `3c-2a-f4-22-60-01` habet: reserva ei `10.22.10.60`, cum nomine `PRT-BR2`.",
  "key": "Reservatio est inscriptio fixa quam aliquis iterum invenire potest.",
  "linux": "`host prt-br2 { hardware ethernet ...; fixed-address ...; }` in `dhcpd.conf`.",
  "anatomy": [
   "da semper eandem inscriptionem",
   "in ambitu horrei",
   "hanc",
   "instrumento cum hac inscriptione MAC"
  ]
 },
 "s4-switch": {
  "title": "Loquere cum commutatore",
  "body": "Commutator in horreo PowerShell non novit. Linguam loquitur quam pleraque instrumenta retis loquuntur, et eum per SSH attingis: `ssh netadmin@SW-BR2`. Promptus in `#` desinit. Omne verbum breviare potes dum unicum manet; `sh int status` igitur `show interfaces status` significat.\n\nQuattuor quaestiones te longe ferunt. `show interfaces status` portus enumerat: coniunctos an non, et in quo VLAN. `show mac address-table` ostendit quae inscriptio MAC in quo portu visa sit, et sic invenis **ubi** machina inserta sit. `show vlan brief` retia virtualia enumerat. `show running-config interface Gi1/0/7` ostendit quomodo unus portus compositus sit. Per `|` et `include` eligis: `show mac address-table | include 0a67`. Per `exit` abis.",
  "task": "Inveni ex `ADM01` inscriptionem MAC `BR2-WS07` (conductio eius in servitore DHCP eam novit). Deinde coniunge te cum `SW-BR2`, inveni portum cum hac inscriptione MAC, et inspice statum portuum. Relinque commutatorem, et scribe portum (exempli gratia `Gi1/0/5`) in `C:\\Reports\\port.txt`.",
  "key": "Ab inscriptione MAC ad portum: commutator scit ubi res vere sint.",
  "linux": "Hic quoque in Linux non es. Multi commutatores id intus habent, et bene celant.",
  "anatomy": [
   "coniunge te cum commutatore",
   "unum mandatum exsequere et redi"
  ]
 },
 "s4-vlan": {
  "title": "Muta portum",
  "body": "Ut aliquid in commutatore mutes, duos gradus descendis. `configure terminal` modum componendi aperit, et promptus fit `(config)#`. `interface Gi1/0/15` portum eligit, et promptus fit `(config-if)#`. Nunc `switchport access vlan 20` portum in VLAN machinarum impressoriarum et instrumentorum ponit. `shutdown` portum exstinguit, `no shutdown` iterum accendit.\n\n`end` te reducit. Et nunc pars quam omnes semel in vita obliviscuntur: mutatio in sola memoria commutatoris vivit. Perfecte valet usque ad proximum defectum electricitatis, et tum vetus compositio redit, eo die quo nemo tuae meminit. **`write memory` eam servat.** Contra, haec oblivio tibi prodesse potest. Si te ipsum mutatione non servata exclusisti, aliquis obturamentum extrahit, et omnia sunt ut antea.",
  "task": "Nova libra portui `Gi1/0/15` `SW-BR2` coniuncta est. Pone hunc portum in VLAN 20, proba per `show running-config interface Gi1/0/15`, et serva compositionem.",
  "key": "Sine write memory nulla memoria.",
  "linux": "Compositio currens et servata duae res sunt, ut in `iptables` et `iptables-save`.",
  "anatomy": [
   "aliquid mutare volo",
   "in hoc portu",
   "nunc ad VLAN 20 pertinet",
   "perfectum",
   "et memento"
  ]
 },
 "s4-route": {
  "title": "Via retro",
  "body": "Horreum servitorem fasciculorum attingere non potest, sed sedes princeps potest. Ex `BR2-WS07` `FS01` mortuus videtur. A mensa tua bene valet. Meministi primae paginae huius capitis: cum ex eo pendet **unde roges**, inspice itinera metae.\n\n`Invoke-Command FS01 { Get-NetRoute }` tabulam eius ostendit. Versus `0.0.0.0/0` omnia ignota ad portam exitus `10.20.0.1` mittit, et hoc horreo quoque rectum esset. Sed iter accuratius semper vincit, et aliquis unum addidit. `Remove-NetRoute` id delet. Iter perpetuum schedula glutinosa in servitore est: unum diem utile, et per annos oblitum.",
  "task": "Ostende difficultatem: proba portum 445 `FS01` **ex** `BR2-WS07`. Inspice itinera `FS01`, remove falsum pro horreo, et proba iterum ex `BR2-WS07`.",
  "key": "Hinc attingitur, illinc non? Meta viam retro nescit.",
  "linux": "`ip route get 10.22.10.107` tibi statim diceret quod iter vincat.",
  "anatomy": [
   "dele iter",
   "ad hanc metam",
   "sine quaestione, quia ibi nemo respondere potest"
  ]
 },
 "s4-capture": {
  "title": "Specta ipsos fasciculos",
  "body": "Cum duo contraria dicunt («nos mittimus», «nos nihil accipimus»), rogare desinis et lineam spectas. Windows instrumentum fasciculos scribendi iam continet: `pktmon`. Colum ponis, ne totum mundum scribas, deinde `pktmon start --capture`, exspectas difficultatem, `pktmon stop`, et scriptum in textum vertis per `pktmon etl2txt`. Per `etl2pcap` fasciculum ad Wireshark accipis.\n\nUnum tantum exemplar agnoscere debes: **dextrarum iunctionem** (handshake) quae omnem coniunctionem TCP aperit. Cliens `S` mittit (SYN: licetne?). Servitor `S.` respondet (SYN-ACK: ita, licet). Cliens per `.` confirmat (ACK). Si primum vides et deinde idem primum iterum iterumque, quaestio advenit et **nemo respondit**. Tum rete innocens est, et servitor, aut murus ignifer eius, tacet.",
  "task": "Horreum portam aperire non potest. In `WEB01` scribe portum 443 per `pktmon` et verte scriptum in `C:\\Windows\\Temp\\cap.txt`. Lege id: cuius quaestio responsum non accipit? Inveni regulam muri igniferi in `WEB01` quae id efficit, et remove eam.",
  "key": "S, S-punctum, punctum: colloquium. S, S, S: aliquis pulsat et nemo aperit.",
  "linux": "`tcpdump -ni eth0 port 443`. Signa eadem videntur, quia fasciculi iidem sunt.",
  "anatomy": [
   "solum portum 443",
   "scribe",
   "satis est",
   "et fac ut legi possit"
  ]
 },
 "s4-vpn": {
  "title": "Officium domi: VPN",
  "body": "VPN cuniculus est a computatro externo in rete societatis. Windows clientem iam continet, et `Add-VpnConnection` eum uno versu componit; non igitur undecim pulsus per telephonum explicare debes. `-TunnelType Ikev2` electio moderna est. Vita PPTP, quod multos iam annos fractum est.\n\nGravis electio est **cuniculus divisus** (split tunneling). Sine eo omnia per societatem eunt, etiam pellicula quam aliquis vesperi spectat. Cum `-SplitTunneling` solum quod ad societatem pertinet per cuniculum it, et dicere debes quid hoc sit: `Add-VpnConnectionRoute -DestinationPrefix 10.20.0.0/16`. Latitudinem servat, et significat computatrum simul cum societate et cum aperto interreti coniunctum esse. Haec quaestio collegis securitatis est, non commoditatis.",
  "task": "Crea coniunctionem VPN `Harborpine` ad `vpn.harborpine.example` cum IKEv2 et cuniculo diviso. Adde itinera pro `10.20.0.0/16` et `10.22.0.0/16`, et ostende coniunctionem.",
  "key": "Cuniculus divisus: sola societas per societatem it. Decerne id una cum securitate.",
  "linux": "Itinera sunt quod in WireGuard est `AllowedIPs`.",
  "anatomy": [
   "nova coniunctio",
   "ad hunc servitorem",
   "hoc protocollo",
   "et solum pro rebus societatis"
  ]
 },
 "s4-safe": {
  "title": "Muta rete sine raeda auxiliari",
  "body": "Vetus servitor DNS, `10.20.0.12`, exstinctus est, sed quidam servitores eum adhuc primum rogant. Omnis quaestio tum responsum exspectat quod numquam venit; itaque in his servitoribus omnia sine causa visibili tarda sunt. Omnes invenire et corrigere debes, e longinquo.\n\nOrdo mutationis tutae: **primum omnes roga**, nihil mutans. Serva veteres valores. Muta **unam** machinam et proba eam. Deinde ceteras. Quia optio ad DNS pertinet et non ad inscriptionem, coniunctionem non amittis. Si umquam inscriptionem aut murum igniferum machinae longinquae mutare debes, crea ibi prius officium constitutum quod veterem statum post decem minuta restituit, et dele officium cum omnia valent. Si non valent, potionem bibis et exspectas.",
  "task": "Roga `DC01`, `DC02`, `FS01`, `WEB01`, `PRN01` de servitoribus DNS eorum. Serva exitum in `C:\\Reports\\dns-before.txt`. Corrige solas machinas quae adhuc `10.20.0.12` utuntur: `10.20.0.10` et `10.20.0.11` uti debent.",
  "key": "Ante periculosam mutationem longinquam constitue revocationem eius.",
  "linux": "Dolus officii est vetus `at now + 10 minutes` cum `iptables-restore`.",
  "anatomy": [
   "roga omnes",
   "quem de nominibus rogatis?",
   ""
  ]
 },
 "s4-cable": {
  "title": "Funis qui plerumque valebat",
  "body": "In horreo unum computatrum tardum erat. Non fractum, tardum. Paginae aperiebantur, sed transcribere saecula poscebat. Novum computatrum: idem. Novus usor: idem. Post duas hebdomades aliquis commutatorem rogavit, et commutator id semper sciverat: quadraginta milia fasciculorum corruptorum in portu 7, et omni minuto plures.\n\nVehiculum furcatum super funem transierat. Non perruperat, hoc facile fuisset. Compressus tantum erat. Plerique fasciculi perveniebant. Quidam cum uno bit everso adveniebant, et acceptor eos abiciebat et iterum poscebat. Et iterum.\n\nConiunctio plures status habet quam *accensam* et *exstinctam*. Ideo lux in capsula tam parum dicit. Viridis est si aliquid in altero fine est. Nihil dicit quam bene duo inter se intellegant.\n\nCommutator numerat. `show interfaces Gi1/0/7` versum cum `input errors` et `CRC` ostendit. Nihil bonum est. Parvus vetus numerus qui non crescit historia est. Numerus qui te spectante crescit funis est, aut obturamentum, aut portus, hoc ordine probabilitatis.\n\nOptimum in hoc est: a mensa tua id videre potes, duabus horis distans. Et tum sententiam dicere potes quam homines semper mirantur: «Quaeso, muta funem caeruleum post tertiam mensam. Compressus est.»"
 },
 "s4-errors": {
  "title": "Quid commutator numeraverit",
  "body": "Modo fabulam vehiculi furcati legisti. Ecce mandatum. In commutatore `show interfaces` cum portu sequenti ephemeridem eius ostendit: accensum an non, celeritatem, duplex, et versum cum erroribus.\n\nTres res specta. **Celeritas**: portus qui cum 100 et non cum 1000 currit saepe funem habet in quo unum ex quattuor paribus fractum est. **Duplex**: full dicere debet. **Errores**: `CRC` significat fasciculos corruptos advenire.\n\nUnus numerus parum dicit, quia nescis ex quo tempore colligat. Specta bis, uno minuto interposito, aut compara cum portu vicino.",
  "task": "In sede altera unum ex duobus computatris tardum est. Inspice portus `Gi1/0/3` et `Gi1/0/7` `SW-BR2`, et scribe **nomen computatri** cum fune corrupto in `C:\\Reports\\cable.txt`.",
  "key": "Lux viridis coniunctum significat. Numerator CRC dicit quam bene.",
  "linux": "`ip -s link` eosdem numeratores pro tua charta ostendit.",
  "anatomy": [
   "ad commutatorem",
   "omnia de hoc portu"
  ]
 },
 "s4-options": {
  "title": "Plus quam inscriptio",
  "body": "Servitor DHCP plus quam inscriptiones distribuit. Cum quaque inscriptione parvum indicem **optionum** mittit: numerus 3 exitus est (porta), numerus 6 servitores DNS sunt, numerus 15 nomen dominii est. Si quid horum falsum est, omnibus falsum est, et hoc quoque bonum nuntium est: omnibus uno loco id reparas.\n\nOptiones toti servitori aut uni ambitui poni possunt, et propior vincit. Cum aliquid mutas, computatra id non statim animadvertunt. Iterum rogant cum dimidium conductionis exactum est, aut post novum initium, aut cum eis per `ipconfig /renew` dicis.\n\nClassicus error unus servitor DNS est. Omnia valent, per annos, donec hic unus servitor renovationes suas accipit.",
  "task": "Compara optiones duorum ambituum. Sedes altera (`10.22.10.0`) unum tantum servitorem DNS accipit. Da ei ambos, `10.20.0.10` et `10.20.0.11`, fac ut `BR2-WS03` inscriptionem suam renovet, et proba exitum ibi.",
  "key": "Omnibus in uno aedificio falsum: inspice optiones ambitus.",
  "linux": "Versus `option domain-name-servers` in `dhcpd.conf`.",
  "anatomy": [
   "muta quod simul mittitur",
   "in hoc ambitu",
   "ambos servitores",
   "in hoc servitore DHCP"
  ]
 },
 "s4-sc-vanished": {
  "title": "Casus: Computatrum quod evanuit",
  "body": "`BR2-WS07` ex hora 07:40 sine conexu est. Tomas funem inspexit et computatrum bis iterum incepit. Computatrum vicinum, `BR2-WS03`, valet. Linea igitur ad horreum recta est, et commutator vivit.\n\nAliquis hodie mane in commutatore laboravit, ut novam machinam impressoriam coniungeret. Computatrum attingere non potes, sed rem attingere potes in quam insertum est.",
  "key": "Si machinam attingere non potes, roga commutatorem in quem inserta est.",
  "hint": "Compara portus duorum computatrorum. Unum verbum aliud est, et numerus est.",
  "goals": [
   "Ostende `BR2-WS07` non respondere, sed `BR2-WS03` respondere.",
   "In `SW-BR2` inveni quid in portu huius computatri falsum sit, et corrige id.",
   "Serva compositionem commutatoris.",
   "Proba `BR2-WS07` rediisse."
  ]
 },
 "s4-sc-full": {
  "title": "Casus: Nulla iam cubicula",
  "body": "Lucia ex telephono suo vocat: `BR2-WS03` ex hodierno mane rete non habet. Inscriptionem tibi ex quadro legit: `169.254.22.103`. Scis quid significet. Rogavit, et nemo ei inscriptionem dedit.\n\nSed servitor DHCP currit, et `BR2-WS07` in eodem conclavi bene valet. Post eam aliquem arcas aperire audis. «O, illa? Nova instrumenta legendi. Quinquaginta. Nunc vim electricam accipiunt.»",
  "key": "DHCP vivit et cliens 169.254 habet: numera inscriptiones liberas.",
  "hint": "Quinquaginta una inscriptiones, quinquaginta nova instrumenta, duo computatra. Numera.",
  "goals": [
   "Proba quam plenus sit ambitus horrei.",
   "Fac locum: extende ambitum `10.22.10.0` usque ad `10.22.10.200` (machina impressoria in `.60` extra eum est).",
   "`BR2-WS03` iterum inscriptionem accipit. Ipsum paucis quibusque secundis rogare pergit.",
   "Attinge id hinc, ut probes."
  ]
 },
 "s4-sc-labels": {
  "title": "Casus: Commutator sine nominibus",
  "body": "Descriptiones in commutatore `SW-BR2` perditae sunt. Cum proxime aliquis rogabit «in quo portu machina titulorum est?», nemo sciet. Dimidiam horam pacis et quietis habes. Utere ea.\n\nIn sede altera duo computatra sunt, `BR2-WS03` et `BR2-WS07`, et machina titulorum `PRT-BR2` cum inscriptione `10.22.10.60`. Servitor DHCP inscriptiones MAC computatrorum novit, et commutator scit in quo portu sint. Machina in tertio portu est qui in usu est. Noli portum ascendentem tangere.",
  "key": "Nomina portus die quieto. Die clamoso eis egebis.",
  "hint": "Compara fines inscriptionum MAC in duobus indicibus.",
  "goals": [
   "Portus `Gi1/0/3` descriptionem instrumenti habet quod ibi insertum est.",
   "Portus `Gi1/0/7` quoque.",
   "Portus machinae titulorum dicit se machinam esse.",
   "Compositio servata est, et nihil exstinctum est."
  ]
 },
 "s4-check": {
  "title": "Probatio scientiae: Ministeria retis",
  "q": [
   [
    "Servitor ex sede principe attingi potest, ex altera non potest. Quid in servitore probas?",
    [
     "Itinera et portam eius, quia via retro falsa esse potest",
     "Processorium eius",
     "Nomen DNS eius",
     "Licentiam eius"
    ],
    "Fasciculus tuus advenit, sed responsum falsa via it."
   ],
   [
    "Cur ministerio CNAME das neque nomine servitoris uteris?",
    [
     "Ministerium migrare potest sine mutationibus in clientibus",
     "CNAME celerius est",
     "CNAME occultatum est",
     "Notae A obsoletae sunt"
    ],
    "Unam notam mutas, et omnes sequuntur."
   ],
   [
    "Portum in commutatore mutavisti, et post defectum electricitatis vetus status rediit. Quid deerat?",
    [
     "`write memory`",
     "`no shutdown`",
     "`enable`",
     "`show running-config`"
    ],
    "Sine eo mutatio in sola compositione currenti vivit."
   ],
   [
    "Scriptum fasciculorum SYN, SYN, SYN a cliente ostendit, et nihil a servitore. Quid significat?",
    [
     "Quaestio advenit, sed servitor aut murus ignifer eius non respondet",
     "Funis clientis fractus est",
     "Coniunctio facta est",
     "DNS falsum est"
    ],
    "In servitore scribis; rete igitur fasciculos tradidit."
   ],
   [
    "Quid pridie facis quam servitorem ad novam inscriptionem moves?",
    [
     "Minue TTL notae DNS eius",
     "Dele notam DNS eius",
     "Incipe servitorem DNS iterum",
     "Brevia nomen"
    ],
    "Tum clientes veteris inscriptionis intra minuta obliviscuntur."
   ],
   [
    "Quomodo invenis in quem portum commutatoris computatrum insertum sit?",
    [
     "Quaere inscriptionem MAC eius in `show mac address-table`",
     "Mitte ping ad commutatorem",
     "Lege acta eventuum",
     "Inspice in DNS"
    ],
    "Commutator discit in quo portu quamque inscriptionem MAC viderit."
   ],
   [
    "Quid praestat reservatio DHCP inscriptioni in instrumentum scriptae?",
    [
     "Consilium uno loco manet, in servitore",
     "Celerior est",
     "Sine reti valet",
     "Instrumentum inscriptione MAC non eget"
    ],
    "Nemo ad instrumentum ambulare debet ut eam inveniat aut mutet."
   ],
   [
    "Lux in portu viridis est, sed coniunctio tardissima. Quid in commutatore inspicis?",
    [
     "Numeratorem errorum CRC in hoc portu",
     "Nomen commutatoris",
     "Numerum VLAN",
     "Diem"
    ],
    "Viridis tantum significat aliquid coniunctum esse. Numerator ostendit quam bene."
   ],
   [
    "Omnia computatra aedificii falsam portam exitus accipiunt. Ubi id reparas?",
    [
     "In optionibus ambitus DHCP",
     "In quoque computatro",
     "In fasciculo hosts",
     "In Active Directory"
    ],
    "Quod omnes uno loco accipiunt uno loco reparatur."
   ],
   [
    "Optionem DHCP mutavisti. Quando computatrum id animadvertit?",
    [
     "Cum conductionem renovat, aut post `ipconfig /renew`",
     "Statim",
     "Numquam",
     "Post novam institutionem"
    ],
    "Iterum rogat cum dimidium conductionis exactum est, aut cum ei dicis."
   ]
  ]
 }
};
