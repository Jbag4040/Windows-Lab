/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t6, la. The fields are explained at fill() in js/i18n.js.
export default {
 "r-script": {
  "title": "Cum id iterum scribis",
  "body": "In hebdomade cuiusque administratoris est momentum quo clavis sagittae sursum non iam sufficit. Tribus continuis matutinis eosdem quinque servitores eisdem quattuor mandatis probavisti. Quarta vice aliquid in te rebellat. Hic sensus non est pigritia. Initium est automationis, et ei credere debes.\n\n**Scriptum** nihil arcani habet. Fasciculus textus est cum mandatis quae scripsisses, alio post aliud. Fasciculus in `.ps1` exit, per viam suam eum incipis, et PowerShell eum a summo ad imum legit. Omnia quae adhuc didicisti iam lingua scriptorum sunt. Tantum scribenda sunt.\n\nQuod mutatur est lector. Ad claviaturam machinae scribis, quae versum obliviscitur simul ac cucurrit. Scriptum homines legunt: Mara, is qui post tres annos munus tuum habebit, et tu ipse hora 02:40, lector omnium impatientissimus. Itaque scriptum plenis nominibus mandatorum utitur pro cognominibus, variabilibus quarum nomina aliquid significant, et commentario ubicumque aliquis cur rogare possit.\n\nIn hoc capitulo editore eges. Scribe `notepad` cum via, et parvus editor hic ipse in laboratorio aperitur. Scribe, preme Serva, et fasciculum exsequere. In tuo computatro utere **Visual Studio Code** cum extensione PowerShell. Errores tuos sublineat antequam machina eos invenit, et comius eos invenit."
 },
 "t6-first": {
  "title": "Primum scriptum tuum",
  "body": "Crea fasciculum, scribe mandata in eum, et exsequere eum per viam: `.\\hello.ps1`. `.\\` significat «in hoc scrinio» et necessarium est. Aliter Windows mandatum eius nominis quaereret, et nemo te fallere possit fasciculo nomine `dir.ps1` in scrinio communi relicto.\n\nPrimum conamen deficit, quia in statione operaria Windows **norma exsecutionis** (execution policy) omnia scripta vetat. `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` tua scripta permittit et signaturam a depromptis postulat. Cum ambitu `CurrentUser` fenestra cum iuribus elatis non eges. Clare scito quid haec optio sit: cingulum salutis contra casus, non claustrum contra oppugnatores. Quicumque scribere potest, eam quoque mutare potest.",
  "task": "Per `notepad hello.ps1` scribe scriptum quod nomen huius computatri et diem imprimit. Conare id exsequi, permitte scripta rationi tuae, et iterum exsequere.",
  "key": "Norma exsecutionis cingulum salutis est, non claustrum.",
  "linux": "Nullum `chmod +x` et nullus versus `#!`. Exitus `.ps1` et norma decernunt.",
  "anatomy": [
   "quae scripta currere possint",
   "mea ita, deprompta solum cum signatura",
   "solum rationi meae"
  ]
 },
 "t6-vars": {
  "title": "Da rebus nomen",
  "body": "**Variabilis** nomen valoris est, et a signo dollarii incipit: `$server = 'WEB01'`. Numerum, textum, diem, aut totum exitum mandati tenere potest: `$stopped = Get-Service | Where-Object Status -eq Stopped`. Postea `$stopped.Count` est numerus ministeriorum quae stant, neque bis rogare debuisti.\n\nVirgulae discrimen faciunt. Inter virgulas **geminas** variabiles valore suo substituuntur: `\"Checking $server\"`. Inter virgulas **simplices** omnia prorsus manent ut scripsisti. Si proprietatem in textu vis, involve eam in `$( )`: `\"Found $($stopped.Count) services\"`. Sine his uncis PowerShell usque ad punctum tantum legit et aliquid ineptum imprimit.",
  "task": "Scribe `count.ps1`: serva omnia ministeria quae stant in variabili, et imprime unam sententiam cum numero eorum et nomine computatri. Exsequere id, et serva exitum in `count.txt`.",
  "key": "Virgulae geminae cogitant, simplices repetunt.",
  "linux": "Bash spatia circum `=` vetat; PowerShell nihil curat. Et Bash `$x` solum legens scribit, PowerShell semper.",
  "anatomy": [
   "textus inter virgulas geminas",
   "hic aliquid computandum venit",
   "numerus obiectorum",
   "et textus pergit"
  ]
 },
 "t6-if": {
  "title": "Decerne",
  "body": "`if` corpus exsequitur solum cum condicio vera est, `else` alterum casum sumit, `elseif` plures addit. Condicio in uncis rotundis stat, corpus in undatis, et comparationes sunt quas nosti: `-eq`, `-lt`, `-and`.\n\nCondicio totum mandatum esse potest. `if (Test-Path C:\\Logs)` rogat num aliquid exstet, et `if (Test-Connection WEB01 -Count 1 -Quiet)` rogat num aliquid respondeat. PowerShell exitum vacuum, nihilum, `$null` pro «non» habet, et fere omnia alia pro «ita». Itaque `if ($stopped)` naturaliter legitur: si quid inest.",
  "task": "Scribe `disk.ps1`: lege spatium liberum disci C in variabilem (`(Get-Volume C).SizeRemaining`), et imprime versum qui ab `OK` incipit si plus quam 20 GB libera sunt, aliter a `LOW`. Exsequere id, et serva exitum in `disk.txt`.",
  "key": "Vacuum significat non. Quidvis significat ita.",
  "linux": "Nullum `[ ]`, nullum `then`, nullum `fi`, nulli ritus virgularum.",
  "anatomy": [
   "cum minus quam 20 GB libera sunt",
   "dic LOW",
   "aliter dic OK"
  ]
 },
 "t6-loop": {
  "title": "Fac id pro quoque eorum",
  "body": "`foreach ($name in $names) { ... }` indicem sumit et corpus semel pro quoque elemento exsequitur. Index manu scribi potest (`'WEB01','FS01'`), ex fasciculo venire (`Get-Content servers.txt`) aut ex quolibet mandato. Hic unus versus laboris quinquaginta fit.\n\nIn fistula `ForEach-Object` idem cum `$_` facit. Forma fistulae utere ad res breves in claviatura, et sententia `foreach` in scriptis, quia variabilis nomine `$server` se ipsam explicat, `$_` non item. Quod ad exitus attinet, quisque circuitus **obiectum reddat**, non textum imprimat. Index obiectorum ordinari, cribrari, exportari potest. Sententiam impressam solum mirari potes.",
  "task": "Scribe `reach.ps1`: percurre `WEB01`, `FS01`, `DC01`, `WS-999`, et pro quoque redde unum obiectum cum proprietatibus `Name` et `Online` (ex `Test-Connection -Count 1 -Quiet`). Exsequere id et exporta exitum in `reach.csv`.",
  "key": "Ex circuitu redde obiecta, non sententias.",
  "linux": "`for s in web01 fs01; do ...; done`",
  "anatomy": [
   "pro quoque nomine huius indicis",
   "respondetne? True aut False"
  ]
 },
 "t6-func": {
  "title": "Doce concham novum mandatum",
  "body": "**Functio** est scriptum cum nomine. Semel eam definis, deinde ea uteris ut quolibet cmdlet. Grammaticam sequere, et da ei verbum et nomen: `Get-DiskReport`, non `diskstuff`. Corpus `param` nominat quid accipiat, et `[Parameter(Mandatory)]` valorem necessarium facit.\n\nScripta quoque corpus `param` habent, in primo versu, et tum ea cum parametris vocare potes: `.\\report.ps1 -ComputerName WEB01`. Hic parvus gradus scriptum quod valet a scripto quo alii utuntur separat. Valor quem in medio fasciculo scripsisti (nomen servitoris, via, finis) promissum est te hunc fasciculum iterum mutaturum esse. Parameter cum valore praefinito non est.",
  "task": "Scribe `portcheck.ps1` cum parametris `$ComputerName` et `$Port` (praefinito 443). Obiectum cum `ComputerName`, `Port`, `Open` reddit. Voca id pro `WEB01`, et iterum pro `FS01` cum portu 445.",
  "key": "Si fasciculum mutares ut eo iterum utereris, parameter esse vult.",
  "linux": "Pro `$1` et `$2` parametri nomina, genera, valores praefinitos habent.",
  "anatomy": [
   "novum mandatum",
   "nomen accipit, et praefinitum habet",
   "et opus suum eo facit"
  ]
 },
 "t6-errors": {
  "title": "Cum male cedit",
  "body": "PowerShell duo genera errorum novit. Error **non finiens** textum rubrum imprimit, et scriptum cum re proxima pergit. Error **finiens** id sistit. `try { } catch { }` solum secundum genus tractat, et hoc omnes miratur: `catch` tuum tacet quamquam quadrum rubet. Remedium est `-ErrorAction Stop`, quod quemlibet errorem in talem vertit qui capi potest.\n\nIntra `catch`, `$_` error est, et `$_.Exception.Message` textus eius. Fac ex eo aliquid utile: scribe eum in acta, redde obiectum quod dicit quid defecerit, aut aliam viam tempta. Unum quod facere non debes est `-ErrorAction SilentlyContinue` ubique. Hoc est quasi lucernam monitionis in curru taenia tegere. Silentium iucundum est donec non est. In programmatibus velut `ping` vel `robocopy` potius `$LASTEXITCODE` specta.",
  "task": "Scribe `names.ps1`: lege `C:\\Logs\\hosts.txt`, verte quodque nomen per `Resolve-DnsName` in corpore `try`, et in `catch` adde versum cum nomine ad `C:\\Logs\\failed.txt`. Scriptum post defectum cum ceteris nominibus pergere debet.",
  "key": "Sine -ErrorAction Stop nullum catch.",
  "linux": "`set -e` et `|| echo failed` prope accedunt. `$LASTEXITCODE` est `$?`.",
  "anatomy": [
   "tempta id, et omnem errorem gravem habe",
   "si deficit, dic quis et cur"
  ]
 },
 "t6-batch": {
  "title": "Veteres fasciculos batch legere",
  "body": "Multos fasciculos batch non scribes, sed hereditate accipies. In `.cmd` vel `.bat` exeunt, ab aliquo scripti sunt qui abiit, et societas sine eis vivere non potest. Itaque unum legere posse debes.\n\n`@echo off` facit ne mandata imprimantur. `rem` est commentarius. `%1` est primum argumentum. Omne programma numerum relinquit, **gradum erroris**, ubi 0 successum significat, et `if errorlevel 1` significat «1 **aut maior**». `goto` ad versum salit qui a duobus punctis incipit, et `goto :eof` scriptum finit. Haec est fere tota lingua. Antequam talem fasciculum substituis, scribe una sententia quid faciat. Si non potes, nondum paratus es ad substituendum.",
  "task": "Lege `C:\\Tools\\morning.cmd` per `type`. Exsequere eum sine argumento, deinde pro `FS01`, deinde pro `WS-999`. Serva ultimum exitum in `C:\\Logs\\morning.txt`.",
  "key": "Lege, una sententia describe, tum demum substitue.",
  "linux": "Batch nullius rei communis proavus est. Patiens esto cum eo."
 },
 "t6-params": {
  "title": "Scripta quae sciunt quo egeant",
  "body": "Bono scripto difficile est male uti. Adhuc parametri tui quidvis acceperunt. Paucis verbis super quemque positis, PowerShell data pro te probat, antequam primus versus scripti currit.\n\n`[Parameter(Mandatory)]` significat: sine hoc valore non incipio, et PowerShell eum petit. `[string[]]` cum uncis additis significat: **plures** mihi dare potes. `[ValidateSet('Start', 'Stop')]` haec sola verba permittit, et clavis Tab ea complet. `[int]` verbum recusat ubi numerus esse debet. Haec omnia semel scribuntur, in summo, et numquam iterum `if (-not $Name) { ... }` scribere debes.",
  "task": "Scribe `C:\\Tools\\online.ps1` cum parametro **necessario** `$ComputerName` qui plura nomina accipit. Pro quoque nomine obiectum cum `Computer` et `Online` reddit (`Test-Connection -Quiet -Count 1`). Exsequere id pro `FS01`, `WEB01`, `WS-999` una vocatione, et serva exitum in `C:\\Tools\\online.csv`.",
  "key": "Dic in summo quo egeas, et PowerShell pro te negat.",
  "linux": "In bash `$#` probares et functionem `usage` scriberes. Hic index parametrorum documentum est.",
  "anatomy": [
   "dari debet",
   "unum nomen aut plura",
   "unum tantum ex his",
   "in hac variabili"
  ]
 },
 "t6-switch": {
  "title": "Unum ex multis",
  "body": "`if` duabus viis bonum est. Quinque viis scalas `elseif` accipis quas nemo legere vult. `switch` unum valorem sumit et cum indice comparat. Primum verbum cuiusque versus est casus, et post id, in uncis undatis, stat quid faciendum sit. `default` omnia capit quae non congruebant.\n\nPlus potest quam cognati eius in aliis linguis. Da ei **indicem**, et omnia elementa ipsum percurrit. Cum `switch -Wildcard` stellis uti potes, cum `-Regex` formis. Hoc optimum est actis, ubi verbum alicubi in versu est.",
  "task": "Scribe `C:\\Tools\\levels.ps1`: legit `C:\\Logs\\app.log`, versus per `switch -Wildcard` percurrit, `ERROR`, `WARN` et omnia alia numerat, et unum obiectum cum `Errors`, `Warnings`, `Other` reddit. Exsequere id, et serva exitum in `C:\\Tools\\levels.csv`.",
  "key": "Duae viae: if. Multae viae: switch. Et default ad rem inopinatam.",
  "linux": "`case \"$line\" in *ERROR*) ... ;; esac`. Bash id nomine suo retro scripto finit. PowerShell severius est.",
  "anatomy": [
   "compara hunc textum, stellis permissis",
   "si hoc congruit, fac illud",
   "si nihil congruit"
  ]
 },
 "t6-log": {
  "title": "Scriptum quod diarium scribit",
  "body": "Scriptum quod nocte currit neminem habet qui id spectet. Si quid male cedit, solus testis est quod scripsit. Itaque omni scripto serio diarium da, a primo die.\n\nUna parva functione eges, et eam per totam vitam operis tui portabis. Textum sumit, diem et horam praeponit, et versum per `Add-Content` fasciculo addit. Forma `yyyy-MM-dd HH:mm:ss` recte ordinatur et quaeri potest. Scribe unum versum in initio, unum pro quoque gradu gravi, unum in fine. Si aliquo mane ultimus versus deest, iam multum scis.",
  "task": "Scribe `C:\\Tools\\nightly.ps1` cum functione `Write-Log`. Scriptum `Start` scribit, deinde omnes fasciculos `.tmp` in `C:\\Users\\{user}\\Downloads` delet et quot fuerint scribit, et in fine `Done`. Diarium est `C:\\Logs\\nightly.log`, quisque versus cum die et hora. Exsequere id.",
  "key": "Initium, gradus, finis. Ultimus versus deficiens nuntius est.",
  "linux": "`echo \"$(date +%F\\ %T) $1\" >> file.log`, vel `logger`. Mos idem est.",
  "anatomy": [
   "functio cum uno parametro",
   "nota temporis et textus",
   "adde in fine fasciculi"
  ]
 },
 "t6-until": {
  "title": "Exspecta, sed non semper",
  "body": "Quaedam res paululum temporis requirunt. Servitor iterum incipit, ministerium calescit, fasciculus advenit. Scriptum quod semel tantum rogat tibi dicet se defecisse, et uno secundo post successisset. Itaque iterum rogare debet, cum mora, et aliquando desistere.\n\n`do { ... } until (condition)` saltem semel currit et repetit donec condicio vera est. Quod tirones obliviscuntur est altera pars condicionis: **numerator**. Sine eo scriptum exspectat usque ad finem mundi, aut donec aliquis id mense Martio in curatore processuum invenit. `Start-Sleep -Seconds 5` est mora interposita.",
  "task": "Ministerium `SlowSync` saepe pluribus conatibus eget ut incipiat. Scribe `C:\\Tools\\start-slow.ps1`: ministerium incipere conatur donec currit, summum 5 vicibus, mora interposita, et deinde `Running after N attempts` vel `Gave up` imprimit. Exsequere id, et serva exitum in `C:\\Tools\\slow.txt`.",
  "key": "Omnis circuitus qui exspectat duos exitus requirit: successum, et satis.",
  "linux": "`until systemctl is-active x; do sleep 5; done`, et ibi quoque homines numeratoris obliviscuntur.",
  "anatomy": [
   "incipe",
   "numera, et respira",
   "desine si successit",
   "aut post quinque conatus"
  ]
 },
 "t6-sc-broken": {
  "title": "Casus: Scriptum quod currere non vult",
  "body": "Collega auxilium petit de `C:\\Tools\\report.ps1`. «Primum omnino non currit. Et si id in alia machina exsequor, semper dicit discum paene plenum esse, et nomen computatri non imprimit. Praeterea mirus fasciculus nomine 50GB in scrinio meo est.»\n\nTres errores, omnes populares. Lege scriptum antequam quicquam mutas, et quemque versum tibi ipse explica.",
  "key": "In PowerShell > fasciculum scribit. Ad comparandum verbo eges.",
  "hint": "Quid > in PowerShell facit? Et quae virgulae variabiles valore suo substituunt?",
  "goals": [
   "Permitte scripta localia rationi tuae.",
   "Repara comparationem.",
   "Repara versum qui nomen computatri imprimere debet.",
   "Exsequere scriptum et serva exitum eius in `C:\\Logs\\report.txt`."
  ]
 },
 "t6-sc-morning": {
  "title": "Casus: Circuitus matutinus",
  "body": "Cotidie mane hora octava Mara manu probat num servitores adsint: `DC01`, `DC02`, `FS01`, `WEB01`, `PRN01`. «Decem minuta mihi aufert, et sex annos id feci», ait. «Computavi quid hoc significet, et utinam non computavissem.»\n\nScribe scriptum quod ei haec decem minuta reddat. Ad servitorem qui cecidit sistere non debet, quia ob hunc ipsum casum exstat.",
  "key": "Probatio quae cotidie fit ab aliquo fieri debet quem non taedet.",
  "hint": "Fere idem scriptum paucis lectionibus ante scripsisti. Iterum uti fraus non est, sed ipsum propositum.",
  "goals": [
   "Crea `Documents\\morning.ps1` cum circuitu per indicem servitorum.",
   "Scriptum obiecta cum `Name` et `Online` reddit. Exporta ea in `Documents\\morning.csv`.",
   "Unus servitor cecidit. Fasciculus ostendere debet quis."
  ]
 },
 "t6-sc-photos": {
  "title": "Casus: IMG_0001 ad IMG_0040",
  "body": "Horreum palettas laesas societati cautionum imaginibus expressit. Fasciculi `IMG_0001.jpg` et sic deinceps vocantur, ut machinae imaginum solent. Cautio nomina vult quae secundum diem ordinantur: `2026-11-09_pallet_0001.jpg`.\n\nDies est quo imago ultimum mutata est (`LastWriteTime`). Numerus manet quem machina dedit. Hodie duodecim imagines sunt, et mense proximo plures erunt. Itaque scribe scriptum, non duodecim mandata.",
  "key": "Novum nomen ex partibus strue, et circuitum primum cum -WhatIf tempta.",
  "hint": "Pro quaque imagine duabus partibus eges: die ut textu, `ToString('yyyy-MM-dd')`, et numero, qui est nomen sine `IMG_`.",
  "goals": [
   "`C:\\Tools\\rename-photos.ps1` exstat et circuitum continet.",
   "Omnes duodecim imagines in `C:\\Data\\Photos` nomen quale `2026-11-09_pallet_0001.jpg` habent, cum suo quaeque die et suo numero.",
   "Fasciculus `notes.txt` nomen suum servat."
  ]
 },
 "t6-check": {
  "title": "Probatio scientiae: Scripta",
  "q": [
   [
    "Quid `\"Found $stopped.Count services\"` imprimit?",
    [
     "Ipsum indicem et deinde `.Count`, quia `$( )` deest",
     "Numerum ministeriorum",
     "Errorem",
     "Textum prorsus ut scriptus est"
    ],
    "In textu PowerShell solam variabilem substituit. Ad proprietatem `$($stopped.Count)` eges."
   ],
   [
    "Corpus `catch` tuum numquam currit quamquam errores rubri apparent. Cur?",
    [
     "Errores non finiunt; adde `-ErrorAction Stop`",
     "`catch` falso loco stat",
     "`catch` solum in functionibus valet",
     "Norma exsecutionis id vetat"
    ],
    "`try` solos errores finientes capit, et plerique errores cmdlets tales non sunt."
   ],
   [
    "Quid est norma exsecutionis?",
    [
     "Tutela ne scripta casu currant",
     "Tutela contra oppugnatores",
     "Index administratorum permissorum",
     "Murus igneus scriptorum"
    ],
    "Quivis eam pro sessione sua mutare aut vitare potest. Casus prohibet."
   ],
   [
    "Quid `if ($free > 50GB)` in PowerShell facit?",
    [
     "Fasciculum nomine 50GB scribit",
     "Duos numeros comparat",
     "Errorem syntaxis dat",
     "50 GB liberat"
    ],
    "`>` exitum in fasciculum dirigit. Ad comparandum utere `-gt`."
   ],
   [
    "Cur circuitus obiecta pro textu reddere debet?",
    [
     "Quia obiecta ordinari, cribrari, exportari possunt",
     "Quia textus in circuitibus non licet",
     "Quia obiecta breviora sunt",
     "Quia textus fenestra cum iuribus elatis eget"
    ],
    "Obiectum proprietates suas proximo mandato servat. Sententia non servat."
   ],
   [
    "Quid `if errorlevel 1` in fasciculo batch significat?",
    [
     "Ultimum programma cum 1 aut maiore numero finivit",
     "Ultimum programma cum 1 ipso finivit",
     "Ultimum programma successit",
     "Versus 1 errorem continet"
    ],
    "Significat maius aut par. Nihilum successus est."
   ],
   [
    "Quid `[Parameter(Mandatory)]` facit?",
    [
     "PowerShell scriptum sine hoc valore non incipit",
     "Valor in registro servatur",
     "Scriptum ut administrator currit",
     "Valor unam tantum litteram habere potest"
    ],
    "Valorem petit si eius obliviscaris."
   ],
   [
    "Scriptum tuum cum `do { ... } until (...)` servitorem exspectat qui numquam redit. Quid oblitum est?",
    [
     "Alter exitus, velut numerus conatuum",
     "Longior mora",
     "Alter servitor",
     "Commentarius"
    ],
    "Omnis circuitus qui exspectat via desistendi eget."
   ],
   [
    "Cur scriptum nocturnum versum `Done` in fine actorum scribit?",
    [
     "Si deest, scis scriptum in via stetisse",
     "Quia Windows id requirit",
     "Ne fasciculus vacuus sit",
     "Ut proximum scriptum incipiat"
    ],
    "Ultimus versus deficiens simplicissimum signum periculi est."
   ]
  ]
 }
};
