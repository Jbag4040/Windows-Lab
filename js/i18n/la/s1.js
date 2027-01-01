/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s1, la. The fields are explained at fill() in js/i18n.js.
export default {
 "s-welcome": {
  "title": "Sella abest",
  "body": "In Parte 1 ante computatrum sedebas quod reparabas. Commodum erat, et munus non ita se habet. Servitores Harborpine in conclavi stant quod nemo sine causa intrat. Horreum duas horas abest. Homo qui auxilio eget in telephono est, et inter te et difficultatem rete est, murus ignifer, et quaestio fidei: cur illa machina tibi pareat?\n\nHaec pars quaestionibus eo ordine respondet quo opus eas ponit. Primum discis machinam attingere et mandata in ea exsequi. Deinde hoc adhibes hominibus qui auxilio egent, rationibus, ipsi reti, servitoribus, securitati, et postremo ut machina id sine te faciat.\n\nNovam personam hic sumis. Ex nunc ad `ADM01` sedes, servitorem qui administrationi soli exsistit, et ut `adm-{user}` inisti, quae ratio tua moderatoris est. Fenestra iura elata habet. Hoc significat nullam iam quaestionem poni antequam aliquid fit. Claves voluisti, et ecce eae.\n\n## Undecim capita\n\n- **1. Fundamenta longinqui operis:** sessiones, unum mandatum in multis machinis, SSH, mensa remota\n- **2. Auxilium e longinquo:** ordinatio, programmata, machinae impressoriae, homines\n- **3. Active Directory:** rationes, greges, regulae, moderatores dominii\n- **4. Ministeria retis:** DNS, DHCP, itinera, commutator, fasciculi datorum\n- **5. Servitores et repositoria:** partes, disci, communicationes, situs interretiales, testimonia\n- **6. Securitas:** vestigia, tesserae, firmatio, iura finita\n- **7. Microsoft 365:** Entra ID, epistulae, licentiae, et instrumenta quae numquam in aedificio sunt\n- **8. Custodia et diagnosis:** metiri, comparare, noctem intellegere\n- **9. Automatio:** scripta quibus alii fidere possunt\n- **10. Machinae virtuales et restitutio:** puncta servata, exemplaria, via retro\n- **11. Usus professionis:** mutationes, documenta, prima nox vigiliae\n\nOmnis lectio cum novo reti incipit; itaque Harborpine quotiens vis frangere potes. Cura ut saltem semel velis."
 },
 "s1-trust": {
  "title": "Tres viae in machinam quam numquam videbis",
  "body": "Tres ianuae in machinam Windows longinquam sunt, et quaeque suum ingenium habet.\n\n**PowerShell remota** porta principalis est. Protocollo utitur quod WinRM vocatur, in portu **5985**, aut 5986 cum HTTPS, et obiecta utroque portat. Facta est ad unum mandatum in centum machinis. Nomen portus id non indicat, sed etiam in 5985 res occultantur cum machinae ad dominium pertinent.\n\n**SSH** hospes est ex mundo Unix, et Windows linguam eius didicit. In portu **22** audit, inter omnia systemata valet, et sola ex tribus est quam etiam commutator retis intellegit.\n\n**Mensa remota** in portu **3389** totum quadrum cum mure tibi dat. Mirifica est programmatibus quae nihil nisi fenestras habent, et pessima omnibus quae plus quam semel facere debes. Ea quoque ianua est quam oppugnatores primam temptant; itaque clausa manet ubicumque nemo ea eget.\n\nPost omnes tres eadem quaestio stat: quis es, et quis hoc dicit? In dominio moderator dominii pro te spondet, systemate quod nomen habet a cane tricipite qui inferos custodit: **Kerberos**. Nominibus utitur, non inscriptionibus. Ideo `Enter-PSSession WEB01` statim succedit, dum `Enter-PSSession 10.20.0.30` de hospitibus fidis queritur. Utere nominibus. Kerberos cum numeris non loquitur.\n\nEt una regula de te ipso. Duas rationes habes. Communi epistulas legis et paginas aperis. Ratione moderatoris administras, et nihil aliud. Si adiunctum venenatum sub ratione communi aperitur, unus homo malum diem habet. Si sub altera, societas."
 },
 "s1-cred": {
  "title": "Rectum insigne ad opus",
  "body": "Ad stationem tuam operariam sedes, **communi** ratione initus. Conare hinc mandatum in servitore exsequi: `Invoke-Command -ComputerName WEB01 -ScriptBlock { hostname }`. Rete valet, ministerium respondet, et tamen legis «Access is denied». Hoc rectum est. Ratio tua communis in servitore nihil negotii habet.\n\n`Get-Credential` aliam rationem rogat et nomen ac tesseram in obiecto tuto servat. Id in variabili reponis et mandatis tradis quae eo egent, per `-Credential $cred`. Haec sola mandata validiore ratione currunt. Cetera omnia in fenestra tua communia manent, et de hoc ipso agitur.",
  "task": "Exsequere `hostname` in `WEB01` cum ratione tua communi et lege errorem. Deinde repone testimonia rationis `HARBORPINE\\adm-{user}` in variabili, et exsequere id iterum cum his testimoniis.",
  "key": "Duae rationes: una epistulis, una machinis. Numquam eas misce.",
  "linux": "Scriberes `ssh admin@web01 hostname`. Hic ratio obiectum est quo iterum uti potes.",
  "anatomy": [
   "semel roga, in variabili serva",
   "in hoc servitore",
   "hac ratione",
   "hoc exsequere"
  ]
 },
 "s1-enable": {
  "title": "Aperi ianuam operi remoto",
  "body": "Windows **Server** PowerShell remotam ab initio accipit. Windows in **statione operaria** non accipit, et aliquis id permittere debet. `Enable-PSRemoting` in fenestra cum iuribus elatis omnia simul facit: ministerium `WinRM` incipit, id sponte incipere iubet, et murum igniferum portui 5985 aperit.\n\n`Test-WSMan NAME` quaestio est «paratusne es?» sine initu. Si paucis versibus de protocollo respondet, opus remotum valebit. In societate non de mensa in mensam ad hoc ires. Regula gregis id omnibus machinis facit, ut in capite 3 videbis. Sed semel manu id fecisse debes, ut scias quae tres res rectae esse debeant: **ministerium, genus initii, murus ignifer**.",
  "task": "Proba num haec statio respondeat (`Test-WSMan localhost`). Permitte opus remotum. Proba iterum, et inspice per `Get-Service` num `WinRM` sponte incipiat.",
  "key": "Opus remotum tribus rebus eget: ministerio, genere initii, regula muri igniferi.",
  "linux": "Hoc momentum est quo `openssh-server` instituis et portum 22 aperis."
 },
 "s1-enter": {
  "title": "Intra in machinam",
  "body": "`Enter-PSSession WEB01` sessionem in servitore aperit, et ex eo omnia quae scribis **ibi** currunt. Promptus fit `[WEB01]: PS C:\\...>`. Verbum in uncis quadratis gravissimum verbum in quadro tuo est. Plures servitores casu in falsa fenestra iterum incepti sunt quam per ullum virus.\n\nIn sessione discum, ministeria, acta servitoris habes, sed non mensam. `notepad` fenestram aperiret quam nemo videt; itaque non valet. Circumspice, fac quod facere venisti, et abi per `exit` aut `Exit-PSSession`. Sessio interactiva ad explorandum est. Ad omnia quae iam facere scis, melius instrumentum in proxima lectione est.",
  "task": "Intra in sessionem in `WEB01`. Roga `hostname`, inspice ministerium `W3SVC` (servitorem interretialem) et ultimos 3 eventus actorum System. Deinde abi.",
  "key": "Lege nomen in uncis. Semper. Ante Enter.",
  "linux": "Hoc est `ssh web01`, cum obiectis pro textu."
 },
 "s1-many": {
  "title": "Una sententia, multae machinae",
  "body": "`Invoke-Command` partem scripti ad unam aut mille machinas **simul** mittit, et responsa colligit. `-ComputerName WEB01, FS01` metas nominat, unci curvi opus continent. PowerShell proprietatem `PSComputerName` omni exitui addit, ut scias quis quid dixerit.\n\nCogita ubi opus fiat. In `Invoke-Command FS01 { Get-Service | Where-Object Status -eq Stopped }` servitor eligit et quinque obiecta tibi mittit. Si electio extra uncos stat, servitor omnia mittit et tu domi eligis. Utrumque eundem exitum dat. Primum solum erga rete urbanum est. **A sinistra elige** nunc alteram sententiam habet: ibi elige.",
  "task": "Roga `DC01`, `FS01`, `WEB01`, `PRN01` **uno** mandato de tempore ultimi initii (`Get-CimInstance Win32_OperatingSystem`, intra uncos). Exporta nomen computatri et tempus initii in `C:\\Reports\\boot.csv`.",
  "key": "Intra uncos est ibi. Extra uncos est hic.",
  "linux": "Circuitus per `ssh`, aut Ansible modo ad hoc, iam inclusus et parallelus.",
  "anatomy": [
   "in utraque machina simul",
   "exsequere hoc ibi",
   "et specta responsa hic"
  ]
 },
 "s1-using": {
  "title": "Porta aliquid tecum",
  "body": "Altera machina variabiles tuas non novit. `$name = 'Spooler'; Invoke-Command WEB01 { Get-Service $name }` ministerium sine nomine rogat, quia ibi `$name` vacua est. Scribe `$using:name`, et PowerShell valorem hinc sumit et in sarcinam ponit.\n\nAltera via est pars `param` cum `-ArgumentList`, quam in vetustioribus scriptis videbis. Si pluribus gradibus in eadem machina eges, aperi sessionem quae manet: `$s = New-PSSession WEB01`. Omne `Invoke-Command -Session $s` eodem loco currit, variabilium suarum meminit, et tempus novi initus servat. `Copy-Item file -ToSession $s` fasciculos per eam mittit, etiam cum nulla communicatio fasciculorum est. Claude eam per `Remove-PSSession $s`.",
  "task": "Pone nomen `Spooler` in variabilem et roga `PRN01` de hoc ministerio per `$using:`. Deinde aperi sessionem `$s` ad `WEB01`, crea ibi scrinium `C:\\Tools`, transcribe in id `C:\\Windows\\win.ini` hinc per sessionem, et claude sessionem.",
  "key": "$using: valorem hinc in sarcinam ponit.",
  "linux": "Per `ssh` cum virgulis pugnares ut variabilem traderes. `$using:` hanc pugnam tibi parcit.",
  "anatomy": [
   "valor hic",
   "in altera machina",
   "utere valore hinc"
  ]
 },
 "s1-hop": {
  "title": "Secundus saltus",
  "body": "Ecce error qui omni moderatori Windows vesperum constitit. Ex sessione in `WEB01` fasciculum in `FS01` aperire conaris, et dicit «Access is denied». Eadem ratio eundem fasciculum a mensa tua aperit. Iura omnino recta sunt.\n\nExplicatio: `WEB01` scit te **esse** te, quia dominium id dixit. Sed tesseram tuam ei non dedisti; itaque tertiae machinae te quis sis probare non potest. Hic est **secundus saltus** (second hop), et custodia est. Aliter omnis servitor quem visitas nomine tuo agere posset. Optimum responsum est saltum vitare: roga utramque machinam a mensa tua, aut porta fasciculum ipse per duas sessiones. Est optio quae tesseram simul mittit (CredSSP). Noli eam tangere, quia servitor captus tum rationem tuam moderatoris possideret.",
  "task": "Vide errorem: exsequere `Get-ChildItem \\\\FS01\\Software` **in** `WEB01`. Deinde solve id sine secundo saltu: transcribe `vpn-client.msi` ex `\\\\FS01\\Software` in `C:\\Windows\\Temp` in `WEB01`, a mensa tua laborans.",
  "key": "Noli tesseram tuam in iter mittere. I ipse ad utrumque locum.",
  "linux": "Per SSH quaestio est de agente transmittendo, et consilium idem: noli, si circumire potes.",
  "anatomy": [
   "dominium pro te spondet",
   "primus saltus: valet",
   "secundus saltus: WEB01 pro te spondere non potest"
  ]
 },
 "s1-ssh": {
  "title": "SSH cum clave",
  "body": "Windows Server 2025 servitorem OpenSSH iam continet, sed exstinctus est. Incipe ministerium `sshd`, iube id sponte incipere, et permitte portum 22 in muro ignifero. Postea `ssh adm-{user}@WEB01` ex Windows, Linux, telephono valet.\n\nTesserae divinari possunt, claves non possunt. `ssh-keygen -t ed25519` par facit. Pars privata in scrinio tuo `.ssh` manet et hanc machinam numquam relinquit. Pars publica (`.pub`) ad servitorem it. Windows hic regulam propriam habet quae homines Linux miratur: sodalibus gregis **Administrators** claves non in scrinio domestico sunt, sed in uno fasciculo omnibus communi: `C:\\ProgramData\\ssh\\administrators_authorized_keys`.",
  "task": "In `WEB01`: incipe `sshd`, iube id sponte incipere, et permitte portum TCP 22 introrsum. Crea hic par clavium per `ssh-keygen -t ed25519`. Pone clavem tuam publicam in rectum fasciculum in `WEB01`, et exsequere `ssh adm-{user}@WEB01 hostname`.",
  "key": "Clavis privata numquam iter facit. Moderatoribus publica in ProgramData it.",
  "linux": "Eadem instrumenta, praeter `administrators_authorized_keys`, quod moderatoribus in locum `~/.ssh/authorized_keys` succedit.",
  "anatomy": [
   "coniunge",
   "hoc usore, ad hanc machinam",
   "unum mandatum exsequere et redi"
  ]
 },
 "s1-rdp": {
  "title": "Aperi mensam remotam, et iterum claude",
  "body": "Interdum programma nihil nisi fenestras habet, et quadro eges. Mensa remota ab initio exstincta est, et duobus gradibus aperitur. In registro valor `fDenyTSConnections` `0` esse debet: licet cum non negatur. Et grex muri igniferi `Remote Desktop` habilis esse debet.\n\nUtrumque e longinquo uno `Invoke-Command` facere potes. Deinde `mstsc /v:WEB01` coniungit. Cum finivisti, claude ianuam iterum. Portus mensae remotae qui duobus annis ante «in hodiernum tantum» apertus est inter frequentissimas portas oppugnatorum est. `quser /server:WEB01` ostendit quis inierit, et quis tantum discesserit sessione currente relicta.",
  "task": "Permitte mensam remotam in `WEB01` (registrum et murus ignifer) et proba per `Test-NetConnection WEB01 -Port 3389`. Deinde claude iterum: valor `1`, grex muri igniferi inhabilis.",
  "key": "fDeny = 0 significat licere. Et qui ianuam aperit, eam quoque claudit.",
  "linux": "Nihil pari gratia respondet. Transmissio X11 numquam in officium pervenit.",
  "anatomy": [
   "in hac clave registri",
   "noli coniunctiones negare",
   "et aperi murum igniferum ad hoc"
  ]
 },
 "s1-cim": {
  "title": "Roga nec immigra",
  "body": "`Invoke-Command` paulisper in alteram machinam immigrat et aliquid ibi exsequitur. Saepe nihil exsequi vis. Tantum aliquid scire vis: quantum memoriae, quod exemplar, ex quo tempore. Ad hoc quietior via est. `Get-CimInstance` **copiam datorum** rogat quam omne Windows de se ipso servat, et per rete rogare potest.\n\nTabulae longa nomina habent. `Win32_OperatingSystem` versionem et ultimum initium novit. `Win32_ComputerSystem` exemplar et memoriam novit. `Win32_BIOS` numerum serialem novit. `Win32_LogicalDisk` discos novit.\n\nSi plures quaestiones easdem machinas rogas, aperi semel **sessionem CIM** et utere ea iterum. Tum initus semel fit, non quotiens. Multa alia mandata quoque parametrum `-CimSession` noverunt: `Get-Volume`, `Get-NetAdapter`, `Get-SmbShare`, `Get-ScheduledTask`.",
  "task": "Aperi sessiones CIM ad `WS-021`, `WS-033`, `WS-047`. Lege per eas systema operandi (`Win32_OperatingSystem`) et BIOS (`Win32_BIOS`). Serva `PSComputerName` et `SerialNumber` in `C:\\Reports\\serials.csv`. Deinde claude sessiones.",
  "key": "Ut aliquid scias: Get-CimInstance. Ut aliquid facias: Invoke-Command.",
  "linux": "Nihil omnino simile est. Proximi cognati sunt `dmidecode`, `/proc`, `/sys`, in unam copiam datorum cum una lingua collecti.",
  "anatomy": [
   "aperi duas sessiones",
   "lege hanc tabulam",
   "in utraque machina",
   "claude eas iterum"
  ]
 },
 "s1-carry": {
  "title": "Porta fasciculos per ianuam",
  "body": "Interdum fasciculus ad alteram machinam ire aut inde venire debet. Vetus via communicatio moderatorum est: `\\\\WS-021\\C$` discus C: alterius computatri est, solis moderatoribus apertus. `Copy-Item` eam ut quodlibet scrinium tractat. Portu 445 eget.\n\nIn multis retibus hic portus inter computatra clausus est, et iure, quia programmata noxia eum amant. Tum fasciculum per ianuam mittis quae iam aperta est: sessionem. `Copy-Item -ToSession $s` eum illuc portat, et `-FromSession $s` eum reducit.\n\nCave partem. Via in initio semper ad latus pertinet ubi fasciculus **est**, et `-Destination` ad latus quo **it**.",
  "task": "Aperi sessionem ad `WS-021`. Affer `C:\\Logs\\agent.log` inde in `C:\\Reports` in computatro tuo. Deinde porta `C:\\Reports\\agent.conf` in `C:\\ProgramData` in `WS-021`. Claude sessionem.",
  "key": "ToSession illuc portat, FromSession reducit. Prima via est ubi fasciculus est.",
  "linux": "`scp file host:` et `scp host:file .`, nisi quod sessio variabilis est.",
  "anatomy": [
   "aperi sessionem",
   "hunc fasciculum hinc",
   "in hoc scrinium ibi",
   "per hanc ianuam"
  ]
 },
 "s1-winrs": {
  "title": "Parva vetus clavis",
  "body": "Aliquando ad machinam sedebis in qua solus promptus mandatorum est, aut fasciculum mandatorum anni 2009 invenies quem nemo tangere audet. Ad hoc est **winrs**: parva soror operis remoti, ad `cmd` facta. Eodem ministerio et eodem portu 5985 utitur.\n\n`winrs -r:WS-021 ipconfig` unum mandatum ibi exsequitur et responsum hic ostendit. Textum accipis, non obiecta. Ad celerem aspectum sufficit, et facile scribitur.\n\nQuaedam ex veteribus instrumentis ne hoc quidem egent. `tasklist /s WS-021`, `query user /server:WS-021`, `sc \\\\WS-021 query Spooler`, `shutdown /m \\\\WS-021`: omnia ipsa rogant, per alios portus. Nota quodque nomen computatri suo modo scribere. PowerShell hominibus inventa est quos huius taedebat.",
  "task": "In prompto mandatorum: exsequere `hostname` et `ipconfig` in `WS-033` per `winrs`. Deinde roga idem computatrum per `tasklist /s` de processibus, et per `sc` de ministerio `Spooler`.",
  "key": "winrs ad celerem aspectum ex cmd. Ad cetera omnia: Invoke-Command.",
  "linux": "`ssh host command`, et nihil ultra.",
  "anatomy": [
   "exsequere per WinRM",
   "in hac machina",
   "hoc mandatum"
  ]
 },
 "s1-sc-silent": {
  "title": "Casus: Servitor qui te non admittit",
  "body": "`Invoke-Command PRN01 { hostname }` heri valebat. Hodie servitor impressionis recusat. Homines adhuc imprimere possunt; vivit igitur. Aliquis proxima nocte in eo «securitatem emendavit», et ille aliquis in aeroplano est.\n\nPorta principalis ab intra clausa est. Sed Windows instrumenta remota habebat multo ante PowerShell, et alia ianua utuntur. Cogita de veteri mandato quod nomen cum duabus lineis obliquis inversis ante se accipit.",
  "key": "Semper alteram ianuam nosce. sc.exe \\\\NAME aperit cum PowerShell non potest.",
  "hint": "sc.exe \\\\SERVER cum moderatore ministeriorum directe loquitur, per RPC. WinRM non eget.",
  "goals": [
   "Ostende servitorem vivere, sed portum 5985 non respondere.",
   "Inveni causam instrumento quod WinRM non eget.",
   "Repara ministerium ut nunc et post novum initium currat.",
   "Proba: exsequere `hostname` in `PRN01` per PowerShell remotam."
  ]
 },
 "s1-sc-inventory": {
  "title": "Casus: Quid vere habemus?",
  "body": "Societas cautionum scire vult quos servitores Harborpine possideat, qua versione Windows utantur, et quantum spatii in discis systematis liberum sit. «Ante meridiem», ait epistula, quae hora 11:20 advenit.\n\nRoga omnes simul: `DC01`, `DC02`, `FS01`, `WEB01`, `PRN01`, `HV01`. Unus nunc ipsum in aliud armarium movetur nec respondebit. Societas cautionum hoc quoque discere debet, neque indicem accipere cui tacite una machina deest.",
  "key": "Relatio dicere debet quid nesciat. Versus qui deest mendacium urbanitatis est.",
  "hint": "Strue intra uncos unum [pscustomobject] cum tribus proprietatibus. Deinde compara indicem tuum cum nominibus quae redierunt.",
  "goals": [
   "Crea `C:\\Reports\\servers.csv` cum uno versu pro quoque servitore qui respondet. Nomen, versionem Windows (`Caption`), et spatium liberum disci C continere debet.",
   "Scribe nomina servitorum qui non responderunt in `C:\\Reports\\missing.txt`."
  ]
 },
 "s1-sc-fivefiles": {
  "title": "Casus: Quinque fasciculi eodem nomine",
  "body": "Mercator programmatis titulorum acta cuiusque stationis operariae videre vult. «Quaeso, quinque fasciculos nobis mittite.» In quoque computatrorum `WS-021`, `WS-033`, `WS-047`, `BR2-WS03`, `BR2-WS07` vocatur `C:\\ProgramData\\LabelHub\\service.log`.\n\nQuinquies idem nomen: si eos simpliciter in unum scrinium transcribis, in fine unus supererit. Da cuique nomen computatri sui.",
  "key": "Collige ex multis, et pone originem in nomen.",
  "hint": "Circuitus per nomina, et nomen computatri in nomine metae.",
  "goals": [
   "Affer omnia quinque acta in `C:\\Reports\\logs`, cum nomine computatri in nomine fasciculi (exempli gratia `WS-021.log`).",
   "Inveni in quibus computatris `ERROR` sit, et scribe nomina eorum in `C:\\Reports\\label-errors.txt`, unum per versum.",
   "Nihil in computatris mutavisti."
  ]
 },
 "s1-check": {
  "title": "Probatio scientiae: Fundamenta longinqui operis",
  "q": [
   [
    "Quo portu PowerShell remota ab initio utitur?",
    [
     "5985",
     "3389",
     "22",
     "443"
    ],
    "5985 est WinRM per HTTP, rebus in dominio occultatis. 5986 est WinRM per HTTPS."
   ],
   [
    "`Invoke-Command WEB01 { Get-Service $name }` nihil utile reddit, quamquam `$name` valorem habet. Cur?",
    [
     "Variabilis hic tantum est; scribe `$using:name`",
     "Ministerium non exsistit",
     "Opus remotum variabiles vetat",
     "Unci curvi rotundi esse debent"
    ],
    "Pars scripti alio loco currit. `$using:` valorem secum fert."
   ],
   [
    "Cur `Enter-PSSession 10.20.0.30` deficit cum `Enter-PSSession WEB01` valeat?",
    [
     "Kerberos nominibus utitur; inscriptio TrustedHosts aut HTTPS requirit",
     "Inscriptio falsa est",
     "Portus 5985 inscriptionibus clausus est",
     "DNS fractum est"
    ],
    "Dominium pro nomine spondere potest, non pro numero."
   ],
   [
    "In sessione in WEB01 communicationem in FS01 aperire non potes, sed a mensa tua potes. Quid est?",
    [
     "Secundus saltus: WEB01 tibi fidem apud FS01 facere non potest",
     "Falsum ius in communicatione",
     "Murus ignifer inter servitores",
     "Littera disci deest"
    ],
    "Tessera tua ad WEB01 missa non est, et hoc bonum est."
   ],
   [
    "Ubi electio stare debet ut reti parcatur?",
    [
     "Intra uncos `Invoke-Command`",
     "Post `Invoke-Command`, apud te",
     "In proprio scripto",
     "In fasciculo exportato"
    ],
    "Intra uncos machina longinqua eligit et solum exitum mittit."
   ],
   [
    "WinRM in servitore stat. Quomodo id e longinquo incipis?",
    [
     "`sc.exe \\\\SERVER start WinRM`",
     "`Enter-PSSession SERVER`",
     "`Invoke-Command SERVER { Start-Service WinRM }`",
     "`Test-WSMan SERVER`"
    ],
    "Cetera tria ipsa WinRM egent. `sc.exe` RPC utitur."
   ],
   [
    "Tantum numeros seriales trium computatrorum scire vis. Quid optime convenit?",
    [
     "`Get-CimInstance Win32_BIOS -ComputerName ...`",
     "`Enter-PSSession`, ter",
     "`Restart-Computer`",
     "`Copy-Item -FromSession`"
    ],
    "Ut aliquid scias, roga copiam datorum machinae. Immigrare non necesse est."
   ],
   [
    "Portus 445 inter te et computatrum clausus est, sed opus remotum valet. Quomodo fasciculum illuc fers?",
    [
     "`Copy-Item ... -ToSession $s`",
     "`Copy-Item ... \\\\PC\\C$`",
     "Portum 445 omnibus aperi",
     "Fieri non potest"
    ],
    "Sessio ianua est iam aperta, et fasciculos portare potest."
   ],
   [
    "Ad machinam sedes quae solum `cmd` habet. Quomodo `ipconfig` in `WS-021` exsequeris?",
    [
     "`winrs -r:WS-021 ipconfig`",
     "`ipconfig \\\\WS-021`",
     "`cd \\\\WS-021`",
     "`ping WS-021 ipconfig`"
    ],
    "winrs opus remotum est prompto mandatorum, per idem ministerium."
   ]
  ]
 }
};
