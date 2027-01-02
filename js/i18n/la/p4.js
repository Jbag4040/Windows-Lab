/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter p4, la. The fields are explained at fill() in js/i18n.js.
export default {
 "p-ransom": {
  "from": [
   "Sofia Brandt, praefecta Rationum",
   "Telephonum, 08:12"
  ],
  "title": "Fasciculi cum nova terminatione",
  "body": "\"Fasciculi nostri terminationem miram habent, `.locked`, et nullus aperitur. Et in scrinio fasciculus textualis est qui dicit *read me now*. Dum tecum loquor, iam alius accedit.\"\n\nFasciculi in `FS01` sunt, in `D:\\Shares\\Finance`. In disco `E:` exemplaria proximarum noctium servantur. Alicubi in societate unum computatrum hoc ipso momento strenue laborat, et dum legis, celerius fit.",
  "key": "Separa, rationem claude, testimonia serva, restitue. Hoc ordine.",
  "expect": [
   [
    "Computatrum quod id facit ad servitorem fasciculorum iam non pervenit.",
    "Computatrum infectum (`WS-021`) adhuc coniunctum est et pergere potest."
   ],
   [
    "Ratio usurpata nunc nihil facere potest.",
    "Ratio Danielis Okafor adhuc valet cum eadem tessera."
   ],
   [
    "Fasciculi Rationum redierunt et legi possunt.",
    "Saltem unus fasciculus Rationum adhuc deest aut cryptatus est."
   ],
   [
    "Testimonia adhuc adsunt: nuntius extortorum et programma in computatro.",
    "Nuntius abest, aut acta eventuum purgata sunt. Vigiles et cautores ea petent."
   ],
   [
    "`C:\\Reports\\incident.txt` dicit quid scias: `Source:`, `Account:`, `Contained:` et `Restored:`.",
    "Nuntius `C:\\Reports\\incident.txt` deest, mancus est, aut computatrum non nominat."
   ]
  ],
  "direction": "Servitor fasciculorum scit quis fasciculos apertos habeat. Primum siste, deinde restitue. Ordine inverso eum nutris.",
  "debrief": "Ordo omnia decrevit. Index officialis CISA ab eodem gradu incipit: inveni quae systemata tacta sint, et statim ea **separa**. Computatrum a reti disiunge, et accensum relinque, quia memoria eius fortasse clavem et testimonium continet.\n\nDeinde ratio, deinde via reditus, et tum demum quaestiones. Qui primum restituit, videt etiam novos fasciculos cryptari.\n\nHaec societas de nuntio ridere potuit, una tantum causa: exemplar servatum bonum erat, et ratio rationarii ad id pervenire non poterat."
 },
 "p-nonames": {
  "from": [
   "Omnes",
   "07:25, omnia telephona simul"
  ],
  "title": "Nihil nomen habet",
  "body": "\"Nihil valet.\" Hoc tempore verum est. Nulla porta, nulli disci, nullus introitus, nullum interrete, nulla impressio. Conaris ad servitorem coniungi et legis: nomen solvi non potest. Nullum nomen, in nulla machina.\n\nIn pariete iuxta mensam tuam folium pendet quod aliquis ante annos impressit: `DC01 10.20.0.10`, `DC02 10.20.0.11`, `FS01 10.20.0.20`, `WEB01 10.20.0.30`, `HV01 10.20.0.40`, `PRN01 10.20.0.50`. `DC01` machina virtualis in `HV01` est, et `DC02` machina propria.\n\nPowerShell e longinquo inscriptiones sine nomine non amat. Vult inscriptionem in indice hospitum fidorum (`Set-Item WSMan:\\localhost\\Client\\TrustedHosts`), et vult tesseras tuas.",
  "key": "DNS erat. Labora cum inscriptionibus, et vicarium proba priusquam eo egeas.",
  "expect": [
   [
    "Nomina iterum valent, in sede principali et in altera.",
    "Computatra nomina adhuc solvere non possunt."
   ],
   [
    "`DC01` iterum currit.",
    "Machina virtualis `DC01` adhuc exstincta est."
   ],
   [
    "**Uterque** moderator dominii quaestionibus DNS respondet, et post renovationem quoque respondebit.",
    "Alter ex duobus servitoribus DNS non currit, aut sponte non incipiet. Tum proximus defectus singularis omnia iterum prosternet."
   ],
   [
    "Index hospitum fidorum late patens non relinquitur.",
    "TrustedHosts in `ADM01` `*` continet. In discrimine id intellegi potest. In crastinum non potest."
   ]
  ],
  "direction": "Si nomina non valent, labora cum numeris. Uter moderatorum vivit, et cur non respondet?",
  "debrief": "`DC01` hora 07:20 concidit. Parvus eventus esse debuit, quia alter adest. Sed in `DC02` aliquis ante 19 dies ministerium DNS inhibuerat, et nemo animadverterat, quia `DC01` omnibus respondebat. Duo retia salutis, et alterum iam hebdomades in solo iacebat.\n\nMaximi defectus raro unus magnus error sunt. Parvus sunt qui in vetustiorem et tacitum incidit. Proba rotam vicariam. Et folium in pariete serva, in charta."
 },
 "p-timeroot": {
  "from": [
   "Consilium fabricationis, deinde omnes",
   "08:00"
  ],
  "title": "Horologium omnium",
  "body": "Omne horologium societatis undecim minutis praecurrit, et emptores ante vos animadverterunt: signa exspirant antequam valent, et argentaria pecunias a Rationibus missas reicit, quia \"ex futuro veniunt\". Computatra quae manu corrigis post aliquod tempus iterum falsa sunt.\n\nIn dominio computatra moderatorem interrogant, et moderatores `DC01` interrogant. `DC01` fontem certum in interreti interrogare debet, `0.pool.ntp.org`. Machina virtualis in `HV01` est. Die Veneris `HV01` novam tabulam principalem accepit.",
  "key": "Tempus radicem habet. Ibi refice, et filum ad hospitem praecide.",
  "expect": [
   [
    "Horologium `DC01` rectum est.",
    "Horologium `DC01` adhuc falsum est."
   ],
   [
    "`DC01` tempus a vero fonte accipit, non ab hospite suo.",
    "`DC01` adhuc nullum fontem temporis externum interrogat."
   ],
   [
    "Hospes horologium `DC01` iam non corrigit.",
    "Hyper-V horologium `DC01` adhuc suo aptat. Post minutum error redibit."
   ],
   [
    "Ministerium temporis in utroque moderatore currit.",
    "Ministerium temporis in aliquo moderatore dominii non currit."
   ]
  ],
  "direction": "Tempus sursum sequere: quis quem interrogat? Summo loco duo fontes de eodem horologio certant.",
  "debrief": "Tempus ab una machina defluit: a moderatore qui munus PDC emulatoris habet. Si hic falsus est, omnes falsi sunt, simul et in summa concordia. Ideo introitus adhuc valebat: Kerberos horologia inter se comparat, non cum sole.\n\nHyper-V machinis suis tempus suum dat, quod vulgaribus beneficium est. Radici dominii circulum facit. Microsoft suadet ut ibi exstinguatur et verus fons temporis nominetur."
 },
 "p-replication": {
  "from": [
   "Mensa auxilii",
   "10:15"
  ],
  "title": "Duae veritates",
  "body": "\"Hoc mirum sonabit. Tesseram usoris restitui. In aliis computatris nova valet, in aliis vetus tantum. Novus minister hesternus in sede principali exstat, in altera non exstat. Et Priya in grege est *et* in grege non est, prout quem interrogo.\"\n\nFine hebdomadis consultor servitores \"duravit\". Nuntius eius 40 paginas habet. Murus ignifer valere debet, inspectores id postulant, et recte postulant.",
  "key": "Duo responsa ad unam quaestionem: proba replicationem.",
  "expect": [
   [
    "Duo moderatores iterum inter se loqui possunt.",
    "Replicatio inter `DC01` et `DC02` adhuc deficit."
   ],
   [
    "Mutationes proximorum duorum dierum advenerunt.",
    "Coniunctio adest, sed ex eo tempore nihil exscriptum est. Noli casui relinquere quando id fiat."
   ],
   [
    "Murus ignifer `DC02` valet.",
    "Murum moderatoris dominii exstinxisti. Regula vitium erat, non murus."
   ],
   [
    "Uterque moderator examen suum superat.",
    "Nemo `DC02` post refectionem examinavit (`dcdiag`), aut unum ex ministeriis eius sistitur."
   ]
  ],
  "direction": "Duo responsa ad eandem quaestionem, prout quem interrogas. Quando hi duo postremum inter se locuti sunt, et quid inter eos stat?",
  "debrief": "Nuntius id \"RPC obsoletum\" vocavit. Porta est per quam moderatores dominii iam 25 annos mutationes suas inter se exscribunt, et adhuc faciunt. Regula mala non erat. Nemo quaesiverat quid ex ea penderet.\n\nSi moderatores plus quam circiter 180 dies non loquuntur, numquam iterum loqui debent. Ideo replicatio in probationem hebdomadalem pertinet. Durare rectum et necessarium est, et mutatio est ut omnis alia: in una machina probata, cum indice eorum quae postea adhuc valere debent."
 },
 "p-massdisable": {
  "from": [
   "Omnes qui in IT non sunt",
   "08:10"
  ],
  "title": "Omnes dimissi sunt",
  "body": "\"Ratio tua inhibita est. Administratorem systematis adi.\" Ianua, horreum, Rationes, Venditio. Praefecta Rationum in limine tuo stat et scire vult num quid sit quod ei dici debeat.\n\nHora 07:48 aliquid factum est. Tiro tuus suadet: `Get-ADUser -Filter * | Enable-ADAccount`. Id celere esset. Etiam omnes reduceret qui umquam societatem reliquerunt.",
  "key": "Revoca secundum acta, non secundum sensum. Et da omni scripto locum ubi sistat.",
  "expect": [
   [
    "Quinque ministri iterum laborare possunt: Priya, Daniel, Sofia, Tomas et Lucia.",
    "Saltem una ex quinque rationibus adhuc inhibita est. Si eam iam aperueras: aliquid eam iterum inhibuit."
   ],
   [
    "Jordan Hale, qui Octobri abiit, foris manet.",
    "Ratio Jordanis Hale valet. Octobri societatem reliquit."
   ],
   [
    "Quidquid id fecit, post horam iterum facere non potest.",
    "Opus quod hoc effecit adhuc valet, et singulis horis currit."
   ],
   [
    "`C:\\Reports\\hr-sync.txt` rem iis explicat qui non aderant: `Cause:`, `Effect:`, `Fix:`, `Prevention:`.",
    "Nuntius `C:\\Reports\\hr-sync.txt` deest aut mancus est."
   ]
  ],
  "direction": "Acta securitatis `DC01` omnem rationem inhibitam norunt, horam, et **quis id fecerit**. Primum causam siste, deinde hunc ipsum indicem revoca.",
  "debrief": "Index a Cura Hominum vacuus advenerat. Scriptum quaesivit \"quis in indice non est?\" et responsum accepit: omnes. Id ipsum fecit quod iussum erat, celeriter et sine dubitatione. Hoc est quod automatio facit.\n\nRefectio actis usa est, non memoria. Quinque rationes nominant, et eas ab illa separant quae Octobri bona causa inhibita est. Cautio unus versus est: si index vacuus est, aut si plures quam paucae rationes mutarentur, siste et hominem interroga."
 },
 "p-nightadmin": {
  "from": [
   "Mara Lindqvist, IT",
   "In via ad opus, 08:12"
  ],
  "title": "03:12",
  "body": "\"Systema nostrum mihi nuntiavit me hac nocte hora 03:12 rationem creavisse. Hora 03:12 dormiebam. Nihil adhuc tetigi, in autoraeda sedeo. Computatrum meum mecum est. Potesne incipere?\"\n\nNuntius rationem `helpdesk01` nominat. Acta in `DC01` sunt, et Mara dicit: \"Si ego illi essem, primum in servitorem interretialem issem. Foris adiri potest.\" Pone omnia quae tetigerunt adhuc aperta esse.",
  "key": "Rationes, sessiones, revocationes: claude omnia tria, et acta serva.",
  "expect": [
   [
    "Ratio aliena iam nihil facere potest.",
    "`helpdesk01` adhuc valet, aut adhuc in `Domain Admins` est."
   ],
   [
    "Ratio furto ablata novam tesseram habet.",
    "Ratio qua intrusores primum usi sunt adhuc eam tesseram habet quam norunt."
   ],
   [
    "Nemo alienus in `WEB01` intus est.",
    "Sessio aut programma intrusorum in `WEB01` adhuc currit."
   ],
   [
    "Nullam viam habent qua sponte redeant.",
    "In `WEB01` aliquid eos singulis horis revocat."
   ],
   [
    "Vestigia intacta sunt.",
    "Acta quae impetum probant absunt."
   ],
   [
    "`C:\\Reports\\intrusion.txt` habet `Timeline:`, `Accounts:`, `Systems:` et quid sit `Open:`.",
    "Nuntius `C:\\Reports\\intrusion.txt` deest, aut rationem et servitorem non nominat."
   ]
  ],
  "direction": "Viam eorum sequere: quis rationem creavit, unde haec persona intravit, et quid ibi reliquit? Tria eos intus tenent: rationes, sessiones, et aliquid quod revocat.",
  "debrief": "Intrusores, cum semel intus sunt, iam non festinant. Domi se collocant: ratio cum nomine taedioso, pensum quod ut Windows sonat, sessio quae aperta manet. Si rationem tantum inhibes, duo ex tribus manent.\n\nMaram ex `Domain Admins` pro opere cotidiano tollere proximum consilium esset. Ratio vulgaris quae etiam administrator est ex una tessera ablata societatem ablatam facit.\n\nRem continuisti, et finita non est. Servitor in quo aliquis quinque horas administrator fuit denuo aedificatur, non purgatur."
 },
 "p-shares": {
  "from": [
   "Tota sedes principalis",
   "07:15"
  ],
  "title": "Omnes fasciculi, nullae ianuae",
  "body": "Discus systematis `FS01` noctu periit. Collega vigilans Windows in novo disco instituit et discum datorum coniunxit. \"Omnes fasciculi adsunt, probavi. Hora quinta cubitum ii.\"\n\nFasciculi adsunt, et nemo ad eos pervenire potest. Communicationes in registro veteris disci systematis servabantur. In computatro tuo index ex Octobri est: `C:\\Reports\\shares-2026.csv`.",
  "key": "Communicationes in registro vivunt. Exscribe eas die quieto.",
  "expect": [
   [
    "Omnes tres communicationes exstant, cum veteribus nominibus et scriniis.",
    "Saltem una ex tribus communicationibus deest aut ad falsum scrinium ducit."
   ],
   [
    "Rationes in scrinio suo laborare possunt, et solae Rationes.",
    "Rationes fasciculos suos mutare non possunt, aut alii eos legere possunt."
   ],
   [
    "Aditus ad communicationes is est qui in indice stat.",
    "Permissiones communicationum cum indice non congruunt."
   ],
   [
    "Fasciculi et permissiones eorum propriae mutatae non sunt.",
    "Permissiones ipsorum scriniorum mutatae sunt. Laesae non erant."
   ]
  ],
  "direction": "Index omnia tibi dicit quae registrum oblitum est. Crea communicationes ut dicit, et proba cum eo qui intrare debet et cum eo qui non debet.",
  "debrief": "Permissiones fasciculorum in disco datorum servantur, iuxta fasciculos. Communicationes in registro servitoris servantur. Cum discus systematis perit, unum ex duobus superest.\n\nIndex ex Octobri mane servavit. Unus versus ad eum faciendum opus fuit: `Get-SmbShare | Get-SmbShareAccess | Export-Csv`. Exemplaria servata data servant. Litterae eas res servant quae in nullo fasciculo sunt."
 },
 "p-switch": {
  "from": [
   "Lucia Santos, Sedes 2",
   "E telephono suo privato, 07:20"
  ],
  "title": "Commutator omnia oblitus est",
  "body": "\"Electricitas decem minuta afuit. Nunc rediit, omnia lumina lucent, et nihil valet: nec duo computatra nec machina pittaciorum. Autocarrum hora nona venit.\"\n\nCommutator `SW-BR2` respondet. Acta eius dicunt eum configurationem ex Augusto anni proximi cepisse. Inter nuntios tuos est `C:\\Reports\\sw-br2-ports.txt`, quod multo recentius est.",
  "key": "Quod servatum non est exstat usque ad proximum defectum electricitatis.",
  "expect": [
   [
    "Ad utrumque computatrum et ad machinam pittaciorum perveniri potest.",
    "Ad unum saltem ex tribus instrumentis sedis adhuc perveniri non potest."
   ],
   [
    "Linea ad sedem principalem tacta non est.",
    "Nexus superior commutatoris mutatus est."
   ],
   [
    "Proximus defectus electricitatis taediosus erit.",
    "Configuratio servata non est. Refecisti usque ad proximum defectum electricitatis."
   ]
  ],
  "direction": "Compara quod commutator de portis suis dicit cum eo quod documentum dicit.",
  "debrief": "Commutator duas configurationes habet: eam quae currit et eam quam initio capit. Quindecim menses homines priorem mutaverant et numquam servaverant. Omnia valebant, donec electricitas defecit. In foris fabricatorum haec quaestio iterum iterumque venit, et primum responsum semper est: servavistine?\n\n`write memory` in fine omnis mutationis, et exemplar configurationis alio loco."
 },
 "p-lockout": {
  "from": [
   "Collega tuus Jonas",
   "Ad mensam tuam, pallidissimus, 11:30"
  ],
  "title": "Regula quae auctorem suum exclusit",
  "body": "\"Inscriptio ex `203.0.113.0/24` erat quae servitorem nostrum interretialem semper explorabat. Hoc rete in `WEB01` claudere volui. Consilium retis iuxta apertum habebam, et puto me falsum versum exscripsisse. Sessio mea congelata est. Ex reti servitorum nemo iam intrat, et eum renovare non audeo.\"\n\nEmptoribus porta adhuc valet. `WEB01` machina virtualis in `HV01` est, et via per hospitem rete non requirit.",
  "key": "Antequam claudis, viam reditus para. Et ianuam nosce quae rete non requirit.",
  "expect": [
   [
    "`WEB01` iterum ex `ADM01` administrari potest.",
    "`ADM01` ad `WEB01` adhuc coniungi non potest."
   ],
   [
    "Rete quod voluit clausum est.",
    "Explorator ex `203.0.113.0/24` ad servitorem interretialem adhuc pervenit. Opus primum perfectum non est."
   ],
   [
    "Murus ignifer valet, et porta numquam interrupta est.",
    "Murus exstinctus est, servitor renovatus est, aut porta non respondet."
   ]
  ],
  "direction": "Per hospitem intra. Ibi quaere regulas quae claudunt, et inspice quas inscriptiones claudant.",
  "debrief": "Omnis qui muros igniferos e longinquo curat hoc semel fecit, et qui negant non diu id faciunt. Regula quae claudit omnem regulam vincit quae permittit.\n\nSimplex tutela est: ante mutationem periculosam viam reditus para. Pensum destinatum quod regulam post decem minuta tollit uno versu constat. Si adhuc intrare potes, pensum deles. Si non potes, coffeam bibis et exspectas.\n\nEt comis esto erga Jonam. Post duo minuta ad te venit, non post duas horas."
 },
 "p-growing": {
  "from": [
   "Custodia",
   "Monitum grave, 15:52"
  ],
  "title": "Discus qui te spectante impletur",
  "body": "\"`WEB01`: 14 GB in C: vacant.\" Post duo minuta: \"12 GB\". Deinde: \"11 GB\". Calculatore non eges ut videas quo hoc exeat, et porta in eo disco vivit.\n\nOmne mandatum quod scribis paulum temporis sumit, et discus non exspectat.",
  "key": "Primum epitonium, deinde situla.",
  "expect": [
   [
    "Discus iam non crescit.",
    "Quidquid discum implet adhuc laborat."
   ],
   [
    "Saltem 60 GB in C: vacant.",
    "In C: adhuc nimis parum spatii est."
   ],
   [
    "Post proximam renovationem iterum non incipit.",
    "Post proximam renovationem iterum incipiet."
   ],
   [
    "Porta valet, et acta eius propria integra sunt.",
    "Porta non respondet, aut acta hospitum eius quoque deleta sunt."
   ]
  ],
  "direction": "Si navicula impletur, a situla non incipis. Qui fasciculus crescit, et quis eum scribit?",
  "debrief": "Si fasciculum primum delevisses, 71 GB habuisses et falsum securitatis sensum, et proximum monitum inter cenam. Ergo: maximum fasciculum cum novissimo die inveni, processum qui eum scribit inveni, processum siste, ministerium inhibe, et deinde purga.\n\nVenditor ad probationem acta accurata accenderat, cum comi monito ut iterum exstinguerentur. Monita in actis eventuum nemo legit."
 },
 "p-hostpatch": {
  "from": [
   "Collega vigiliae nocturnae",
   "Traditio, 07:30"
  ],
  "title": "Currit, sanus est, adiri non potest",
  "body": "\"Hospes `HV01` novos rectores retis accepit. Omnia viridia. Omnes machinae virtuales currunt, probavi.\" Recte dicit. Currunt. Et tamen `FS01`, `PRN01` et `WEB01` non respondent, et telephona sonant.\n\n`DC01` in eodem hospite est, et valet. Servitores Harborpine in VLAN 20 pertinent.",
  "key": "Currere non est adiri posse. Compara eum qui valet cum iis qui non valent.",
  "expect": [
   [
    "Ad `FS01`, `PRN01` et `WEB01` iterum perveniri potest.",
    "Saltem unus ex tribus servitoribus adhuc non respondet."
   ],
   [
    "Usores id sentiunt: fasciculi, impressio et porta.",
    "A computatris usorum unum ex ministeriis adhuc deest."
   ],
   [
    "Nulla machina propter hoc renovata est.",
    "Servitor renovatus est. Intus nihil vitii erat."
   ],
   [
    "`DC01` est ubi erat.",
    "Rete `DC01` quoque mutavisti, qui solus valebat."
   ]
  ],
  "direction": "Una machina valet et tres non valent, in eodem hospite. Compara quattuor: cui commutatori coniunctae sunt, et in qua VLAN sunt?",
  "debrief": "Machina virtualis filum virtuale habet. Post renovationem rectorum commutator denuo creatus erat, et duo fila in solo iacebant. Tertium in recto commutatore insertum erat, in falsa VLAN. Intra machinas nihil vitii erat, ergo renovatio nihil mutavisset.\n\n\"Currit\" status machinae est, non ministerii. Post curationem proba quibus usores utantur: fasciculum, paginam, chartam impressam."
 },
 "p-friday": {
  "from": [
   "Quattuor tesserae sex minutis",
   "Dies Veneris, 16:40"
  ],
  "title": "Dies Veneris, 16:40",
  "body": "\"Porta iacet.\" \"Omnes disci communes absunt.\" \"Nemo imprimere potest.\" Et custodia addit: \"`DC02`: DNS non respondet.\" Tramen tuum hora 17:30 abit.\n\nQuattuor systemata, quattuor greges, quattuor initia conventus. Proximis hebdomadibus vidisti plures defectus eodem minuto raro plures causas habere. Si singulos reficis, celer esto, et paratus id iterum facere.",
  "key": "Quattuor defectus, unum minutum, una causa. Siste, omnia refice, tacitos proba, scribe.",
  "expect": [
   [
    "Porta, disci communes et impressio usoribus valent.",
    "Saltem unum ex tribus ministeriis adhuc deest. Si iam redierat: aliquid id iterum stitit."
   ],
   [
    "Alter servitor DNS iterum respondet.",
    "Ministerium DNS in `DC02` non currit."
   ],
   [
    "Omnia ministeria tacta iterum sponte incipiunt, tacita quoque.",
    "Saltem unum ministerium adhuc inhibitum est. Sex tacta sunt, et quattuor tantum telephonum sonare fecerunt."
   ],
   [
    "Causa exstincta est.",
    "Causa communis adhuc valet, et intra horam iterum feriet."
   ],
   [
    "`C:\\Reports\\friday.txt` fabulam narrat: `Cause:`, `Effect:`, `Fix:`, `Prevention:`.",
    "Nuntius `C:\\Reports\\friday.txt` deest aut mancus est."
   ]
  ],
  "direction": "Quid quattuor servitores eodem minuto commune habent? Acta eventuum eorum dicunt quid iis factum sit. Deinde quaere quis ad omnes quattuor pervenire possit.",
  "debrief": "Unum scriptum, in interreti inventum, cum promisso in primo versu. Summis iuribus cucurrit in ea una machina quae ad omnes ceteras pervenire potest. Hospes administrationis tuus clavis ad omnia est, et haec species clavis commodatae est.\n\nOrdo iterum doctrina fuit: primum causa communis, deinde ministeria, et deinde duo tacita de quibus nemo vocaverat. `W32Time` die Martis tessera facta esset, nomine \"tessera falsa\".\n\nDeinde nuntius, dum horas adhuc scis. Tramen tuum hora 17:30 abit, et tu in eo eris."
 },
 "p-badupdate": {
  "from": [
   "Tota societas",
   "Dies Lunae, 08:05"
  ],
  "title": "Die Veneris renovatum, die Lunae terror",
  "body": "Nemo imprimere potest. In `PRN01` ministerium impressorium uno secundo post omne initium perit. Ordo vacuus est, ergo hoc tempore documentum laesum non est.\n\nHebdomade proxima omnia recta erant. Monitum venditoris machinarum impressoriarum in `C:\\Reports\\advisory.txt` est. Nemo in `PRN01` intus est, ergo eum renovare tibi licet. In ceteris servitoribus renovationes manent.",
  "key": "Quam minimum tolle, a quam paucissimis, et cum die reditus.",
  "expect": [
   [
    "Ministerium impressorium currit, et currere pergit.",
    "Ministerium impressorium in `PRN01` non currit."
   ],
   [
    "Sola renovatio vitiosa ab eo sublata est. Ceterae adhuc adsunt.",
    "Renovatio vitiosa in `PRN01` adhuc valet, aut sustulisti etiam unam qua egebas."
   ],
   [
    "Ceteri servitores renovationes suas servaverunt nec denuo incepti sunt.",
    "Renovationem a servitore sustulisti qui tactus non erat, aut aliquem renovavisti."
   ],
   [
    "Homines iterum imprimere possunt.",
    "Ad `PRN01` perveniri non potest."
   ]
  ],
  "direction": "Quid mutatum est ex quo postremum valebat? Et quomodo sarcina sine fenestra tollitur?",
  "debrief": "Renovatio quae aliquid frangit consilium inter duo pericula est. Cum ea nemo imprimere potest. Sine ea foramen apertum manet. Uni servitori, octo diebus, cum die quo correcta editio veniet, hoc bonum consilium est. Omnibus servitoribus malum fuisset.\n\nScribe: qui servitor, quae renovatio, usque ad quem diem. Renovatio sublata quam omnes obliti sunt peior est quam ipsa ruina."
 },
 "p-recyclebin": {
  "from": [
   "Novus tiro",
   "Ad mensam tuam, pallidus, 08:20"
  ],
  "title": "Duo homines absunt",
  "body": "\"Duas veteres rationes probationis delere debebam. Puto me falsos versus notavisse. Rationes modo vocaverunt. Duo homines iam intrare non possunt. Iam... iam non exstant.\"\n\nDaniel Okafor et Sofia Brandt sunt. Cista recuperationis Active Directory accensa est. In eadem cista Jordan Hale iacet, cuius ratio ante duos menses consulto deleta est.",
  "key": "Restitue, numquam denuo crea. Et gratias age ei qui statim venit.",
  "expect": [
   [
    "Daniel et Sofia iterum exstant et intrare possunt.",
    "Saltem una ex duabus rationibus adhuc deest."
   ],
   [
    "**Eaedem** rationes sunt quae antea, non novae cum eodem nomine.",
    "Novas rationes creavisti. Similes videntur, sed Windows eas non novit: vetera iura, fasciculi et formae alius numeri sunt."
   ],
   [
    "Cum fasciculis suis laborare possunt, sine nova tessera.",
    "Fasciculos suos aperire non possunt, aut novam tesseram acceperunt."
   ],
   [
    "Jordan Hale in cista mansit.",
    "Reduxisti etiam rationem quae consulto deleta erat."
   ]
  ],
  "direction": "Neminem crea. In cistam inspice, duos ipsos extrahe, et proba quid secum attulerint.",
  "debrief": "Usor nomen non est, sed longus numerus, SID. Omnia iura societatis ex eo pendent. Nova ratio cum eodem nomine peregrinus fuisset qui Danieli similis est. Cista ipsum exemplar reddit, cum gregibus et tessera sua.\n\nEt tiro: intra decem minuta venit, et aperte dixit. Ideo hoc quinque minuta duravit, non quinque dies. Dic ei hoc antequam de ulla alia re loqueris. Deinde ostende quomodo obiectum contra deletionem fortuitam tueatur."
 },
 "p-dnsfake": {
  "from": [
   "Priya Nair, Venditio",
   "Colloquium scriptum, 08:15"
  ],
  "title": "Porta paulo aliter videtur",
  "body": "\"Num porta nova forma est? Insigne paulo obscurum est, et navigatrum me de testimonio monuit. Id pressione removi et tesseram meam bis scripsi, sed me non admittit.\"\n\nIn `WS-033` laborat. Ex altera sede Tomas (`BR2-WS07`) idem monitum nuntiat. Ipse **nihil** scripsit. Vera porta in `WEB01` est.",
  "key": "Monitum testimonii in situ tuo signum periculi est. Sequere nomen ad inscriptionem, et mutationem ad rationem eius.",
  "expect": [
   [
    "Nomen `portal` iterum ad `WEB01` ducit, omnibus qui quaerunt.",
    "Saltem unum computatrum adhuc ad falsam inscriptionem pervenit. Fortasse vetus responsum adhuc meminit."
   ],
   [
    "In DNS nullum vestigium falsae inscriptionis restat.",
    "Falsa tabula adhuc in zona est."
   ],
   [
    "Tessera Priyae oppugnatori nihil valet, et ipsa novam eligere debet.",
    "Priya tesseram suam in falsa pagina scripsit, et adhuc valet."
   ],
   [
    "Ratio quae tabulam mutavit iam nocere non potest.",
    "Ratio quae hoc fecit adhuc valet. Acta servitoris DNS nomen eius norunt."
   ],
   [
    "Tomas in pace relictus est.",
    "Tomas nullam tesseram scripsit. Frustra eum exclusisti."
   ]
  ],
  "direction": "Pagina falsa non est, inscriptio est. Quo ducit nomen, et quis id mutavit?",
  "debrief": "Omnia quae Priya vidit indicium erant: insigne obscurum, monitum, tessera quae non valet. Nuntiavit, et id pluris valuit quam ullus murus ignifer.\n\nIanua vetus ratio ministerii erat: sex annos sine nova tessera, et in `Domain Admins`, quia \"aliter machinae impressoriae non valebant\". Talis in omni fere societate est. Quaere eas antequam alius quaerat.\n\nOrdo: primum oppugnatori clavem adime, deinde tabulam refice, deinde memoriam computatrorum purga, et deinde tesseram."
 },
 "p-defaced": {
  "from": [
   "Emptor",
   "Epistula cum imagine quadri, 07:58"
  ],
  "title": "Nova pagina prima",
  "body": "\"Debetne hoc ita videri?\" Pagina prima portae salutationem ostendit alicuius qui se *n1ghtfl00d* vocat. Rectores veram paginam **nunc** recipere volunt. Mara scire vult quomodo intraverit, et fasciculos alienos ut testimonia requirit.\n\nIn `WEB01` situs in `C:\\inetpub\\portal` est. Exemplar diei Veneris proximi in `C:\\Backup\\portal-2026-11-13` est. Pone, quaeso, testimonia in `C:\\Evidence` in eodem servitore.",
  "key": "Quaere quid novum sit, non tantum quid fractum sit. Testimonia, foramen, refectio.",
  "expect": [
   [
    "Hospites veram portam iterum vident.",
    "Pagina prima adhuc vera non est."
   ],
   [
    "Postica oppugnatoris e situ abest.",
    "Alicubi sub `C:\\inetpub` adhuc fasciculus oppugnatoris est. Post horam redibit."
   ],
   [
    "Fasciculi eius ut testimonia servati sunt, ambo.",
    "In `C:\\Evidence` pagina mutata aut fasciculus occultus deest. Sine iis nemo invenire potest quid factum sit."
   ],
   [
    "Non iam omnes in situm scribere possunt.",
    "Scrinium adhuc `Everyone` permittit ut id mutet. Ea via intrandi fuit."
   ]
  ],
  "direction": "Ordina fasciculos secundum tempus. Quid hac nocte mutatum est, et quid novum est? Serva, ianuam claude, et deinde purga.",
  "debrief": "Damnum quod videbatur unus fasciculus erat, et omnes eum solum spectabant. Periculosus nomen innoxium habebat et in scrinio imaginum iacebat. Si paginam primam tantum restituis, fenestram reficis et furem in cella relinquis.\n\nPrimum testimonia, deinde foramen, deinde refectio. In vera vita unus gradus amplius sequitur: servitori in quo concha aliena cucurrit iam non confiditur. Denuo aedificatur, et omnes tesserae quae in eo erant mutantur."
 },
 "p-powerout": {
  "from": [
   "Aedituus",
   "Telephonum, 06:20"
  ],
  "title": "Lumina iterum lucent",
  "body": "\"Electricitas rediit. Quattuor horas afuit. Pilae electricae tam diu non duraverunt. In conclavi vestro magnus iterum murmurat.\" Is `HV01` est. Omnes eius machinae virtuales exstinctae sunt.\n\nPost quadraginta minuta prima vigilia incipit. Consilium huius casus in `C:\\Reports\\start-plan.txt` est.",
  "key": "Primum nomina, deinde fasciculi, deinde cetera. Consilium in charta esse debet.",
  "expect": [
   [
    "Omnes quattuor servitores currunt, et `TEST01` exstincta est.",
    "Unus ex quattuor servitoribus exstinctus est, aut `TEST01` currit."
   ],
   [
    "`DC01` primum incepisti, et `FS01` ante ceteros duos.",
    "Ordo non is erat qui in consilio stat. Ministeria quae ante moderatorem dominii incipiunt neminem inveniunt quem interrogent."
   ],
   [
    "Ministerium `ShipSync` currit.",
    "Gradus 2 duas partes habet. Ministerium `ShipSync` nondum currit."
   ],
   [
    "Prima vigilia laborare potest: fasciculi, impressio, porta.",
    "Fasciculi, impressio aut porta nondum valent."
   ]
  ],
  "direction": "Primum consilium lege, deinde alium post alium incipe. Et quemque proba antequam proximus eo egeat.",
  "debrief": "Omnia simul tribus minutis celerius et una hora tardius fuissent: servitores sine nominibus, ministeria sine introitu, et errores qui machinae fractae videntur.\n\nConsilium bonum erat, et aliquis id die quieto scripserat. Dixit etiam quando perfeceris: non cum machinae currunt, sed cum aliquis fasciculum aperire potest. Si societas tua tale folium non habet, scribe id. Una pagina satis est, in charta, quia eo die servitor fasciculorum exstinctus erit."
 },
 "p-exfil": {
  "from": [
   "Praebitor interretis",
   "Telephonum, 07:10"
  ],
  "title": "Aliquid effertur",
  "body": "\"Linea vestra ex hora undecima noctis plena celeritate mittit. Id apud vos insolitum est. Debetne ita esse?\" Non debet. Secundum iteratorem data ex `FS01` veniunt, servitore fasciculorum.\n\nMara in tramine est et scribit: *Siste. Nihil dele. Scire volo **quo** eat et **quid** ablatum sit.* Pone id, quaeso, in `C:\\Reports\\exfil.txt`.",
  "key": "Processus, initium, ratio: omnia tria siste. Et omnem fasciculum serva.",
  "expect": [
   [
    "Nihil iam e servitore exit.",
    "Programma adhuc mittit."
   ],
   [
    "Iterum non incipiet.",
    "Proximo servitoris initio pergit. Aliquid programma incipit."
   ],
   [
    "Ratio qua utebatur iam cum vetere tessera non valet.",
    "Oppugnator adhuc rationem validam novit: eam sub qua programma currebat."
   ],
   [
    "Testimonia adhuc adsunt.",
    "Programma aut configurationem eius delevisti. Mara te rogaverat ne id faceres."
   ],
   [
    "Nota pro Mara dicit quo data ierint, et quod scrinium ablatum sit.",
    "In `C:\\Reports\\exfil.txt` destinatio aut origo deest. Configuratio programmatis utramque novit."
   ]
  ],
  "direction": "Quis foras loquitur? Coniunctio processum habet, processus fasciculum habet, et fasciculus vicinum habet cum optionibus.",
  "debrief": "Nomen bene electum erat. *OneDrive Sync Helper* sonat ut aliquid quod semper aderat. Verum in `ProgramData` non est, in servitore fasciculorum non currit, et cum nuda inscriptione non loquitur.\n\nTria id vivum tenebant: processus, pensum et ratio. Si unum omittis, hac nocte redibit. Et nihil delevisti. Configuratio dicit quid ablatum sit, et id ipsum societas nunc scire debet, quia leges sunt de iis quos certiores facere debet, et quam cito."
 },
 "p-spray": {
  "from": [
   "Custodia securitatis",
   "Monitum grave, 07:00"
  ],
  "title": "Una tessera omnibus",
  "body": "\"Multi introitus irriti in `DC01` ex hora quarta et dimidia. Rationes diversae, semper unus tantum aut duo conatus.\" Nulla ratio clausa est. Id ipsum in hac re mirum est.\n\nInveni unde venerit, et num unus ex conatibus successerit. Computatrum unde venit e reti exire debet, sed **accensum** manere debet, propter investigationem. Commutator alterius sedis est `SW-BR2` (`netadmin`).",
  "key": "Pauci conatus in multis rationibus: quaere eum qui successit.",
  "expect": [
   [
    "Computatrum unde impetus venit a reti abscissum est.",
    "Computatrum oppugnans adhuc ad omnia pervenire potest. Inscriptio eius in omni inscriptione stat."
   ],
   [
    "Adhuc accensum est.",
    "Computatrum exstinctum aut renovatum est. Omnia quae in memoria eius erant absunt."
   ],
   [
    "Ratio quae cecidit novam tesseram habet aut clausa est.",
    "Unus ex conatibus successit, et haec ratio adhuc valet. Quaere introitus qui **non** irriti fuerunt (4624)."
   ],
   [
    "Alterum sedis computatrum adhuc laborare potest, et rationes innocentes intactae sunt.",
    "Plus abscidisti quam opus erat, aut rationes mutavisti in quas nemo intravit."
   ]
  ],
  "direction": "Conatus irriti numerum 4625 habent, prosperi 4624. Omnes inscriptionem nominant unde venerunt.",
  "debrief": "Plerumque aliquis multas tesseras in una ratione temptat, et ratio post quinque conatus clauditur. Hic contra erat: **una** tessera in **omnibus** rationibus, deinde mora, deinde proxima. Nulla ratio finem attingit, et nullum monitum sonat. In societate aliquot centenorum hominum semper aliquis tesseram habet qualis est *Autumn2026!*.\n\nIdeo introitus prosper inter irritos gravissimus actorum versus est. Et ideo tesserae longae, index vetitarum et alter testis plus iuvant quam ullus finis."
 },
 "p-inspection": {
  "from": [
   "Kalendarium tuum",
   "Dies Lunae, 06:30"
  ],
  "title": "Nemo adhuc vocavit",
  "body": "*Probatio matutina.* Nulla tessera est. Nullum monitum est. Aedificium adhuc tenebrosum est, et hora octava inspectores veniunt.\n\nIndex probationis in `C:\\Reports\\checklist.txt` est. Brevis est, et ad quinque servitores pertinet. Refice quod invenis, et de singulis versum in `C:\\Reports\\morning-check.txt` scribe. Nemo tibi dicit quot sint.",
  "key": "Scito quale solitum sit. Quaere quid differat, antequam alius id sentiat.",
  "expect": [
   [
    "Omnia ministeria quibus societas eget currunt, et cras sponte incipient.",
    "In uno ex servitoribus ministerium grave exstinctum est. Post horam omnes imprimere volent."
   ],
   [
    "In omni disco satis spatii est, et nihil deletum est quo aliquis egeat.",
    "Unus discus adhuc minus quam 15 centesimas vacuas habet, aut nimis multum deletum est."
   ],
   [
    "Murus ignifer ubique valet, in omnibus formis.",
    "In uno ex servitoribus murus in una forma exstinctus est."
   ],
   [
    "Nulla ratio clausa est.",
    "Aliquis hodie mane intrare non poterit."
   ],
   [
    "Opera societatis valent.",
    "Opus destinatum exstinctum est, et tale quod tum demum desiderabis cum sero erit."
   ],
   [
    "Acta tua servitores nominant in quibus aliquid invenisti.",
    "In `C:\\Reports\\morning-check.txt` saltem unus servitor deest in quo aliquid vitii erat."
   ]
  ],
  "direction": "Omnes quinque servitores idem interroga, quinquies. Inspice quid differat, et nihil crede quod tantum quietum videtur.",
  "debrief": "Hora octava inspectores venerunt, et nihil factum est. Nemo tibi gratias egit. Nemo ne scivit quidem.\n\nHic optimus huius artis dies est. Non exspectavisti donec aliquid doleret. Sciebas quale solitum esset, quinque servitores quinque res interrogavisti, et refecisti quod differebat. Exemplar servatum inhibitum pessimo anni die inventum esset.\n\nSi huc solus pervenisti, centum tesseras solvisti. Audivisti, inspexisti, cogitavisti et probavisti, et tum demum aliquid mutavisti. Cetera omnia in hoc munere usus sunt, et nunc scis quid usus sentiatur."
 }
};
