/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s3, la. The fields are explained at fill() in js/i18n.js.
export default {
 "s3-tree": {
  "title": "Ducenti homines, unus index",
  "body": "Finge Harborpine sine dominio. Ducenti homines, sexaginta computatra, et quodque computatrum suum indicem rationum habet. Aliquis tesseram mutat, et tu ad sexaginta mensas ambulas. Aliquis discedit, et speras te mensae quadragesimae primae non oblitum esse. Annis nonaginta multae societates vere sic laborabant, et moderatores earum corpore optime valebant.\n\n**Active Directory** cum Windows 2000 advenit et sexaginta indices uno substituit. Copia datorum est cum omni homine, omni computatro, omni grege, et in propriis servitoribus habitat, in **moderatoribus dominii**. Cum alicubi inis, non computatrum ante te decernit. Moderatorem dominii rogat, et responso credit.\n\nCopia datorum arboris speciem habet, et quodque obiectum plenam inscriptionem habet quam a dextra ad sinistram legis. `CN=Daniel Okafor,OU=Finance,OU=Staff,DC=harborpine,DC=example` significat: in dominio harborpine.example, in unitate Staff, in unitate Finance, obiectum Daniel Okafor. **Unitates ordinandi** (OU) scrinia sunt. Non ad iura sunt. Ad hoc sunt, ut optiones distribuere possis, et hoc munus est **regulae gregis**.\n\nDuo verba semper confunduntur; separemus ea igitur nunc. **Grex** quaestioni respondet «quid attingere licet?». **OU** quaestioni respondet «quas optiones accipis?». Homo in una ipsa OU est et in tot gregibus quot necesse est.\n\nEt semper saltem duo moderatores dominii sunt. Omnem mutationem inter se intra minuta transcribunt. Si unus deficit, nemo animadvertit praeter te. Si ambo deficiunt, omnes animadvertunt, quia tum nemo inire potest, nomina verti non possunt, et telephonum sonare non desinit. Itaque gravissimum huius capitis ultimum venit: quomodo videas eos sanos esse."
 },
 "s3-find": {
  "title": "Hominem inveni",
  "body": "`Get-ADUser d.okafor` unam rationem per nomen initus invenit. Responsum decem tantum proprietates continet, quia directorium plures non mittit nisi rogas. `-Properties LockedOut, LastLogonDate, PasswordLastSet` addit quibus eges. `-Properties *` omnia ostendit et ad nomina invenienda bonum est, sed non ad scripta.\n\nAd quaerendum utere `-Filter`: `Get-ADUser -Filter \"Department -eq 'Finance'\"`. Colum ad moderatorem dominii iter facit, et sola inventa redeunt. PowerShell videtur, sed parva propria lingua est, cum `-eq`, `-like`, `-and`, `-lt`. Memento: **a sinistra elige**. Cum `-Filter *` totum librum telephonicum poscis ut unum numerum invenias.",
  "task": "Ostende Danielem (`d.okafor`) cum `LastLogonDate` et `LockedOut`. Deinde inveni omnes in officina `Warehouse` per `-Filter`, et exporta `Name` et `Title` in `C:\\Reports\\warehouse.csv`.",
  "key": "Directorium respondet quod rogas, et ne verbum quidem plus. Nomina proprietates.",
  "linux": "`getent passwd` et `ldapsearch`, sine dialecto LDAP.",
  "anatomy": [
   "usores in directorio",
   "servitor quaerit",
   "et mitte has duas quoque"
  ]
 },
 "s3-unlock": {
  "title": "Clausa, et oblita",
  "body": "Hae duae frequentissimae petitiones orbis terrarum sunt. **Clausa** significat tesseram quinquies falsam fuisse, et rationem se ipsam per dimidiam horam custodire. `Search-ADAccount -LockedOut` victimas enumerat, et `Unlock-ADAccount p.nair` unam liberat. Tessera eadem manet.\n\n**Oblita** nova tessera eget. `Set-ADAccountPassword -Reset -NewPassword $pw` eam ponit, et `Set-ADUser -ChangePasswordAtLogon $true` curat ut eam non diutius quam quinque minuta scias. Ante utrumque gradus sine mandato est: **certus esto quis vocet**. «Priya sum, festino, dic mihi simpliciter novam tesseram» vetustissima et adhuc felicissima oppugnatio cuiusvis societatis est. Revoca numerum qui in directorio est.",
  "task": "Inveni rationem clausam et resera eam. Priya etiam tesserae suae oblita est: restitue eam in novam (saltem 12 signa), et coge eam ut in proximo initu mutet.",
  "key": "Primum hominem proba, deinde rationem resera.",
  "linux": "`passwd -u`, `passwd`, `chage -d 0`.",
  "anatomy": [
   "huic rationi",
   "sine vetere tessera cognita",
   "pone hanc (ut SecureString)"
  ]
 },
 "s3-new": {
  "title": "Nova collega",
  "body": "`New-ADUser` rationem creat. Sine tessera ratio inhabilis manet, et sine `-Path` in scrinium `Users` cadit, ubi nulla regula officinae eam attingit. Plenum igitur mandatum hominem nominat, nomen initus, locum in arbore, tesseram, et `-Enabled $true`.\n\nRatio sola nihil potest. Quid Ida aperire possit ex **gregibus** eius pendet. Celerrima via recte faciendi non est omnia a collega transcribere, quamquam omnes id rogant («eisdem eget quibus Daniel»). Daniel quattuor annos hic est, et iura collegit ut navis conchas. Da gregem officinae, et cetera adde cum aliquis dicere potest cur.",
  "task": "Crea `Ida Berg` cum nomine initus `i.berg` in `OU=Finance,OU=Staff,DC=harborpine,DC=example`, officina `Finance`, habilem, et cum tessera quam mutare debet. Adde eam gregi `GG-Finance`.",
  "key": "Nomen, locus, tessera, grex. Numquam iura veterani transcribe.",
  "linux": "`useradd -m -G finance i.berg`, pro tota societate simul.",
  "anatomy": [
   "homo et nomen initus",
   "locus in arbore",
   "parata ad usum",
   "et sola tesseram novit"
  ]
 },
 "s3-bulk": {
  "title": "Quattuordecim novi collegae",
  "body": "Officina hominum tabulam mittit, et iam scis quid tabula sit: index obiectorum dormientium. `Import-Csv` ea excitat, `foreach` per ea ambulat, et columnae valores fiunt: `$p.First`, `$p.Department`.\n\nStrue partes variabiles ex columnis. OU est `\"OU=$($p.Department),OU=Staff,DC=harborpine,DC=example\"`, et grex est `\"GG-$($p.Department)\"`. Hoc valet quia aliquis in nominibus constans fuit. Haec est tacita merces moris nominandi: scripta tua brevia fiunt. Exsequere id primum pro uno homine, specta exitum, et deinde pro omnibus. Et in vera vita noli omnibus eandem primam tesseram dare.",
  "task": "Scribe `C:\\Scripts\\new-staff.ps1`, quod omnes homines ex `C:\\Scripts\\new-staff.csv` in OU officinae suae creat, habiles, cum tessera mutanda, et quemque gregi `GG-<Department>` addit. Exsequere id.",
  "key": "Bona nomina brevia scripta faciunt.",
  "linux": "Circuitus idem est ac `while IFS=, read -r ...`, sed nemo scire debet quid sit IFS.",
  "anatomy": [
   "pro omni versu tabulae",
   "crea hunc hominem",
   "et adde gregem officinae",
   ""
  ]
 },
 "s3-leave": {
  "title": "Aliquis discedit",
  "body": "Ratio qua nemo utitur ianua est quam nemo custodit. Cum homo discedit, quattuor gradus coniuncti sunt. **Inhabilem fac** rationem, ut nemo iam inire possit. **Remove greges**, ut nihil possit si quis eam per errorem habilem facit. **Move** eam in `OU=Disabled`, ut omnes videant quid sit. **Scribe in descriptione** quando et cur.\n\nNoli eam iam delere. Fasciculi ad eam pertinent, capsa epistularum ad eam pertinet, et tertia hebdomade aliquis scriptum petet. Pleraeque societates post 90 dies delent. `Search-ADAccount -AccountInactive -TimeSpan 90 -UsersOnly` rationes invenit quibus tam diu nemo usus est. Hic index semper longior est quam exspectas, et semper aliquid inopinatum continet.",
  "task": "Inveni rationes usorum quae 90 dies quietae sunt. Jordan Hale (`j.hale`) discessit: fac rationem inhabilem, remove eam ex `GG-Sales` et `GG-VPN-Users`, move eam in `OU=Disabled,DC=harborpine,DC=example`, et pone notam in `Description`.",
  "key": "Inhabilem fac, nuda, move, describe. Dele post nonaginta dies.",
  "linux": "`usermod -L -G \"\" j.hale`. Discrimen est quod hic unum mandatum toti aedificio valet.",
  "anatomy": [
   "sume rationem",
   "et move eam",
   "in unitatem rationum pristinarum"
  ]
 },
 "s3-trust": {
  "title": "Computatrum quod fidem amisit",
  "body": "«The trust relationship between this workstation and the primary domain failed.» Hanc sententiam vides cum usor inire conatur. Tragoedia sonat et res parva est. Omne computatrum in dominio rationem cum tessera habet, prorsus ut homo, et hanc tesseram ipsum omnibus 30 diebus mutat. Si quis computatrum ex vetere imagine restituit, veteris tesserae meminit. Dominium novam habet.\n\nVeteres libelli iubent computatrum ex dominio removere et iterum adiungere, cum duobus novis initiis et, si infelix es, novo usoris scrinio. Hoc non eges. `Test-ComputerSecureChannel` tibi dicit num fides valeat, et cum `-Repair` et testimoniis moderatoris ambo de nova tessera uno secundo consentiunt.",
  "task": "In `WS-021` inisti. Proba canalem securum, repara eum cum testimoniis rationis `HARBORPINE\\adm-{user}`, et proba iterum.",
  "key": "Computatra quoque tesseras habent. Repara canalem, noli dominium iterum inire.",
  "linux": "Cum `sssd` et `realmd` novum `adcli update` est, et idem levamen.",
  "anatomy": [
   "fidimusne adhuc inter nos?",
   "si non, de nova tessera consentite",
   "auctoritate moderatoris dominii"
  ]
 },
 "s3-policy": {
  "title": "Regulae quae nocte iter faciunt",
  "body": "PowerShell remotam in sexaginta stationibus sexaginta mandatis permittere posses. Proximo mense sexaginta tres essent, et tres earum id non haberent. **Regula gregis** hoc contra solvit. Regulam semel scribis et ramo arboris affigis. Omne computatrum quod ad hunc ramum pertinet regulam ipsum petit, in initio et deinde fere omnibus 90 minutis.\n\n**Obiectum regulae gregis** (GPO) collectio optionum nominata est. Solum nihil facit. Tantum cum id dominio aut OU **conectis**, ad omnia infra pertinet. Unum igitur GPO nomine «Workstation Baseline», OU Workstations conexum, omne praesens et futurum computatrum in ea attingit.\n\nCum optio non advenit, quattuor soliti suspecti sunt, et eos hoc ordine probare potes:\n\n- Computatrum aut usor **non est in OU** cui GPO conexum est.\n- Regula **nondum petita est**. `gpupdate /force` eam accelerat.\n- **Aliud GPO vincit.** Quod obiecto propius est ultimum adhibetur, et ultimum vincit.\n- Computatrum **moderatorem dominii attingere non potest**, et tum difficultas retis est in mira veste.\n\n`gpresult /r` ostendit quas regulas computatrum vere adhibuerit, et quas reiecerit et cur. Inter utilissima et minime amata mandata Windows est. Disce id amare, et multas disputationes vinces quae incipiunt a «sed id composui»."
 },
 "s3-gpo": {
  "title": "Affige regulam ramo",
  "body": "`Get-GPO -All` regulas enumerat. `Get-GPInheritance -Target 'OU=Workstations,DC=harborpine,DC=example'` ostendit quae in hunc ramum adveniant. `New-GPLink` unam affigit.\n\nPost conexum stationes novam regulam intra proxima 90 minuta petent. Si exspectare non vis, `Invoke-GPUpdate -Computer WS-021 -Force` unam machinam rogat ut nunc faciat. Deinde proba in meta: `Invoke-Command WS-021 { gpresult /r }`. Verbum «conexa» in tuo terminali significat te regulam scripsisse. Verbum «adhibita» in `gpresult` significat aliquem eam legisse.",
  "task": "Regula `Remote Support` exsistit sed nusquam conexa est. Conecte eam cum `OU=Workstations,DC=harborpine,DC=example`, fac ut `WS-021` eam nunc petat, et proba per `gpresult /r` in `WS-021` eam adhibitam esse.",
  "key": "Conexa est quod scripsisti. Adhibita est quod legerunt. Proba per gpresult.",
  "linux": "Puppet et Ansible Pull eodem consilio laborant: machinae suam compositionem petunt.",
  "anatomy": [
   "affige hanc regulam",
   "huic ramo arboris"
  ]
 },
 "s3-health": {
  "title": "Suntne moderatores sani?",
  "body": "Si moderatores dominii aegri sunt, omnia aegra sunt, neque id dicunt. Tria mandata ad circuitum tuum hebdomadalem pertinent. `dcdiag /s:DC01` duodecim fere probationes in uno moderatore exsequitur et `passed` aut `failed` imprimit. `repadmin /replsummary` ostendit num moderatores mutationes inter se transcribant, et quam vetus ultimum exemplar sit. `nltest /dsgetdc:harborpine.example` ostendit quo moderatore computatrum nunc utatur.\n\nTempus quoque ad hoc pertinet. Kerberos tesserulas accipit tantum si horologia minus quam **quinque minutis** differunt, quia vetus tesserula furto ablata esse posset. Cum «nemo in sede altera inire potest» et omnia ministeria currunt, specta horologium: `w32tm /query /status`.",
  "task": "Exsequere `dcdiag` pro `DC01` et pro `DC02`. Unus eorum ministerium stans habet. Incipe hoc ministerium in ea machina, exsequere `dcdiag` iterum, et proba replicationem per `repadmin /replsummary`.",
  "key": "dcdiag corpori, repadmin colloquio, w32tm horologio.",
  "linux": "Pro Samba: `samba-tool drs showrepl`. Pro horologiis: `chronyc tracking`.",
  "anatomy": [
   "examina",
   "hunc moderatorem dominii"
  ]
 },
 "s3-groups": {
  "title": "Cur nemo umquam ius accipiat",
  "body": "Omnis moderator hanc regulam prima hebdomade discit et secunda frangit: **homines iura non accipiunt. Greges iura accipiunt, et homines in gregibus sunt.**\n\nAmbages videntur. Daniel scrinio eget. Danielem apud scrinium inscribere posses, et decem secundis laetus esset. Pro eo gregem quaeris, aut facis, gregem apud scrinium inscribis et Danielem in eum ponis. Duo minuta poscit.\n\nDeinde annus transit. Daniel officinam mutat. In quae scrinia adhuc intrat? Si in gregibus est, unum mandatum indicem tibi ostendit. Si apud scrinia stat, aliquis omne scrinium in omni servitore inspicere debet, et nemo faciet. Cum discedit, apud scrinia numerus est ubi nomen eius erat, longus, qui a `S-1-5-21` incipit. Omnis vetus servitor fasciculorum talibus numeris plenus est. Lapides sepulcrales sunt solutionum decem secundorum.\n\nMaiores societates consilium uno gradu ultra ferunt. Duobus generibus gregum utuntur: unum dicit **quis aliquis sit**, ut *Rationarii*, alterum **quid facere liceat**, ut *Scrinium pecuniae, mutare*. Primum in secundum ponitur. Tum utrique quaestioni semper respondere potes: quid rationariis licet? Et quis hoc scrinium mutare potest?\n\nArs in nominibus est. `GG-Finance` tibi post quinque annos aliquid dicit. `Test2new` non dicit. Sume exemplar, scribe id, et serva, etiam die Veneris hora 16:55. Tum praesertim."
 },
 "s3-ageing": {
  "title": "Rationes quibus nemo utitur",
  "body": "Omne directorium pulverem colligit. Tirones veniunt et abeunt, opera finiuntur, computatra portabilia mutantur, et rationes manent. Quaeque earum clavis est quam aliquis invenire posset.\n\n`Search-ADAccount` rectas quaestiones iam continet. `-AccountInactive -TimeSpan 90` omnia invenit quae nonaginta dies non inierunt. `-PasswordNeverExpires`, `-AccountDisabled`, `-LockedOut`, `-AccountExpired` faciunt quod dicunt. Per `-UsersOnly` aut `-ComputersOnly` homines a machinis separas.\n\nPrimo die noli quicquam delere. Fac inhabile, move in propriam unitatem ordinandi, et scribe diem in descriptione. Si post nonaginta dies nemo vocavit, dele. Ceterum dies ultimi initus usque ad duas hebdomades tardior esse potest, quia moderatores eum non semper inter se narrant.",
  "task": "Inveni **usores** qui 90 dies quieti sunt, et rationes quarum tessera numquam exspirat. Serva nomina **computatrorum** quietorum (`Name`, `LastLogonDate`) in `C:\\Reports\\inactive-computers.csv`. Noli quicquam mutare.",
  "key": "90 dies quieta: fac inhabilem, scribe diem, exspecta, postea dele.",
  "linux": "`lastlog -b 90`, pro tota societate.",
  "anatomy": [
   "rationes quae quietae fuerunt",
   "nonaginta dies",
   "homines, non computatra"
  ]
 },
 "s3-ends": {
  "title": "Ratio cum fine",
  "body": "Quaedam rationes ab initio temporariae sunt: tirones, consiliarii, inspectores. Finis earum primo die notus est, et ultimo die nemo de eo cogitat. Scribe igitur eum ubi sponte valet.\n\n`Set-ADAccountExpiration` rationi finem dat. Ex eo momento inire iam non potest, quisquis feriatus est. Dies momentum est **ex quo** finita est. Si tricesimus ultimus dies laboris est, pone tricesimum primum, aut primum proximi mensis.\n\nRatio exacta neque inhabilis neque deleta est. Exspectat. Si opus producitur, novum diem ponis, et omnia sunt ut erant. `Clear-ADAccountExpiration` finem removet, et ad hoc bona causa tibi opus esse debet.",
  "task": "Consiliaria Kim Moreau (`k.moreau`) vobis laborat usque ad **31 Decembris 2026**, et is ultimus dies laboris est. Pone finem rationis ita ut ille dies adhuc valeat. Deinde proba per `Get-ADUser`.",
  "key": "Si finem primo die nosti, pone eum primo die.",
  "linux": "`chage -E 2027-01-01 name`.",
  "anatomy": [
   "haec ratio",
   "initio huius diei finitur"
  ]
 },
 "s3-sc-lockout": {
  "title": "Casus: Iterum clausa, et iterum",
  "body": "Daniel die Veneris tesseram mutavit. Ex eo ratio eius omni hora se claudit, quamquam omnia recte scribit. Officina auxilii eum quater reseravit. «Sceleratus mihi videor», ait.\n\nAlicubi machina adhuc vetere tessera eius utitur, urbane et sine fatigatione. Moderator dominii omnem clausuram ut eventum `4740` scribit, et in eo nomen computatri est quod eam effecit.",
  "key": "Reserare non est reparare. Eventus 4740 machinam nominat quae veterem tesseram habet.",
  "hint": "Officia constituta, ministeria, disci coniuncti, telephona: in his locis veteres tesserae supersunt. Eventus tibi dicit in qua machina quaeras.",
  "goals": [
   "Inveni in actis Security `DC01` (eventus 4740) computatrum quod Danielem excludit.",
   "In hoc computatro inveni officium constitutum quod vetere tessera Danielis currit, et fac id inhabile.",
   "Resera rationem, **postquam** causam removisti.",
   "Scribe in `C:\\Reports\\lockout.txt` quod computatrum et quod officium fuerit."
  ]
 },
 "s3-sc-monday": {
  "title": "Casus: Primus dies, 07:45",
  "body": "Rafael Costa hodie ut dux vigiliae in horreo incipit. Rationem collega die Veneris hora quinta paravit. Invenis eam, et discis quid «parata» hora quinta diei Veneris significet: inhabilis est, in falso loco iacet, nullam officinam et nullos greges habet.\n\nPost quindecim minuta ad portam erit. Accessu domo quoque eget, ad quem grex nomine `GG-VPN-Users` est.",
  "key": "Ultimum fac habilem. Ratio perfecta esse debet antequam vivit.",
  "hint": "Attributum, locus, greges, tessera, habilis. Habilem fac ultimum, ut ratio plena sit cum expergiscitur.",
  "goals": [
   "Pone officinam `Warehouse` in rationem eius (`r.costa`).",
   "Move eam in `OU=Warehouse,OU=Staff,DC=harborpine,DC=example`.",
   "Adde eam gregibus `GG-Warehouse` et `GG-VPN-Users`, et nulli alii.",
   "Pone novam tesseram quam mutare debet, et fac rationem habilem."
  ]
 },
 "s3-sc-rename": {
  "title": "Casus: Officina novum nomen accipit",
  "body": "Ex hodierno die horreum **Logistics** vocatur. Concilium id decrevit, libum erit, et index inscriptionum ante horam decimam rectus esse debet.\n\nMuta officinam omnium qui ibi laborant. Grex `GG-Warehouse` nomen suum servat, quia iura ex eo pendent. Et officina hominum indicem eorum vult qui mutati sunt: `C:\\Reports\\logistics.csv` cum `Name` et `Department`. Rationes inhabiles quoque mutantur, sed ad indicem non pertinent.",
  "key": "Primum index, deinde mutatio, utrumque eodem colo.",
  "hint": "Primum specta cum colo. Si index rectus est, mitte eundem indicem ad proximum mandatum.",
  "goals": [
   "Nemo iam in officina `Warehouse` laborat. Omnes qui in ea erant nunc in `Logistics` sunt.",
   "Ceterae officinae tactae non sunt, et grex sodales suos adhuc habet.",
   "Index officinae hominum tres ipsos homines activos continet."
  ]
 },
 "s3-check": {
  "title": "Probatio scientiae: Active Directory",
  "q": [
   [
    "Quid interest inter gregem et OU?",
    [
     "Grex accessum dat, OU optiones accipit",
     "Grex computatra continet, OU homines continet",
     "Nihil",
     "OU grex moderatorum est"
    ],
    "Homo in una OU est et in tot gregibus quot opus est."
   ],
   [
    "Ratio omni hora clauditur. Qui eventus in moderatore dominii computatrum nominat quod id efficit?",
    [
     "`4740`",
     "`4625`",
     "`1074`",
     "`7036`"
    ],
    "4740 agrum Caller Computer Name continet."
   ],
   [
    "Optio ex novo GPO in computatrum non advenit. Quid primum inspicis?",
    [
     "`gpresult /r` in hoc computatro",
     "Acta eventuum servitoris fasciculorum",
     "Versionem PowerShell",
     "Servitorem DHCP"
    ],
    "Ostendit quae regulae adhibitae et quae exclusae sint, et cur."
   ],
   [
    "Cur `Get-ADUser -Filter * | Where-Object Department -eq Finance` malus mos est?",
    [
     "Servitor omnem rationem mittit, et tu plerasque abicis",
     "Falsos exitus reddit",
     "Rationes claudit",
     "Pluribus iuribus eget"
    ],
    "Pone condicionem in `-Filter`, ut moderator dominii quaerat."
   ],
   [
    "Aliquis vocat, se dominum esse dicit, et statim novam tesseram vult. Quid facis?",
    [
     "Proba hominem, exempli gratia numerum notum revocando",
     "Restitue eam, quia dominus est",
     "Mitte eam per epistulam",
     "Fini vocationem"
    ],
    "Pressio et auctoritas instrumenta sunt fraudis per homines."
   ],
   [
    "Horologia in sede altera octo minutis tarda sunt. Quid fit?",
    [
     "Kerberos initus recusat",
     "Nihil",
     "Solae epistulae falsum tempus habent",
     "DNS valere desinit"
    ],
    "Kerberos ab initio discrimen quinque minutorum ad summum accipit."
   ],
   [
    "Daniel accessu ad scrinium eget. Quae est pura via?",
    [
     "Pone eum in gregem qui ius habet",
     "Inscribe eum apud scrinium",
     "Da ei tesseram collegae",
     "Pone eum in `Domain Admins`"
    ],
    "Iura gregum sunt. Tum post quinque annos adhuc scis cur."
   ],
   [
    "Ultimus dies laboris consiliariae est 30 Iunii. Quem diem finis ponis?",
    [
     "1 Iulii",
     "29 Iunii",
     "30 Iunii",
     "31 Decembris"
    ],
    "Ratio initio eius diei finitur quem nominas."
   ],
   [
    "14 rationes invenis quae 90 dies quietae sunt. Quid nunc?",
    [
     "Fac eas inhabiles, nota diem, postea dele",
     "Statim dele eas",
     "Da eis novas tesseras",
     "Neglege eas"
    ],
    "Fortasse aliquis cum infante domi est. Inhabilitas decem secundis revocari potest."
   ]
  ]
 }
};
