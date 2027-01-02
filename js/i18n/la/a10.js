/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a10, la. The fields are explained at fill() in js/i18n.js.
export default {
 "a-manners": {
  "title": "Quid examen per bonos mores intellegat",
  "body": "Caput *Emptores difficiles* in Parte 1 te colloquia docuit. Hic idem ut index est, quia examen id ut indicem rogat. In quaque quaestione unum responsum est quod emptorem primum ponit neque ei mentitur. Illud est.\n\n- **Vestitus**: vesti te ut illi quo is. **Sollemniter** in argentaria, **commode sed decenter** in plerisque officiis, veste operaria in horreo.\n- **Sermo**: nulla verba artis, nullae abbreviationes, nullus sermo vulgaris. «Computatrum tuum locum suum amisit» pro «pactum DHCP exspiravit».\n- **Animus**: laetus et **confidens**. «Hoc antea non vidi, et id inveniam.»\n- **Audi**, notas scribe, et **noli interpellare**, etiam si responsum post tria verba scis.\n- **Mores gentium**: titulis et nominibus utere ut homines volunt. Doctor Nguyen doctor Nguyen est donec tibi aliud offert. Roga quomodo nomen proferatur. Signum reverentiae est, non debilitatis.\n- **In tempore veni.** Si tardus es, voca *ante* constitutum, non postea.\n- **Nulla avocamenta**: nullae vocationes privatae, nulli nuntii, nulla retia socialia, nullum colloquium cum collega dum aliquis exspectat.\n\n## Cum difficile fit\n\n**Noli altercari** et **noli te defendere**. **Noli** difficultatem **parvi facere** («Non tam malum est»). **Noli iudicare** («Quis tale aliquid instituit?»). **Explana**: pone **quaestiones apertas** («Quid accidit antequam nuntius apparuit?»), et tuis verbis repete quid intellexeris. Et quod cum emptore expertus es in interrete non pertinet, ne sine nomine quidem.\n\n## Exspectationes\n\nDic quid facturus sis, quo usque, et quanti constet. Si plures viae sunt, offer **reparationem aut substitutionem**, cum ambobus pretiis. Nuntia **antequam** tempus praetereat, etiam si nihil novi est. Relinque aliquid **scriptum**: quid factum sit. Et **roga iterum** post paucos dies: «Operanturne adhuc omnia?» Duo minuta, et vix quisquam id facit.\n\n## Quod vides tuum non est\n\nIn mensa, in quadro, in impressorio res sunt quae **arcanae** sunt. Roga emptorem ut eas removeat aut claudat. Si quid apertum esse debet, id solum inspice quo eges."
 },
 "a-scripts": {
  "title": "Quam linguam hic fasciculus loquitur?",
  "body": "In Parte 1 ipse scripta scripsisti. In examine ea ex terminatione agnoscere debes, dicere ad quid bona sint, et quid male cedere possit.\n\n- `.bat`: batch, pro Command Prompt. Vetus, simplex, ubique\n- `.ps1`: PowerShell. Instrumentum hodiernum pro Windows\n- `.vbs`: VBScript. Reliquiae. Microsoft id gradatim ex Windows removet: ex anno 2024 facultas optionalis tantum est, et ex anno 2027 more solito exstinctum erit\n- `.sh`: scriptum shell pro Linux et macOS\n- `.js`: JavaScript. In navigatro, et etiam extra id\n- `.py`: Python. Ubique currit, sed prius instituendum est\n\n## Ad quid\n\nAd omnia quae taediosa sunt et redeunt. **Machinas iterum incipere** noctu. **Discos retis iterum conectere** postquam servitor migravit. **Applicationes instituere** in sexaginta computatris. **Exemplaria sua sponte facta.** **Nuntios colligere**: quod computatrum quam versionem habet? **Renovationes incipere.** Regula pollicis: quod tertium facis, scribis. Quod decimum facis, scriptum facit.\n\n## Quid male cedere possit\n\n- **Programma malignum.** Scriptum ex interreti id ipsum facit quod dicit, et tu id non legisti. Lege omnem versum, aut noli exsequi.\n- **Optiones mutatae.** Scriptum pro computatro probationis factum in servitore currit. Neminem rogat.\n- **Facultates male tractatae.** Circulus infinitus, variabilis quae crescit donec memoria plena sit, aut sexaginta fenestrae navigatri simul. Systema corruit, et scriptum tuum erat.\n\nErgo: primum in uno computatro, cum `-WhatIf` si talis optio est. Cum diario. Sine tesseris secretis in textu. Et numquam die Veneris post meridiem."
 },
 "a-scripts-match": {
  "title": "Quis hoc legit?",
  "body": "Sex fasciculi ex cista ministerii auxilii. Quod programma eos exsequeretur?",
  "key": "Terminatio promissum est, non probatio. Inspice fasciculum antequam eum exsequaris.",
  "ask": "Lingua",
  "rows": [
   [
    "`map-drives.bat`, qui a `@echo off` incipit",
    "Command Prompt (batch)"
   ],
   [
    "`report.ps1` cum versu `Get-Service",
    "Export-Csv`",
    "PowerShell"
   ],
   [
    "`backup.sh`, qui a `#!/bin/bash` incipit",
    "Shell in Linux aut macOS"
   ],
   [
    "`import.py` cum versu `import csv`",
    "Python"
   ],
   [
    "`menu.js` ex pagina interretiali",
    "JavaScript"
   ],
   [
    "`login.vbs` ex anno 2006",
    "VBScript"
   ]
  ]
 },
 "a-remote": {
  "title": "Octo viae in computatrum longinquum",
  "body": "Pars 2 huius officinae de nulla alia re est. Ecce conspectus, cum quaestione quam examen re vera ponit: quae convenit, et quid in ea periculosum est?\n\n- **RDP**, Remote Desktop, portus 3389: tota mensa Windows. Numquam recta in interreti, solum per VPN aut portam, cum MFA.\n- **SSH**, portus 22: linea mandatorum, occultata. Linux, commutatra, et Windows quoque. Claves pro tesseris secretis.\n- **WinRM**, portus 5985 et 5986: PowerShell remotum. Mandata in multis machinis simul. Solum intra rete.\n- **VNC**, portus 5900: imago cuiusvis systematis, etiam Mac et Linux. In vetere forma vix occultatum, itaque solum per cuniculum.\n- **SPICE**: quadrum machinae virtualis, plerumque sub Linux et KVM. Quaestio peritis, et nunc verbum nosti.\n- **VPN**: non gubernatio remota, sed via. Computatrum tuum in rete longinquum ponit. Computatrum portatile furtivum cum VPN servato clavis societatis est.\n- **RMM**, observatio et administratio remota: programma in omnibus machinis omnium emptorum, pro renovationibus, clamoribus, auxilio. Potentissimum, et ideo meta grata. MFA hic optionalis non est.\n\n## Instrumenta aliorum\n\n- **Communicatio quadri**: usor videt quid facias et te interpellare potest. Optima ministerio auxilii, et optima etiam fraudatoribus. Doce usores tuos: numquam non rogati vocamus.\n- **Conventus per cameram**: quadrum monstrat, bonus ad explicandum.\n- **Translatio fasciculorum**: SFTP pro FTP, quia FTP tesseram secretam aperte mittit.\n- **Administratio mensarum**: programmata et optiones multis computatris.\n\n## Quaestiones post omne instrumentum\n\nEstne conexio **occultata**? Quis conectere licet, et cum quo **altero factore**? **Notaturne** in diario? Debetne usor **consentire**? Et clauditurne aditus iterum cum nemo eo iam eget? Si exercere vis: omnis singula lectio Partis 2 conexio remota est."
 },
 "a-ai": {
  "title": "Collega qui omnia scit et interdum res fingit",
  "body": "Intelligentia artificialis, AI, ad ministerium auxilii pervenit. Scripta scribit, diaria in breve cogit, et comes epistulas decem minutis post quartam horam componit. Hoc propositum in examine novum est, neque rogat quomodo AI operetur. Rogat num ea ut adultus utaris.\n\n## Insita\n\n**Integratio in applicationes** significat: AI non iam pagina interretialis est, sed in programmate epistularum sedet, in programmatibus officii, in systemate tesserarum. Hoc commodum est. Et significat eam videre posse quod tu vides. Iura igitur eius tam bene cogitata esse debent quam iura hominis.\n\n## Tres debilitates\n\n- **Hallucinationes**: aliquid fingit, et certissima sonat. Cmdlet quod non exsistit, clavis registri quae pulchre convenit, sententia iudicis quam nemo umquam tulit.\n- **Praeiudicium** (bias): ex textibus hominum didicit, cum omnibus opinionibus eorum praeiudicatis. Periculosum cum petitiones munerum ordinare debet.\n- **Accuratio**: simpliciter obsoleta aut falsa esse potest. Adumbratio est, numquam auctoritas. Qui mandatum exsequitur ei respondet, et is tu es.\n\n## Regula\n\n**Usus aptus**: societas dicit ad quid AI adhiberi liceat, et ad quid non. **Plagium**: textum AI ut opus tuum praebere, aut textu alius uti quem AI tibi reddidit, violatio regularum, pactorum, aut iuris auctoris esse potest. Si rogaris, dic.\n\n## Publica an privata\n\nIn ministerio AI **publico** textus tuus societatem relinquit. Fortasse servatur, fortasse aliquis proximum exemplum eo exercet. Ergo nulla data emptorum, nullae tesserae secretae, nulla consilia interna, nullum diarium cum nominibus. **Privatum** sub potestate societatis currit, aut cum pacto quod dicit quid datis fiat. Tres quaestiones pone: **securitas datorum** (quis ad ea pervenire potest?), **fons datorum** (ex quo didicit, et estne id rectum?), **secretum datorum** (suntne homines in his datis?).\n\nBona regula cotidiana: describe *difficultatem* et non *emptorem*. «Computatrum Windows 11 singulis minutis eventum 4625 monstrat» sufficit. Nomen feminae quae ante id sedet ad neminem pertinet."
 },
 "a-t-ai": {
  "title": "Celeriter modo in chatbot",
  "body": "Jordan ex venditione ad mensam tuam stat, laetitia fulgens. Aliquid invenit quod ei cotidie horam servat.",
  "key": "Describe difficultatem et non emptorem. Et offer meliorem viam, non solum interdictum.",
  "who": "Jordan Hale",
  "talk": [
   [
    "Ecce! Totum indicem emptorum in hanc AI gratuitam in interreti transcribo, cum nominibus, venditionibus, numeris telephonicis, et mihi epistulam ad unumquemque scribit!",
    [
     [
      "Siste statim! Scisne quid feceris? Haec effusio datorum est, et nobis fortunam constare potest!",
      "Ignosce mihi! Solum celerius laborare volui.",
      "Fortasse etiam recte dicis. Sed proxime id faciet neque tibi monstrabit, et ceteri omnes quoque."
     ],
     [
      "Consilium bonum est. Sed in ministerio publico hic index societatem nostram relinquit. Quod ministerium erat, et quando?",
      "Oh. Hm. Hodie mane. Et heri. Estne hoc malum?",
      "Consilium laudas, difficultatem nominas, et facta rogas quibus eges. Plura tibi narrat quam rogavisti."
     ],
     [
      "Praeclare. Sed paulum cautus esto, bene?",
      "Certe, semper cautus sum!",
      "Comiter, et ille nescit quid «cautus» significet."
     ]
    ]
   ],
   [
    "Quid igitur nunc fit? Inne malum incidi?",
    [
     [
      "Nihil omnino. Simpliciter nemini dicimus, et proxima hebdomade oblivioni datum erit.",
      "Phu. Gratias!",
      "Data emptorum societatem reliquerunt. Num emptores certiores faciendi sint non tuum est decernere, neque illius. Et termini temporis sunt."
     ],
     [
      "Id custodi datorum nostro nuntio, et dico te ipsum ad me venisse. Scribe, quaeso, quid in eo fuerit.",
      "Bene. Aequum est.",
      "Nuntiatum et scriptum est, et colloquia postea delentur, cum custos id dicit. Et ille expertus est honestatem operae pretium esse."
     ],
     [
      "Dele colloquia, tum probabiliter bene est.",
      "Statim id faciam.",
      "Bonum neque satis. «Deletum» in fenestra non significat ibi abisse."
     ]
    ]
   ],
   [
    "Et epistulae? Debeone eas iterum manu scribere? Tam commodum erat!",
    [
     [
      "Ita. AI hic vetita est.",
      "Scilicet. Omnia quae iucunda sunt vetita sunt.",
      "Fortasse haec regula est. Sed interdictum sine alia via occultos usores creat."
     ],
     [
      "Utere nostro adiutore, illo cum pacto. Nomina ex coniunctione epistularum veniunt, et tu omnem epistulam legis.",
      "Nostrum habemus? Nemo mihi dixit!",
      "Tuta via ad eandem metam. Et monitio curam apud eum manere."
     ],
     [
      "Muta modo nomina in numeros, tum gratuita uti pergere potes.",
      "Egregie!",
      "Venditiones, urbes, numeri telephonici adhuc insunt. Aliquis etiam sine nomine agnosci potest."
     ]
    ]
   ]
  ],
  "after": "Pleraeque effusiones datorum per AI ex malis consiliis non veniunt. Ab hominibus veniunt qui bonum opus celerius facere volunt. Si eos ut hostes tractas, latent. Si eos ut collegas tractas, te prius rogant."
 },
 "a10-check": {
  "title": "Probatio scientiae: Homines, scripta, aditus remotus, AI",
  "q": [
   [
    "Constitutum hora 10:00 habes et hora 9:40 in via obstructa haeres. Quid facis?",
    [
     "Nunc emptorem vocare, et novam horam dare",
     "Veniam petere cum advenis",
     "Vespere epistulam scribere",
     "Nihil, decem minuta nihil referunt"
    ],
    "Ante constitutum, non postea."
   ],
   [
    "Quae est quaestio aperta?",
    [
     "Quid paulo antequam nuntius apparuit accidit?",
     "Estne computatrum nunc accensum?",
     "Estne hoc computatrum cum Windows 11?",
     "Iamne computatrum iterum incepisti?"
    ],
    "Per ita aut non responderi non potest, et ideo nova affert."
   ],
   [
    "Ad mensam emptoris laboras, et indices stipendiorum in ea sunt. Quid rectum est?",
    [
     "Emptorem rogare ut eos removeat",
     "Eos legere ut scias quid insit",
     "Eos vertere et nihil dicere",
     "Photographiam ut testimonium facere"
    ],
    "Res arcanas tueri emptoris est."
   ],
   [
    "Reparatio 300 dollariis constaret, et nova machina 380. Quid facis?",
    [
     "Utramque viam explicare, et emptorem decernere sinere",
     "Eam reparare, quia hoc mandatum erat",
     "Novam machinam petere",
     "Nihil suadere"
    ],
    "Offer reparationem et substitutionem, cum pretiis."
   ],
   [
    "Emptor difficultatem suam diu explicat, et tu solutionem post decem momenta scis. Quid facis?",
    [
     "Sinis eum perficere, deinde breviter repetis quid intellexeris",
     "Comiter eum interpellas, quia responsum iam scis",
     "Reparare incipis dum loquitur, ut tempus serves",
     "Nuntios tuos inspicis donec ad rem pervenerit"
    ],
    "Ultima sententia saepe rem decretoriam continet."
   ],
   [
    "Qui fasciculus scriptum pro PowerShell est?",
    [
     "cleanup.ps1",
     "cleanup.sh",
     "cleanup.py",
     "cleanup.vbs"
    ],
    ".ps1 est PowerShell."
   ],
   [
    "In interreti scriptum invenis quod difficultatem tuam ipsam solvit. Quid facis antequam eo utaris?",
    [
     "Totum id legere, et in uno computatro probationis temptare",
     "Ut administrator id exsequi, ut omnes partes operentur",
     "In omnibus computatris simul id exsequi, quia bonum est",
     "Antivirum exstinguere, ne obstruatur"
    ],
    "Facit quod dicit, non quod speras."
   ],
   [
    "Scriptum in circulo infinito novum programma incipit donec computatrum rigeat. Quod periculum hoc erat?",
    [
     "Facultates male tractatae",
     "Plagium",
     "Spoofing",
     "Impetus zero-day"
    ],
    "Scripta tua quoque systema prosternere possunt."
   ],
   [
    "Ad quid scripta apta NON sunt?",
    [
     "Ad fractum ventilatorem substituendum",
     "Ad nuntios ex sexaginta computatris colligendos",
     "Ad discos retis iterum conectendos",
     "Ad exemplaria nocturna"
    ],
    "Quaedam adhuc torno egent."
   ],
   [
    "Usorem adiuvare vis, et illa omnia quae facis videre debet. Quid optime convenit?",
    [
     "Communicatio quadri",
     "SSH",
     "WinRM",
     "SFTP"
    ],
    "Et quovis tempore te interpellare potest."
   ],
   [
    "Qui aditus recta in interreti esse NON debet?",
    [
     "RDP in portu 3389",
     "HTTPS in portu 443 servitoris interretialis",
     "Porta VPN",
     "Porta epistularum"
    ],
    "Oppugnatores RDP apertum die noctuque quaerunt. Pone VPN ante id."
   ],
   [
    "Societas ministerii 80 emptores curat, cum renovationibus et clamoribus omnium machinarum. Quo instrumento utitur?",
    [
     "RMM",
     "SPICE",
     "VNC",
     "FTP"
    ],
    "Remote monitoring and management. Quia tam potens est, praecipue bene tuendum est."
   ],
   [
    "Cur SFTP pro FTP?",
    [
     "FTP tesseram secretam et fasciculos sine occultatione mittit",
     "FTP fasciculos maiores quam 4 GB transferre non potest",
     "FTP solum inter duo computatra Linux operatur",
     "FTP ratione eget, et SFTP sine ea operatur"
    ],
    "SFTP per SSH currit."
   ],
   [
    "AI mandatum nominat quod non exsistit, et persuasa sonat. Quomodo hoc vocatur?",
    [
     "Hallucinatio",
     "Praeiudicium",
     "Plagium",
     "Occultatio"
    ],
    "Quaere igitur id antequam exsequaris."
   ],
   [
    "Quid in ministerium AI publicum scribere licet?",
    [
     "Quaestionem communem de nuntio erroris",
     "Diarium cum nominibus emptorum",
     "Formam retis cum tesseris secretis",
     "Indicem operariorum cum stipendiis"
    ],
    "Describe difficultatem et non emptorem."
   ],
   [
    "Quis respondet si mandatum ab AI data in servitore destruit?",
    [
     "Homo qui id exsecutus est",
     "AI",
     "Fabricator servitoris",
     "Nemo"
    ],
    "AI consilium dat. Tu Enter premis."
   ]
  ]
 }
};
