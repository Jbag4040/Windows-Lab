/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s8, la. The fields are explained at fill() in js/i18n.js.
export default {
 "s8-trust": {
  "title": "Collega qui numquam rogat",
  "body": "Scriptum collega est mirabilibus moribus. Numquam fatigatur, numquam gradum obliviscitur, et hora tertia noctis sine querela laborat. Iudicium quoque nullum omnino habet. Si ei dicis ut omnia in scrinio deleat cuius nomen vacuum est, omnia in eo scrinio delebit in quo forte stat, et successum nuntiabit.\n\nQuaestio igitur non est num scriptum valeat. In machina tua valet, die Martis, cum rebus tuis. Quaestio est quid faciat cum aliquid aliter est, cum servitor non respondet, index vacuus est, discus plenus est, aut idem scriptum iam currit. Scripta peritorum ex una tertia parte operis et duabus tertiis partibus responsorum ad tales quaestiones constant.\n\nQuinque mores discrimen faciunt:\n\n- **Ostendere potest antequam facit.** `-WhatIf` verbum in PowerShell maxime consolans est.\n- **Bis currere potest.** Secundus cursus omnia iam recta invenit et nihil facit. Haec proprietas pulchrum nomen habet, *idempotens*, et significat te scriptum post interruptionem sine metu iterare posse.\n- **Consistit cum aliquid non intellegit**, neque cum dimidia parte datorum pergit.\n- **Scribit quid fecerit**, cum tempore et machina.\n- **Nullam tesseram continet.** Numquam. Ne «interea» quidem.\n\nPostremo: pone scripta tua sub custodia versionum. Per `git` videre potes quis quid mutaverit, quando, cur, et redire potes. Dies quo aliquis rogat «ex quo tempore hoc facit?» veniet, et tum responsum habebis pro scrinio cum `script_new_final2.ps1`."
 },
 "s8-whatif": {
  "title": "Ostende mihi primum",
  "body": "`-WhatIf` ex cmdlets ut `Remove-Item` nosti. Tuae ipsius functiones id quoque habere possunt. Pone `[CmdletBinding(SupportsShouldProcess)]` ante partem `param`, et PowerShell `-WhatIf`, `-Confirm`, `-Verbose` sua sponte addit. Omne cmdlet intus quod `-WhatIf` novit paret.\n\nIn gradibus qui id non noverunt ipse rogas: `if ($PSCmdlet.ShouldProcess($name, 'delete')) { ... }`. In exercitatione hoc negat, et imprimit quid accidisset. Collega quae scriptum tuum accipit id primum cum `-WhatIf` vocabit, puro instinctu. Bonus sensus est cum tum facit quod exspectat. Malus dies est cum non facit.",
  "task": "Scribe `C:\\Scripts\\clean.ps1` cum `SupportsShouldProcess` et parametris `$Path` et `$Days` (ab initio 30). Fasciculos `*.tmp` vetustiores delet. Exsequere id primum cum `-WhatIf` pro `C:\\Temp`, deinde vere.",
  "key": "Da omni scripto exercitationem, et nulla venia egebit.",
  "linux": "Illud `--dry-run` quod in omni scripto Bash ipse facere debebas.",
  "anatomy": [
   "haec functio -WhatIf novit",
   "parametra eius",
   "sua sponte -WhatIf paret",
   "roga ipse, in ceteris gradibus"
  ]
 },
 "s8-errors": {
  "title": "Cum servitor non respondet",
  "body": "In circuitu per multas machinas una deerit. Sua sponte PowerShell rubrum versum imprimit et pergit, et in fine nemo scit quae machinae perfectae sint. Tracta igitur quamque machinam ut parvum opus proprium: `try` opus facit cum `-ErrorAction Stop`, `catch` defectum notat, et utrumque **idem genus rei** gignit cum statu et explicatione.\n\nIn fine non quadrum coloribus plenum habes, sed tabulam. Cola defectus et da eos scripto cras iterum. Hoc exemplar pluris est quam pleraque instrumenta quae emere potes. Disce id memoriter: *pro quaque machina, try, catch, una res*.",
  "task": "Scribe `C:\\Scripts\\spooler.ps1`. Pro `DC01`, `FS01`, `WEB01`, `PRN01` de statu ministerii `W32Time` rogat et unam rem pro quoque servitore gignit cum `Server`, `State` (`OK` aut `Failed`), `Detail`. Exporta exitum in `C:\\Reports\\time.csv`. Unus servitor exstinctus est.",
  "key": "Pro quaque machina: try, catch, una res.",
  "linux": "`if ssh \"$h\" ...; then ...; else ...; fi`, sed cum tabula in fine.",
  "anatomy": [
   "una post alteram",
   "error conatum sistere debet",
   "valuit",
   "non valuit, et ecce cur",
   ""
  ]
 },
 "s8-parallel": {
  "title": "Omnes simul",
  "body": "Circuitus ultimae lectionis unum servitorem post alterum visitat. In quattuor servitoribus hoc nihil refert. In quadringentis, et decem secundis pro quoque, plus quam horam poscit. `Invoke-Command` cum indice nominum in 32 machinis simul laborat, et `-ThrottleLimit` hunc numerum mutat.\n\n`-AsJob` opus post scaenam mittit, et promptum tuum statim recipis. `Get-Job` statum ostendit, `Wait-Job` exspectat, `Receive-Job` exitus colligit. Adde `-Keep`, aut exitus post primum conspectum abeunt. Unum cura: opus parallelum multiplicat. Errores quoque tuos multiplicat. Primum igitur unam machinam, deinde quinque, deinde omnes.",
  "task": "Incipe opus in variabili quod omnes sex servitores de numero processuum currentium rogat (`(Get-Process).Count`). Inspice id per `Get-Job`, exspecta id, accipe exitus cum `-Keep`, et remove opus in fine.",
  "key": "Primum una, deinde quinque, deinde omnes. Celeritas errores quoque multiplicat.",
  "linux": "`xargs -P 32` aut `parallel`, et `&` cum `wait`.",
  "anatomy": [
   "in omnibus, simul",
   "ad summum 50 una",
   "post scaenam",
   "exspecta, et collige exitus"
  ]
 },
 "s8-module": {
  "title": "Tua ipsius arca instrumentorum",
  "body": "Quattuor quaestiones primae inspectionis iam plus quam semel scripsisti. Verte eas in mandatum. Functio vivit donec fenestram claudis. **Modulus** manet: fasciculus cum fine `.psm1`, in scrinio eiusdem nominis, sub `Documents\\PowerShell\\Modules`. PowerShell eum ibi sua sponte invenit et legit cum uno ex mandatis eius uteris.\n\nNomina functiones tuas ut ceteras: verbum ex indice probato, lineola, et nomen cum brevi signo societatis, ut `Get-HpTriage`. Tum nemo id cum mandato Microsoft confundit, et completio per Tab omnia instrumenta tua invenit cum `Get-Hp` scribis. Scribe supra commentarium cum `.SYNOPSIS` et `.EXAMPLE`, et `Get-Help` mandatum tuum collegae explicabit dum feriaris.",
  "task": "Crea modulum `Harborpine` in scrinio modulorum tuo, cum functione `Get-HpTriage` quae parametrum `$ComputerName` habet et usorem, tempus initii, gigaoctetos liberos disci C reddit. Importa eum et utere eo pro `WS-021`.",
  "key": "Quod ter scribis nomine dignum est.",
  "linux": "Fasciculus functionum in `.bashrc` lectus, sed sua sponte inventus.",
  "anatomy": [
   "scrinium nomen moduli habet",
   "et fasciculus quoque",
   "mandatum tuum",
   "lege eum iterum post mutationem"
  ]
 },
 "s8-schedule": {
  "title": "Laborat dum dormis",
  "body": "Officium constitutum iam in Parte 1 creavisti. In servitore tria gravia fiunt. **Ratio:** utere `SYSTEM` ad opus locale, et ad opus per rete **ratione ministerii a dominio administrata**, cuius tesseram solum dominium novit. Numquam tua ratione utere. Cum tesseram tuam mutas, officia tua moriuntur, et quid sequatur in capite 3 vidimus.\n\n**Initium:** `-Execute pwsh.exe -Argument '-NoProfile -File C:\\Scripts\\health.ps1'`. Sine `-NoProfile` officium ex profilo pendet quod aliquis aliquo die mutat. **Probatio:** officium quod numquam feliciter cucurrit spes est. Incipe id semel manu, et inspice `LastTaskResult`. `0` bonum est. Cetera numeri sunt quos quaerere potes.",
  "task": "Adscribe in `ADM01` officium `Health Report` quod `C:\\Scripts\\health.ps1` cotidie hora 6:00 ut `SYSTEM` exsequitur, cum `pwsh.exe` et `-NoProfile`. Incipe id semel, et proba exitum esse 0.",
  "key": "Numquam tua ratio. Numquam sine cursu probationis.",
  "linux": "`systemd` timer cum proprio usore ministerii.",
  "anatomy": [
   "quid",
   "quando",
   "ut quis, et quo nomine"
  ]
 },
 "s8-api": {
  "title": "Loquere cum aliis systematibus",
  "body": "Systema tesserarum, murus ignifer, nubes, colloquium manus tuae omnia **API** habent: inscriptionem quae programmatibus pro hominibus respondet. JSON loquuntur, et `Invoke-RestMethod` id non rogatum in res vertit. Sic systema tesserarum cmdlet fit: `Invoke-RestMethod http://intranet/api/tickets | Where-Object status -eq open`.\n\nQuattuor verba sunt. **GET** legit. **POST** creat. **PATCH** mutat. **DELETE** facit quod putas. Ut data mittas, tabulam (hashtable) facis, eam in JSON vertis per `ConvertTo-Json`, et genus nominas per `-ContentType 'application/json'`. Si signum accessus est, in caput pertinet, et ex arca tuta venit, non ex scripto.",
  "task": "Lege apertas tesseras interretis domestici (`http://intranet/api/tickets`). Crea novam cum titulo `Disk almost full on FS01` et prioritate 1. Claude tesseram `4102` per `PATCH` et `status = closed`. Deinde exporta omnes tesseras apertas in `C:\\Reports\\open-tickets.csv`.",
  "key": "GET legit, POST creat, PATCH mutat. Et signum numquam in scripto stat.",
  "linux": "`curl -X POST -d @- | jq`, sine signis intra signa.",
  "anatomy": [
   "ad hanc inscriptionem",
   "crea aliquid",
   "cum his datis, ut JSON",
   "et haec est forma eorum"
  ]
 },
 "s8-config": {
  "title": "Tene numeros extra programma",
  "body": "Scriptum duo genera rerum continet: quomodo aliquid fiat, et quibus. Nomina servitorum, finis 15 centesimarum, via relationis: haec mutantur, et programma non mutatur. Pone ea in proprium fasciculum.\n\n**JSON** bona forma ad hoc est. Textus est, omnis lingua id legere potest, et `ConvertFrom-Json` id in rem cum proprietatibus vertit. Linea obliqua inversa in JSON bis scribenda est. Si quid falsum est, ibi primum specta.\n\nUtilitas vespere diei Veneris apparet: collega qui scriptum tuum non novit servitorem indici addit, et programma tangere non debet. Et in loco probationis idem scriptum cum alio fasciculo currit.",
  "task": "Lege `C:\\Scripts\\settings.json`. Pro quoque servitore in eo inveni spatium liberum disci C: in centesimis, et serva `Server` et `FreePercent` in via quae in fasciculo sub `report` est. Noli ipse ullum nomen servitoris scribere.",
  "key": "Programma manet, numeri mutantur. Separa ea.",
  "linux": "`jq`, aut fasciculus variabilium qui legitur.",
  "anatomy": [
   "totum fasciculum ut unum textum",
   "in rem",
   "et utere ea"
  ]
 },
 "s8-twice": {
  "title": "Bis tuto exsequi",
  "body": "Finge scriptum tuum post dimidium opus consistere. Rete ad momentum abfuit. Quid facis? Iterum id incipis. Et nunc ex eo pendet quomodo scriptum sit.\n\nMalum scriptum dicit: *crea scrinium*, et consistit, quia exsistit. Aut eundem versum fasciculo iterum addit. Bonum scriptum **finem** describit: *scrinium adesse debet*. Si iam adest, nihil faciendum est. Verbum ad hoc **idempotens** est. Significat: semel an quinquies exsequaris nihil interest.\n\nPraeceptum: primum specta, deinde age tantum si necesse est, et dic quid feceris. `if (-not (Test-Path $p)) { New-Item ... }`. Omnia magna instrumenta automationis, ut Desired State Configuration aut Ansible, hoc consilio nituntur.",
  "task": "Scribe `C:\\Scripts\\folders.ps1`. Curare debet ut in `FS01` et `WEB01` scrinia `C:\\Data\\in` et `C:\\Data\\out` exsistant, et nihil facere si iam adsunt. Exsequere id **bis**. Secundo tempore nullus error esse debet.",
  "key": "Describe finem, non gradum. Primum specta, deinde age.",
  "linux": "`mkdir -p` et `grep -q line file || echo line >> file`.",
  "anatomy": [
   "tantum si non adest",
   "crea id",
   "aliter dic"
  ]
 },
 "s8-splat": {
  "title": "Mandatum quod in quadro capitur",
  "body": "Quaedam mandata longa fiunt. Nova regula muri igniferi cito octo parametra habet, et finis versus alicubi extra fenestram est. Quod videre non potes, non probas.\n\n**Splatting** adiuvat: parametra in tabulam ponis, singula in versibus, et totam tabulam tradis. Tabula cum `@{ }` scribitur, et cum ea uteris, `$` in `@` vertitur. `New-NetFirewallRule @rule` tum totum mandatum est.\n\nAltera utilitas est. Tabula mutari potest. Adde versum certis tantum condicionibus, utere eadem tabula pro tribus servitoribus, aut ostende eam collegae antequam exsequeris.",
  "task": "Crea regulam muri igniferi in `PRN01` per splatting: nomen `Label API`, intrans, TCP, portus `9443`, solum ex `10.20.0.30`, sinere. Pone parametra in tabulam `$rule` (`CimSession = 'PRN01'` unum eorum esse potest).",
  "key": "Longa mandata tabulae fiunt. Defini cum $, utere cum @.",
  "linux": "Series in Bash: `args=(-a -b)` et deinde `command \"${args[@]}\"`.",
  "anatomy": [
   "tabula",
   "unum parametrum in versu",
   "",
   "trade tabulam: @ et non $"
  ]
 },
 "s8-sc-fleet": {
  "title": "Casus: Omnis machina societatis",
  "body": "Securitas in omni statione laboris monitionem legalem in initu vult. Optio in registro est: `HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System`, valor `legalnoticecaption`, textus `Harborpine`. Regula gregis recta via esset, et proximo mense veniet. Interea id scripto facis.\n\nIndex ex Active Directory venit, et ideo computatra quoque continet quae iam diu non exsistunt. Una machina optionem iam habet. Una in sacculo ad clientem iter facit. Scriptum tuum haec omnia ferre debet, et cras iterum exsequi licere debet pro eis quae desunt.",
  "key": "Scriptum quod sine metu iterare potes perfectum est. Cetera omnia adumbrationes sunt.",
  "hint": "Primum lege, deinde decerne. Si valor iam rectus est, redde «Already». Si non, pone eum et redde «Changed». Pars catch «Failed» reddit.",
  "goals": [
   "`C:\\Scripts\\notice.ps1` computatra ex Active Directory sumit (omnia nomina quae `WS` continent), non ex indice manu scripto.",
   "Optio in omnibus stationibus est quae attingi possunt.",
   "`C:\\Reports\\notice.csv` unum versum pro quoque computatro habet cum `Computer` et `State`: `Changed`, `Already` aut `Failed`.",
   "Scriptum bis currere potest: exsequere id iterum, et nihil iam `Changed` est. (Scribe secundum exitum in `C:\\Reports\\notice2.csv`, per parametrum `$Report`.)"
  ]
 },
 "s8-sc-robot": {
  "title": "Casus: Automatum quod tesseras scribit",
  "body": "Maram taedet discos plenos ab usoribus cognoscere. «Nonne servitores suas tesseras scribere possunt?» rogat, semi per iocum. Tu id serio accipis.\n\nFac scriptum quod discum C omnium servitorum probat et tesseram prioritatis 1 pro quoque creat qui minus quam 15 centesimas spatii liberi habet. Et cogita de crastino mane: discus adhuc plenus erit, et nemo alteram tesseram pro eodem servitore vult.",
  "key": "Antequam automatum aliquid creat, spectare debet num heri id fecerit.",
  "hint": "Lege primum apertas tesseras, et compara titulum antequam novam creas. Et parva res: in serie litterarum scribe ${title}: cum uncis si duo puncta sequuntur, aut PowerShell duo puncta ut partem nominis legit.",
  "goals": [
   "`C:\\Scripts\\disk-robot.ps1` exsistit et tesseram pro quoque servitore creat qui minus quam 15 centesimas liberas in C: habet (titulus: `Low disk space on NAME`).",
   "Nullus alius servitor tesseram accipit.",
   "Exsequere id iterum: adhuc una tantum aperta tessera pro quoque servitore est.",
   "Officium constitutum `Disk Robot` id cotidie exsequitur."
  ]
 },
 "s8-sc-standard": {
  "title": "Casus: Sic esse debet",
  "body": "Maram taedet ministeria invenire quae aliquis «breviter tantum» exstinxit. Scripsit quomodo esse debeat, in `C:\\Scripts\\standard.json`: pro quoque servitore ministeria quae currere et sua sponte incipere debent.\n\nScribe `C:\\Scripts\\enforce.ps1`. Fasciculum legit, quodque ministerium spectat, et **solum** mutat quod differt. Pro quaque mutatione versum in `C:\\Reports\\enforce.log` scribit, cum servitore et ministerio. Exsequere id bis. Secundo tempore nihil faciendum restat, et acta crescere non debent.",
  "key": "Describe quomodo esse debeat, compara, et repara solum discrimen.",
  "hint": "Nomina servitorum proprietates rei sunt: `$standard.PSObject.Properties` tibi `Name` et `Value` dat.",
  "goals": [
   "Scriptum normam ex fasciculo legit. Nulla nomina ministeriorum in eo sunt.",
   "In omnibus tribus servitoribus ministeria normae currunt et sua sponte incipiunt.",
   "Acta tres ipsas mutationes continent.",
   "Id saltem bis exsecutus es."
  ]
 },
 "s8-check": {
  "title": "Probatio scientiae: Automatio",
  "q": [
   [
    "Quid *idempotens* in scripto significat?",
    [
     "Id iterum exsequi potes, et solum mutat quod nondum rectum est",
     "Celerrime currit",
     "Nullis iuribus eget",
     "In omni systemate currit"
    ],
    "Post interruptionem id simpliciter iterum incipis."
   ],
   [
    "Quid `[CmdletBinding(SupportsShouldProcess)]` functioni tuae dat?",
    [
     "Parametra `-WhatIf` et `-Confirm`",
     "Iura moderatoris",
     "Plus celeritatis",
     "Fasciculum actorum"
    ],
    "Et cmdlets intus `-WhatIf` quoque parent."
   ],
   [
    "Cur intra `try` `-ErrorAction Stop` scribis?",
    [
     "Aliter multi errores tantum imprimuntur, et `catch` numquam currit",
     "Errorem celat",
     "Totum scriptum sistit",
     "Celerius est"
    ],
    "Soli errores sistentes ad `catch` perveniunt."
   ],
   [
    "Qua ratione officium constitutum in servitore currere debet?",
    [
     "`SYSTEM` aut ratione ministerii administrata, numquam tua",
     "Ratione tua moderatoris",
     "Ratione hospitis",
     "Ratione ultimi usoris"
    ],
    "Cum tesseram mutas, officium cum tua ratione deficit, et te excludere potest."
   ],
   [
    "Quae methodus per REST API novum aliquid creat?",
    [
     "`POST`",
     "`GET`",
     "`PATCH`",
     "`HEAD`"
    ],
    "GET legit, PATCH mutat, DELETE delet."
   ],
   [
    "Ubi modulus `Harborpine` esse debet ut PowerShell eum inveniat?",
    [
     "`Documents\\PowerShell\\Modules\\Harborpine\\Harborpine.psm1`",
     "`C:\\Harborpine.psm1`",
     "`C:\\Windows\\Harborpine.ps1`",
     "In mensa"
    ],
    "Scrinium et fasciculus idem nomen habent, sub scrinio ex `$env:PSModulePath`."
   ],
   [
    "Quid sibi vult *idempotens*?",
    [
     "Saepius exsequi eundem exitum habet ac semel exsequi",
     "Sine tessera currit",
     "Noctu tantum currit",
     "Errare non potest"
    ],
    "Primum specta, age tantum si necesse est. Tum id sine metu iterum incipere potes."
   ],
   [
    "Cur index servitorum in proprium fasciculum pertinet, et non in scriptum?",
    [
     "Mutari potest programmate non tacto",
     "Quia PowerShell indices servare non potest",
     "Scriptum celerius facit",
     "Ne quis eum legere possit"
    ],
    "Numeri mutantur, programma manet."
   ],
   [
    "`$p = @{ Name = 'Spooler' }`. Quomodo hanc tabulam ad `Get-Service` tradis?",
    [
     "`Get-Service @p`",
     "`Get-Service $p`",
     "`Get-Service #p`",
     "`Get-Service {p}`"
    ],
    "Definitur cum $, adhibetur cum @. Hoc splatting vocatur."
   ]
  ]
 }
};
