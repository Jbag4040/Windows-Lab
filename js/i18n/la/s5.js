/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s5, la. The fields are explained at fill() in js/i18n.js.
export default {
 "s5-server": {
  "title": "Servitor promissum est",
  "body": "Technice servitor computatrum est ut tuum, sine quadro et moribus melioribus. Servitorem eum facit non machina sed exspectatio: adest. Aliquis hora tertia noctis ei confidit, neque nomen eius neque locum neque te novit.\n\nHaec exspectatio modum laborandi tuum mutat. In tuo computatro aliquid instituis, spectas num placeat, et iterum removes. In servitore id solum instituis quo opus eget, quia omne programma additum una res plus est quae renovari debet, frangi potest, oppugnari potest. Microsoft idem consilium sequitur **partibus et facultatibus**: novus Windows Server fere nihil facere potest, et tu eam ipsam partem addis quam agere debet. Est etiam institutio sine mensa, **Server Core**. Paucioribus renovationibus et paucioribus initiis eget, et qui hunc cursum legerunt eam non timent.\n\nMutat quoque quomodo de tempore cogites. Omni servitori **fenestra curationis** est, exempli gratia secunda dies Solis mensis ab hora 22:00 ad 02:00. Intra hanc fenestram iterum incipere licet. Extra eam optima causa et numero telephonico eges. Si quis te «celere novum initium» rogat «quod nemo animadvertet», memento tabernae medicinae, vigiliae nocturnae, et exemplaris quod usque ad horam sextam currit.\n\nUna res praeterea ad initium huius capitis. Servitores dominos habent. Non possessionis sensu, sed curae: hominem qui scit ad quid machina sit et qui rogandus est. Si servitorem sine domino invenis, proximam difficultatem tuam invenisti. Plerumque systema operandi habet vetustius quam quidam ex collegis tuis, et ultimo die Veneris cuiusque trimestris aliquid gravissimum facit."
 },
 "s5-features": {
  "title": "Da servitori partem suam",
  "body": "`Get-WindowsFeature -ComputerName FS01` omnia enumerat quae servitor facere posset, et `X` in uncis notat quod iam facit. `Install-WindowsFeature` aliquid addit, et `-IncludeManagementTools` cmdlets ad administrandum quoque instituit. Obliviscere huius optionis semel, et partem habebis quam regere non potes.\n\nIn exitu duas columnas specta. `Success` tibi dicit num valuerit, et `Restart Needed` num nunc cum fenestra curationis convenire debeas. `Uninstall-WindowsFeature` partem iterum removet, et hoc quoque ad artem pertinet. Pars qua nemo utitur ianua tantum est.",
  "task": "Ostende facultates institutas `FS01`. Institue in eo `FS-Resource-Manager` cum instrumentis administrandi, et proba id institutum esse.",
  "key": "Institue quo opus eget, et ne unam quidem facultatem plus.",
  "linux": "`apt install`, cum indice qui solum ipsum systema operandi continet.",
  "anatomy": [
   "adde partem aut facultatem",
   "hanc: fines spatii et relationes servitorum fasciculorum",
   "in hoc servitore",
   "una cum instrumentis eius"
  ]
 },
 "s5-disk": {
  "title": "Novus discus apparet",
  "body": "Manus virtualis discum `FS01` addidit. Adest, sed Windows eum ut `RAW` ostendit: nulla structura, nulla littera, spatium vacuum tantum. Quattuor gradus eum in discum habilem vertunt, et PowerShell te eos ut unam sententiam scribere sinit. **Initia** discum, fac **partitionem**, da ei **litteram**, **forma** eum.\n\nAnte fistulam semper specta: `Get-Disk` numerum, magnitudinem, genus ostendit. Eum vis qui `RAW` est. Numerum ex memoria eligere ea via est qua homines falsum discum formant, et formare una est ex paucis rebus in Windows quae vere facit quod dicit, statim et sine paenitentia. Sine igitur colum eligere: `Where-Object PartitionStyle -eq 'RAW'`.",
  "task": "In `FS01` inveni discum RAW et verte eum in discum `E:` cum NTFS et titulo `Archive`. Proba per `Get-Volume`.",
  "key": "Sine colum discum eligere, numquam memoriam tuam.",
  "linux": "`lsblk`, `parted`, `mkfs.ext4`, et versus in `/etc/fstab`.",
  "anatomy": [
   "discum vacuum, et solum discum vacuum",
   "da ei tabulam partitionum",
   "unam partitionem per totum, litteram E",
   "et systema fasciculorum cum nomine"
  ]
 },
 "s5-share": {
  "title": "Duae serae in una ianua",
  "body": "Scrinium quod homines per rete attingunt duas seras habet. **Ius communicationis** introitum a reti custodit. **Ius NTFS** ipsum scrinium custodit. Hospes utramque transire debet; itaque **severior** vincit. Si una earum negat, responsum est non, et altera tam clare annuere potest quam vult.\n\nModeratores hoc simplex servant. Communicationem recto gregi cum `Change` aperiunt et subtilia discrimina solo NTFS faciunt. Et numquam da iura singulis hominibus. Quaestio «quis hoc legere potest?» unum responsum habere debet, nomen gregis. `New-SmbShare` communicationem creat, `icacls` aut `Set-Acl` partem NTFS ponit, et `Get-SmbShareAccess` primam seram ostendit.",
  "task": "In `FS01` communica `D:\\Shares\\Projects` ut `Projects`. Grex `HARBORPINE\\GG-Sales` `Change` in communicatione et `Modify` in NTFS accipit (fasciculis et scriniis hereditate tradita). Nemo alius ex operariis accessum accipit.",
  "key": "Duae serae, et severior decernit.",
  "linux": "Samba easdem duas seras habet: `smb.conf` et iura in systemate fasciculorum.",
  "anatomy": [
   "communicatio cum hoc nomine",
   "huic scrinio in servitore",
   "huic gregi legere et scribere licet",
   "et his omnia licent"
  ]
 },
 "s5-open": {
  "title": "Aliquis eum apertum habet",
  "body": "«Fasciculus ad mutandum ab alio usore clausus est.» Alius usor in tramine est, et Sofia `budget-2027.xlsx` nunc eget. `Get-SmbOpenFile` in servitore fasciculorum omnem fasciculum ostendit qui per rete apertus est, una cum usore et inscriptione computatri.\n\n`Close-SmbOpenFile -FileId 41 -Force` unum eorum claudit. Acutum instrumentum est. Quod alter homo non servavit perit, et programma eius id nondum scit. Ordo igitur peritorum est: inveni quis sit, **voca eum**, et tum demum claude fasciculum. Mandatum unum secundum poscit. Venia plus temporis poscit.",
  "task": "Inveni quis `budget-2027.xlsx` in `FS01` apertum habeat, et scribe rationem in `C:\\Reports\\open-file.txt`. (Vocavisti: claudi licet.) Claude hunc fasciculum et nullum alium.",
  "key": "Primum telephonum, deinde Close-SmbOpenFile.",
  "linux": "`smbstatus -L` pro Samba, aut `lsof`.",
  "anatomy": [
   "fasciculi per rete aperti",
   "hic",
   "quis eum habeat, et sub quo numero"
  ]
 },
 "s5-robocopy": {
  "title": "Move officinam",
  "body": "Ut dimidium milionem fasciculorum moveas, eos mure non trahis. `robocopy` (robust file copy) post interruptionem pergit, solum transcribit quod mutatum est, et iura secum fert. Parametrum eius `/MIR` metam accuratum speculum fontis facit, **et ideo in meta delet quod in fonte non exsistit**. Si fontem et metam permutas, vacuum scrinium in res tuas transtulisti. Hoc melioribus quam nos accidit.\n\nPrimum igitur exerce te cum `/L`, quod tantum enumerat. Lege quae via iuxta «Source» stet. Deinde transcribe. Dolus peritorum in magnis migrationibus: transcribe omnia die Iovis dum homines laborant, et iterum die Solis cum nemo laborat. Secundus cursus pauca minuta poscit, quia sola discrimina transcribit.",
  "task": "In `FS01` exerce speculum ex `D:\\Shares\\Finance` in `E:\\Finance` cum `/L`. Deinde fac id, cum `/COPYALL` et actis in `C:\\Windows\\Temp\\copy.log`. Fons integer manere debet.",
  "key": "Lege «Source» clara voce antequam speculum facis. Et /L ante /MIR.",
  "linux": "`rsync -aHAX --delete`, et `-n` ad exercitationem.",
  "anatomy": [
   "hinc illuc, hoc ordine",
   "accuratum speculum, deletionibus inclusis",
   "cum iuribus, domino, temporibus",
   "bis tempta, quinque secunda exspecta",
   "et scribe acta"
  ]
 },
 "s5-iis": {
  "title": "Servitor interretialis",
  "body": "Servitor interretialis Windows **IIS** vocatur. Tria verba ad initium sufficiunt. **Situs** scrinium habet et **vinculum** (binding): portum et nomen in quo audit. Post quemque situm **piscina programmatum** laborat, proprius processus cum sua ratione. Si unum programma corruit, sola piscina eius moritur, et vicinus nihil animadvertit.\n\nHoc tibi diagnosim gratis dat. Si portus non respondet, **situs** aut ministerium stat. Si responsum `503 Service Unavailable` accipis, situs adest, sed **piscina** eius mortua est. Si `404` accipis, omnia currunt et fasciculus deest. `Get-Website`, `Get-IISAppPool`, `curl.exe -I` his tribus quaestionibus decem secundis respondent.",
  "task": "In `WEB01` crea scrinium `C:\\inetpub\\status` cum `index.html` quod `OK` continet. Crea piscinam `StatusPool` et situm `Status` in portu `8080`, et aperi portum 8080 in muro ignifero soli `10.20.0.0/16`. Deinde pete hinc `http://WEB01:8080`.",
  "key": "Nullum responsum: situs. 503: piscina. 404: fasciculus.",
  "linux": "Situs est pars `server` in nginx, et piscina ut piscina PHP-FPM est.",
  "anatomy": [
   "novus situs",
   "cum hoc scrinio",
   "in hoc portu",
   "in sua piscina"
  ]
 },
 "s5-cert": {
  "title": "Testimonium quod die Solis exspirat",
  "body": "Testimonium charta est qua servitor quis sit probat, et diem finis habet. Nihil te monet cum appropinquat. Aliquo mane navigatra omnium clientium rubram paginam ostendunt, quamquam nemo quicquam mutavit. Magnae societates, retia telephonica, totae civitates ob hanc causam defecerunt. Id uno versu prohibes qui in horreum inspicit: `Get-ChildItem Cert:\\LocalMachine\\My`.\n\nNovum ab auctoritate testimoniorum societatis venit: `Get-Certificate -Template WebServer -DnsName portal.harborpine.example`. Tum novum testimonium in horreo habes, et situs adhuc vetere utitur. Hic secundus gradus est quem homines obliviscuntur. **Vinculo** dicendum est, per vestigium digiti novi testimonii.",
  "task": "In `WEB01` enumera testimonia quae intra 30 dies exspirant. Pete novum cum exemplari `WebServer` pro `portal.harborpine.example`, et affige id vinculo portus 443 situs `Portal` per `.AddSslCertificate($thumbprint, 'My')`.",
  "key": "Renovatum non est adhibitum. Vinculum ad novum testimonium spectare debet.",
  "linux": "`openssl x509 -enddate`, et `certbot renew` cum servitore interretiali iterum lecto.",
  "anatomy": [
   "testimonia huius computatri",
   "quae intra 30 dies exspirant"
  ]
 },
 "s5-patch": {
  "title": "Secunda dies Martis",
  "body": "Secunda die Martis cuiusque mensis Microsoft renovationes omnium quae facit edit. Moderatores eam **Patch Tuesday** vocant. Dies sequens quoque nomen habet, **Exploit Wednesday**, quia oppugnatores eadem scripta legunt. Renovatio mundo accurate dicit ubi foramen fuerit. Ex eo momento omne computatrum sine renovatione aenigma est cuius solutio edita est.\n\nCur igitur non omnia nocte diei Martis instituis? Quia renovationes quoque aliquid frangere possunt. Mense Iulio anni 2024 vitiosa renovatio programmatis securitatis, non a Microsoft facti, intra horas fere octo milia milium et dimidium computatrorum Windows stitit. Aeroportus tesseras ascendendi manu scribebant. Machinae incipere iam non poterant, et saepe aliquis ad quamque ambulare debuit. Haec est altera lanx librae.\n\nResponsum artis **anuli** vocantur. In primo anulo vestra ipsorum computatra sunt et paucae machinae probationis, primo die. In secundo decima pars societatis, ex omni officina, post tres dies. Ceteri omnes post hebdomadem sequuntur. Si quid fractum est, decem homines animadvertunt, non mille. Pro foramine securitatis quod nunc ipsum oppugnatur dies brevias, sed primum anulum numquam omittis.\n\nServitoribus una regula praeterea est. Numquam ambos ex pari eodem vespere renova. DC01 die Solis, DC02 proximo die Solis. Totum propositum secundi est sanum esse cum primus non est.\n\nEt post renovationem opus nondum perfectum est. Rediitne machina? Curruntne ministeria quae antea currebant? Potestne usor facere quod usores faciunt? Responsum secundae quaestionis facile invenis si **ante** renovationem scripsisti quae ministeria currerent. In proxima lectione hoc ipsum facis."
 },
 "s5-window": {
  "title": "Ante et post",
  "body": "Novum initium parvus terrae motus est. Pleraque iterum surgunt, et unum non surgit. Si statum priorem nosti, id quod deest per `Compare-Object` paucis secundis invenis.\n\nServa indicem ministeriorum currentium ante novum initium in variabili. Iterum incipe cum `-Wait`. Sume indicem iterum, et compara. Versus cum `<=` antea aderat et nunc deest. Hoc valet etiam in servitore quem primum in vita vides, et haec est pulchritudo eius. Scire non debes quid solitum sit. Machina tibi dicit.",
  "task": "Serva ministeria currentia `WEB01` in `$before`, incipe servitorem iterum et exspecta, serva ea iterum in `$after`, et compara. Incipe quod deest, et proba `https://portal.harborpine.example` respondere.",
  "key": "Imaginem cubiculi fac ante terrae motum.",
  "linux": "`systemctl list-units --state=running > before.txt`, et deinde `diff`.",
  "anatomy": [
   "status prior",
   "terrae motus",
   "quis non surrexit?"
  ]
 },
 "s5-grow": {
  "title": "Move saepem",
  "body": "Discus virtualis paucis pulsibus maior fit. Postea omnes exspectant ut etiam discus habilis crescat, et non crescit. Tria strata sunt: **discus** (ager), **partitio** (saepes), **volumen** (hortus). Agrum maiorem facere saepem non movet.\n\n`Get-Disk` agrum ostendit, `Get-Partition` saepem. `Get-PartitionSupportedSize` tibi dicit quam longe saepes moveri possit, et `Resize-Partition` eam movet, una cum horto. Valet dum homines disco utuntur.\n\nValet tantum si ager liber statim **post** partitionem est. Si parva partitio restitutionis interest, quod in disco C: saepe accidit, obstat. Tum pluribus horis eges, et exemplari servato.",
  "task": "Discus `FS01` auctus est. Inspice discum et partitiones, inveni maximam magnitudinem disci `D:`, et extende eum ad eam magnitudinem.",
  "key": "Discus, partitio, volumen. Specta quod stratum nondum creverit.",
  "linux": "`growpart` et deinde `resize2fs`, uno gradu.",
  "anatomy": [
   "quam magna fieri potest?",
   "move saepem"
  ]
 },
 "s5-hosthead": {
  "title": "Duo nomina, una inscriptio",
  "body": "`WEB01` unam inscriptionem habet, et portus 80 iam occupatus est. Tamen secundum situm ferre potest, et tertium, et centesimum. Arcanum unus versus est quem omne navigatrum simul mittit: `Host: canteen.harborpine.example`. Servitor interretialis eum legit et rectum situm eligit.\n\nDuabus rebus eges. In DNS novum nomen ad servitorem ducere debet, optime ut **nomen alterum** (CNAME). Et in IIS situs **vinculo** cum hoc nomine eget, capite hospitis. Situs sine nomine in vinculo suo omnia accipit quae nemo alius vult.\n\nHoc quoque aenigma commune explicat: pagina per nomen suum aperitur, sed cum inscriptione servitoris aliud vides. Hoc vitium non est. Sine nomine servitor scire non potest quid velis.",
  "task": "Cenaculum paginam accipit. Fasciculi in `WEB01` in `C:\\inetpub\\canteen` sunt. Fac ut in `http://canteen.harborpine.example` praesto sit, cum nomine altero in DNS et situ nomine `Canteen`. Vetus pagina in portu 80 manere debet.",
  "key": "DNS ad domum ducit. Caput hospitis ad rectam ianuam ducit.",
  "linux": "Versus `server_name` in nginx, aut `ServerName` in Apache.",
  "anatomy": [
   "nomen in DNS",
   "ad hunc servitorem ducit",
   "novus situs",
   "huic ipsi nomini"
  ]
 },
 "s5-weblog": {
  "title": "Lege librum hospitum",
  "body": "Omnis servitor interretialis librum hospitum habet: unum versum pro quaque visitatione, cum tempore, inscriptione, pagina, responso. In IIS in `C:\\inetpub\\logs\\LogFiles` iacet. Quietus servitor paucos versus cotidie scribit, occupatus deciens centena milia. Hoc nemo legit. **Numeratur**.\n\nPraeceptum semper eadem tria verba sunt: divide, collige, ordina. `-split ' '` versum ad spatia secat, `[2]` tertiam partem sumit, et `Group-Object` eadem numerat.\n\nHospites notabiles ii sunt qui multos errores habent. Homo unum 404 facit. Qui `/admin`, `/wp-login.php`, `/admin.php` alterum post alterum petit homo non est. Programma est quod ianuas quatit, et hoc in omni servitore mundi cotidie facit. Nulla causa pavoris est, et bona causa sciendi ianuas clausas esse.",
  "task": "In `WEB01` numera visitationes pro quaque inscriptione in `C:\\inetpub\\logs\\LogFiles\\W3SVC1`. Scribe inscriptionem quae ianuas quatit in `C:\\Reports\\visitor.txt`.",
  "key": "Noli acta legere, numera ea: divide, collige, ordina.",
  "linux": "`awk '{print $3}' log | sort | uniq -c | sort -rn`, celeberrimus omnium versus.",
  "anatomy": [
   "versus hodierni",
   "solam inscriptionem",
   "numera easdem",
   "frequentissimam in summo"
  ]
 },
 "s5-sc-denied": {
  "title": "Casus: Officina pecuniae intrare non potest",
  "body": "Duae vocationes intra quinque minuta. Sofia (`s.brandt`): «Rationem sumptuum aperire possum, sed servare iam non possum.» Ida (`i.berg`), quae in officina pecuniae nova est: «Ne scrinium quidem aperire possum.»\n\nServitor fasciculorum die Veneris «compositus» est. Eadem communicatio est, sed non eadem difficultas. Memento duas seras esse, et homines recto anulo clavium egere.",
  "key": "Novus grex post novum initum demum valet, quia signum ad ianuam fit.",
  "hint": "Roga pro quoque homine separatim: quae sera eum prohibet? Sofia per primam ianuam transiit, sed non omnino. Ida clavem omnino non habet.",
  "goals": [
   "Inspice utramque seram communicationis `Finance` in `FS01`: ius communicationis et NTFS.",
   "Sofia: da gregi `GG-Finance` iterum ius fasciculos mutandi, in ea sera quae falsa est.",
   "Ida: solve id per gregem, non per ius illi soli datum.",
   "Scribe in `C:\\Reports\\finance.txt` quae duae causae fuerint, et Idam exire et iterum inire debere."
  ]
 },
 "s5-sc-503": {
  "title": "Casus: Ministerium non praesto est",
  "body": "Clientes Harborpine merces suas in `https://portal.harborpine.example` sequuntur. Ex hora 07:54 pagina `503 Service Unavailable` dicit. In officina vendendi telephona sonant, et aliquis iam «estne interrete deiectum?» omnibus scripsit.\n\nScis quid 503 significet. Sed piscina non per iocum consistit. Si eam tantum iterum incipis, mox iterum ei occurres.",
  "key": "IIS acta sua numquam delet. Officium quod id omni hebdomade facit pars institutionis est.",
  "hint": "Conare piscinam incipere, et lege quid acta System de ea dicant. Deinde roga cur.",
  "goals": [
   "Accipe ipse responsum `503`, et inveni piscinam stantem in `WEB01`.",
   "Inveni causam in actis eventuum `WEB01`.",
   "Remove causam: saltem 20 GB in disco C libera esse debent. Noli ipsum situm delere.",
   "Incipe piscinam, et proba portam cum 200 respondere."
  ]
 },
 "s5-sc-archive": {
  "title": "Casus: Purgatio verna",
  "body": "Scrinium `D:\\Shares\\Public\\Projects` in `FS01` ex anno 2019 crescit. Regula societatis: quod nemo per **tres annos** mutavit in tabularium it, `E:\\Archive\\Projects`. Non deletur.\n\nCollegae fasciculos suos quaerent. Relinque eis igitur notam in vetere loco: fasciculum `READ-ME.txt` qui dicit ubi veteres fasciculi nunc sint.",
  "key": "Move, noli delere. Et relinque notam in vetere loco.",
  "hint": "Pone veteres fasciculos in variabilem, specta eam, et deinde move haec ipsa.",
  "goals": [
   "Fasciculi vetustiores quam tres anni in `E:\\Archive\\Projects` sunt.",
   "In vetere scrinio iam non sunt.",
   "Fasciculi qui adhuc in usu sunt ubi erant manserunt.",
   "`READ-ME.txt` in vetere scrinio hominibus dicit ubi quaerant."
  ]
 },
 "s5-check": {
  "title": "Probatio scientiae: Servitores et repositoria",
  "q": [
   [
    "Ius communicationis est `Read`, et ius NTFS est `Modify`. Quid usor per rete facere potest?",
    [
     "Legere tantum",
     "Fasciculos mutare",
     "Nihil",
     "Ex genere fasciculi pendet"
    ],
    "Utraque sera valet, et severior decernit."
   ],
   [
    "Quid in `robocopy /MIR` periculosum est?",
    [
     "In meta fasciculos delet qui in fonte non exsistunt",
     "Fontem delet",
     "Iura removet",
     "Interrumpi non potest"
    ],
    "Permuta semel fontem et metam, et vacuum transfers. Exerce te cum `/L`."
   ],
   [
    "Situs cum 503 respondet. Ubi primum spectas?",
    [
     "In piscina programmatum",
     "In nota DNS",
     "In muro ignifero",
     "In commutatore"
    ],
    "Situs coniunctionem accepit, sed processus post eum praesto non est."
   ],
   [
    "Novum testimonium petivisti, sed navigatra adhuc vetus ostendunt. Cur?",
    [
     "Vinculum situs adhuc ad vetus testimonium spectat",
     "Navigatrum renovatione eget",
     "Memoria celeris DNS plena est",
     "Auctoritas sine conexu est"
    ],
    "Situs vestigio digiti utitur quod in vinculo eius stat."
   ],
   [
    "Cur renovationes per anulos instituuntur?",
    [
     "Vitiosa renovatio primum paucas machinas ferit, non omnes",
     "Rete nimis tardum est",
     "Licentia id requirit",
     "Servitores primi esse debent"
    ],
    "Decem homines difficultatem animadvertunt, non mille."
   ],
   [
    "Usorem gregi addis, sed adhuc accessum non habet. Quid deest?",
    [
     "Exire et iterum inire debet",
     "Novum initium moderatoris dominii",
     "Nova tessera",
     "Secundus grex"
    ],
    "Greges in initu in signum scribuntur."
   ],
   [
    "Quomodo novum discum tuto eligis antequam eum formas?",
    [
     "Colo ut `PartitionStyle -eq 'RAW'`",
     "Summum numerum sumis",
     "Discum 1 sumis",
     "Ex colore in administratione discorum"
    ],
    "Novus discus tabulam partitionum nondum habet; colum igitur solum vacuum invenire potest."
   ],
   [
    "Discus virtualis auctus est, sed discus D: tam parvus est quam antea. Quid deest?",
    [
     "Partitio extendenda est",
     "Servitor pluribus memoriae partibus eget",
     "Discus formandus est",
     "Communicatio iterum creanda est"
    ],
    "Discus, partitio, volumen: saepes nondum mota est."
   ],
   [
    "Quomodo unus servitor plures situs in portu 80 ostendere potest?",
    [
     "Nomen in petitione legit et situm eligit",
     "Non potest",
     "Quisque situs propria charta retis eget",
     "Per ordinem in systemate fasciculorum"
    ],
    "Caput hospitis servitori dicit quem situm velis."
   ],
   [
    "Inscriptio `/admin`, `/wp-login.php`, `/admin.php` intra pauca minuta petit. Quid est?",
    [
     "Programma quod ianuas temptat",
     "Cliens qui erravit",
     "Exemplar servandum",
     "Funis corruptus"
    ],
    "Omni servitori in interreti accidit. Cura ut ianuae clausae sint."
   ]
  ]
 }
};
