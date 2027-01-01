/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s2, la. The fields are explained at fill() in js/i18n.js.
export default {
 "s2-person": {
  "title": "In altero fine homo est",
  "body": "Petitiones officinae auxilii technicae videntur, sed ab hominibus scriptae sunt qui aliud facere volebant. Nemo vocat quia computatra amat. Vocant quia relatio debetur, quia autocarrum exspectat, aut quia timent se id fregisse. De computatro recte sentire potes et tamen opus male facere.\n\nBonum auxilium numerum suum habet. **Audi** donec homo finivit, quia gravis sententia plerumque ultima venit («ah, et ex eo lux crocea est»). **Repete** difficultatem verbis tuis. **Dic quid facturus sis** antequam facis, praesertim antequam aliquid iterum incipis, aliquid claudis, aut quadrum alicuius spectas. **Dic cum finiveris**, et sine eos probare dum adhuc ades.\n\nTechnice primo minuto celer esse debes. Dum homo adhuc loquitur, iam scire potes quis inierit, quamdiu machina currat, num discus plenus sit, et quod programma processorium devoret. Quattuor quaestiones, unum mandatum. In proxima lectione id struemus, et tam saepe eo uteris ut in capite 9 in tuum ipsius modulum id ponas.\n\nEt verbum de potestate. Ratione tua omnem fasciculum videre et omne programma finire potes in omni computatro huius societatis. Technica te a spectando non prohibet. Collegae confidunt aliud te prohibere. Itaque numquam aperi fasciculos privatos quia forte ades, numquam specta quadrum sine venia, et numquam in prandio narra quid videris. Regula technica non est, et ea est quam semel tantum frangere potes."
 },
 "s2-triage": {
  "title": "Sexaginta secunda ordinationis",
  "body": "Tomas ex horreo vocat. «Hodie mirum est», ait de `BR2-WS07`. Dum verbum mirum describit, quattuor quaestiones machinae ponis: quis init, ex quo tempore currit, quantum spatii liberum est, et quid memoria utitur?\n\nOmnia in unum `Invoke-Command` conveniunt quod unum obiectum reddit. `[pscustomobject]@{ ... }` hoc obiectum ex valoribus nominatis struit, et uncis rotundis totum mandatum in dextra parte ponere potes. Hoc exemplar, unum obiectum pro quaque machina, utilissimum huius cursus est. Cras ei decem nomina pro uno das, et responsum tabula est.",
  "task": "Sume ex `BR2-WS07` usorem qui init (`Win32_ComputerSystem`), tempus ultimi initii (`Win32_OperatingSystem`), spatium liberum disci C, et tres maximos processus. Deinde scribe in `C:\\Reports\\br2-ws07.txt` nomen usoris et quot dies machina currat.",
  "key": "Usor, tempus cursus, spatium, memoria. Scito ea antequam vocans sententiam finivit.",
  "linux": "Haec novisti ut `who`, `uptime`, `df -h`, `ps`.",
  "anatomy": [
   "ibi",
   "strue unum obiectum",
   "quis init",
   "spatium liberum, rotundatum",
   ""
  ]
 },
 "s2-sessions": {
  "title": "Quis adhuc hic inest?",
  "body": "`quser /server:WEB01` homines enumerat qui inierunt, cum numero sessionis, statu, et tempore ex ultimo pulsu clavis. `Active` significat aliquem laborare. `Disc` significat aliquem fenestram clausisse nec exisse; sessio igitur cum omnibus programmatibus adhuc adest, interdum per hebdomades.\n\nTales larvae memoria utuntur, fasciculos tenent, et post mutatam tesseram veterem iterum iterumque temptant et rationem claudunt. `logoff 5 /server:WEB01` sessionem 5 finit. Specta numerum bis. Sessionem hominis activi finire omnia sine servando claudit, et `msg * /server:WEB01 \"text\"` comis modus prius rogandi fuisset.",
  "task": "Enumera sessiones in `WEB01`. Una ex multis diebus disiuncta est: fini hanc ipsam. Sessio activa superesse debet.",
  "key": "Disc larva est. Active collega est. Lege statum ante numerum.",
  "linux": "`who` et `loginctl terminate-session`.",
  "anatomy": [
   "quaere sessiones usorum",
   "in hoc servitore"
  ]
 },
 "s2-restart": {
  "title": "Iterum incipe, sed urbane",
  "body": "`Restart-Computer PRN01 -Wait -For PowerShell -Timeout 300` machinam iterum incipit et promptum tibi reddit tantum cum mandata iterum accipit. Hoc vis in servitore nocte. Postea semper inspice num ministeria redierint. Novum initium non est finis operis, sed medium.\n\nCum homo ante machinam sedet, prius mones. `shutdown /r /m \\\\WS-047 /t 600 /c \"Update, please save your work\"` nuntium ostendit et decem minuta dat. `shutdown /a /m \\\\WS-047` id revocat, si homo vocat et misericordiam petit. Si aliquando talem nuntium in tuo quadro videbis, scies collegam urbanum fuisse.",
  "task": "Constitue novum initium `WS-047` post 10 minuta cum nuntio, et revoca id. Deinde incipe `PRN01` iterum cum `-Wait`, et inspice num `Spooler` eius iterum currat.",
  "key": "Servitores: -Wait et inspice. Homines: mone et exspecta.",
  "linux": "`shutdown -r +10 \"message\"`, et `shutdown -c` revocat.",
  "anatomy": [
   "iterum incipe",
   "hanc machinam longinquam",
   "post 600 secunda",
   "cum hoc nuntio ad usorem"
  ]
 },
 "s2-software": {
  "title": "Quam versionem habent?",
  "body": "Programmata instituta se in registro inscribunt, sub `HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall`. `Get-ItemProperty` cum stella omnia simul legit, et `DisplayName` ac `DisplayVersion` valores utiles sunt. Vetustiores libelli ad hoc classe CIM `Win32_Product` utuntur. Vita eam: tarda est, et dum sarcinas enumerat, quamque probat et interdum reparat.\n\nPer rete instituere propter secundum saltum duobus gradibus eget. Primum **tu** sarcinam ad machinam transcribis, deinde machina eam ex suo disco instituit: `Start-Process msiexec -ArgumentList '/i C:\\Windows\\Temp\\app.msi /qn' -Wait`. `/i` instituere significat, `/qn` tacite, sine fenestris. Sine `-Wait` scriptum tuum pergeret dum institutio adhuc currit.",
  "task": "Inveni quae ex `WS-021`, `WS-033`, `WS-047` adhuc versionem 3 `Harborpine VPN Client` habeat. Transcribe `\\\\FS01\\Software\\vpn-client.msi` in `C:\\Windows\\Temp` in ea machina, et institue id tacite.",
  "key": "Primum transcribe, in ipsa machina institue, finem exspecta.",
  "linux": "`dpkg -l` et `apt install -y`. Clavis registri partes copiae sarcinarum agit.",
  "anatomy": [
   "institutor Windows",
   "institue hanc sarcinam tacite",
   "et redi tantum cum finivit"
  ]
 },
 "s2-print": {
  "title": "Ordo impressionis e longinquo",
  "body": "Impressio apud Harborpine per `PRN01` it. Computatra scripta sua illuc mittunt, et servitor cum machinis impressoriis loquitur. Cum «machina non imprimit», tria loca inspicienda sunt, hoc ordine: **instrumentum** (respondetne in portu 9100?), **ordo** (unumne opus cetera impedit?), **ministerium** in servitore impressionis.\n\n`Get-Printer -ComputerName PRN01` machinas ostendit, et `Get-PrintJob` scripta exspectantia. Opus in statu `Error` in capite ordinis omnia post se retinet. Remove hoc ipsum per `Remove-PrintJob`. Totum spooler iterum incipere quoque valeret, et omnes in aedificio propter unum scriptum unius hominis interrumperet.",
  "task": "Proba num machina `PRT-HQ` in portu 9100 respondeat. Inspice opera `HQ-Office` in `PRN01`, et remove solum id quod errorem habet. Cetera duo manere debent.",
  "key": "Instrumentum, ordo, ministerium. Unum opus haerens non est machina fracta.",
  "linux": "`lpstat -o` et `cancel`.",
  "anatomy": [
   "ostende scripta exspectantia",
   "in servitore impressionis",
   "pro hac machina"
  ]
 },
 "s2-question": {
  "title": "Quaestio post quaestionem",
  "body": "«Potesne litteras in systemate maiores facere?» rogat vir ex horreo. Potes. Duo minuta. Facis, gratias agit, et post tres dies iterum vocat, quia nunc claviculae in quadrum non iam conveniunt.\n\nQuod non dixerat: ex proxima hebdomade quadrum eius in altero fine mensae stabat, quia nova machina titulorum loco egebat. Oculi eius recti erant. Maioribus litteris non egebat. Quadro propiore egebat, aut fune longiore ad machinam.\n\nHomines tibi **solutiones** afferunt. De difficultate sua cogitaverunt, consilium invenerunt, et te consilium rogant. Hoc urbanum est, et saepe in falsam partem ducit. Utilissima igitur quaestio officinae auxilii est: «Quid facere vis cum valebit?»\n\nInnocens sonat, et omnia aperit. Qui iura moderatoris vult, programma instituere vult. Qui novam tesseram collegae vult, fasciculum vult qui in scrinio eius est. Qui «celeriore interreti» eget, unam paginam exspectat, et haec pagina omnibus tarda est.\n\nDuae regulae ad hoc pertinent. Prima: roga **antequam** facis quod petitum est, non pro eo. Si litterae vere difficultas sunt, fac eas maiores. Secunda: roga curiose, non ut magistratus. «Cur hoc tibi opus est?» facit ut homines se defendant. «In quo laboras?» facit ut tibi fabulam narrent, et causa plerumque in secunda sententia est."
 },
 "s2-notes": {
  "title": "Testis qui omnia scribit",
  "body": "Vocatio finita est, difficultas soluta, et post tres hebdomades redit. Quid tum accurate fecisti? Non meministi, et hoc commune est. Boni auxiliatores non meliorem memoriam habent. **Transcriptionem** habent.\n\n`Start-Transcript` omnia quae scribis et omnia quae redeunt in fasciculum scribit, usque ad `Stop-Transcript`. Incipe id ante primum mandatum, et nomina fasciculum ex petitione. In fine tres graves versus in petitionem transcribis, et fasciculus ut testimonium manet.\n\nUna monitio: vere omnia scribit. Si tesseram aperte scribis, in fasciculo est. Haec altera causa est cur `Get-Credential` utaris, quod eam non ostendit.",
  "task": "Incipe transcriptionem in `C:\\Reports\\ticket-5120.txt`. Inspice in `BR2-WS03` quis inierit et quantum spatii discus C: habeat. Siste transcriptionem, et inspice fasciculum.",
  "key": "Ante primum mandatum: Start-Transcript. Post ultimum: Stop-Transcript.",
  "linux": "Mandatum `script` idem facit.",
  "anatomy": [
   "incipe scribere",
   "in hunc fasciculum",
   "et siste"
  ]
 },
 "s2-compare": {
  "title": "Compara cum sano",
  "body": "«Omnibus valet praeter me.» Hoc donum est. Significat alicubi computatrum esse in quo omnia recta sunt, et te tantum discrimen invenire debere.\n\n`Compare-Object` duos indices iuxta ponit et solum ostendit quod idem non est. Parva sagitta latus tibi dicit: `<=` a sinistra tantum exsistit, `=>` a dextra tantum. Valet cum versibus fasciculi, cum nominibus ministeriorum, cum programmatibus institutis, cum omnibus quae index sunt.\n\nElige sanum computatrum bene: idem exemplar, eadem officina, eadem versio. Quo plura communia habent, eo pauciora discrimina restant quae non referunt.",
  "task": "Programma clientium in `WS-021` valet, in `WS-033` non valet. Compara fasciculum `C:\\ProgramData\\HarborCRM\\crm.ini` utriusque computatri. Scribe falsum nomen servitoris (solum nomen, ut `xxx.harborpine.example`) in `C:\\Reports\\difference.txt`.",
  "key": "Si alii valet, noli vitium quaerere. Quaere discrimen.",
  "linux": "`diff`, et obiecta quoque comparare potest.",
  "anatomy": [
   "sanum",
   "alterum",
   "sola discrimina"
  ]
 },
 "s2-sc-strange": {
  "title": "Casus: Iterum mirum est",
  "body": "Iterum Tomas, `BR2-WS07`. Nunc accuratus est. «Recensionem meam servare non possum. Dicit spatium deesse. Et ventilator ut helicopterum sonat.»\n\nDuo signa. Fortasse unam causam habent. Programma legendi tres dies insanit, addit, et haec est sententia quae ultima venit.",
  "key": "Primum siste id quod discum implet, deinde vacuefac discum.",
  "hint": "Fini prius programma. Fasciculus in quem adhuc scribitur celerius redit quam eum delere potes.",
  "goals": [
   "Inveni programma quod processorium occupat, et fini id.",
   "Libera discum: plus quam 50 GB praesto esse debent.",
   "Noli delere quicquam quod Tomae est: scripta eius et `notes.txt` superesse debent.",
   "Scribe `C:\\Reports\\tomas.txt` cum versibus `Symptom:`, `Cause:`, `Fix:`, `Verified:`."
  ]
 },
 "s2-sc-label": {
  "title": "Casus: Machina titulorum",
  "body": "Lucia in horreo autocarrum ante portam habet et nullos titulos. «Premo ut imprimat, et nihil fit. Machina accensa est, etiam lucem viridem habet.»\n\nHeri vesperi machina sub sponsione mutata est, et collega ordinem in `PRN01` iterum composuit, ex memoria. Secundum DNS nomen instrumenti est `PRT-BR2`.",
  "key": "Instrumentum valet et ordo valet. Specta igitur lineam inter ea.",
  "hint": "Compara duas inscriptiones: eam quam DNS novit, et eam qua ordo utitur.",
  "goals": [
   "Ostende instrumentum in portu 9100 respondere.",
   "Inveni ad quam inscriptionem ordo `BR2-Labels` in `PRN01` res suas mittat.",
   "Corrige portum machinae. Opera exspectantia perire non debent."
  ]
 },
 "s2-sc-onlyme": {
  "title": "Casus: Omnibus valet praeter me",
  "body": "Priya programma clientium in `WS-033` aperire non potest. Daniel iuxta eam sedet, ad `WS-021`, et ei omnia valent. Eadem versio, eadem officina.\n\nNoli vitium quaerere. Quaere **discrimen**. Agitur de ministerio `HarborCRM` et optionibus eius in `C:\\ProgramData\\HarborCRM\\crm.ini`. Plus quam unum discrimen esse potest.",
  "key": "Sanus vicinus optimum enchiridion est.",
  "hint": "Pone sanum computatrum iuxta aegrum: fasciculum, statum, genus initii.",
  "goals": [
   "Compara fasciculum optionum utriusque computatri.",
   "Optiones in `WS-033` eaedem sunt ac in `WS-021`.",
   "Ministerium in `WS-033` currit, et sponte incipit, ut in altero."
  ]
 },
 "s2-check": {
  "title": "Probatio scientiae: Auxilium e longinquo",
  "q": [
   [
    "Quid homini dicis antequam computatrum eius iterum incipis?",
    [
     "Quid facturus sis, cur, et ut opus suum servet",
     "Nihil, ut tempus serves",
     "Causam technicam",
     "Culpam eius esse"
    ],
    "Opus non servatum perit, et fides quoque."
   ],
   [
    "`quser /server:TS01` sessionem in statu `Disc` ostendit. Quid significat?",
    [
     "Homo fenestram clausit sed non exiit",
     "Discus plenus est",
     "Homo laborat",
     "Ratio inhabilis est"
    ],
    "Sessio et omnia programmata eius adhuc currunt."
   ],
   [
    "Cur `Win32_Product` in indice programmatum vitas?",
    [
     "Tardum est et reparationes sarcinarum incipere potest",
     "Sola programmata Microsoft ostendit",
     "Coniunctione interretiali eget",
     "Veteres versiones delet"
    ],
    "Claves Uninstall in registro legere celere est et nihil aliud efficit."
   ],
   [
    "Quomodo sarcinam ex `\\\\FS01\\Software` in computatro longinquo instituis?",
    [
     "Transcribe eam in computatrum, deinde ibi per `msiexec` institue",
     "Incipe `msiexec` in sessione remota cum via communicationis",
     "Mitte eam per epistulam",
     "Aperi communicationem in navigatro"
    ],
    "Ex sessione remota via ad communicationem secundus saltus esset."
   ],
   [
    "Unum scriptum in ordine statum `Error` habet, et tria alia post id exspectant. Quid facis?",
    [
     "Hoc unum opus remove",
     "Servitorem impressionis iterum incipe",
     "Machinam dele",
     "Omnia opera remove"
    ],
    "Minimus gradus qui difficultatem solvit rectus est."
   ],
   [
    "Quid tibi dat `Restart-Computer -Wait -For PowerShell`?",
    [
     "Promptus redit cum machina mandata iterum accipit",
     "Novum initium quod exspectat donec usor consentit",
     "Novum initium solius PowerShell",
     "Novum initium nocte"
    ],
    "Tum proximo mandato ministeria inspicere potes."
   ],
   [
    "Usor te iura moderatoris rogat. Quid primum rogas?",
    [
     "«Quid facere vis cum ea habebis?»",
     "«Quam tesseram velis?»",
     "«Cur hoc tibi iterum opus est?»",
     "«Quot dies?»"
    ],
    "Homines tibi solutiones afferunt. Roga de opere post eas."
   ],
   [
    "«Omnibus valet praeter me.» Quae est celerrima via?",
    [
     "Compara computatrum cum eo in quo valet",
     "Institue Windows iterum",
     "Lege enchiridion programmatis",
     "Exspecta donec aliis quoque accidat"
    ],
    "Alicubi sanum computatrum est. Solo discrimine eges."
   ],
   [
    "Quid de `Start-Transcript` meminisse debes?",
    [
     "Etiam tesseras scribit quas aperte scribis",
     "In servitoribus tantum valet",
     "Omne mandatum tardius facit",
     "Fasciculum ad Microsoft mittit"
    ],
    "Omnia scribit. Utere Get-Credential ad tesseras."
   ]
  ]
 }
};
