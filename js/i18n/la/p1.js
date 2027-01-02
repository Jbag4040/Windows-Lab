/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter p1, la. The fields are explained at fill() in js/i18n.js.
export default {
 "p-holiday": {
  "from": [
   "Priya Nair, officina vendendi",
   "Telephonum, 08:06"
  ],
  "title": "Ex feriis reversa",
  "body": "«Duae hebdomades in Lusitania, et oblita sum quod signum exclamationis in fine veniat. Quinque temptavi. Nunc dicit rationem meam exclusam esse. Tesserae nunc memini, vere. Potesne me simpliciter admittere?»\n\nVocem eius agnoscis, et eam eo numero revocavisti qui in indice telephonico est.",
  "key": "Exclusionem tollere unum est, nova tessera aliud. Fac minus.",
  "expect": [
   [
    "Priya iterum inire potest.",
    "Ratio eius (`p.nair`) adhuc exclusa est."
   ],
   [
    "Tesseram suam servat. Eius meminit, neque novam petivit.",
    "Tessera eius mutata est. Ratio exclusa tantum recludenda est."
   ],
   [
    "Regula tesserarum societatis manet ut est.",
    "Regula omnium propter unum hominem mutata est."
   ]
  ],
  "direction": "Ratio in Active Directory habitat. Inspice eam primum, et deinde fac minimum quod adiuvat.",
  "debrief": "Exclusa non idem est ac oblita. Post quinque falsos conatus dominium rationem ad tempus claudit, ut coniectantes tardet. Tessera adhuc valet. Nova plus laboris ei attulisset, in telephono, in tabella, in omni coniunctione servata, et quaeque earum eam cras iterum excludere potest."
 },
 "p-forgot": {
  "from": [
   "Sofia Brandt, praefecta pecuniae",
   "Ad ianuam tuam, 08:20"
  ],
  "title": "Schedula domi est",
  "body": "Sofia die Veneris tesseram mutavit, in schedula scripsit, et schedulam in sinum pallii posuit. Pallium domi est. Ante te cum signo societatis stat; itaque non dubium est quae sit.\n\nConventus eius post decem minuta incipit.",
  "key": "Restitutio duos gradus habet: tesseram temporariam, et officium eam mutandi.",
  "expect": [
   [
    "Sofia novam tesseram habet quam ei dicere potes.",
    "Ratio eius (`s.brandt`) adhuc veterem tesseram habet."
   ],
   [
    "Tesseram eius non diutius quam per unum initum nosces: suam eligere debet.",
    "Ratio in proximo initu mutationem tesserae non poscit."
   ],
   [
    "Ratio eius valet, et tessera adhuc ut ceterorum omnium exspirat.",
    "Ratio inhabilis aut exclusa est, aut tessera eius iam numquam exspirat."
   ]
  ],
  "direction": "Restituere et recludere diversa cmdlets sunt. Post restitutionem una praeterea proprietas rationis valet.",
  "debrief": "Secundus gradus is est qui oblivioni datur: `-ChangePasswordAtLogon $true`. Sine eo moderator ex hoc tempore tesseram praefectae pecuniae novit, et nemo probare potest quis quid cum ea fecerit.\n\nSignum quoque valet. Si eadem petitio per telephonum aut per colloquium venit, revoca eo numero quem iam habes. Ab auxilio usorum novam tesseram petere una ex simplicissimis viis in societatem irrumpendi est."
 },
 "p-printall": {
  "from": [
   "Receptio",
   "Telephonum, 08:12, et deinde sex aliae vocationes"
  ],
  "title": "Nemo imprimere potest",
  "body": "Ex hora octava nulla machina impressoria in aedificio respondet. Omnia documenta per servitorem imprimendi `PRN01` eunt. Collega ministerium ibi iam bis iterum incepit. «Unum secundum currit, et deinde iterum abest.»\n\nDuo documenta in ordine hominum sunt qui ad conventum ierunt et ea impressa invenire exspectant.",
  "key": "Ministerium quod in omni initio moritur aliqua re suffocatur. Inveni hanc unam rem.",
  "expect": [
   [
    "Ministerium imprimendi in `PRN01` currit, et currere pergit.",
    "Ministerium imprimendi in `PRN01` non currit."
   ],
   [
    "Duo sana documenta adhuc in ordine sunt.",
    "Saltem unum ex sanis documentis abest."
   ],
   [
    "Ministerium post novum initium adhuc sua sponte incipit.",
    "Genus initii ministerii mutatum est."
   ]
  ],
  "direction": "Si ministerium statim post initium iterum moritur, roga acta eventuum in quo laboraverit.",
  "debrief": "Unum corruptum documentum totum aedificium stitit. Ministerium imprimendi in initio scrinium suum legit, fracto fasciculo occurrit, et moritur. Multi libelli tibi dicunt ut omnia in hoc scrinio deleas. Valet, et laborem ceterorum omnium quoque abicit. Acta eventuum unum fasciculum nominaverunt; itaque eum solum removere poteras."
 },
 "p-locked": {
  "from": [
   "Sofia Brandt, praefecta pecuniae",
   "Colloquium, 17:20"
  ],
  "title": "Ad mutandum clausus",
  "body": "«`budget-2027.xlsx` dicit se a Daniele Okafor ad mutandum clausum esse. Daniel usque ad crastinum diem in aeroplano est. Antequam abiit mihi dixit omnia servata esse, et computatrum suum simpliciter adhuc accensum esse. Fasciculo hoc vespere egeo.»\n\nFasciculus in communicatione `Finance` est, in servitore `FS01`. Alii quoque homines in hoc servitore laborant.",
  "key": "Claude unum fasciculum apertum, non servitorem.",
  "expect": [
   [
    "Nemo iam rationem sumptuum apertam tenet.",
    "Fasciculus adhuc sub nomine Danielis apertus est."
   ],
   [
    "Fasciculi aliorum hominum aperti manent.",
    "Fasciculum quoque alicuius clausisti qui nunc ipsum laborat."
   ],
   [
    "Servitor non iterum inceptus est, et ratio sumptuum adhuc adest.",
    "Servitor aut ministerium fasciculorum eius interruptum est, aut fasciculus abest."
   ]
  ],
  "direction": "Servitor scit quis quem fasciculum apertum habeat. Clausura ad apertum fasciculum pertinet, non ad hominem.",
  "debrief": "Clausura in documento non est. Exsistit quia unum computatrum fasciculum in servitore adhuc apertum tenet. `Close-SmbOpenFile` hanc ipsam coniunctionem secat. Quod Daniel non servavisset periret, et ideo sententia «mihi dixit omnia servata esse» gravissima pars tesserae erat."
 },
 "p-dns": {
  "from": [
   "Priya Nair, officina vendendi",
   "Telephonum, 09:15"
  ],
  "title": "Interrete valet, societas non valet",
  "body": "«In interreti omnia bene sunt, et celere etiam est. Sed porta abest, disci mei absunt, et Outlook tesseram vult quam non accipit. Nepos meus hoc computatrum fine hebdomadis in interreti celerius fecit. Computatrorum peritissimus est.»\n\nComputatrum eius est `WS-033`.",
  "key": "Computatra dominii servitores DNS dominii rogant, et eos solos.",
  "expect": [
   [
    "`WS-033` servitores DNS societatis rogat, et eos solos.",
    "Computatrum adhuc servitore DNS utitur qui societatem non novit."
   ],
   [
    "Porta in computatro eius per nomen suum aperitur.",
    "Ex `WS-033` `portal.harborpine.example` non aperitur."
   ],
   [
    "Computatrum inscriptionem suam adhuc sua sponte accipit.",
    "Inscriptio nunc manu posita est. Haec proxima tessera erit."
   ]
  ],
  "direction": "Publica nomina valent et interna non valent. Quis quaestionibus huius computatri respondet?",
  "debrief": "Computatrum in dominio servitores DNS dominii rogare debet, et neminem alium. Servitor publicus celer et amicus est, et de `portal.harborpine.example` numquam audivit. Tum omnia deficiunt quae dominio egent: initus, disci, machinae impressoriae, regulae. Neque servitorem publicum ut secundum addere adiuvat, quia Windows eum quolibet tempore rogare potest."
 },
 "p-full": {
  "from": [
   "Sofia Brandt, praefecta pecuniae",
   "Epistula, 10:02"
  ],
  "title": "Nullus iam locus est",
  "body": "«Computatrum meum dicit discum C: plenum esse. Outlook iam non mittit, et Excel servare non potest. Quaeso, noli quicquam delere quo egeo.»\n\nComputatrum eius est `WS-047`. In eo laborat dum id inspicis.",
  "key": "Ordina per magnitudinem, decerne per locum.",
  "expect": [
   [
    "Saltem 50 GB in disco C: `WS-047` libera sunt.",
    "In disco C: adhuc nimis parum spatii liberum est."
   ],
   [
    "Documenta Sofiae integra sunt, magnum quoque tabularium epistularum.",
    "Aliquid ex documentis eius abest. Hoc unum erat quod petivit."
   ],
   [
    "Laborare pergere poterat: nullum novum initium, et nemo exclusus est.",
    "Computatrum eius iterum inceptum est, aut sessio eius finita est, dum laborabat."
   ]
  ],
  "direction": "Noli coniectare. Ordina fasciculos per magnitudinem, et specta ubi quisque eorum habitet antequam decernis.",
  "debrief": "Maximus fasciculus in disco tabularium epistularum eius erat, et is delendus non erat. Duo proximi fasciculi temporarii programmatis erant quod corruerat. Magnitudo tibi dicit ubi spectes. Locus et dies tibi dicunt num liceat."
 },
 "p-uptime": {
  "from": [
   "Daniel Okafor, officina pecuniae",
   "Colloquium, 11:40"
  ],
  "title": "Septuaginta unus dies",
  "body": "«Hodie omnia paulo mira sunt. Quaestio nihil invenit, sonus abest, et renovationes instituere vult et deinde non facit. Potesne id reparare? Sed in media clausura mensis sum, cum fere novem fenestris apertis. Quinque minuta cessare possum cum omnia servavero. Tantum **dic mihi in quadro** antequam quicquam facis.»\n\nComputatrum eius est `WS-021`. Celeriter invenis id ex 71 diebus currere.",
  "key": "Servitores fenestram accipiunt. Homines monitionem accipiunt.",
  "expect": [
   [
    "Novum initium `WS-021` in via est.",
    "Nullum novum initium huic computatro constitutum est."
   ],
   [
    "Daniel saltem decem minuta ad opus servandum accipit.",
    "Minus quam decem minuta habet, aut computatrum iam sub manibus eius iterum inceptum est."
   ],
   [
    "In quadro suo legere potest quid futurum sit.",
    "Nullus nuntius in quadro eius erat."
   ]
  ],
  "direction": "Unum vetus mandatum omnia tria uno versu facere potest: iterum incipere, exspectare, dicere cur.",
  "debrief": "Post 71 dies cum sex renovationibus semi institutis honesta reparatio novum initium est. Pars peritorum omnia circa id sunt: hora, causa, numerus vocandus. `shutdown /a` id revocaret si misericordiam rogat."
 },
 "p-rdp": {
  "from": [
   "Sofia Brandt, praefecta pecuniae",
   "Petitio probata, 13:05"
  ],
  "title": "Domo, ab crastino die",
  "body": "Sofia unum mensem domi laborabit, et computatro officii sui `WS-047` per mensam longinquam per VPN uti vult. Petitio probata est. Nunc nemo cum hoc computatro hac via se coniungere potest.\n\nInspectores anno proximo clarissime dixerunt quis moderator esse possit. Illa non potest.",
  "key": "Optio, murus ignifer, grex. Et numquam moderatores.",
  "expect": [
   [
    "`WS-047` coniunctiones mensae longinquae ex reti accipit.",
    "Portus 3389 `WS-047` non respondet."
   ],
   [
    "Sofiae hac via inire licet.",
    "Sofia in grege non est cui se coniungere licet."
   ],
   [
    "Moderatrix non est, murus ignifer accensus est, et probatio in gradu retis adhuc requiritur.",
    "Computatrum minus tutum est quam antea: proba moderatores, murum igniferum, probationem in gradu retis."
   ]
  ],
  "direction": "Tres ianuae clausae sunt: ministerium recusat, murus ignifer prohibet, et homo in indice non est.",
  "debrief": "Mensa longinqua tribus rebus simul eget, et pleraeque tesserae de ea post duas finiuntur. Celeris via est usorem moderatorem localem facere, quia moderatoribus semper se coniungere licet. Statim valet, et in perpetuum manet. Grex `Remote Desktop Users` ad hoc ipsum exsistit."
 },
 "p-drive": {
  "from": [
   "Mara Lindqvist, IT",
   "Trans mensam, 08:30"
  ],
  "title": "Discus qui ad annum praeteritum spectat",
  "body": "«Ceterum die Veneris `FS-OLD` exstinximus. Communicatio `Public` nunc in `FS01` habitat. Omnes novum discum per regulam acceperunt, nobis duobus exceptis, quia in falso grege sumus. Potesne tuum inspicere?»\n\nIn tua statione laboris es. Discus tuus `P:` crucem rubram ostendit, et index telephonicus quo eges in eo est.",
  "key": "Littera disci compendium est. Cum servitor migrat, iterum id describe.",
  "expect": [
   [
    "Discus `P:` ad communicationem `Public` in novo servitore ducit.",
    "Discus `P:` ad communicationem in `FS01` non ducit."
   ],
   [
    "Index telephonicus in eo aperitur.",
    "Fasciculus `P:\\phone-list.txt` aperiri non potest."
   ],
   [
    "Nihil iam ad veterem servitorem spectat.",
    "Unus ex discis tuis adhuc ad `FS-OLD` ducit."
   ]
  ],
  "direction": "Littera disci tantum compendium ad communicationem est. Specta quo ducat, deinde describe novum.",
  "debrief": "Discus coniunctus nomen in tuo computatro est loco in alio. Cum locus migrat, nomini dicendum est. In societatibus hoc per regulam fit, et semper aliquis est quem regula non attingit. Ideo quoque multi moderatores nomine servitoris omnino non utuntur, sed communi nomine ut `files.harborpine.example`."
 },
 "p-excel": {
  "from": [
   "Daniel Okafor, officina pecuniae",
   "Telephonum, 14:10"
  ],
  "title": "Excel non respondet",
  "body": "«Excel congelatum est. Fenestra alba est, et parvus circulus ex quarta parte horae vertitur. Tabula nihil refert, eam iterum facere possum. Sed in Word epistulam ad argentariam habeo quam nondum servavi. **Quaeso, noli Word tangere.** Ne mure quidem eo pervenire possum.»\n\nComputatrum eius est `WS-021`.",
  "key": "Siste eum qui haeret. Roga quid superesse debeat.",
  "expect": [
   [
    "Congelatum Excel abiit.",
    "Congelatus processus Excel adhuc currit."
   ],
   [
    "Word adhuc apertum est, cum epistula.",
    "Word quoque clausum est. Epistula ad argentariam periit."
   ],
   [
    "Daniel adhuc initum habet, et computatrum eius iterum inceptum non est.",
    "Sessio eius finita est, aut computatrum iterum inceptum est."
   ]
  ],
  "direction": "Enumera processus eius cum titulis fenestrarum. Unus eorum non respondet.",
  "debrief": "Unus processus, per nomen aut per numerum, et nihil aliud. Novum initium Excel quoque reparavisset, et epistula eo periisset. Cum aliquis tibi dicit quid superesse debeat, hoc pars operis fit."
 },
 "p-vpn": {
  "from": [
   "Priya Nair, officina vendendi",
   "Telephonum ex area curruum clientis, 15:30"
  ],
  "title": "VPN negat",
  "body": "«VPN tesseram meam accipit, cogitat, et deinde dicit me veniam non habere. Epistulae valent. Sofia eodem VPN omni hebdomade domo utitur, et ei valet. Domina mea id probavit, tessera etiam est.»\n\nTessera exsistit, a praefecta venditionum probata. Ante duas hebdomades cum verbo «done» clausa est.",
  "key": "Uni valet, alteri non: compara duas.",
  "expect": [
   [
    "Priyae per VPN se coniungere licet.",
    "Priya in grege non est cui VPN uti licet."
   ],
   [
    "Hoc ius accepit et nullum aliud.",
    "Greges eius recti non sunt: in `GG-Sales` et `GG-VPN-Users` esse debet, et nusquam alibi."
   ],
   [
    "Nemo accessum amisit.",
    "Aliquis qui antea VPN uti poterat nunc non potest."
   ]
  ],
  "direction": "Sofiae valet et Priyae non valet. Compara duas.",
  "debrief": "Cum aliquid uni homini valet et alteri non, compara duos homines antequam technicam examinas. Discrimen unus grex erat. «Veniam non habes» alia sententia est quam «falsa tessera»: systema sciebat quae esset, et in indice suo nihil de ea habebat.\n\nPost mutationem iterum se coniungere debet, quia greges in initu leguntur."
 },
 "p-clock": {
  "from": [
   "Priya Nair, officina vendendi",
   "Telephonum, 08:45"
  ],
  "title": "Novem minuta ante tempus",
  "body": "«Ex hodierno mane porta tesseram meam iterum iterumque vult, et disci communes dicunt nullum servitorem initus praesto esse. Tessera recta est, in computatro Danielis valet. Oh, et computatrum meum putat conventum meum horae nonae iam coepisse.»\n\nComputatrum eius est `WS-033`.",
  "key": "Recta tessera, ubique repudiata: specta horologium.",
  "expect": [
   [
    "Horologium `WS-033` cum dominio congruit.",
    "Horologium computatri adhuc falsum est."
   ],
   [
    "Ministerium temporis currit, et post novum initium quoque curret.",
    "Ministerium temporis stat, aut proximo tempore sua sponte non incipiet."
   ],
   [
    "Computatrum tempus suum a dominio sumit.",
    "Computatrum alium de tempore rogat, et non dominium."
   ]
  ],
  "direction": "Ultima sententia vocationis fabula inanis non est.",
  "debrief": "Kerberos tesseram tum tantum accipit cum duo horologia minus quam quinque minutis differunt. Aliter tessera surrepta in perpetuum valeret. Itaque falsum horologium prorsus ut falsa tessera videtur. Horologium manu ponere usque ad crastinum diem adiuvisset. Causa ministerium inhabile erat."
 },
 "p-readonly": {
  "from": [
   "Daniel Okafor, officina pecuniae",
   "Colloquium, 09:10"
  ],
  "title": "Fasciculus quem nemo servare potest",
  "body": "«`travel-costs.xlsx` aperire possum, sed servare non possum. Dicit *ad legendum tantum*. Omnes alii fasciculi in scrinio bene valent, et hunc centies mutavi.»\n\nFasciculus in `FS01` est, in `D:\\Shares\\Finance`.",
  "key": "Unus fasciculus alius est: specta notas eius antequam iura tangis.",
  "expect": [
   [
    "Daniel fasciculum iterum servare potest.",
    "Fasciculus adhuc ut ad legendum tantum notatus est."
   ],
   [
    "Iura scrinii et fasciculi sunt ut erant.",
    "Iura mutavisti. Numquam difficultas erant."
   ]
  ],
  "direction": "Si unus tantum fasciculus in scrinio aliter se gerit, iura scrinii innocentia sunt. Quid aliud fasciculus habere potest?",
  "debrief": "«Ad legendum tantum» una ex vetustissimis notis in Windows est, simplex schedula in ipso fasciculo: quaeso, noli me mutare. Cum iuribus nihil commune habet. Ex CD transcripto venit, ex vetere exemplari, aut ex festinato pulsu in proprietatibus.\n\nOperae pretium est rogare quis eam posuerit. Interdum consulto fuit."
 },
 "p-updates": {
  "from": [
   "Relatio securitatis",
   "Dies Lunae, sua sponte"
  ],
  "title": "Nullae renovationes ex mense Iunio",
  "body": "«`WS-047`: novissima renovatio 160 dies vetus est. Omnes aliae stationes laboris: 3 dies.»\n\nSofia, quae in hoc computatro laborat, meminit: «Mense Iunio in media ostensione iterum incipere volebat. Amicus mihi aliquid exstinxit. Dixit id usque ad diem Lunae tantum futurum esse.»",
  "key": "Compara ministeria cum ministeriis sanae machinae, et repara omnia discrimina.",
  "expect": [
   [
    "Ministerium Windows Update iterum incipere potest (incipitur cum eo opus est; `Manual` igitur rectum est).",
    "Ministerium `wuauserv` adhuc inhabile est."
   ],
   [
    "Ministerium quod fasciculos advehit incipere quoque potest.",
    "Renovationes inveniri possunt, sed non advehi: alterum ministerium adhuc inhabile est."
   ],
   [
    "Sofia interrupta non est.",
    "Computatrum iterum inceptum est dum laborabat, aut novum initium in via est sine verbo ad eam."
   ]
  ],
  "direction": "Unum ministerium renovationes quaerit, et aliud eas portat. Compara utrumque cum computatro quod valet.",
  "debrief": "«Usque ad diem Lunae tantum» initium plerarumque difficultatum securitatis est. Amicus diligens fuerat et duo ministeria exstinxerat. Si primum tantum reparas, quaestio valet, advectio in nulla centesima haeret, et proxima tessera vocatur «Windows Update fractum est».\n\nCompara cum sana machina. Uno versu tibi ostendit quomodo solitum appareat."
 },
 "p-install": {
  "from": [
   "Tomas Weber, sedes 2",
   "Epistula, 10:30"
  ],
  "title": "Duae novae stationes titulorum",
  "body": "«Duo computatra nostra, `BR2-WS03` et `BR2-WS07`, programmate titulorum egent. In sede principe `label-tool.msi` vocatur. Uterque nostrum nunc in eis laborat; quaeso igitur, sine fenestris quae exsiliunt.»\n\nFasciculus in communicatione `\\\\FS01\\Software` est. Ex sessione longinqua hanc communicationem attingere non potes; fasciculus igitur primum in computatro esse debet.",
  "key": "Transcribe, tacite institue, in indice proba.",
  "expect": [
   [
    "Programma titulorum in utroque computatro institutum est.",
    "In saltem uno ex duobus computatris programma titulorum institutum non est."
   ],
   [
    "Nemo novo initio interruptus est.",
    "Computatrum iterum inceptum est, aut sessio alicuius finita est."
   ]
  ],
  "direction": "Primum fer fasciculum ad computatra, deinde incipe institutionem ibi, tacite.",
  "debrief": "`/qn` nullam omnino fenestram significat, `/norestart` significat quod dicit, et `-Wait` curat ut tum demum probes cum perfectum est. Exemplar in communicationem administrationis `C$` secundum saltum circumiit.\n\nEt deinde index programmatum institutorum. «Mandatum sine errore cucurrit» et «institutum est» duae diversae sententiae sunt."
 },
 "p-newhire": {
  "from": [
   "Officina operariorum",
   "Formula, probata"
  ],
  "title": "Die Lunae, novus collega",
  "body": "«Novus operarius: **Omar Haddad**, Accountant, officina `Finance`, cras incipit. Nomen initus `o.haddad`. Eo eget quod ceteri rationarii habent.»\n\nRationes officinae pecuniae in `OU=Finance,OU=Staff,DC=harborpine,DC=example` sunt. Si nescis quid «ceteri» habeant, inspice unum ex eis.",
  "key": "Specta collegam, transcribe munus, et non hominem.",
  "expect": [
   [
    "Ratio `o.haddad` recto loco exsistit, habilis est, et nomen, officinam, munus habet.",
    "Ratio deest, inhabilis est, in falsa unitate, aut nomen, officina, munus eius scriptum non est."
   ],
   [
    "Eundem gregem habet quem ceteri rationarii, et nullum praeterea.",
    "Greges eius non sunt ii quos ceteri in officina pecuniae habent."
   ],
   [
    "Suam tesseram eligere debet cum primum init.",
    "Tesseram eius nosti, et eam mutare non debet."
   ]
  ],
  "direction": "Inspice Danielem, qui quoque rationarius est. Deinde fac alium ei similem, gradatim.",
  "debrief": "Formula dicit «quod ceteri habent», et haec solita bonitas talium formularum est. Collegam spectare rectum consilium est. Eum **transcribere** non semper est: Daniel per annos iura colligere potuit quibus novus rationarius non eget. Hic unus tantum grex erat, et id probavisti."
 },
 "p-namechange": {
  "from": [
   "Priya Nair, officina vendendi",
   "Epistula cum imagine, 08:30"
  ],
  "title": "Gratulamur, domina Sharma",
  "body": "«Nupsi! Ex hodierno die nomen mihi est **Priya Sharma**. Potesne id mutare, ut in indice inscriptionum et in epistulis meis rectum sit? Nova inscriptio esse debet `p.sharma@harborpine.example`.»\n\nApud Harborpine nomen initus `p.nair` manet ut est. Id quoque mutare novum profilum et longum postmeridianum significaret, et de hoc omnes anno proximo consenserunt.",
  "key": "Nomina tituli sunt. Muta titulos, et serva rationem.",
  "expect": [
   [
    "Nomen gentile, nomen ostensum, inscriptio epistularis nova sunt.",
    "Nomen gentile, nomen ostensum aut inscriptio epistularis adhuc vetus nomen ostendit."
   ],
   [
    "Adhuc eadem ratio est, eodem nomine initus et eisdem gregibus.",
    "Vetus ratio substituta aut mutata est. Fasciculos et iura sua amitteret."
   ],
   [
    "Tessera eius adhuc valet.",
    "Tessera eius mutata est, quamquam nemo id petivit."
   ]
  ],
  "direction": "Homo plura nomina in indice habet. Inspice omnia antequam primum mutas.",
  "debrief": "Ratio nomen gentile, nomen ostensum, inscriptionem epistularem, nomen in arbore, nomen initus habet, et omnia diversa esse possunt. Iura ex nullo eorum pendent, sed ex SID post ea. Ideo nomina mutare licet, et ideo numquam novam rationem ad hoc creare debes.\n\nIn vera vita una res praeterea: vetus inscriptio epistularis ut secunda inscriptio manet, ne cuius epistula pereat."
 },
 "p-guest": {
  "from": [
   "Sofia Brandt, praefecta pecuniae",
   "Petitio probata, 14:00"
  ],
  "title": "Tres hebdomades, et ne unum quidem diem longius",
  "body": "«Inspectrix Hanna Lind **usque ad diem 4 mensis Decembris anni 2026** nobiscum est. Ratio eius `h.lind` iam exsistit. Grege `GG-Audit` eget. Et quaeso, cura ut ratio eo die vere finiatur. Ultimus inspector anno 2024 hic erat, et hac aestate adhuc inire poterat.»\n\nDies 4 mensis Decembris ultimus dies laboris eius est.",
  "key": "Rationes temporariae diem finis eo die accipiunt quo creantur.",
  "expect": [
   [
    "Hanna in grege `GG-Audit` est, et ibi tantum.",
    "Greges eius recti non sunt."
   ],
   [
    "Ratio eius sua sponte finitur, non ante diem 4 mensis Decembris et intra duos dies post eum.",
    "Ratio diem finis non habet, aut falsum habet."
   ],
   [
    "Usque ad id tempus laborare potest.",
    "Ratio inhabilis est."
   ]
  ],
  "direction": "Ratio diem finis habere potest. Cogita num ipse dies adhuc numeretur.",
  "debrief": "Dies finis momentum est **ex quo** ratio iam non valet. Cum die 4 mensis Decembris media nocte, ultimo die suo ante ianuam clausam staret. Sumis igitur diem 5. Tales parvae res discrimen sunt inter tesseram clausam et eam quae redit.\n\nHomines res exstinguere obliviscuntur. Dies non obliviscuntur."
 },
 "p-reminder": {
  "from": [
   "Mara Lindqvist, IT",
   "Dies Iovis, 11:00"
  ],
  "title": "Ante finem hebdomadis",
  "body": "«Omni die Lunae easdem tres vocationes habemus: tessera mea fine hebdomadis exspiravit. Simus hoc tempore celeriores. Tesserae hic 90 dies vivunt. Potesne mihi indicem omnium facere quorum tessera **vetustior quam 80 dies** est? Tum eis hodie scribam.»\n\nFasciculum `C:\\Reports\\expiring.csv` vult cum columnis `Name`, `EmailAddress`, `PasswordLastSet`. Nullas rationes inhabiles, et nullas rationes ministerii quarum tessera numquam exspirat.",
  "key": "Optima tessera ea est quam nemo aperire debet.",
  "expect": [
   [
    "Index Danielem, Priyam, Luciam continet.",
    "Aliquis cuius tessera mox exspirabit in `C:\\Reports\\expiring.csv` deest."
   ],
   [
    "Nemo alius in eo est: nulla ratio inhabilis, nulla ratio ministerii, nemo cum recenti tessera.",
    "Index rationes continet quae ibi esse non debent."
   ],
   [
    "Tres columnas habet quibus Mara ad epistulam suam eget.",
    "Columnae non sunt tres quas petivit."
   ]
  ],
  "direction": "Active Directory tibi paucas tantum proprietates dat nisi plures petis. Deinde cola per aetatem, et omitte quod hominis non est.",
  "debrief": "Tres vocationes matutinae diei Lunae nunc una epistula diei Iovis sunt. Sic bonum auxilium foris apparet: nihil fit.\n\nVersus quem scripsisti in officium constitutum poni potest. Tum omni die Iovis laborat, et etiam cum feriaris."
 },
 "p-warranty": {
  "from": [
   "Officina emendi",
   "Epistula, 09:45"
  ],
  "title": "Index venditori",
  "body": "«Ad novum pactum cautionis venditor **nomine, exemplari, numero seriali** computatrorum nostrorum eget. Anno proximo aliquis de mensa ad mensam cum lucerna ambulavit. Estne melior via?»\n\nEst. De `WS-021`, `WS-033`, `WS-047`, `BR2-WS03`, `BR2-WS07` agitur. Officina emendi tabulam vult quam Excel aperire possit: `C:\\Reports\\warranty.csv`, cum columnis `Name`, `Model`, `Serial`.",
  "key": "Una quaestio, omnes machinae, una tabula.",
  "expect": [
   [
    "Tabula omnia quinque computatra continet.",
    "In `C:\\Reports\\warranty.csv` computatrum deest aut bis apparet."
   ],
   [
    "Exemplar et numerus serialis vera sunt.",
    "Saltem unum exemplar aut numerus serialis falsus aut vacuus est."
   ],
   [
    "Solas tres columnas habet quae petitae sunt.",
    "Tabula alias columnas habet quam eas quas officina emendi petivit."
   ]
  ],
  "direction": "Duae classes id sciunt: una computatrum novit, altera BIOS. Roga utramque in omni machina, et fac unam rem ex responsis.",
  "debrief": "Viginti secunda pro uno die cum lucerna, et nulli errores scribendi in numeris serialibus quos nemo clara voce legere potest.\n\nUltimum `Select-Object` columnas additas removit quas coniunctio longinqua ponit. Da hominibus id ipsum quod petiverunt. Iterum te rogabunt."
 }
};
