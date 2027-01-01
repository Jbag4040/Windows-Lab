/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s9, la. The fields are explained at fill() in js/i18n.js.
export default {
 "s9-inside": {
  "title": "Computatra intra computatra",
  "body": "Plerique servitores Harborpine non exsistunt. Si in cubiculum servitorum is et `WEB01` quaeris, cistam canam nomine `HV01` invenis, et `WEB01` intus habitat, iuxta quattuor alios. **Machina virtualis** est: computatrum quod ex fasciculo pro disco, parte memoriae reservata, et programmate persuadentissimo constat, **hypervisore**, qui machinam veram pro eo agit. `WEB01` in hanc machinam firmiter credit. Noli ei dicere.\n\nHoc consilium artem mutavit. Novus servitor olim mandatum emendi erat, advectio, duo homines, torsorium. Nunc unum mandatum est. Machina transcribi potest, ad alium hospitem moveri dum currit, et in statum reduci quem ante decem minuta habuit.\n\nNovas quoque vias deficiendi creavit. Quinque servitores in una cista significat unam vim electricam quinque servitores deicere posse, ut in capite 8 vidisti. Et ad **luxuriem** ducit: quia novus servitor nihil constat, omnes unum accipiunt, et post duos annos nemo scit ad quid `TEST01` sit. Ex eo tempore renovatus non est, et in eodem reti stat quo cetera omnia.\n\nHypervisor Windows **Hyper-V** vocatur. Eum familia cmdlets regis quae omnia `VM` in nomine ferunt. A mensa tua valent per `-ComputerName HV01`. Cave hic parvum verbum: `Stop-VM` machinam urbane rogat ut se claudat, et `Stop-VM -TurnOff` obturamentum extrahit. In indice quinque machinarum unum `*` in falso loco societatem exstinguit."
 },
 "s9-vms": {
  "title": "Domus et cubicula eius",
  "body": "`Get-VM -ComputerName HV01` machinas virtuales hospitis ostendit: statum, processorium, memoriam, tempus cursus. `State` est `Running` aut `Off`. Columna `Heartbeat` plus tibi dicit quam status: dicit num systema operandi **intus** respondeat. Machina quae `Running` est cum `NoContact` est ut fenestra illuminata post quam nemo ianuam aperit.\n\nMemoria machinae mutari potest tantum cum exstincta est, per `Set-VM -MemoryStartupBytes 8GB`. Antequam uni machinae plus memoriae das, specta hospitem: cubicula maiora domo esse non possunt. Et `AutomaticStartAction` decernit quid machinae accidat cum hospes iterum incipit. Ex capite 8 scis cur hoc valeat.",
  "task": "Enumera machinas `HV01` cum statu et pulsu. Da `TEST01`, quae exstincta est, 8 GB memoriae, incipe eam, et proba.",
  "key": "Running dicit machinam accensam esse. Heartbeat dicit aliquem domi esse.",
  "linux": "`virsh list --all` et `virsh setmem` pro KVM.",
  "anatomy": [
   "machinae virtuales",
   "in hoc hospite",
   "et quattuor res quae primae valent"
  ]
 },
 "s9-new": {
  "title": "Novus servitor uno minuto",
  "body": "`New-VM` nomine, memoria, generatione, disco, reti eget. Elige **generationem 2**: cum UEFI et Secure Boot incipit, et recta electio est omni Windows recenti. Rete est **commutator virtualis**, commutator ex programmate factus intra hospitem, vero fune coniunctus.\n\nEt nunc aliquid ex capite 4 redit. Commutator virtualis VLAN quoque novit. Sine optione nova machina in solitum rete hospitis cadit. `Set-VMNetworkAdapterVlan -Access -VlanId 20` eam ponit ubi esse debet. Cum nova machina virtualis rete non habet, tria specta: nomen commutatoris, VLAN, et num quis eam omnino inseruerit.",
  "task": "In `HV01` crea machinam `APP01`: generatio 2, 4 GB memoriae, discus `D:\\VMs\\APP01.vhdx` cum 80 GB, coniuncta cum `vSwitch-LAN`. Pone adaptatorem eius in VLAN 20, fac ut sua sponte incipiat, et incipe eam.",
  "key": "Nomen, memoria, generatio, discus, commutator, VLAN. Deinde incipe eam.",
  "linux": "`virt-install --name app01 --memory 4096 --disk size=80 --network bridge=br0`.",
  "anatomy": [
   "nova machina virtualis",
   "machinamenta eius",
   "novus discus, ut fasciculus",
   "in hunc commutatorem inserta"
  ]
 },
 "s9-checkpoint": {
  "title": "Signum libri in tempore",
  "body": "Ante periculosam mutationem machinae virtualis signum libri ponis: `Checkpoint-VM WEB01 -SnapshotName 'before 5.2'`. Si mutatio male cedit, `Restore-VMSnapshot` machinam ad hoc momentum reducit, cum disco et optionibus. Ut magia sentitur, et ut omnis magia pretium habet.\n\nEx hoc momento omnis mutatio in fasciculum additum scribitur, et hic fasciculus crescit. Punctum custoditum quod tres menses manet discum hospitis devorat, et tum **omnes** machinae consistunt. Dele id igitur cum mutatio se probavit, post unum aut duos dies. Et numquam id cum exemplari servato confunde. In eodem disco in eadem cista iacet. Si cista ardet, signum cum libro ardet. Pro moderatoribus dominii singularis monitio est: noli moderatorem retro vertere dum ceteri pergunt. Index viatores temporis non amat.",
  "task": "Crea punctum custoditum `WEB01` nomine `before update`, et ostende id. Renovatio bene cessit; remove igitur punctum iterum.",
  "key": "Punctum custoditum signum libri est. Una cum libro ardet.",
  "linux": "`virsh snapshot-create-as`, eodem pretio et eadem monitione.",
  "anatomy": [
   "pone signum huic machinae",
   "cum nomine quod post hebdomadem intelleges",
   "in hoc hospite"
  ]
 },
 "s9-ghana": {
  "title": "Servitor in Ghana",
  "body": "Die Martis mense Iunio anni 2017 quadra in sede principe societatis navalis Maersk Hafniae nigra facta sunt, unum post alterum, celerius quam homines per ambulacra currere et obturamenta extrahere poterant. Programma **NotPetya** vocabatur. Fere 45000 computatrorum et 4000 servitorum huius solius societatis delevit, et in portibus mundi currus ante portas stabant quae iam non aperiebantur.\n\nExemplaria fere omnium servata erant. Deinde aliquis de moderatoribus dominii rogavit, machinis quas ex capite 3 nosti. Fere 150 eorum per mundum dispersi erant, et omnia inter se transcribebant; itaque nemo de proprio exemplari cogitaverat. Omnes perierant, quia cladem quoque inter se transcripserant.\n\nOmnes praeter unum. In officio in Ghana ante impetum electricitas defecerat. Moderator dominii ibi exstinctus erat, et sic superfuit. Linea ex Ghana tardior erat quam ut data transferret. Collega igitur cum disco in Nigeriam volavit, eum in aeroportu alteri collegae tradidit, et hic eum in Angliam tulit. Rete societatis per totum mundum patentis ex uno disco in sarcina manuali restitutum est.\n\nRegula quae ex hac fabula sequitur **3-2-1** vocatur. **Tria** exemplaria datorum tuorum, in **duobus** diversis generibus repositorii, et **unum** eorum alibi. Hodie duo numeri adduntur: unum exemplar quod nemo mutare potest, ne ratione quidem tua moderatoris, et **nulli** errores cum restitutionem probas.\n\nUltimum gravissimum est. Nemo exemplar servatum vult. Quod homines volunt est *restitutio*. Exemplar quod numquam restitutum est rumor est. In proximis lectionibus exemplar facis, et deinde partem facis quam pleraeque societates omittunt."
 },
 "s9-backup": {
  "title": "Fac exemplar servatum",
  "body": "Windows Server suum programma exemplarium secum fert. Facultas est quam instituis, `Windows-Server-Backup`, et eam per `wbadmin` regis. Non tam commodum est quam magna producta, sed adest, gratuitum est, et id in minima sede invenies.\n\n`wbadmin start backup -backupTarget:E: -include:D: -quiet` discum D in E servat. Programma **umbra disci** utitur: imagine congelata, ut fasciculi quoque servari possint qui hoc momento aperti sunt. `wbadmin get versions` enumerat quid habeas. Omne exemplar signum versionis, diem, horam habet, et eo ad viam retro eges. In vera vita E: primum tantum ex tribus exemplaribus esset. In eadem machina est.",
  "task": "In `FS01`: institue facultatem `Windows-Server-Backup`, serva discum `D:` in `E:`, et enumera versiones.",
  "key": "Nemo exemplar vult. Omnes restitutionem volunt.",
  "linux": "`restic backup` aut `borg create`, et LVM snapshot pro imagine congelata.",
  "anatomy": [
   "incipe nunc exemplar",
   "scribe id huc",
   "serva hunc discum",
   "sine quaestionibus, quia e longinquo nemo respondere potest"
  ]
 },
 "s9-restore": {
  "title": "Et nunc via retro",
  "body": "Semel in mense elige fasciculum fortuito et restitue eum. **Non in locum primum**, quia primus recentior est et aliquis in eo laborat, sed in proprium scrinium. Deinde proba eundem fasciculum esse: `Get-FileHash` vestigium digiti rerum contentarum computat. Si duo vestigia paria sunt, fasciculi pares sunt, usque ad ultimum bit.\n\nMetire tempus quoque. Duo numeri ad omne exemplar pertinent, et de eis rectores decernere debent, non tu. **RPO** quaestio est «quantum operis amittere licet?». Decernit quam saepe serves. **RTO** quaestio est «quam diu durare licet?». Decernit quomodo restituas. Si 600 GB per lineam tardam referre debes, nulla oratio id celerius faciet.",
  "task": "In `FS01` inveni versionem exemplaris proximae noctis. Restitue `D:\\Shares\\Finance\\budget-2027.xlsx` in `D:\\Restore`, et compara vestigia primi et restituti fasciculi.",
  "key": "Exemplar quod numquam restitutum est rumor est.",
  "linux": "`restic restore --target /restore`, et `sha256sum`.",
  "anatomy": [
   "refer aliquid",
   "ex hoc exemplari",
   "hunc fasciculum",
   "in hoc scrinium, non super primum"
  ]
 },
 "s9-cloud": {
  "title": "Cubiculum servitorum alterius",
  "body": "Fortasse miratus es quando hic cursus de nube loqueretur. Responsum est eum hoc semper fecisse. Servitor Windows in Azure aut apud Amazon eadem ministeria, eadem acta eventuum, eundem murum igniferum intus habet. Per idem PowerShell te coniungis. Sola cista cana alterius est, et eam portare non debes.\n\nQuod mutatur nomina paucarum rerum sunt quas nosti. **Microsoft Entra ID** index in nube est. Usores et greges habet ut Active Directory, sed nullas OU, nullum Kerberos in corde, et nullos moderatores dominii quos iterum incipere possis. Multae societates utrumque habent et ea synchronizant. **Intune** pro computatris gestabilibus facit quod regula gregis pro computatris in dominio facit, et per interrete valet; computatrum igitur numquam in officium venire debet. **Azure Arc** servitorem ex hypogeo tuo in eundem indicem ponit quo sunt servitores nubis.\n\nTres mores ibi graviores fiunt. **Sumptus:** oblita machina probationis in tuo cubiculo parum electricitatis constat, et in nube omni mense rationem mittit. **Identitas:** murus circa aedificium iam non est; ratio igitur murus est. Altera probatio pro omni moderatore suasio non est, sera est. **Codex:** in nube nemo quadraginta servitores pulsibus componit. Eos in fasciculo textuali describis et instrumentum eos creare sinis. Iam scis quomodo sentiatur cum scriptum hoc pro te facit.\n\nEt una sententia ad disputationes: venditor nubis spondet ministerium currere. Non spondet data tua restitui posse postquam collega tuus ea delevit. Regula 3-2-1 exceptionem pro aliorum aedificiis non habet."
 },
 "s9-wake": {
  "title": "Quis primus expergiscitur?",
  "body": "Cum hospes vim electricam amittit et redit, aliquis decernere debet quae machinae virtuales incipiant. Optio `AutomaticStartAction` vocatur, et tres valores habet. `Nothing`: exstincta manet. `StartIfRunning`: incipit si antea currebat. `Start`: semper incipit.\n\n`StartIfRunning` ab initio positum est, et callidum sonat. Sed cogita de machina quam ad curationem clauseras cum electricitas defecit. Exstincta manet, et nemo ante diem Lunae animadvertit. Pro servitoribus quibus societas eget `Start` honestum responsum est.\n\nOrdo quoque valet. Moderator dominii primus venire debet, quia ceteri omnes eum de nominibus et tesseris rogant. `AutomaticStartDelay` ceteros pauca minuta exspectare iubet.",
  "task": "Inspice actionem initii omnium machinarum in `HV01`. Quattuor servitores `DC01`, `FS01`, `WEB01`, `PRN01` semper incipere debent, et `TEST01` numquam sua sponte incipere debet. Noli quicquam accendere aut exstinguere.",
  "key": "Graves machinae: Start. Machinae probationis: Nothing.",
  "linux": "`virsh autostart name`.",
  "anatomy": [
   "quis quid facit?",
   "haec machina",
   "semper incipit",
   "in hoc hospite"
  ]
 },
 "s9-wire": {
  "title": "Funis quem tangere non potes",
  "body": "Machina virtualis chartam retis habet, et haec charta funem habet, et funis in commutatorem insertus est. Haec omnia tantum ut optio exsistunt, et omnia falsa esse possunt.\n\n`Get-VMNetworkAdapter` ostendit cum quo commutatore virtuali machina coniuncta sit. Si campus vacuus est, funis humi iacet. `Get-VMNetworkAdapterVlan` VLAN ostendit. Machina in falso VLAN prorsus sana est, et sola.\n\nBonum hoc est: eam aliter inserere potes dum currit, a sella tua. `Connect-VMNetworkAdapter` eam inserit, `Set-VMNetworkAdapterVlan -Access -VlanId` VLAN eligit. Compara cum machina quae valet. Hoc celerius est quam omnis descriptio.",
  "task": "Compara rete `TEST01` cum reti `WEB01`. Coniunge `TEST01` cum `vSwitch-LAN` et pone eam in VLAN 20.",
  "key": "Running et non attingitur: specta funem (commutatorem) et VLAN.",
  "linux": "`bridge` et instrumentum `tap`, nominibus amicioribus.",
  "anatomy": [
   "insere funem huius machinae",
   "in hunc commutatorem",
   "et elige VLAN"
  ]
 },
 "s9-drill": {
  "title": "Exercitatio",
  "body": "Omne officium semel in anno exercitationem incendii habet. Omnes scalas descendunt, in area curruum stant, et aliquis animadvertit ianuam in aream clausam esse. Ad hoc exercitatio est. Non est ut ostendat omnia valere. Est ut ianuam clausam die sine incendio inveniat.\n\nIn cubiculo servitorum fere nemo hoc facit. Sunt exemplaria, est consilium, et est spes ea inter se convenire. Deinde dies venit, et apparet: exemplar adest, sed tessera eius in fasciculo in servitore est qui modo arsit. Nemo ordinem novit. Restitutio undeviginti horas poscit, non duas quas aliquis olim aestimavit.\n\nIncipe a parvo. Semel in mense refer **unum fasciculum**, in aliud scrinium, et compara eum cum primo. Decem minuta. Semel in trimestri refer totum servitorem, in hospite probationis sine reti. Scribe quam diu duraverit. Hic numerus pluris est quam omnes libelli venditorum.\n\nDuae quaestiones te adiuvant cum rectoribus loqui. **Quantum perire licet?** Si exemplar noctu fit, responsum est: usque ad unum diem. **Quam diu durare licet?** Roga hoc ante calamitatem, et roga eos qui pecuniam curant. Plerumque dicunt «nihil et statim». Tum eis ostendis quid hoc constet, et postea loqui potestis.\n\nEt imprime consilium. In charta. Ibi iacere debet ubi id sine computatro attingere potes, cum numeris telephonicis, ordine, loco tesserarum. In calamitate servitor fasciculorum cum consilio calamitatis primus perit."
 },
 "s9-sc-update": {
  "title": "Casus: Renovatio quae non expergefacta est",
  "body": "Proxima nocte collega renovationem in `WEB01` instituit et eum iterum incepit. Non rediit. Porta ex hora 23:10 sine conexu est, collega dormit, et in notis eius sententia diei stat: «punctum custoditum antea feci, si forte».\n\nDuo puncta custodita sunt. Lege nomina et dies antequam per tempus iter facis. Falsum portam in mensem Augustum reduceret.",
  "key": "Nomina punctum custoditum ita ut ignotus eo hora tertia noctis uti possit.",
  "hint": "Dies tibi dicunt quod punctum proxima nocte factum sit.",
  "goals": [
   "Inspice machinam in hospite eius: `Running` est, sed pulsus deest.",
   "Enumera puncta custodita et restitue rectum.",
   "Incipe `WEB01`, et proba `https://portal.harborpine.example` respondere.",
   "Remove oblitum punctum mensis Augusti, quod discum hospitis devorat."
  ]
 },
 "s9-sc-deleted": {
  "title": "Casus: Parvum tantum scrinium erat",
  "body": "Hora 08:05. Sofia Brandt vocat et submississime loquitur. Scrinium `Invoices` in communicatione `Finance` abest. «Puto me ordinavisse.» In receptaculo purgamentorum non est, quia fasciculi communicationis retis numquam illuc veniunt. Fiscus has rationes hodie exspectat.\n\nDuo exemplaria habes, ex vespere Saturni et ex vespere Solis. Addit se ex hora 07:00 in ratione sumptuum laborare. Noli ei hoc quoque auferre.",
  "key": "Restitue rem parvam, non magnam. Et esto benignus: iam sciunt.",
  "hint": "Restitue solum scrinium quod deest, non totam communicationem.",
  "goals": [
   "Inveni versiones exemplaris in `FS01`.",
   "Restitue scrinium `D:\\Shares\\Finance\\Invoices` ex **novissimo** exemplari, cum omnibus tribus rationibus.",
   "Ratio sumptuum huius mane superscribi non debet.",
   "Scribe `C:\\Reports\\restore.txt` cum `What:`, `From:`, `Result:`, `Lesson:`."
  ]
 },
 "s9-sc-drill": {
  "title": "Casus: Exercitatio incendii",
  "body": "Nihil accidit. Ob hoc ipsum hodie bonus dies est. Mara rogat: «Si index stipendiorum nunc periisset, possemusne eum referre? Noli mihi dicere. Ostende mihi.»\n\nRestitue fasciculum `payroll-nov.csv` ex scrinio `D:\\Shares\\Finance` `FS01` ex novissimo exemplari, sed in scrinium `D:\\Drill`, ne quis animadvertat. Compara restitutum fasciculum cum primo per vestigium. Scribe exitum in `C:\\Reports\\drill.txt`: versionem exemplaris, et verbum `identical` aut `different`. Deinde purga.",
  "key": "Exemplar spes est. Fasciculus restitutus factum est.",
  "hint": "Primum index versionum. Deinde restitue unum fasciculum, in alium locum.",
  "goals": [
   "Restitue fasciculum ex novissimo exemplari in `D:\\Drill`.",
   "Compara eum cum primo per vestigium.",
   "`C:\\Reports\\drill.txt` versionem et exitum continet.",
   "Primus numquam tactus est, et `D:\\Drill` iterum abest."
  ]
 },
 "s9-check": {
  "title": "Probatio scientiae: Machinae virtuales et restitutio",
  "q": [
   [
    "Cur punctum custoditum exemplar servatum non est?",
    [
     "In eodem repositorio iacet quo machina",
     "Nimis parvum est",
     "Nomen non habet",
     "Licentia eget"
    ],
    "Si hospes aut discus eius deficit, utrumque perit."
   ],
   [
    "Quid dicit regula 3-2-1?",
    [
     "Tria exemplaria, duo genera repositorii, unum alibi",
     "Tres servitores, duo disci, unus moderator",
     "Tria exemplaria in die, duo in hebdomade, unum in mense",
     "Tres tesserae, duae probationes, una ratio"
    ],
    "Exemplar alibi positum incendium, furtum, plerosque impetus superat."
   ],
   [
    "Machina virtualis `Running` est, sed pulsus eius `NoContact` dicit. Quid hoc significat?",
    [
     "Machina accensa est, sed systema intus non respondet",
     "Hospes exstinctus est",
     "Machina intermissa est",
     "Omnia bene sunt"
    ],
    "Status ab hospite venit, pulsus ab intus."
   ],
   [
    "Quo fasciculum restituis cum exemplar probas?",
    [
     "In proprium scrinium, et deinde vestigia comparas",
     "Super primum",
     "In mensam usoris",
     "Nusquam, acta sufficiunt"
    ],
    "Primus recentior esse potest, et aliquis fortasse in eo laborat."
   ],
   [
    "Quid RPO describit?",
    [
     "Quantum operis perire liceat",
     "Quam diu reparatio durare possit",
     "Quam magnum exemplar sit",
     "Quis curam gerat"
    ],
    "Decernit quam saepe serves. Tempus reparationis RTO est."
   ],
   [
    "Quid interest inter `Stop-VM` et `Stop-VM -TurnOff`?",
    [
     "Prius systema rite claudit, alterum obturamentum extrahit",
     "Alterum tantum celerius est",
     "Prius machinam delet",
     "Nihil"
    ],
    "Utere `-TurnOff` tantum cum systema intus iam non respondet."
   ],
   [
    "Quae actio initii servitori convenit quo societas semper eget?",
    [
     "`Start`",
     "`Nothing`",
     "`Save`",
     "`StartIfRunning`"
    ],
    "Cum StartIfRunning exstinctus manet si forte exstinctus erat cum electricitas defecit."
   ],
   [
    "Machina virtualis currit, et nemo eam attingere potest. Quid in hospite inspicis?",
    [
     "Commutatorem virtualem et VLAN eius",
     "Magnitudinem disci eius",
     "Nomen eius",
     "Numerum punctorum custoditorum eius"
    ],
    "Funis machinae virtualis optio est."
   ],
   [
    "Quae est optima probatio exemplar bonum esse?",
    [
     "Fasciculus ex eo restitutus et comparatus",
     "Signum viride in programmate",
     "Magnus fasciculus in disco",
     "Ratio venditoris"
    ],
    "Fac id die quieto, in aliud scrinium."
   ]
  ]
 }
};
