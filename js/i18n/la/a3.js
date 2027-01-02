/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a3, la. The fields are explained at fill() in js/i18n.js.
export default {
 "a-mac": {
  "title": "Mac in mensa tua",
  "body": "Serius ocius aliquis Mac in mensa tua ponit et dicit: «Tu ex arte computatrali es, nonne?» Noli dicere te nihil de ea re scire. Sub superficie Unix est, linea mandatorum **Terminal** vocatur, et fere omnia parem habent quem novisti.\n\n- **Finder**: File Explorer\n- **Dock**: linea operum\n- **Spotlight** (`Command + Space`): quaesitio, et celerrima via ad quodlibet programma\n- **Mission Control**: omnes fenestrae apertae uno aspectu, et **plures mensae**, Spaces dictae\n- **Keychain**: repositorium tesserarum secretarum et testimoniorum\n- **Force Quit** (`Option + Command + Esc`): finis programmatis quod haeret\n- **Disk Utility**: discos probare, formare, dividere\n- **FileVault**: BitLocker pro Mac. Et primo die eadem quaestio: quis clavem recuperationis habet?\n- **Time Machine**: exemplaria in discum externum aut rete, singulis horis, cum respectu in tempus praeteritum\n- **System Settings**, usque ad annum 2022 **System Preferences** dictae: **Displays**, **Network**, **Printers & Scanners**, **Privacy & Security**, **Accessibility**\n\n**Gestus** in tabula tactili dimidium laboris faciunt: duo digiti volvunt, tres aut quattuor mensam mutant.\n\n## Programmata\n\n`.app` programma est, quamquam ut fasciculus videtur. Re vera folium est quod id celat. `.dmg` imago disci est: aperi eam, et trahe programma in `/Applications`. `.pkg` institutor cum quaestionibus est, ut institutio in Windows. Purissimus fons est **App Store**. **Removere** significat: applicationem in purgamenta trahere. Programmata maiora proprium remotorem ferunt, et parvae reliquiae in `~/Library` manent.\n\n## Folia\n\n`/Applications` programmatibus, `/Users` domibus hominum, `/Library` optionibus omnium usorum, `/System` ipsi macOS, quod nemo mutare potest. Et in quaque domo altera Library est (`/Users/NAME/Library`), quae occulta est, quia homines ordinare amant.\n\n## Apple et societas\n\nOmnia Apple una ratione coniunguntur, **Apple ID**, quae nunc Apple Account dicitur. Fert **iCloud** cum iCloud **Drive**, **iMessage** et **FaceTime**, et **Continuity**: epistulam in telephono incipe, in Mac perfice. In societate hic molestiae incipiunt. Si collega abit et Mac adhuc cum ratione *eius privata* coniunctum est, **Activation Lock** ex eo pulcherrimum pondus chartarum facit. Societates igitur rationibus administratis et **MDM** utuntur, et coercent quid misceri liceat.\n\n## Cura\n\nIta vero, Mac quoque **renovationibus**, **exemplaribus** et praesidio contra programmata maligna eget. macOS aliqua insita habet, et societates **antivirum** addunt. Inter magnas renovationes Apple parvas et urgentes emendationes securitatis mittit. Examen eas **Rapid Security Response** (RSR) vocat. Ex versione 26.1 systematum suorum Apple eas *Background Security Improvements* vocat, et se ipsae instituunt. Disce primum nomen examini, alterum telephono."
 },
 "a-mac-match": {
  "title": "Et quomodo in Mac vocatur?",
  "body": "Rem ex Windows novisti. Quomodo homo cum Mac eam vocat?",
  "key": "Plura de Mac scis quam putas. Solum aliis nominibus ea novisti.",
  "ask": "In Mac",
  "rows": [
   [
    "BitLocker",
    "FileVault"
   ],
   [
    "File Explorer",
    "Finder"
   ],
   [
    "Moderator operum, ad programma haerens finiendum",
    "Force Quit"
   ],
   [
    "Repositorium tesserarum servatarum",
    "Keychain"
   ],
   [
    "File History et restitutio",
    "Time Machine"
   ],
   [
    "Linea operum",
    "Dock"
   ],
   [
    "Quaesitio in indice initii",
    "Spotlight"
   ],
   [
    "Disk Management",
    "Disk Utility"
   ]
  ],
  "after": "Et `ls`, `cd`, `ping`, `ssh`, `traceroute` in Terminal ita operantur ut in Linux."
 },
 "a-linux": {
  "title": "Linux eis qui Windows administrant",
  "body": "Examen exspectat te ante computatrum Linux sine terrore stare posse. Id administrare non debes. Haec mandata agnoscere debes, et scire quid factura sint. Si plura vis: soror huius officinae **Linux Lab** vocatur, et omnia quae infra sunt ibi scribi possunt.\n\n## Fasciculi\n\n`ls` enumerare, `pwd` ubi sum, `mv` movere aut nomen mutare, `cp` transcribere, `rm` removere (purgamenta non sunt), `grep` in textu quaerere, `find` fasciculos quaerere. `chmod` iura mutat et `chown` dominum.\n\nIura tres numeri sunt: dominus, grex, ceteri omnes. Legere 4 est, scribere 2, exsequi 1. Itaque `chmod 754 report.sh` domino omnia dat (4+2+1), gregi legere et exsequi (4+1), ceteris solum legere.\n\n## Disci\n\n`fsck` systema fasciculorum probat, et id solum quod non adhibetur. `mount` discum cum folio coniungit, quia Linux litteras discorum non habet. `df` monstrat quam pleni disci sint, `du` monstrat quod folium in culpa sit.\n\n## Potestas\n\nAdministrator **root** vocatur et omnia facere potest, etiam terribilia. Nemo ut root laborat. `sudo COMMAND` potestatem uni mandato mutuatur, et in diarium scribit. `su` usorem omnino mutat.\n\n## Programmata\n\n`apt` in Debian et Ubuntu, `dnf` in Fedora, Red Hat, Rocky. `sudo apt update` indicem renovat, `sudo apt upgrade` instituit quae nova sunt.\n\n## Rete et nuntii\n\n`ip` (loci, ut ipconfig), `ping`, `curl` (paginam interretialem arcessere), `dig` (DNS rogare), `traceroute` (via). `man ls` librum `ls` aperit, `cat` fasciculum monstrat, `top` processus currentes vivos, `ps` photographiam eorum. `nano` editor textus est qui claves suas infra monstrat, et ob hoc amorem meretur.\n\n## Fasciculi quorum nomen scire debes\n\n- `/etc/passwd`: rationes. Nomine invito, nullae tesserae secretae\n- `/etc/shadow`: tesserae secretae confusae, soli root legibiles\n- `/etc/hosts`: nomina et loci, antequam quis DNS roget\n- `/etc/fstab`: qui disci in initio imponantur\n- `/etc/resolv.conf`: qui servitor DNS rogetur\n\n## Quid quando incipiat\n\n**Onerator initii** (plerumque GRUB) **nucleum** onerat, cor systematis quod cum machinis loquitur. Nucleus **systemd** incipit, et systemd omnia ministeria incipit. Hoc ordine etiam vitium quaeris."
 },
 "a-linux-match": {
  "title": "Unum mandatum, duae dialecti",
  "body": "In sinistra opus est. Quod mandatum Linux id facit?",
  "key": "Quaestiones eaedem sunt. Sola verba breviora sunt.",
  "ask": "Linux",
  "rows": [
   [
    "ipconfig",
    "ip"
   ],
   [
    "findstr, textum in fasciculis quaerere",
    "grep"
   ],
   [
    "dir",
    "ls"
   ],
   [
    "tasklist, vivum et secundum onus ordinatum",
    "top"
   ],
   [
    "nslookup, cum multis singulis",
    "dig"
   ],
   [
    "Unum mandatum ut administrator exsequi",
    "sudo"
   ],
   [
    "chkdsk",
    "fsck"
   ],
   [
    "Mutare cuius fasciculus sit",
    "chown"
   ],
   [
    "Quam pleni sunt disci?",
    "df"
   ]
  ],
  "after": "Liber manualis huius officinae tabulam habet cum plus centum operibus in omnibus tribus linguis."
 },
 "a-cloud": {
  "title": "Officium in nube",
  "body": "Ante decem annos servitor epistularum in cella stabat et calidus erat. Hodie epistulae, fasciculi, conventus plerarumque societatum in nube sunt, apud Microsoft 365 aut Google Workspace. Munus tuum non evanuit. Migravit.\n\n- **Epistulae**: cista apud praebitorem habitat. Rectis inscriptionibus in DNS eges ut epistulae adveniant (MX) et eis credatur (SPF, DKIM, DMARC), et deinde Outlook aut telephonum conectis.\n- **Repositorium**: OneDrive, SharePoint, Google Drive, iCloud Drive. Gravissimum verbum est **synchronizare**. Folium in computatro et folium in nube paria servantur, et «paria» etiam significat: quod hic deletur, illic deletur. Elige quae folia synchronizentur, aliter computatrum portatile cum 256 GB totam societatem devorare conabitur.\n- **Tabulae, textus, demonstrationes**: plures homines eodem tempore in eodem fasciculo laborant. Historia versionum succedit in locum `report_final_2_really_final.docx`.\n- **Nuntii subitanei et conventus per cameram**: Teams, Slack, Zoom, Google Meet. Tesserae de eis fere semper de microphono, camera, iuribus aut reti sunt, hoc ordine.\n\n## Quis es?\n\nNemo alteram tesseram secretam nubi vult. **Synchronizatio identitatum** rationes ex Active Directory in nubem transcribit, ut unus introitus utrique sufficiat. Hoc effectum habet quem meminisse debes: muta homines ibi *unde veniunt*. Si nomen in nube corrigis et ratio ex indice locali venit, correctio tua post proximum cursum abit.\n\n## Quis solvit?\n\nRatio sine **licentia** inire potest et nihil facere. **Assignatio** licentiae primum est quod probas cum quis novus «Outlook non habet». Optime per greges fit: qui in grege Sales est licentiam Sales accipit. Et cum quis abit, licentiam recipe. Singulis mensibus pecuniam constat, pro homine qui iam diu in alio litore undas equitat.\n\nHaec omnia exercere potes: caput **Microsoft 365** in Parte 2 plenum conductorem simulatum habet."
 },
 "a3-check": {
  "title": "Probatio scientiae: Mac, Linux, et nubes",
  "q": [
   [
    "Programma in Mac non iam respondet. Quid usor premit?",
    [
     "Option + Command + Esc",
     "Ctrl + Alt + Delete",
     "Command + Space",
     "Clavem Windows + R"
    ],
    "Hoc Force Quit aperit."
   ],
   [
    "Fasciculus nomine `Tool.dmg` in Mac deductus est. Quid est?",
    [
     "Imago disci quae programma continet",
     "Programma quod recta ex Downloads currit",
     "Exemplar quod Time Machine fecit",
     "Testimonium quod in Keychain pertinet"
    ],
    "Aperi imaginem et trahe applicationem in Applications."
   ],
   [
    "Quae facultas totum discum Mac occultat?",
    [
     "FileVault",
     "Keychain",
     "Disk Utility",
     "Mission Control"
    ],
    "Et aliquis scire debet ubi clavis recuperationis sit."
   ],
   [
    "Operaria quae abiit Mac suum reddit. Rationem Apple eius privatam poscit neque adhiberi potest. Quid hoc prohibuisset?",
    [
     "Machinam per MDM et rationes societatis administrare",
     "Longior tessera secreta rationi Apple eius privatae",
     "Exemplar Time Machine hebdomade antequam abiit",
     "Discum Mac cum FileVault occultare"
    ],
    "Activation Lock machinam ad rationem ligat. Machina administrata a societate liberari potest."
   ],
   [
    "Quid est Rapid Security Response?",
    [
     "Parva et urgens emendatio securitatis ab Apple inter magnas renovationes",
     "Ministerium telephonicum Apple societatibus post oppugnationem",
     "Celeris inspectio antiviri post omne initium Mac",
     "Nuntius qui apparet cum quis ratione tua init"
    ],
    "Recentius nomen est Background Security Improvements."
   ],
   [
    "Ubi macOS optiones unius usoris servat?",
    [
     "/Users/NAME/Library",
     "/System/Users/Settings",
     "/Applications/Settings",
     "/Library/Users/NAME"
    ],
    "Folium in Finder occultum est."
   ],
   [
    "Quid `chmod 640 plan.txt` «ceteris omnibus» significat?",
    [
     "Nullus aditus omnino",
     "Solum legere",
     "Legere et scribere",
     "Solum exsequi"
    ],
    "Ultimus numerus 0 est. Dominus legere et scribere potest (6), grex legere potest (4)."
   ],
   [
    "Qui fasciculus tesseras secretas confusas systematis Linux continet?",
    [
     "/etc/shadow",
     "/etc/passwd",
     "/etc/hosts",
     "/etc/fstab"
    ],
    "/etc/passwd rationes continet, et omnibus legibilis est."
   ],
   [
    "Servitor Linux dicit «No space left on device». Quod mandatum monstrat qui discus plenus sit?",
    [
     "df",
     "ps",
     "dig",
     "pwd"
    ],
    "df discis, du foliis."
   ],
   [
    "Quod mandatum renovationes in Rocky Linux aut Fedora instituit?",
    [
     "dnf",
     "apt",
     "nano",
     "su"
    ],
    "apt ad Debian et Ubuntu pertinet."
   ],
   [
    "Cur administratores `sudo` utuntur neque ut root laborant?",
    [
     "Quodque mandatum consilium est, et in diarium scribitur",
     "Mandata celerius currunt, quia pauciora iura probantur",
     "Rationi root rete uti non licet",
     "Cum sudo nemo umquam tesseram secretam scribere debet"
    ],
    "Minima potestas, singulis mandatis."
   ],
   [
    "Quo ordine computatrum Linux incipit?",
    [
     "Onerator initii, nucleus, systemd",
     "systemd, nucleus, onerator initii",
     "Nucleus, onerator initii, systemd",
     "Onerator initii, systemd, nucleus"
    ],
    "Onerator initii nucleum onerat, et nucleus systemd incipit."
   ],
   [
    "Nova operaria in Microsoft 365 inire potest, sed neque cistam neque Word habet. Quid primum probas?",
    [
     "Num licentia assignata sit",
     "Num murus igneus accensus sit",
     "Num computatrum TPM habeat",
     "Num FileVault activum sit"
    ],
    "Ratio sine licentia inire potest et nihil facere."
   ],
   [
    "Cognomen usoris in nube corrigis. Postero mane vetus nomen rediit. Cur?",
    [
     "Ratio ex indice locali synchronizatur",
     "Nubes unam solam mutationem nominis cotidie permittit",
     "Licentia usoris noctu exspiravit",
     "Usor id in sua forma remutavit"
    ],
    "Muta homines ibi unde veniunt."
   ],
   [
    "Usor magnum folium in computatro portatili delet «ut spatium faciat». Collegae id non iam inveniunt. Quid accidit?",
    [
     "Folium synchronizatum erat, et deletio quoque",
     "Servitor fasciculorum eodem momento defecit",
     "Collegae licentiam repositorii amiserunt",
     "Programma malignum in computatro portatili folium occultavit"
    ],
    "Synchronizatio exemplar non est. Purgamenta in nube per paucas hebdomades adiuvant."
   ]
  ]
 }
};
