/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n7, la. The fields are explained at fill() in js/i18n.js.
export default {
 "n-secure": {
  "title": "Quid omnino tuemur?",
  "body": "Securitas a tribus verbis incipit, et in abbreviationem **CIA** conveniunt. **Secretum** (confidentiality): soli recti homines id legere possunt. **Integritas** (integrity): nemo id mutavit. **Praesentia** (availability): adest cum eo eges. Omnis impetus saltem unum trium laedit, et omne praesidium saltem unum adiuvat.\n\nQuattuor alia verba, quae homines semper confundunt. **Vulnerabilitas** fenestra aperta est. **Minae** aliquis sunt qui intro scandere vellet. **Exploit** scalae sunt quae huic ipsi fenestrae conveniunt. Et **periculum** est quam probabile sit, multiplicatum per id quantum doleret. Fenestra in tabulato 30 vulnerabilitas cum parvo periculo est.\n\n## Data in itinere et in quiete\n\nData **in itinere** (in transit) TLS et IPsec tuentur, data **in quiete** (at rest) occultatio discorum et repositoriorum. Utraque clavibus egent, et aliquis pro eis spondere debet: **testimonium** dicit «haec clavis huius nominis est», et **PKI** totum systema auctoritatum post id est. Testimonium **a se ipso signatum** pro se ipso spondet. In probatione bene est. In pagina pro emptoribus homines docet monitiones premendo removere.\n\n## Quis es, et quid tibi licet?\n\n**IAM**, administratio identitatum et aditus, tectum super haec omnia est. **Authenticatio** probat quis sis, si fieri potest duabus rebus (**MFA**). **Auctoritas** (authorization) decernit quid tibi liceat. **SSO** significat semel inire pro omnibus.\n\n- **RADIUS**: unus locus centralis aditibus in rete, ut Wi-Fi et VPN. Solam tesseram secretam occultat.\n- **TACACS+**: idem pro administratoribus machinarum retis. Omnia occultat, et omne singulum mandatum permittere aut vetare potest.\n- **LDAP**: lingua qua catalogum ut Active Directory rogas.\n- **SAML**: aditum a societate tua ad paginam interretialem portat.\n- Authenticatio **tempore nixa**: sex numeri qui tricenis (30) momentis mutantur.\n- **Aditus muneribus nixus** (RBAC): iura ad munus pertinent, non ad hominem.\n- **Geofencing**: ex hac civitate, aut ex hoc aedificio, et nusquam aliunde.\n\nEt super omnia **minimum privilegium**: quantum necesse est, neque diutius quam necesse est.\n\n## Ianuae, et laqueus\n\n**Camerae** vident quid acciderit, **claustra** id prohibent. Utrisque eges. **Honeypot** computatrum est quod illecebrosum videtur et nullum alium finem habet. Nemo causam habet id tangendi, ergo qui facit suspectus est. Totum rete eorum **honeynet** est.\n\n## Lex\n\n**PCI DSS**: qui chartas creditorias accipit. **GDPR**: qui data personalia hominum in Unione Europaea habet, ubicumque societas est. **Locus datorum** (data locality): quaedam data civitatem relinquere non licet, et nubes te sua sponte non rogat.\n\n## Conclavia pro aula\n\nFortissimum singulum praesidium est **segmentatio**: separa quae simul non pertinent. Res in interreti (**IoT**), ut machina caffeae, et cognatae earum industriales (**IIoT**). Machinae et officinae (**OT**), cum gubernaculis suis (**ICS**) et programmate quod eas observat (**SCADA**). Quaedam earum 25 annos natae sunt, et emendari non possunt, quia officina staret. Itaque conclave suum cum ianua custodita accipiunt. Et **hospites**, et telephona privata (**BYOD**), in reti servitorum quoque nihil agendum habent."
 },
 "n-secure-match": {
  "title": "Rectum verbum",
  "body": "Homines securitatis in verbis severi sunt. Esto severior.",
  "key": "Fenestra, fur, scalae.",
  "ask": "Verbum",
  "rows": [
   [
    "Fenestra aperta",
    "Vulnerabilitas"
   ],
   [
    "Aliquis qui intro scandere vult",
    "Minae"
   ],
   [
    "Scalae quae omnino conveniunt",
    "Exploit"
   ],
   [
    "Quam probabile, per quam malum",
    "Periculum"
   ],
   [
    "Computatrum solitarium quod solum oppugnari vult",
    "Honeypot"
   ],
   [
    "Omne singulum mandatum administratoris probatur",
    "TACACS+"
   ],
   [
    "Aditus in Wi-Fi uno loco probantur",
    "RADIUS"
   ],
   [
    "Programma quod machinas officinae observat",
    "SCADA"
   ],
   [
    "Qui chartas creditorias accipit id sequi debet",
    "PCI DSS"
   ],
   [
    "Nemo data mutavit",
    "Integritas"
   ]
  ]
 },
 "n-attacks": {
  "title": "Quomodo intrent",
  "body": "Neminem oppugnare debes ut hanc paginam intellegas. Sed paulisper cogitare debes ut aliquis qui vult. Fere omnes impetus in reti eadem debilitate utuntur: **vetera protocolla omnibus credunt.**\n\n## In commutatro\n\n- **MAC flooding**: oppugnator milia inscriptionum MAC fingit donec tabula commutatri plena sit. Tum omnia omnibus mittit, et ille audit.\n- **ARP spoofing**: «Ego porta sum», dicit computatrum, et nemo probationem rogat. Falsum scriptum in tabulis ceterorum **ARP poisoning** est. Ex hoc tempore omnia per eum transeunt. **In via** (on-path) est, in medio.\n- **VLAN hopping**: dolo tabella in VLAN salit ubi non pertinet. Aut computatrum se commutatrum esse simulat et truncum accipit, aut **duos** titulos in tabella ponit. Secundus dolus solum propter VLAN nativum succedit.\n\n## In ministeriis\n\n- **Rogue DHCP** (servitor alienus): servitor alienus celerius respondet quam tuus, et omnibus falsam portam dat. In tesseris unum venatus es.\n- **DNS spoofing** et **DNS poisoning**: falsum responsum, et in pessimo casu in memoria servitoris manet et ad omnes exit.\n- **DoS** et **DDoS**: nimis multae petitiones, ab uno aut a centum milibus computatrorum.\n\n## In aere\n\n- **Rogue access point** (punctum accessus alienum): machina aliena in reti *tuo*. Saepe collega comis fuit qui melius signum voluit.\n- **Evil twin** (geminus malus): machina aliena cum *nomine tuo*, extra rete tuum. Telephona nomen noverunt et sua sponte se coniungunt.\n\n## Per homines\n\n**Phishing** per epistulas venit. **Dumpster diving** purgamenta scrutatur. **Shoulder surfing** claviaturam tuam in tramine inspicit. **Tailgating** homo comis est cum duabus cistis placentarum, cui ianuam tenes. Et post multa eorum **programma malignum** exspectat.\n\nAnimadvertisne quam comia pleraque sint? Nemo ianuam frangit. Aliquis comiter rogat, et rete «ita» dicit."
 },
 "n-attacks-match": {
  "title": "Quid hic agitur?",
  "body": "In vigilia es, et plures nuntii veniunt. Nomina impetum.",
  "key": "Rogue intra rete tuum est, geminus extra.",
  "ask": "Impetus",
  "rows": [
   [
    "Tabula MAC commutatri subito 16 000 scripta in uno portu habet",
    "MAC flooding"
   ],
   [
    "Duae inscriptiones in tabula ARP eandem MAC habent, et una porta est",
    "ARP spoofing"
   ],
   [
    "Nova computatra portam accipiunt quam nemo novit",
    "Servitor rogue DHCP"
   ],
   [
    "In area vehiculorum Wi-Fi cum nomine nostro est quod nostrum non est",
    "Evil twin"
   ],
   [
    "Sub mensa itineratrum privatum in foramen nostrum insertum est",
    "Rogue access point"
   ],
   [
    "Tabella cum duobus titulis VLAN advenit",
    "VLAN hopping"
   ],
   [
    "Servitor DNS falsam inscriptionem argentariae nostrae meminit",
    "DNS poisoning"
   ],
   [
    "Centum milia computatrorum eandem paginam petunt",
    "DDoS"
   ]
  ]
 },
 "n-t-donuts": {
  "title": "Placentae",
  "body": "Ad introitum lateralem cum charta tua stas. Post te vir in tunica caerulea stat, cum duabus cistis placentarum et vultu comi. Numquam eum vidisti.",
  "key": "Comis esto, et sine receptionem ianuam aperire.",
  "who": "Vir cum cistis",
  "talk": [
   [
    "Ah, optime, ad tempus venis! Potesne mihi ianuam tenere? Manus plenas habeo.",
    [
     [
      "Certe! Bonae videntur. In quam partem societatis eas portas?",
      "Hm. In omnes! Alicuius dies natalis est.",
      "Bonam quaestionem posuisti, dum ianua iam aperta erat."
     ],
     [
      "Libenter tibi unam cistam portabo. Eamus simul ad receptionem, ibi tibi chartam imprimunt.",
      "Oh. Id nimis diu durat, placentae calidae sunt.",
      "Auxilium das, et ianua clausa manet. Honestus hospes de hoc gaudet."
     ],
     [
      "Tibi hic intrare non licet! Quis es, et quis te ad hunc introitum misit?",
      "Heus, quiesce! Qualis societas haec est?",
      "Fortasse re vera a pistore venit. Severus esse potes sine clamore."
     ]
    ]
   ],
   [
    "Audi, a societate retium sum, die Lunae hic fui. Mara me novit. Solum quinque minuta commutatrum inspicere debeo.",
    [
     [
      "Si Mara te novit, per me licet. Armarium sinistra est, et claude id postea, quaeso.",
      "Thesaurus es!",
      "Nomen eius in pagina decem momentis invenitur. Et nunc ante commutatrum stat."
     ],
     [
      "Bene, ergo celeriter fit. Maram nunc voco, et illa te in receptione accipiet.",
      "Non, non, noli eam turbare. Cras redibo.",
      "Apud ipsam probas, per numerum quem TU nosti. Et ecce, iam tempus non habet."
     ],
     [
      "Habesne mandatum operis tecum? Si signum nostrum in eo est, te quinque minuta intromittere possum.",
      "Id in autocineto reliqui. Sed ecce, charta mea!",
      "Cogitatio recta est. Sed charta patiens est, et signum celeriter describitur."
     ]
    ]
   ],
   [
    "Omitte, abeo. Bella societas.",
    [
     [
      "Vix evasimus! In prandio narrabo, et nemo mihi credet.",
      "...",
      "Usque ad prandium alias duas ianuas temptavit."
     ],
     [
      "Vale! (Umeros tollis et ad mensam tuam is. Abiit, ergo res confecta est.)",
      "...",
      "Confecta non est. Rectum praenomen habuit, ergo se paravit."
     ],
     [
      "Vale. (Horam, speciem eius et verba notas, et statim nuntias.)",
      "...",
      "Nunc receptio et ceteri introitus id sciunt. Sic in proxima quoque ianua frustratur."
     ]
    ]
   ]
  ],
  "after": "Hoc **tailgating** fuit, cum bona parte fraudis socialis. Arte simplicissimus impetus huius cursus est. Contra cistam placentarum nullus murus igneus in mundo adiuvat. Tu adiuvas."
 },
 "n-defend": {
  "title": "Fenestras claudere",
  "body": "Pro omni dolo ultimae paginae optio est. Pleraeque nihil constant nisi horam qua aliquis id facit.\n\n## Ipsa machina\n\n- **Exstingue portus non usitatos**, et pone eos in VLAN quod nusquam ducit. **Exstingue ministeria non usitata** quoque: nullum Telnet, nulla pagina interretialis in commutatro si nemo ea utitur.\n- **Muta tesseras secretas praefinitas** eo die quo machinam ex cista extrahis. Index omnium tesserarum fabricae in interreti est.\n- **Administratio clavium**: quis quam clavem habet, quando exspirat, et quid fit cum aliquis abit?\n\n## Cui se inserere licet?\n\n**NAC**, moderatio aditus in rete, rogat antequam machinam intromittat. Tres gradus habet:\n\n- **Port security** (securitas portus): hic portus solum hanc unam inscriptionem MAC accipit, aut summum duas. Contra MAC flooding adiuvat.\n- **Colatio MAC**: index hospitum cum inscriptionibus. Debilis, quia inscriptio MAC uno minuto describi potest.\n- **802.1X**: machina re vera inire debet, cum testimonio aut ratione, et servitor RADIUS decernit. Haec recta est.\n\n## Cui quo ire licet?\n\n**Index moderandi aditus** (ACL) **a summo ad imum** legitur, et **prima** regula quae convenit decernit. In fine cuiusque indicis sententia invisibilis stat: *omnia cetera vetita sunt*. Duo frequentissimi errores inde veniunt: regula communis supra specialem stat, et tum specialis numquam legitur. Aut aliquis sola vetita scribit, et ultimus versus invisibilis cetera omnia quoque vetat.\n\n**Colum URL** inscriptiones obstruit, **colum contentorum** inspicit quid in pagina sit.\n\n## Zonae\n\nMurus igneus in zonis cogitat. Interior pars **fida** (trusted) est, interrete **non fidum** (untrusted). Et quod ambo attingere debent, ut servitor tuus interretialis, in **subreti tecto** (screened subnet) inter ea stat, quod seniores DMZ vocant. Si cadit, oppugnator in horto stat, et non in conclavi familiari."
 },
 "n-portsec": {
  "title": "Unus portus, duae inscriptiones, et ne una quidem amplius",
  "body": "Portus `Gi1/0/5` ad mensam in officio aperto ducit, ubi multi homines praetereunt. Qui funem extrahit et parvam machinam suam inserit in reti tuo est. **Port security** id difficilius facit.\n\nQuattuor versus in portu. `maximum 2` duas inscriptiones MAC permittit, pro telephono et computatro. `mac-address sticky` eas meminit quas primas videt. `violation restrict` dicit quid cum tertia fiat: tabellae eius abiciuntur, et numeratur. Optio fabricae esset `shutdown`, quae totum portum exstinguit.\n\nEt deinde versus quem dimidia parte casuum obliviscuntur: `switchport port-security`, nihil post eum. Hic **totam rem accendit**. Sine eo pulchras regulas scripsisti quas nemo adhibet.",
  "task": "In `SW-CORE` tuere portum `Gi1/0/5`: summum 2 inscriptiones, sticky, violation `restrict`, et accensum. `show port-security interface Gi1/0/5` dicere debet `Enabled`. Serva.",
  "key": "Ultimus versus commutator est.",
  "linux": "`hostapd` cum 802.1X ibi quoque melior via est.",
  "anatomy": [
   "duae inscriptiones",
   "memento primarum",
   "abice et numera ceteras",
   "et nunc: accensum"
  ]
 },
 "n-dark-ports": {
  "title": "Nemo hic habitat",
  "body": "Novum commutatrum ex cista sua exit ut domus cum omnibus ianuis apertis. Portus `Gi1/0/20` ad foramen in androne ducit quo nemo utitur. Et in commutatro parva pagina interretialis currit quam nemo umquam aperuit, nisi fortasse aliquis quem non nosti.\n\nTres res claudis. Portum non usitatum: `shutdown`, et VLAN 999 ut viam sine exitu, si quis eum iterum accendit. Ministerium non usitatum: `no ip http server`. Et **VLAN nativum** trunci ad `SW-OLD`: dolus cum duobus titulis solum succedit si VLAN nativum tale est in quo computatra habitant. Itaque numerum accipit quo nemo utitur.\n\nIn vero trunco VLAN nativum in **ambabus** partibus mutas. Collega ex altera parte id iam fecit.",
  "task": "In `SW-CORE` crea VLAN 999 (`PARKING`) et VLAN 998 (`NATIVE`). Pone `Gi1/0/20` in VLAN 999 et exstingue eum. Remove ministerium `ip http server`. Pone VLAN nativum truncorum `Gi1/0/23` et `Gi1/0/24` ad 998. Serva.",
  "key": "Quo nemo utitur nemo desiderat. Nisi unus.",
  "linux": "`systemctl disable --now` pro omnibus quibus nemo eget.",
  "anatomy": [
   "portus exstinctus est",
   "et nusquam duceret",
   "pagina interretialis abiit",
   "dolus in vacuum currit"
  ]
 },
 "n-acl": {
  "title": "Prima regula quae convenit",
  "body": "Camerae duabus rebus ex reti servitorum egent: tempore et nominibus a `DC01`, et loco pro picturis suis in `FS01`. Cetera omnia in societate ad eas non pertinent. Hoc in indicem accessus in `RTR-HQ` scribis.\n\nIndex **extensus** numerum a 100 habet, et protocollum, fontem, metam, portum inspicit: `access-list 130 permit udp 10.20.30.0 0.0.0.255 host 10.20.0.10 eq 53`. `host` exacte unam inscriptionem significat.\n\nOrdo decernit. Primum duae permissiones, deinde vetitum pro toto reti societatis, `10.0.0.0 0.255.255.255`, et in fine `permit ip any any`, ut renovationes ex interreti adhuc intrent. Si hunc ultimum versum oblivisceris, invisibilis omnia vetat.\n\nIndex solus nihil facit. `ip access-group 130 in` eum in interfacie suspendit. `in` significat: cum aliquid ex hoc reti **in itineratrum** venit.",
  "task": "Crea indicem 130 in `RTR-HQ` pro reti `10.20.30.0/24`: permitte DNS (UDP 53) ad `10.20.0.10`, permitte SMB (TCP 445) ad `10.20.0.20`, veta cetera omnia ad `10.0.0.0/8`, et permitte reliqua. Suspende eum in `Gi0/0.30`, introrsum. Proba cum `show access-lists`, et serva.",
  "key": "A summo ad imum. Finis tacitum «non» est.",
  "linux": "`nft` eodem modo operatur: a summo ad imum, et prima quae convenit.",
  "anatomy": [
   "nomina a DC01",
   "fasciculi in FS01",
   "nihil aliud in societate",
   "sed interrete",
   "suspende eum in ianua"
  ]
 },
 "n7-check": {
  "title": "Probatio scientiae: securitas in reti",
  "q": [
   [
    "Aliquis summas in indice solutionum mutavit. Quae pars triadis CIA laesa est?",
    [
     "Integritas",
     "Secretum",
     "Praesentia",
     "Auctoritas"
    ],
    "Data adhuc adsunt, et adhuc secreta sunt. Sed falsa sunt."
   ],
   [
    "Notum foramen in commutatro est, sed nemo commutatrum undique attingere potest. Quid verum est?",
    [
     "Vulnerabilitas cum parvo periculo est",
     "Exploit cum magno periculo est",
     "Minae sunt sed nulla vulnerabilitas",
     "Periculum est sed nulla vulnerabilitas"
    ],
    "Periculum probabilitas per damnum est."
   ],
   [
    "Moderari vis quae mandata quisque administrator retis scribere possit. Quod protocollum?",
    [
     "TACACS+",
     "RADIUS",
     "SAML",
     "LDAP"
    ],
    "Authenticationem et auctoritatem separat, usque ad singulum mandatum."
   ],
   [
    "Pagina pro emptoribus testimonio a se ipso signato utitur. Cur haec difficultas est?",
    [
     "Nemo sui iuris pro eo spondet",
     "Conexio occultata non est",
     "Diutius quam unum diem adhiberi non potest",
     "Solum cum uno navigatro operatur"
    ],
    "Occultat. Sed nemo scit cum quo loquatur."
   ],
   [
    "Ad quid honeypot est?",
    [
     "Ad oppugnatores animadvertendos et cognoscendos",
     "Ad tesseras secretas loco tuto servandas",
     "Ad epistulas cum malis nexibus colandas",
     "Ad servitorem interretialem accelerandum"
    ],
    "Nemo causam habet eum tangendi, nisi unus."
   ],
   [
    "Gubernaculum officinae 20 annos natum est et emendari non potest. Quod est OPTIMUM praesidium?",
    [
     "In segmentum suum id ponere",
     "Renovationes noctu instituere",
     "Inscriptionem publicam ei dare",
     "Cum VLAN officii id communicare"
    ],
    "Si fenestram reparare non potes, custodi conclave."
   ],
   [
    "Taberna tua chartas creditorias accipit. Quae regulae utique valent?",
    [
     "PCI DSS",
     "GDPR",
     "SCADA",
     "RBAC"
    ],
    "GDPR de datis personalibus hominum in Unione Europaea est."
   ],
   [
    "Iura muneri «rationarii» dantur et non cuique homini. Quomodo hoc vocatur?",
    [
     "Aditus muneribus nixus (RBAC)",
     "Authenticatio tempore nixa",
     "Geofencing per partes societatis",
     "Single sign-on pro rationibus"
    ],
    "Qui munus accipit iura accipit."
   ],
   [
    "Tabula ARP eandem inscriptionem MAC pro porta et pro computatro portatili monstrat. Quid suspicaris?",
    [
     "ARP spoofing",
     "MAC flooding",
     "VLAN hopping",
     "DNS poisoning"
    ],
    "Computatrum portatile se portam esse dicit, et in medio sedet."
   ],
   [
    "Quis est finis MAC flooding?",
    [
     "Commutatrum omnes tabellas ad omnes portus mittit",
     "Commutatrum cum optionibus fabricae iterum incipit",
     "Commutatrum oppugnatori inscriptionem dat",
     "Commutatrum spanning tree suum exstinguit"
    ],
    "Cum tabula plena est, clamare debet."
   ],
   [
    "Collega itineratrum Wi-Fi privatum in foramen parietis inseruit. Quid hoc est?",
    [
     "Rogue access point",
     "Evil twin",
     "Porta captiva",
     "Honeypot"
    ],
    "Intra rete tuum, et sine venia."
   ],
   [
    "Quid evil twin tam efficacem facit?",
    [
     "Machinae sua sponte notis nominibus se coniungunt",
     "Occultationem WPA3 paucis momentis frangit",
     "Canali utitur quem nullum telephonum relinquere potest",
     "Vera puncta accessus exstinguit"
    ],
    "Nomen notum est, ergo telephonum ei credit."
   ],
   [
    "Double tagging, forma VLAN hopping, qua optione utitur?",
    [
     "VLAN nativo trunci",
     "VLAN vocis portus",
     "VLAN relay DHCP",
     "Celeritate uplink"
    ],
    "Ideo VLAN nativum numerus non usitatus esse debet."
   ],
   [
    "Aliquis purgamenta societatis scrutatur ut formas retis impressas inveniat. Quomodo hoc vocatur?",
    [
     "Dumpster diving",
     "Shoulder surfing",
     "Tailgating",
     "Phishing"
    ],
    "Machina quae chartas secat instrumentum securitatis est."
   ],
   [
    "Ignotus cum manibus plenis te rogat ut ianuam teneas. Quae est OPTIMA responsio?",
    [
     "Cum eo ad receptionem ire",
     "Ianuam tenere, et nomen eius rogare",
     "Ianuam sine verbo claudere",
     "Eum intromittere, et tunicam eius observare"
    ],
    "Comiter, et ianua clausa manet."
   ],
   [
    "Port security constituta est, sed show port-security «Disabled» dicit. Quid deest?",
    [
     "Versus qui eam accendit",
     "Index omnium inscriptionum MAC",
     "Totum commutatrum iterum incipere",
     "Servitor RADIUS in reti"
    ],
    "switchport port-security, nihil post eum."
   ],
   [
    "Quae ratio machinam in rete solum post verum aditum admittit?",
    [
     "802.1X",
     "Colatio MAC",
     "Port security",
     "Colatio URL"
    ],
    "Inscriptiones MAC describi possunt. Testimonium non potest, saltem non tam facile."
   ],
   [
    "Index accessus unum versum habet: deny tcp any any eq 23. In portu activus est. Quid ibi datis interretialibus fit?",
    [
     "Obstruuntur quoque",
     "Transeunt, solum Telnet obstruitur",
     "Transeunt, sed lente",
     "Ad alium portum mittuntur"
    ],
    "In fine stat invisibile «veta omnia»."
   ],
   [
    "Regula 10 totum rete permittit, regula 20 unum computatrum in eo vetat. Quid efficitur?",
    [
     "Computatrum adhuc permissum est",
     "Computatrum statim obstruitur",
     "Totum rete nunc obstruitur",
     "Index ut vitiosus recusatur"
    ],
    "Prima regula quae convenit decernit. Regula 20 numquam legitur."
   ],
   [
    "Servitor tuus interretialis ex interreti et ab intus attingi debet. Quo pertinet?",
    [
     "In subrete tectum (screened subnet)",
     "In zonam fidam",
     "In VLAN vocis",
     "In VLAN administrationis"
    ],
    "In hortum, non in conclave familiare."
   ],
   [
    "Quid PRIMUM cum novo commutatro facis?",
    [
     "Tesseram secretam praefinitam mutare",
     "Nomen cuiusque portus ponere",
     "Vim electricam qua eget metiri",
     "Omnia VLAN pro hospitibus creare"
    ],
    "Index tesserarum fabricae publicus est."
   ],
   [
    "Quomodo OPTIME foramen parietis tractas quo nemo utitur?",
    [
     "Portum eius in commutatro exstinguere",
     "Titulum super foramen ponere",
     "In rete hospitum id ponere",
     "Celeritatem eius ad 10 Mbit minuere"
    ],
    "Et pone eum in VLAN quod nusquam ducit."
   ],
   [
    "Quid inter colum URL et colum contentorum interest?",
    [
     "Alterum inscriptionem probat, alterum paginam",
     "Alterum domi operatur, alterum in officio",
     "Alterum virus obstruit, alterum usores obstruit",
     "Alterum epistulis est, alterum telae"
    ],
    "Inscriptio innocens videri potest dum pagina non est."
   ],
   [
    "Quae data occultatione disci servitoris muniuntur?",
    [
     "Data in quiete (at rest)",
     "Data in itinere (in transit)",
     "Data in fune",
     "Data in cuniculo"
    ],
    "Pro via TLS aut IPsec eges."
   ]
  ]
 }
};
