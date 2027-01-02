/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a4, la. The fields are explained at fill() in js/i18n.js.
export default {
 "a-locks": {
  "title": "Quinque ianuae ante claviaturam",
  "body": "Optima tessera secreta mundi nihil adiuvat si quis servitorem sub bracchio ex aedificio portat. Securitas in area vehiculorum incipit, et inde introrsum ambulat. Ambulemus cum ea.\n\n## Circum aedificium\n\n**Cippi** breves pali sunt qui autocinetum sistunt. **Saepes**, **lumina**, **custodia per cameras**, **sensores motus**, et **systemata alarmi** efficiunt ne quis invisus adveniat. **Custodes** id facere possunt quod nullus sensor potest: aliquid mirum invenire.\n\n## In aedificium\n\n**Lector insignium** ianuam aperit, et ianua notat quis fuerit. **Vestibulum aditus** parvum cubiculum est cum duabus ianuis. Altera solum aperitur cum prima clausa est, et uni soli homini. Hoc responsum est comi viro cum duabus cafeis in manibus qui te intro sequitur. **Magnetometra** metallum inveniunt. **Serae ianuarum** cubicula tuentur, et **serae machinarum** computatrum portatile ad mensam ligant.\n\nQuod *habes* ianuas aperit: **claves**, **claves electronicae**, **chartae callidae**, et **clavis digitalis mobilis** in telephono tuo. Quod *es* eas quoque aperit: **biometria**, cum **lectore vestigii digiti**, **lectore palmae**, **lectore retinae**, **agnitione vultus** (FRT) aut **agnitione vocis**. Tessera secreta furtiva mutari potest. Vestigium digiti furtivum non potest, et ideo biometria bona prima clavis est et mala sola.\n\n## In systema\n\n- **Minima potestas**: quisque accipit quod munus poscit, et nihil ob commoditatem.\n- **Zero Trust**: in aedificio aut in reti esse nihil probat. Omnis aditus probatur, semper.\n- **Index aditus** (ACL): index hospitum fasciculi, communicationis, aut itineratoris. Qui in eo non est foris manet.\n- **MFA**, authenticatio multiplex: duo *diversa* genera probationis. Tessera secreta cum PIN non est MFA, quia utrumque est aliquid quod scis.\n- **SSO**, introitus unicus: semel ini, et omnes ianuae aperiuntur. **SAML** lingua est qua una societas alteri dicit: «Hunc hominem novi, sine eum intrare».\n- **Aditus ad tempus** et **PAM**, administratio aditus privilegiati: iura administratoris per duas horas, cum causa, et deinde abeunt.\n- **IAM**, administratio identitatum et aditus: ordo post omnes rationes, a primo die ad ultimum. **Ministeria indicis** ut Active Directory liber locorum eius sunt.\n- **MDM** telephona et computatra portatilia e longinquo administrat. **DLP**, praesidium contra iacturam datorum, epistulam cum quadringentis numeris chartarum creditarum sistit antequam societatem relinquit.\n\n## Alter factor, a bono ad debilem\n\n**Clavis machinalis**, aut passkey in clavi securitatis: optima, quia in pagina falsa ne operatur quidem. Deinde **applicatio authenticationis** cum **TOTP**, tessera secreta unius usus ex tempore, quae omnibus 30 secundis mutatur. Deinde **tessera secreta unius usus** (OTP) per **SMS** aut **vocationem**: melior quam nihil, sed numeri telephonici furari possunt. Et postremo codex per **epistulam electronicam**, qui parum adiuvat si ipsa cista furtiva est."
 },
 "a-factor-match": {
  "title": "Quale genus probationis est?",
  "body": "MFA duobus diversis generibus eget. Ea igitur discernere debes, et celeriter.",
  "key": "Duae tesserae secretae unus factor sunt. Altera probatio alius generis esse debet.",
  "ask": "Genus",
  "rows": [
   [
    "Tessera secreta",
    "Aliquid quod scis"
   ],
   [
    "Vestigium digiti",
    "Aliquid quod es"
   ],
   [
    "Charta callida",
    "Aliquid quod habes"
   ],
   [
    "PIN",
    "Aliquid quod scis"
   ],
   [
    "Codex ex applicatione authenticationis",
    "Aliquid quod habes"
   ],
   [
    "Inspectio retinae",
    "Aliquid quod es"
   ],
   [
    "Clavis securitatis USB",
    "Aliquid quod habes"
   ],
   [
    "Nomen primi canis tui",
    "Aliquid quod scis"
   ]
  ],
  "after": "Codex ex applicatione numeratur ut aliquid quod *habes*, quia probat te telephonum tenere. Et nomen primi canis tui novit quisquis descriptionem tuam legit."
 },
 "a-winsec": {
  "title": "Windows, et quis quid in eo facere possit",
  "body": "Pars 1 et Pars 2 huius officinae te iura, greges, BitLocker, Defender, et Active Directory mandatis docuerunt. Examen de eisdem rebus lingua fenestrarum rogat. Ecce partes quae adhuc desunt.\n\n## Rationes\n\n- **Ratio localis** in uno computatro est. **Ratio Microsoft** plura coniungit, et OneDrive, tabernam, et clavem recuperationis secum fert.\n- **Usor communis**: laborat, et sua sola mutat. **Administrator**: omnia mutare potest. **Hospes**: exstinctus, et sic manere debet. **Power User**: grex ex tempore Windows XP, qui hodie vix plura iura habet quam usor communis.\n- Ut usor communis laboras, et cum aliquid plus poscit, **User Account Control** (UAC) rogat. **Ut administrator exsequi** eandem quaestionem consulto ponit.\n\n## Introitus\n\n**Windows Hello** te per **PIN**, **vestigium digiti**, aut **vultum** tuum admittit. Multis PIN mirum videtur: brevius quam tessera secreta, et tutius? Ita. Solum in hac una machina operatur, et clavem in TPM aperit. Qui PIN tuum videt, adhuc computatro tuo eget. Hoc est consilium **sine tessera secreta**: quod numquam mittitur, in via furari non potest. Cum **SSO** hic unus introitus etiam epistulas et communicationes aperit.\n\n## Iura in fasciculis\n\n**Iura NTFS** semper valent. **Iura communicationis** solum valent eis qui per rete veniunt. Si utraque in via sunt, severius vincit. **Hereditas** significat folium iura sua omnibus quae insunt tradere. **Attributa** ut *solum legere* et *occultum* securitas non sunt. Scidula sunt quae dicit «noli, quaeso».\n\n## Occultatio\n\n**BitLocker** totum discum occultat, et **BitLocker To Go** idem clavi USB facit. **EFS**, systema fasciculorum occultans, singulos fasciculos et folia uni usori occultat. In EFS clavis *rationis* est. Si quis tesseram secretam rationis localis vi restituit, aut rationem delet, fasciculi in perpetuum perierunt. Testimonium prius exporta.\n\n## Active Directory in sex sententiis\n\nComputatrum **dominio adiungitur** et inde regulas suas accipit. Rationes in **unitatibus ordinationis** (OU) habitant, et eis **regula gregis** valet. Rationem in aliam OU **moves**, et aliae regulae valent. Iura **gregibus securitatis** dantur, numquam singulis hominibus. **Scriptum introitus** in omni introitu currit, et **folium domesticum** folium privatum in servitore est cum propria littera. **Redirectio foliorum** *Documents* et *Desktop* in servitorem movet, ut computatrum fractum solum computatrum fractum sit.\n\n## Defender et murus igneus\n\nDefender recentibus **definitionibus** eget, et si aliud antivirum institutum est, ipse cedit. Murus igneus cuique formae accenditur et exstinguitur, et in medio rectum responsum est: regula **uni portui** aut **uni applicationi**."
 },
 "a-homefolder": {
  "title": "Mensa, loculus, scriptum",
  "body": "Lucia Santos ex horreo ad venditionem transit. In Active Directory hae tres res sunt, et homines plerumque duarum obliviscuntur. Ratio in **unitatem ordinationis** novae partis movetur, quia regulae gregis ibi pendent. Membrum **gregis securitatis** venditionis fit, quia folia ibi pendent. Et **folium domesticum** suum et **scriptum introitus** partis accipit.\n\n`Move-ADObject` rem movet et locum eius accuratum scire vult, itaque usorem per canalem immittis. `Set-ADUser` folium domesticum (`-HomeDirectory`), litteram eius (`-HomeDrive`), et scriptum (`-ScriptPath`) ponit. Scripti nomen solum das, quia Windows id in folio *NETLOGON* moderatorum dominii quaerit.\n\nEt deinde gradus cuius omnes obliviscuntur: vetus grex. Qui decem annis quater partem mutavit et omnia servavit, dimidiam societatem legere potest.",
  "task": "Move `l.santos` in OU `Sales`. Da ei folium domesticum `\\\\FS01\\Home\\l.santos` cum littera `H:` et scriptum `sales.bat`. Pone eam in `GG-Sales`, et exime ex `GG-Warehouse`.",
  "key": "Translatio quattuor partes habet: OU, novum gregem, folium et scriptum, et veterem gregem.",
  "anatomy": [
   "in novam OU, cum regulis eius",
   "folium privatum cum littera",
   "scriptum introitus",
   "novus grex, et vetus"
  ]
 },
 "a-efs": {
  "title": "Unum folium quod tu solus legere potes",
  "body": "Mara petitiones novi muneris in folio servat in computatro quo duo homines utuntur. Iura contra collegam curiosam adiuvant. Non adiuvant contra eum qui discum eximit et in aliud computatrum ponit. Occultatio adiuvat.\n\n**EFS** folium uni rationi occultat. Quicquid in eo servatur ex eo tempore occultatum est, et Mara nihil eius animadvertit. `cipher /e` id accendit, et `cipher` solum ante quodque nomen **E** (occultatum) aut **U** (non occultatum) monstrat.\n\nClavis a ratione pendet. Testimonium exporta (`certmgr.msc`), et in loco tuto pone. Folium occultatum sine clavi perpolitus modus datorum amittendorum est.",
  "task": "I ad `C:\\Users\\{user}\\Documents\\` et occulta folium `Applications`. Deinde cum `cipher` proba num **E** monstret.",
  "key": "BitLocker discum tuetur, EFS unum folium unius hominis. Utrumque tam tutum est quam exemplar clavis suae.",
  "anatomy": [
   "hoc folium occultare, et omnia quae in id ponentur",
   "E occultatum, U non occultatum",
   "retro iterum"
  ]
 },
 "a-wifi": {
  "title": "Sera in aere",
  "body": "Funis in pariete finitur. Wi-Fi apud vicinum finitur, in caupona trans viam, et in autocineto quod ibi iam horam stat. Sera igitur magni momenti est.\n\n- **WEP**: ex anno 1997. Minutis fractum. Si id invenis, machinam muta.\n- **WPA** cum **TKIP**: fascia pro veteribus machinis WEP. Obsoletum et tardum.\n- **WPA2** cum **AES**: multos annos norma, et adhuc tolerabile cum longa tessera secreta.\n- **WPA3**: electio hodierna. Etiam si quis conexionem notat, notationem domum ferre et ibi decies centena milia tesserarum temptare non potest.\n\n**TKIP** et **AES** genera occultationis sunt. Si itinerator *WPA2 (TKIP/AES)* offert, AES solum sume. In Windows AES ut **CCMP** monstratur. Si itinerator utramque aetatem potest, *WPA2/WPA3 transitional* veteres machinas vivas servat.\n\n## Personal an Enterprise\n\n**Personal** significat: una tessera secreta omnibus. In scidula in culina est, et tiro superioris aestatis eam adhuc habet. **Enterprise** significat: quisque sua ratione init. Cum quis abit, una ratio exstinguitur, et nemo alius quicquam animadvertit.\n\nPro Enterprise punctum accessus aliquem rogare debet. Ad hoc sunt haec:\n\n- **RADIUS**: ianitor retium. Wi-Fi et VPN eum rogant num homo intrare possit. In via solam tesseram secretam occultat, et UDP utitur.\n- **TACACS+**: a Cisco, plerumque administratoribus qui in commutatra et itineratores ineunt. Omnia occultat, TCP utitur, et singula mandata permittere aut vetare potest.\n- **Kerberos**: tesserae Active Directory. Semel probas quis sis, et ex eo tempore tesseram monstras, numquam iterum tesseram secretam tuam.\n- **Multiplex**: cum omnibus eis coniungi potest.\n\nQuaestio examinis quae multis formis apparet: «Parva societas sine servitore optimam securitatem vult». Responsum est **WPA3 Personal** cum longa tessera secreta. «Societas cum ducentis hominibus»: **WPA3 Enterprise** cum RADIUS."
 },
 "a-airlock": {
  "title": "Ad quod horum accederes?",
  "body": "Computatrum portatile Alex in officio stat et cum caupona trans viam conexum est. Ibi semel fuit, rete tesseram secretam non habet, signum forte est, et Windows adiuvare amat. Omne verbum nunc sine occultatione per aerem iter facit.\n\n`netsh wlan show networks mode=bssid` monstrat quid videri possit, cum **Authentication** (sera) et **Encryption** (genere). `netsh wlan show interfaces` monstrat ubi hoc momento conexus sis. `netsh wlan delete profile` facit ut Windows retis obliviscatur, ne umquam iterum sua sponte ad id accedat.",
  "task": "Inspice retia. Fac ut computatrum cauponae obliviscatur, et conecte id cum reti quod **optimam** seram habet.",
  "key": "Forte non est tutum. Seram vide, et fac ut computatrum retium apertorum obliviscatur.",
  "anatomy": [
   "omnia retia propinqua, cum sera et signo",
   "ubi conexus sum?",
   "obliviscere eius",
   "i ad rectum"
  ]
 },
 "a-harden": {
  "title": "Computatrum difficile spoliatu",
  "body": "Firmare significat: omnia auferre quae oppugnatorem adiuvant et neminem alium. Pleraque nihil constant et decem minutis fiunt, semel.\n\n- **Data quiescentia** occultata sunt: BitLocker in computatro portatili, FileVault in Mac. «Quiescentia» significat data quae in disco iacent, contra data in via.\n- **Tessera secreta pro BIOS aut UEFI**: aliter aliquis computatrum e clavi incipit et Windows tuum circumit.\n- **Muta omnem tesseram secretam praestitutam** et nomen aut tesseram administratoris praestituti. Tesserae omnium itineratorum et camerarum mundi in indice publico sunt.\n- **Exstingue AutoRun et AutoPlay**: clavis ex area vehiculorum nihil sua sponte incipere debet.\n- **Exstingue ministeria non adhibita.** Quod non currit oppugnari non potest.\n- **Exstingue rationem hospitis.**\n\n## Tesserae secretae\n\nExamen quinque proprietates novit: **longitudinem**, **genera signorum**, **unicitatem**, **complexitatem**, **exspirationem**. Longitudo cetera omnia vincit. Quattuor verba fortuita meliora sunt quam `P@ssw0rd!`, quod omne programma oppugnans primo momento temptat.\n\nHic examen et recentissimum consilium non omnino eadem sunt. Multae societates tesseras secretas adhuc omnibus 60 aut 90 diebus exspirare iubent, et examen quoque. Institutum Americanum normarum NIST ex anno 2017 contrarium suadet, et regulae eius anni 2025 clarae sunt: saltem 15 signa si tessera sola stat, nulla coacta mixtura signorum, et mutatio solum si causa est. Homines qui omnibus 90 diebus mutare debent `Summer2026!` eligunt, et deinde `Autumn2026!`. Nosce utrumque responsum, et scito quis roget.\n\n## Rationes\n\nCoerce **iura**. Coerce **horas introitus**: cur ratio horrei die Solis hora tertia noctis ineat? Claude rationem post plures **conatus falsos**. Fac ut rationes tironum et externorum ultimo die **exspirent**, quia nemo in tempore meminerit. Et claude quadrum post pauca minuta.\n\n## Homines\n\nClaude quadrum cum surgis (`Windows + L`). Exi in computatris communibus. Noli umquam computatrum in sede posteriore relinquere. Nomina, locos, numeros emptorum (**PII**, data quibus homo agnoscitur) a conspectu remove. Et utere **custode tesserarum secretarum**: una fortis sententia memoriae, et aliud monstrum cuique paginae."
 },
 "a-hours": {
  "title": "Ratio cum horis apertis",
  "body": "Tomas Weber a die Lunae ad diem Veneris in horreo laborat. Societas lectorum ibi usque ad finem Ianuarii adiuvat et computatro eius utitur. Mara dicit: «Nemo hac ratione noctu eget. Et illa externi ipsa finiri debet, quia die 31 Ianuarii in monte ero.»\n\n`net user` utrumque potest, et una est ex raris rebus in quibus vetus mandatum brevius est quam PowerShell. `/times:` horas ponit quibus ratio inire potest, et `/expires:` ultimum diem eius. Cum `/domain` mutatio in Active Directory fit.",
  "task": "Permitte `t.weber` solum a die Lunae ad diem Veneris inter horam 06:00 et 18:00 inire. Fac ut ratio `j.hale` die 31 Ianuarii 2027 exspiret.",
  "key": "Horae et dies finalis te a rebus tuentur quarum nemo meminerit.",
  "anatomy": [
   "haec ratio",
   "a die Lunae ad diem Veneris, a sexta ad sextam",
   "et hic ultimus dies est, mense primo",
   "in Active Directory, non in hoc computatro"
  ]
 },
 "a-sc-harden": {
  "title": "Computatrum portatile nundinis",
  "body": "Cras hoc computatrum portatile tres dies in nundinis stabit. Centeni homines praeteribunt, nonnulli id tangent, et unus «modo celeriter» clavem inserere volet.\n\nAliquis id paravit. Operatur, celere est, et apertum est ut porta horrei.",
  "key": "Firmare non est aliquid addere. Est auferre quod solum falsum hominem adiuvat.",
  "hint": "Quattuor parvae ianuae, quattuor parva mandata. Primum quamque inspice: Get-LocalUser, reg query, Get-Service, Get-NetConnectionProfile.",
  "goals": [
   "Ratio hospitis exstincta est.",
   "AutoRun omnibus generibus discorum exstinctum est: valor `NoDriveTypeAutoRun` in `HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer` est 255.",
   "Ministerium `RemoteRegistry`, quo hic nemo eget, sistitur et inhibitum est.",
   "Windows rete ut publicum tractat."
  ]
 },
 "a4-check": {
  "title": "Probatio scientiae: Serae et rationes",
  "q": [
   [
    "Homines saepe post collegam in cubiculum servitorum intrant neque suum insigne monstrant. Quae res hoc ipsum prohibet?",
    [
     "Vestibulum aditus",
     "Cippi ad introitum",
     "Custodia per cameras",
     "Longior tessera secreta"
    ],
    "Parvum cubiculum cum duabus ianuis unum hominem simul admittit. Camera solum postea monstrat quis fuerit."
   ],
   [
    "Quae harum vera authenticatio multiplex est?",
    [
     "Charta callida et PIN",
     "Tessera secreta et PIN",
     "Vestigium digiti et vultus",
     "Duae diversae tesserae secretae"
    ],
    "Aliquid quod habes, et aliquid quod scis. Cetera bis idem genus sunt."
   ],
   [
    "Qui alter factor contra falsam paginam introitus optime tuetur?",
    [
     "Clavis securitatis machinalis",
     "Codex qui per SMS venit",
     "Codex qui per epistulam venit",
     "Vocatio cum codice"
    ],
    "Clavis ipsa locum paginae probat, et in falsa non operatur."
   ],
   [
    "Administratrix alta iura sua per duas solas horas accipit, postquam causam dedit. Quomodo hoc vocatur?",
    [
     "Aditus ad tempus",
     "Introitus unicus",
     "Hereditas",
     "Aditus hospitis"
    ],
    "Pars est administrationis aditus privilegiati (PAM)."
   ],
   [
    "Epistula cum indice numerorum chartarum creditarum sua sponte sistitur antequam societatem relinquit. Quod systema hoc fecit?",
    [
     "DLP",
     "MDM",
     "SSO",
     "TACACS+"
    ],
    "Data loss prevention, praesidium contra iacturam datorum."
   ],
   [
    "Quod est consilium Zero Trust?",
    [
     "Omnis aditus probatur, etiam ex interiore reti",
     "Aditus liber est omnibus qui in aedificio sunt",
     "Solis administratoribus cum tessera secreta laborare licet",
     "Murus igneus omnia obstruit quae extrinsecus veniunt"
    ],
    "Locus unde quis venit nihil probat."
   ],
   [
    "Usor Change in communicatione et Read in iuribus NTFS habet. Quid per rete facere potest?",
    [
     "Solum legere",
     "Fasciculos mutare",
     "Nihil",
     "Plenam potestatem"
    ],
    "Severius ex duobus vincit."
   ],
   [
    "Cur PIN pro Windows Hello tutius est quam videtur?",
    [
     "Solum in hac machina operatur et clavem in TPM aperit",
     "In omni introitu a Microsoft in nube probatur",
     "Windows id sua sponte omnibus triginta diebus mutat",
     "Longius est quam pleraeque tesserae quibus homines utuntur"
    ],
    "Qui id novit adhuc computatro eget."
   ],
   [
    "Clavis USB cum datis emptorum occultata esse debet, et in omni computatro Windows cum tessera secreta legibilis. Quo uteris?",
    [
     "BitLocker To Go",
     "EFS",
     "Attributo occulto",
     "Iure communicationis"
    ],
    "EFS rationi ligatum est, et clavis iter facit."
   ],
   [
    "Fasciculi usoris cum EFS occultati sunt. Ratio eius localis deletur. Quid fasciculis accidit?",
    [
     "Sine testimonio exportato nemo eos iam legere potest",
     "Cum ratio deletur, sua sponte aperiuntur",
     "Omne membrum gregis Administratorum eos adhuc legere potest",
     "In purgamenta eunt et ibi 30 dies manent"
    ],
    "Clavis rationis est."
   ],
   [
    "Documenta et mensa omnium usorum in servitore esse debent, usoribus non animadvertentibus. Quae facultas hoc facit?",
    [
     "Redirectio foliorum",
     "Folium domesticum",
     "Scriptum introitus",
     "Attributa fasciculorum"
    ],
    "Per regulam gregis constituitur."
   ],
   [
    "Parva taberna cum quinque hominibus et sine servitore tutissimum Wi-Fi vult. Quid constituis?",
    [
     "WPA3 Personal cum longa tessera secreta",
     "WPA2 cum TKIP et SSID occulta",
     "WPA3 Enterprise cum servitore RADIUS",
     "Rete apertum cum cribro MAC"
    ],
    "Enterprise servitore egeret qui rationes norit."
   ],
   [
    "Administratores in commutatra ineunt, et de quoque mandato probari debet num eo uti possint. Quod protocollum convenit?",
    [
     "TACACS+",
     "RADIUS",
     "TKIP",
     "Kerberos"
    ],
    "Singula mandata permittere potest, TCP utitur, et totum colloquium occultat."
   ],
   [
    "Itinerator «WPA2 TKIP» et «WPA2 AES» offert. Utrum sumis?",
    [
     "WPA2 AES",
     "WPA2 TKIP",
     "Utrumque, nihil interest",
     "Neutrum, melius rete apertum"
    ],
    "TKIP obsoletum est et rete tardat."
   ],
   [
    "Tiro usque ad diem 31 Augusti manet. Quid prohibet ne ratio oblivioni tradatur?",
    [
     "Dies exspirationis rationi",
     "Longior tessera secreta",
     "Clausio post quinque conatus",
     "Clausio quadri"
    ],
    "Pone eum primo die, et calendarium cetera facit."
   ],
   [
    "Cur AutoRun exstinguis?",
    [
     "Ne clavis programma sua sponte incipiat",
     "Ut computatrum minus temporis ad initium poscat",
     "Ne renovationes inter laborem instituantur",
     "Ne quis fasciculos in clavem transcribere possit"
    ],
    "Clavis amissa in area vehiculorum dolus vetus et felix est."
   ],
   [
    "Aliquis computatrum portatile e clavi USB incipit et discum legit. Quae DUAE res simul hoc optime prohibent?",
    [
     "Tessera secreta UEFI et occultatio disci",
     "Custos quadri et ratio hospitis",
     "Antivirum et proxy",
     "SSID occulta et VPN"
    ],
    "Prima initium e clavi difficile facit, altera discum illegibilem."
   ],
   [
    "Quae est gravissima proprietas bonae tesserae secretae?",
    [
     "Longitudo eius",
     "Signum singulare in fine",
     "Ut litteram magnam contineat",
     "Ut omni hebdomade mutetur"
    ],
    "Omne signum additum laborem oppugnatoris multiplicat."
   ]
  ]
 }
};
