/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s6, la. The fields are explained at fill() in js/i18n.js.
export default {
 "s6-think": {
  "title": "Quid fur quaerat",
  "body": "Plerique impetus ingeniosi non sunt. In pelliculis aliquis celerrime scribit et dicit «intus sum». Re vera aliquis rationem solvendam quadringentis societatibus adiunctam mittit et ad prandium it. Post prandium undecim homines eam aperuerunt, et unus eorum nimis multa iura habebat.\n\nQuod sequitur exemplar habet. Programma quod cum ratione venit in **uno** computatro circumspicit. Tesseras in fasciculis et in memoria quaerit. Si moderator localis eandem tesseram in omni computatro habet, iam omnia computatra tenet. Vetera protocolla ut **SMB 1** quaerit, servitores sine renovationibus, rationem ministerii cum tessera anni 2019. De machina ad machinam it, tacite, saepe per hebdomades, donec moderatorem dominii invenit qui alicubi iniit. Tum exemplaria servata delet. Et tum societas rubra verba in omnibus quadris videt.\n\nMense Maio anni 2017 programma nomine **WannaCry** hoc sine ullo humano auxilio fecit. Per foramen in SMB 1 de computatro ad computatrum saluit, et paucis diebus plus quam ducenta milia computatrorum in fere 150 terris attigit, inter quae valetudinaria. Renovatio quae foramen clausit iam fere duos menses praesto erat.\n\nSi exemplar iterum spectas, vides omnem gradum furis aliqua re egere quam tu regis. Renovationes. Alia tessera localis cuique machinae. Pauca iura. Portus clausi. Acta quae aliquis legit. Exemplaria quae nemo delere potest. Nihil horum animum movet, et nemo umquam tibi gratias aget pro impetu qui non accidit. Sed hoc caput de his ipsis taediosis rebus est, quia valent.\n\nUna regula super omnes stat: **quam paucissima iura**. Omnis homo, omne programma, omnis servitor ea iura accipit quibus opus eget, et nulla propter commoditatem. Cum aliquis rogat «nonne simpliciter moderator esse possum?», benignum responsum quaestio est: «Quid accurate facere vis?» Plerumque via minor est."
 },
 "s6-defender": {
  "title": "Suntne omnes tuti?",
  "body": "Windows suum antivirale secum fert, **Microsoft Defender**, et bonum est dum currit et recens est. Num ita sit, `Get-MpComputerStatus` tibi dicit. Duo valores plurimum valent: `RealTimeProtectionEnabled` `True` esse debet, et `AntivirusSignatureAge` 0 aut 1. Numerus dierum est ab ultima renovatione definitionum.\n\nIn una machina hoc parva res est. In omnibus machinis sententia de societate est. Roga igitur omnes simul et secerne eas quae falsae sunt. Tutela in uno computatro exstincta notabilior est quam vetus definitio, quia definitiones non consulto senescunt, sed tutelam aliquis exstinguere debet. Roga quis, et cur, antequam eam iterum accendis.",
  "task": "Proba sex computatra `WS-021`, `WS-033`, `WS-047`, `BR2-WS03`, `BR2-WS07`, `FS01`. Renova definitiones ubi veteres sunt, et accende tutelam praesentem ubi exstincta est (`Set-MpPreference -DisableRealtimeMonitoring $false`). Incipe ibi celerem perscrutationem.",
  "key": "Veteres definitiones casus sunt. Exstinctum consilium est. Roga cuius.",
  "linux": "Simillima sunt `freshclam` et `clamdscan`, sed semper activum.",
  "anatomy": [
   "roga omnes",
   "retine solos qui te sollicitant"
  ]
 },
 "s6-laps": {
  "title": "Una tessera pro sexaginta ianuis",
  "body": "Omne computatrum Windows moderatorem localem habet. Si haec ratio ubique eandem tesseram habet, quia computatra ex una imagine instituta sunt, qui eam ex una machina furatur pro omnibus habet. Haec per annos machina scansoria omnis oppugnatoris erat.\n\n**Windows LAPS** (Local Administrator Password Solution) cuique computatro suam tesseram fortuitam dat, eam in Active Directory servat, et saepe mutat. Eam tum tantum quaeris cum ea eges: `Get-LapsADPassword WS-047 -AsPlainText`. Postquam ea usus es, aut eam per telephonum legisti, fac ut exspiret, et computatrum novam excogitabit. Tessera quam duo homines noverunt iam otium suum incepit.",
  "task": "Quaere tesseram moderatoris localis `WS-047`. Noli eam in fasciculum scribere. Deinde fac ut nunc exspiret per `Set-LapsADPasswordExpirationTime`, et proba indicem novam ostendere.",
  "key": "Cuique ianuae sua clavis, et nova sera post quemque usum.",
  "linux": "Nihil omnino par est. Proximum consilium est una tessera root pro quoque servitore in arca tuta.",
  "anatomy": [
   "roga indicem",
   "de hoc computatro",
   "legibilem, quia nunc scribere eam debeo"
  ]
 },
 "s6-smb": {
  "title": "Vetus amicus abire debet",
  "body": "SMB lingua est communicationum fasciculorum. Versio 1 ex annis octogesimis est. Nullam veram tutelam novit, et WannaCry per eam iter fecit. Recens Windows eam iam non instituit, sed servitores iterum iterumque renovati interdum eam adhuc habent, una cum instrumento legendi in hypogeo quod ea, ut aiunt, eget.\n\nInveni eam per `Get-SmbServerConfiguration`, et exstingue per `Set-SmbServerConfiguration -EnableSMB1Protocol $false`. Dum ibi es, `-RequireSecuritySignature $true` postulat ut omnis nuntius signatus sit, ne quis in medio eum mutare possit. Novae versiones Windows hoc iam postulant. Si postea instrumentum in hypogeo desinit, non fregisti id. Invenisti.",
  "task": "Roga omnes sex servitores (`DC01`, `DC02`, `FS01`, `WEB01`, `PRN01`, `HV01`) num SMB 1 habile sit. Exstingue id ubi accensum est, et postula ibi quoque signationem. Roga iterum.",
  "key": "Vetus instrumentum non fregisti. Invenisti.",
  "linux": "`server min protocol = SMB2` in `smb.conf`.",
  "anatomy": [
   "optiones ministerii fasciculorum",
   "noli iam versionem 1 loqui",
   "et signa omnem nuntium",
   "sine quaestione"
  ]
 },
 "s6-4625": {
  "title": "Lege conatus irritos",
  "body": "Omnis initus irritus eventum `4625` in actis Security relinquit, et omnis felix `4624`. Unus conatus irritus digitus lapsus est. Quattuor ex ipsius Priyae computatro, quos successus sequitur, dies Lunae sunt. Triginta ex una inscriptione externa, cum nominibus ut `admin`, `test`, `backup`, aliquis est qui ianuas viae temptat.\n\nUt exemplar videas, sume campos ex eventibus. In `Properties` sunt, aut eos ex textu nuntii per expressionem regularem legis. Deinde `Group-Object` pro te numerat: pro quaque inscriptione, et pro quaque ratione. Quaestio semper eadem est, et tres partes habet. **Unde? Quo nomine? Et fuitne postea successus?** Sola tertia decernit num hac nocte dormias.",
  "task": "In `WEB01` numera initus irritos (`4625`) pro quaque inscriptione originis. Scribe inscriptionem cum plurimis irritis in `C:\\Reports\\source.txt`. Deinde proba num successus (`4624`) ex hac inscriptione sit, et adde fasciculo versum `Success: yes` aut `Success: no`.",
  "key": "Unde, quo nomine, et num successit?",
  "linux": "`grep 'Failed password' auth.log | awk ... | sort | uniq -c | sort -rn`.",
  "anatomy": [
   "omnes initus irriti",
   "sume inscriptionem ex textu",
   "et numera"
  ]
 },
 "s6-audit": {
  "title": "Dic Windows quid meminerit",
  "body": "Acta Security id tantum continent quod **regula inspectionis** (audit policy) iubet. Ab initio quaedam notabilia desunt, exempli gratia quae programmata incepta sint. Post casum haec prima quaestio omnis periti est: quid in hac machina cucurrit, quando, et quis incepit? Si nemo id antea accendit, responsum est umeros tollere.\n\n`auditpol /get /category:*` regulam praesentem ostendit, et `auditpol /set` unum subgenus mutat. Cum `Process Creation` Windows eventum `4688` pro omni programmate scribit. Plures eventus plus spatii poscunt; auge igitur simul acta: `wevtutil sl Security /ms:1073741824` eis 1 GB dat. Acta quae tantum ad hodiernum mane pertinent ephemeris unius paginae sunt.",
  "task": "In `FS01` ostende regulam inspectionis. Habilem fac inspectionem successuum pro `Process Creation`, et da actis Security maximam magnitudinem 1 GB (1073741824 octeti). Proba regulam iterum.",
  "key": "Cras legere non potes quod hodie non scribis.",
  "linux": "`auditctl -a always,exit -S execve` pro `auditd`.",
  "anatomy": [
   "muta regulam inspectionis",
   "pro programmatibus inceptis",
   "scribe eventum pro quoque"
  ]
 },
 "s6-bitlocker": {
  "title": "Computatrum gestabile in tramine",
  "body": "Si quis computatrum gestabile in tramine obliviscitur, tessera in quadro initus nihil tuetur. Inventor discum extrahit, alteri computatro coniungit, et legit. **BitLocker** discum occultat, ut strepitum tantum legat. Clavis in parva lamella computatri iacet, TPM, et usor nihil horum animadvertit.\n\nAd diem quo lamella suspicari incipit, exempli gratia post reparationem, est **clavis restitutionis** cum 48 numeris. Extra computatrum servanda est, et antequam ea eges. Ordo igitur est: `Add-BitLockerKeyProtector` hanc clavem creat, `Backup-BitLockerKeyProtector` eam in Active Directory scribit, et tum demum `Enable-BitLocker` occultare incipit. Occultatio sine clave restitutionis servata efficacissima via est dominum excludendi.",
  "task": "Inveni quod ex `WS-021`, `WS-033`, `WS-047` occultatum non sit. In hoc: adde tesseram restitutionis ad `C:`, serva eam in Active Directory, et deinde habilem fac BitLocker cum TPM.",
  "key": "Primum serva clavem restitutionis, deinde perde computatrum.",
  "linux": "LUKS cum `cryptsetup`, et `systemd-cryptenroll` pro TPM.",
  "anatomy": [
   "occulta hunc discum",
   "lamella in computatro clavem tenet",
   "solam partem adhibitam: multo celerius in nova machina",
   "incipe nunc, et non post proximum novum initium"
  ]
 },
 "s6-jea": {
  "title": "Iura ad unum ipsum opus",
  "body": "Auxilium usorum ministerium imprimendi in `PRN01` iterum incipere posse debet. Ad hoc moderatores servitoris esse non debent. **Just Enough Administration** (JEA) introitum aedificat per quem homines solis mandatis uti possunt quae tu sinis. Cetera omnia eis non exsistunt, ne `Get-ChildItem` quidem.\n\nDuobus gradibus eges. `New-PSSessionConfigurationFile` introitum in fasciculo describit: `-SessionType RestrictedRemoteServer` omnia aufert, `-RoleDefinitions` gregem nominat et pauca mandata quae recipit, et `-RunAsVirtualAccount` opus sub ratione temporaria currere sinit. `Register-PSSessionConfiguration` eum sub nomine aperit. Auxilium usorum per `-ConfigurationName PrintDesk` se coniungit.",
  "task": "In `PRN01` crea fasciculum `C:\\ProgramData\\PrintDesk.pssc` pro grege `HARBORPINE\\GG-PrintOperators` cum solis `Get-Service` et `Restart-Service`, et adscribe eum ut `PrintDesk`. Ad probationem ratio tua membrum huius gregis est. Ex `ADM01` exsequere `Get-Service Spooler` per hunc introitum, et deinde tempta `Get-Process` ut videas id negari.",
  "key": "Noli anulum clavium tradere. Aperi unum loculum.",
  "linux": "Severus versus in `sudoers` qui solum `systemctl restart cups` sinit.",
  "anatomy": [
   "describe introitum",
   "nihil licet",
   "nisi quod huic gregi",
   "his duobus mandatis uti licet",
   "cum ratione moderatoris temporaria"
  ]
 },
 "s6-friendly": {
  "title": "Amicissimus impetus in mundo",
  "body": "Pleraeque irruptiones sine ulla arte technica incipiunt. Aliquis epistulam scribit, aut vocat, et benignus est.\n\nNova operaria, secunda hebdomas. Per telephonum: «Salve, Mark sum ex officina computatrorum, cistam epistularum tuam nunc movemus. Mox codicem in telephono tuo accipies. Potesne eum mihi legere? Aliter epistulae tuae hac nocte perierint.» Vox grata est, post eum alii homines per telephonum loquuntur. Sex numeros legit. Hoc omne fuit.\n\nValet quia bonis moribus utitur. Homines adiuvare volunt. Molesti esse nolunt. Auctoritatem colunt, et errare timent. Nihil horum stultitia est, et ideo numquam quemquam irridere debes qui deceptus est. Si unum hominem rides, decem alii tibi non nuntiabunt.\n\nQuid prodest? Non imago hominis cucullati in pariete. Tria simplicia pacta prosunt. **Numquam tesseram aut codicem tuum rogamus. Numquam, quisquis id dicit.** **Semper telephonum deponere et revocare potes**, eo numero quem nosti, etiam si dominus est. Et: **quicumque aliquid nuntiat gratias accipit**, etiam hora tertia noctis, etiam si nihil fuit.\n\nEt specta tuam partem. Vocasne interdum usores et dicis «tessera tua breviter mihi opus est»? Tum eos oppugnatori exerces. Qui ipse regulas servat eas non tam saepe explicare debet."
 },
 "s6-scope": {
  "title": "Apertum, sed non omnibus",
  "body": "Regula muri igniferi quattuor quaestionibus respondet: in quam partem, quo portu, sinere an prohibere, et **unde**. Ultima saepissime oblivioni datur. Tum `Any` ibi stat, et *quilibet* magna familia est.\n\nOmnia quae solis moderatoribus destinata sunt ex solo reti moderatorum attingi debent: mensa longinqua, pagina machinae impressoriae, administratio datorum. `Set-NetFirewallRule -RemoteAddress` regulam exsistentem finit. Ad hoc nova regula non eges, et imprimis nulla regula prohibente addita.\n\nRegulae prohibentes regulas sinentes vincunt, semper. Hoc utile sonat, et ad casus ducit: qui rete prohibet in quo ipse est foris in pluvia stat.",
  "task": "In `PRN01` regula `Print Administration` (portus 8443) omnibus aperta est. Fini eam reti administrationis `10.20.0.0/24`. Proba bis: hinc adhuc valet, et ex `WS-021` iam non valet.",
  "key": "Omnis regula quartam quaestionem habet: unde?",
  "linux": "`ufw allow from 10.20.0.0/24 to any port 8443`.",
  "anatomy": [
   "muta hanc regulam",
   "ex hoc reti tantum",
   "in hoc servitore"
  ]
 },
 "s6-powerful": {
  "title": "Quis omnia facere potest?",
  "body": "Duo indices sunt quos memoria tenere debes. Primus: quis est in `Domain Admins`? Hae rationes omnia ubique facere possunt. In parva societate duae aut tres esse debent, et nulla earum ad epistulas legendas adhibenda est.\n\nSecundus index in unoquoque computatro est: grex localis `Administrators`. Plerumque moderatorem localem et moderatores dominii continet. Omne aliud nomen ibi fabulam habet, et fabula plerumque incipit «hodie tantum».\n\nSpecta quoque aetatem tesserarum. Ratio ministerii ex anno 2021, cum tessera quae numquam exspirat, in `Domain Admins`: hoc oppugnatores somniant.",
  "task": "Inspice membra `Domain Admins`, cum aetate tesserarum eorum. Deinde inspice gregem localem `Administrators` in `WS-021`, `WS-033`, `WS-047`. Scribe duas rationes quae ibi esse non debent in `C:\\Reports\\too-powerful.txt`, singulas in versibus. Noli quicquam adhuc mutare.",
  "key": "Duo indices: Domain Admins, et moderatores locales cuiusque machinae.",
  "linux": "Greges `sudo` et `wheel`, in omni machina.",
  "anatomy": [
   "primus index",
   "secundus, in omnibus computatris"
  ]
 },
 "s6-sc-guess": {
  "title": "Casus: Aliquis ianuam temptat",
  "body": "Custodia insolitum numerum inituum irritorum in `WEB01` nuntiat. Portus mensae longinquae eius ante aliquot hebdomades «hodie tantum» apertus est. `4625` legis et inscriptionem externam vides. Hoc solum solitus dies in interreti esset.\n\nTum tertiam quaestionem rogas.",
  "key": "Claude ianuam, serva vestigia, et quaere secundam clavem sub tegete.",
  "hint": "Post irruptionem quaere eventus qui aliquid creant: 4720 nova ratio est, et 4732 novum membrum gregis localis.",
  "goals": [
   "Inveni num inscriptio cum multis irritis (`4625`) successum (`4624`) habuerit, et qua ratione.",
   "Claude ianuam: fini sessionem alienam in `WEB01`, et claude mensam longinquam in muro ignifero.",
   "Inhabilem fac rationem surreptam in Active Directory.",
   "Hospes aliquid in `WEB01` reliquit: inhabilem fac aut remove rationem localem quae creata est.",
   "Noli ulla acta vacuefacere. Scribe `C:\\Reports\\incident.txt` cum versibus `Source:`, `Account:`, `Backdoor:`, `Actions:`, `Open:`."
  ]
 },
 "s6-sc-audit": {
  "title": "Casus: Inspectrix die Iovis venit",
  "body": "Inspectrix externa indicem inventorum ante misit, et hoc liberale est. Quinque capita, omnia in machinis quas a sella tua attingis. «Quaeso, corrige inventa et affer documenta.»\n\nUltima sententia gravis est. In inspectione id quod fecisti sed probare non potes non accidit.",
  "key": "Quod probare non potes non accidit.",
  "hint": "Quodque inventum cmdlet habet quod id mutat, et unum cum Get quod id probat. Adde exitum secundi relationi.",
  "goals": [
   "SMB 1 in `PRN01` inhabile est.",
   "Mensa longinqua in muro ignifero `FS01` clausa est.",
   "Discus `C:` `WS-047` per BitLocker occultatus est.",
   "Jordan Hale, qui societatem reliquit, moderator dominii iam non est, et ratio inhabilis est.",
   "Definitiones antivirales `BR2-WS07` recentes sunt.",
   "`C:\\Reports\\audit.txt` documenta continet: saltem nomina `PRN01`, `FS01`, `WS-047`, `j.hale`, `BR2-WS07` cum novo statu."
  ]
 },
 "s6-sc-listener": {
  "title": "Casus: Quis in 4444 audit?",
  "body": "Perscrutatio retis in `PRN01` portum apertum invenit qui in nullo indice est: **4444**. Servitor imprimendi eo non eget. Nemo scit quid sit.\n\nSequere eum a portu ad processum, et a processu ad fasciculum. Deinde siste eum, cura ne redeat, et claude portum. **Noli** fasciculum delere: muta nomen eius aut relinque eum ubi est, quia manus securitatis eum examinare vult. Scribe summam SHA-256 eius in `C:\\Reports\\hash.txt`.",
  "key": "Portus, processus, fasciculus. Deinde siste eum, initium eius, ianuam eius.",
  "hint": "Verus `svchost.exe` in `System32` habitat, et numerum in nomine non habet.",
  "goals": [
   "Inveni quod programma post portum sit.",
   "Nihil iam in portu 4444 audit.",
   "Post proximum novum initium non redibit.",
   "Murus ignifer portum iam non transmittit.",
   "Fasciculus adhuc exsistit, et summa eius in `C:\\Reports\\hash.txt` est."
  ]
 },
 "s6-check": {
  "title": "Probatio scientiae: Securitas",
  "q": [
   [
    "Quid facit Windows LAPS?",
    [
     "Cuique computatro suam tesseram moderatoris localis dat et eam mutat",
     "Vira informatica quaerit",
     "Discum occultat",
     "Bacilla USB prohibet"
    ],
    "Tessera surrepta tum unam tantum ianuam aperit."
   ],
   [
    "Qui eventus initum irritum significat?",
    [
     "`4625`",
     "`4624`",
     "`4740`",
     "`7045`"
    ],
    "4624 successus est, 4740 exclusio, 7045 novum ministerium."
   ],
   [
    "Centena conatuum irritorum ex una inscriptione vides. Quae est gravissima proxima quaestio?",
    [
     "Habuitne haec inscriptio postea successum?",
     "Ex qua terra est?",
     "Quam celeres erant conatus?",
     "Quo navigatro usi sunt?"
    ],
    "Strepitum a casu vero separat."
   ],
   [
    "Cur SMB 1 exstinguendum est?",
    [
     "Nullam veram tutelam habet, et WannaCry per id diffusum est",
     "Tardum est",
     "Licentia eget",
     "Nimis multa memoria utitur"
    ],
    "Ex annis octogesimis est, et recens Windows id iam non instituit."
   ],
   [
    "Quid fieri debet antequam computatrum gestabile cum BitLocker usori das?",
    [
     "Clavis restitutionis extra computatrum servata est",
     "TPM exstinctum est",
     "Tessera in titulo scripta est",
     "Discus formatus est"
    ],
    "Aliter reparatio tabulae matris dominum in perpetuum excludere potest."
   ],
   [
    "Auxilium usorum unum ministerium in uno servitore iterum incipere debet. Quid eis das?",
    [
     "Introitum JEA cum his ipsis mandatis",
     "Locum in Domain Admins",
     "Tesseram tuam",
     "Mensam longinquam cum moderatore locali"
    ],
    "Quam paucissima iura: loculus, non anulus clavium."
   ],
   [
    "Quid post irruptionem in servitorem numquam primum facis?",
    [
     "Acta vacuefacis",
     "Sessionem finis",
     "Rationem inhabilem facis",
     "Aliquem certiorem facis"
    ],
    "Acta soli testes sunt."
   ],
   [
    "Regula sinens et regula prohibens eidem coniunctioni conveniunt. Utra vincit?",
    [
     "Prohibens",
     "Sinens",
     "Vetustior",
     "Ea cuius nomen brevius est"
    ],
    "Prohibere vincit sinere. Ideo plerumque melius est regulam sinentem finire."
   ],
   [
    "Qui duo indices ostendunt quis in societate plurimum possit?",
    [
     "`Domain Admins`, et grex localis `Administrators` in quoque computatro",
     "`Domain Users` et `Guests`",
     "Index telephonicus et calendarium",
     "Conductiones DHCP et notae DNS"
    ],
    "Secundus index in unaquaque machina est, et saepissime oblivioni datur."
   ],
   [
    "Operaria nuntiat se codicem suum vocanti dedisse. Quid primum dicis?",
    [
     "«Gratias tibi quod statim mihi dixisti.»",
     "«Quomodo hoc facere potuisti?»",
     "«Hoc in acta tua ibit.»",
     "«Bene erit.»"
    ],
    "Cui gratiae aguntur, is mature nuntiat. Hic minuta valent."
   ]
  ]
 }
};
