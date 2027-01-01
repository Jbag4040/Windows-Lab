/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t3, la. The fields are explained at fill() in js/i18n.js.
export default {
 "r-token": {
  "title": "Index numerorum es",
  "body": "Cum inis, Windows tesseram tuam semel probat neque umquam postea de nomine tuo cogitat. Pro eo insigne tibi dat, quod **signum accessus** (access token) vocatur. In insigni numeri sunt, SID appellati: unus tuus, unus cuiusque gregis cuius particeps es. Quotiens fasciculum aperis, programma incipis, ministerium sistis, Windows insigne tuum cum indice obiecti comparat et quaerit num quid congruat. Haec est tota ratio securitatis, et celeris est quia numeros comparat, non nomina.\n\nTria inde sequuntur, et singula aenigma explicant quo homines per annos vexantur.\n\n- **Nomen rationis mutare nihil mutat.** Nomen est titulus hominibus scriptus. Numerus manet, et cum eo omnia iura.\n- **Rationem delere et eodem nomine iterum creare accessum non restituit.** Nova ratio novum numerum habet. Claustris est advena qui forte notus videtur.\n- **Mutationes gregum novum initum requirunt.** Insigne imprimitur cum inis. Si Mara te hora decima in gregem recipit, insigne tuum horae octavae id nescit. Exi, ini, et valet. Haec una sententia mirum numerum petitionum auxilii claudit.\n\nUnum adhuc artificium in insigni est. Si administrator es, Windows **duo** imprimit cum inis: plenum et infirmum. Infirmum portas. Validum in arca manet donec id petis, et illa quaestio est fenestra quam omnes claudunt nec legunt. Nos eam legemus."
 },
 "t3-whoami": {
  "title": "Lege insigne tuum",
  "body": "`whoami` rationem tuam forma DOMINIUM\\nomen imprimit. `whoami /groups` greges in insigni tuo imprimit, et `whoami /priv` privilegia tua, id est iura res singulares faciendi, velut machinam claudendi.\n\nDiligenter inspice versum `BUILTIN\\Administrators` in indice gregum. Attributum eius dicit **Group used for deny only**. Hoc significat: administrator es, sed haec fenestra insigne infirmum portat, et grex solum contra te valet. Ultimus versus, **Mandatory Level**, apertius dicit. `Medium` est fenestra solita, `High` est fenestra cum iuribus elatis. Cum mandatum per «Access is denied» deficit quamquam administrator es, hic primum inspice.",
  "task": "Imprime nomen rationis tuae, deinde greges in insigni tuo, deinde privilegia tua.",
  "key": "Deny only significat: clavis tua est, sed in arca iacet.",
  "linux": "`whoami /groups` est `id`. Discrimen inter Medium et High est discrimen inter te et `sudo`."
 },
 "t3-elevate": {
  "title": "Exsequere ut administrator",
  "body": "Ad systema mutandum insigne validum requiritur, et fenestram iam apertam provehere non potes. Pro ea **novam fenestram cum iuribus elatis** aperis. Ex PowerShell mandatum est `Start-Process pwsh -Verb RunAs`. Windows confirmationem petit (haec est custodia rationum, UAC), et titulus novae fenestrae a verbo **Administrator** incipit.\n\nLabora iuribus elatis solum dum eis eges, et postea fenestram per `exit` claude. Causa non est urbanitas. Quidquid ex tali fenestra incipis, et ipsum iura elata habet, etiam id quod incipere noluisti. In hac lectione primum specta quomodo mandatum deficiat. Errorem quem consulto fecisti postea facile agnosces.",
  "task": "Conare ministerium `Spooler` in fenestra tua solita iterum incipere, et lege errorem. Deinde aperi fenestram cum iuribus elatis, ibi ministerium iterum incipe, et fenestram per `exit` relinque.",
  "key": "Specta titulum fenestrae: dicitne Administrator?",
  "linux": "Linux unum mandatum per `sudo` effert. Windows more suo totam fenestram effert. Windows 11 nunc suum `sudo` habet, sed ex se exstinctum est.",
  "anatomy": [
   "incipe programma",
   "novum PowerShell",
   "ut administrator: hoc quaestionem UAC movet"
  ]
 },
 "t3-users": {
  "title": "Rationes locales",
  "body": "Omne computatrum Windows parvum suum indicem rationum habet, etiam cum ad dominium pertinet. `Get-LocalUser` eum ostendit. Fere semper `Administrator` et `Guest` videbis, in statione operaria ambo inactivos, et sic esse debet.\n\n`New-LocalUser` rationem creat. Tesseram aperte scriptam recusat, quia **SecureString** vult. In vita vera eam rogatus scribis: `$pw = Read-Host -AsSecureString`. In scriptis laboratorii videbis `ConvertTo-SecureString 'text' -AsPlainText -Force`, et verbum **Force** ibi est ut paulum te pudeat. Nova ratio nullius gregis particeps est; itaque non multum potest. De eis qui abeunt: **primum inactiva, postea dele**. Ratio inactiva cum omnibus quae habebat redire potest, deleta non potest.",
  "task": "Crea usorem localem `kiosk` cum tessera saltem 8 signorum et descriptione `Front desk`. Deinde cura ut ratio `labtech` activa sit, et enumera omnes usores locales.",
  "key": "Primum inactiva, postea dele.",
  "linux": "`Get-LocalUser` legit quod `/etc/passwd` continet, `New-LocalUser` est `useradd`, et `Disable-LocalUser` est `usermod -L`.",
  "anatomy": [
   "involve tesseram",
   "crea rationem cum ea",
   "et dic cur exstet"
  ]
 },
 "t3-groups": {
  "title": "Greges iura portant",
  "body": "Iura gregum sunt, et homines in gregibus sunt. Si ius homini ipsi das, eius meminisse debebis cum munus mutabit, nec memineris. Greges insiti plerisque necessitatibus sufficiunt: `Users` ad solitum laborem, `Remote Desktop Users` ad ineundum e longinquo, `Event Log Readers` eis qui solum spectant.\n\nGrex `Administrators` saepe inspiciendus est, quia ibi commoditas latet. Aliquis olim instrumentum impressorii instituere debebat, et post tres annos mensa hospitum adhuc machinam possidet. `Get-LocalGroupMember Administrators` duo secunda poscit. Ratio quae subest nomen habet, **minimum ius** (least privilege): quaeque ratio accipit quod opus eius requirit, neque quicquam aliud.",
  "task": "Inspice participes gregis `Administrators`. Ratio `kiosk` ibi esse non debet: remove eam. Deinde adde eam ad `Remote Desktop Users`, ut auxilium e longinquo iuvare possit.",
  "key": "Administrators primum inspice. Ibi vetera beneficia habitant.",
  "linux": "`Administrators` est quod in Linux `sudo` vel `wheel` est. `Add-LocalGroupMember` est `usermod -aG`."
 },
 "r-acl": {
  "title": "Index in omni ianua",
  "body": "Omnis fasciculus et omne scrinium in disco Windows indicem portat. Verum nomen eius est **index accessus** (access control list) vel ACL, et quisque versus tres partes habet: quis, quid, et permittere an negare. Cum ianuam aperis, Windows numeros insignis tui cum versibus indicis comparat. Nihil aliud est. Nullum est iudicium, nulla circumstantia, nullum «sed res urget».\n\nCompara hoc cum iuribus antiquis Linux, ubi fasciculus unum possessorem, unum gregem, ceteros omnes habet, novem omnino bitos. Index Windows tam longus esse potest quam vis. Scribere potes rem pecuniariam fasciculos mutare posse, inspectores legere, unum certum conductorem neutrum. Pretium huius libertatis est quod indices longi fiunt, et longos indices nemo legit.\n\nDuae regulae eos breves servant. Prima est **hereditas**: novus fasciculus indicem scrinii in quo nascitur describit; itaque iura in scriniis pone, in summo, et singulos fasciculos relinque. In exitu mandati `icacls` versus hereditarios signo `(I)` agnoscis. Altera regula est gregibus permittere, numquam hominibus.\n\nEt tum est **negare**. Versus negans semper vincit versum permittentem. Instrumentum commodum videtur, et plerumque insidiae sunt, quia ad omnes pertinet quorum insigne congruit, et unus ex gregibus tuis fortasse aliter congruit ac putabas. Administratores uno `Deny Everyone` se ipsos ex scriniis suis excluserunt. Si quis accessum habere non debet, solutio munda fere numquam est vetare. Est desinere permittere.\n\n## Litterae\n\n- `F` plenum ius, etiam indicem ipsum mutandi\n- `M` mutare: legere, scribere, delere\n- `RX` legere et exsequi\n- `R` solum legere\n- `W` solum scribere\n- `(OI)(CI)` versus ad fasciculos (object inherit) et scrinia (container inherit) inferiora transit"
 },
 "t3-icacls": {
  "title": "Lege indicem",
  "body": "`icacls` cum via indicem accessus imprimit, singulis versibus: rationem, duo puncta, iura in uncis rotundis. `HARBORPINE\\GG-Sales:(OI)(CI)(M)` significat gregem GG-Sales omnia hic mutare posse, et fasciculos scriniaque inferiora id hereditate accipere. Versus cum `(I)` desuper venit; itaque eum hic mutare non potes, sed solum ubi positus est.\n\nIn PowerShell eadem ut obiecta veniunt: `(Get-Acl C:\\Data\\Projects).Access`. Plus est legendum et melius ad cribrandum, velut cum omnia scrinia invenire vis quae aliquid `Everyone` permittunt. Ad celerem aspectum administratores adhuc `icacls` sumunt, quia multum veri quattuor versibus imprimit.",
  "task": "Lege indicem scrinii `C:\\Data\\Projects` per `icacls`, deinde indicem fasciculi `plan.txt` qui inest, et inveni versus hereditarios. Deinde lege scrinium per `(Get-Acl ...).Access`.",
  "key": "(I) significat: noli hic reparare, repara supra.",
  "linux": "`icacls` solum est `ls -l` et `getfacl` simul. Novem biti non sunt, solus index."
 },
 "t3-grant": {
  "title": "Muta indicem",
  "body": "`icacls PATH /grant ACCOUNT:RIGHTS` versum addit, et `/remove ACCOUNT` omnes versus rationis tollit. In scrinio signa hereditatis ante litteram scribe, aliter novi fasciculi ius non accipient: `/grant \"HARBORPINE\\GG-Sales:(OI)(CI)M\"`.\n\nVirgulae geminae in PowerShell magni momenti sunt. Sine eis **exsequi** conatur quod inter uncos stat, et nuntius erroris qui sequitur nihil ad iura pertinet. Da `M` eis qui cum fasciculis laborant. `F` non est «paulo plus». Ius indicem mutandi continet, et cum eo ius te excludendi.",
  "task": "In `C:\\Data\\Projects` Priya (`p.nair`) ut homo plenum ius habet. Remove versum eius, et da gregi `HARBORPINE\\GG-Sales` ius mutandi, quod omnia inferiora hereditate accipiant.",
  "key": "Da M gregibus. Plenum ius est clavis universalis, non beneficium.",
  "linux": "`/grant` est `setfacl -m`, et `(OI)(CI)` facit quod `setfacl -d`: norma omnium novorum.",
  "anatomy": [
   "in hoc scrinio",
   "adde versum",
   "huic gregi",
   "fasciculi et scrinia inferiora eum hereditate accipiunt",
   "mutare"
  ]
 },
 "r-secrets": {
  "title": "Cur nemo tesseras amet",
  "body": "Tessera mirum inventum est. Ab hominibus postulat ut id bene faciant quod male faciunt, ut rem sine sensu meminerint, et eos punit si eam scribunt. Itaque faciunt quod omnes faciunt. Nomen canis sumunt, litteram magnam in fronte et signum exclamationis in fine ponunt, et undecim locis eo utuntur.\n\nDiu peritorum responsum erat rem difficiliorem facere: signa singularia, nova tessera tricesimo quoque die. Non profuit. Homines mense Iunio `Summer2026!` scribebant et mense Septembri `Autumn2026!`, et hoc etiam oppugnatores sciebant. Hodie consilium instituti Americani NIST et multorum aliorum conversum est. **Longitudo vincit implicationem.** Noli quemquam sine causa cogere ut tesseram mutet. Et novas tesseras cum indicibus surreptarum compara.\n\nSententia ex quattuor verbis fortuitis facilis est memoratu et diutissime divinanda. Melius etiam: **custos tesserarum** eas inveniat et meminerit, singulas singulis locis. Tum tessera surrepta unam ianuam aperit, non undecim.\n\nMaximus gradus est secunda probatio. Quod scis, surripi potest te non sentiente. Quod **habes**, telephonum aut parva clavis in anulo, statim desideras. Et novissimum genus, quod **passkeys** vocatur, secreto omnino caret: instrumentum tuum probat quis sit, et nihil restat quod in falsam paginam scribere possis.\n\nAdministrator unum officium amplius habes. Tu es a quo tesserae petuntur, et qui primas ponis. Numquam quemquam suam roga, ne quis rogari assuescat. Numquam tesseram in petitione, epistula, scripto pone. Et ipse duas rationes habe: unam ad epistulas legendas, alteram ad claves aedificii."
 },
 "t3-owner": {
  "title": "Fasciculus qui nullius est",
  "body": "Omnis fasciculus **possessorem** habet. Plerumque is est qui eum creavit, et possessor semper unum ius singulare habet: indicem iurum mutare, etiam si index nihil de eo dicit. Cum ratio possessoris deletur, numerus restat, `S-1-5-21-...`, et scrinium quod nemo aperire potest. Ne administrator quidem in indice est.\n\nAdministrator non statim introspicere potest, sed **possessionem capere** potest. Hoc consulto fit, et in acta scribitur. `takeown /f PATH /r` scrinium capit et omnia quae insunt. Postea, ut possessor, novum indicem per `icacls` scribere potes. Duo gradus, semper hoc ordine: primum posside, deinde aperi.",
  "task": "Scrinium `C:\\Data\\Handover` rationis est quae non iam exstat. Conare id enumerare. Deinde cape possessionem, da `BUILTIN\\Administrators` plenum ius (quod omnia inferiora hereditate accipiant), et lege `supplier-list.txt`.",
  "key": "Exclusus per rationem deletam: primum takeown, deinde icacls.",
  "linux": "`chown -R`, hoc discrimine, quod root eo ad legendum non eget. Administrator Windows id petere debet, et vestigium relinquit.",
  "anatomy": [
   "fi possessor huius scrinii",
   "et omnium quae insunt",
   "deinde muta indicem",
   "et administratores admitte"
  ]
 },
 "t3-sid": {
  "title": "Numerus post nomen",
  "body": "Windows neminem nomine novit. Cum ratio creatur, **SID** accipit, numerum securitatis, et hic numerus in omni indice iurum stat. Nomen est titulus tantum superpositus. Itaque nomen rationis mutare potes neque quicquam amittis, et ratio deleta non redit si novam eodem nomine creas. Apud Windows est advena qui forte eodem modo vocatur.\n\nQuidam numeri ubique idem sunt. SID qui in `-500` exit semper est administrator insitus, etiam si quis nomen eius in `Gandalf` mutavit. `S-1-5-18` est systema ipsum, et `S-1-1-0` sunt omnes. `whoami /user` numerum tuum ostendit, et `Get-LocalUser` proprietatem `SID` habet.",
  "task": "Ostende SID tuum per `whoami`. Deinde enumera rationes locales cum SID suis, et scribe **nomen** rationis cuius numerus in `-500` exit in `C:\\Logs\\admin-500.txt`.",
  "key": "Nomina tituli sunt. -500 est administrator, quocumque nomine hodie vocatur.",
  "linux": "Numerus usoris, `uid`, idem munus habet, et `0` tam clarus est quam `-500`. SID longior est, quia in tota societate unicus esse debet.",
  "anatomy": [
   "rationes huius computatri",
   "cum vera sua identitate"
  ]
 },
 "t3-copyacl": {
  "title": "Unum claustrum duabus ianuis",
  "body": "Annus novus scrinium novum requirit, et prorsus eadem iura habere debet ac vetus. Indicem veterem legere et iterum scribere posses. Aut unum scrinium alteri dicat.\n\n`Get-Acl` totum indicem iurum ut obiectum reddit. `Set-Acl` tale obiectum sumit et alicubi scribit. Fistula interposita claustrum ab una ianua ad alteram describis. Haec est etiam simplicissima indicis custodia: ante mutationem periculosam serva eum in variabili, `$before = Get-Acl PATH`, et si te mutationis paenitet, redde eum.",
  "task": "Describe iura scrinii `C:\\Data\\Offers-2026` in `C:\\Data\\Offers-2027`, et proba per `icacls` ambos indices eosdem esse.",
  "key": "Get-Acl | Set-Acl claustrum describit. Vetus in variabili serva antequam mutas.",
  "linux": "`getfacl old | setfacl --set-file=- new`. Eadem cogitatio, textibus.",
  "anatomy": [
   "lege indicem huius scrinii",
   "et scribe eum in illud"
  ]
 },
 "t3-sc-newdesk": {
  "title": "Casus: Computatrum commune mensae hospitum",
  "body": "Mensa hospitum hanc stationem operariam in unam hebdomadem accipit. Tres collegae alternis vicibus sedebunt; itaque Mara unam rationem localem nomine `frontdesk` vult. «Indicem hospitum in `C:\\Data\\Visitors` scribunt», ait. «Programmata non instituunt, neque quicquam aliud ibi legunt. Et gregem primum crea, quaeso. Mense proximo altera ratio erit, et hoc iterum facere nolo.»",
  "key": "Iura gregi, homines in gregem. Secundus homo tum unum mandatum est.",
  "hint": "Grex, usor, participatio, scrinium, ius. Hoc ordine nihil bis faciendum est.",
  "goals": [
   "Crea gregem localem `Visitors-Edit`.",
   "Crea usorem localem activum `frontdesk` et pone eum in gregem.",
   "Crea scrinium `C:\\Data\\Visitors`, et fac ut grex id mutare possit, cum omnibus quae ibi postea creabuntur.",
   "`frontdesk` administrator esse non debet."
  ]
 },
 "t3-sc-denied": {
  "title": "Casus: Accessus negatur",
  "body": "Daniel in re pecuniaria laborat, et res pecuniaria `C:\\Data\\Payroll` mutare potest. Ceteri omnes eiusdem sectionis scrinium aperire possunt. Ille non potest. «Quattuor annos in grege sum», ait, et verum dicit.\n\nDum ibi es, reliquum quoque indicem inspice. Hoc scrinium salaria continet.",
  "key": "Cum unus ex grege solus exclusus est, quaere versum negantem.",
  "hint": "Quaere verbum DENY. Unus versus indicis ceteros omnes vincit.",
  "goals": [
   "Inveni versum qui Daniel excludit, et remove eum.",
   "Daniel fasciculos iterum mutare potest, per gregem suum et sine versu proprio.",
   "Adime accessum omnibus qui neque ad rem pecuniariam neque ad administratores pertinent."
  ]
 },
 "t3-sc-intern": {
  "title": "Casus: Tiro abiit",
  "body": "Aestate tiro sex hebdomades in hoc computatro laboravit, cum ratione locali nomine `intern`. Mense Septembri abiit. Ratio non abiit. «Optimus erat», ait Mara, «et unum diem administrator fuit, mense Iulio, propter impressorium.»\n\nScrinium eius `C:\\Data\\Intern` consilium continet quo grex adhuc uti vult.",
  "key": "Inactiva, ex gregibus remove, fasciculos trade. Hoc ordine, et omnia tria.",
  "hint": "Tria loca eum norunt: index rationum, greges, index scrinii.",
  "goals": [
   "Ratio `intern` non iam adhiberi potest, sed adhuc exstat.",
   "Nullius gregis particeps est qui iura dat: `Administrators` et `Remote Desktop Users`.",
   "Grex `HARBORPINE\\GG-IT` fasciculos in `C:\\Data\\Intern` mutare potest, etiam eos qui postea creantur.",
   "Versus tironis ipsius ex scrinio remotus est."
  ]
 },
 "t3-check": {
  "title": "Probatio scientiae: Usores et iura",
  "q": [
   [
    "Administrator es, sed `Stop-Service` dicit «Access is denied». Quae est causa verisimillima?",
    [
     "Fenestra iura elata non habet",
     "Ministerium corruptum est",
     "Tempus tesserae tuae exiit",
     "Ministerium alterius usoris est"
    ],
    "Fenestra solita signum infirmum portat. `whoami /groups` Administrators ostendit ut «used for deny only»."
   ],
   [
    "Mara usorem in gregem recepit, sed usor adhuc accessum non habet. Quid usor primum facit?",
    [
     "Exit et iterum init",
     "Servitorem iterum incipit",
     "Tesseram mutat",
     "24 horas exspectat"
    ],
    "Greges in signum scribuntur cum inis. Vetus signum novum gregem nescit."
   ],
   [
    "Quid signum `(I)` in exitu mandati `icacls` significat?",
    [
     "Versus a scrinio superiore hereditate venit",
     "Versus inactivus est",
     "Versus ad interrete pertinet",
     "Versus invalidus est"
    ],
    "Versus hereditarios ibi mutas ubi positi sunt, non hic."
   ],
   [
    "Usor versum permittentem per gregem habet et versum negantem ut homo. Quid fit?",
    [
     "Accessus negatur, quia negatio vincit",
     "Accessus datur, quia grex maior est",
     "Versus recentior vincit",
     "Windows administratorem rogat"
    ],
    "Negatio permissionem vincit. Itaque versus negantes raro solutio munda sunt."
   ],
   [
    "Sectio in scrinium scribere debet posse. Qui versus rectus est?",
    [
     "`\"HARBORPINE\\GG-Sales:(OI)(CI)M\"`",
     "`\"HARBORPINE\\GG-Sales:F\"`",
     "`\"Everyone:(OI)(CI)M\"`",
     "`\"HARBORPINE\\GG-Sales:R\"`"
    ],
    "Ius mutandi cotidiano labori sufficit, grex rectus possessor est, et `(OI)(CI)` facit ut novi fasciculi id hereditate accipiant."
   ],
   [
    "Operarius die Veneris abit. Quid die Veneris de ratione eius facis?",
    [
     "Inactivas eam",
     "Deles eam",
     "Nomen eius mutas",
     "Successori eam das"
    ],
    "Ratio inactiva inire non potest, et numerum accessumque suum servat, si quid forte recuperandum est."
   ],
   [
    "Scrinium rationis deletae est, et ne administrator quidem id aperire potest. Quis est ordo rectus?",
    [
     "Primum `takeown`, deinde `icacls /grant`",
     "Primum `icacls /grant`, deinde `takeown`",
     "Primum `del`, deinde `md`",
     "Primum iterum incipere, deinde `dir`"
    ],
    "Solus possessor novum indicem scribere potest. Itaque primum possessor fi."
   ],
   [
    "Rationem localem `kiosk` deles et novam eodem nomine creas. Habetne vetera iura?",
    [
     "Non, quia novum SID habet",
     "Ita, quia nomen idem est",
     "Ita, sed solum post novum initium",
     "Non, quia nomina semel tantum adhiberi possunt"
    ],
    "Iura numero dantur, non nomini."
   ],
   [
    "Quis est prudens gradus primus antequam indicem iurum implicatum mutas?",
    [
     "Veterem servare: `$before = Get-Acl PATH`",
     "`Everyone` interim plenum ius dare",
     "Computatrum iterum incipere",
     "Omnes versus delere"
    ],
    "Tum `Set-Acl` eum reddere potest si quid male cedit."
   ]
  ]
 }
};
