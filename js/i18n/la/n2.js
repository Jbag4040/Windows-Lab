/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n2, la. The fields are explained at fill() in js/i18n.js.
export default {
 "n-ports": {
  "title": "Ianuae cum numeris",
  "body": "Inscriptio IP te ad aedificium ducit. **Portus** tibi dicit quam ianuam pulses. Quosdam in capite de retibus didicisti. Examen totum indicem vult, et post annum in munere eum utique scies. Ordinemus igitur eos secundum usum.\n\n**Fasciculi**: FTP 20 et 21, apertum et vetus. **SFTP** 22, idem consilium intra SSH. **TFTP** 69, minimum et sine tessera secreta, quo commutatra et telephona programmata sua petunt. **SMB** 445, folia communicata Windows.\n\n**Cum machina loqui**: SSH 22. **Telnet** 23, idem sine occultatione, ergo numquam iterum. **RDP** 3389, mensa Windows.\n\n**Epistulae et tela**: SMTP 25 inter servitores epistularum. **SMTPS** 587, epistulae cum occultatione. HTTP 80 et HTTPS 443.\n\n**Res domesticae**: DNS 53. DHCP 67 (servitor) et 68 (cliens). **NTP** 123, tempus. **SNMP** 161 quaestionibus, et 162 clamoribus quos machina sua sponte mittit. **Syslog** 514, nuntii machinarum retis. LDAP 389 et, occultatum, **LDAPS** 636.\n\n**Cetera**: Microsoft SQL Server 1433. **SIP** 5060, et occultatum 5061: telephonum sonare facit.\n\nVerbum honestum de 587: index CompTIA id SMTPS vocat. In vita cotidiana 587 sine occultatione incipit et deinde ad eam transit (STARTTLS), et 465 a primo octeto occultatum est. Pro examine disce 587.\n\n## Quomodo iter faciat\n\n**TCP** primum manum dat, omnia numerat, et iterum mittit quod perditum est. Tela, epistulae, fasciculi. **UDP** fasciculos iacit neque respicit. Colloquia, pelliculae, DNS, tempus. **ICMP** nullos portus habet: nuntios ipsius retis portat, exempli gratia ping. **GRE** cuniculus est qui unum fasciculum in alium involvit, sine occultatione. **IPsec** occultatio eius est. Tres partes habet: **IKE** de clavibus agit, **ESP** contenta occultat, et **AH** solum probat neminem quidquam mutavisse.\n\n## Ad quem?\n\n- **Unicast**: ad unum. Fere omnia.\n- **Broadcast**: ad omnes in hoc reti. «Quis hanc inscriptionem habet?» IPv6 sine eo agit.\n- **Multicast**: ad omnes qui id petiverunt, ut pellicula pro quadraginta quadris.\n- **Anycast**: ad proximum ex multis qui eandem inscriptionem communicant. Cum 8.8.8.8 rogas, machina in parte tua mundi respondet."
 },
 "n-ports-match": {
  "title": "Qui numerus in ianua est?",
  "body": "Sine inspectione. Hic errare licet. Melius hic quam illic.",
  "key": "Roga in 161, clama in 162.",
  "ask": "Portus",
  "rows": [
   [
    "LDAP cum occultatione",
    "636"
   ],
   [
    "Machina clamorem per SNMP mittit",
    "162"
   ],
   [
    "Commutatrum nuntios suos servitori diariorum scribit",
    "514"
   ],
   [
    "Horologium tempus rogat",
    "123"
   ],
   [
    "Telephonum sonare vult",
    "5060"
   ],
   [
    "Microsoft SQL Server",
    "1433"
   ],
   [
    "Telephonum programma suum sine tessera secreta petit",
    "69"
   ],
   [
    "Epistula cum occultatione traditur",
    "587"
   ],
   [
    "Fasciculi intra SSH iter faciunt",
    "22"
   ]
  ]
 },
 "n-nmap": {
  "title": "Pulsa omnem ianuam",
  "body": "Quas ianuas apertas machina habet? Singulas rogare potes cum `Test-NetConnection`, aut aliquem mittere qui omnes pulset: **Nmap**. Pars Windows non est, sed in `ADM01` institutum est. `nmap 10.20.10.60` portus usitatos temptat.\n\nResponsum tria verba habet. **open**: ibi aliquis habitat. **closed**: machina respondet neminem domi esse. **filtered**: nullum omnino responsum, ergo est murus igneus qui quaestionem devorat.\n\n**Solum quod tuum est scrutare.** Alteri parti scrutatio omnino ut prima hora impetus videtur, quia est. In societate tua dic hominibus cum systemate clamoris antequam incipias.",
  "task": "Impressorium `PRT-HQ` solum in 80 et 9100 audire debet. Scrutare id ex `ADM01`, inveni ianuam quae aperta esse non debet, et scribe numerum eius in `C:\\Reports\\door.txt`.",
  "key": "Open, closed, filtered: ita, non, silentium.",
  "linux": "Idem instrumentum cum eisdem optionibus. Ibi natum est.",
  "anatomy": [
   "pulsare",
   "solum has ianuas",
   "huius machinae"
  ]
 },
 "n-cables": {
  "title": "Cuprum, vitrum, aer",
  "body": "Omne pulchrum consilium ad coniunctorem qui non convenit finitur. Haec pagina ea est qua in scalis uteris.\n\n## Cuprum\n\nEthernet norma **802.3** est, et funis eius usitatus **par tortum** (twisted pair) est: octo fila tenuia, contra turbationes torta, cum coniunctore **RJ45**. Parvus ille ex veteribus telephonis **RJ11** est. Categoria 5e 1 gigabit portat. Categoria 6 portat 10 gigabit usque ad fere 55 metra, et **6a** per plena **100 metra**. Categoria 8 40 gigabit facit, sed solum 30 metra, intra centrum datorum.\n\nFunis **coaxialis** unum filum crassum in medio et scutum circum id habet. Funis televisionis est, cum coniunctore **F** qui torquetur, aut coniunctore **BNC** qui vertitur, quem in veteribus cameris invenis. Funis **twinaxialis** duo fila in medio habet. Ut **DAC** (direct attach copper) cum modulo fixo in utroque fine venit, duas machinas in pegmatis vicinis coniungit, et parvo constat.\n\nIn spatio supra lacunar ubi aer circumit, in **pleno** (plenum), funis ardens fumum suum in omne conclave mitteret. Ibi fune **pro pleno probato** eges. Pluris constat, et inspector incendiorum eum rogat. Alibi non-plenum sufficit.\n\n## Vitrum\n\nFibra **single-mode** medium tenuissimum habet, lasere utitur, et multa chiliometra attingit. Tunica plerumque flava est. **Multimode** medium crassius habet, lucem viliorem, et aliquot centena metra attingit, intra aedificium. Tunica est aurantia, aquatica aut viridis. Duae non miscentur.\n\nConiunctores: **SC** quadratus est et sonat cum eum premis. **LC** parvus est, duo iuxta posita, et hodie usitatus. **ST** rotundus est et ut pugio militaris vertitur. **MPO** latus est et 8, 12 aut plures fibras simul portat.\n\n## Modulus in medio\n\n**Transceptor** (transceiver) parva pars metallica est quam in commutatrum inseris, et quae vim electricam in lucem vertit. **SFP** 1 gigabit est, SFP+ 10. **QSFP** quattuor vias simul habet, ergo 40 aut 100. Plerique Ethernet loquuntur, quidam **Fibre Channel**, linguam repositorii SAN, et ambo similes videntur. Lege titulum.\n\n## Aer\n\n**802.11** Wi-Fi est. Rete **cellulare** rete telephonicum est, bona altera linea cum machina fossoria primam invenit. **Satelles** navem et villam attingit. Sed satelles usitatus tam longe abest ut omne responsum plus quam dimidio momento egeat. Qui humiles volant multo celeriores sunt."
 },
 "n-plugs-match": {
  "title": "Quo ex cista egeo?",
  "body": "In scalis stas, et aliquis infra res tibi tradit.",
  "key": "Single longe, multi prope.",
  "ask": "Pars",
  "rows": [
   [
    "Duo pegmata iuxta posita, 10 gigabit, quam vilissime",
    "DAC"
   ],
   [
    "Duodecim fibrae in uno coniunctore",
    "MPO"
   ],
   [
    "Parvus coniunctor duplex pro fibra, hodie usitatus",
    "LC"
   ],
   [
    "Coniunctor fibrae rotundus quem vertis",
    "ST"
   ],
   [
    "Quattuor chiliometra ad proximum aedificium",
    "Fibra single-mode"
   ],
   [
    "Televisio per funem",
    "Coniunctor F"
   ],
   [
    "Funis in lacunari ubi aer circumit",
    "Funis pro pleno probatus"
   ],
   [
    "Modulus cum quattuor viis pro 40 gigabit",
    "QSFP"
   ],
   [
    "Vetus telephonum",
    "RJ11"
   ]
  ]
 },
 "n-subnets": {
  "title": "Placentam secare",
  "body": "Inscriptio IPv4 numerus cum 32 bitis est, et eam ut quattuor numeros scribimus solum quia homines 32 bita legere non possunt. Persona (mask) dicit ubi via finiatur et numerus domus incipiat. `/24` significat: prima 24 bita via sunt.\n\n## Quis quo uti possit\n\n**Inscriptiones publicae** semel in mundo exsistunt, et aliquis eas locat. **Inscriptionibus privatis** omnes uti possunt, et nullum itineratrum in interreti eas transmittit. Documentum **RFC 1918** tres nominat: `10.0.0.0/8`, `172.16.0.0/12` (ergo 172.16 ad 172.31), et `192.168.0.0/16`.\n\n**APIPA**, 169.254.x.x, est quod computatrum sibi dat cum nullus servitor DHCP respondet. **Loopback** aut **localhost**, 127.0.0.1, ipsum computatrum est.\n\n## Classes: historia cum loco in examine\n\nOlim solus primus numerus decernebat quam magnum rete esset. **Classis A**: 1 ad 126, persona /8. **Classis B**: 128 ad 191, /16. **Classis C**: 192 ad 223, /24. **Classis D**: 224 ad 239, pro multicast. **Classis E**: 240 ad 255, pro experimentis. Numerus 127 deest quia loopback est. Nemo hodie sic aedificat, et homines adhuc «classem C» dicunt cum /24 significant.\n\n## Via moderna\n\n**CIDR** classes abiecit: persona quaelibet esse potest, cum linea obliqua scripta. Et **VLSM** significat partes unius retis diversas magnitudines habere posse. Magna pars officio, et minima lineae inter duo itineratra.\n\n| Persona | Cum punctis | Inscriptiones | Utiles |\n| --- | --- | --- | --- |\n| /24 | 255.255.255.0 | 256 | 254 |\n| /25 | 255.255.255.128 | 128 | 126 |\n| /26 | 255.255.255.192 | 64 | 62 |\n| /27 | 255.255.255.224 | 32 | 30 |\n| /28 | 255.255.255.240 | 16 | 14 |\n| /29 | 255.255.255.248 | 8 | 6 |\n| /30 | 255.255.255.252 | 4 | 2 |\n\n## Artificium pro examine\n\nDeme numerum personae gravem de 256. Hic est **gradus**. Exemplum: `10.20.0.77/27`. Persona in 224 finitur, et 256 − 224 = 32. Ergo retia in 0, 32, 64, 96 incipiunt. 77 inter 64 et 96 habitat. Rete est `10.20.0.64`, broadcast ultima est ante proximum rete, `10.20.0.95`, et omnia in medio machinarum sunt: `.65` ad `.94`.\n\nScribe tabulam in charta quam accipis, antequam primam quaestionem inspicias. Duo minuta postulat, et se quinquies solvit."
 },
 "n-step": {
  "title": "Gradus",
  "body": "Nunc tu. Computatrum inscriptionem `10.20.0.200/28` habet, et aliquis scire vult qui vicini eius sint. Quattuor numeris eges: reti, prima inscriptione utili, ultima inscriptione utili, broadcast.\n\nPersona `/28` in 240 finitur. Ergo gradus est 256 − 240 = 16. Numera sursum gradibus 16 donec 200 transieris. Ultimus ante id rete tuum est. Broadcast unum ante proximum rete est.\n\nPowerShell pro te numerare potest, sed semel in capite fac. In examine PowerShell non est.",
  "task": "Computa quattuor inscriptiones pro `10.20.0.200/28`, et scribe eas in `C:\\Reports\\subnet.txt`, unam per versum: `Network: ...`, `First: ...`, `Last: ...`, `Broadcast: ...`.",
  "key": "256 minus persona gradus est.",
  "linux": "`ipcalc 10.20.0.200/28` responsum dat, et nihil docet.",
  "anatomy": [
   "gradus: 16",
   "192, ultimum initium ante 200",
   "207, broadcast"
  ]
 },
 "n-vlsm": {
  "title": "Quattuor hospites, una placenta",
  "body": "Sedes principalis novum rete accipit, `10.20.40.0/24`, et quattuor greges partem eius volunt. Officium 100 machinas habet, horreum 50, camerae 20, et linea inter duo itineratra exacte 2 eget.\n\nCum partibus aequalibus hoc non succedit: quater `/26` singulis 62 dat, et officium non capitur. Ergo partes **diversae magnitudinis** secas, et hoc VLSM est. Regula quae te servat: **incipe a maxima**. Tum omnis pars sua sponte in recto numero incipit, et nihil alii superponitur.\n\nPro quoque grege sume minimam personam quae satis magna est. Numera inscriptiones utiles: duae semper perduntur, una reti et una broadcast. Ergo 100 machinae `/25` egent, quod 126 habet.",
  "task": "Scribe consilium in `C:\\Reports\\plan.txt`, unum versum pro quoque grege: `Office: 10.20.40.0/25`, et eodem modo `Warehouse`, `Cameras` et `Line`. Omnis pars quam minima esse debet, intra `10.20.40.0/24` iacere, et nulli aliarum superponi.",
  "key": "Maxima pars prima.",
  "linux": "`ipcalc` cum `--split` idem opus facit.",
  "anatomy": [
   "126 loca, pro illis 100",
   "incipit ubi prima finitur",
   "exacte duo loca, pro linea"
  ]
 },
 "n-kind-match": {
  "title": "Quod genus inscriptionis hoc est?",
  "body": "Unus aspectus primorum numerorum, et multa de inscriptione scis.",
  "key": "172.16 ad 172.31, et ne una quidem amplius.",
  "ask": "Genus",
  "rows": [
   [
    "172.20.4.9",
    "Privata (RFC 1918)"
   ],
   [
    "169.254.18.200",
    "APIPA, nullus servitor DHCP respondit"
   ],
   [
    "127.0.0.1",
    "Loopback, ipsum computatrum"
   ],
   [
    "172.33.0.5",
    "Publica"
   ],
   [
    "239.1.1.10",
    "Classis D, multicast"
   ],
   [
    "10.20.0.64/27",
    "Ipsum rete, non machina"
   ],
   [
    "10.20.0.95/27",
    "Broadcast"
   ]
  ],
  "after": "`172.33.0.5` laqueus est. Spatium privatum 172 in 31 finitur, et omnia supra inscriptio publica communis est quae alicuius est."
 },
 "n-modern": {
  "title": "Rete ut fasciculus textus",
  "body": "Per triginta annos rete mutare significabat: in quadraginta machinas inire, unam post alteram, et idem scribere. In 23 erras. Omnia verba moderna in hac pagina diversa responsa ad hunc unum dolorem sunt.\n\n**SDN**, rete per programma definitum, cogitationem a portatione separat. Moderator totum rete novit et decernit. Machinae solum faciunt quod eis dicitur.\n\n**SD-WAN** hoc lineis inter officia tua facit. **Applicationes novit** (application-aware): colloquium per cameram bonam lineam capit, exemplar tutum vilem. **Transportationem non curat** (transport-agnostic): fibra, funis, rete cellulare, nihil refert. **Administrationem regularum centralem** habet. Et cum **zero-touch provisioning** aliquis in filia capsam inserit, caffeam bibit, et capsa configurationem suam ipsa petit.\n\n**VXLAN** tabellas VLAN in fasciculos communes ponit, ut unum rete per duo centra datorum extendi possit (**coniunctio centrorum datorum**). Hoc **incapsulatio strati 2** vocatur. Etiam difficultatem numerandi solvit: solum 4094 VLAN sunt, et 16 milliones VXLAN.\n\n## Nemini crede, comiter\n\nIn reti **zero trust** (nullius fiduciae) «iam in aedificio est» argumentum non est. Omnis aditus probatur: quis es, cum qua machina, et permittuntne regulae tuae? Haec est **authenticatio regulis nixa**, deinde **auctoritas**, deinde **minimum privilegium**: id ipsum accipis quo eges. **SASE** rete et securitatem eius simul in nubem movet, ut is qui domi est eundem custodem transeat quem is qui in officio. **SSE** solum dimidium securitatis est.\n\n## Infrastructura ut codex\n\nCum **IaC** configuratio in machinis non est. In fasciculis est, et programma machinas in statum ducit quem fasciculi describunt. **Playbook** gradus describit, **exemplar vacuum** (template) formam cum campis vacuis, et utraque **opera iterum utilia** sunt. **Inventarium dynamicum** ipsum rete rogat quae machinae exsistant. Renovationes eodem modo currunt, in omnibus machinis, eodem ordine.\n\nCommodum tacitum est **obsequium** (compliance): comparare potes. Si machina a fasciculo suo differt, aliquis eam manu mutavit. Haec est **deriva configurationis**, et semper die Veneris accidit.\n\nFasciculi in **custodia codicis fontis** habitant, ut Git: **repositorium centrale** cum **custodia versionum**, ut videas quis quid mutaverit, et cur. Aliquid in **ramo** tuo temptas. Si duo eundem versum mutaverunt, systema **conflictum** nuntiat, neque posteriorem tacite vincere sinit."
 },
 "n-v6": {
  "title": "Plures inscriptiones quam harena",
  "body": "IPv4 fere quattuor miliarda inscriptionum habet, et abierunt. Propter hanc **inopiam inscriptionum** officium tuum post unam inscriptionem publicam latet. **IPv6** 128 bita habet, tot inscriptiones ut nemo iam numerare debeat. In cursu fundamentorum id cognovisti. Ecce quid examen addat: quomodo vetus et novus mundus simul vivunt?\n\n- **Dual stack**: omnis machina utrumque habet, et IPv6 utitur si altera pars id potest. Via simplicissima et frequentissima.\n- **Cuniculi** (tunneling): fasciculi IPv6 intra fasciculos IPv4 iter faciunt per partem retis quae IPv6 nescit.\n- **NAT64**: interpres inter duo. Machina quae solum IPv6 habet servitorem attingere potest qui solum IPv4 habet.\n\nQuomodo unam legas: `2001:db8:20::30`. Octo greges cum quaternis litteris. Nihila in initio gregis omittuntur, et **semel tantum** series gregum nihili `::` fieri potest. Bis aenigma esset.\n\nQuibus occurres: `fe80::` inscriptio **lineae localis** (link-local) est quam omnis machina IPv6 habet, etiam sine reti circum se. `2000::/3` publicae sunt, `fd00::/8` privatae, `::1` loopback est, et `ff02::1` omnibus in hac linea loquitur, cum broadcast non sit.\n\nEt una monitio ex usu. Windows IPv6 accensum habet. Si solum IPv4 tueris et observas, alterum rete in aedificio tuo est, et illud est quod nemo spectat."
 },
 "n-template": {
  "title": "Duodecim portus, una sententia",
  "body": "Novum commutatrum die Lunae advenit, et aliquis tibi indicem cum duodecim portibus eius misit. 36 versus scribere posses. Aut sententiam semel scribis, cum foraminibus, et indicem foramina implere sinis. Hoc est **exemplar vacuum** (template), et totum consilium infrastructurae ut codicis in minima forma est.\n\n`Import-Csv` indicem legit. Pro quoque versu textus cum `$($_.Port)` et amicis eius tres versus configurationis fit. In textu cum duplicibus signis citationis accentus gravis quem littera n sequitur novum versum incipit.\n\nSi cras aliquis aliud VLAN cameris vult, **indicem** mutas, non commutatrum, et iterum exsequeris. Et fasciculus in custodiam versionum pertinet, iuxta hominem qui eum explicare potest.",
  "task": "Inspice `C:\\Reports\\ports.csv`. Crea ex eo `C:\\Reports\\switch.cfg`: pro quoque versu tres versus `interface Gi1/0/<Port>`, ` description <Name>` et ` switchport access vlan <Vlan>`.",
  "key": "Muta indicem, non machinam.",
  "linux": "Ansible cum exemplari Jinja2 versio adulta est.",
  "anatomy": [
   "index",
   "sententia cum foraminibus",
   "foramen",
   "configuratio perfecta"
  ]
 },
 "n-modern-match": {
  "title": "Verba ex libello venditoris",
  "body": "Venditor his omnibus in una sententia utitur. Tu scis quid significet.",
  "key": "SSE est SASE sine reti.",
  "ask": "Verbum",
  "rows": [
   [
    "Capsa in filia quae se ipsa constituit cum eam inseris",
    "Zero-touch provisioning"
   ],
   [
    "Unum VLAN quod per duo centra datorum pertinet",
    "VXLAN"
   ],
   [
    "Rete et securitas simul, ex nube",
    "SASE"
   ],
   [
    "Aliquis machinam manu mutavit, et fasciculo suo iam non convenit",
    "Deriva configurationis"
   ],
   [
    "IPv4 et IPv6 simul in omni machina",
    "Dual stack"
   ],
   [
    "Machina cum solo IPv6 veterem servitorem IPv4 attingit",
    "NAT64"
   ],
   [
    "Programma rete rogat quae machinae exsistant",
    "Inventarium dynamicum"
   ],
   [
    "Unum cerebrum decernit, machinae solum portant",
    "SDN"
   ]
  ]
 },
 "n2-check": {
  "title": "Probatio scientiae: ianuae, funes, inscriptiones",
  "q": [
   [
    "Quo portu machina utitur ut clamorem SNMP sua sponte mittat?",
    [
     "162",
     "161",
     "514",
     "123"
    ],
    "161 quaestionibus est, 162 clamoribus (traps)."
   ],
   [
    "Vetus commutatrum per portum 23 administratur. Cur hoc mutari debet?",
    [
     "Telnet tesseram secretam sine occultatione mittit",
     "Telnet solum unum usorem simul sinit",
     "Portus 23 servitoribus epistularum reservatus est",
     "Telnet ab omni commutatro obstruitur"
    ],
    "SSH in portu 22 idem facit, cum occultatione."
   ],
   [
    "Quae pars IPsec contenta occultat?",
    [
     "ESP",
     "AH",
     "IKE",
     "GRE"
    ],
    "AH solum probat nihil mutatum esse, et IKE de clavibus agit."
   ],
   [
    "Multi servitores per mundum inscriptionem 8.8.8.8 communicant, et proximus respondet. Quid hoc est?",
    [
     "Anycast",
     "Multicast",
     "Broadcast",
     "Unicast"
    ],
    "Ad quemvis eorum, plerumque proximum."
   ],
   [
    "Quod protocollum vivo colloquio vocis OPTIME convenit?",
    [
     "UDP",
     "TCP",
     "FTP",
     "SMB"
    ],
    "Verbum quod duobus momentis tardius venit nihil valet. Ergo noli iterum mittere."
   ],
   [
    "Scrutatio portum 3389 «filtered» nuntiat. Quid hoc significat?",
    [
     "Nullum responsum venit, probabiliter murus igneus",
     "Ministerium respondit et sanum est",
     "Computatrum conexionem recusavit",
     "Numerus portus omnino non exsistit"
    ],
    "Closed clarum «non» esset. Filtered silentium est."
   ],
   [
    "10 gigabit per cuprum et plena 100 metra tibi opus sunt. Quis est vilissimus rectus funis?",
    [
     "Categoria 6a",
     "Categoria 5e",
     "Categoria 6",
     "Categoria 8"
    ],
    "Categoria 6 hac celeritate solum fere 55 metra attingit, et categoria 8 solum 30."
   ],
   [
    "Duo aedificia quattuor chiliometra distant. Quid ponis?",
    [
     "Fibram single-mode",
     "Fibram multimode",
     "Cuprum categoriae 8",
     "Funem twinaxialem"
    ],
    "Multimode aliquot centena metra attingit."
   ],
   [
    "Cur inspector aedificii funem pro pleno supra lacunar vult?",
    [
     "In incendio minus fumi et veneni emittit",
     "Data celerius per aerem calidum portat",
     "Contra mures et pulverem melius munitus est",
     "Radium lucernarum non turbat"
    ],
    "Aer ibi omne conclave attingit, et fumus quoque attingeret."
   ],
   [
    "Qui coniunctor duodecim fibras simul portat?",
    [
     "MPO",
     "LC",
     "SC",
     "ST"
    ],
    "Littera M multi-fiber significat."
   ],
   [
    "Ad quod rete 10.20.0.77/27 pertinet?",
    [
     "10.20.0.64",
     "10.20.0.32",
     "10.20.0.72",
     "10.20.0.96"
    ],
    "256 − 224 = 32. Retia in 0, 32, 64, 96 incipiunt."
   ],
   [
    "Reti pro 50 machinis eges et quam minimum perdere vis. Quae persona?",
    [
     "/26",
     "/25",
     "/27",
     "/28"
    ],
    "/27 30 inscriptiones utiles habet, /26 habet 62."
   ],
   [
    "Quae harum inscriptio privata est?",
    [
     "172.31.4.2",
     "172.32.4.2",
     "192.169.1.1",
     "11.0.0.5"
    ],
    "Spatium privatum 172 in 31 finitur."
   ],
   [
    "Quot inscriptiones utiles /29 habet?",
    [
     "6",
     "8",
     "14",
     "2"
    ],
    "Octo minus rete et broadcast."
   ],
   [
    "Computatrum 169.254.7.12 monstrat. Quid accidit?",
    [
     "Nullus servitor DHCP respondit",
     "Servitor DNS iacet",
     "Porta mutata est",
     "Inscriptio bis adhibetur"
    ],
    "APIPA: computatrum sibi inscriptionem dedit."
   ],
   [
    "Quid VLSM sinit?",
    [
     "Subretia diversae magnitudinis in uno reti",
     "Eandem inscriptionem in duobus computatris simul",
     "VLAN cum pluribus quam 4094 numeris",
     "Inscriptiones sine ulla persona subretis"
    ],
    "Magna pars officio, minima lineae."
   ],
   [
    "Quid transport-agnostic in SD-WAN significat?",
    [
     "Per quodvis genus lineae operatur",
     "Solum data vocis portat",
     "Nullo itineratro in filia eget",
     "Nihil in via occultat"
    ],
    "Fibra, funis, rete cellulare: nihil refert."
   ],
   [
    "Machina a configuratione in repositorio differt quia aliquis eam manu mutavit. Quomodo hoc vocatur?",
    [
     "Deriva configurationis",
     "Inopia inscriptionum",
     "Conflictus versionum",
     "Inventarium dynamicum"
    ],
    "Conflictus duae mutationes eiusdem versus in fasciculis est."
   ],
   [
    "Quam difficultatem VXLAN numero suo 24 bitorum solvit?",
    [
     "Solum 4094 VLAN communia sunt",
     "Nimis paucae inscriptiones MAC sunt",
     "Tabella ad 1500 octetos finita est",
     "Inscriptiones IPv4 omnes consumptae sunt"
    ],
    "Cum 24 bitis fere 16 milliones sunt."
   ],
   [
    "Machina quae solum IPv6 habet servitorem attingere debet qui solum IPv4 habet. Quid opus est?",
    [
     "NAT64",
     "Dual stack",
     "APIPA",
     "SSE"
    ],
    "Dual stack significaret machinam utrumque habere."
   ],
   [
    "Quae harum recta forma brevis est pro 2001:0db8:0000:0000:0000:0000:0020:0030?",
    [
     "2001:db8::20:30",
     "2001:db8::2:3",
     "2001:db8:::20:30",
     "21:db8::20:30"
    ],
    "Solum nihila in initio gregis abire possunt, et duplex colon semel apparere potest."
   ],
   [
    "Quid zero trust computatro portatili intra officium significat?",
    [
     "Probatur ut unum extrinsecus",
     "Omnia aperire ei licet",
     "Usque ad diem proximum obstruitur",
     "In officio tessera secreta non eget"
    ],
    "Aedificium argumentum non est."
   ]
  ]
 }
};
