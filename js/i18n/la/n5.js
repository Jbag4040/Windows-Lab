/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n5, la. The fields are explained at fill() in js/i18n.js.
export default {
 "n-paper": {
  "title": "Charta quae noctem servat",
  "body": "Hora tertia noctis rete bis exsistit: semel in armario, et semel in charta. Si duo conveniunt, hora quarta iterum dormis. Ecce charta quam examen, et nox, a te petent.\n\n- **Forma physica**: ubi res stent, et qui funis quo eat. Aspectus hominis cum scalis.\n- **Forma logica**: retia, VLAN, inscriptiones, viae. Aspectus fasciculi.\n- Per strata: **stratum 1** funes monstrat, **stratum 2** commutatra et VLAN, **stratum 3** retia et itineratra.\n- **Forma pegmatis**: quid in qua unitate cuius pegmatis sit.\n- **Index funium**: portus 14 in conclavi 212 in tabula B finitur, loco 37.\n- **Inventarium rerum**: omnis machina, omne programma, omnis **licentia**, et quo usque **cautio** valeat.\n- **IPAM**, administratio inscriptionum IP: quis quam inscriptionem habeat. Pessimum IPAM tabula est cum duabus versionibus.\n- **SLA**: quid promissum sit, et quid fiat si promissum frangitur.\n- **Inspectio sine filo** (wireless survey) cum **charta caloris**: forma tabulati coloribus picta, quae monstrat quo Wi-Fi pertineat et quo non. Facta antequam puncta accessus figantur, et iterum postea.\n\n## Vita machinae\n\nMachina nascitur, senescit, et duos dies in lapide sepulcri habet. **Finis vitae** (EOL): non iam venditur. **Finis auxilii** (EOS): nullae iam emendationes sunt, et nullum auxilium. Inter duo tempus cogitandi habes. Post secundum omne novum foramen apertum manet. Interea cura eget: **emendationibus** pro systemate operandi, et nova **firmware** pro ipsa machina. Et in fine venit **remotio ex usu**: remove eam ex observatione, ex DNS et indice inscriptionum, dele configurationem eius cum omnibus tesseris secretis, et tum demum vende.\n\n## Nihil sine vestigio mutatur\n\n**Administratio mutationum** a **petitione ministerii** incipit quam aliquis scribit, alius approbat, et quae postea inveniri potest. Ex cursu de usu professionali eam nosti.\n\n**Administratio configurationum** tres versiones separat. **Configuratio operis** est quae nunc currit. **Configuratio subsidiaria** est quam reponis cum machina moritur. **Norma** (baseline) aut **configuratio aurea** est quomodo res videri *debeat*. Si prima et tertia differunt, quaestionem habes ponendam."
 },
 "n-map": {
  "title": "Roga machinas quis iuxta eas stet",
  "body": "Nulla forma novae partis retis est. Sed machinae sciunt quis in altero fine funium suorum sit. Singulis minutis id inter se dicunt, cum **LLDP**, norma aperta, aut **CDP**, illa a Cisco.\n\n`show cdp neighbors` (aut `show lldp neighbors`) pro quoque vicino enumerat: nomen eius, **meum** portum, et **eius** portum. Cum eo chartam pingere potes nullo armario aperto. I ad primam machinam, roga, i ad proximam, iterum roga.\n\nOppugnator quoque hoc legere potest. Ergo in portibus qui ad homines ducunt exstingue id, et inter machinas tuas accensum relinque.",
  "task": "Roga `SW-CORE` et `RTR-HQ` de vicinis eorum. Scribe duos versus in `C:\\Reports\\map.txt`, utrumque in forma `DEVICE PORT - DEVICE PORT`: lineam inter `SW-CORE` et `RTR-HQ`, et lineam inter `RTR-HQ` et `RTR-BR2`.",
  "key": "Funis duos fines habet, et ambo inter se noverunt.",
  "linux": "`lldpcli show neighbors`",
  "anatomy": [
   "nomen vicini",
   "meus portus",
   "portus eius"
  ]
 },
 "n-save": {
  "title": "Machina die Solis moritur",
  "body": "Commutatrum pars metalli est quam iterum emere potes. Configuratio eius tres anni consiliorum est, et eam emere non potes. Ergo alibi quoque exsistere debet.\n\nInitio programmate caro non eges. `ssh netadmin@SW-CORE \"show running-config\"` unum mandatum exsequitur et redit, et quod reddit textus est. Et quid PowerShell cum textu faciat, scis.\n\nCum indice nominum et circulo duae machinae idem opus sunt ac ducentae. Pone id in opus horis statutum, serva ultimos triginta fasciculos, et aliquid habes quod multae societates non habent. Unum considerandum: fasciculus arcana continet. Serva eum ubi sola turma retis legere potest.",
  "task": "Serva configurationem currentem `SW-CORE`, `RTR-HQ` et `SW-BR2` in `C:\\Reports`, ut `SW-CORE.cfg`, `RTR-HQ.cfg` et `SW-BR2.cfg`.",
  "key": "Commutatrum iterum emere potes. Memoriam eius non potes.",
  "linux": "Idem cum circulo `for`. RANCID et Oxidized instrumenta ad plura sunt.",
  "anatomy": [
   "pro quaque machina",
   "pete configurationem eius",
   "et serva eam"
  ]
 },
 "n-watch": {
  "title": "Antequam telephonum sonat",
  "body": "Duae viae sunt ad vitium cognoscendum. Telephonum sonat, aut iam scis. Observatio differentia est, et parvam in secundo cursu aedificavisti. Ecce instrumenta eius pro reti.\n\n## SNMP, index quaestionum\n\nFere omnis machina quaestionibus **SNMP** respondet: quot errores in portu 7, quam calida est? Index omnium quaestionum possibilium est **MIB**. Administrator singulis paucis minutis rogat. Et de rebus urgentibus machina sua sponte clamat: hoc est **trap**.\n\nVersio **v2c** hoc tuetur cum **verbo communitatis** (community string), quod tessera secreta est quae sine occultatione iter facit, et in nimis multis machinis adhuc `public` est. **v3** veros usores, **authenticationem** et occultationem habet. Responsum in examine, et in societate, est v3.\n\n## Syslog, diarium\n\nOmnis machina nuntios scribit, et **collector syslog** omnes colligit. Quisque gravitatem a 0 ad 7 habet, et **parvus numerus malus est**: 0 casus extremus est, 7 garrulitas programmatorum. **SIEM** longius it: diaria omnium machinarum iuxta ponit, et animadvertit aditus frustratos in muro igneo et noctem miram in servitore cohaerere.\n\n## Data fluxus, ratio telephonica\n\nQuis cum quo locutus sit, quamdiu, quantum. Non quid dixerint. Optima quaestioni «quis lineam nostram implet?»\n\n## Captura fasciculorum, machina vocis\n\nOmne verbum. Raro ea eges, et tum nihil aliud adiuvat. Ut data aliorum in commutatro audias, **speculo portuum** (port mirroring) eges: commutatrum omnia ab uno portu in alium describit, ubi computatrum tuum audit. Hoc instrumentum acutissimum est, et res privatas tangit, ergo prius roga.\n\n## Et quid cum his facimus?\n\n- **Mensurae normae**: quid die Martis solitum est? Sine hoc nullus numerus quidquam significat.\n- **Monitio de insolitis**: dic mihi cum a solito differt.\n- **Inventio retis** (discovery): quis omnino ibi est? **Horis statutis** omni nocte, aut **ad hoc** cum aliquid quaeris.\n- **Analysis datorum**: quid lineam implet?\n- **Observatio celeritatis**: quam celeriter? **Observatio praesentiae**: vivitne? **Observatio configurationis**: mutavitne quis aliquid?\n- **API** haec omnia cum systemate tesserarum tuo coniungit, ut clamor tessera fiat, et nemo eum describere debeat.\n\nClamor qui centies in die venit clamor non est. Ornamentum parietis est. Dele eum, aut causam eius repara."
 },
 "n-syslog-order": {
  "title": "Quam malum est?",
  "body": "Syslog octo gradus habet, et minimus numerus pessimus est. Numerus 1 in hoc indice pessimus est, ultimus innocentissimus.",
  "key": "Every Awesome Cisco Engineer Will Need Ice cream Daily.",
  "ask": "Gradus",
  "rows": [
   "Emergency (casus extremus) | 1",
   "Alert (clamor) | 2",
   "Critical (gravissimum) | 3",
   "Error (error) | 4",
   "Warning (monitio) | 5",
   "Notice (animadversio) | 6",
   "Informational (nuntius) | 7",
   "Debug (ad vitia quaerenda) | 8"
  ],
  "after": "In ipso syslog numerus a 0 incipit, ergo casus extremus 0 est et debug 7. Si machinam ad gradum 4 ponis, gradus 0 ad 4 mittit, et cetera sibi servat."
 },
 "n-watch-match": {
  "title": "Quod instrumentum responsum dat?",
  "body": "Quaeque harum quaestionum unum instrumentum habet quod optime convenit.",
  "key": "Fluxus ratio telephonica est, captura vox servata.",
  "ask": "Instrumentum",
  "rows": [
   [
    "«Quis nocte proxima lineam nostram interretialem implevit?»",
    "Data fluxus"
   ],
   [
    "«Quid omnino duo programmata inter se dixerunt?»",
    "Captura fasciculorum"
   ],
   [
    "«Quot errores portus 7 habet, quinis minutis?»",
    "Quaestio SNMP"
   ],
   [
    "«Ventilator mortuus est!» Machina sua sponte nuntiat.",
    "SNMP trap"
   ],
   [
    "«Monstra mihi nuntios omnium machinarum uno loco.»",
    "Collector syslog"
   ],
   [
    "«Pertinentne hae quinque res mirae ad unum impetum?»",
    "SIEM"
   ],
   [
    "«Estne tantum datorum solitum die Lunae?»",
    "Norma (baseline)"
   ],
   [
    "«Describe omnia a portu 3 ad computatrum meum.»",
    "Speculum portuum"
   ]
  ]
 },
 "n-drift": {
  "title": "Aliquis hic fuit",
  "body": "Collega tua servavit quomodo `SW-CORE` videri **debeat**: configurationem auream, in `C:\\Reports\\SW-CORE-golden.cfg`. Estne machina adhuc talis? Haec quaestio nomen habet, observatio configurationis, et responsum eius unus versus PowerShell est.\n\n`Compare-Object` duos indices iuxta ponit et solas differentias monstrat. `=>` significat: solum in secundo indice, ergo aliquis id **addidit**. `<=` significat: solum in primo, ergo nunc **deest**.\n\nCum aliquid invenis, noli irasci. Aliquis causam habuit, plerumque hora mala. Sed servitor interretialis in commutatro et ignotus portus in reti servitorum res non sunt quae manent quia nemo rogavit.",
  "task": "Compara configurationem auream cum currente. Duae mutationes sunt: unum ministerium nimis, et unus portus qui in VLAN 20 non pertinet. Retracta ambas in `SW-CORE`: remove ministerium, aufer descriptionem a portu, et repone eum in VLAN 10. Serva. In fine comparatio vacua esse debet.",
  "key": "Sagitta ad partem spectat quae id habet.",
  "linux": "`diff golden.cfg <(ssh ...)`",
  "anatomy": [
   "quid differt?",
   "quomodo esse debeat",
   "quomodo sit"
  ]
 },
 "n-disaster": {
  "title": "Cum aedificium abiit",
  "body": "Alicubi, nunc ipsum, conclave servitorum sub aqua est. Qui id providerunt malum diem habent. Ceteri malum annum habent. Consilium a duabus quaestionibus incipit, et eas **ante** ponere debes.\n\n- **RPO**, meta *puncti* recuperandi (recovery *point* objective): quantum operis perdere licet? Si responsum una hora est, exemplar omni nocte factum non sufficit.\n- **RTO**, meta *temporis* recuperandi (recovery *time* objective): quamdiu stare licet?\n- **MTTR**, medium tempus reparandi: quamdiu reparatio plerumque durat?\n- **MTBF**, medium tempus inter vitia: quamdiu machina plerumque currit antequam deficiat?\n\nPrimae duae vota societatis sunt. Ceterae duae mensurantur. Si reparatio diutius durat quam societas stare potest, aliquis pecuniam impendere debet. Tuum est id dicere, his quattuor verbis, ante diluvium.\n\n## Alter locus\n\n- **Locus frigidus** (cold site): conclave cum vi electrica et aere. Cetera omnia tu affers. Vilis, et dies aut hebdomades postulat.\n- **Locus tepidus** (warm site): machinae adsunt, recentissima data non adsunt. Horae ad paucos dies.\n- **Locus calidus** (hot site): omnia currunt, cum datis recentibus. Minuta. Fere tanti constat quanti primus locus.\n\n## Duo pro uno\n\n**Activum-activum**: ambo semper laborant et onus communicant. Si unum moritur, alterum omnia portat, ergo neutrum plus quam dimidium plenum esse licet. **Activum-passivum**: unum laborat, alterum exspectat. Simplicius, et solvis pro aliquo qui ibi sedet.\n\n## Exerce, aut non numeratur\n\nIn **exercitatione mensae** (tabletop exercise) omnes circum mensam cum caffea sedent. Aliquis dicit: «Dies Lunae est, hora 8 mane, et centrum datorum ardet. Quid facitis?» Post decem minuta invenitis indicem telephonicum in servitore esse qui ardet. Hoc optimum est quod pretio unius caffeae accipi potest. **Probatio confirmationis** longius it: re vera transitis, et videtis num res succedat."
 },
 "n-disaster-match": {
  "title": "Quattuor litterae quae decernunt",
  "body": "Homines id verbis communibus dicunt. Tu id in consilio scribis.",
  "key": "Punctum data sunt, tempus horologium.",
  "ask": "Verbum",
  "rows": [
   [
    "«Unam horam mandatorum perdere possumus, non plus»",
    "RPO"
   ],
   [
    "«Post quattuor horas iterum vendere debemus posse»",
    "RTO"
   ],
   [
    "«Plerumque talis reparatio nobis 90 minuta constat»",
    "MTTR"
   ],
   [
    "«Hoc exemplar plerumque undecim annos currit»",
    "MTBF"
   ],
   [
    "«Conclave vacuum cum vi electrica»",
    "Locus frigidus"
   ],
   [
    "«Machinae adsunt, solum data afferre debemus»",
    "Locus tepidus"
   ],
   [
    "«Ambo laborant, et utrumque omnia portare posset»",
    "Activum-activum"
   ],
   [
    "«Ad mensam sedemus et rem ludendo percurrimus»",
    "Exercitatio mensae"
   ]
  ]
 },
 "n-table": {
  "title": "Pretium unius horae",
  "body": "Sofia Brandt, quae pecuniae praeest, decem minuta habet. Ex ea scire vis cum quanto tempore cessationis et cum quot datis perditis societas vivere possit. Illa ad prandium ire vult.",
  "key": "Roga de horis et carris, non de abbreviationibus.",
  "who": "Sofia Brandt",
  "talk": [
   [
    "Epistulam tuam legi. Scilicet nihil umquam perdi licet, et nihil umquam stare. Estne hoc omne?",
    [
     [
      "Fieri potest, et pretium habet. Possumusne inspicere quid una hora cessationis tibi constet, et deinde decernere?",
      "Hm. In horreo? Quadraginta carri in die. Una hora dolet, dimidius dies calamitas est.",
      "Votum in numerum vertis, neque «non» dicis."
     ],
     [
      "Nihilum in arte non exsistit. Omne systema aliquando deficit, et id accipere debebis.",
      "Hoc libenter non audio, sed perge.",
      "Verum, sed nunc se defendit, non cogitat."
     ],
     [
      "Bene, nihil horarum et nihil datorum scribo, et peto quod ad id opus est.",
      "Bonum. Mane, quanti hoc constat? Quot nihila hic numerus habet?",
      "Carissimam solutionem quae est cogitavisti, neque rogavisti."
     ]
    ]
   ],
   [
    "Ponamus systema iacere. Quid ex me scire debes?",
    [
     [
      "Duo: post quot horas res vere mala fit, et quot horae mandatorum manu iterum scribi possent?",
      "Quattuor horae summum. Et una hora mandatorum, id cum chartulis efficere possumus.",
      "RTO et RPO, et nullam umquam abbreviationem audivit."
     ],
     [
      "RTO et RPO tuis egeo, et tum ea cum MTTR nostro et MTBF machinarum comparare possum.",
      "Ego interprete egeo. Potesne hoc Latine dicere?",
      "Rectae quaestiones, in lingua quam tu solus loqueris."
     ],
     [
      "Nihil, re vera. Omni nocte exemplar tutum facimus, ergo in pessimo casu unus tantum dies mandatorum abiit.",
      "Unus DIES? Sescenta mandata sunt!",
      "Nunc scit te aliquid decrevisse quod illius erat decernere."
     ]
    ]
   ],
   [
    "Quattuor horae, et una hora datorum. Possumusne id hodie?",
    [
     [
      "Hodie non. Exemplar semel in nocte fit, et numquam exercuimus. Die Veneris duas solutiones cum pretiis tibi afferam.",
      "Hoc honestum est. Die Veneris, hora decima. Et para illam exercitationem, ego quoque adesse volo.",
      "Honestum «non», dies, et illa socia fit."
     ],
     [
      "Probabiliter ita. Machinae satis novae sunt, et collega meus systema optime novit, ergo sollicitus non essem.",
      "Probabiliter. Ergo emptoribus «probabiliter» dicam.",
      "Spes consilium non est, et huius verbi meminerit."
     ],
     [
      "Non. Duos annos dico nos pluri pecunia egere, et nemo me audivit.",
      "Ergo tempus est. Scribe id mihi, sine ultimo dimidio sententiae.",
      "Recte dicis, et recte dicere hic non adiuvat."
     ]
    ]
   ]
  ],
  "after": "Duo numeri societatis sunt, non tui. Tu pretium cuiusque responsi affers, et societas eligit."
 },
 "n5-check": {
  "title": "Probatio scientiae: ut currere pergat",
  "q": [
   [
    "Aliquis scire debet quae retia et itineratra exsistant, non ubi funes iaceant. Quae forma?",
    [
     "Logica",
     "Physica",
     "Forma pegmatis",
     "Index funium"
    ],
    "Logica aspectus fasciculi est."
   ],
   [
    "Quid finis auxilii commutatro significat?",
    [
     "Nullae iam emendationes, ne gravibus quidem foraminibus",
     "Nulla iam venditio, sed emendationes adhuc veniunt",
     "Machina eo die se ipsam exstinguit",
     "Cautio uno anno extenditur"
    ],
    "Finis vitae prior venit: non iam venditur."
   ],
   [
    "Quid charta caloris sine filo monstrat?",
    [
     "Quam bene signum tabulatum tegat",
     "Quam calida puncta accessus fiant",
     "Quot homines in quoque conclavi sedeant",
     "Quam vetera puncta accessus sint"
    ],
    "Forma tabulati coloribus picta."
   ],
   [
    "Configuratio currens ab aurea differt. Quis est OPTIMUS proximus gradus?",
    [
     "Invenire quis eam mutaverit, et cur",
     "Statim eam superscribere, sine quaestione",
     "Currentem auream facere",
     "Machinam tuto iterum incipere"
    ],
    "Fortasse bona causa fuit. Tum aurea renovanda est."
   ],
   [
    "Commutatrum venditur. Quid fieri debet antequam aedificium relinquat?",
    [
     "Configuratio eius deletur",
     "Firmware eius ad veterem redit",
     "Cautio eius extenditur",
     "Portus eius nova nomina accipiunt"
    ],
    "Tesseras secretas, nomina, formam retis tui continet."
   ],
   [
    "Ubi quaeris quae inscriptio adhuc libera sit?",
    [
     "In IPAM",
     "In SLA",
     "In MIB",
     "In MDF"
    ],
    "Administratio inscriptionum IP."
   ],
   [
    "Nulla documenta sunt. Quomodo invenis quae machinae commutatro coniunctae sint?",
    [
     "show lldp neighbors",
     "show running-config",
     "show power inline",
     "show logging"
    ],
    "Vicini se ipsi nominant."
   ],
   [
    "Cur SNMPv3 pro v2c uti debes?",
    [
     "Authenticat et occultat",
     "Plures valores simul legere potest",
     "Sine ullo administratore operatur",
     "MIB iam non eget"
    ],
    "In v2c verbum communitatis aperte iter facit."
   ],
   [
    "Machina sua sponte nuntiat fontem potentiae defecisse. Quid hoc est?",
    [
     "Trap",
     "Quaestio",
     "Norma",
     "Fluxus"
    ],
    "Portus 162."
   ],
   [
    "Quis nocte proxima lineam interretialem implevit? Qui fons hoc MINIMO labore respondet?",
    [
     "Data fluxus",
     "Captura fasciculorum",
     "MIB",
     "Forma pegmatis"
    ],
    "Rationem telephonicam vis, non vocem servatam."
   ],
   [
    "Data inter duas alias machinas in commutatro capere vis. Quo eges?",
    [
     "Speculo portuum (port mirroring)",
     "VLAN vocis",
     "Altera porta",
     "Tabellis jumbo"
    ],
    "Alioquin commutatrum tibi nihil mittit quod tuum non est."
   ],
   [
    "Qui nuntius syslog gravissimus est?",
    [
     "Gravitas 1",
     "Gravitas 3",
     "Gravitas 5",
     "Gravitas 7"
    ],
    "Parvus numerus malus est."
   ],
   [
    "Linea 70 centesimis plena est. Estne hoc multum?",
    [
     "Sola norma (baseline) tibi dicere potest",
     "Ita, supra 50 casus extremus est",
     "Non, infra 90 semper solitum est",
     "Solum SLA hoc tibi dicere potest"
    ],
    "Sine solito nullus numerus quidquam significat."
   ],
   [
    "Societas summum unam horam datorum perdere potest. Quomodo hic valor vocatur?",
    [
     "RPO",
     "RTO",
     "MTTR",
     "MTBF"
    ],
    "Punctum temporis ad quod redire potes."
   ],
   [
    "Machinae in altero aedificio paratae sunt, sed recentissima data prius eo ferenda sunt. Quid est?",
    [
     "Locus tepidus (warm site)",
     "Locus frigidus (cold site)",
     "Locus calidus (hot site)",
     "Locus in nube"
    ],
    "Horae, neque minuta neque hebdomades."
   ],
   [
    "Duo muri ignei in activo-activo laborant. Quid observare debes?",
    [
     "Neutrum plus quam dimidium plenum esse licet",
     "Ambo eandem inscriptionem MAC habere debent",
     "Unus eorum noctu exstinguendus est",
     "Unus tantum configurationem habere potest"
    ],
    "Si unus moritur, alter omnia portare debet."
   ],
   [
    "Turma calamitatem ad mensam percurrit, nulla machina tacta. Quid hoc est?",
    [
     "Exercitatio mensae (tabletop)",
     "Probatio confirmationis",
     "Inspectio sine filo",
     "Petitio mutationis"
    ],
    "Probatio confirmationis re vera transit."
   ],
   [
    "Quomodo configurationem 50 commutatrorum omni nocte describis?",
    [
     "Cum scripto in opere horis statuto",
     "Cum photographia cuiusque quadri",
     "Cum una memoria USB pro quoque commutatro",
     "Cum pagina interretiali cuiusque commutatri"
    ],
    "Quod computatrum noctu facere potest, nemo interdiu facere debet."
   ]
  ]
 }
};
