/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t4, la. The fields are explained at fill() in js/i18n.js.
export default {
 "r-process": {
  "title": "Programma est praeceptum coquinarium, processus est cena",
  "body": "Programma est fasciculus in disco. Nihil facit. Est praeceptum coquinarium in arca. Cum id incipis, Windows praeceptum aperit, memoriam quandam seponit, toti rei numerum dat et coquere incipit. Res illa currens est **processus**, et numerus est eius **PID**. Idem programma ter incipe, et unum praeceptum tresque cenas habes.\n\nNumerus pluris est quam nomen. Nomina iterantur: in machina Windows sana multi processus nomine `svchost` currunt, quisque vas quod pauca ministeria systematis continet. Si «svchost» nomine finis, difficultatem non solvis, sed ipse fis. Itaque rectum processum nomine inveni, et numero age.\n\nDeinde sunt processus quos nemo videt. **Ministerium** est processus qui sine usore incipit, fenestram non habet, et a custode curatur, qui Service Control Manager vocatur. Ordo impressionis, cliens DNS, servitor interretialis omnes ita vivunt. Si processum ministerii finis, custos scribit filium suum improviso mortuum esse. Si **ministerium sistis**, omnes certiores fiunt et nemo trepidat. Viam secundam praefer.\n\nDenique monitio de more vulgari. Cum computatrum tardum est, homines aliquid necandum quaerunt. Processum finire non est diagnosis. Signum morbi una cum testimoniis tollit, et idem processus cras eadem hora redibit. Primum vide quis eum inceperit, ex quo tempore currat, quid in acta scripserit. Postea licet eum neces."
 },
 "t4-ps": {
  "title": "Quid currit?",
  "body": "`Get-Process` programmata currentia enumerat. Columnae graves sunt `Id`, numerus processus, `WS` (working set), memoria qua vere utitur, et `CPU`, tempus processorii in secundis **ex quo incepit**. Hoc ultimum non est pars centesima. Processus qui mensem currit numerum magnum ostendere potest et prorsus innocens esse.\n\n`tasklist` antiquius in omni concha et in omni versione Windows valet. Duae eius optiones non facile substituuntur: `tasklist /svc` ostendit quae ministeria in quo processu habitent, et sic `svchost` introspicis. `tasklist /fi \"STATUS eq NOT RESPONDING\"` programmata haerentia enumerat.",
  "task": "Ostende processum `OUTLOOK`. Deinde quinque processus cum plurimo tempore processorii. Deinde per `tasklist /svc` vide quae ministeria in processibus `svchost` lateant.",
  "key": "CPU hic secunda ex initio significat, non partes centesimas nunc.",
  "linux": "`Get-Process` est `ps`, `tasklist` est `ps aux`, et nullum `top` insitum est. Ordinare et quinque prima sumere solitum remedium est."
 },
 "t4-kill": {
  "title": "Processum finire",
  "body": "`Stop-Process -Name notepad` omnes processus huius nominis finit, et `Stop-Process -Id 6720` unum omnino. `taskkill` idem facit cum `/im` pro nomine et `/pid` pro numero. Labor non servatus perit; itaque in alieno computatro prius roga.\n\nProgramma haerens petitionem solitam neglegere potest. `-Force`, vel `/f` in `taskkill`, id finit programmate non rogato. Ordo semper idem est: inveni, proba num rectus sit, comiter roga, tum demum vi utere.",
  "task": "Unum programma non respondet. Inveni id, nota eius `Id`, et fini id per numerum. Noli `notepad` tangere, quod notas non servatas tenet.",
  "key": "Nomine inveni, numero age.",
  "linux": "`Stop-Process` est `kill`, et `-Force` est `kill -9`.",
  "anatomy": [
   "omnes processus",
   "qui non respondent"
  ]
 },
 "t4-services": {
  "title": "Ministeria: sistere, incipere, et tertia quaestio",
  "body": "Ministerium **statum** et **genus initii** habet, et diversis quaestionibus respondent. Status dicit num nunc currat. Genus initii dicit quid proximo initio machinae fiat: `Automatic` id incipit, `Manual` exspectat donec aliquid eo egeat, `Disabled` vetat. `Get-Service Spooler | Select-Object Name, Status, StartType` utrumque ostendit.\n\n`Start-Service` et `Stop-Service` praesens mutant. `Set-Service -StartupType Automatic` futurum mutat. Plerumque utroque eges, et secundi oblivisci error classicus est: omnia valent, petitio clauditur, et post proximam noctem renovationum eadem petitio redit. Ministerium quod `Disabled` est omnino incipi non potest donec genus initii mutas.",
  "task": "Ministerium impressionis `Spooler` non currit et incipere recusat. Inveni cur, repara id ita ut etiam novum initium supersit, et incipe id.",
  "key": "Curritne nunc, et curretne cras? Duae quaestiones, duo mandata.",
  "linux": "`Start-Service` est `systemctl start`, `Set-Service -StartupType Automatic` est `systemctl enable`, et `Disabled` est `mask`, non `disable`.",
  "anatomy": [
   "compone hoc ministerium",
   "incipe ad omne initium machinae"
  ]
 },
 "t4-sc": {
  "title": "Idem a parte vetere: sc et net",
  "body": "In ambitu salutis, in scripto vetere, aut in machina ubi PowerShell fractum est, adhuc `sc` et `net` habes. `sc query Spooler` statum ostendit, `sc qc Spooler` compositionem: programma post ministerium, genus initii, rationem qua currit. `net start` et `net stop` exspectant donec res perfecta est et exitum nuntiant, dum `sc start` petitionem tantum mittit et redit.\n\n`sc config` proprietatem habet quae mundo multas horas abstulit: **spatium post signum aequalitatis necessarium est**. `start= auto` valet, `start=auto` per decennia non accipiebatur. Et in Windows PowerShell 5.1 `sc` cognomen est mandati prorsus alius, `Set-Content`. Ibi `sc.exe` scribere debes.",
  "task": "Veteribus instrumentis: inspice compositionem `W32Time` (ministerii temporis Windows), fac ut sponte incipiat, et incipe id per `net start`.",
  "key": "start= auto, cum spatio. Nemo scit cur, omnes meminerunt.",
  "linux": "Cogita `sc qc` esse `systemctl cat`: ostendit quomodo ministerium definitum sit."
 },
 "r-events": {
  "title": "Machina diarium scribit",
  "body": "Omne computatrum Windows diarium scribit, et quovis usore sincerius est. «Nihil tetigi» sententia est quam saepe audies. Acta eventuum tempus habent, ad ipsum secundum, quo res tacta est.\n\nTres libros nomine nosse debes. **System** ipsius Windows est: ministeria, moderatra, nova initia, tempus. **Application** programmatum est. **Security** scribit quis inierit, quis non potuerit, quis rationem mutaverit, et soli administratores id legere possunt. Sub his tribus centena acta minora singularum partium sunt, velut Ordinatoris pensorum.\n\nOmnis inscriptio originem, gradum, **numerum eventus** habet. Numerus utilis est, quia eadem res semper eundem numerum habet, in omni lingua et in omni machina. Multis non eges. Hi te per plerosque casus ducent:\n\n- `1074` aliquis vel aliquid novum initium petivit, et inscriptio dicit quis\n- `41` et `6008` machina sine valedictione cecidit: vis electrica, ruina, aut digitus in pulsabulo\n- `7000` ad `7034` ministerium non incepit, aut mortuum est\n- `4624` initus successit, `4625` initus defecit\n- `4740` ratio interclusa est\n- `4720` ratio creata est\n- `1102` acta securitatis deleta sunt, quod homines probi raro faciunt\n\nUna monitio, quia omnes hic labuntur: **machina sana errores in actis habet.** Multos, cotidie. Si acta aperis et rubra venaris, aliquid invenies, neque ad difficultatem tuam pertinebit. Itaque a tempore incipe. Quando coepit? Quid duobus minutis ante scriptum est? Acta non sunt index suspectorum. Sunt ordo temporum."
 },
 "t4-events": {
  "title": "Lege diarium",
  "body": "`Get-WinEvent -LogName System -MaxEvents 10` decem novissimas inscriptiones ostendit. Ad quaerendum utere **tabula cribri**, quae ministerium actorum laborare sinit neque centum milia inscriptionum per fistulam trahit: `Get-WinEvent -FilterHashtable @{LogName='System'; Level=2; StartTime=(Get-Date).AddHours(-4)}`.\n\nGradus numeri sunt: 1 gravissimum, 2 error, 3 monitio, 4 nuntius. Etiam per `Id` cribrare potes. Tabula nuntios longos praecidit; itaque inscriptionem quae te tenet ad `Format-List` mitte, ut totam legas. In scriptis vetustioribus `Get-EventLog` invenies. In solo Windows PowerShell 5.1 exstat.",
  "task": "Ostende errores (gradus 2) ultimarum 4 horarum in actis `System`. Aliquid ordinem impressionis finivit. Inspice acta `Application` eiusdem minuti, et scribe nomen moduli nocentis (`.dll`) in `C:\\Logs\\cause.txt`.",
  "key": "Noli rubra venari. Incipe a tempore.",
  "linux": "Hoc est `journalctl -p err --since \"4 hours ago\"`, cum uncis undatis.",
  "anatomy": [
   "quaere in actis",
   "inscriptiones actorum System",
   "quae errores sunt",
   "ex ultimis quattuor horis"
  ]
 },
 "t4-info": {
  "title": "Quis es, machina?",
  "body": "Antequam computatrum reparas, cognosce quid sit. `systeminfo` paginam imprimit de Windows, de apparatu, de ultimo initio, de renovationibus institutis. Ad res singulas utere **CIM**, copia datorum Windows insita. `Get-CimInstance Win32_OperatingSystem` versionem et tempus ultimi initii novit, `Win32_ComputerSystem` genus et memoriam, `Win32_BIOS` numerum serialem.\n\nTempus ultimi initii pluris est quam videtur. «Cotidie id iterum incipio» saepe significat aliquem operculum claudere. `(Get-Date) - (Get-CimInstance Win32_OperatingSystem).LastBootUpTime` verum tempus cursus tibi dat. In veteribus libellis `wmic` invenies. Microsoft hoc instrumentum ex Windows 11 removit, et `Get-CimInstance` ei successit.",
  "task": "Exsequere `systeminfo`. Deinde sume numerum serialem ex `Win32_BIOS`, et computa tempus cursus ex `Win32_OperatingSystem`.",
  "key": "Machinam roga quamdiu currat, non usorem.",
  "linux": "`uptime`, `uname -a`, `dmidecode`, `free`, omnia ex una copia datorum.",
  "anatomy": [
   "nunc",
   "minus",
   "momentum ultimi initii"
  ]
 },
 "t4-disk": {
  "title": "Quo spatium abiit?",
  "body": "`Get-Volume` ostendit quantum spatii supersit. Discus systematis plenus difficultates parit quae quidvis videntur praeter discum plenum: renovationes deficiunt, programmata non servant, formae usorum non onerantur. Itaque haec probatio ad initium omnis diagnosis pertinet.\n\nUt spatium invenias, machina maximos fasciculos suos quaerat. Fistula servanda est: omnia enumera, fasciculos serva, secundum `Length` ordina, decem primos sume. Adde `-Force` ut scrinia occulta includas, et `-ErrorAction SilentlyContinue` ut ea praetereas quae legere non potes. Deinde siste et cogita antequam deles. Fasciculus magnus non necessario inutilis est, et `C:\\Windows` suis instrumentis purgatur, numquam per `del`.",
  "task": "Proba spatium liberum. Inveni decem maximos fasciculos in `C:`. Tres imagines ruinae programmatis titulorum discum implent: dele has imagines, sed fasciculum optionum programmatis relinque.",
  "key": "Mira difficultas? Proba spatium liberum antequam mentem tuam probas.",
  "linux": "`Get-Volume` est `df -h`. Fistula est quod per `du -a | sort -rn | head` facis.",
  "anatomy": [
   "omnis fasciculus, etiam occultus",
   "maximus primus",
   "decem eorum, cum via et magnitudine"
  ]
 },
 "t4-tasks": {
  "title": "Labor qui sponte incipit",
  "body": "**Ordinator pensorum** programmata certo tempore, ad initium machinae, aut cum quis init incipit. Pensum tres partes habet: **actionem** (quid), **incitamentum** (quando), **personam** (quo nomine). In PowerShell primum partes facis, deinde eas simul inscribis.\n\nTertia pars plurimum molestiae affert. Pensum quod tuo nomine currit solum dum inisti currit, nisi tesseram tuam reponis. Itaque pensa machinae saepe nomine `SYSTEM` currunt, quod semper adest et omnia iura in hoc computatro habet. Hoc etiam significat eum qui scriptum mutare potest omnia hic facere posse; itaque talia scripta in scrinio serva in quod usores soliti scribere non possunt. `Get-ScheduledTaskInfo` ultimum exitum ostendit: **0 successum significat**, cetera nuntius ad te sunt.",
  "task": "Crea pensum `Cleanup`, quod cotidie hora 2 post mediam noctem `pwsh -ExecutionPolicy Bypass -File C:\\Tools\\cleanup.ps1` nomine `SYSTEM` exsequitur. Incipe id semel manu, et proba ultimum eius exitum.",
  "key": "Quid, quando, quo nomine. Si pensum deficit, tertiam quaestionem primam pone.",
  "linux": "Hoc est `cron`, cum obiecto proprio pro quaque columna tabulae crontab.",
  "anatomy": [
   "quid",
   "quando",
   "inscribe utrumque, nomine SYSTEM"
  ]
 },
 "r-memory": {
  "title": "Quid «memoria plena» vere significet",
  "body": "«Computatrum meum plus memoriae requirit.» Hanc sententiam quaque hebdomade audies, et dimidia parte verum erit. Altera pars intellegi meretur.\n\n**Memoria**, id est RAM, mensa est. **Discus** armarium est. Programma laborans chartas suas in mensa habere debet. Si mensa plena est, Windows chartas quas diu nemo inspexit sumit et in arcam armarii ponit, quae **fasciculus paginarum** vocatur. Cum programma eas repetit, referuntur. Hoc solitum est, et paulum eius nemini nocet.\n\nMalum fit cum mensa tam parva est ut ad quamque sententiam quaeque charta petenda sit. Tum discus sine intermissione laborat, processorium exspectat, mus movetur ut navicula in iure spisso. Usor dicit «discus tardus est». Discus innocens est. Labor memoriae ei datus est.\n\nNunc pars mira. In computatro sano **fere tota** memoria in usu esse debet. Windows partem liberam mensae chartis implet quibus proxime fortasse egebis. Hic index **standby** vocatur, et statim redditur cum programma petit. Memoria libera memoria perdita est. Itaque noli «in usu» spectare. Specta **Available**, id est praesto. Si hoc diu prope nihilum est, difficultas est.\n\nEt tertius numerus est, qui eos fallit qui duos primos tantum spectant. **Commit** est summa omnium quae Windows omnibus programmatibus promisit. Finis est memoria cum fasciculo paginarum. Programma quod semper plus petit neque umquam quicquam reddit, **rimam** habet. Dies durare potest. Aliquo mane finis attingitur, programmata sine causa aperta moriuntur, et novum initium rem «reparat» usque ad proximum diem Iovis. Huic mox in casu occurres."
 },
 "t4-path": {
  "title": "Falsum svchost",
  "body": "In omni Windows multi processus nomine `svchost` sunt. Domus est in qua Windows ministeria sua habet, et duodecim videre prorsus solitum est. Ob id ipsum programmata ingrata hoc nomen amant. In indice duodecim nemo tertium decimum animadvertit.\n\nNomen libere eligi potest. **Locus** difficilius fingitur. Verum `svchost.exe` in `C:\\Windows\\System32` habitat neque usquam alibi. Itaque quaestio non est «estne hoc nomen bonum?» sed «unde inceptum est?». `Get-Process` responsum in proprietate `Path` scit. In fenestra solita id non pro omnibus processibus vides; itaque utere fenestra cum iuribus elatis.",
  "task": "Unus processus nomine `svchost` non ex `C:\\Windows\\System32` venit. Scribe **viam** eius in `C:\\Logs\\impostor.txt`, fini hunc ipsum processum, et veros relinque. Noli fasciculum delere: aliquis eum inspicere volet.",
  "key": "Noli nomini processus credere. Viam eius roga.",
  "linux": "`ls -l /proc/PID/exe` eidem quaestioni respondet.",
  "anatomy": [
   "omnes processus huius nominis",
   "cum fasciculo ex quo venerunt"
  ]
 },
 "t4-depend": {
  "title": "Ministeria quae aliud alii innituntur",
  "body": "Quaedam ministeria sola stare non possunt. Murus igneus *machinam cribrandi* (Base Filtering Engine) requirit, et sine ea currere recusat. Windows has coniunctiones novit. Si ministerium incipis, omnia quibus eget prius incipiuntur. Si id sistere vis cui alia innituntur, Windows te monet.\n\n`Get-Service NAME -RequiredServices` deorsum rogat: quo eget? `-DependentServices` sursum rogat: quis eo eget? Secundam quaestionem pone antequam quicquam sistis in machina quam non nosti. Tria secunda poscit, et multas horas postmeridianas servavit.",
  "task": "Inveni quo ministerium muri ignei `mpssvc` egeat, et quis ex `BFE` pendeat. Scribe nomen ministerii quod ex `BFE` pendet in `C:\\Logs\\depends.txt`.",
  "key": "Antequam ministerium sistis, roga quis ei innitatur.",
  "linux": "`systemctl list-dependencies`, et cum `--reverse` in contrariam partem.",
  "anatomy": [
   "hoc ministerium",
   "quis sine eo caderet?"
  ]
 },
 "t4-recovery": {
  "title": "Si cadit, tolle id",
  "body": "Ministeria corruunt. Bona raro, alia diebus Martis. Windows ipsum respondere potest: ministerium post minutum iterum incipere, semel, bis, aut semper. Hoc pars compositionis ministerii est, et ab initio ibi nihil est.\n\nInstrumentum vetus est, et grammatica eius singularis. `sc.exe failure NAME reset= 86400 actions= restart/60000/restart/60000//` significat: post ruinam iterum incipe post 60000 millesimas secundi, altera vice item, tertia vice nihil fac. Post 86400 secunda sine ruina numerare denuo incipe. Spatium **post** signum aequalitatis necessarium est. In PowerShell scribe `sc.exe`, quia versiones vetustiores `sc` aliud esse putabant.\n\nCave commoditatem. Ministerium quod quaque nocte iterum incipitur vitium habet, et nunc nemo id videt. Itaque interdum in actis System eventum `7034` quaere.",
  "task": "Compone ministerium `LabelPump` ita ut Windows id uno minuto post ruinam iterum incipiat (`restart/60000`). Proba id per `sc.exe qfailure`.",
  "key": "Windows id iterum incipiat, et acta tibi dicant quotiens.",
  "linux": "`Restart=on-failure` et `RestartSec=60` in fasciculo unitatis systemd.",
  "anatomy": [
   "quid fit si hoc ministerium corruit",
   "obliviscere ruinas post unum diem",
   "iterum incipe id post 60 secunda"
  ]
 },
 "t4-sc-print": {
  "title": "Casus: Nihil imprimitur",
  "body": "«Impressorium fractum est», ait scidula in mensa tua. Non est. Alii eo imprimunt. In hoc computatro ordo mortuus est, et cum ministerium incipis, post unum secundum iterum moritur.\n\nMinisterium quod iterum atque iterum moritur plerumque aliqua re strangulatur. Inveni quae sit.",
  "key": "Siste ordinem impressionis, vacuefac scrinium eius, incipe eum. Vetustissimum artificium mensae auxilii adhuc valet.",
  "hint": "Acta Application fasciculum nominant. Pensa impressionis ut fasciculi in scrinio exspectant, et unum corruptum ministerium semper necat.",
  "goals": [
   "Inveni causam in actis eventuum.",
   "Remove pensum impressionis corruptum ex scrinio ordinis.",
   "Fac ut ministerium `Spooler` currat."
  ]
 },
 "t4-sc-slow": {
  "title": "Casus: Cotidie tardius fit",
  "body": "Haec statio operaria tribus hebdomadibus ante celeris erat. Cotidie paulo tardior est, et nemo quicquam instituit. Haec forma, lenta et constans, causam solitam habet: programma quod memoriam petit neque umquam reddit. **Rima memoriae** vocatur.\n\nInveni nocentem, proba id numeris, et miseriae finem recte impone. Ministerium est; itaque ut ministerium tracta.",
  "key": "Cotidie tardius significat aliquid cotidie crescere. Quaere quod crescit.",
  "hint": "Ordina secundum WorkingSet, non secundum CPU. Deinde roga quamdiu machina currat.",
  "goals": [
   "Ordina processus secundum memoriam et inveni nocentem.",
   "Incipe iterum ministerium quod subest, ut memoria liberetur.",
   "Scribe notam `C:\\Logs\\leak.txt` cum nomine ministerii et tempore quo machina cucurrerat."
  ]
 },
 "t4-sc-port": {
  "title": "Casus: Duo ministeria, una ianua",
  "body": "Ministerium `ShipSync` per menses valebat. Ex quo computatrum hodie mane iterum inceptum est, non iam incipit: «The process terminated unexpectedly.» Fasciculus adest, ratio recta est, discus spatium habet.\n\nAd portum unum tantum programma auscultare potest. Si duo eundem volunt, celerius vincit, et post novum initium fortasse alterum est.",
  "key": "Unus portus, unum programma. Post novum initium celerius vincit.",
  "hint": "Acta eventuum numerum nominant. Roga quis in hoc numero sedeat.",
  "goals": [
   "Inveni causam in actis eventuum.",
   "Inveni qui processus portum teneat, et cuius ministerii sit.",
   "Vetus ministerium `LegacyWeb`, quo ex vere nemo egebat, stat neque iam sponte incipit.",
   "`ShipSync` currit."
  ]
 },
 "t4-check": {
  "title": "Probatio scientiae: Machina currens",
  "q": [
   [
    "Ministerium hodie currit, sed post omne novum initium iterum stat. Quid mutas?",
    [
     "Genus initii, per `Set-Service -StartupType Automatic`",
     "Statum, per `Start-Service`",
     "Processum, per `Stop-Process`",
     "Nomen quod ostenditur"
    ],
    "Status est praesens, genus initii est futurum."
   ],
   [
    "Quid columna `CPU` mandati `Get-Process` significat?",
    [
     "Secunda processorii consumpta ex quo processus incepit",
     "Onus praesens in partibus centesimis",
     "Numerum nucleorum processorii",
     "Gradum processus"
    ],
    "Processus diu currens numerum magnum habet neque tamen vitium est."
   ],
   [
    "Decem processus `svchost` vocantur. Quomodo invenis quis clientem DNS contineat?",
    [
     "`tasklist /svc`",
     "`Get-Process svchost`",
     "`taskkill /im svchost.exe`",
     "`sc query`"
    ],
    "`/svc` ministeria in quoque processu imprimit."
   ],
   [
    "Scire vis quis nocte proxima servitorem iterum inceperit. Quem numerum eventus quaeris?",
    [
     "`1074`",
     "`4625`",
     "`7036`",
     "`1000`"
    ],
    "1074 usorem et processum nominat qui novum initium petiverunt. 4625 est initus frustratus."
   ],
   [
    "Quid ultimus exitus pensi `0` significat?",
    [
     "Pensum successit",
     "Pensum numquam cucurrit",
     "Pensum inactivum est",
     "Pensum inventum non est"
    ],
    "Programmata 0 pro successu nuntiant. Omnis alius numerus signum erroris est."
   ],
   [
    "Programma haeret et `Stop-Process` neglegit. Quid sequitur?",
    [
     "Idem mandatum cum `-Force`",
     "Novum initium computatri",
     "Fasciculum programmatis delere",
     "Omnes processus usoris finire"
    ],
    "Comiter roga, deinde vi utere, in uno processu et per numerum eius."
   ],
   [
    "Index `svchost` duodeciens ostendit. Quomodo invenis num unum eorum falsum sit?",
    [
     "Via: verum in `C:\\Windows\\System32` est",
     "Numero: plures quam decem suspecti sunt",
     "Memoria: maximum falsum est",
     "Nomine: falsum litteram magnam habet"
    ],
    "Nomen libere eligi potest. Locus difficilius fingitur."
   ],
   [
    "Quid rogas antequam ministerium in servitore ignoto sistis?",
    [
     "Quae ministeria ex eo pendeant",
     "Quam vetus sit",
     "Quantum spatii in disco occupet",
     "Qua lingua scriptum sit"
    ],
    "`Get-Service NAME -DependentServices` ostendit quis cum eo caderet."
   ],
   [
    "Fere tota memoria computatri in usu est, sed `Available` magnum est. Quae est condicio?",
    [
     "Solita: Windows memoriam liberam ut copiam celerem adhibet",
     "Urgens: computatrum plus memoriae requirit",
     "Rima memoriae est",
     "Virus est"
    ],
    "Copia celeris statim redditur cum programma ea eget. Specta Available."
   ],
   [
    "Ministerium non incipit: «Cannot listen on port 8085». Quid quaeris?",
    [
     "Aliud programma quod hoc portu iam utitur",
     "Funem retis fractum",
     "Falsam tesseram ministerii",
     "Discum plenum"
    ],
    "Ad portum unum tantum programma auscultare potest."
   ]
  ]
 }
};
