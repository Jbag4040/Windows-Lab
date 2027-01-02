/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a7, la. The fields are explained at fill() in js/i18n.js.
export default {
 "a-winfail": {
  "title": "Duodecim modi quibus Windows infelix est",
  "body": "Examen signum describit et *primum* aut *optimum* gradum rogat. Disce igitur signa una cum primo gradu eorum. Et una quaestio super omnes stat: **quid mutatum est?**\n\n- **Quadrum caeruleum** (BSOD): Windows se ipsum stitit ut data tueretur. Scribe **codicem sistendi**. Nova machina, novus moderator, aut memoria fracta soliti rei sunt. Redi ad veterem moderatorem, et RAM cum `mdsched` proba.\n- **Effectus deminutus**: primum moderator operum. CPU, memoria, aut discus, unum ex tribus ad 100 centesimas est.\n- **Difficultates initii**: ambitus recuperationis **Startup Repair** habet. Offert etiam modum tutum et remotionem ultimae renovationis.\n- **Nullum systema operandi inventum**: primum vide num clavis USB inserta sit. Deinde ordinem initii in firmware. Tum demum de disco mortuo cogita.\n- **Frequentes exstinctiones**: plerumque calor aut vis electrica. Pulvis, ventilator qui stat, funis laxus. Eventus 41 in diario solum dicit *id* accidisse.\n\n- **Ministeria non incipiunt**: vide quibus pendeant, rationem ministerii et tesseram eius. Diarium eventuum causam nominat.\n- **Applicationes corruunt**: renova, repara, iterum institue, hoc ordine. Acciditne etiam alii usori? Tum programma est. Huic soli? Tum forma usoris est.\n- **Monitiones memoriae exiguae**: claude aliquid, quaere rimam, et proba fasciculum paginationis. Si cotidie accidit, eme RAM.\n- **Monitiones moderatri USB**: «Not enough USB controller resources». Nimis multae machinae ab uno moderatro pendent. Insere nonnullas in alia foramina, potius USB 2.0, aut distributorem remove.\n- **Systema instabile**: ruinae sine forma. `sfc /scannow`, deinde `DISM`, deinde probatio memoriae.\n- **Forma usoris tarde oneratur**: introitus minuta durat. Forma cum 40 GB in mensa, forma vagans per lineam tardam, aut scriptum introitus quod servitorem quaerit qui non iam exsistit.\n- **Tempus aberrans**: horologium falsum est. Innocens sonat, et deinde nemo iam inire potest, quia Kerberos summum quinque minuta discriminis accipit. Servitor temporis, et in vetere computatro parva pila in tabula matre.\n\n## Modus tutus\n\nIn **modo tuto** Windows cum minimo incipit. Si vitium ibi abest, moderator aut programma in culpa est, neque Windows neque machina. Hoc reparatio non est. Optima quaestio est quam ponere potes.\n\n## Ordo examinis\n\nA parvo ad magnum: iterum incipere, renovare, ultimam mutationem removere, reparare, restituere, iterum instituere. Responsum quod a «Windows iterum instituere» incipit fere semper falsum est, praeter rootkits."
 },
 "a-winfail-match": {
  "title": "Quid primum facis?",
  "body": "Verbum *primum* decernit. Posteriores gradus quoque recti esse possunt, sed non de eis rogatum est.",
  "key": "Primum vilis et innocens gradus qui quaestioni respondet. Deinde magnus.",
  "ask": "Primus gradus",
  "rows": [
   [
    "«Nullum systema operandi inventum», hodie mane, in computatro quod heri operabatur",
    "Claves USB extrahere et ordinem initii probare"
   ],
   [
    "Quadra caerulea ex novo moderatore graphico hesterno",
    "Ad veterem moderatorem redire"
   ],
   [
    "Computatrum sub onere post 20 minuta se exstinguit, et ventilator tacet",
    "Refrigerationem probare"
   ],
   [
    "Programma corruit, sed uni soli ex tribus usoribus computatri",
    "Formam huius usoris inspicere"
   ],
   [
    "«Not enough USB controller resources»",
    "Nonnullas machinas in alia foramina movere"
   ],
   [
    "Nemo in filiali inire potest, et horologia 20 minutis tarda sunt",
    "Synchronizationem temporis reparare"
   ],
   [
    "Ministerium ex mutatione tesserae die Veneris non incipit",
    "Rationem introitus ministerii probare"
   ]
  ]
 },
 "a-sc-safeboot": {
  "title": "Omnia magna et foeda sunt",
  "body": "«Ab hesterno die computatrum meum ut annus 1998 videtur. In omnibus quattuor angulis *Safe Mode* est, interrete abiit, et undecies id iterum incepi!» Daniel Okafor heri ipse difficultatem solvere voluit, cum pellicula ex interreti.\n\nModus tutus fractus non est. Aliquis in constitutionem initii scripsit ut Windows **semper** sic incipiat. In fenestra *msconfig* unum parvum signum est. Et pellicula probabiliter aliud quoque suasit.",
  "key": "Si mirus status omne novum initium superat, optio est. Quaere quis eam scripserit, et deinde quid aliud scripserit.",
  "hint": "bcdedit constitutionem initii monstrat, et unus versuum eius ibi esse non debet. Deinde quaere ministeria quae inhibita sunt quamquam esse non debent.",
  "goals": [
   "Windows iterum more solito incipiet: valor `safeboot` ex constitutione initii abiit.",
   "Ministerium impressionis, quod pellicula exstinxit, iterum sua sponte incipit et currit.",
   "`C:\\Users\\{user}\\Documents\\note.txt` versus `Cause:` et `Fix:` continet."
  ]
 },
 "a-mobilefail": {
  "title": "Telephonum non vult",
  "body": "In telephonis primum auxilium breve est et fere semper idem. Semel id discis, et tres quartas partes omnium tesserarum tegit.\n\n- **1.** Applicationem omnino claude et iterum aperi\n- **2.** Telephonum iterum incipe\n- **3.** Renova applicationem, deinde systema\n- **4.** Vacua cache applicationis (Android), aut dele applicationem et iterum institue. Prius de datis eius roga!\n- **5.** Restitue optiones retis\n- **6.** Restitue ad statum fabricae, et solum cum exemplari\n\n## Signa\n\n- **Applicatio non aperitur, corruit, aut claudi non potest**: gradus 1 ad 4. Si omnibus ex hodierno mane accidit, applicatio est, et renovationem exspectas.\n- **Applicatio non instituitur aut non renovatur**: satisne spatii est? Estne systema nimis vetus? Obstruitne MDM? Adestne Wi-Fi, et initane est ratio tabernae?\n- **Tarde respondet**: repositorium fere plenum, nimis multae applicationes in fundo, aut telephonum calidum est.\n- **Systema non renovatur**: spatium vult, Wi-Fi, et pilam saltem dimidio plenam aut fontem electricum. Et quaedam machinae simpliciter nullas iam renovationes accipiunt.\n- **Vita pilae**: *Settings, Battery* monstrat quis edat. Primum claritas quadri, deinde applicationes cum loco in fundo, deinde aetas pilae.\n- **Fortuita nova initia**: applicatio, calor, aut pila quae tumescit. Si theca tumet, exstingue id, noli iam onerare, et noli premere.\n\n## Conexiones\n\n- **Bluetooth**: accensumne? Visibile? Iam cum alio iunctum? Obliviscere machinae et iterum iunge.\n- **Wi-Fi**: modus volatus accensus et exstinctus. Obliviscere retis et iterum accede. Rectane tessera, recta distantia?\n- **NFC** (communicatio propinqua, ad solvendum et insignia): accensum, telephonum apertum, rectus locus in tergo, et nulla theca crassa cum lamina metallica.\n- **Quadrum non vertitur**: clausio versionis. Fere semper clausio versionis est. Deinde ipsa applicatio, quia quaedam unam solam directionem norunt."
 },
 "a-mobilesec": {
  "title": "Cum telephonum alii laborat",
  "body": "Signa tacita sunt. Nemo vocat et dicit «perfossus sum». Dicunt: «Pila mea meridie vacua est, et data mea post decem dies consumpta sunt».\n\n## Unde molestiae veniant\n\n- **Tabernae applicationum non legitimae**, et fasciculi manu instituti (APK). Tabernae legitimae quoque errant, sed probant.\n- **Modus programmatoris**: programmatoribus utilis, et ceteris omnibus ianuas aperit.\n- **Aditus root** in Android, et **jailbreak** in iPhone: dominus seras systematis removit, et nunc etiam ceteris omnibus apertae sunt. Multa MDM talem machinam recusant, et recte.\n- **Applicationes malignae**, et **simulatio applicationis**: applicatio ut illa argentariae videtur, fere idem nomen habet, et auctor *Bank Apps Inc 2* vocatur.\n\n## Quomodo id animadvertas\n\n- **Magnus commeatus retis**, aut **nuntius de termino datorum** medio mense\n- **Tarda responsa**, calidum in sacculo, quamquam nemo eo utitur\n- **Interrete coercitum aut nullum**, quia omnis commeatus per alienum VPN aut proxy it\n- **Plurima praeconia**, etiam extra navigatrum\n- **Falsae monitiones securitatis**: «Telephonum tuum 13 viros habet! Voca nunc!» Nulla pagina viros numerare potest. Claude scidam\n- **Mores inopinati** applicationum: sua sponte aperiuntur, aut iura volunt quibus non egent. Lucerna nominibus tuis non eget\n- **Fasciculi aut data privata divulgata**: aliquis scit quod in hoc solo telephono erat\n\n## Quid facias\n\nModus volatus. Inspice novissimas applicationes et eas cum multis iuribus. Dele quod ibi non pertinet, etiam formas VPN et administratores machinae ignotos. Renova. Inspice. Muta tesseras secretas ex **alia** machina. Et si certus non es: status fabricae, et constitue id ut novum, et *non* ex exemplari quod applicationem quoque continere potest."
 },
 "a7-check": {
  "title": "Probatio scientiae: Windows et telephona in angustiis",
  "q": [
   [
    "Mane computatrum monstrat «Nullum systema operandi inventum». Heri operabatur. Quid primum facis?",
    [
     "Claves USB extrahere et ordinem initii probare",
     "Discum durum novo substituere",
     "Windows e clavi USB iterum instituere",
     "BIOS ad novissimam versionem renovare"
    ],
    "Saepe computatrum simpliciter a falso incipere conatur."
   ],
   [
    "Ex renovatione moderatoris retis computatrum portatile quadra caerulea monstrat. Qui est optimus primus gradus?",
    [
     "Ad veterem moderatorem redire",
     "Windows iterum instituere",
     "Memoriam addere",
     "Funem retis mutare"
    ],
    "Quid mutatum est? Moderator. Hoc ipsum igitur revoca."
   ],
   [
    "Vitium in modo tuto evanescit. Quid hoc tibi dicit?",
    [
     "Moderator aut programma in culpa est",
     "Memoria fracta est",
     "Fons electricus nimis debilis est",
     "Windows non activatum est"
    ],
    "Modus tutus solum minimum onerat. Machina eadem est."
   ],
   [
    "Computatrum sine nuntio se exstinguit, maxime in magnis computationibus. Quid suspicaris?",
    [
     "Calorem nimium",
     "Falsum servitorem DNS",
     "Cistam plenam",
     "Tesseram secretam exspiratam"
    ],
    "Pulvis, ventilator mortuus, aut vetus pasta thermica."
   ],
   [
    "Cur falsum horologium introitus in dominio prohibere potest?",
    [
     "Kerberos solum parvum discrimen temporis accipit",
     "Tessera secreta ex praesenti tempore computatur",
     "Servitores DNS petitionibus ex praeterito non respondent",
     "Custos quadri computatrum nimis mature claudit"
    ],
    "More solito quinque minuta."
   ],
   [
    "«Not enough USB controller resources» post tertiam cameram apparet. Quid adiuvat?",
    [
     "Nonnullas machinas aliis foraminibus conectere, exempli gratia USB 2.0",
     "Claves USB cum NTFS pro exFAT formare",
     "Plus memoriae instituere, ut plus spatii USB sit",
     "Murum igneum omnibus machinis quae USB utuntur exstinguere"
    ],
    "Machinae facultates unius moderatri partiuntur."
   ],
   [
    "Usor in omni introitu quattuor minuta exspectat, collegae eius non exspectant. Quid inspicis?",
    [
     "Magnitudinem formae eius et scriptum introitus",
     "Consilium energiae moderatoris dominii",
     "Licentiam Windows in computatro eius",
     "Funem inter quadrum et computatrum"
    ],
    "Tarda forma unum hominem tangit, et cum eo iter facit."
   ],
   [
    "Windows inaequaliter corruit, et semper aliud nominatur. Quid post fasciculos systematis probas?",
    [
     "Memoriam, per Windows Memory Diagnostic",
     "Cache navigatri, per optiones eius",
     "Zonam temporis, per Control Panel",
     "Spatium vacuum, per Disk Cleanup"
    ],
    "RAM fracta vitia sine forma creat."
   ],
   [
    "Applicatio in telephono uni usori ex hodierno mane corruit. Quid primum facis?",
    [
     "Eam omnino claudere et iterum aperire",
     "Telephonum ad statum fabricae restituere",
     "Novam pilam petere",
     "MDM removere"
    ],
    "Parvi gradus primum."
   ],
   [
    "Quadrum tabulae non vertitur. Quae causa maxime probabilis est?",
    [
     "Clausio versionis accensa est",
     "Pila ad hoc nimis vetus est",
     "Signum Wi-Fi nimis debile est",
     "Repositorium fere plenum est"
    ],
    "Unus tractus et unus tactus."
   ],
   [
    "Telephonum renovationem systematis non instituit. Nomina solitas causas.",
    [
     "Nimis parum spatii, nullum Wi-Fi, aut pila debilis",
     "Nimis multa nomina, aut nimis multa calendaria",
     "Bluetooth aut NFC accensum est",
     "Quadrum nimis clarum aut fissum est"
    ],
    "Et veteribus machinis nulla iam renovatio est."
   ],
   [
    "Tergum telephoni tumet. Quid facis?",
    [
     "Exstinguere, non iam onerare, et pilam recte abicere",
     "Caute planum premere, et artam thecam circumdare",
     "Semel omnino onerare, et deinde ad nihilum exhaurire",
     "Unam noctem in gelido loco ponere, ut tumor minuatur"
    ],
    "Pila tumida ardere potest."
   ],
   [
    "iPhone in societate jailbreak habet. Cur MDM id recusat?",
    [
     "Praesidium systematis remotum est",
     "Telephonum tardius est quam antea",
     "Repositorium maius est quam ut MDM id administret",
     "Fideiussio fabricatoris finita est"
    ],
    "Quod dominus aperire potest, alii quoque aperire possunt."
   ],
   [
    "Pagina interretialis usori dicit: «13 viri inventi! Voca hunc numerum!» Quid est?",
    [
     "Falsa monitio securitatis",
     "Nuntius antiviri",
     "Nuntius systematis operandi",
     "Renovatio Windows"
    ],
    "Pagina machinam examinare non potest. Claude scidam, et noli vocare."
   ],
   [
    "Data telephoni post hebdomadem consumpta sunt, quamquam dominus eo ut semper utitur. Quid quaeris?",
    [
     "Applicationem quae data in fundo mittit",
     "Megaphonum quod semper accensum est",
     "Falsam optionem linguae aut regionis",
     "Chartam SIM nimis veterem pro 5G"
    ],
    "Magnus commeatus sine causa signum solitum est."
   ]
  ]
 },
 "a-pcsec": {
  "title": "Computatrum mire se gerit",
  "body": "Hoc propositum de momento est *antequam* scias programma malignum esse. Signa in sinistra sunt, et quid significent in dextra.\n\n- **Nullus aditus ad rete**, quamquam funis inest: proxy, mutatus servitor DNS, aut programma malignum quod se a renovationibus tuetur.\n- **Monitiones in mensa** et **falsae monitiones de antiviro tuo**: «Praesidium tuum exspiravit!», cum bulla. Verum Windows Security nuntios in sua fenestra monstrat et numquam chartam creditariam vult.\n- **Fasciculi mutati**: nomina mutata, fasciculi absentes, fasciculi quos nemo iam aperire potest. Si *omnes* subito novam terminationem habent, ransomware est, et omne momentum refert. Extrahe funem. Noli computatrum exstinguere, quia periti fortasse clavem in memoria invenire possunt.\n- **Nuntii non optati** in angulo quadri: plerumque innocentes. Aliquis paginae permisit eos mittere. Recipe permissionem in navigatro.\n- **Renovationes deficiunt** iterum atque iterum: interdum discus plenus, et interdum aliquis qui foramen claudi non vult.\n\n## In navigatro\n\n- **Fenestrae fortuitae aut frequentes**: extensio, aut adware.\n- **Monitiones testimonii** in *omnibus* paginis: horologium falsum est, aut aliquis in medio sedet. In *una* pagina: testimonium eius exspiravit.\n- **Deductio**: unum quaeris et alio pervenis. Extensio, proxy, DNS, fasciculus hosts, hoc ordine.\n- **Navigatrum tardum**: nimis multae extensiones, cache plena, aut cryptominer in scida.\n\nEt si programma malignum est: decem gradus nosti. Vide, segrega, viam reditus claude, purga, renova, inspice, si opus est iterum institue, constitue, serva, explica."
 },
 "a-pcsec-match": {
  "title": "Mirum, sed quid est?",
  "body": "Quae explicatio optime convenit?",
  "key": "Una pagina, unum navigatrum, an totum computatrum? Magnitudo circuli tibi dicit ubi quaeras.",
  "ask": "Explicatio",
  "rows": [
   [
    "Omnis pagina monitionem testimonii monstrat, et dies in computatro 2019 dicit",
    "Horologium falsum est"
   ],
   [
    "Omnia documenta nunc `.locked` vocantur, et fasciculus textus cum postulatione est",
    "Ransomware"
   ],
   [
    "In angulo quadri nuntii de praemiis apparent, cum nomine paginae",
    "Paginae nuntios mittere licet"
   ],
   [
    "Quaesitio in omnibus navigatris ad alienam paginam ducit, etiam postquam iterum instituta sunt",
    "Mutatus proxy aut servitor DNS"
   ],
   [
    "Una sola pagina monitionem testimonii monstrat, omnibus in societate",
    "Testimonium illius paginae exspiravit"
   ],
   [
    "Nova praeconia in omni pagina apparent, in uno solo navigatro",
    "Extensio maligna"
   ],
   [
    "Pagina totum quadrum implens cum sirena et numero telephonico",
    "Falsa monitio securitatis"
   ]
  ]
 },
 "a-notify": {
  "title": "Quam magnus est circulus?",
  "body": "«Sola pagina argentariae meae aliter videtur. Ceterae omnes solitae sunt. Et collega mea rectam videt.» Una pagina, unum computatrum. Hic parvus circulus est, et gravis.\n\nSi unum solum nomen ad falsum locum ducit, et in uno solo computatro, aliquis respondit antequam DNS rogaretur. Fasciculus `hosts` semper primus legitur. Oppugnatoribus placet, quia nemo umquam in eum inspicit. In sano Windows solum versus continet qui a `#` incipiunt.\n\nPostquam eum reparavisti, vacua cache DNS, quia Windows falsum responsum aliquamdiu meminit. Et deinde venit iniucunda sententia: quisquis in illa pagina iniit hodie argentariam vocare debet.",
  "task": "Inspice in `C:\\Windows\\System32\\drivers\\etc\\hosts`. Remove alienum versum, et serva annotationem. Deinde vacua cache DNS.",
  "key": "Unum nomen, unum computatrum: inspice in fasciculum hosts. Et voca argentariam.",
  "anatomy": [
   "privatus liber locorum huius computatri",
   "oblivisci quod memoria tenebatur"
  ]
 },
 "a7-check2": {
  "title": "Probatio scientiae: Estne hoc impetus?",
  "q": [
   [
    "Uno momento omnes fasciculi in communicatione terminationem `.crypt` accipiunt. Quid primum facis?",
    [
     "Computatrum quod id facit a reti seiungere",
     "Fabricatorem Windows vocare et causam aperire",
     "Servitorem fasciculorum iterum incipere ut processus finiatur",
     "Nomina fasciculorum restituere antequam quis animadvertat"
    ],
    "Omne momentum plures fasciculos constat. Relinque id accensum, peritis."
   ],
   [
    "Omnis pagina monitionem testimonii monstrat. Quid primum probas?",
    [
     "Diem et horam computatri",
     "Licentiam navigatri",
     "Spatium vacuum in disco",
     "Ordinem claviaturae"
    ],
    "Testimonia initium et finem habent. Cum falso die omnia invalida sunt."
   ],
   [
    "Parvae fenestrae cum praeconiis infra dextrorsum apparent, etiam navigatro clauso. Nomen paginae in eis est. Quae est causa?",
    [
     "Usor paginae permisit nuntios mittere",
     "Rootkit mensam Windows substituit",
     "Windows Update novam versionem suam praedicat",
     "Quadrum nuntios fabricatoris sui monstrat"
    ],
    "Recipe permissionem in optionibus navigatri."
   ],
   [
    "Unum solum computatrum falsam paginam argentariae monstrat, et huic uni nomini soli. Ubi inspicis?",
    [
     "In fasciculo hosts",
     "In itineratore societatis",
     "In licentia Windows",
     "In Disk Management"
    ],
    "hosts ante DNS legitur."
   ],
   [
    "«Antivirum tuum exspiravit! Solve nunc!» in fenestra navigatri apparet. Quid rectum est?",
    [
     "Falsa monitio est. Claude fenestram, deinde inspice in Windows Security",
     "Vera est. Solve celeriter, quia sine praesidio omnia perdita sunt",
     "Probabiliter vera est. Voca numerum, et roga comes homines ibi",
     "Vitium antiviri est. Remove id, et computatrum iterum incipe"
    ],
    "Veri nuntii ex pagina interretiali non veniunt."
   ],
   [
    "Renovationes Windows iam hebdomades deficiunt, et paginae societatum antiviri non aperiuntur. Ceterae omnes aperiuntur. Quid suspicaris?",
    [
     "Programma malignum quod se tuetur",
     "Tardam conexionem",
     "Cistam plenam",
     "Vetus quadrum"
    ],
    "Hoc ipsum obstruit quod ei nocere possit."
   ],
   [
    "Quaesitiones alio deducuntur, sed in uno solo ex duobus navigatris. Quae causa maxime probabilis est?",
    [
     "Extensio in hoc navigatro",
     "Servitor DNS",
     "Fasciculus hosts",
     "Proxy Windows"
    ],
    "Ceterae utrumque navigatrum tangerent."
   ],
   [
    "Scida ventilatorem clamantem et computatrum tardum facit. Cum clauditur, omnia tacent. Quid esse potest?",
    [
     "Cryptominer in pagina interretiali",
     "Virus sectoris initii",
     "Ventilator fractus",
     "Discus plenus"
    ],
    "Computat quamdiu scida aperta est."
   ],
   [
    "Cur computatrum cum ransomware non statim exstinguendum est?",
    [
     "Clavis adhuc in memoria esse potest, et testimonium est",
     "Fideiussio finitur si inter impetum exstinguitur",
     "Windows in initio omnes fasciculos occultatos deleret",
     "Oppugnatores id animadverterent et plus pecuniae poscerent"
    ],
    "Segrega id, et consilium manui casuum relinque."
   ],
   [
    "Adware removisti. Quid postea ad plenam probationem pertinet?",
    [
     "Proxy, servitores DNS, fasciculus hosts, extensiones",
     "Soli nexus in mensa usoris",
     "Subtilitas, colores, claritas quadri",
     "Nomina omnium foliorum sub Program Files"
    ],
    "Optiones remanent cum programma abiit."
   ]
  ]
 }
};
