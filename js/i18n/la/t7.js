/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t7, la. The fields are explained at fill() in js/i18n.js.
export default {
 "r-method": {
  "title": "Discrimen inter reparare et divinare",
  "body": "Mense Septembri anni 1947 machinatores Harvard Mark II in uno ex releis tineam invenerunt, eam in librum actorum taenia affixerunt, et iuxta scripserunt: primus verus casus bestiolae (bug) inventae. Iocus undeoctoginta annos natus est. Quod homines obliviscuntur est liber actorum. De tinea ridere poterant quia aliquis inspexerat, releum post releum, donec unus tantum locus restabat ubi vitium esse posset.\n\nPlerique homines computatra non ita reparant. Res temptant. Iterum incipiunt, iterum instituunt, optionem mutant quam aliquis anno 2014 in foro commemoravit, et interdum difficultas abit. Tum nihil didicerunt, quia quinque res mutaverunt nec sciunt quae fuerit. Et interdum difficultas abit dum nova immigrat.\n\nRatio primis quinque minutis tardior est, et per reliquam vitam celerior:\n\n- **1. Dic accurate quid male se habeat.** Non «rete fractum est», sed «hoc computatrum portam aperire non potest, ex hodierno mane, cum hoc nuntio». Dimidia pars difficultatum hic mysterium amittit.\n- **2. Inveni finem.** Quis alius id habet? Valetne cum alio nomine, alio usore, alia machina? Omne responsum mundum in duas partes secat.\n- **3. Specta antequam tangis.** Status, acta eventuum, spatium liberum, rete. Legere gratis est et nihil peius facere potest.\n- **4. Unam suspicionem concipe, et hanc solam proba.** Dic clara voce quid videre exspectes si recte sentis.\n- **5. Unam rem muta.** Si non prodest, restitue eam antequam proximam temptas.\n- **6. Proba rem valere,** ex loco ubi usor stat.\n- **7. Scribe.** Duo versus sufficiunt. Proxima victima huius difficultatis fortasse tu eris.\n\nVetustissima quaestio artis ad secundum gradum pertinet, et plures casus solvit quam ullum instrumentum: **quid mutatum est?** Machinae non malo animo expergiscuntur. Aliquid institutum, motum, aliter nominatum, impletum, exactum, aut «solum celeriter temptatum» est."
 },
 "t7-gather": {
  "title": "Primum collige, deinde cogita",
  "body": "Cum machina male se gerit, imaginem fac antequam eam tangis. Novum initium memoriam vacuefacit, et cum ea testimonia. Quattuor partes fere omnia complectuntur: systema (versio, tempus cursus), spatium in disco, ministeria quae currere debent nec currunt, errores in actis.\n\nScribe imaginem in unum fasciculum. Cum statu post reparationem eam comparabis, petitioni adiunges, aut collegae ostendes qui quaestionem ponit cuius oblitus es. Operator `>>` et cmdlet `Out-File -Append` eidem fasciculo addunt, et titulus per `Write-Output` inter partes eum legibilem facit.",
  "task": "Crea `C:\\Logs\\snapshot.txt` cum quattuor partibus: systemate operandi cum tempore ultimi initii, notitia voluminum, ministeriis quae `Stopped` sunt quamquam `Automatic` sunt, et erroribus actorum `System`.",
  "key": "Novum initium et reparatio est et chartarum deletio. Primum imaginem fac.",
  "linux": "Hoc est momentum pro `uptime`, `df -h`, `systemctl --failed`, `journalctl -p err`."
 },
 "t7-perf": {
  "title": "Tardum: sed quod genus tarditatis?",
  "body": "«Tardum» sensus est. Computatro quattuor res deesse possunt: processorium, memoria, discus, rete, et quaeque suum remedium habet. Memoriam emere machinae cuius discus laborat cara est ratio nihil mutandi.\n\n`Get-Counter` eas metitur. `\\Processor(_Total)\\% Processor Time` supra 85 per minuta significat processorium finem esse. `\\Memory\\Available MBytes` infra aliquot centena, cum multis `\\Memory\\Pages/sec`, significat memoriam deesse. `\\PhysicalDisk(_Total)\\Avg. Disk Queue Length` supra 2 pro quoque disco significat petitiones in ordine stare. Sine parametro `Get-Counter` gravissimos simul ostendit. Deinde roga qui processus id efficiat.",
  "task": "Exsequere `Get-Counter` et decerne quae ex quattuor rebus angustiae sint. Metire ter cum `-MaxSamples 3`. Deinde scribe unum verbum in `C:\\Logs\\bottleneck.txt`: `processor`, `memory`, `disk` vel `network`.",
  "key": "Processorium, memoria, discus, rete. Metire quid sit, antequam emis.",
  "linux": "`vmstat`, `iostat`, `top` uno cmdlet.",
  "anatomy": [
   "metire",
   "quot petitiones discum exspectent",
   "ter, quia unus valor casus est"
  ]
 },
 "r-registry": {
  "title": "Optiones post optiones",
  "body": "Post omnem fere commutatorem in optionibus Windows valor est in copia datorum quae **registrum** (registry) vocatur. Annis nonaginta centenis parvis fasciculis textus successit, et ex eo tempore famam domus larvarum habet. Hoc iniquum est. Arbor est scriniorum, quae **claves** vocantur, cum **valoribus** nominatis, et eam percurrere potes ut discum.\n\nDuo rami cotidie magni momenti sunt. `HKLM` (HKEY_LOCAL_MACHINE) optiones computatri continet. Ad eas mutandas fenestra cum iuribus elatis eges. `HKCU` (HKEY_CURRENT_USER) optiones eius continet qui init, et is eas libere mutare potest. Cum programma duobus usoribus eiusdem computatri diverse se gerit, discrimen plerumque in HKCU habitat.\n\nPowerShell registrum ut discos ostendit: `Get-ChildItem HKLM:\\SOFTWARE` claves enumerat, et `Get-ItemProperty` valores unius clavis legit. Vetus instrumentum `reg` idem in omni concha facit.\n\nTria loca memoria digna sunt. Programmata quae ad omnem initum incipiunt in `...\\CurrentVersion\\Run` stant, et ibi hospites ingrati se inscribere amant. Index programmatum institutorum in `...\\CurrentVersion\\Uninstall` est. Et num mensa remota liceat, valor lepidi nominis `fDenyTSConnections` decernit, ubi 0 ita significat, quia licet cum non negatur.\n\nRegistrum neque revocationem neque conscientiam habet. Omnem valorem accipit, etiam eos qui Windows incipere prohibent. Itaque exporta clavem antequam eam mutas. `reg export` unum secundum poscit, et fasciculus quem scribit revocatio est quam ipse struxisti."
 },
 "t7-registry": {
  "title": "Lege, serva, muta",
  "body": "`Get-ItemProperty` cum clave valores eius imprimit. `Set-ItemProperty` unum mutat, `Remove-ItemProperty` unum delet. Semper scribe discum cum duobus punctis: `HKCU:\\Software\\...`. Viae cum spatiis virgulas geminas requirunt.\n\nAnte omnem mutationem clavem serva: `reg export HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run C:\\Logs\\run.reg`. Nota `reg` eandem viam **sine** duobus punctis scribere, quia vetustius est. Fasciculus merus textus est, et duplex pulsus quod ibi erat restituit.",
  "task": "Programma nomine `QuickCoupons` incipit quotiens hic usor init, et nemo id vult. Lege clavem `HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run`, exporta eam in `C:\\Logs\\run.reg`, et remove hunc unum valorem.",
  "key": "Primum exporta. Registrum revocationem non habet, nisi ipse eam facis.",
  "linux": "Finge omnes fasciculos in `/etc` et in tuo `~/.config` unam arborem cum generibus esse.",
  "anatomy": [
   "dele valorem",
   "in hac clave",
   "cum hoc nomine"
  ]
 },
 "t7-repair": {
  "title": "Cum Windows ipsum corruptum est",
  "body": "Interdum vitium non in programmate sed in Windows est: ruina inter renovationem, discus moriens, instrumentum purgandi quod nimis purgavit. Duo mandata fasciculos systematis reparant, et ordo eorum refert.\n\n`sfc /scannow` omnem fasciculum systematis custoditum cum exemplari comparat et corruptos substituit. Hoc exemplar, **horreum partium**, ipsum quoque corruptum esse potest. Tum `sfc` nuntiat se fasciculos corruptos invenisse nec reparare potuisse. Hoc casu primum horreum per `DISM /Online /Cleanup-Image /RestoreHealth` repara, quod fasciculos puros ex servitoribus renovationum petit, et deinde `sfc /scannow` iterum exsequere. Utrumque fenestram cum iuribus elatis et aliquam patientiam requirit.",
  "task": "Exsequere `sfc /scannow` et lege exitum. Repara horreum partium per DISM. Exsequere `sfc /scannow` iterum donec successum nuntiat.",
  "key": "SFC Windows ex horreo reparat. DISM horreum reparat. Si SFC deficit: DISM, deinde SFC iterum.",
  "linux": "Consilium `apt install --reinstall`, toti systemati adhibitum.",
  "anatomy": [
   "labora in Windows currente",
   "in horreo partium eius",
   "et substitue quod corruptum est"
  ]
 },
 "t7-updates": {
  "title": "Quid mutatum est? Renovationes et institutiones",
  "body": "«Ex hesterno die non valet.» Quid igitur heri accidit? `Get-HotFix | Sort-Object InstalledOn -Descending` renovationes enumerat, novissima prima. Acta Application institutiones scribunt (origo `MsiInstaller`), et acta System nova initia (eventus `1074`).\n\nRenovatio suspecta est, non rea. Pleraeque difficultates post noctem renovationum ex **novo initio** veniunt, non ex renovatione: ministerium cum falso genere initii, discus coniunctus, programma quod aliquis vere manu inceperat. Itaque duas quaestiones separatim pone. Quid institutum est? Et quid post novum initium non iam currebat?",
  "task": "Inveni novissimam renovationem institutam, et scribe numerum eius (KB...) in `C:\\Logs\\newest.txt`. Deinde inveni eventum `1074` in actis System, ut videas quis ultimum novum initium petiverit.",
  "key": "Post noctem renovationum primum novum initium suspicare.",
  "linux": "`/var/log/apt/history.log` et `last reboot`."
 },
 "t7-ticket": {
  "title": "Scribe",
  "body": "Bona nota quattuor quaestionibus quattuor versibus respondet: quod fuerit **signum**, quae **causa**, quod **remedium**, et quomodo id **probaveris**. Non plura. Paginam prosae nocte nemo leget, et «reparatum» nemini prodest.\n\n`Start-Transcript` omnia scribit quae scribis et vides, usque ad `Stop-Transcript`. Incipe id ante reparationem, et testimonia se ipsa scribent. Scito tamen quid in tali fasciculo maneat. Tessera quam in linea mandatorum scripsisti nunc in fasciculo textus est.",
  "task": "Incipe transcriptionem in `C:\\Logs\\session.txt`, exsequere duo mandata quae vis, et siste eam. Deinde scribe in `Documents` notam `ticket.txt` cum quattuor versibus qui a `Symptom:`, `Cause:`, `Fix:`, `Verified:` incipiunt, de quavis difficultate huius cursus.",
  "key": "Signum, causa, remedium, probatio. Quattuor versus, et peritus es.",
  "linux": "Transcriptio est `script`. Quattuor versus ubique iidem sunt."
 },
 "t7-crash": {
  "title": "Ruinam legere",
  "body": "«Semper corruit.» Windows accuratius numerat quam homines. Quotiens programma moritur, eventus cum numero `1000` in actis Application est, ex origine `Application Error`. Duo nomina continet. **Programma** victima est. **Modulus** est pars codicis quae momento mortis currebat, et saepe alterius societatis est.\n\nViginti ruinae unius programmatis cum eodem modulo claram fabulam narrant: renova aut remove hunc modulum, plerumque moderatrum aut additamentum. Viginti ruinae diversorum programmatum cum diversis modulis aliam narrant: inspice memoriam aut discum. Itaque noli unum eventum legere. Lege omnes, et collige eos in greges.",
  "task": "Inveni ex eventibus cum numero `1000` quod **programma** proximis diebus saepissime corruerit, et qui modulus quaque vice affuerit. Scribe `C:\\Logs\\crash.txt` cum versibus `Application:` et `Module:`.",
  "key": "Programma victima est. Modulus suspectus est.",
  "linux": "`coredumpctl list` idem munus habet.",
  "anatomy": [
   "omnes ruinae",
   "sume modulum ex quoque textu",
   "et numera"
  ]
 },
 "t7-healthy": {
  "title": "Compara cum eo quod valet",
  "body": "Validissimum instrumentum vitiorum quaerendorum non est instrumentum. Est altera machina in qua eadem res valet. Si duo computatra paria esse debent et unum aegrum est, morbus in discrimine est. Programma intellegere non debes. Tantum invenire debes ubi duo non sint similia.\n\nIn optionibus quae in fasciculis textus habitant, `Compare-Object` versus uno secundo invenit. In registro exporta clavem utrimque et compara duos fasciculos. In ceteris omnibus easdem quaestiones in utraque machina pone et responsa iuxta pone: versiones, ministeria, moderatra, iura, inscriptiones.",
  "task": "Programma titulorum in hoc computatro non imprimit, sed in `WS-021` imprimit. In `C:\\Tools\\LabelPrint` tuum `settings.ini` et exemplar ex altero computatro invenis. Inveni discrimina, et corrige `settings.ini` ut idem contineat.",
  "key": "Noli rogare quid falsum sit. Roga quid aliud sit.",
  "linux": "`diff -u good bad`, et `diff <(ssh a cmd) <(ssh b cmd)` duabus machinis.",
  "anatomy": [
   "ostende mihi discrimen",
   "inter id quod valet",
   "et id quod non valet"
  ]
 },
 "t7-halves": {
  "title": "Seca difficultatem in duas partes",
  "body": "Inter usorem et paginam interretialem decem fere res sunt quae frangi possunt: funis, inscriptio, porta, nomen, portus, testimonium, servitor, programma, copia datorum, usor. Si alteram post alteram probas, in pessimo casu decem gradibus eges. Si in **medio** incipis, quattuor.\n\nSume quaestionem cuius responsum dimidium indicem absolvit. «Valetne cum inscriptione pro nomine?» Si ita, omnia infra nomen sana sunt: funis, inscriptio, porta, portus, servitor. Uno mandato sex res absolvisti. Si non, scis nomen innocens esse. Deinde reliquam partem iterum in duas seca. Machinatores hoc **bisectionem** vocant. Ceteri omnes experientiam.",
  "task": "`WEB01` ex hoc computatro attingi non potest, sed alii id attingere possunt. Proba portum 443 cum nomine et cum inscriptione `10.20.0.30`. Exitus tibi dicit in qua parte error sit. Inveni eum ibi, et repara donec probatio cum nomine succedit.",
  "key": "Pone quaestionem quae dimidium indicem absolvit.",
  "linux": "Ratio nullum systema operandi habet.",
  "anatomy": [
   "sine nomine: estne via libera?",
   "cum nomine: estne nomen?"
  ]
 },
 "r-calm": {
  "title": "Prima quinque minuta",
  "body": "Telephonum sonat. Aliquis clamat. Post eum alii clamant. Tres res defecerunt, una earum gravis, et omnes te spectant. Quod proximis quinque minutis fit, de proximis quinque horis decernit.\n\n**Primum: tarda.** Sub onere homines primum faciunt quod in mentem venit. Id plerumque novum initium est, et novum initium testimonia delet. Sume stilum. Scribe tempus et quid dictum sit. Hoc viginti secunda poscit, et consilium habere videris, quod prodest donec habes.\n\n**Secundum: roga de magnitudine.** Unus homo an omnes? Unum programma an omnia? Unum aedificium? Ex quo ipso tempore? Hae quattuor quaestiones unum minutum poscunt et plerasque causas tollunt. Difficultas quae omnes hora 08:03 ferit in nullius computatro est.\n\n**Tertium: roga quid mutatum sit.** Responsum erit «nihil». Roga iterum, cum exemplis: renovatio, novum instrumentum, mensa mota, tessera mutata, collega qui omnia composuit. Semper aliquid mutatum est.\n\n**Quartum: dic aliquid.** Homines reparationem exspectare possunt. In silentio exspectare non possunt. «Rem scimus. Porta et disci laborant, impressio valet. Media hora te iterum vocabo, etiam si nihil novi habebo.» Et tum media hora voca, sine novis. Melius valet quam credas.\n\n**Quintum: una mutatio simul.** Muta aliquid, specta, et si non profuit, restitue. Si quattuor claviculas simul vertis et valet, numquam scies cur, et redibit eo die quo feriatus es.\n\nNihil horum technicum est. Hoc homines significant cum de aliqua dicunt: tranquilla manet. Tranquillitas mos non est. Index est, et modo eum legisti."
 },
 "t7-sc-monday": {
  "title": "Casus: Dies Lunae, 08:12",
  "body": "Merces in hac statione operaria ex nocte renovationum aequatae non sunt. Ministerium cui hoc mandatum est `ShipSync` vocatur. Collega id iam quinquies incipere conatus est. «Semper idem error. Nunc id iterum instituam.»\n\nNoli, quaeso, eum sinere. Lege errorem, et sequere catenam a signo ad causam. Una res praeterea est quae petitionem post proximum initium reduceret.",
  "key": "Ministerium quod deficit saepe nuntius tantum est. Sequere errorem uno gradu ulterius.",
  "hint": "Error aliam machinam commemorat. Potestne hoc computatrum nomen eius vertere? Quem rogat?",
  "goals": [
   "Inveni ex actis eventuum cur `ShipSync` non incipiat.",
   "Repara servitores DNS huius computatri (`10.20.0.10` et `10.20.0.11`).",
   "Incipe `ShipSync`.",
   "Cura ut etiam post proximum initium incipiat.",
   "Scribe `C:\\Logs\\shipsync.txt` cum versibus `Symptom:`, `Cause:`, `Fix:`, `Verified:`."
  ]
 },
 "t7-sc-update": {
  "title": "Casus: Post renovationem",
  "body": "Programma *ShipSync* sine ullo errore currit, et tamen ex heri vesperi nullae merces advenerunt. «Nihil mutavimus», ait horreum. «Erat quidem renovatio. Sed renovatio tantum erat.»\n\nMinisterium quod currit et falsum facit difficilius est quam mortuum. Inveni quid renovatio mutaverit. Nova versio unam optionem plus novit quam vetus; itaque noli simpliciter veterem fasciculum superponere.",
  "key": "Currere non est valere. Post renovationem compara compositionem.",
  "hint": "Renovatio veterem fasciculum alio nomine reliquit. Duo versus ita differunt ut referat.",
  "goals": [
   "Inveni renovationem et monitionem in actis eventuum.",
   "Compara novam compositionem cum ea quae ante renovationem erat.",
   "In `C:\\Program Files\\ShipSync\\shipsync.conf` `server` et `share` veteres valores iterum habent, et nova optio `telemetry=off` adhuc adest.",
   "Ministerium post correctionem iterum inceptum est, ut fasciculum legat."
  ]
 },
 "t7-check": {
  "title": "Probatio scientiae: Vitia quaerenda",
  "q": [
   [
    "Quae est optima prima quaestio de nova difficultate?",
    [
     "Quid mutatum est?",
     "Quis hoc fecit?",
     "Quando iterum incipere possumus?",
     "Estne versio recentior?"
    ],
    "Aliquid institutum, motum, impletum aut exactum est. Inveni id, et suspectum habes."
   ],
   [
    "Cur notitiam colligis antequam computatrum iterum incipis?",
    [
     "Quia novum initium testimonia delet",
     "Quia novum initium diu durare potest",
     "Quia Windows id vetat",
     "Quia usor spectat"
    ],
    "Memoria, processus, coniunctiones postea absunt, et causa cum eis."
   ],
   [
    "`sfc /scannow` fasciculos corruptos invenit sed reparare non potest. Quid sequitur?",
    [
     "`DISM /Online /Cleanup-Image /RestoreHealth`, deinde iterum `sfc`",
     "`chkdsk /f`",
     "Nova institutio Windows",
     "`sfc /verifyonly`"
    ],
    "Horreum ex quo SFC exemplaria sumit corruptum est. DISM horreum reparat."
   ],
   [
    "Quis ramus registri optiones usoris continet qui init?",
    [
     "`HKCU`",
     "`HKLM`",
     "`HKEY_USERS_ONLY`",
     "`C:\\Registry`"
    ],
    "HKEY_CURRENT_USER usoris est, HKEY_LOCAL_MACHINE computatri."
   ],
   [
    "Media longitudo ordinis disci 14 manet. Quae sunt angustiae?",
    [
     "Discus",
     "Memoria",
     "Processorium",
     "Rete"
    ],
    "Quattuordecim petitiones in ordine stant. Plus memoriae aut celerius processorium non prodesset."
   ],
   [
    "Qui quattuor versus bonam notam faciunt?",
    [
     "Signum, causa, remedium, probatio",
     "Dies, hora, nomen, subscriptio",
     "Usor, tessera, servitor, portus",
     "Difficultas, solutio, ratio pecuniae, gratiae"
    ],
    "Proximo homini dicunt qualis species fuerit, cur, quid feceris, quomodo scias."
   ],
   [
    "Eventus 1000 `labelprint.exe` ut programma et `zebradrv.dll` ut modulum nominat. Quid primum renovas?",
    [
     "Moderatrum cuius est `zebradrv.dll`",
     "Windows ipsum",
     "Custodem contra virus",
     "Chartam retis"
    ],
    "Modulus currebat cum accidit. Suspectus est."
   ],
   [
    "Pagina per nomen non aperitur, sed per inscriptionem aperitur. Quid iam absolutum est?",
    [
     "Funis, inscriptio, porta, portus, servitor",
     "Solus funis",
     "Solum nomen",
     "Nihil"
    ],
    "Una bona quaestio dimidium indicem absolvit. Quod restat est nomen."
   ],
   [
    "Omnes exspectant, et causam nondum scis. Quid facis?",
    [
     "Dicis quid laboret, et quando iterum nuntiabis",
     "Nihil dicis donec reparatum est",
     "Omnes servitores iterum incipis",
     "Promittis quinque minuta suffectura esse"
    ],
    "Homines reparationem exspectare possunt, sed non in silentio."
   ],
   [
    "Ministerium sine erroribus currit sed ex renovatione falsum facit. Quid comparas?",
    [
     "Compositionem eius ante et post renovationem",
     "Magnitudinem quadri visibilis",
     "Nomina usorum",
     "Zonas horarum"
    ],
    "Renovationes novam compositionem praefinitam secum ferre amant."
   ]
  ]
 }
};
