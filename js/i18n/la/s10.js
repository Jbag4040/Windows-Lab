/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s10, la. The fields are explained at fill() in js/i18n.js.
export default {
 "s10-change": {
  "title": "Ars aliquid mutandi",
  "body": "Permulti defectus a sententia «tantum volebam» incipiunt. Nemo servitorem consulto frangit. Homines eum parva et prudenti mutatione frangunt, postmeridiano tempore quod alioquin quietum erat. Discrimen igitur inter ludum et artem scientia non est. Id est quod fit **ante** clavem Enter.\n\nIn societatibus hoc **administratio mutationum** vocatur, et multi de formulis cogitant. Obliviscere formularum. Consilium mutationis sex quaestionibus respondet, et pro parva mutatione in una schedula capitur.\n\n- **Quid** mutas, in qua machina, ex quo valore in quem valorem?\n- **Cur?** Si responsum est «quia recentius est», cogita iterum.\n- **Quis** id animadvertet, et scitne?\n- **Quando?** Non postmeridiano die Veneris. Non ante diem festum. Non quinque minutis antequam abis.\n- **Quomodo scis id valuisse?** Probatione quam antea scripsisti, non sensu.\n- **Quomodo redis?** Mandatis quae iam in consilium scripsisti, quia eo momento clare cogitare non poteris.\n\nUltima peritos ab optimistis separat. Si ei respondere non potes, mutationem non habes. Sponsionem habes.\n\nEt postea: unus versus in descriptione, unus nuntius hominibus qui exspectabant. Mara ad hoc sententiam habet quae iuxta quadrum eius pendet, in charta flava quae paene alba facta est. *Si scriptum non est, non accidit. Si nemini dictum est, non profuit.*"
 },
 "s10-plan": {
  "title": "Mutatio cum rete",
  "body": "Servitores DNS Harborpine ignota nomina ad `1.1.1.1` transmittunt. Si haec una inscriptio non respondet, tota societas sine nominibus interretis est. Alteram addes, `8.8.8.8`. Parva mutatio est in tenerrimo ministerio domus; consilium igitur accipit.\n\nScribe primum consilium, cum valore qui nunc positus est, ex servitore lecto et non ex memoria. Deinde muta, et proba probatione consilii: solviturne adhuc nomen externum? Nota `Set-DnsServerForwarder` indicem substituere. Si solam novam inscriptionem nominas, vetus abest. Propter tales ipsas res viam retro scribis antequam incipis.",
  "task": "Lege praesentes transmissores `DC01`. Scribe `C:\\Reports\\change-01.txt` cum versibus `What:`, `Why:`, `Who:`, `When:`, `Test:`, `Rollback:`. Deinde pone transmissores `1.1.1.1` et `8.8.8.8`, et exsequere probationem tuam (`Resolve-DnsName example.com -Server DC01`).",
  "key": "Si viam retro scribere non potes, mutatio non est. Sponsio est.",
  "linux": "Versus `forwarders { ... };` in `named.conf`, qui consilio aeque eget.",
  "anatomy": [
   "servitores quos de alienis nominibus rogamus",
   "totus index, vetus et novus",
   "in hoc servitore DNS"
  ]
 },
 "s10-doc": {
  "title": "Descriptio quae se ipsam scribit",
  "body": "Nemo descriptiones libenter scribit, et ideo semper veteres sunt. Dolus: sine machinam eam partem scribere quam machina scit. Nomen, inscriptio, versio, memoria, partes, communicationes, ultima renovatio: haec omnia ex mandatis veniunt quae nosti. Scriptum fasciculum pro quoque servitore scribit, omni nocte, et numquam vetustior uno die est.\n\nDeinde manu scribis solum quod nullum mandatum dicere potest: **ad quid servitor sit, quis curam gerat, quid ei fieri non debeat**. Tres versus sunt, et pro tribus versibus omnes tempus habent. Viginti annis defectuum nemo umquam dixit «utinam scirem quot processoria habeat». Hoc dicebant: «utinam scirem quem vocarem».",
  "task": "Crea `C:\\Reports\\FS01.md` cum valoribus qui ex `FS01` veniunt: nomine, inscriptione IP, systemate operandi, nominibus communicationum. Adde tres versus manu: `Purpose:`, `Owner:`, `Warning:`.",
  "key": "Machina scribit quod scit. Tu scribis quis vocandus sit.",
  "linux": "Ansible facts et exemplar Jinja idem faciunt.",
  "anatomy": [
   "collige quod machina scit",
   "incipe textum plurium versuum",
   "cum valoribus in eo",
   "fini eum, et serva"
  ]
 },
 "s10-message": {
  "title": "Verba hominibus qui exspectant",
  "body": "Inter defectum silentium pessimus nuntius est. Cetera homines fingunt, et ingeniosi sunt. Bonus nuntius brevis est, et quattuor quaestionibus respondet: **Quid non valet? Quibus nocet? Quid interea facere potestis? Quando iterum a nobis audietis?** Causa in primum nuntium non pertinet. Nondum eam scis, et nemo rogavit.\n\nPretiosissimus versus ultimus est. «In eo laboramus» murus est. «Proximus nuntius hora 09:30» ianua est, sed tantum si vere nuntius hora 09:30 venit, etiam si dicit «nihil novi, proximus hora 10:00». Sic aliquid acquiris quod nullum mandatum tibi dare potest: homines qui non vocant, quia tibi confidunt.",
  "task": "Machina titulorum in horreo unam horam non valebit. Scribe `C:\\Reports\\message.txt` operariis cum versibus `Affected:`, `Who:`, `Until then:`, `Next update:` (cum hora). Utere ad summum 80 verbis, et nullis verbis artis ut spooler, port, queue, driver.",
  "key": "«Proximus nuntius hora 09:30» pluris est quam omnis explicatio.",
  "linux": "In omni systemate operandi idem est, quia homines versionem nuclei non habent.",
  "anatomy": [
   "quid non valeat, verbis usorum",
   "quis hanc difficultatem habeat, et quis non",
   "quid nunc facere possint",
   "hora, et deinde eam serva"
  ]
 },
 "s10-oncall": {
  "title": "Telephonum hora 02:47",
  "body": "Prima nox vigiliae ritus transitus est. In lecto iacebis et silentium telephoni audies. Cum tandem sonabit, pulsus tuus celerior erit quam cogitationes tuae. Hoc solitum est, omnibus accidit, et melius fit. Interea paucae sententiae eorum qui hoc viginti annos fecerunt:\n\n**Prima quinque minuta quaestionis sunt, non responsi.** Quibus nocet? Ex quo tempore? Quid accurate viderunt? Aperi fasciculum textualem et scribe omnia cum hora. Hoc te placat, et mane relatio tua erit.\n\n**Primum restitue, postea intellege.** Noctu propositum est ut homines iterum laborare possint. Novum initium quod adiuvat licet, si acta antea servas. Causa diei est, cum potione et collegis.\n\n**Muta unam rem singulis vicibus.** Duabus simul mutatis nescies utra adiuverit, aut utra peiorem rem fecerit.\n\n**Voca aliquem.** Post triginta minuta sine progressu collegam excitas. Hoc infirmitas non est, pactum est. Nemo umquam vocatione hora tertia iratus est. Homines irati sunt vocatione hora septima, cum verbis «ex hora tertia in eo laboro».\n\nEt postridie colloquium est quod bonas manus meliores facit. **Recognitio sine culpa** (blameless postmortem) vocatur. Scribitis quid acciderit, ordine temporis. Rogatis cur fieri potuerit, non quis fecerit. Si unus homo societatem uno mandato sistere potest, non homo difficultas est. Aliquis machinam sine saepimento fecit, et nunc saepimentum facitis.\n\nProxima lectio talis nox est. Omnia scis quibus eges."
 },
 "s10-runbook": {
  "title": "Scribe id alicui hora tertia noctis",
  "body": "**Runbook** praeceptum pro uno casu est. Liber de servitore imprimendi non est. Una pagina est: *Nemo imprimere potest, quid nunc?* Alicui scriptum est qui ante duo minuta dormiebat.\n\nBoni omnes similes sunt. Sententia quomodo casum agnoscas. Gradus, numerati, cum ipsis mandatis transcribendis. Post quemque gradum: quid videre debeas. Et in fine gravissimus versus: quem voco si non adiuvat?\n\nScribe id statim post casum, dum adhuc scis quid tibi defuerit. Et fac ut ab eo probetur qui minimum de re scit. Omnis quaestio quae oritur versus est qui deest.",
  "task": "Scribe `C:\\Reports\\runbook-printing.md` pro casu *Nemo imprimere potest*. Titulo cum `#` eget, saltem tribus gradibus numeratis, saltem uno vero mandato pro ministerio `Spooler` in `PRN01`, versu qui a `Expected:` incipit, et versu qui a `Escalation:` incipit.",
  "key": "Unus casus, una pagina: agnosce, fac, vide, voca.",
  "linux": "Eadem pagina, aliis mandatis.",
  "anatomy": [
   "casus ut titulus",
   "gradus numerati cum mandatis",
   "quid videre debeas",
   "quis vocandus sit"
  ]
 },
 "s10-order": {
  "title": "Quid primum est?",
  "body": "Mane diei Lunae, undecim tesserae. Si eas a summo ad imum perficis, fors decernit. Si a facillima incipis, bene te habebis, et sedes altera meridie adhuc stabit.\n\nDuae quaestiones tibi ordinem dant. **Quot hominibus nocet?** Et **possuntne adhuc laborare?** Unus homo qui laborare non potest ante decem venit qui molestia afficiuntur. Si nemo laborare potest, hoc ante omnia venit. Pleraque systemata tesserarum ex hoc numerum faciunt, ab 1 (omnia stant) ad 4 (aliquando).\n\nEt una res praeterea ad ordinem pertinet: dic ceteris. Qui scit se hora undecima futurum esse non vocat hora decima. Index cum horis plures homines placat quam celeris solutio pro uno eorum.",
  "task": "Sume apertas tesseras ex `http://intranet/api/tickets`, ordinatas per `priority` et deinde per `id`. Serva `id`, `priority`, `site`, `title` hoc ordine in `C:\\Reports\\today.csv`.",
  "key": "Quot sunt, et possuntne adhuc laborare? Deinde ordina, et dic eis horam.",
  "linux": "`curl ... | jq \"sort_by(.priority)\"`.",
  "anatomy": [
   "omnes tesserae",
   "solae apertae",
   "per urgentiam, deinde per aetatem"
  ]
 },
 "s10-after": {
  "title": "Sine reo",
  "body": "Die Martis porta quattuor horas deiecta erat. Die Mercurii omnes in cubiculo sedent, et aliquis rogat: «Quis fecit?» Silentium fit. Ex hoc momento nihil iam invenies.\n\nEst melior prima quaestio: «Quomodo fieri potuit ut hoc accidere posset?» Paene idem sonat, et omnia mutat. Collega falsum nomen servitoris scripsit. Hoc verum est, et te non adiuvat, quia cras alius falsum nomen scribet. Cur mandatum sine quaestione cucurrit? Cur nomina una littera tantum differebant? Cur custodia id post quadraginta minuta demum animadvertit? Haec reparari possunt. Homines errantes reparari non possunt.\n\nScribe id in una pagina. **Quid acciderit**, cum horis, ex actis sumptis et non ex memoria. **Quibus nocuerit**, et quam diu. **Quid adiuverit**: haec pars saepe oblivioni datur, et pulcherrima est. **Quid mutaturi simus**: ad summum tria, quidque cum nomine et die. Decem bona proposita minoris sunt quam unum quod perficitur.\n\nTalis pagina post-mortem vocatur, et bonae manus suas toti societati edunt. Hoc semel animum poscit. Postea homines sua sponte cum erroribus suis ad te veniunt, mature, dum adhuc parvi sunt.\n\nCeterum hoc tibi quoque ipsi valet. Post malum diem: quid accidit, quid adiuvit, quid mutabo? Tres versus in libello. Post annum librum habebis quem nemo tibi vendere potest."
 },
 "s10-night": {
  "title": "Prima nox",
  "body": "Hora 02:47. Lucia Santos ex vigilia nocturna sedis 2 vocat. Fessa est et accurata, optima coniunctio. «Tria. Computatrum Tomae, `BR2-WS07`, rete non habet. Porta iam non aperitur, nulli hic, et auriga currus rogat. Et tituli non exeunt, in nullo computatro. Currus hora quarta abit.»\n\nTres difficultates simul unam causam habere non debent. Fere unam horam habes, fasciculum textualem, et omnia quae didicisti. Scribe quid invenias. Mane Mara id legere volet.",
  "key": "Una res singulis vicibus, et omnia cum hora adscripta. Tum nox relatio fit.",
  "hint": "Sume unam post alteram, et elige ordinem ex curru. Pro quaque: respondetne machina, ducitne nomen ad rectum locum, curritne ministerium?",
  "goals": [
   "`BR2-WS07` iterum rectam inscriptionem habet. (Sua sponte paucis quibusque secundis unam petit.)",
   "`portal.harborpine.example` ad machinam ducit quae exsistit, et ex `ADM01` aperitur.",
   "Ministerium imprimendi in `PRN01` currit, et post novum initium sua sponte incipit.",
   "Quaere in actis eventuum cur DHCP constiterit, antequam in lectum redis.",
   "Scribe `C:\\Reports\\night.md` cum `Timeline:`, `DHCP:`, `Portal:`, `Printing:`, `Follow-up:`."
  ]
 },
 "s10-project": {
  "title": "Ultimum opus: Aperi sedem 3",
  "body": "Harborpine tertiam sedem aperit, in parvo portu cum mala potione et bona tempestate. Lineam et commutatorem venditor instituit. **Cetera omnia tua sunt**, et nemo tibi mandata dicet. Sic opus apparet: una pagina requisitorum, et nomen tuum infra.\n\nRete sedis 3 est `10.23.10.0/24` cum porta exitus `10.23.10.1`. Prima operaria est Nina Falk, quae merces dirigit. Nomina omnium rerum exemplar sequi debent quo Harborpine iam utitur. Inspice primum res exsistentes, quia optima descriptio societatis est quod iam facit.\n\nNullus ordo est quem sequi debeas, et nullus finis temporis. Cum omnia viridia sunt, verum opus ab initio ad finem perfecisti.",
  "key": "Locum aedificavisti ubi homines laborare possunt. Numquam animadvertent, et haec summa laus est.",
  "hint": "Pro quoque requisito specta primum quomodo sedes 2 id fecerit: Get-DhcpServerv4Scope, Get-ADOrganizationalUnit -Filter *, Get-SmbShare, Get-Printer.",
  "goals": [
   "**DHCP** in `DC01`: ambitus `Branch 3 Clients` pro `10.23.10.0`, a `.100` ad `.150`, activus, cum optione router `10.23.10.1` et servitoribus DNS `10.20.0.10` et `10.20.0.11`.",
   "**DNS**: nota A `PRT-BR3` cum inscriptione `10.23.10.60`. Exceptio DHCP necessaria non est, quia extra seriem iacet.",
   "**Active Directory**: OU `Branch3` sub `OU=Workstations`, cum regula `Workstation Baseline` coniuncta.",
   "**Homo**: grex `GG-Branch3` in `OU=Groups`, et ratio `n.falk` (Nina Falk, officina Warehouse) in `OU=Warehouse,OU=Staff`, habilis, cum tessera mutanda, in `GG-Warehouse` et `GG-Branch3`.",
   "**Fasciculi** in `FS01`: scrinium `D:\\Shares\\Branch3`, communicatum ut `Branch3`. `GG-Branch3` `Change` in communicatione et `Modify` in NTFS habet. Nemo alius ex operariis accessum habet.",
   "**Impressio** in `PRN01`: machina impressoria `BR3-Labels` cum moderatore `ZDesigner ZT411` et portu pro `10.23.10.60`.",
   "**Traditio**: `C:\\Reports\\branch3.md` cum `Network:`, `Accounts:`, `Files:`, `Printing:`, `Owner:`, `Test:`, `Rollback:`."
  ]
 },
 "s10-career": {
  "title": "Quid sequatur",
  "body": "A `dir` incepisti. Interea rationem surreptam invenisti, rationes solvendas servavisti, sedem hora tertia noctis ad vitam reduxisti, et novam ex una pagina requisitorum aedificavisti. Machinae simulatae erant. Modus cogitandi non erat.\n\nNunc veris eges. Microsoft **versiones probationis** Windows Server offert quae 180 dies currunt, gratis. Duae machinae virtuales in tuo computatro sufficiunt: unus moderator dominii, unus servitor membrum. Frange eas, et repara sine nova institutione. Vesper quo nihil valet et causam hora undecima et dimidia invenis plus te docet quam hebdomas pellicularum.\n\nSi examina amas, aut si dominus tuus amat, sunt pauca bonae famae. **CompTIA Network+** et **Cisco CCNA** de retibus sunt, et omnibus in hac arte utilia. Pro servitoribus Windows Microsoft **AZ-802** habet, quod duo examina AZ-800 et AZ-801 mense Septembri anni 2026 substituit. Pro nube est **AZ-104**, et pro computatris usorum **MD-102**. Examina saepe mutantur; lege igitur paginam venditoris antequam librum emis. Testimonium ianuam aperit. Post ianuam aliquis te rogabit ut de difficultate narres quam solvisti.\n\nCollige igitur has difficultates. Serva notas tuas, eas cum *Symptom, Cause, Fix, Verified*. Post annum librum habebis qui semel tantum exsistit.\n\nEt tres mores, ut hic cursus tecum maneat cum mandata eius oblitus eris:\n\n- **Specta antequam scribis.**\n- **Scribe quid mutaveris.**\n- **Esto collega quem primo die tuo optavisti.**\n\nMara schedulam flavam a quadro suo demit. Ea iam non eget, inquit. In tuo eam ponit."
 },
 "s10-sc-handover": {
  "title": "Casus: Traditio hora sexta",
  "body": "Vigilia tua post decem minuta finitur. Collega nocturnus, Yusuf, in sella tua sedebit, et nihil scit. Quod non scribis ipse hora tertia noctis invenire debebit.\n\nInspice celeriter quinque servitores `DC01`, `DC02`, `FS01`, `WEB01`, `PRN01`, et scribe `C:\\Reports\\handover.md`. Dicere debet: quae **apertae tesserae** prioritatis 1 sint (cum numeris), qui **discus** minus quam 15 centesimas liberas habeat, quod **ministerium** quod sua sponte incipere debet non currat et ubi, et cuius **ratio** exclusa sit. Nihil reparare debes. Ille tantum scire debet.",
  "key": "Vigilia perfecta est cum proximus scit quod tu scis.",
  "hint": "Quattuor quaestiones, quattuor mandata, quattuor versus.",
  "goals": [
   "Traditio omnem apertam tesseram prioritatis 1 nominat.",
   "Servitorem et discum nominat qui impletur.",
   "Ministerium nominat quod non currit, et servitorem eius.",
   "Rationem exclusam nominat."
  ]
 },
 "s10-exam": {
  "title": "Ultimum examen: Administratio longinqua et auxilium",
  "body": "Quadraginta quaestiones ex omnibus undecim capitibus, quoque tempore nova electione. Cum 80 centesimis probaris. Sume tempus tuum. Nemo vocat.",
  "q": [
   [
    "Quid consilium mutationis continere debet, praeter quid, cur, quis, quando?",
    [
     "Probationem et viam retro",
     "Nomen domini",
     "Numerum serialem",
     "Sumptus"
    ],
    "Sine probatione nescis num valuerit, et sine via retro sponsio est."
   ],
   [
    "Qui versus in nuntio de defectu pretiosissimus est?",
    [
     "Hora proximi nuntii",
     "Causa technica",
     "Nomen eius qui curam gerit",
     "Venia"
    ],
    "Fiduciam creat, et homines vocare desinunt."
   ],
   [
    "Post triginta minuta nocturna sine progressu quid facis?",
    [
     "Voca collegam",
     "Incipe omnes servitores iterum",
     "Exspecta usque ad mane",
     "Muta plura simul"
    ],
    "Infirmitas non est, pactum est."
   ],
   [
    "Ad quid recognitio sine culpa est?",
    [
     "Ut inveniatis cur error fieri potuerit",
     "Ut reum inveniatis",
     "Ut pecuniam perditam numeretis",
     "Ut societati cautionis satisfiat"
    ],
    "Si unus homo societatem uno mandato sistere potest, saepimentum deest."
   ],
   [
    "Qui versus in fine omnis runbook esse debet?",
    [
     "Quis vocandus sit si non adiuvat",
     "Nomen auctoris",
     "Pretium servitoris",
     "Iocus"
    ],
    "Qui id hora tertia noctis legit exitu eget."
   ],
   [
    "Tres tesserae: unus homo omnino laborare non potest, decem homines aliquid molestum putant, una sedes stat. Quo ordine?",
    [
     "Sedes, unus homo, decem",
     "Decem, sedes, unus homo",
     "Unus homo, decem, sedes",
     "Eo ordine quo venerunt"
    ],
    "Possuntne adhuc laborare, et quot sunt?"
   ],
   [
    "Quae est optima prima quaestio post defectum?",
    [
     "«Quomodo fieri potuit ut hoc accideret?»",
     "«Quis fecit?»",
     "«Quis id solvet?»",
     "«Possumusne id celare?»"
    ],
    "Qui reum quaerit causam non inveniet."
   ]
  ]
 }
};
