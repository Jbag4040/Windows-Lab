/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a2, la. The fields are explained at fill() in js/i18n.js.
export default {
 "a-tools": {
  "title": "Fenestrae post lineam mandatorum",
  "body": "Windows mandatis interrogare didicisti. Usores tui, collegae tui, et examen premere amant. Unaquaeque harum fenestrarum breve nomen habet, et hoc nomen celerrima via ad eam est: preme **clavem Windows et R**, scribe nomen, preme Enter. Per telephonum hoc auro dignum est, quia nemo quicquam quaerere debet.\n\n## Moderator operum\n\n`Ctrl+Shift+Esc`. **Processus**: quis nunc computatro utatur, et bulla ad eum finiendum. **Effectus**: curvae CPU, memoriae, disci, retis. **Initium**: quid in introitu incipiat, et locus ubi initium tardum celere facis. **Usores**: quis praeterea inierit. **Ministeria**: brevis index, cum dextro ictu ad incipiendum et sistendum.\n\n## Mensae administratoris\n\nOmnes in eodem margine habitant, in **Microsoft Management Console** (`mmc`), et in eo collectionem tuam construere potes.\n\n- `eventvwr.msc`: Event Viewer, diarium computatri\n- `diskmgmt.msc`: Disk Management, pro partitionibus et litteris discorum\n- `taskschd.msc`: Task Scheduler\n- `devmgmt.msc`: Device Manager. Signum flavum significat: moderator deest aut falsus est\n- `certmgr.msc`: testimonia usoris\n- `lusrmgr.msc`: Local Users and Groups. Non in Home\n- `perfmon.msc`: Performance Monitor, quod valores per horas notat\n- `gpedit.msc`: editor regularum gregis localis. Non in Home\n\n## Cetera instrumenta\n\n- `msinfo32.exe`: System Information. Omnia de computatro in una pagina, bona ad exportandum\n- `resmon.exe`: Resource Monitor. Quod programma hoc momento quem fasciculum legit?\n- `msconfig.exe`: System Configuration. Modus tutus in proximo initio, et «initium purum» sine ministeriis alienis\n- `cleanmgr.exe`: Disk Cleanup\n- `dfrgui.exe`: Defragment and Optimize. Soli disci duri cum orbe volvente defragmentantur. SSD pro eo TRIM accipit, et Windows discrimen novit\n- `regedit.exe`: editor registri. Nulla revocatio, nulla quaestio. Clavem exporta antequam eam mutes\n\nUtrum melius est, fenestra an mandatum? Uni computatro et uni aspectui: fenestra. Decem computatris, notae in tessera, aut rei quam proxima hebdomade iterum facies: mandatum. Periti utroque utuntur, et utrumque nomen norunt."
 },
 "a-tools-match": {
  "title": "Clavis Windows, R, et deinde?",
  "body": "Aliquis difficultatem describit. Quod nomen in parvam capsam scribis?",
  "key": "Clavis Windows, R, nomen, Enter. Via tibi celerrima, et per telephonum facillima explicatu.",
  "ask": "Instrumentum",
  "rows": [
   [
    "Novus lector signum flavum habet, et moderator eius deest",
    "devmgmt.msc"
   ],
   [
    "Computatrum hesterna nocte iterum coepit, et scire vis cur",
    "eventvwr.msc"
   ],
   [
    "Alter discus insertus est, sed litteram non habet",
    "diskmgmt.msc"
   ],
   [
    "Vetus programma omni nocte hora secunda currere debet",
    "taskschd.msc"
   ],
   [
    "Computatrum semel sine omnibus ministeriis alienis incipere debet",
    "msconfig.exe"
   ],
   [
    "Plenum indicem machinarum ut fasciculum desideras",
    "msinfo32.exe"
   ],
   [
    "Ratio localis membrum gregis fieri debet",
    "lusrmgr.msc"
   ],
   [
    "Videre vis quod programma nunc in discum scribat, singulis fasciculis",
    "resmon.exe"
   ]
  ],
  "after": "In officina pleraque horum nominum respondent mandato quod idem facit. Tempta `eventvwr.msc` in qualibet lectione."
 },
 "a-commands": {
  "title": "Viginti tria mandata quae examen videre vult",
  "body": "Plerisque in Parte 1 usus es. Hic simul sunt, secundum quaestionem cui respondent ordinata. Si quod tibi alienum videtur, ad lectionem eius redi. In examine exitum mandati videbis et dicere debebis quid falsum sit.\n\n- **Ubi sum, et quid hic est?** `cd`, `dir`\n- **Operaturne rete?** `ipconfig` (locus meus), `ping` (respondetne alter), `tracert` (qua via), `pathping` (ubi in via sarcinae pereant), `nslookup` (quis post nomen sit), `netstat` (quis mecum conexus sit)\n- **Quomodo discum conecto?** `net use Z: \\\\FS01\\Public`\n- **Sanusne est discus?** `chkdsk` inspicit, `chkdsk /f` reparat, `chkdsk /r` etiam sectores vitiosos quaerit et horas durat\n- **Quomodo discum paro?** `diskpart`, `format`\n- **Fasciculi et folia:** `md` folium creat, `rmdir` unum removet (`/s` cum omnibus quae insunt), `robocopy` totas arbores transcribit et pergit ubi interruptum est\n- **Quis et quid hoc computatrum est?** `hostname`, `whoami`, `winver`, `net user`\n- **Recte se habet systema?** `sfc /scannow` fasciculos systematis reparat, `gpupdate /force` regulas iterum arcessit, `gpresult /r` monstrat quae valeant\n\nEt unum quod in omnibus ceteris adiuvat: **nomen, et post id `/?`**. Operatur sine interreti, sine collega, sine pudore. Nemo omnes optiones `robocopy` novit. Periti sciunt optionem exsistere, et ubi scripta sit.\n\n## Tres insidiae\n\n`sfc` et `chkdsk` fenestra cum iuribus elatis egent. `ping` minus probat quam videtur: multi muri ignei ei non respondent, et ministerium post eos optime operatur. Et `ipconfig /release` in sessione remota sonus rami est qui secatur dum in eo sedes."
 },
 "a-netuse": {
  "title": "Littera disci, et quo ducat",
  "body": "Folium publicum in servitore est, et verum nomen eius longum est. `net use` ei litteram dat, et ex eo tempore ut discus proprius videtur. Plerique usores credunt `Z:` discum in computatro suo esse. Nexus est cum littera in tergo.\n\nSine quoquam postea, `net use` indicem monstrat: quae littera quo ducat, et num conexio vivat. Hoc primum mandatum est cum quis dicit «discus meus Z abiit». `/persistent:yes` discum post proximum introitum reducit, et `/delete` eum removet.",
  "task": "Conecte litteram `P:` cum communicatione `\\\\FS01\\Public`, ita ut post proximum introitum redeat. Monstra indicem, et vide quid in ea sit.",
  "key": "Discus retis nexus est cum littera. net use monstrat quo ducat.",
  "linux": "`mount -t cifs //fs01/public /mnt/public`, aut versus in `/etc/fstab`.",
  "anatomy": [
   "omnes conexiones monstrare",
   "littera",
   "servitor et communicatio",
   "iterum post proximum introitum"
  ]
 },
 "a-settings": {
  "title": "Duae domus eisdem optionibus",
  "body": "Windows duo loca optionum habet, quia nemo umquam veterem domum diruere ausus est. **Control Panel** anni 1985 est et adhuc stat. **Settings** nova est. Examen de utraque rogat, et usores tui eas per totam vitam tuam artis confundent.\n\n## Control Panel\n\nAperi cum `control`.\n\n- **Internet Options**: proxy, testimonia, et reliquiae veteris navigatri quas quaedam programmata adhuc legunt\n- **Devices and Printers**, **Programs and Features** (removere), **Network and Sharing Center** (adaptatores, et quis hoc computatrum videre possit)\n- **System**, **Device Manager**, **Windows Defender Firewall**, **User Accounts**\n- **Mail**: figurae Outlook. Solum apparet si Outlook classicum institutum est, et remedium optime occultatum est contra «Outlook non aperitur»\n- **Sound**: quod microphonum, quod megaphonum. Dimidia pars omnium «nemo me audit» hic finitur\n- **Indexing Options**: si quaesitio nihil invenit, indicem iterum construe\n- **Administrative Tools**, nunc **Windows Tools** dicta: omnes mensae in uno folio\n- **Ease of Access**: litterae magnae, lector quadri, discrimen colorum. In Settings **Accessibility** dicitur\n\n**File Explorer Options** in omni novo computatro technici visitari meretur. Monstra **fasciculos occultos**, et noli *extensiones generum notorum occultare*. Alioquin `invoice.pdf.exe` ut `invoice.pdf` videtur, et hoc ipsum auctor eius sperat. Scida *General* decernit ubi Explorer aperiatur et num unus ictus an duo fasciculum aperiant, et *View* longum indicem habet.\n\n**Power Options**: **consilium energiae** aequilibrium est inter celeritatem et pilam.\n\n- **Sleep**, etiam **Standby** aut Suspend dictum: omnia in memoria manent, quae pauca energia eget. Uno momento vigilat.\n- **Hibernate**: memoria in discum scribitur, et computatrum re vera exstinctum est. Tardius, et tutum per hebdomadem in sacco.\n- **Eligere quid clausio operculi faciat**: prima quaestio cuique computatro portatili quod alterum quadrum habet.\n- **Initium celere accendere**: dimidia hibernatio in exstinctione. Ideo «exstinxi et accendi» interdum nihil mutat. *Restart* verum novum initium est.\n- **Suspensio electiva USB**: machinas USB tacitas dormitum mittit. Quaedam numquam iterum expergiscuntur, et tum eam exstinguis.\n\n## Settings\n\n`Windows key + I`. Cubicula sunt: **System**, **Devices** (Bluetooth, impressoria, mus), **Network and Internet**, **Personalization** (colores, fundus, quadrum clausum), **Apps**, **Accounts**, **Time and Language**, **Gaming**, **Accessibility**, **Privacy** et, in Windows 10, **Update and Security**. Windows 11 ultimum divisit: *Windows Update* solum stat, et *Privacy & security* simul sunt.\n\nSub **Privacy** responsum tesserae frequenti est: camera in conventu obscura est, programma bene se habet, moderator bene se habet, et Windows simpliciter huic applicationi cameram non permittit."
 },
 "a-power": {
  "title": "Computatrum portatile quod numquam re vera exstinctum est",
  "body": "Computatrum portatile Jordan omni die Veneris vespere cum pila calida in sacco iacet. Exstinguit, inquit. Et facit. Sed Windows **initium celere** habet: cum exstinguitur, cor systematis in discum scribit ut postero die celerius incipiat. Quibusdam machinis hoc non placet, et quaedam in sacco expergiscuntur.\n\n`powercfg` mandatum post Power Options est. `/list` consilia monstrat cum stella ad activum, `/setactive` aliud eligit, et `/a` tibi dicit quae genera somni hoc computatrum norit. Initium celere hibernatione eget. Si **hibernationem** exstinguis, initium celere quoque evanescit, et cum eo fasciculus plurium gigabytorum, `hiberfil.sys`.\n\nHoc non in omni computatro portatili facis. Qui operculum per tres dies claudit hibernationem amat. Primum roga quomodo homo laboret, deinde unam rem muta.",
  "task": "Vide quos status somni hoc computatrum portatile habeat. Exstingue hibernationem, et cum ea initium celere. Eventum proba.",
  "key": "Exstinctio dimidius somnus est, propter initium celere. Restart verum novum initium est.",
  "anatomy": [
   "omnia consilia, stella activum est",
   "quae genera somni praesto sint",
   "nulla hibernatio, ergo nullum initium celere",
   "consilium eligere; SCHEME_MIN summus effectus est (minima parsimonia)"
  ]
 },
 "a-network": {
  "title": "Rete per fenestram",
  "body": "Omnia ex capite *Retia* etiam mure inveniri possunt, et examen utrumque rogat. Ecce charta.\n\n## Quis cuius sit\n\nComputatrum in **grege laboris** folia et impressoria recta cum vicinis communicat, et quodque computatrum suum indicem hominum habet. In **dominio** hoc faciunt **servitor fasciculorum** et servitor impressionis, et introitus ianuas aperit. **Disci conexi** communicationi litteram dant. In File Explorer semper ipsam **viam retis** in lineam loci scribere potes: `\\\\FS01\\Public`. Haec celerrima probatio est utrum communicatio an sola littera fracta sit.\n\n## Locus\n\n*Settings, Network and internet, adaptator, IP assignment.* **Dynamicus** significat DHCP locum distribuere, **personam subretis**, **portam**, et servitorem **DNS**. **Staticus** significat te omnia quattuor scribere, et in indicem referre, ne quis alius eodem loco utatur. Stationes: dynamicus. Servitores, impressoria, itineratores: staticus, aut reservatio.\n\n## Viae in rete\n\n- **Per funem**: funis. Si quid mirum est, hoc semper primum tempta.\n- **Sine filo**: Wi-Fi, et *Settings* omne rete servat cui umquam adiunctus es.\n- **WWAN**, rete cellulare: SIM in computatro portatili, aut telephonum ut statio.\n- **VPN**: cuniculus per interrete in societatem. Simplices Windows ipsum construere potest, sub *Network and internet, VPN*.\n\n**Conexio mensurata** est in qua quodque megabytum aliquid constat. Si eam ut mensuratam notas, Windows magnas renovationes differt et OneDrive exspectat. Bonum stationi telephonicae. Pessimum si quis Wi-Fi officii per errorem notavit, et computatrum septem menses renovationem non accepit.\n\n## Publicum an privatum\n\nCum Windows novum rete videt, scire vult quantum ei confidere possit. **Privatum**: domi, in parvo officio. Aliae machinae hoc computatrum videre licet. **Publicum**: in caupona, in aeriportu. Murus igneus fere omnia claudit. In dominio Windows ipsum decernit. Falsum responsum hic causa est cur «impressorium domi evanuerit», et etiam cur «ignotus in deversorio folia mea videat».\n\n## Murus igneus et proxy\n\nMurus igneus Windows **exceptiones** programmatum novit («Allow an app through the firewall») et regulas portuum in aspectu provecto. Fac exceptionem programmati, numquam murum igneum «ad momentum» exstingue. **Proxy** interpres commeatus interretialis est. Si una pagina operatur et alia non, aut si *nulla* pagina operatur dum `ping` bene se habet, vide num quis proxy inscripserit, et quis fuerit."
 },
 "a-public": {
  "title": "Caupona non est exedra tua",
  "body": "Priya hodie in caupona laborat. Cum computatrum eius portatile ad Wi-Fi accessit, Windows rogavit num aliae machinae computatrum eius videre liceret. Illa cafeam bibere voluit, et «Ita» pressit. Nunc Windows quadraginta ignotos ut familiam eius tractat.\n\n`Get-NetConnectionProfile` monstrat quid Windows de reti sentiat. `NetworkCategory` est *Private*, *Public* aut, in societate, *DomainAuthenticated*. Quodque suam formam muri ignei habet, et publica severissima est.",
  "task": "Inveni quid Windows de hoc reti sentiat, et fac id **Public**. Deinde proba, et proba formam publicam muri ignei accensam esse.",
  "key": "Public rectum responsum est omni reti quod tuum non est.",
  "anatomy": [
   "nomen et genus praesentis retis",
   "tracta id ut locum alienum"
  ]
 },
 "a2-check": {
  "title": "Probatio scientiae: Windows manu",
  "q": [
   [
    "Usor dicit computatrum suum post introitum quinque minuta poscere donec utile sit. Quam scidam moderatoris operum primum aperis?",
    [
     "Initium",
     "Usores",
     "Ministeria",
     "Singula"
    ],
    "Ibi omne programma vides quod in introitu incipit, cum effectu eius, et id inhibere potes."
   ],
   [
    "Quod mandatum Device Manager aperit?",
    [
     "devmgmt.msc",
     "diskmgmt.msc",
     "msinfo32.exe",
     "certmgr.msc"
    ],
    "dev pro device (machina), mgmt pro management (administratio)."
   ],
   [
    "Applicatio suspecta est milia parvorum fasciculorum legere. Quod instrumentum actionem singulis fasciculis monstrat?",
    [
     "Resource Monitor (resmon.exe)",
     "Disk Cleanup (cleanmgr.exe)",
     "System Information (msinfo32.exe)",
     "Task Scheduler (taskschd.msc)"
    ],
    "Scida Disk in Resource Monitor processus et fasciculos enumerat."
   ],
   [
    "Windows sine ministeriis aliorum fabricatorum incipere vis, ut conflictum invenias. Ubi?",
    [
     "In System Configuration (msconfig.exe)",
     "In editore registri (regedit.exe)",
     "In Certificate Manager (certmgr.msc)",
     "In Disk Management (diskmgmt.msc)"
    ],
    "Ibi omnia ministeria Microsoft occultare et cetera inhibere potes. Hoc initium purum dicitur."
   ],
   [
    "`gpedit.msc` in computatro inveniri non potest. Quae causa maxime probabilis est?",
    [
     "Windows Home habet",
     "Usor administrator non est",
     "Computatrum in dominio est",
     "Discus MBR utitur"
    ],
    "Home editorem regularum gregis localem non habet."
   ],
   [
    "Fasciculi systematis laesi sunt. Quod mandatum eos probat et reparat?",
    [
     "sfc /scannow",
     "chkdsk /r",
     "gpupdate /force",
     "format C: /q"
    ],
    "sfc est System File Checker. Fenestra cum iuribus elatis eget."
   ],
   [
    "Scire vis in quo itineratore inter duo officia sarcinae pereant. Quod mandatum hoc metitur?",
    [
     "pathping",
     "ipconfig",
     "nslookup",
     "netstat"
    ],
    "pathping mandata ping et tracert coniungit et iacturam in quaque statione metitur."
   ],
   [
    "Quod mandatum monstrat quae regulae gregis huic usori et computatro re vera adhibeantur?",
    [
     "gpresult /r",
     "gpupdate /force",
     "net user",
     "whoami /all"
    ],
    "gpupdate eas arcessit, gpresult eas monstrat."
   ],
   [
    "Quid facit `net use Z: \\\\FS01\\Sales`?",
    [
     "Litteram Z: cum communicatione in servitore conectit",
     "Folium Sales e servitore in Z: transcribit",
     "Novam communicationem nomine Sales in servitore creat",
     "Discum Z: cum titulo Sales format"
    ],
    "Discus conexus nexus est cum littera."
   ],
   [
    "400 GB inter duos servitores transcribere debes, et conexio interdum rumpitur. Quod mandatum ad hoc factum est?",
    [
     "robocopy",
     "md",
     "dir",
     "diskpart"
    ],
    "Fasciculos qui defecerunt repetit et secundo cursu id solum transcribit quod deest."
   ],
   [
    "Usor fasciculos ut `invoice.pdf.exe` accipit, sed solum `invoice.pdf` videt. Quam optionem mutare debes?",
    [
     "Extensiones generum notorum occultare, in File Explorer Options",
     "Fasciculos et folia occulta monstrare, in File Explorer Options",
     "Initium celere accendere, in Power Options in Control Panel",
     "Genera fasciculorum in indicem referenda, in Indexing Options"
    ],
    "Extensio tibi dicit quid fasciculus re vera sit."
   ],
   [
    "Computatrum portatile programmata aperta per hebdomadem servare debet sine ullo usu pilae. Qui status rectus est?",
    [
     "Hibernate",
     "Sleep",
     "Standby",
     "Clausum"
    ],
    "Hibernate memoriam in discum scribit. Sleep et Standby eam in RAM servant et energia egent."
   ],
   [
    "Usor «computatrum cotidie exstinguit et accendit», sed tempus cursus 23 dies dicit. Cur?",
    [
     "Initium celere cor systematis in exstinctione servat",
     "Horologium computatri pluribus hebdomadibus errat",
     "Computatrum noctu numquam dormitum it",
     "BitLocker plenam exstinctionem disci prohibet"
    ],
    "Solum Restart omnino novum initium est."
   ],
   [
    "Camera in uno programmate operatur et in alio non. Moderator bene se habet. Ubi vides?",
    [
     "In Settings sub Privacy, num applicationi camera liceat",
     "In Power Options, num camera dormire liceat",
     "In Device Manager, num camera moderatorem habeat",
     "In Programs and Features, num applicatio instituta sit"
    ],
    "Windows de quaque applicatione decernit num camera et microphono uti liceat."
   ],
   [
    "Computatrum portatile per menses magnas renovationes non deduxit, quamquam cotidie in officio conexum est. Quid male constitutum esse potest?",
    [
     "Rete officii ut conexio mensurata notatum est",
     "Rete officii ut rete privatum notatum est",
     "Computatrum locum staticum et proprium DNS habet",
     "Murus igneus in omnibus tribus formis accensus est"
    ],
    "Windows in conexionibus mensuratis magnas deductiones differt."
   ],
   [
    "Aliquis in deversorio laborat. Quae forma retis recta est?",
    [
     "Publica",
     "Privata",
     "Dominii",
     "Gregis laboris"
    ],
    "Forma publica fere omnia claudit quae extrinsecus veniunt."
   ],
   [
    "Paginae interretiales non aperiuntur, sed `ping` ad locum in interreti operatur, et DNS quoque operatur. Quid in Windows probas?",
    [
     "Optiones proxy",
     "Personam subretis",
     "Consilium energiae",
     "Subtilitatem quadri"
    ],
    "Navigatra proxy utuntur, et ping non utitur."
   ]
  ]
 }
};
