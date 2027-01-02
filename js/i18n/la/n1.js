/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n1, la. The fields are explained at fill() in js/i18n.js.
export default {
 "n-osi": {
  "title": "Septem tabulata",
  "body": "Duo computatra unam sententiam commutare volunt. Inter ea sunt coniunctores, vis electrica, inscriptiones, viae circum lineam fractam, linguae et programmata. Nemo de his omnibus simul cogitare potest. Itaque aliquis opus in septem tabulata divisit, et quodque tabulatum solum cum superiore et inferiore loquitur. Hoc est **exemplar OSI**. Nullum rete omnino sic aedificatum est, et omnis machinator retium in mundo eo cogitat.\n\n- **7 Applicatio** (Application): quid programma dicere velit. HTTP, DNS, SMTP.\n- **6 Praesentatio** (Presentation): qua forma. Codificatio, compressio, occultatio.\n- **5 Sessio** (Session): quis cum quo colloquitur, et pergitne adhuc?\n- **4 Transportatio** (Transport): ad quod programma, et perveneruntne omnia? **TCP** et **UDP** cum numeris portuum.\n- **3 Rete** (Network): ad quod rete, et qua via? Inscriptiones IP, **itineratra**, ICMP.\n- **2 Nexus datorum** (Data Link): ad quam machinam in hac linea? Inscriptiones MAC, **commutatra**, VLAN, tabellae.\n- **1 Physicum** (Physical): quomodo unum fit lux, tensio aut radius? Funes, coniunctores, hub.\n\n## Epistula in involucro in sacco\n\nSententia tua summo loco incipit. Quodque tabulatum quod desuper accepit in involucrum suum ponit, et in eo scribit quid idem tabulatum ex altera parte scire debeat. Haec est **incapsulatio**. Partes descendendo nomen mutant: **data** in summo, **segmentum** in strato 4 (cum UDP **datagramma**), **fasciculus** in strato 3, **tabella** in strato 2, et **bita** in filo. Ex altera parte quodque tabulatum involucrum suum aperit et cetera sursum tradit.\n\nItineratrum fasciculum aperit, inscriptionem IP inspicit, et eum in **novam tabellam** pro proxima linea ponit. Ergo inscriptiones MAC in quoque itineratro mutantur, et inscriptiones IP a primo computatro ad ultimum eaedem manent, nisi quis eas interpretatur. Haec sententia pluribus quaestionibus examinis respondet quam ulla alia.\n\n## Ad quid bonum sit\n\n«Difficultas strati 1 est» significat: surge et funem inspice. «Hoc stratum 7 est» significat: rete bene se habet, voca homines programmatis. Et est **stratum 8** non publicum, illud ante claviaturam. Cautus esto cum hoc ioco. Dimidio temporis stratum 8 recte dixit."
 },
 "n-osi-order": {
  "title": "Aedifica septem tabulata",
  "body": "Pone strata in ordine, a fune sursum. Numerus 1 tabulatum imum est.",
  "key": "Please Do Not Throw Sausage Pizza Away.",
  "ask": "Stratum",
  "rows": [
   "Physicum (Physical) | 1",
   "Nexus datorum (Data Link) | 2",
   "Rete (Network) | 3",
   "Transportatio (Transport) | 4",
   "Sessio (Session) | 5",
   "Praesentatio (Presentation) | 6",
   "Applicatio (Application) | 7"
  ],
  "after": "Sententia de placenta («Quaeso, noli placentam cum farcimine abicere») multas aetates technicorum per hoc examen duxit: **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way. Inversa est «All People Seem To Need Data Processing»."
 },
 "n-osi-match": {
  "title": "In quo tabulato habitat?",
  "body": "Quidque horum ad unum stratum pertinet. Ad quod?",
  "key": "MAC duo est, IP tria, portus quattuor.",
  "ask": "Stratum",
  "rows": [
   [
    "Commutatrum quod inscriptionem MAC quaerit",
    "2 Nexus datorum"
   ],
   [
    "Itineratrum quod viam secundum inscriptionem IP eligit",
    "3 Rete"
   ],
   [
    "Numerus portus 443",
    "4 Transportatio"
   ],
   [
    "Coniunctor fibrae cum pulvere",
    "1 Physicum"
   ],
   [
    "Petitio «GET /index.html»",
    "7 Applicatio"
   ],
   [
    "Textum in formam occultatam vertere, ut ratio docet",
    "6 Praesentatio"
   ],
   [
    "Duo colloquia eiusdem programmatis separata tenere",
    "5 Sessio"
   ]
  ],
  "after": "Re vera strata 5 ad 7 in unum confluunt, et conexio interretialis occultata (TLS) alicubi inter 4 et 7 sedet, prout quem rogas. In examine occultatio et forma ad stratum 6 pertinent."
 },
 "n-osi-walk": {
  "title": "Ascende per scalas",
  "body": "In quovis computatro Windows tabulata ascendere potes, uno mandato pro quoque. `Get-NetAdapter` stratum 1 et 2 rogat: estne nexus, et quam celer? `arp -a` stratum 2 monstrat: quae inscriptio MAC cuius vicini est? `ping` stratum 3 rogat: respondetne inscriptio?\n\n`Test-NetConnection WEB01 -Port 443` stratum 4 rogat: aperitne quis hanc ianuam? Et `Invoke-WebRequest` stratum 7 rogat: dicitne programma post ianuam aliquid sani?\n\n**Quodque tabulatum in inferiore stat.** Cum probatio superior succedit, omnia inferiora bene se habent, et tempus servas. Cum pagina interretialis aperitur, nemo funem probare debet.",
  "task": "Ascende a fune ad paginam interretialem: inspice adaptatrum, inspice vicinos, mitte ping ad `WEB01`, proba portum eius 443, et aperi paginam `http://portal`. Hoc ordine.",
  "key": "Si superius tabulatum respondet, inferiora bene se habent.",
  "linux": "`ip link`, `ip neigh`, `ping`, `nc -zv web01 443`, `curl`.",
  "anatomy": [
   "strata 1 et 2: linea",
   "stratum 2: vicini",
   "stratum 3: inscriptio",
   "stratum 4: ianua",
   "stratum 7: programma"
  ]
 },
 "n-boxes": {
  "title": "Capsae in armario",
  "body": "Armarium retis aperis et murum metalli cani cum luminibus vides. Omnia similia videntur. Intus quaeque capsa unum munus habet, et post hanc paginam eas discernere poteris rogando quid spectent.\n\n- **Commutatrum** machinas unius retis coniungit. Inscriptiones MAC spectat, et tabellam solum ad portum mittit ubi meta habitat.\n- **Itineratrum** retia coniungit. Inscriptiones IP spectat, et vias novit.\n- **Murus igneus** decernit quid transire liceat. Simplex inscriptiones et portus spectat. Ille «proximae generationis» intus inspicit, et scit quod programma loquatur.\n- **IDS** (systema quod intrusiones detegit) observat et clamat. **IPS** (systema quod intrusiones prohibet) in medio stat et sistit. IDS numquam quidquam frangere potest. IPS potest, et aliquando franget.\n- **Libratrum oneris** ante plures servitores pares stat et visitatores distribuit. Si unus servitor moritur, nemo animadvertit.\n- **Procurator** (proxy) petitiones pro alio facit. Colare, in diario scribere, exemplaria eorum quae multi petunt servare potest. **Procurator inversus** idem ex parte servitoris facit.\n- **NAS** capsa cum discis est quae per rete commune **fasciculos** offert. **SAN** rete proprium est quod **truncos** (blocks) offert: servitori ut discus internus videtur.\n- **Punctum accessus** pons inter radium et funem est. Cum plura quam pauca sunt, **moderator** ea omnia constituit, et homines ab uno ad proximum tradit.\n\nQuidque horum capsa metallica (**physicum**) aut programma in servitore (**virtuale**) esse potest. Munus idem est. Virtuale uno minuto describitur, et computatrum suum cum aliis communicat.\n\n## Tria munera sine capsa\n\n- **CDN** (rete contenta tradens) exemplaria paginae tuae per totum mundum servat, et omnes ea ex vicino accipiunt.\n- **VPN** cuniculus privatus per rete alienum est.\n- **QoS** (qualitas servitii) via raedis publicis reservata est. Cum linea plena est, colloquium telephonicum primum transit, et exemplar tutum exspectat. Viam latiorem non facit. Solum decernit quis exspectet.\n\nEt numerus: **TTL**, tempus vitae. Omnis fasciculus cum uno incipit, 128 in Windows, 64 in Linux, et quodque itineratrum unum demit. In nihilo fasciculus abicitur. Sine hoc fasciculus in circulo perditus in aeternum circumiret, una cum ceteris omnibus. In DNS eaedem tres litterae aliud significant: quot momenta responsum meminisse liceat."
 },
 "n-boxes-match": {
  "title": "Quem vocas?",
  "body": "Quodque horum votorum munus unius machinae est. Cuius?",
  "key": "Detectio clamat, prohibitio sistit. NAS fasciculos habet, SAN truncos.",
  "ask": "Machina",
  "rows": [
   [
    "«Distribue visitatores in tres servitores interretiales»",
    "Libratrum oneris"
   ],
   [
    "«Dic nobis cum quis oppugnat, sed numquam quidquam obstrue»",
    "IDS"
   ],
   [
    "«Siste impetum statim, etiam si interdum erras»",
    "IPS"
   ],
   [
    "«Da servitori datorum discum per rete»",
    "SAN"
   ],
   [
    "«Da officio locum fasciculis communibus»",
    "NAS"
   ],
   [
    "«Affer paginas omnibus, cola eas, et scribe id»",
    "Procurator (proxy)"
   ],
   [
    "«Coniunge duo retia officiorum nostrorum»",
    "Itineratrum"
   ],
   [
    "«Da 60 punctis accessus easdem optiones»",
    "Moderator sine filo"
   ]
  ]
 },
 "n-cloud": {
  "title": "Rete quod numquam tangis",
  "body": "In nube quoque retia, itineratra, muros igneos habes. Sed nemo quidquam portat. Describis quid velis, et uno minuto post exsistit. Hoc fieri potest quia munera capsarum programmata facta sunt, et hoc nomen habet: **NFV**, virtualizatio functionum retis.\n\nAngulus tuus in aedificio praebitoris nubis est **VPC**, nubes privata virtualis. Intus inscriptiones privatas tuas eligis. Initio conclave sine ianuis est. Deinde eas singulas addis.\n\n- **Porta interretialis** ianua prima est. Quod ei adiunctum est extrinsecus attingi potest, si inscriptionem publicam habet.\n- **Porta NAT** ianua est sine ansa extrinsecus. Servitores tui renovationes petere possunt, et nemo intrare potest.\n- **Grex securitatis retis** (network security group) index regularum circum machinam est, ut parvus murus igneus. **Index securitatis retis** (network security list) index regularum circum totam partem retis est. Roga de quoque: valetne pro machina an pro subreti?\n- Ad aedificium tuum ducit aut **VPN** per interrete, vile et hodie post meridiem paratum, aut linea privata ut **Direct Connect**, quae cara est, hebdomades postulat, et semper eandem celeritatem habet.\n\n## Cuius est?\n\n**Publica**: praebitor omnibus. **Privata**: tibi soli. **Hybrida**: utraque, coniuncta. Et quid conducis? **IaaS** machina vacua est, et systema operandi tua cura est. **PaaS** locus programmati tuo est, et omnia infra non sunt cura tua. **SaaS** programma perfectum est, ut cista epistularum in navigatro.\n\n## Tria verba quae similiter sonant\n\n**Scalabilitas**: crescere potest cum vis. **Elasticitas**: sua sponte crescit *et decrescit*, die Black Friday et sabbato proximo. **Multitenancy** (multi incolae): multi emptores in eodem aedificio habitant, et nemo vicinos audit. Haec ratio est, et praebitores multam pecuniam impendunt ut vera maneat.\n\nInscriptio retis nubilosi decem momentis eligitur, et per annos dolet. Si eadem est atque illa in officio tuo, duo numquam sine dolore coniungi possunt. Ergo antequam premis: aperi formam inscriptionum."
 },
 "n-cloud-match": {
  "title": "Inveni verbum",
  "body": "Aliquis id verbis communibus explicat. Quomodo vocatur?",
  "key": "Elasticum significat id etiam minus fieri.",
  "ask": "Verbum nubis",
  "rows": [
   [
    "Servitoribus nostris renovationes petere licet, sed nemo extrinsecus eos attingere debet",
    "Porta NAT"
   ],
   [
    "Servitor interretialis ex toto mundo attingi debet",
    "Porta interretialis"
   ],
   [
    "Nostrum rete saeptum apud praebitorem",
    "VPC"
   ],
   [
    "Die Veneris sua sponte 40 machinae factae sunt, et die Solis iterum duae",
    "Elasticitas"
   ],
   [
    "Programmate perfecto in navigatro utimur et nihil curamus",
    "SaaS"
   ],
   [
    "Machinam virtualem vacuam accipimus et systema ipsi instituimus",
    "IaaS"
   ],
   [
    "Itineratrum et murus igneus quae solum ut programmata exsistunt",
    "NFV"
   ],
   [
    "Linea privata ab officio nostro ad praebitorem, non per interrete",
    "Direct Connect"
   ]
  ]
 },
 "n-shapes": {
  "title": "Forma retis",
  "body": "Pinge machinas ut puncta et conexiones ut lineas. Imago quam accipis est **topologia**, et tibi dicit quid fiat cum una linea rumpitur. Semper hanc quaestionem pone: *quid si haec abest?*\n\n- **Stella**, etiam **hub and spoke** dicta: omnia ex uno puncto in medio pendent. Simplex et vilis. Una linea fracta unam machinam laedit. Medium fractum omnes laedit.\n- **Mesh** (rete contextum): omnes cum omnibus coniuncti sunt (plenum), aut cum pluribus (ex parte). Vix quidquam id frangere potest. Cum 5 locis mesh plenum 10 lineis eget, cum 10 locis 45, et tum ratio pecuniae advenit. Formula est n × (n − 1) ÷ 2.\n- **Punctum ad punctum**: duo fines tantum, ut linea inter duo aedificia.\n- **Hybrida**: mixtura. Hanc in omni vera societate invenies, quia nemo omnia uno die cogitavit.\n\n## Officium: tres ordines\n\nMagna retia tribus tabulatis aedificantur. Stratum **accessus** est ubi homines funes inserunt. Stratum **distributionis** commutatra accessus colligit, inter VLAN dirigit, et regulas tenet. **Core** (nucleus) via magna est: celer, duplex, et sine opinionibus. In aedificio medio distributio et nucleus saepe idem par machinarum sunt. Hoc est **collapsed core** (nucleus contractus).\n\n## Centrum datorum: spine et leaf\n\nServitores plerumque cum aliis servitoribus loquuntur. Itaque quodque pegma commutatrum **leaf** accipit, et quodque leaf cum omni commutatro **spine** coniunctum est, et numquam cum alio leaf. A quovis servitore ad quemvis alium semper eadem brevis via est: leaf, spine, leaf. Si plus capacitatis tibi opus est, spine adde.\n\nQuod nos ad regiones ventorum ducit. **Septentrio-meridies** (north-south) sunt data quae centrum datorum intrant aut relinquunt: emptor paginam aperit. **Oriens-occidens** (east-west) sunt data inter servitores intus. Vetus murus igneus ad introitum solum septentrionem-meridiem videt. Oppugnator qui iam intus est ab oriente ad occidentem movetur, et ideo retia moderna etiam inter conclavia custodes ponunt."
 },
 "n-shapes-match": {
  "title": "Nomina formam",
  "body": "Sex descriptiones, sex formae.",
  "key": "Quid fit si haec linea abest?",
  "ask": "Topologia",
  "rows": [
   [
    "Quadraginta tabernae cum sede principali coniunctae sunt, et non inter se",
    "Hub and spoke"
   ],
   [
    "Quattuor centra datorum, quodque cum linea ad quodque aliorum",
    "Mesh plenum"
   ],
   [
    "Quodque commutatrum pegmatis cum omnibus superioribus commutatris coniunctum est, et numquam cum alio commutatro pegmatis",
    "Spine et leaf"
   ],
   [
    "Una linea radii inter officium et horreum trans viam",
    "Punctum ad punctum"
   ],
   [
    "Unum par commutatrorum opus nuclei et distributionis facit",
    "Nucleus contractus"
   ],
   [
    "Accessus, distributio, nucleus, quisque cum machinis suis",
    "Tres ordines"
   ]
  ]
 },
 "n1-check": {
  "title": "Probatio scientiae: forma retis",
  "q": [
   [
    "In quo strato exemplaris OSI commutatrum laborat quod solum inscriptiones MAC spectat?",
    [
     "Stratum 2",
     "Stratum 1",
     "Stratum 3",
     "Stratum 4"
    ],
    "Inscriptiones MAC ad stratum nexus datorum pertinent."
   ],
   [
    "Fasciculus tria itineratra transit. Quid in via mutatur?",
    [
     "Inscriptiones MAC",
     "Inscriptiones IP",
     "Numeri portuum",
     "Ipse nuntius"
    ],
    "Omne itineratrum eum in novam tabellam pro proxima linea ponit. Inscriptiones IP solum mutantur ubi quis eas interpretatur."
   ],
   [
    "Quod est nomen unitatis in strato transportationis cum TCP?",
    [
     "Segmentum",
     "Tabella",
     "Fasciculus",
     "Bitum"
    ],
    "Segmentum in 4, fasciculus in 3, tabella in 2, bita in 1."
   ],
   [
    "Paginam interretialem in servitore per nomen eius aperire potes. Quae harum probationum huic conexioni adhuc utilis est?",
    [
     "Nulla, omnia strata inferiora operantur",
     "Probatio funis cum probatro",
     "Ping ad portam praefinitam",
     "Inspectio luminum commutatri"
    ],
    "Si stratum 7 respondet, omnia infra se ipsa modo probaverunt."
   ],
   [
    "Quid in incapsulatione fit?",
    [
     "Quodque stratum datis caput suum addit",
     "Quodque stratum data denuo occultat",
     "Data in plures funes dividuntur",
     "Itineratrum omnes inscriptiones removet"
    ],
    "Omne tabulatum partem desuper acceptam in involucrum suum ponit."
   ],
   [
    "Societas de impetibus audire vult, sed falsus clamor numquam opus interrumpere debet. Quid OPTIME convenit?",
    [
     "IDS",
     "IPS",
     "Procurator (proxy)",
     "NAS"
    ],
    "Detectio solum spectat. Prohibitio in via stat, cum omnibus consequentiis."
   ],
   [
    "Servitor datorum repositorio truncorum per rete celere proprium eget. Quid hoc est?",
    [
     "SAN",
     "NAS",
     "CDN",
     "VPN"
    ],
    "Trunci SAN sunt, fasciculi NAS."
   ],
   [
    "Colloquia interrumpuntur simulac nocturnum opus describendi nimis mature incipit. Linea celerior fieri non potest. Quid adiuvat?",
    [
     "QoS quae data vocis praefert",
     "CDN pro vocibus colloquiorum servatis",
     "TTL altior pro fasciculis vocis",
     "Alter servitor DNS in officio"
    ],
    "QoS decernit quis exspectet cum via plena est."
   ],
   [
    "Ad quid campus TTL fasciculi IP est?",
    [
     "Prohibet fasciculos in aeternum circumire",
     "Fasciculum per aliquot momenta occultat",
     "Dicit quam magnus fasciculus fieri possit",
     "Ordinem fasciculorum dat"
    ],
    "Omne itineratrum unum demit, et in nihilo fasciculus abicitur."
   ],
   [
    "Servitores in subreti privato nubis renovationes petere debent, sed ex interreti attingi non debent. Quo eges?",
    [
     "Porta NAT",
     "Porta interretiali",
     "Inscriptione publica",
     "CDN"
    ],
    "Foras, ita. Intro, non."
   ],
   [
    "Taberna interretialis vespere ad viginti servitores crescit et noctu ad tres decrescit, nemine quidquam faciente. Quomodo hoc vocatur?",
    [
     "Elasticitas",
     "Multitenancy",
     "Redundantia",
     "Nubes hybrida"
    ],
    "Scalabilitas est quod crescere potest. Elasticitas est quod onus sua sponte sequitur, in utramque partem."
   ],
   [
    "Programmatores tui solum programma suum afferre volunt, neque systema operandi curare. Quod exemplar est?",
    [
     "PaaS",
     "IaaS",
     "SaaS",
     "VPC"
    ],
    "Suggestus conductus est, programma tuum est."
   ],
   [
    "Quid tibi nubes privata virtualis (VPC) dat?",
    [
     "Tuum rete separatum apud praebitorem",
     "Tuum aedificium apud praebitorem",
     "Computatrum privatum sub mensa tua",
     "Lineam gratuitam inter duos praebitores"
    ],
    "Inscriptiones tuas et ianuas tuas, in aedificio quod cum aliis communicas."
   ],
   [
    "Sex loca in mesh pleno coniuncta sunt. Quot lineis opus est?",
    [
     "15",
     "6",
     "12",
     "36"
    ],
    "6 × 5 ÷ 2."
   ],
   [
    "Duo servitores virtuales in eodem centro datorum data commutant. Quae regio haec est?",
    [
     "Oriens-occidens (east-west)",
     "Septentrio-meridies (north-south)",
     "Hub and spoke",
     "Punctum ad plura puncta"
    ],
    "Septentrio-meridies centrum datorum intrat aut relinquit."
   ],
   [
    "In reti spine et leaf, cum quo commutatrum leaf coniunctum est?",
    [
     "Cum omni commutatro spine",
     "Cum omni alio leaf",
     "Cum uno commutatro spine",
     "Solum cum itineratro nuclei"
    ],
    "Ideo via semper aeque brevis est."
   ],
   [
    "Officium medium uno pari commutatrorum ut nucleo et distributione utitur. Quomodo haec forma vocatur?",
    [
     "Nucleus contractus (collapsed core)",
     "Mesh ex parte",
     "Tres ordines",
     "Spine et leaf"
    ],
    "Duo ex tribus tabulatis in unum cadunt."
   ],
   [
    "Commutatrum programmate in servitore substituitur quod idem munus facit. Quomodo hoc consilium vocatur?",
    [
     "Virtualizatio functionum retis",
     "Multitenancy strati retis",
     "Qualitas servitii functionibus",
     "Incapsulatio machinarum retis"
    ],
    "NFV: munus manet, capsa abit."
   ]
  ]
 }
};
