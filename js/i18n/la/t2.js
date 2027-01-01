/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t2, la. The fields are explained at fill() in js/i18n.js.
export default {
 "r-objects": {
  "title": "Cogitatio quae concham mutavit",
  "body": "Finge te collegam de numero telephonico clientis rogare, et eum pro numero imaginem paginae ex indice telephonico tibi dare. Numerus ibi est. Oculis eum invenire potes, aut forfice exsecare. Sic concha antiqua laborat: omne mandatum picturam ex litteris factam imprimit, et proximum partem qua eget exsecat. Forfices `findstr`, `awk`, `cut` vocantur, et bene secant donec aliquis columnam addit.\n\nAnno 2002 Jeffrey Snover apud Microsoft libellum scripsit cui titulus Monad Manifesto. Consilium simplex erat et paulum audax: noli picturam imprimere. Rem ipsam trade. Processus ad proximum mandatum ut processus perveniat, cum nomine, numero suo, tempore initii et memoriae copia, singulis suo titulo notatis. Ipse narrat se gradu deiectum esse quod in hoc perseveraret. Anno 2006 opus prodiit nomine **PowerShell**.\n\nItaque primum quod dediscere debes est quadrum visibile. Cum `Get-Service` tres columnas ostendit, comitatem vides. Post quemque versum stat obiectum cum duodecim fere proprietatibus, et tabula ultimo demum momento fit, oculis humanis. Ante id momentum veris valoribus cribrare, ordinare, in greges colligere, computare potes. Dies sunt dies. Numeri sunt numeri. Nihil ex ulla re exsecandum est.\n\nHoc etiam nomina longa explicat. Omne cmdlet est **verbum**, lineola, et **nomen** numero singulari: `Get-Service`, `Stop-Process`, `Test-NetConnection`. Plus scribendum videtur, donec animadvertis te mandata numquam visa divinare posse. Si `Get-Service` exstat, quomodo ministerium iterum incipias?"
 },
 "t2-verbs": {
  "title": "Verbum et nomen: divina mandatum",
  "body": "In fenestra tua nunc **PowerShell** currit. Ex litteris `PS` ante signum mandati id cognoscis. Mandata **cmdlets** vocantur, et omnia unam formam sequuntur: verbum ex certo indice, lineola, nomen numero singulari. `Get` legit et nihil mutat. `Set` mutat, `New` creat, `Remove` delet, `Test` ita aut non respondet.\n\n`Get-Command` est index telephonicus. Quaere per rem quae tibi curae est, `Get-Command -Noun Service`, aut per id quod facere vis, `Get-Command -Verb Test`. Stellae hic quoque valent: `Get-Command *firewall*`. Litterae magnae an parvae sint numquam interest, et clavis Tab nomina parametrosque complet; itaque nemo haec longa verba tota scribit.",
  "task": "Inveni omnia mandata quae cum nomine `Service` laborant, deinde omnia mandata cum verbo `Test`.",
  "key": "Noli mandata ediscere. Disce grammaticam, et divina.",
  "linux": "Nihil vere par est. Proximum est `apropos`, sed nomina mandatorum Linux nullam grammaticam sequuntur; itaque ea divinare non potes.",
  "anatomy": [
   "ostende mihi mandata",
   "quorum res est",
   "ministerium"
  ]
 },
 "t2-help": {
  "title": "Interroga machinam",
  "body": "`Get-Help` quodlibet cmdlet explicat. Solum summarium et syntaxin ostendit. Cum `-Examples` sola exempla ostendit, et hoc noviens ex decem vicibus vis. Cum `-Full` omnem parametrum describit. Ut notionem universam cognoscas, vide themata `about_`, velut `Get-Help about_Operators`.\n\nSyntaxin legere ars parva per se est. Unci quadrati significant rem omitti posse. `[[-Name] <Object>]` dicit parametrum non necessarium esse, et te etiam nomen eius omittere ac solum valorem scribere posse. `[-Force]` sine valore est **commutator**: si adest, ita significat. In vera machina semel `Update-Help` in fenestra cum iuribus elatis exsequere, quia Windows sine plenis textibus auxilii venit.",
  "task": "Ostende exempla mandati `Get-Service`, deinde plenum auxilium mandati `Stop-Process`, et lege thema `about_Comparison_Operators`.",
  "key": "Exempla primum: Get-Help NOMEN -Examples.",
  "linux": "`Get-Help` est `man`, et hic `help` et `man` etiam ut cognomina valent."
 },
 "t2-files": {
  "title": "Mores veteres, nomina nova",
  "body": "Omnia ex capitulo priore adhuc valent, et quaedam non sunt quod videntur. Cum hic `dir` scribis, **cognomine** uteris, id est nomine brevi pro `Get-ChildItem`. `cd` est `Set-Location`, `copy` est `Copy-Item`, `del` est `Remove-Item`. Etiam `ls` et `cat` valent, quia PowerShell erga hospites ex Linux comis est. `Get-Alias dir` ostendit quid cognomen significet.\n\nNomina eadem sunt, optiones non item. `dir /s` hic deficit; mos PowerShell est `Get-ChildItem -Recurse`. Cognominibus utere ad claviaturam, ubi celer et solus es. Plena nomina scribe in scriptis et documentis, ubi aliquis post annum ea intellegere debet. Res novae per `New-Item` fiunt: `New-Item C:\\Work -ItemType Directory`.",
  "task": "Per `Get-Alias` cognosce quid `dir` et `cat` re vera sint. Enumera omnes fasciculos `.log` sub `C:\\Logs` cum `-Recurse`. Crea scrinium `C:\\Work` per `New-Item`.",
  "key": "Cognomina digitis tuis, plena nomina lectoribus tuis.",
  "linux": "`ls`, `cat`, `cp`, `mv`, `rm`, `pwd` omnia ut cognomina exstant, sed `ls -la` non. Fasciculi occulti `-Force` requirunt.",
  "anatomy": [
   "enumera quid insit",
   "in hoc scrinio",
   "solum nomina talia",
   "et in omni scrinio inferiore"
  ]
 },
 "t2-objects": {
  "title": "Inspice obiectum",
  "body": "`Get-Service Spooler` tres columnas ostendit, sed obiectum post versum multo plura scit. `Get-Member` enumerat quid obiectum habeat: **proprietates** (valores quos legere potes) et **methodos** (res quas facere potest). `Select-Object` proprietates quas vis eligit, et `Format-List *` omnes ostendit.\n\nUt uno valore utaris, mandatum in uncis rotundis pone et punctum adde: `(Get-Service Spooler).StartType`. Sic lege: «genus initii huius exitus». Hoc parvum artificium plerasque sectiones textus tollit quas in aliis conchis faceres. Si nomen proprietatis nescis, noli divinare: obiectum per fistulam ad `Get-Member` mitte et inspice.",
  "task": "Inspice membra obiecti ministerii. Ostende omnes proprietates ministerii `Spooler` ut indicem. Deinde puncto adhibito solum eius `StartType` imprime.",
  "key": "Quadrum summarium ostendit. Get-Member veritatem ostendit.",
  "linux": "Nihil est quod comparetur. Hic duo mundi discedunt: nullum `awk`, nullum `cut`, nullae columnae numerandae.",
  "anatomy": [
   "hoc primum exsequere, et sume exitum",
   "eius",
   "proprietas hoc nomine"
  ]
 },
 "t2-where": {
  "title": "Serva solum quod refert",
  "body": "`Where-Object` porta est. Omne obiectum a sinistra probatur, et solum quae probantur pergunt. Forma brevis sicut sermo Anglicus legitur: `Get-Service | Where-Object Status -eq Stopped`. Ad plures condiciones corpore scripti in uncis undatis uteris, ubi `$_` significat «obiectum quod nunc ipsum specto»: `Where-Object { $_.Status -eq 'Stopped' -and $_.StartType -eq 'Automatic' }`.\n\nPowerShell verbis comparat, quia `>` iam fasciculis datum est: `-eq` par, `-ne` impar, `-gt` maius, `-lt` minus, `-like` cum signis quibuslibet, `-match` cum expressione regulari. Exemplum supra scriptum tale quale memoria dignum est. Ministeria invenit quae currere debent nec currunt, et haec est prima quaestio cuivis machinae Windows laboranti ponenda.",
  "task": "Enumera ministeria quae stant. Deinde enumera sola ea quae stant quamquam eorum `StartType` est `Automatic`, et hunc indicem in `C:\\Logs\\suspects.txt` serva.",
  "key": "Stopped, sed Automatic: prima quaestio ad machinam aegram.",
  "linux": "`Where-Object` idem facit quod `grep`, sed de proprietate quaerit, non de litteris in versu.",
  "anatomy": [
   "mitte omne ministerium ad",
   "portam quae ea sola transmittit",
   "quorum status est Stopped",
   ""
  ]
 },
 "t2-sort": {
  "title": "Ordina, collige, numera",
  "body": "Tria cmdlets ex indice responsum faciunt. `Sort-Object WorkingSet -Descending` maxima prima ponit, et `Select-Object -First 5` caput indicis servat. `Group-Object Status` numerat quot cuiusque generis sint. `Measure-Object` numerat, et cum `-Property Length -Sum` summam facit.\n\nOrdo refert. Cribra quam primum, ut cetera minus laborent, deinde ordina, deinde seca. PowerShell etiam mensuras novit quibus cogitas: `1KB`, `1MB`, `1GB` numeri sunt; itaque `Where-Object WorkingSet -gt 200MB` ita ut scriptum est valet. Nulla machina computatoria, nulla nihila numeranda.",
  "task": "Ostende quinque processus quorum `WorkingSet` maximum est. Numera ministeria secundum `Status` per `Group-Object`. Deinde magnitudinem omnium fasciculorum in `C:\\Logs` per `Measure-Object` in summam collige.",
  "key": "Cribra, ordina, seca. Hoc ordine.",
  "linux": "`sort | uniq -c | sort -rn | head` fit `Group-Object | Sort-Object Count -Descending | Select-Object -First 10`."
 },
 "r-format": {
  "title": "A sinistra cribra, a dextra forma",
  "body": "Ecce error quem omnis discipulus PowerShell semel omnino committit. Pulchram fistulam struis, species `Format-Table` tibi placet, et `Export-Csv` post eam ponis. Fasciculus nugis plenus est: verbis qualia `ClassId2e4f51ef21dd47e99d3c952918aff9cd`. Quid accidit?\n\n`Format-Table` facit quod dicit. Obiecta sumit et in tabulam oculis humanis aptam vertit: latitudines columnarum, fines versuum, spatia. Post eam ministeria perierunt, et sola praecepta formae manent. Proximum mandatum rogavisti ut marginem picturae exportaret.\n\nRegula igitur brevis est, et in omni grege PowerShell toto orbe eam audies: **a sinistra cribra, a dextra forma.** Quidquid data minuit, quam maxime ad sinistram it. Quidquid ea ornat, ultimum it, aut omittitur. Si exitus ad aliud mandatum vel in fasciculum a programmate legendum it, numquam cmdlet Format requirit.\n\nSinistra pars regulae cara fit cum e longinquo laboras. `Get-ADUser -Filter 'Department -eq \"Finance\"'` duodecim homines a moderatro petit. `Get-ADUser -Filter * | Where-Object Department -eq Finance` petit ut omnia quadraginta milia tibi mittantur, et deinde plerosque in machina tua abicit. Exitus idem videtur. Collega tuus qui rete curat discrimen sentiet.\n\nIn hoc laboratorio `Format-Table` loco alieno fasciculum vacuum aut mirum tibi dat, sicut in vita vera. Tempta semel, consulto. Errores quos consulto facis viles sunt, et eos meministi."
 },
 "t2-export": {
  "title": "Aufer exitum tecum",
  "body": "Quod in quadro est, cras aberit. `Export-Csv` obiecta in tabulam scribit quam Excel aperire potest, singulis proprietatibus singulas columnas; itaque columnas prius per `Select-Object` elige. `ConvertTo-Json` formam facit qua ministeria interretialia loquuntur. `Out-File` vel `>` id ipsum servat quod vides.\n\nVia retro quoque patet, et hic res potens fit. `Import-Csv` fasciculum legit et tibi iterum **obiecta** dat, nominibus columnarum in proprietates versis. Index computatrorum in tabula calculatoria ergo documentum non est. Materia est proximi mandati tui. Unum cave: quidquid ex fasciculo CSV venit, textus est; itaque scribe `[int]$_.Count -gt 5` cum numeros comparas.",
  "task": "Exporta `Name`, `Status`, `StartType` omnium ministeriorum in `C:\\Logs\\services.csv`. Deinde importa tuum `Documents\\inventory.csv` et ostende solos versus quorum `Site` est `Branch2`.",
  "key": "Fasciculus CSV est index obiectorum in disco dormiens.",
  "linux": "CSV fortasse iam per `cut -d,` secuisti. Hic commata inter virgulas geminas non iam insidiae sunt.",
  "anatomy": [
   "sume ministeria",
   "serva duas proprietates",
   "et scribe ea ut tabulam"
  ]
 },
 "t2-text": {
  "title": "Textum legere et scribere",
  "body": "`Get-Content` fasciculum versum post versum legit. In actis finis refert: `Get-Content app.log -Tail 5`. Cum `-Wait` apertum manet et versus novos venientes ostendit; sic ministerium observas dum id iterum incipis. `Select-String` in fasciculis quaerit et tibi fasciculum versumque dicit: `Select-String ERROR *.log`.\n\n`Set-Content` id quod in fasciculo est substituit, et `Add-Content` versum addit, prorsus ut `>` et `>>`. Ut textum in fasciculo mutes, lege, substitue, rescribe: `(Get-Content app.ini) -replace 'old', 'new' | Set-Content app.ini`. Unci rotundi necessarii sunt. Efficiunt ut PowerShell legere desinat antequam scribere incipiat.",
  "task": "Ostende ultimos 3 versus fasciculi `app.log`. Quaere `ERROR` in omnibus fasciculis `.log` huius scrinii. Deinde in fasciculo `agent.ini` muta `WEB99` in `WEB01`.",
  "key": "Lege, substitue, rescribe. Et uncos rotundos memento.",
  "linux": "`tail -n 5`, `tail -f`, `grep -n`, `sed`, hoc ordine. Omnia hic adsunt, omnia nominibus longioribus."
 },
 "t2-whatif": {
  "title": "Meditare antequam deleas",
  "body": "Mandata quae res mutant duos commutatores tutelae intellegunt. `-WhatIf` describit quid futurum sit, et nihil facit. `-Confirm` ante omnem gradum rogat. `Remove-Item C:\\Data\\*.tmp -WhatIf` unum versum pro quoque fasciculo imprimit: indicem victimarum, antequam ullae sint.\n\nUtere eo quotiens forma vel cribrum statuit quid tangatur. Mandatum cum `-WhatIf` scribis, indicem legis, sagittam sursum premis, commutatorem tollis, Enter premis. Haec quinque secunda sunt cautio vilissima huius artis. Ut veteres fasciculos deleas, cum die coniunge: `(Get-Date).AddDays(-30)` est momentum ante triginta dies, et `LastWriteTime -lt` illud momentum significat vetustius.",
  "task": "In `C:\\Logs\\Archive` dele acta plus quam 45 dies nata. Prius cum `-WhatIf` meditare. Fasciculus Octobris superesse debet.",
  "key": "-WhatIf cladem in indicem vertit.",
  "linux": "Linux nullam meditationem communem habet. `rsync --dry-run` et `apt -s` exstant, sed `rm` talem clementiam non novit.",
  "anatomy": [
   "omnia acta in archivo",
   "plus quam 45 dies nata",
   "dele",
   "sed tantum mihi narra"
  ]
 },
 "t2-calc": {
  "title": "Columnae quae nondum exstant",
  "body": "`Get-Process` memoriam in octetis tibi dat: `421527552`. Tu megaocteta vis, rotundata, et titulum breviorem. Obiectum talem proprietatem non habet. Itaque unam statim fingis.\n\nUbicumque `Select-Object` nomen exspectat, etiam parvam tabulam cum duabus partibus dare potes: `Name` (vel `n`) pro titulo et `Expression` (vel `e`) pro particula codicis. In hoc codice `$_` est obiectum quod nunc ipsum praeterit. PowerShell mensuras `KB`, `MB`, `GB`, `TB` ut numeros novit; itaque `$_.WorkingSet / 1MB` satis est. Cetera `[math]::Round(..., 1)` facit.",
  "task": "Exporta indicem omnium processuum in `C:\\Logs\\memory.csv` cum duabus omnino columnis: `Name` et `MB` (`WorkingSet` in megaoctetis, ad numeros integros rotundatum). Processus cum plurima memoria primus stet.",
  "key": "Columna quae deest parva tabula tantum abest: nomen et expressio.",
  "linux": "Ad hoc `awk '{ print $1, $6/1024 }'` valet, nisi quod hic columnas numerare non debes.",
  "anatomy": [
   "sume nomen ut est",
   "et novam columnam nomine MB",
   "pro quoque obiecto computatam"
  ]
 },
 "t2-compare": {
  "title": "Duo indices, unum discrimen",
  "body": "«Die Veneris bene currebat.» In hac sententia mira quaestio latet: quid hodie aliud est? Si indicem diei Veneris habes, responsum quaerere non debes. `Compare-Object` duos indices legit et ea sola ostendit quae non in utroque sunt.\n\nExitus duas columnas habet, rem ipsam et sagittam. `<=` significat rem solum in primo indice esse, ad quem comparatur. `=>` significat solum in secundo. Sic dic: sagitta ad indicem spectat qui rem habet. Cum `-IncludeEqual` vides etiam quid non mutatum sit, signo `==` notatum.",
  "task": "Compara ministeria currentia diei Veneris et diei Lunae (`services-friday.txt` et `services-monday.txt` in `C:\\Logs`). Serva sola nomina ministeriorum quae die Lunae **nova** sunt in `C:\\Logs\\new.txt`, et nomen illius quod deest in `C:\\Logs\\missing.txt`.",
  "key": "Serva indicem diei boni. Sagitta ad partem spectat quae rem habet.",
  "linux": "`diff` versus suo ordine comparat. `Compare-Object` copias comparat; itaque ordo non refert. Propius est ad `comm`.",
  "anatomy": [
   "ostende discrimina",
   "primus index: ut erat",
   "secundus index: ut est"
  ]
 },
 "t2-json": {
  "title": "Data cum uncis undatis",
  "body": "CSV tabula est, et mundus non semper tabula est. Ministeria interretialia, portae nubis, programmata recentia **JSON** loquuntur: nomina et valores in uncis undatis, indices in uncis quadratis, et omnia tam alte inclusa quam alicui placuit.\n\n`ConvertFrom-Json` talem textum in obiecta vertit. Inde est PowerShell solitum, puncto pro quoque gradu deorsum: `$data.sites[0].city`. Via retro est `ConvertTo-Json`. Memento parametri `-Depth`: nisi eum ponis, duos tantum gradus descendit et cetera tacite in quisquilias vertit. Error classicus est.",
  "task": "Lege `C:\\Data\\sites.json`. Exporta sedes cum plus quam 10 computatris in `C:\\Data\\large-sites.csv` (cum omnibus columnis). Deinde scribe numerum omnium computatrorum omnium sedium in `C:\\Data\\total.txt`.",
  "key": "JSON intrat, obiecta exeunt. In via retro -Depth memento.",
  "linux": "In Linux `jq` sumeres, quod linguam suam habet. Hic linguam iam nosti.",
  "anatomy": [
   "lege fasciculum ut unum textum",
   "et fac ex eo obiecta",
   "index qui inest"
  ]
 },
 "t2-dates": {
  "title": "Tempore computare potes",
  "body": "Dies in PowerShell non est textus diei similis. Obiectum est, et eo computare potes. `(Get-Date).AddDays(-30)` est ante triginta dies, ad ipsum secundum. Si unum diem ex alio deducis, **spatium temporis** accipis, cum proprietatibus qualia sunt `Days` et `TotalHours`.\n\nHoc verba vaga in certa vertit. «Veteres fasciculi» fit `Where-Object LastWriteTime -lt (Get-Date).AddDays(-30)`. In nominibus fasciculorum utere `-Format yyyy-MM-dd`. Hoc ordine scripti dies se ipsi recte ordinant, et Americanus et Europaeus eundem fasciculum sine colloquio telephonico legere possunt.",
  "task": "Serva plena nomina omnium fasciculorum sub `C:\\Logs` qui ante plus quam 30 dies ultimum mutati sunt in `C:\\Logs\\old.txt`. Deinde scribe in `C:\\Logs\\days.txt` quot dies integri inter diem 16 Novembris 2026 et diem 31 Decembris 2026 intersint (`New-TimeSpan` vel subtractio).",
  "key": "AddDays cum signo minuendi retro it. In nominibus fasciculorum: annus, mensis, dies.",
  "linux": "`find -mtime +30`, et `date -d \"30 days ago\"`. Ibi partes textus sunt, hic obiecta quae diem hebdomadis suum norunt.",
  "anatomy": [
   "omnes fasciculi inferiores",
   "quorum ultima mutatio fuit ante",
   "triginta abhinc dies"
  ]
 },
 "t2-sc-inventory": {
  "title": "Casus: Numeri ad consilium de sumptibus",
  "body": "Sofia Brandt rei pecuniariae praeest et annum proximum parat. «Indicem volo, non fabulam», scribit. «Quae ex machinis in catalogo vestro stationes operariae sunt, in quo aedificio, et quot in quoque aedificio? Tabulam, quaeso. Aliquid quod Excel aperire possit.»\n\nMateria est `Documents\\inventory.csv`. Eum aperire et digito numerare posses. Mense proximo iterum rogabit.",
  "key": "Si quis iterum rogabit, fac fistulam, non postmeridianum laborem.",
  "hint": "Strue fistulam gradatim, et post quemque gradum exitum inspice: importa, cribra, ordina, elige, exporta.",
  "goals": [
   "Crea `Documents\\workstations.csv` cum solis stationibus operariis et solis columnis `Name` et `Site`.",
   "Ordina indicem secundum sedem.",
   "Crea `Documents\\per-site.csv` cum uno versu pro quaque sede et numero stationum operariarum (columnae `Name` et `Count` ex `Group-Object`)."
  ]
 },
 "t2-sc-log": {
  "title": "Casus: Importatio quae tacite deficit",
  "body": "Importatio nocturna mercium «interdum data perdit», ait horreum. Acta sunt `C:\\Logs\\app.log`. Mara sententiam habet: «Numquam una difficultas est. Collige errores in greges; tum sciemus utrum una res saepe accidat an plures semel.»\n\nDuas res vult: versus errorum in fasciculo proprio, et unam sententiam in nota quae fasciculum nominet quem importatio scribere non potuit.",
  "key": "Lege errores in gregibus. Duae causae chaos videntur, sed duae tantum causae sunt.",
  "hint": "Obiecta ex Select-String proprietatem nomine Line habent, et omnis index proprietatem nomine Count habet.",
  "goals": [
   "Serva textum omnium versuum `ERROR` (solos versus, quattuor sunt) in `C:\\Logs\\errors.txt`.",
   "Crea `C:\\Logs\\note.txt` cum plena via fasciculi qui scribi non potest.",
   "Adde eidem notae numerum monitionum (`WARN`)."
  ]
 },
 "t2-sc-licenses": {
  "title": "Casus: Quis hoc adhuc requirit?",
  "body": "Harborpine pro programmatibus quoque mense solvit, pro quoque homine. Quae rei pecuniariae praeest indicem tibi misit, `C:\\Data\\licenses.csv`, cum quaestione: «Quis eo plus quam **90 dies** non usus est, et quantum quoque mense servaremus?»\n\nUnus ex usoribus proiectorium est. Hoc in talibus indicibus solitum est. Memento omnia in fasciculo CSV primo textum esse: dic PowerShell diem esse diem (`[datetime]$_.LastUsed`).",
  "key": "Textus fiunt dies et numeri cum tu id dicis: [datetime], [int].",
  "hint": "Importa, cribra secundum diem, ordina secundum pretium, exporta. Deinde pretia eiusdem variabilis in summam collige.",
  "goals": [
   "Crea `C:\\Data\\unused.csv` cum omnibus columnis licentiarum quibus ante plus quam 90 dies ultimum usi sunt.",
   "Ordina hunc indicem secundum pretium, carissima prima.",
   "Scribe unam sententiam in `C:\\Data\\answer.txt` quae summam contineat quae quoque mense servari potest.",
   "Noli indicem primum mutare."
  ]
 },
 "t2-check": {
  "title": "Probatio scientiae: PowerShell",
  "q": [
   [
    "Quid per fistulam PowerShell iter facit?",
    [
     "Obiecta cum proprietatibus et methodis",
     "Versus textus",
     "Versus CSV",
     "Fasciculi"
    ],
    "Textus in ipso fine tantum fit, quadro. Usque eo quaeque res proprietates suas servat."
   ],
   [
    "Scire vis quas proprietates processus habeat. Quid exsequeris?",
    [
     "`Get-Process | Get-Member`",
     "`Get-Process /?`",
     "`Get-Process -List`",
     "`Get-Command Process`"
    ],
    "`Get-Member` proprietates et methodos cuiusvis rei enumerat quam per fistulam ei mittis."
   ],
   [
    "Quod mandatum ministeria ostendit quae currere debent nec currunt?",
    [
     "`Get-Service | Where-Object { $_.Status -eq 'Stopped' -and $_.StartType -eq 'Automatic' }`",
     "`Get-Service -Stopped -Automatic`",
     "`Get-Service | Where-Object Status = 'Stopped'`",
     "`Get-Service > Stopped`"
    ],
    "Duae condiciones corpus scripti requirunt, `$_` et `-and`. Signum `=` valorem dat; ad comparandum utere `-eq`."
   ],
   [
    "Fasciculus CSV a te exportatus verba mira qualia `ClassId2e4f51` continet. Cur?",
    [
     "Cmdlet Format ante `Export-Csv` stat",
     "Fasciculus falsam codificationem habet",
     "Excel fasciculum corrupit",
     "Ministeria nomina mira habent"
    ],
    "`Format-Table` obiecta in formam visibilem vertit. A sinistra cribra, a dextra forma, et numquam ante exportationem forma."
   ],
   [
    "Quid facit `Remove-Item C:\\Data\\*.tmp -WhatIf`?",
    [
     "Enumerat quid deleretur et nihil delet",
     "Ante quemque fasciculum rogat",
     "Fasciculos in receptaculum movet",
     "Fasciculos delet et acta scribit"
    ],
    "`-WhatIf` meditatio est. `-Confirm` est commutator qui rogat."
   ],
   [
    "Cur `Get-Content` in `(Get-Content a.txt) -replace 'x', 'y' | Set-Content a.txt` uncis rotundis includis?",
    [
     "Ut fasciculus totus legatur antequam scribatur",
     "Ut celerius currat",
     "Quia `-replace` solum cum numeris valet",
     "Ornamentum sunt"
    ],
    "Sine eis fasciculus adhuc ad legendum apertus esset cum `Set-Content` eum substituere vult."
   ],
   [
    "`Compare-Object $friday $monday` ostendit `WinRM` cum sagitta `=>`. Quid significat?",
    [
     "`WinRM` solum in secundo indice est, `$monday`",
     "`WinRM` solum in primo indice est, `$friday`",
     "`WinRM` in utroque indice est",
     "`WinRM` die Lunae maiorem valorem habet"
    ],
    "Sagitta ad partem spectat quae rem habet."
   ],
   [
    "Quomodo columnam `MB` ex proprietate `WorkingSet` facis, quae in octetis est?",
    [
     "`Select-Object Name, @{ n = 'MB'; e = { $_.WorkingSet / 1MB } }`",
     "`Select-Object Name, WorkingSet -As MB`",
     "`Select-Object Name, MB(WorkingSet)`",
     "`Format-Table Name, WorkingSet -Unit MB`"
    ],
    "Proprietas computata nomen et expressionem habet."
   ],
   [
    "Obiectum alte inclusum per `ConvertTo-Json` convertis, et partes interiores praecisae sunt. Quid deest?",
    [
     "`-Depth`, quia ex se duos tantum gradus descendit",
     "`-Recurse`, quia obiecta in scriniis sunt",
     "`-Raw`, quia textus plures versus habet",
     "`-Force`, quia partes occultae sunt"
    ],
    "Altitudo praefinita est 2. Omnia inferiora textus inutilis fiunt."
   ],
   [
    "Quae expressio «plus quam 30 dies natum» describit?",
    [
     "`LastWriteTime -lt (Get-Date).AddDays(-30)`",
     "`LastWriteTime -gt (Get-Date).AddDays(-30)`",
     "`LastWriteTime -lt (Get-Date).AddDays(30)`",
     "`LastWriteTime -eq '30 days'`"
    ],
    "Vetustius significat prius, et prius significat minus quam. Signum minuendi in tempore retro it."
   ]
  ]
 }
};
