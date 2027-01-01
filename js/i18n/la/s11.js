/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s11, la. The fields are explained at fill() in js/i18n.js.
export default {
 "s11-hybrid": {
  "title": "Altera pars societatis alibi est",
  "body": "Aliquando in proximis annis servitor epistularum Harborpine ex aedificio elatus est. Nemo orationem habuit. Cistae epistularum, calendaria, Teams, documenta communia nunc in **Microsoft 365** habitant, in aedibus datorum quas numquam visitabis, et rationes eorum in **Microsoft Entra ID** habitant, quod usque ad annum 2023 Azure AD vocabatur. Collegae seniores adhuc Azure AD dicunt. Sic quoque pleraeque commentationes quas invenies.\n\nHarborpine **hybrida** est, ut pleraeque societates eiusdem aetatis. Quisque adhuc rationem in Active Directory habet, in DC01. Parvum programma nomine Entra Connect rationes tricesimo quoque minuto in nubem transcribit. Transcriptio directionem habet, et haec directio dimidium mirarum tesserarum huius capitis explicat: **nomen, officina, regula tesserarum ad Active Directory pertinent, et nubes ea tantum ostendit**. Si nomen synchronum in nube mutare conaris, nuntium erroris cum verbis «on-premises mastered» accipis. Non fractum est. In falso fine fistulae stas.\n\nQuaedam tamen in sola nube exsistunt, et nemo ea in DC01 mutare potest: **licentiae**, cistae epistularum, viae alterius probationis, sessiones apertae hominis. Hinc regula ad prima decem secunda tesserae oritur. Quis aliquis *sit*: Active Directory. Quo aliquis *uti possit*: nubes.\n\nHaec omnia mure facere posses, in sedibus administrationis, et pro uno pulsu hoc prorsus bonum est. Sed sedes administrationis saepius renovantur quam culina officii, et mandata manent. In hoc capite duobus modulis uteris: **Microsoft Graph** pro rationibus, et **Exchange Online** pro cistis epistularum."
 },
 "s11-connect": {
  "title": "Pete veniam, et dic quam",
  "body": "Antequam nubem quicquam rogare potes, in eam inis. `Connect-MgGraph` sessionem aperit, et aliquid scire vult quod nullum aliud mandatum huius cursus te rogavit: **quibus iuribus eges?** **Scopes** vocantur, et sic apparent: `User.Read.All`. Etiam si potentissimus moderator societatis es, haec sessio id solum facere potest quod petivisti. Hoc molestia inanis non est. Sessio quae legere tantum potest neminem casu delere potest.\n\n`Get-MgContext` ostendit quis sis et quae iura habeas. Si mandatum postea «Insufficient privileges» respondet, paene semper ius (scope) deest, non munus: coniunge te iterum et nomina id. Iura utriusque vocationis adduntur.",
  "task": "Coniunge te cum Graph solo iure `User.Read.All`. Inspice sessionem tuam per `Get-MgContext`, et deinde enumera omnes usores.",
  "key": "Pete minimum ius quod operi sufficit. Semper iterum petere potes.",
  "linux": "Idem modulus in PowerShell in Linux currit, littera ad litteram.",
  "anatomy": [
   "ini in nubem",
   "haec sessio omnes usores legere potest, et nihil aliud"
  ]
 },
 "s11-find": {
  "title": "Usor, et columnae vacuae",
  "body": "`Get-MgUser -UserId p.nair@harborpine.example` unum hominem per nomen initus invenit, quod in nube ut inscriptio epistularis apparet et **user principal name** (UPN) vocatur. Deinde insidiae veniunt quae omni moderatori unum postmeridianum abstulerunt: `AccountEnabled` petis, et columna **vacua** est. Non false. Vacua. Graph sua sponte paucas tantum proprietates mittit, et ceterae sine ulla monitione vacuae sunt.\n\nNomina igitur quod requiris, bis: `-Property` id a servitore petit, et `Select-Object` ostendit. Cola lingua Graph scribuntur, quae lingua PowerShell non est: `-Filter \"department eq 'Sales'\"`, sine lineola ante `eq`, et cum signis simplicibus intra duplicia.",
  "task": "Coniunge te cum `User.Read.All`. Ostende `DisplayName`, `AccountEnabled`, `UsageLocation` Priyae (`p.nair@harborpine.example`), et deinde inveni omnes in officina `Sales` per `-Filter`.",
  "key": "In Graph columna vacua plerumque significat te eam non petivisse.",
  "anatomy": [
   "nomen initus",
   "pete haec a servitore",
   "et ostende ea"
  ]
 },
 "s11-licence": {
  "title": "Nulla licentia, nulla cista",
  "body": "«Outlook dicit se cistam meam invenire non posse.» Antequam Outlook tangis, inspice licentiam. In Microsoft 365 homo sine licentia rationem, nomen, munus habet, et nihil aliud. `Get-MgSubscribedSku` ostendit quid societas emerit. Quodque productum **SKU** est, et breve nomen eius aenigma est: `SPE_E3` est Microsoft 365 E3. Compara `ConsumedUnits` cum `PrepaidUnits.Enabled`, quia distribuere non potes quod emptum non est.\n\n`Set-MgUserLicense` una vocatione dat et aufert, et utrumque indicem postulat, etiam si unus eorum vacuus est: `-RemoveLicenses @()`. Et secundas insidias habet: Microsoft non omne ministerium in omni terra vendit; ratio igitur primum **loco usus** (usage location) eget. Rationes quae ex Active Directory veniunt saepe nullum habent. `Update-MgUser -UsageLocation US` eum ponit.",
  "task": "Tomas Weber (`t.weber`) cistam non habet. Coniunge te cum `User.ReadWrite.All` et `Organization.Read.All`, proba licentiam `SPE_E3` restare, pone locum usus eius `US`, et assigna licentiam.",
  "key": "Primum locus usus, deinde licentia, et tum cista sua sponte apparet.",
  "anatomy": [
   "huic homini",
   "da hanc",
   "et nihil aufer (index vacuus necessarius est)"
  ]
 },
 "s11-mfa": {
  "title": "Novum telephonum",
  "body": "Altera probatio optimum consilium proximorum viginti annorum in hac arte est, et novum genus tesserae gignit: «Novum telephonum habeo, et codex in vetus venit. Vetus in loculo iacet. Apud maritum meum priorem.» Homo tesseram novit et tamen intrare non potest.\n\n`Get-MgUserAuthenticationMethod` omnia enumerat quibus ratio se probare potest. **Unam** viam removes quae periit, et homo novum telephonum in proximo initu adscribit. Noli omnia removere, et noli alteram probationem «hodie tantum» exstinguere. Et quia haec ipsa vocatio est quam oppugnator faceret, regula ex capite de Active Directory hic bis valet: **revoca eo numero qui in indice est**, aut vultum specta.",
  "task": "Daniel (`d.okafor`) ad mensam tuam cum novo telephono stetit. Coniunge te cum `UserAuthenticationMethod.ReadWrite.All`, enumera vias eius, et remove vetus programma **Authenticator**. Numerus telephonicus eius manet.",
  "key": "Qui alteram probationem removeri vult aut infelix est aut oppugnator. Inveni utrum, antequam scribis.",
  "anatomy": [
   "longissimum mandatum huius cursus",
   "huic homini",
   "hoc unum telephonum"
  ]
 },
 "s11-signin": {
  "title": "Ubi proxima nocte fui?",
  "body": "Omnis initus versum relinquit: quis, quando, quo programmate, ex qua inscriptione et qua terra, et num successerit. `Get-MgAuditLogSignIn` eos legit, et iure `AuditLog.Read.All` eget. Codex erroris `0` successum significat, et hoc fessus facile inverse legis.\n\nQuid quaeris? Non simpliciter terram alienam, quia homines iter faciunt. Res quaeris quae inter se non conveniunt: Portland hora octava et aliam continentem hora nona. Plures falsas tesseras et deinde rectam. Et id inspicis **antequam** hominem rogas, ut bonam quaestionem rogare possis: «Fuistine hodie mane peregre?» pro «Animadvertistine aliquid?»\n\nQuidam valores intra alios positi sunt. Terra in `Location` est, et codex in `Status`. Columna computata eos extrahit: `@{ n = 'Country'; e = { $_.Location.CountryOrRegion } }`.",
  "task": "Coniunge te cum `AuditLog.Read.All`. Serva initus Sofiae (`s.brandt@harborpine.example`) in `C:\\Reports\\signins.csv`, cum columnis `CreatedDateTime`, `IPAddress`, `Country`, `Error`.",
  "key": "Codex erroris 0 successus est. Quaere quod non convenit.",
  "anatomy": [
   "solos initus eius",
   "columna cum valore interiore"
  ]
 },
 "s11-mailbox": {
  "title": "Cista quae nullius est",
  "body": "`invoices@harborpine.example` homo non est. **Cista communis** est: inscriptio, cista, nulla tessera, et plures homines eam iuxta suam aperiunt. Usque ad 50 GB licentia non eget. Societates quae hoc nesciunt pro ea solitam rationem creant, tesseram quinque hominibus dant, et ex eo tempore alteram difficultatem habent.\n\nMandata in altero modulo habitant; altera igitur coniunctione eges: `Connect-ExchangeOnline`. Deinde **duo** iura sunt, et omnes alterum obliviscuntur. `Add-MailboxPermission … -AccessRights FullAccess` aliquem cistam aperire et legere sinit. `Add-RecipientPermission … -AccessRights SendAs` aliquem inscriptione eius respondere sinit. Si primum tantum das, homo felix est usque ad primum responsum.",
  "task": "Priya (`p.nair`) hoc mense in rationibus solvendis adiuvat. Coniunge te cum Exchange Online, inspice quis nunc `invoices` aperire possit, et da ei utrumque ius: eam aperire, et ut ea mittere.",
  "key": "Cistam aperire et ex ea mittere duo diversa iura sunt.",
  "anatomy": [
   "Priyae eam aperire licet",
   "et omnia in ea legere",
   "et inscriptione eius respondere"
  ]
 },
 "s11-trace": {
  "title": "Epistula quae numquam advenit",
  "body": "«Dicunt se eam misisse. Ego numquam accepi.» Pro hac sententia mandatum est, et disputationem finit: `Get-MessageTraceV2` nuntium in via sua per Exchange Online sequitur. Sine diebus 48 horas retro spectat. Ad 90 dies redire potest, sed numquam plus quam decem dies una quaestione.\n\nColumna `Status` responsum est. `Delivered` significat: in cista est; specta igitur scrinia et regulas. `FilteredAsSpam` significat: scrinium epistularum inutilium. `Quarantined` significat: Exchange eam periculosam putavit et retinuit. `Failed` significat: repudiata est, et mittens nuntium de ea accepit. **Et si nullus omnino versus est, epistula ad vos numquam pervenit**, et mittens a sua parte inspicere debet. `Get-MessageTraceDetailV2` historiam unius nuntii narrat. Vetustius mandatum, `Get-MessageTrace`, in omni commentatione est, et iam otium agit.",
  "task": "Priya pretium oblatum a `quotes@bluewater.example` exspectat. Inveni quid ei acciderit, inspice singula, et scribe unum versum cum statu in `C:\\Reports\\quote.txt`.",
  "key": "Nullus versus in vestigatione significat epistulam numquam ad societatem tuam pervenisse.",
  "anatomy": [
   "sequere nuntios",
   "ab hoc mittente",
   "et narra mihi historiam"
  ]
 },
 "s11-forward": {
  "title": "Quo it epistula?",
  "body": "Epistulae cistam duobus modis sua sponte relinquere possunt, et utrumque nosse debes. Primus est **inscriptio transmissionis** in cista. A moderatore aut ab usore ponitur, et `Get-Mailbox j.hale | Format-List Forwarding*, DeliverToMailboxAndForward` eam ostendit. Secundus est **regula cistae** (inbox rule), et haec proxima lectio est.\n\nTransmissio ad inscriptionem privatam plerumque malo animo non fit. Aliquis epistulas in tramine legere voluit. Tamen foramen in societate est, quia ex eo momento pretia oblata, rationes solvendae, tesserae quae numquam per epistulam mitti debuerunt in servitore alieno iacent. Inscriptio ad `$null` posita removetur. Et tum hominem vocas, quia cras aliquid desiderabit, et quia melius aliquid offerre potes: programma in telephono.",
  "task": "Una cista apud Harborpine ad inscriptionem externam transmittit. Inveni eam inter omnes cistas, et remove transmissionem.",
  "key": "Duo loca epistulas transmittunt: ipsa cista, et regulae cistae. Inspice utrumque.",
  "anatomy": [
   "muta hanc cistam",
   "ad neminem transmitte",
   "et vacuefac alteram partem optionis"
  ]
 },
 "s11-rules": {
  "title": "Regula sine nomine",
  "body": "Cum aliquis cistam furatus est, primum non eam legit. **Regulam** creat. Haec verba ut «ratio solvenda» aut «solutio» exspectat, hos nuntios ad furem mittit, et ex cista delet. Dominus nihil animadvertit, nisi quod iucunde tranquillum factum est. Deinde aliquo die cliens rationem in falsam argentariam solvit.\n\nHae regulae nomina habent quae praetereuntur: punctum, spatium, aut omnino nihil. Et quaedam **occultae** sunt, id est neque Outlook neque mandatum simplex eas ostendit. Roga igitur semper cum `-IncludeHidden`. `Format-List Name, Description` verbis dicit quid regula faciat, et `Remove-InboxRule` eam removet. Relinque innoxias regulas. Aliquis per eas nuntios periodicos ordinat.",
  "task": "Clientes dicunt Sofiam (`s.brandt`) epistulis de rationibus solvendis iam non respondere. Inveni regulam quae id efficit et remove eam. Altera regula eius manet.",
  "key": "Quaere regulas cum -IncludeHidden. Notabiles occultae sunt.",
  "anatomy": [
   "regulae huius cistae",
   "occultae quoque",
   "et dic verbis quid faciant"
  ]
 },
 "s11-stolen": {
  "title": "Tesseram mutare non sufficit",
  "body": "Aliquis nexum pulsat, tesseram in paginam scribit quae paene recta videtur, codicem in telephono confirmat, et alienum in cista habet. Tesseram restituis. Alienus manet. Cur?\n\nQuia post initum nemo iam tesseram rogat. Navigatrum **signum** (token) accepit, quasi armillam in die festo, et iterum iterumque renovatur. Qui armillam habet intus est, etiam si sera portae mutata est. `Revoke-MgUserSignInSession` renovationem omnibus instrumentis huius hominis tollit. Signum accessus iam datum breve tempus vivere potest, plerumque fere unam horam, et ideo ordo valet.\n\n## Ordo in ratione surrepta\n\n1. **Claude rationem**: `Update-MgUser -AccountEnabled:$false`. In societate hybrida eam in Active Directory quoque claudis, aut proxima synchronizatio eam iterum aperit.\n2. **Seca sessiones**: `Revoke-MgUserSignInSession`.\n3. **Nova tessera**, et proba vias alterius probationis. Fures suum telephonum libenter addunt.\n4. **Quaere quid relictum sit**: transmissio, regulae cistae cum `-IncludeHidden`, iura in cista.\n5. **Tum** aperi rationem iterum, et loquere cum homine.\n\nUltimus gradus decernit num de proximo casu audias. Qui ut stultus tractatus est proximo tempore nihil dicet. Cui gratiae actae sunt intra minutum vocabit. Hoc minutum pluris est quam omne productum quod venditores securitatis in sacculis habent."
 },
 "s11-sc-stolen": {
  "title": "Casus: Alius quoque legit",
  "body": "Daniel (`d.okafor`) vocat. Ante duas horas in pagina iniit quae «ut Microsoft videbatur, sola inscriptio paulo longior erat». Pudet eum, et recte vocat. Acta inituum felicem initum ex terra ostendunt in qua Harborpine clientes non habet.\n\nLabora ordine ultimae lectionis. Noli rationem adhuc iterum aperire. Praefecta securitatis eam primum inspicere vult.",
  "key": "Claude, seca sessiones, purga, et tum demum aperi ianuam iterum.",
  "hint": "Primum Graph: claude, revoca, inspice vias initus. Deinde Exchange: transmissio et regulae occultae. Ipsius numerus telephonicus a +1 503 incipit.",
  "goals": [
   "Ratio nubis `d.okafor` clausa est.",
   "Ratio eius in Active Directory quoque inhabilis est, aut proxima synchronizatio ianuam iterum aperit.",
   "Sessiones eius revocatae sunt.",
   "Alienus numerus telephonicus e viis initus eius abiit. Ipsius viae manent.",
   "Regula occulta in cista eius abiit."
  ]
 },
 "s11-sc-leaver": {
  "title": "Casus: Ultimus dies Jordan",
  "body": "Jordan Hale hodie Harborpine relinquit, cum placenta et in amicitia. Praefecta venditionum scripsit quid fieri debeat: nemo iam ut Jordan init, Priya clientibus respondet qui adhuc ad Jordan scribunt, qui scribit benignum responsum automaticum accipit, et licentia in copiam redit, quia novus collega die Lunae incipit.\n\nUnum scriptum non dicit: cista 30 diebus post licentiam ablatam quod continet amittit. Nisi interea **cista communis** facta est.",
  "key": "Primum fac cistam communem, et deinde aufer licentiam. Aliter horologium currit.",
  "hint": "Ordo valet: primum fac cistam communem, et postea aufer licentiam.",
  "goals": [
   "Nemo ut `j.hale` inire potest: ratio nubis clausa est, et sessiones revocatae sunt.",
   "Cista communis est, et adhuc exsistit.",
   "Priyae eam aperire licet, et ut ea mittere.",
   "Qui foris scribit responsum automaticum accipit quod Priyam nominat.",
   "Licentia iterum libera est, et ablata est postquam cista communis facta est."
  ]
 },
 "s11-sc-nolicence": {
  "title": "Casus: Ultima licentia",
  "body": "Ruth Adeyemi (`r.adeyemi`) hodie mane incepit. Mensam habet, plantam, et nullam cistam. Collega tuus ei licentiam dare iam conatus est, et «does not have any available licenses» accepit. Suadet nonam emere.\n\nAntequam pecuniam impendis: quis octo illis utitur quas habetis? Una earum ad rationem pertinet quae clausa est. Jordan proximo mense abiit, cista iam non requiritur, et praefecta venditionum hoc scripto confirmavit.",
  "key": "Antequam licentiam emis, quaere eas quibus nemo utitur.",
  "hint": "Quaere rationem clausam quae adhuc licentiam habet. Memento loci usus pro Ruth.",
  "goals": [
   "Ratio clausa licentiam iam non tenet.",
   "Ruth locum usus (`US`) et licentiam `SPE_E3` habet.",
   "Nemo alius licentiam amisit."
  ]
 },
 "s11-careful": {
  "title": "Parvae claves pro magna domo",
  "body": "In aedificio error muros circum se habet. Falsum fasciculum in FS01 deles, et homines unius officinae animadvertunt. In nube muri non sunt. Unus neglegens versus cum `Get-MgUser | …` intra secunda omnem rationem societatis attingit, tua quoque inclusa.\n\nTres igitur mores hic pluris sunt quam usquam in hoc cursu. **Parva iura:** coniunge te cum iuribus ad hoc opus, et disiunge te cum perfeceris. **Primum specta:** exsequere sinistram partem fistulae solam et lege nomina, antequam mandatum post eam ponis quod aliquid mutat. Multa mandata quoque `-WhatIf` noverunt. **Singuli:** tempta in uno homine, specta exitum, et deinde sume ceteros.\n\nEt est apud Harborpine ratio nomine `breakglass`. Nullius est, tessera eius in involucro in arca tuta iacet, et excepta est a callidis regulis quae decernunt quis inire possit. Aliquando una ex his regulis omnes excludet qui eam reparare possent. Hoc societatibus accidit quae multo maiores sunt quam Harborpine. Eo die aliquis ad arcam ibit. **Noli hanc rationem tangere**, et si umquam in actis inituum apparet quamquam nemo involucrum aperuit, curre."
 },
 "s11-check": {
  "title": "Probatio scientiae: Microsoft 365",
  "q": [
   [
    "`Get-MgUser` de homine rogas, et columna `AccountEnabled` vacua est. Quae causa verisimillima est?",
    [
     "Proprietatem per `-Property` non petivisti",
     "Ratio deleta est",
     "Ratio clausa est",
     "Licentiam non habes"
    ],
    "Graph sua sponte paucas proprietates mittit. Ceterae vacuae sunt, sine monitione."
   ],
   [
    "Nomen ex Active Directory synchronizatur et male scriptum est. Ubi id corrigis?",
    [
     "In Active Directory",
     "In Entra ID",
     "In Exchange Online",
     "In Outlook, in computatro hominis"
    ],
    "Nubes id tantum ostendit quod Active Directory dicit. Mutatio ibi repudiatur."
   ],
   [
    "`Set-MgUserLicense` respondet «invalid usage location». Quid deest?",
    [
     "Codex terrae duarum litterarum in ratione",
     "Sedes altera in indice",
     "Licentia libera",
     "Ius `AuditLog.Read.All`"
    ],
    "Non omni ministerio in omni terra uti licet; ratio igitur primum `UsageLocation` eget."
   ],
   [
    "Tessera surrepta mutata est, et fur adhuc epistulas legit. Qui gradus oblivioni datus est?",
    [
     "Sessiones revocare",
     "Computatrum usoris iterum incipere",
     "Scrinium epistularum inutilium vacuefacere",
     "Nuntium vestigare"
    ],
    "Navigatrum in quo iam initum est tesseram iterum non rogat. `Revoke-MgUserSignInSession` id finit."
   ],
   [
    "Vestigatio nullum versum pro epistula ostendit quam venditor hodie mane se misisse dicit. Quid hoc significat?",
    [
     "Epistula ad societatem tuam numquam pervenit",
     "Epistula in scrinio inutilium est",
     "Epistula in custodia est",
     "Acceptor eam delevit"
    ],
    "Scrinium inutilium, custodia, traditio omnes versum relinquunt. Nullus versus: mittens a sua parte inspicere debet."
   ],
   [
    "Aliquis cistam communem aperire potest sed inscriptione eius respondere non potest. Quid addis?",
    [
     "Ius `SendAs`",
     "Ius `FullAccess`",
     "Licentiam cistae",
     "Inscriptionem transmissionis"
    ],
    "Aperire et mittere duo iura sunt. `Add-RecipientPermission` alterum dat."
   ],
   [
    "Cur regulas cistae cum `-IncludeHidden` quaeris?",
    [
     "Quia oppugnatores regulas occultant quae transmittunt et delent",
     "Quia omnes regulae ab initio occultae sunt",
     "Quia mandatum sine eo deficit",
     "Quia celerius est"
    ],
    "Regula occulta neque in Outlook neque in simplici exitu apparet."
   ],
   [
    "Aliquis societatem relinquit, et cista sine licentia servanda est. Quid primum est?",
    [
     "Fac cistam communem, et deinde aufer licentiam",
     "Aufer licentiam, et deinde fac cistam communem",
     "Dele rationem, et deinde restitue cistam",
     "Transmitte omnia ad inscriptionem privatam"
    ],
    "Sine licentia solita cista post 30 dies deletur. Communis manet."
   ]
  ]
 }
};
