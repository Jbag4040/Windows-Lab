/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s7, la. The fields are explained at fill() in js/i18n.js.
export default {
 "s7-normal": {
  "title": "Quid solitum est?",
  "body": "Medicus qui pulsum 48 videt primum rogat: aegrotasne, an longissimos cursus curris? Numerus solus nihil dicit. Tum demum aliquid docet cum scis quid huic homini solitum sit. In servitoribus idem est. Processorium in 70 centesimis clades esse potest aut dies Lunae.\n\nGravissima igitur mensura ea est quam die taedioso facis, cum nemo queritur. **Mensura fundamentalis** (baseline) vocatur. Quattuor numeri ad initium sufficiunt: processorium, memoria libera, spatium liberum disci, longitudo ordinis ante discum. Scribe eos pro quoque servitore, semel in hebdomade, scripto quod in hoc capite facies. Cum mense Martio aliquis dicet omnia tam tarda facta esse, de sensibus disputare non debebis. Novembrem aperies.\n\nDeinde est ars **monitionum**. Tiro custodiam omnia nuntiare sinit. Post hebdomadem ducenti nuntii cotidie veniunt, et post duas hebdomades colum eos omnes in scrinium movet quod nemo aperit. Die verae difficultatis nuntius ibi inest, numero 143, et rectus est. Monitio duas condiciones implere debet: aliquis aliquid facere debet, et exspectare non potest. Cetera omnia relatio sunt, et relationes mane cum potione leguntur.\n\nEt unam tabulam in capite serva. Machina tarda semper unum ex quattuor impedimentis habet: processorium, memoriam, discum, rete. Memoria magna mendax inter ea est. Cum plena est, Windows memoriam in discum movet, et tum **discus** occupatus videtur et omnes discum spectant. Proba primum memoriam, et aliquos errores tibi parces."
 },
 "s7-counter": {
  "title": "Tange pulsum omnium servitorum",
  "body": "`Get-Counter` instrumenta metiendi legit quae in Windows insunt. Numerator nomen ut viam habet: `\\Processor(_Total)\\% Processor Time`. Per `-ComputerName` multas machinas simul legis, et `-SampleInterval 2 -MaxSamples 5` quinque mensuras pro una sumit. Una mensura imago cataractae est.\n\nQuattuor quibus eges: `\\Processor(_Total)\\% Processor Time` (supra 85 per longum tempus nimium est), `\\Memory\\Available MBytes` (infra 10 centesimas memoriae parum est), `\\PhysicalDisk(_Total)\\Avg. Disk Queue Length` (plus quam 2 pro quoque disco exspectationem significat), et `\\LogicalDisk(C:)\\% Free Space`. Exitus proprietatem `CounterSamples` habet, et in ea `Path` et `CookedValue`, numerum qui tibi iam computatus est.",
  "task": "Lege `\\Memory\\Available MBytes` et `\\PhysicalDisk(_Total)\\Avg. Disk Queue Length` ex `DC01`, `FS01`, `WEB01`, `PRN01`. Unus servitor fere nullam memoriam liberam et discum occupatum habet. Inveni processum qui memoria utitur, et scribe servitorem et nomen processus in `C:\\Reports\\memory.txt`.",
  "key": "Primum memoria. Cum plena est, discus culpam fert.",
  "linux": "`vmstat 2 5`, `iostat`, `free`, una grammatica pro omnibus.",
  "anatomy": [
   "quanta memoria libera sit",
   "in his machinis",
   "extrahe valores",
   "et ostende machinam et numerum"
  ]
 },
 "s7-space": {
  "title": "Disci totius societatis",
  "body": "Disci lente implentur et subito consistunt. Hoc eos benignissimam difficultatem artis facit: eam hebdomades ante venientem vides. Tantum spectare debes, et quia nemo cotidie spectat, scriptum id facit.\n\nRoga quemque servitorem de omnibus voluminibus eius, et sine PowerShell centesimas computare per **proprietatem computatam**: `@{ n = 'FreePct'; e = { ... } }`. `n` nomen novae columnae est, `e` expressio quae eam implet. Centesimae et gigaocteti simul pertinent. Quinque centesimae ex 4 TB multum spatii sunt, et triginta centesimae ex 40 GB fere nihil.",
  "task": "Exporta computatrum, litteram disci, `FreePct` voluminum omnium sex servitorum in `C:\\Reports\\disks.csv`, ordinata plenissimo primo. Deinde scribe sola volumina cum minus quam 15 centesimis liberis in `C:\\Reports\\disk-alarm.csv`.",
  "key": "Centesimae et gigaocteti simul. Unus numerus in utramque partem mentiri potest.",
  "linux": "`df -h` in circuitu, et `awk` pro centesimis.",
  "anatomy": [
   "omnia volumina omnium servitorum",
   "sola quae litteram habent",
   "quis et quod",
   "et nova columna: spatium liberum in centesimis"
  ]
 },
 "s7-logs": {
  "title": "Sex ephemerides, una tabula",
  "body": "Omnis servitor ephemeridem scribit, et pleraque non sunt notabilia. Ars est parum eius petere, ab omnibus, omni mane: errores et monitiones proximarum 24 horarum. `-FilterHashtable` cum `Level = 1, 2, 3` et `StartTime` id in machina longinqua facit, ut soli versus notabiles iter faciant.\n\nDeinde colligis: `Group-Object PSComputerName, ProviderName, Id`. Numerus 1 eventus est. Numerus 9 **exemplar** est, et exemplaria causa huius exercitationis sunt. Specta imprimis auctorem `disk`. Discus qui operationes suas repetit (eventus 153) nondum fractus est. Te urbane et scripto rogat ut eum substituas.",
  "task": "Collige errores et monitiones proximi diei ex actis System omnium sex servitorum, et ordina eos per greges. Unus servitor iteratam disci difficultatem habet: scribe nomen eius et verbum `disk` in `C:\\Reports\\pattern.txt`.",
  "key": "Unus eventus est. Novem exemplar sunt.",
  "linux": "`journalctl -p warning --since yesterday`, per SSH, cum `sort | uniq -c`.",
  "anatomy": [
   "in omnibus servitoribus",
   "errores et monitiones proximi diei",
   "et nulla querela si nulli sunt",
   "numera eosdem simul"
  ]
 },
 "s7-reboot": {
  "title": "Cur iterum incepit?",
  "body": "«Servitor noctu iterum incepit.» Hoc factum est et nondum explicatio. Windows tres numeros ad hoc servat. **1074** novum initium ordinatum est, et nuntius processum, usorem, causam nominat. **6008** dicit ultimam clausuram inexspectatam fuisse. **41** (Kernel-Power) dicit machinam rediisse neque antea clausam esse: ruina, defectus electricitatis, aut digitus in globulo.\n\nQuaestio igitur semper eadem est: `Id = 1074, 6008, 41`. Si 1074 invenis, est homo aut programma quod respondeat, et rogare potes. Si 41 et 6008 invenis, nemo id voluit, et pergis ad machinam ipsam, ad vim electricam, ad fasciculum `C:\\Windows\\MEMORY.DMP`.",
  "task": "Duo servitores hodie mane iterum inceperunt: `FS01` et `PRN01`. Inveni pro utroque cur. Scribe in `C:\\Reports\\restarts.txt` unum versum pro quoque servitore, cum numero eventus et verbo `planned` aut `unexpected`.",
  "key": "1074: aliquis id voluit. 41 et 6008: nemo.",
  "linux": "`last -x reboot` et `journalctl --list-boots`.",
  "anatomy": [
   "roga acta eventuum",
   "de tribus numeris novi initii",
   "ultimos quinque"
  ]
 },
 "s7-report": {
  "title": "Pagina quam aliquis legit",
  "body": "Nunc omnia in unam paginam matutinam componis. `ConvertTo-Html` res in tabulam vertit. Cum `-Fragment` solam tabulam facit, ut plures sub titulis ponere possis, et per `-PostContent` aut `-Body` paginam componis.\n\nTres regulae pro relatione quae post mensem adhuc legitur. **Mala primum**, quia homines post decem versus legere desinunt. **Sola de quibus aliquis agere potest.** Et **tempus quo facta est** in summo, quia relatio quae hesternos numeros virides inter hodiernum defectum ostendit peior est quam nulla.",
  "task": "Scribe `C:\\Scripts\\health.ps1`. Omnes sex servitores rogat de nomine computatri, tempore ultimi initii, spatio libero disci C in centesimis, ordinat secundum spatium liberum minimo primo, et scribit `C:\\Reports\\health.html` cum titulo et die. Exsequere id.",
  "key": "Mali nuntii primum, sola quae valent, et semper cum tempore.",
  "linux": "Epistulam substituit quam `logwatch` omni mane mittit.",
  "anatomy": [
   "pagina cum tabula",
   "titulus et tempus",
   "serva eam ut fasciculum"
  ]
 },
 "s7-wolf": {
  "title": "Monitio quae «lupus!» clamabat",
  "body": "Systema custodiae quadringentos nuntios cotidie mittebat. *Processorium supra 80 centesimas. Processorium solitum. Processorium supra 80 centesimas.* Post duas hebdomades omnes in manu regulam in cista habebant quae hos nuntios in scrinium movebat. Post duos menses discus servitoris epistularum impletus est. Nuntius de eo in tempore venerat, tribus diebus ante. In scrinio erat.\n\nMonitio notitia non est. Monitio interpellatio est, et pretium habet. Hoc pretio tum tantum digna est cum aliquis aliquid **facere** debet, et **nunc** facere debet.\n\nRoga tria de omni monitione. Animadvertitne id homo? Processorium in 90 centesimis: fortasse nemo. Porta octo secundis eget: omnes. Possumne aliquid contra facere? Et quid fit si cras demum inspicio? Si responsum est «nihil», monitio non est. Versus in relatione est.\n\nBonae monitiones ibi metiuntur ubi usor stat. Noli rogare num ministerium currat. Roga num quis aliquid emere possit. Noli rogare quam plenus discus sit. Roga quot dies restent donec plenus sit. 85 centesimae in disco qui una centesima per annum crescit pax sunt. 60 centesimae in disco qui ab heri 20 centesimis impletus est incendium sunt.\n\nEt una regula praeterea, difficillima: monitio quae ter falsa fuit reparatur aut deletur. Hodie. Aliter manum tuam docet oculos avertere, et hoc solum peius est quam nulla omnino monitio."
 },
 "s7-probe": {
  "title": "Pulsa ubi clientes pulsant",
  "body": "Ping tibi dicit machinam vigilare. Non dicit num quis ibi laboret. Ideo bonae probationes ianuam pulsant qua usores utuntur: portum 445 pro fasciculis, 443 pro porta clientium, 53 pro nominibus.\n\nScribe probationes ut **indicem**: parvam tabulam cum nomine, machina, portu. Deinde circuitus eam percurrit. Nova probatio tum novus versus est, non novum programma. `-InformationLevel Quiet` longum responsum `Test-NetConnection` in `True` aut `False` vertit.\n\nCollige exitus ut res, non ut textum. Tum eos ordinare, colare, servare potes.",
  "task": "Proba quattuor ianuas: fasciculos (`FS01`, 445), portam clientium (`WEB01`, 443), nomina (`DC01`, 53), administrationem longinquam servitoris imprimendi (`PRN01`, 5985). Serva columnas `Name` et `OK` in `C:\\Reports\\doors.csv`. Deinde inveni per `Get-Service` cur nemo imprimere possit, quamquam omnes quattuor ianuae apertae sunt.",
  "key": "Noli rogare num servitor vigilet. Roga num ianua aperiatur.",
  "linux": "`nc -z host port`, in circuitu per indicem.",
  "anatomy": [
   "index",
   "percurre eum",
   "True aut False",
   "una res pro quoque exitu"
  ]
 },
 "s7-trend": {
  "title": "Quot dies restant?",
  "body": "«44 centesimis plenus» ut vita quieta sonat. Estne? Ex eo pendet ubi ante hebdomadem fuerit. Una mensura imago est. Duae mensurae directio sunt.\n\nServa igitur cotidie parvum numerum: diem et gigaoctetos adhibitos. Tum computatio facilis est. Differentia inter ultimum et primum valorem, per dies interiectos divisa, tibi incrementum **per diem** dat. Spatium liberum per id divisum tibi **dies qui restant** dat.\n\nHic numerus optima sententia est quam ad consilium ferre potes. Nemo discum propter centesimas emit. «Post decem hebdomades nemo iam quicquam servare poterit» alia res est.",
  "task": "`C:\\Reports\\fs01-used.csv` spatium adhibitum disci D: `FS01` per septem dies continet. Discus 1024 GB habet. Computa incrementum per diem et numerum dierum qui restant. Scribe dies ut **numerum integrum** (deorsum rotundatum) in `C:\\Reports\\days-left.txt`.",
  "key": "Unus valor imago est, duo directio sunt. Dic id in diebus.",
  "linux": "Idem per `awk`, aut per figuram in Grafana.",
  "anatomy": [
   "valores collecti",
   "ultimus minus primus",
   "per diem"
  ]
 },
 "s7-sc-portal": {
  "title": "Casus: Tardum ex hora decima",
  "body": "Officina vendendi nuntiat portam «ex hodierno mane incredibiliter tardam» esse. Respondet, errores non ostendit, et nemo quicquam mutavit. (Aliquis semper aliquid mutavit.)\n\nInveni impedimentum, deinde processum, deinde causam cur inceperit. Tres testes habes: numeratores, indicem processuum, acta eventuum.",
  "key": "Levamen usoribus est. Causa ad crastinum diem est. Scribe utrumque.",
  "hint": "Acta eventuum monitionem continent quae crescentibus numeris iteratur. Hoc signum est memoriae effluentis. Deinde roga acta Application quid institutum sit.",
  "goals": [
   "Metire in `WEB01`: processorium, memoriam praesentem, ordinem disci.",
   "Inveni processum qui memoria utitur, et ex quo tempore crescat (acta System).",
   "Da usoribus nunc levamen: renova (recycle) piscinam programmatum `PortalPool`, ut haec sola iterum incipiat.",
   "Scribe `C:\\Reports\\portal.txt` cum `Symptom:`, `Cause:`, `Relief:`, `Next:`. Causa continet quid heri vesperi mutatum sit."
  ]
 },
 "s7-sc-three": {
  "title": "Casus: Tres monitiones hora 05:50",
  "body": "Custodia hodie mane tres monitiones misit, omnes intra unum minutum: servitor fasciculorum abest, porta clientium abest, servitor imprimendi abest. Collega tuus servitorem fasciculorum examinare iam coepit et discum institutionis petit.\n\nManum in bracchio eius ponis. Tres machinae non casu eodem minuto deficiunt. Quid commune habent?",
  "key": "Plures defectus uno minuto unam causam habent. Specta uno tabulato inferius.",
  "hint": "Get-VM -ComputerName HV01 omnes machinas virtuales cum statu earum ostendit.",
  "goals": [
   "Ostende `FS01`, `WEB01`, `PRN01` non respondere, sed `HV01` respondere.",
   "Inveni in communi hospite quid hora 05:47 acciderit.",
   "Incipe tres machinas virtuales.",
   "Cura ut omnes machinae quibus societas utitur proximo tempore sua sponte incipiant (`AutomaticStartAction`).",
   "Scribe `C:\\Reports\\0550.txt` cum `Cause:`, `Fix:`, `Prevention:`."
  ]
 },
 "s7-sc-green": {
  "title": "Casus: Omnia viridia sunt",
  "body": "«Porta ex una hora deiecta est, et custodia vestra viridis est!» Scriptum `C:\\Scripts\\portal-check.ps1` quinto quoque minuto currit, et `Portal OK: True` dicit.\n\nSpecta quid probet. Deinde doce id quaestionem rogare quam cliens rogat: respondetne `https://portal.harborpine.example`? Versus in `C:\\Reports\\portal-status.txt` idem manere debet: `Portal OK: True` aut `Portal OK: False`. Primum exsequere novum scriptum dum porta adhuc deiecta est, deinde repara portam, et deinde exsequere id iterum.",
  "key": "Metire quod cliens videt, et proba probationem dum aliquid fractum est.",
  "hint": "Servitor ad ping respondere potest dum situs eius exstinctus est.",
  "goals": [
   "Scriptum iam non solum ping mittit. Situm rogat.",
   "Novum scriptum vitium nuntiavit dum porta deiecta erat.",
   "Porta iterum valet.",
   "Post reparationem fasciculus dicit `Portal OK: True`."
  ]
 },
 "s7-check": {
  "title": "Probatio scientiae: Custodia",
  "q": [
   [
    "Cur die sine difficultatibus metiris?",
    [
     "Ut scias quid huic machinae solitum sit",
     "Quia celerius est",
     "Quia numeratores accuratiores sunt",
     "Propter licentiam"
    ],
    "Sine mensura fundamentali numerus tantum numerus est."
   ],
   [
    "Discus servitoris occupatissimus est. Quid probas antequam celeriorem discum emis?",
    [
     "Memoriam liberam",
     "Chartam retis",
     "Servitorem DNS",
     "Testimonium"
    ],
    "Cum memoria plena est, Windows in discum movet, et discus culpam fert."
   ],
   [
    "Qui eventus dicit aliquem aut aliquid machinam ordinate iterum incepisse?",
    [
     "`1074`",
     "`41`",
     "`6008`",
     "`4625`"
    ],
    "Processum, usorem, causam nominat."
   ],
   [
    "Tres servitores eodem minuto deficiunt. Quae est optima prima quaestio?",
    [
     "Quid commune habent?",
     "Quis vetustissimus est?",
     "Quis plurimos usores habet?",
     "Quis ultimus iniit?"
    ],
    "Idem hospes, commutator, vis electrica, aut repositorium."
   ],
   [
    "Qui nuntius noctu monitione dignus est?",
    [
     "De quo aliquis agere debet, et qui exspectare non potest",
     "Omnis monitio",
     "Omne novum initium",
     "Omne exemplar feliciter servatum"
    ],
    "Cetera omnia relatio matutina sunt."
   ],
   [
    "Programma interretiale omni hora 2 GB memoriae crescit. Piscinam renovare adiuvat. Quid adhuc deest?",
    [
     "Causa: inveni quid mutatum sit, et corrige id",
     "Nihil, valet",
     "Plus memoriae",
     "Novus servitor"
    ],
    "Levamen reparatio non est. Post quinque horas redibit."
   ],
   [
    "Servitor ad ping respondet, sed nemo quicquam emere potest. Quid probatio rogare debet?",
    [
     "Num situs respondeat",
     "Num ping celerius quam 1 ms sit",
     "Num servitor accensus sit",
     "Num ventilator currat"
    ],
    "Metire quod cliens videt."
   ],
   [
    "Discus ante hebdomadem 400 GB habuit et hodie 470 GB habet. Locum pro 1000 habet. Quid nuntias?",
    [
     "Fere post 53 dies plenus erit",
     "47 centesimis plenus est, omnia igitur bene sunt",
     "Fractus est",
     "Nihil"
    ],
    "70 GB septem diebus sunt 10 GB per diem. 530 GB restant."
   ],
   [
    "Monitio hac hebdomade ter falsa fuit. Quid facis?",
    [
     "Repara eam aut remove hodie",
     "Move eam in scrinium",
     "Assuesce ei",
     "Fac eam clariorem"
    ],
    "Falsae monitiones manum docent oculos avertere."
   ]
  ]
 }
};
