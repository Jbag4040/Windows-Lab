/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a1, la. The fields are explained at fill() in js/i18n.js.
export default {
 "a-os": {
  "title": "Vivarium cum septem animalibus",
  "body": "Societas tua Windows utitur. Tum designatrix ex computatro suo cum **macOS** vocat, horreum lectores cum **Android** habet, rector epistulas in iPad legit, et servitor interretialis **Linux** loquitur. Nemo te rogabit quae eorum didiceris. Ecce igitur vivarium, et qui in eo habitent.\n\n- **Windows**: officium. Pleraque programmata negotiorum ei primum exsistunt, et dominium id usque ad ultimam optionem regere potest.\n- **macOS**: in computatris Apple tantum. Forte in imaginibus, sonis, pelliculis.\n- **Linux**: gratis, in centenis saporibus qui distributiones dicuntur. Servitores, programmatores, et vetera computatra quae alteram vitam merentur.\n- **Chrome OS**: navigatrum cum computatro portatili circumdato. Vile, cito substituitur, in scholis gratum. Sine ratione Google ferculum est.\n- **iOS** in iPhone et **iPadOS** in iPad: systemata clausa. Applicationes ex una taberna veniunt, et quaeque in cella sua vivit.\n- **Android**: telephona, tabulae, lectores multorum fabricatorum. Apertius, et quisque fabricator ipse decernit quamdiu renovationes sint.\n\n## Solum in quo crescunt\n\n**Systema fasciculorum** est ordo quo discus fasciculos suos servat. Examen ea amat, et in usu decernunt num clavis in utroque computatro operetur.\n\n- **NTFS**: Windows. Iura, occultatio, compressio, diarium. Discus tuus C:.\n- **ReFS**: servitores Windows cum multis datis. Fasciculos laesos animadvertit et sanat, si alterum exemplar est. Non factum est disco a quo computatrum incipit.\n- **FAT32**: vetustissimum, et omnibus legibile, a radiophono autocineti usque ad cameram. Sed nullus fasciculus maior quam 4 GB esse potest, neque iura habet.\n- **exFAT**: FAT32 sine termino 4 GB. Recta electio clavi quae inter Windows et Mac iter facit.\n- **ext4**: usitatum in Linux. **XFS**: item Linux, factum fasciculis maximis et servitoribus.\n- **APFS**: omnia nova Apple.\n\nWindows ext4 et APFS sine programmate addito legere non potest. Cum Windows talem discum formare offert quia «legi non potest», hoc significat: *a me* legi non potest. Multi homines imagines suas uno comi ictu in «Ita» perdiderunt.\n\n## Omnia finiuntur\n\nOmni systemati ultimus dies est. Post **finem vitae** (EOL) nullae iam renovationes sunt, et omne novum foramen in perpetuum apertum manet. Windows 10 ad hoc punctum die 14 Octobris 2025 pervenit, et postea solae renovationes prolatae, emptae aut singulares, secutae sunt. Programma anni 2009 etiam recusare potest in novo systemate currere: haec est **congruentia**, et ea est causa cur semper in angulo unum vetus computatrum stet quod nemo exstinguere audet. Inveni quod sit, antequam te inveniat."
 },
 "a-os-match": {
  "title": "Quod solum cui plantae?",
  "body": "Sex homines ante te stant, disco in manu. Da unicuique rectum systema fasciculorum.",
  "key": "FAT32 ubique convenit et ad 4 GB desinit. exFAT non desinit.",
  "ask": "Systema fasciculorum",
  "rows": [
   [
    "Clavis quae pelliculas 12 GB inter computatrum Windows et Mac portat",
    "exFAT"
   ],
   [
    "Discus C: computatri officialis cum iuribus et occultatione",
    "NTFS"
   ],
   [
    "Parva clavis radiophono autocineti anni 2011, quod musicam solam canit",
    "FAT32"
   ],
   [
    "Discus internus novi MacBook",
    "APFS"
   ],
   [
    "Discus systematis computatri portatilis Linux vulgaris",
    "ext4"
   ],
   [
    "Servitor fasciculorum Windows cuius data se ipsa sanare debent",
    "ReFS"
   ]
  ],
  "after": "Rem veram in quovis computatro Windows inspicere potes: `Get-Volume` systema fasciculorum cuiusque disci monstrat."
 },
 "a-stick": {
  "title": "Clavis duobus mundis",
  "body": "Priya novum horreum pelliculā cepit. Una pellicula 9 GB habet, et eam clavi ex computatro suo Windows ad Mac agentiae portare vult. «Dicit fasciculum nimis magnum esse. Sed 56 GB vacant!» Utraque sententia vera est. Clavis cum FAT32 formata est, et FAT32 fasciculum maiorem quam 4 GB non accipit, quantumvis spatii adest.\n\nMandatum `format` novum systema fasciculorum scribit. `/fs:` dicit quod, `/v:` disco nomen dat, et `/q` formationem **celerem** facit: solus index iterum scribitur. Sine `/q` Windows etiam singula loca disci probat, et hoc in magno disco horas durat. Si quaeritur num discus sanus sit, tempus tibi sume. Clavi quae heri operabatur `/q` sufficit.\n\nFormatio discum vacuat. Vide igitur primum quid in eo sit, semper, etiam si quis tibi dicit eum vacuum esse.",
  "task": "Vide quid in disco `E:` sit. Deinde eum cum **exFAT** et nomine `FILM` forma.",
  "key": "FAT32 ad 4 GB uni fasciculo desinit. Clavi inter duos mundos sume exFAT.",
  "linux": "`mkfs.exfat -n FILM /dev/sdb1` idem facit.",
  "anatomy": [
   "hic discus, et litteram bis lege, quaeso",
   "systema fasciculorum quod et Windows et Mac scribere possunt",
   "nomen eius",
   "celeriter: novus index"
  ]
 },
 "a-install": {
  "title": "Quomodo Windows in computatrum veniat",
  "body": "Tres quaestiones sunt, et responsa ut index ciborum sonant: **unde** computatrum incipit, **qualis** institutio est, et **quomodo** discus dividitur?\n\n## Unde\n\n- Ex **clavi USB**, quae via usitata est, aut ex alio disco **solido** aut **externo, qui in cursu mutari potest**: qui inseri licet dum computatrum currit.\n- Ex **reti**: computatrum servitorem vocat antequam systema habet. Hoc **PXE** dicitur, et sic sexaginta computatra uno post meridiem instituuntur.\n- **Per interrete**: recuperatio novum Windows ex interreti deducit. Mac idem facere possunt.\n- Ex **partitione interna**: fabricator in disco **partitionem recuperationis** occultavit, cum omnibus quae ad restitutionem opus sunt.\n- **Initium multiplex**: duo systemata in uno computatro, et index in initio rogat utrum velis.\n\n## Qualis\n\n- **Institutio pura**: discus vacuatur. Optimus eventus, et postea plurimum laboris.\n- **Promotio**: nova versio super veterem. Programmata, fasciculi, optiones manent, et nonnullae ex veteribus difficultatibus.\n- **Distributio imaginis**: unum computatrum perfecte paratur, photographatur, et photographia in omnia cetera transcribitur.\n- **Institutio remota per rete**: idem, e sella tua inceptum.\n- **Distributio sine tactu**: computatrum portatile a fabricatore recta ad operariam it. Illa init, et cetera omnia sua sponte veniunt. Apud Microsoft hoc Autopilot dicitur.\n- **Institutio reparans**: Windows super se ipsum instituitur. Fasciculi systematis novi sunt, et cetera omnia manent.\n\nInterdum institutio nullum discum videt. Raro discus mortuus est. Plerumque **moderator alterius fabricatoris** pro moderatro repositorii deest: deduc eum, in clavem pone, et elige *Moderatorem onerare*.\n\n## Quomodo discus dividatur\n\n**MBR** modus vetus est: summum quattuor partitiones primariae et summum 2 TB. **GPT** novus est: usque ad 128 partitiones in Windows, disci immensi, et alterum exemplar tabulae in fine disci. Windows 11 cum UEFI incipit, et UEFI GPT vult.\n\n## Antequam incipias\n\n- **Exemplar fasciculorum et optionum** usoris fac. Deinde exemplar aperi et vide num re vera aliquid in eo sit.\n- Proba **congruentiam machinae**, moderatores, et num programmata gravia in novo systemate currant. **Congruentia cum veteribus** in Windows bona est, et numquam plena fuit.\n- Nosce **cursum vitae producti**. Windows unam magnam **renovationem facultatum** quotannis accipit. Quaeque versio ad tempus sustinetur: 24 menses Home et Pro, 36 menses Enterprise."
 },
 "a-diskpart": {
  "title": "Novus discus, scripto divisus",
  "body": "`diskpart` culter vetustissimus et acutissimus in Windows est. In omni ambitu recuperationis eum invenis, etiam ubi neque PowerShell neque fenestra est. Ut colloquium operatur: discum eligis, et omne mandatum posterius **huic** disco destinatur. Nemo rogat num certus sis.\n\nIdeo homines mandata in fasciculum scribunt, iterum legunt, deinde exsequuntur: `diskpart /s file.txt`. `clean` omnes partitiones removet. `convert gpt` tabulam recentem eligit. Deinde partitio creatur, formatur, et litteram suam accipit.\n\nSententia quae in historia artis nostrae plurima data servavit est `list disk`. Magnitudines compara. Novus discus 931 GB habet. Ille cum 476 GB ipsum computatrum est.",
  "task": "Scribe scriptum `C:\\Users\\{user}\\Documents\\new-drive.txt` quod **discum 1** in discum **GPT** cum una partitione **NTFS**, titulo `Projects` et littera `P` mutet. Exsequere id cum `diskpart /s`. Discus 0 manere debet ut est.",
  "key": "Primum list disk, et magnitudines compara. diskpart numquam rogat num certus sis.",
  "linux": "`parted` et `mkfs` hoc faciunt, et aeque pauca rogant.",
  "anatomy": [
   "ex hoc omnia huic disco accidunt",
   "omnes partitiones abeunt, sine quaestione",
   "tabula partitionum recens",
   "una partitio cum toto spatio",
   "systema fasciculorum et nomen",
   "littera disci"
  ]
 },
 "a-editions": {
  "title": "Idem Windows, et aliud pretium",
  "body": "Aliquis viginti computatra portatilia in macello emit quia vilia erant. Die Lunae ea dominio addere debes, et fieri non potest. Nullus error est. Simpliciter nulla bulla est. **Windows Home** habent.\n\n- **Home**: ad mensam culinae. Dominio adiungi non potest, editorem regularum gregis (`gpedit.msc`) non habet, et nemo *ad id* per Remote Desktop conectere potest. Summum 128 GB memoriae RAM utitur. Pro pleno BitLocker sola simplex occultatio machinae est.\n- **Pro**: societati. Dominium, regula gregis, BitLocker, Remote Desktop, usque ad 2 TB RAM.\n- **Pro for Workstations**: computatro quod pontes computat. Usque ad 6 TB RAM et quattuor processoria, et discos ReFS creare potest.\n- **Enterprise**: magnae societati cum pacto. Omnia quae in Pro sunt, usque ad 6 TB RAM, et plura instrumenta securitatis et moderationis. In taberna emi non potest.\n\nSunt etiam **versiones N**. Europae factae sunt et neque lectorem neque facultates mediales continent. Si in novo computatro pelliculae non currunt, aut conventus per cameram imaginem non habet, quaere parvum N post nomen. **Media Feature Pack** facultates reddit.\n\n## Grex laboris an dominium\n\nIn **grege laboris** quodque computatrum suas rationes habet, et decem computatra decem indices habent. Familiae aut parvo officio hoc sufficit. In **dominio** unus servitor omnes rationes novit, et qui abit semel exstinguitur. Home solum gregem laboris novit.\n\n## Ab altero ad alterum\n\nA Home ad Pro est **promotio in loco**: clavem scribis, iterum incipis, et omnes fasciculi adhuc adsunt. A Pro deorsum ad Home talis via non est, sola **institutio pura**. Et a versione ad proximam, exempli gratia a Windows 10 ad Windows 11, institutionem intra Windows currens incipis.\n\nWindows 11 etiam computatrum fastidiose eligit: processorium 64 bitorum probatum cum duobus nucleis, 4 GB RAM, 64 GB spatii, **UEFI** cum Secure Boot, et **TPM** versionis 2.0. TPM parvum frustum est quod claves servat, exempli gratia clavem BitLocker. Saepissime adest et solum in firmware exstinctum est. Ibi igitur vide antequam nova computatra petas.\n\nEt discrimen quod usores primum animadvertunt, **facies usoris**: index initii in Windows 11 in medio stat. In *Settings, Personalization, Taskbar* ad sinistram redit, et quibusdam hoc optimum est quod hoc anno pro eis facies."
 },
 "a-ready": {
  "title": "Licetne huic computatro Windows 11 habere?",
  "body": "Officium emptionum rogat: «Novisne computatris egemus, an Windows 11 in veteribus currit?» Divinare posses. Aut computatrum rogas, et minutum durat.\n\n`winver` parvam fenestram aperit quam omnes per telephonum inveniunt: «Preme clavem Windows et R, scribe winver, et lege mihi.» Versionem et numerum structurae nominat. `Get-Tpm` tibi dicit num frustum securitatis adsit et paratum sit, `Confirm-SecureBootUEFI` True respondet si computatrum cum UEFI et Secure Boot incipit, et `Get-Disk` in `PartitionStyle` monstrat num discus GPT sit.",
  "task": "Examina hoc computatrum et eventum in `C:\\Users\\{user}\\Documents\\ready.txt` scribe, singulis versibus: `TPM: yes` aut `no`, `Secure Boot: yes` aut `no`, `Disk:` cum genere partitionum, et `Edition:`.",
  "key": "TPM 2.0, UEFI cum Secure Boot, et GPT. Computatrum roga antequam novum petas.",
  "anatomy": [
   "versio et numerus structurae in parva fenestra",
   "TpmPresent et TpmReady True esse debent",
   "True: firmware recens, et Secure Boot accensum est",
   "PartitionStyle: GPT aut MBR"
  ]
 },
 "a-apps": {
  "title": "Curretne, et debetne?",
  "body": "«Potesne mihi hoc celeriter instituere?» quaestio cum duabus partibus est. Prima pars technica est, et altera causa est cur societates regulas habeant.\n\n## Curretne?\n\n- **32 bita an 64 bita.** Windows 64 bitorum utrumque genus exsequitur, et vetera in `C:\\Program Files (x86)` ponit. Windows 32 bitorum sola programmata 32 bitorum exsequitur et summum 4 GB memoriae utitur. Windows 11 solum in 64 bitis exsistit. Moderatores severi sunt: systemati exacte respondere debent.\n- **Graphica.** Processorium graphicum **integratum** in CPU sedet et memoriam a computatro mutuatur. Officio satis est. Charta **dedicata** propriam memoriam habet, **VRAM**. Programmata constructionis, pellicularum, et 3D eam postulant, et numerum dicunt.\n- **CPU, RAM, repositorium.** «Minimum» in capsa significat: incipit. «Commendatum» significat: cum eo laborare potes. Eme alterum.\n- **Claves machinales.** Quaedam programmata cara solum incipiunt si parva clavis USB inserta est. Tanti est quanti licentia. Ne per machinam lavatoriam eat.\n- **Systema operandi.** Programma macOS in Windows non currit, neque omne programma Windows 7 in Windows 11 currit.\n\n## Quomodo advenit?\n\nIn **medio corporeo**, ut disco aut clavi. Ut **fasciculus ISO**, exemplar accuratum disci in uno fasciculo: bis preme, et Windows eum **imponit** quasi discus in machina esset. Ut **sarcina deducenda** a fabricatore. Aut ut pars **imaginis** quae iam omnia programmata continet.\n\n## Debetne?\n\nOmne novum programma **effectum** habet, et tuum est rogare quem, antequam instituatur.\n\n- **Machina**: fitne tardior? Fertne ministerium quod semper currit, aut foramen quod nemo claudit?\n- **Rete**: deducitne decem gigabyta cotidie mane hora nona, in sexaginta computatris?\n- **Opus cotidianum**: quis usores in eo adiuvat? Quis id renovat?\n- **Negotium**: quis licentiam solvit? Quo data eunt? Quid fit si fabricator evanescit?\n\nResponsa scribe, etiam si programma gratis est. Programmata gratuita eo solo die gratis sunt quo ea instituis."
 },
 "a1-check": {
  "title": "Probatio scientiae: Systemata et institutiones",
  "q": [
   [
    "Pellicula 6 GB in clavem USB cum 40 GB vacuis transcribi non potest. Quae causa maxime probabilis est?",
    [
     "Clavis cum FAT32 formata est",
     "Clavis cum exFAT formata est",
     "Clavis tabulam partitionum GPT habet",
     "Pellicula alterius usoris est"
    ],
    "FAT32 summum 4 GB uni fasciculo permittit, quantumvis spatii vacat."
   ],
   [
    "Quod systema fasciculorum disco externo optime convenit qui in Windows et macOS cum fasciculis maximis adhibetur?",
    [
     "exFAT",
     "NTFS",
     "APFS",
     "ext4"
    ],
    "Utrumque systema exFAT legere et scribere potest, neque terminum 4 GB habet. macOS NTFS legere potest, sed non in eo scribere."
   ],
   [
    "Quod systema fasciculorum usitatum est disco systematis recentis Mac?",
    [
     "APFS",
     "ReFS",
     "XFS",
     "exFAT"
    ],
    "Apple File System in locum vetustioris HFS+ successit."
   ],
   [
    "Fabricator dicit systema operandi ad finem vitae pervenisse. Quid hoc tibi significat?",
    [
     "Nova foramina securitatis non iam claudentur",
     "Computatra eo die operari desinunt",
     "Omnes licentiae gratuitae fiunt",
     "Solus color faciei mutatur"
    ],
    "Systema currere pergit, et hoc ipsum periculosum est. Sanum videtur neque iam tutum est."
   ],
   [
    "Sexaginta nova computatra a servitore sine clavi instituenda sunt. Quid primum facere debent?",
    [
     "Ex reti cum PXE incipere",
     "Ex partitione recuperationis incipere",
     "In modo tuto incipere",
     "Dominio adiungi"
    ],
    "Per PXE computatrum sine systemate unum a reti petit."
   ],
   [
    "Institutio Windows in nova statione nullum discum invenit. In firmware discus visibilis est. Quid primum facis?",
    [
     "Moderatorem moderatri repositorii in institutione onerare",
     "Discum mutare, quia verisimiliter vitiosus est",
     "Discum in firmware a GPT ad MBR convertere",
     "Versionem Windows 32 bitorum pro ea instituere"
    ],
    "Moderatores aliorum fabricatorum pro repositorio causa classica sunt."
   ],
   [
    "Computatra portatilia a fabricatore recta ad operarios eunt. Ineunt, et omnia programmata et optiones sua sponte veniunt. Quomodo hoc vocatur?",
    [
     "Distributio sine tactu",
     "Institutio reparans",
     "Initium multiplex",
     "Probatio in arena clausa"
    ],
    "Nemo ex arte computatrali machinam tangit. Apud Microsoft ministerium Autopilot dicitur."
   ],
   [
    "Windows laesum est, et usor multa programmata habet quae nemo iterum instituere vult. Quam institutionem temptas?",
    [
     "Institutionem reparantem (in loco)",
     "Institutionem puram",
     "Distributionem imaginis",
     "Institutionem remotam per rete"
    ],
    "Fasciculos systematis substituit et programmata, fasciculos, optiones servat."
   ],
   [
    "Discus datorum 8 TB habet. Quam tabulam partitionum poscit ut totus adhibeatur?",
    [
     "GPT",
     "MBR",
     "FAT32",
     "Utramlibet"
    ],
    "MBR ad 2 TB finitur."
   ],
   [
    "Decem nova computatra portatilia cum Windows 11 Home dominio adiungi debent. Quae est vilissima via recta?",
    [
     "Promotio in loco ad Pro cum clavi licentiae",
     "Institutio pura Windows Server in quoque computatro",
     "Nihil, quia Home quoque dominio adiungi potest",
     "Mutatio ad versionem N Windows 11 Home"
    ],
    "Home dominio adiungi non potest. Promotio ad Pro omnes fasciculos servat."
   ],
   [
    "Quanta memoria Windows 11 Home summum uti potest?",
    [
     "128 GB",
     "16 GB",
     "2 TB",
     "6 TB"
    ],
    "Home 128 GB, Pro 2 TB, Pro for Workstations et Enterprise 6 TB."
   ],
   [
    "Novum computatrum a venditore Europaeo pelliculas non agit, et camera in conventibus imaginem non habet. Cetera omnia operantur. Quid suspicaris?",
    [
     "Versionem N sine facultatibus medialibus habet",
     "Windows Enterprise sine licentia habet",
     "BitLocker moderatorem graphicum obstruit",
     "In grege laboris est, non in dominio"
    ],
    "Media Feature Pack facultates reddit."
   ],
   [
    "Promotio ad Windows 11 propter TPM recusatur. Computatrum duos annos habet. Quid primum probas?",
    [
     "Num TPM in firmware exstinctum sit",
     "Num discus durus satis magnus sit",
     "Num usor administrator sit",
     "Num novior moderator graphicus sit"
    ],
    "Saepissime frustum adest et solum exstinctum est."
   ],
   [
    "Programma in `C:\\Program Files (x86)` institutum est. Quid hoc tibi dicit?",
    [
     "Programma 32 bitorum in Windows 64 bitorum est",
     "Programma 64 bitorum est",
     "Sine iuribus administratoris institutum est",
     "Programma malignum est"
    ],
    "Windows duo genera separat ne falsas bibliothecas sumant."
   ],
   [
    "Programma constructionis 3D postulat 8 GB VRAM. Quo computatrum eget?",
    [
     "Charta graphica dedicata",
     "8 GB amplius memoriae RAM communis",
     "Disco duro celeriore",
     "Clavi machinali"
    ],
    "VRAM propria memoria chartae graphicae est."
   ],
   [
    "Fabricator institutionem ut unum fasciculum mittit qui in `.iso` desinit. Quae est simplicissima via eo in Windows 11 utendi?",
    [
     "Bis premere, et Windows eum ut discum imponit",
     "Nomen in .exe mutare et ut administrator exsequi",
     "Cum Notepad aperire et praecepta legere",
     "In discum inurere, quia nihil aliud operatur"
    ],
    "Fasciculus ISO exemplar accuratum disci est."
   ]
  ]
 }
};
