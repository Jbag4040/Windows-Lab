/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t5, la. The fields are explained at fill() in js/i18n.js.
export default {
 "r-packets": {
  "title": "Quomodo epistula viam inveniat",
  "body": "Omne colloquium inter duo computatra in partes parvas secatur, quae **fasciculi retis** vocantur. Quisque inscriptionem mittentis et inscriptionem accipientis portat, et fere nihil aliud scit. Tabulam viarum non habet. Computatrum tuum eum emittit, et in omni trivio aliquis destinationem inspicit et digito monstrat: illac.\n\nUt hoc fiat, computatrum quattuor omnino rebus eget, et uno spiritu eas dicere potes: **quis sim, quis prope sit, ubi sit exitus, quem de nominibus rogem.** Verbis artis:\n\n- **inscriptio IP**, velut `10.20.10.14`: quis sim\n- **persona subretis**, velut `255.255.255.0`: quae inscriptiones vicinae meae sint\n- **porta communis**, velut `10.20.10.1`: iter cui omnia do quae vicino non sunt\n- **servitores DNS**, velut `10.20.0.10`: quos rogo cum nomen scio et numero egeo\n\nFere omnis difficultas retis unius computatri est una ex his quattuor, quae deest aut falsa est. Hic nuntius optimus est, quia quattuor parvus numerus est. Antequam commutatorem, praebitorem, lunam aut novum collegam suspicaris, hos quattuor valores inspice. Unum mandatum poscit.\n\nHarborpine te adiuvat ut formam memineris. Secundus numerus est locus: 20 est sedes princeps, 22 est horreum. Tertius numerus est finis: 0 servitoribus, 10 hominibus. `.1` in fine semper est iter. Paulisper siste et clara voce dic: `10.22.10.1` est ianua exitus horrei. Modo inscriptionem legisti ut peritus retium legit."
 },
 "t5-address": {
  "title": "Quattuor valores",
  "body": "`ipconfig` inscriptionem, personam, portam cuiusque adaptatri retis ostendit. `ipconfig /all` addit servitores DNS, inscriptionem MAC (numerum serialem chartae retis), et num valores ex DHCP venerint. Hoc est primum mandatum fere omnis diagnosis retis, in omni versione Windows ex saeculo priore.\n\nPowerShell habet `Get-NetIPConfiguration`, breviter `gip`, quod eosdem quattuor valores sine strepitu ostendit, et `Get-NetIPAddress` scriptis aptum. Duo signa periculi primo aspectu agnoscenda sunt. Inscriptio quae a `169.254` incipit significat «inscriptionem petivi et nemo respondit». Et porta vacua significat hoc computatrum cum vicinis loqui posse et cum nullo alio.",
  "task": "Ostende totam compositionem per `ipconfig /all`, et brevem formam per `Get-NetIPConfiguration`. Deinde scribe portam communem tuam in `C:\\Logs\\gateway.txt`.",
  "key": "Quis sim, quis prope sit, ubi sit exitus, quem rogem.",
  "linux": "`ip a`, `ip route`, `cat /etc/resolv.conf` uno mandato.",
  "anatomy": [
   "ostende compositionem retis",
   "cum DNS, inscriptione MAC, DHCP"
  ]
 },
 "t5-near": {
  "title": "Vicini et advenae",
  "body": "Antequam fasciculum mittit, computatrum tuum unam quaestionem ponit: estne destinatio vicina an advena? Persona subretis respondet. Cum `255.255.255.0`, quod etiam `/24` scribitur, tres primi numeri iidem esse debent. `10.20.10.33` vicinus est `10.20.10.14`. `10.20.0.30` non est; itaque fasciculus ad portam it.\n\nAd vicinos computatrum inscriptione MAC alterius chartae retis eget. Quaestionem in rete locale clamat («quis habet 10.20.10.33?») et responsum in **tabula ARP** meminit, quam per `arp -a` vel `Get-NetNeighbor` videre potes. Consilia de advenis in **tabula itinerum** sunt: `route print` vel `Get-NetRoute`. Versus `0.0.0.0/0` significat «cetera omnia», et proximus eius saltus est porta tua.",
  "task": "Ostende tabulam ARP et inveni inscriptionem MAC portae tuae. Deinde ostende iter ad `0.0.0.0/0` per `Get-NetRoute`.",
  "key": "Tres primi numeri iidem cum /24: vicinus. Aliter: porta.",
  "linux": "`arp -a` est `ip neigh`, et `route print` est `ip route`."
 },
 "t5-ping": {
  "title": "Ping ab interiore ad exterius",
  "body": "`ping` parvam quaestionem mittit et echo exspectat. Mala probatio est si semel facis, et optima si **ordine** facis. Incipe prope et foras procede: primum porta (`10.20.10.1`), deinde servitor in proximo reti (`10.20.0.10`), deinde inscriptio in interreti (`8.8.8.8`), postremo **nomen** (`example.com`). Prima probatio quae deficit ostendit ubi difficultas habitet.\n\nLege defectus, quia differunt. «Request timed out» significat nullum responsum rediisse. «Destination host unreachable» cum inscriptione tua significat neminem in reti tuo hanc inscriptionem habere. «Could not find host» omnino non est difficultas ping: nomen versum non est; itaque DNS inspice. Et silentium mortem non probat, quia multi muri ignei ping consulto abiciunt.",
  "task": "Fac ping ad hos quattuor hoc ordine: `10.20.10.1`, `10.20.0.10`, `8.8.8.8`, `example.com`.",
  "key": "Porta, servitor, interrete, nomen. Primum silentium est inscriptio difficultatis.",
  "linux": "In Linux `ping` currit donec sistis, et `-c 2` numerum ponit. In Windows post quattuor desinit, numerus est `-n`, et `-t` semper currit.",
  "anatomy": [
   "pete echo",
   "bis (4 praefinitum est)",
   "a porta"
  ]
 },
 "r-dns": {
  "title": "Index telephonicus quem nemo videt",
  "body": "Nemo `10.20.0.30` scribit ut intrarete aperiat. Nomen scribunt, et paulo post pagina apparet, et hoc momento parvum miraculum ordinis factum est. Paul Mockapetris id anno 1983 excogitavit, quia ad id tempus nomina omnium computatrorum retis in uno fasciculo textus erant, qui in California manu curabatur et a ceteris omnibus describebatur.\n\nResponsum eius fuit **Domain Name System**. Nullus locus omnia scit. Quaeque societas de nominibus suis respondet, et ceteri omnes sciunt quem rogent. Cum de `portal.harborpine.example` rogas, computatrum tuum moderatores dominii nostros rogat, quia hoc nomen nostrum est. Cum de `example.com` rogas, servitores nostri quaestionem tradunt.\n\nAntequam Windows quemquam rogat, duo loca in computatro tuo inspicit, et hic vitia digna inspectu latent:\n\n- Primum **fasciculus hosts**, parvus fasciculus textus qui omnem servitorem vincit. Ultimus est progenies illius indicis Californiensis. Inscriptio oblita in eo facit ut unum omnino computatrum in societate mire se gerat.\n- Deinde **copia DNS**, ubi Windows responsa recentia tam diu servat quam inscriptio permittit, tempus eius vitae. Postquam servitor ad novam inscriptionem migravit, quaedam computatra id statim sciunt, alia unam horam adhuc veteri credunt.\n- Tum demum **servitores DNS** ex compositione retis, ordine.\n\nNunc res minuta quae tirones a peritis separat: `ping` omnibus tribus locis utitur. **`nslookup` duo prima praeterit** et servitorem ipsum rogat. Cum `nslookup` rectum responsum dat et `ping` ad falsam inscriptionem it, servitor innocens est. Mendacium in tuo ipsius computatro est.\n\nInter administratores vetus haiku fertur: DNS non est, DNS esse nullo modo potest, et tum DNS fuit. Totum hic non repetemus. Ipse olim id scribes, nocte."
 },
 "t5-dns": {
  "title": "Roga de nomine",
  "body": "`nslookup portal.harborpine.example` servitorem DNS tuum rogat et duo imprimit: quis servitor responderit, et responsum. Adde alterum argumentum ut alium servitorem roges: `nslookup WEB01 10.20.0.11`. Si duo servitores diversa respondent, difficultatem invenisti nulla re tacta.\n\n`Resolve-DnsName` est forma PowerShell, et genus cuiusque inscriptionis ostendit. Inscriptio **A** nomen in inscriptionem IPv4 vertit. **CNAME** dicit hoc nomen aliud nomen rei cuiusdam esse: porta nostra re vera est `WEB01`. **MX** servitorem epistularum nominat. Genus per `-Type` eligis, servitorem per `-Server`.",
  "task": "Quaere `portal.harborpine.example` per `nslookup`. Quaere iterum per `Resolve-DnsName`, sed secundum servitorem `10.20.0.11` roga. Deinde inveni servitorem epistularum dominii `harborpine.example` (genus `MX`).",
  "key": "Semper vide quis responderit, non solum quid responsum sit.",
  "linux": "`nslookup` idem instrumentum est. `Resolve-DnsName` est `dig` cum obiectis.",
  "anatomy": [
   "verte",
   "hoc nomen",
   "et hunc servitorem roga, non solitum"
  ]
 },
 "t5-cache": {
  "title": "Cum computatrum tuum praeterita meminit",
  "body": "Nocte proxima servitor fasciculorum novam inscriptionem accepit. DNS mutatum est, et omnes iterum laborant praeter te. Haec est copia DNS: computatrum tuum heri rogavit, responsum scripsit, et adhuc ei credit.\n\n`ipconfig /displaydns` vel `Get-DnsClientCache` ostendit quid meminerit, et `ipconfig /flushdns` vel `Clear-DnsClientCache` facit ut obliviscatur. Compara duas imagines mundi: `ping files` memoria utitur, `nslookup files` servitorem rogat. Si dissentiunt, copiam vacuefac. Si postea **adhuc** dissentiunt, aperi fasciculum hosts, `C:\\Windows\\System32\\drivers\\etc\\hosts`, quia omnia vincit.",
  "task": "Fac ping ad `files` et inspice inscriptionem. Compara eam cum `nslookup files`. Ostende copiam, vacuefac eam, et iterum fac ping donec rectus servitor respondet.",
  "key": "ping memoriam tuam rogat, nslookup servitorem. Si dissentiunt, vacuefac copiam.",
  "linux": "Cum systemd, `resolvectl flush-caches`. Fasciculus hosts est `/etc/hosts`, eadem potestate et eisdem inscriptionibus oblitis."
 },
 "t5-trace": {
  "title": "Sequere viam",
  "body": "`tracert` omne iter inter te et destinationem ostendit, unum versum pro quoque saltu, cum tribus temporibus mensis. Utere `-d` ut quaestiones nominum omittas; ita multo celerius fit. Artificium quod subest lepidum est: fasciculos mittit quibus unum saltum vivere licet, deinde duos, deinde tres, et quodque iter quod unum abicit se ipsum nominat.\n\nDuo scienda sunt cum id legis. Stellae in medio innocuae sunt dum versus posteriores respondent, quia quaedam itinera simpliciter non respondent. Stellae **ab uno versu usque ad finem** significant viam ibi desinere. Et subitus saltus temporum qui usque ad finem altus manet ostendit ubi longum spatium sit. `pathping` aliquot minuta poscit et damnum in quoque saltu metitur. Ex PowerShell `Test-NetConnection NAME -TraceRoute` indicem saltuum tibi dat.",
  "task": "Sequere viam ad computatrum horrei `BR2-WS07` sine quaestionibus nominum, et numera saltus. Deinde sequere viam ad `8.8.8.8`.",
  "key": "Stellae in medio sunt itinera verecunda. Stellae usque ad finem sunt difficultas tua.",
  "linux": "`tracert` est `traceroute`, et `pathping` simile est `mtr`."
 },
 "t5-port": {
  "title": "Servitor respondet, sed ianua clausa est",
  "body": "`ping` tibi dicit machinam vivere. Non dicit num servitor interretialis in ea valeat. Ministeria post ianuas numeratas exspectant, quae **portus** vocantur: 443 paginis tutis, 445 fasciculis communibus, 3389 mensae remotae, 53 DNS, 5985 PowerShell remoto. `Test-NetConnection WEB01 -Port 443` unam ianuam pulsat et `TcpTestSucceeded` nuntiat.\n\nHoc unum mandatum pluris est quam quodvis aliud huius capituli, quia omnem difficultatem in duas partes dividit. Si portus respondet, rete bene se habet, et difficultas in programmate aut in iuribus est. Si non respondet, difficultas in via est, in muro igneo, aut ministerium non currit. Tum desinere potestis disputare cuius culpa sit, et ad rectam partem ire.",
  "task": "Proba portum 443 in `WEB01` et portum 445 in `FS01`. Deinde proba portum 3389 (mensam remotam) in `WEB01`, quod deficere debet.",
  "key": "Portus apertus: inspice programma. Portus clausus: inspice viam.",
  "linux": "Hoc est `nc -zv web01 443`.",
  "anatomy": [
   "conare attingere",
   "hanc machinam",
   "ad ianuam paginarum tutarum"
  ]
 },
 "t5-listen": {
  "title": "Quis in hac machina auscultat?",
  "body": "Nunc aspectus contrarius: quas ianuas **hoc** computatrum aperuit, et quis post eas stat? `netstat -ano` omnes coniunctiones enumerat, inscriptionibus ut numeris et numero processus in ultima columna. Versus cum `LISTENING` ianuae apertae sunt. `Get-NetTCPConnection -State Listen` idem ut obiecta tibi dat.\n\nNumerus in fine pons est ad capitulum prius. Sume numerum processus et roga `Get-Process -Id 6888 | Select-Object Name, Path`. **Via** est quae te tenere debet. Programmata ex `C:\\Windows\\System32` et `C:\\Program Files` solita sunt. Programma quod ex scrinio Temp coniunctiones auscultat solitum non est, et collegam securitatis meretur antequam quicquam deles.",
  "task": "Enumera portus auscultantes. Unus eorum, 4444, Windows non est. Inveni processum eius, et serva **viam** programmatis in `C:\\Logs\\listener.txt`. Noli id iam sistere, quia testimonium est.",
  "key": "ano: omnia, numeri, possessor (all, numbers, owner). Deinde possessorem roga ubi habitet.",
  "linux": "`ss -tulpn`, et litterae fere tam faciles memoratu sunt quam a, n, o.",
  "anatomy": [
   "coniunctiones retis",
   "omnes, etiam ianuae apertae",
   "numeri pro nominibus",
   "cum possessore, numero processus"
  ]
 },
 "t5-dhcp": {
  "title": "Nemo respondit: 169.254",
  "body": "Pleraque computatra inscriptionem suam non possident, sed conducunt. Cum incipiunt, in rete clamant, et servitor **DHCP** inscriptionem, personam, portam, servitores DNS offert, in tempus finitum quod **conductio** vocatur. Cum nemo respondet, Windows inscriptionem fingit quae a `169.254` incipit, et sperat. Significat: funis valet, sed servitor DHCP non respondit.\n\n`ipconfig /release` inscriptionem reddit, et `ipconfig /renew` novam petit. Si renovatio succedit, difficultas transiens erat, velut servitor qui tum ipsum iterum incipiebat. Si iterum deficit, ultra quaere: estne hic portus commutatoris in recta VLAN, curritne ministerium DHCP, suntne adhuc inscriptiones liberae? Omnes tres casus in Parte 2 solves.",
  "task": "Inspice inscriptionem tuam. Pete novam per `ipconfig /renew`, et confirma per ping portam `10.20.10.1` respondere.",
  "key": "169.254 non est inscriptio. Clamor est auxilium petentis.",
  "linux": "`dhclient -r` et `dhclient`, vel `networkctl renew eth0`."
 },
 "t5-static": {
  "title": "Inscriptio stabilis",
  "body": "Servitores, impressoria, commutatores per annos eandem inscriptionem servant; itaque manu eam scribis. In PowerShell duo mandata poscit: `New-NetIPAddress` pro inscriptione, persona, porta, et `Set-DnsClientServerAddress` pro DNS. Persona ut longitudo praefixi scribitur: `24` est `255.255.255.0`.\n\nPrimum proba num inscriptio libera sit. Ping sine responso indicium est, non probatio; itaque etiam consilium DHCP consule. Et memento te ramum secare in quo sedes: si hoc per coniunctionem remotam facis et erras, coniunctio perit. Ut ad DHCP redeas, exsequere `Set-NetIPInterface -InterfaceAlias Ethernet -Dhcp Enabled` et servitores DNS per `-ResetServerAddresses` restitue.",
  "task": "Hoc computatrum statio titulorum fit cum inscriptione stabili `10.20.10.240`, praefixo 24, porta `10.20.10.1`, servitoribus DNS `10.20.0.10` et `10.20.0.11`. Primum proba inscriptionem non respondere. Postea proba nomina valere.",
  "key": "Inscriptio, praefixum, porta, DNS. Iterum quattuor valores, nunc manu.",
  "linux": "In Linux `ip addr add` solum usque ad proximum initium durat. Cmdlets Windows statim perpetua sunt.",
  "anatomy": [
   "in hoc adaptatro",
   "haec inscriptio",
   "cum hac persona",
   "et hoc exitu"
  ]
 },
 "t5-firewall": {
  "title": "Ianitor",
  "body": "Murus igneus Windows omnia quae intrant prohibet, nisi regula permittit. Tres **formae** sunt tribus generibus locorum: `Domain` (rete societatis), `Private` (domus), `Public` (aeroportus). `Get-NetFirewallProfile` ostendit num activae sint. `Get-NetFirewallRule` regulas enumerat, et quia centenae sunt, cribra: `-DisplayGroup 'Remote Desktop'`.\n\n`New-NetFirewallRule` ianuam aperit. Esto accuratus: nomen quod advena intellegat, unum protocollum, unus portus, et per `-RemoteAddress` solum rete quod ea eget. Murum exstinguere «ut aliquid probetur» falsum instrumentum est, quia probatio succedit neque quicquam tibi dicit, et nescio quo modo nemo umquam meminit eum iterum accendere.",
  "task": "Proba murum igneum in omnibus formis activum esse. Deinde permitte portum TCP `9100` intrantem, solum ex `10.20.10.0/24`, cum nomine visibili `Label service`.",
  "key": "Unam ianuam unam ob causam aperi. Murum numquam tolle.",
  "linux": "`ufw allow from 10.20.10.0/24 to any port 9100 proto tcp`.",
  "anatomy": [
   "regula cum nomine claro",
   "intrare sine",
   "coniunctiones ad hunc portum",
   "sed solum ex reti operariorum"
  ]
 },
 "t5-subnet": {
  "title": "Ubi vicinia desinat",
  "body": "`/24` post inscriptionem ornamentum non est. Dicit quot ex 32 bitis viam nominent, ceteri numeri domorum sunt. Cum `/24` restant 8 biti: 256 numeri. Duo eorum seponuntur, primus reti ipsi, ultimus «omnibus hic» (inscriptio **diffusionis**). Instrumentis restant 254.\n\nQuisque gradus ulterior viam dimidiat. `/25` habet 128 numeros, `/26` habet 64, `/27` habet 32, `/28` habet 16. Itaque `10.20.10.0/26` a `.0` ad `.63` it, proxima a `.64` incipit, et computatrum cum `10.20.10.70/26` advena est computatro cum `10.20.10.14/26`, quamquam inscriptiones vicinae videntur. Cum duo instrumenta in eodem conclavi se non vident, primum hunc parvum numerum compara.\n\nEcce computatio omnis magnitudinis: **2 ad potestatem (32 minus praefixum), minus 2**. PowerShell id pro te computat: `[math]::Pow(2, 32 - 26) - 2`.",
  "task": "Harborpine `10.20.10.0/24` in vias cum praefixo `/26` dividere vult. Crea `C:\\Logs\\subnet.txt` cum quattuor versibus: `Usable:` (quot instrumenta in unum `/26` quadrent), `First:` et `Last:` (prima et ultima inscriptio utilis **secundae** viae, quae a `10.20.10.64` incipit), et `Broadcast:` (inscriptio diffusionis eius).",
  "key": "Unus gradus ulterior viam dimidiat. Utiles: 2^(32 - praefixum) - 2.",
  "linux": "Mathematica ubique eadem est. `ipcalc 10.20.10.0/26` eam imprimit.",
  "anatomy": [
   "omnes numeri in /26",
   "sine inscriptione retis et diffusionis"
  ]
 },
 "t5-http": {
  "title": "Loquere cum servitore interretiali sine navigatro",
  "body": "Navigatrum urbanum est. Si quid male se habet, paginam amicam pingit et partem gravem celat. Linea mandatorum non ita facit. Omne responsum servitoris interretialis a numero incipit, et iam prima nota dicit tibi quis culpandus sit.\n\n`2xx` est successus. `3xx` significat: i alio. `4xx` significat **te** errasse: `404` pagina non exstat, `401` et `403` eam videre non licet. `5xx` significat **servitorem** laborare: `500` programma corruit, `503` programma omnino non currit.\n\n`curl.exe -I URL` solum caput responsi petit, et in omni Windows hodierno est. In PowerShell `Invoke-WebRequest` obiectum cum `StatusCode` reddit. 404 pro errore habet, quod honestum est, et cum `-SkipHttpErrorCheck` tranquillum manet et numerum tibi dat.",
  "task": "Pete caput paginae `https://portal.harborpine.example` et paginae `https://portal.harborpine.example/orders`. Scribe duos numeros status, primum bonum, in `C:\\Logs\\http.txt`, singulos singulis versibus.",
  "key": "4xx est quaestio. 5xx est servitor.",
  "linux": "Idem `curl`, eaedem optiones. In PowerShell scribe `curl.exe`, ne vetus cognomen obstet.",
  "anatomy": [
   "solum caput responsi",
   "huius paginae"
  ]
 },
 "t5-domain": {
  "title": "Quomodo computatrum dominium suum inveniat",
  "body": "Cum inis, computatrum tuum moderatorem dominii invenire debet. Nemo ei inscriptionem dixit. DNS quaestionem singularem ponit: quis hoc **ministerium** hic praebet? Responsum est inscriptio generis `SRV`, quae nomina omnium moderatorum continet. Itaque computatrum cum falso servitore DNS inire non potest, quamquam funis bene se habet et interrete valet.\n\n`nltest /dsgetdc:DOMAIN` ostendit quo moderatore computatrum tuum nunc utatur, et `$env:LOGONSERVER` quis hodie mane tesseram tuam probaverit. Si alterum errorem dat, scis difficultatem alicubi inter te et dominium esse, non in tessera.",
  "task": "Roga DNS de moderatoribus dominii (inscriptionem SRV in exemplo). Deinde inveni per `nltest` quo computatrum tuum utatur, et scribe nomen eius in `C:\\Logs\\dc.txt`.",
  "key": "Sine DNS nullum dominium. Inscriptiones SRV index viae ad moderatores sunt.",
  "linux": "`dig SRV _ldap._tcp...` eadem quaestio est, et `realm discover` eam pro te ponit.",
  "anatomy": [
   "roga DNS",
   "quis est moderator huius dominii?",
   "quaestio de ministerio, non de inscriptione"
  ]
 },
 "r-ipv6": {
  "title": "Inscriptio cum duobus punctis",
  "body": "`fe80::1c4d:8a2f:77e0:1b3c%12`. Tales versus in `ipconfig` vidisti, et fortasse oculos avertisti. Inscriptio IPv6 est, et minus mira quam videtur.\n\nVeteres inscriptiones, IPv4, 32 bitos habent. Hoc fere quattuor miliarda efficit, quod anno 1981 satis superque videbatur. Ultimae partes liberae multis ante annis datae sunt. Ex eo tempore interrete artificiis vivit. Iter tuum domesticum unam inscriptionem habet et omnia post eam celat. Tota retia mobilia idem cum milibus clientium faciunt.\n\nIPv6 128 bitos habet. Numerus inscriptionum 39 notas habet, et nulla comparatio ei sufficit. Scribuntur octo gregibus quaternarum notarum hexadecimalium, cum duobus punctis. Nihila in fronte gregis omitti possunt, et **una** longa series nihilorum per `::` substitui potest. Itaque `2001:0db8:0000:0000:0000:0000:0000:0010` fit `2001:db8::10`.\n\nTria genera agnoscenda sunt. Inscriptio quae a `fe80` incipit est **localis nexui**. Quaeque charta eam sibi ipsa dat, et solum in suo fune valet. Cognata est bene morata `169.254`, et hic solita est neque signum difficultatis. Quae a `2` vel `3` incipit publica est et toto orbe valet. Et `::1` tu ipse es, novum `127.0.0.1`.\n\nNunc pars utilis. Windows IPv6 **praefert** cum utrumque fieri potest. Itaque ping ad servitorem proximum fortasse ab inscriptione cum duobus punctis respondet, et hoc bene est. Si veterem vis, dic: `ping -4 FS01`. Et noli, quaeso, IPv6 exstinguere, quamquam multi libelli interretiales id ut omnium medicinam commendant. Microsoft Windows sine eo non probat, et partes Windows eo egent. Si molestiam parit, molestia causam habet, et quomodo causa quaeratur iam didicisti."
 },
 "t5-sc-meeting": {
  "title": "Casus: Nullum rete in conclavi",
  "body": "Priya post hebdomadem domi laboris redit. Computatrum eius portabile coniunctum est, lucerna parva ad portum viret, et nihil valet: nullum intrarete, nullae epistulae, nulli fasciculi. Cetera omnia portabilia in conclavi bene se habent.\n\n«Domi frater meus aliquid reparavit», ait. Hoc primum verum indicium tuum est.",
  "key": "Rete bene se habet et unum portabile non? Ergo difficultatem suam domo attulit.",
  "hint": "Inscriptio quae a 192.168.1 incipit ad domum pertinet, non ad Harborpine. Aliquis eam manu scripsit.",
  "goals": [
   "Inveni quae ex quattuor valoribus falsa sint, per `ipconfig /all` vel `Get-NetIPConfiguration`.",
   "Redde adaptatrum DHCP, ut inscriptionem huius retis accipiat.",
   "Cura ut servitoribus DNS societatis utatur.",
   "Proba id: attinge `WEB01` nomine suo."
  ]
 },
 "t5-sc-hosts": {
  "title": "Casus: Solum hoc computatrum",
  "body": "Porta clientium toti societati valet, praeter quam in hoc computatro. Navigatrum dicit locum attingi non posse. Collega iam id iterum incepit, navigatrum iterum instituit, novum computatrum suasit.\n\nUnum computatrum, unum nomen. Cogita quis in hac machina respondeat antequam ullus servitor rogatur.",
  "key": "Unum computatrum, unum nomen falsum: aperi fasciculum hosts.",
  "hint": "nslookup fasciculum hosts praeterit. Si hoc rectum est et ping falsum, scis ubi quaeras. Operator -notmatch versus servat qui non congruunt.",
  "goals": [
   "Compara responsum servitoris DNS cum inscriptione qua `ping` utitur.",
   "Remove falsam inscriptionem, et cetera fasciculi ut sunt relinque.",
   "Ostende portam in portu 443 respondere."
  ]
 },
 "t5-sc-port": {
  "title": "Casus: In mea machina valet",
  "body": "Collega in hoc computatro parvum ministerium mercium incepit. In portu 8080 auscultat. Cum hic `http://localhost:8080` aperit, valet. Ex omni alio computatro officii non valet.\n\n«In mea machina valet», ait, et hoc casu verissimum dicit. Fac ut reti operariorum, `10.20.10.0/24`, valeat, et nulli alii.",
  "key": "Hic valet, foris deficit: murus igneus est, donec contrarium probatur.",
  "hint": "Auscultat, et domi respondet. Quid inter hanc machinam et ceteras stat?",
  "goals": [
   "Ostende ministerium auscultare, et qui processus sit.",
   "Ostende id hic in portu 8080 respondere.",
   "Permitte portum TCP 8080 intrantem soli `10.20.10.0/24`.",
   "Relinque murum igneum activum."
  ]
 },
 "t5-sc-slow": {
  "title": "Casus: Omnia quattuor secunda poscunt",
  "body": "«Valet, sed omnia tam tarda sunt.» Quaeque nova pagina, quisque discus, quodque programma quattuor fere secunda poscit, et tum celere est. Altera vice statim celere est. Processorium otiosum est, discus vacuus, et fasciculi ex servitore plena celeritate describuntur.\n\nQuattuor secunda et deinde successus forma valde propria est. Aliquis rogatur, non respondet, et tum alius rogatur.",
  "key": "Pauca secunda, deinde successus: primus servitor in indice non respondet.",
  "hint": "Quid omnis nova coniunctio primum facit, antequam quicquam transfertur?",
  "goals": [
   "Inspice servitores DNS huius computatri, et proba quis eorum respondeat.",
   "Computatrum `10.20.0.10` et `10.20.0.11` utitur, hoc ordine.",
   "Servitor mortuus non iam in indice est.",
   "Proba id: quaere `portal.harborpine.example`."
  ]
 },
 "t5-check": {
  "title": "Probatio scientiae: Retia",
  "q": [
   [
    "Computatrum inscriptionem `169.254.31.7` habet. Quid accidit?",
    [
     "Inscriptionem petivit et nullus servitor DHCP respondit",
     "Inscriptionem publicam praebitoris habet",
     "Aliud computatrum inscriptione eius utitur",
     "DNS non valet"
    ],
    "Windows sibi inscriptionem ex 169.254 dat cum nullus servitor DHCP respondet."
   ],
   [
    "Ping ad `8.8.8.8` valet, ping ad `example.com` dicit hospitem inveniri non posse. Ubi est difficultas?",
    [
     "In nominibus vertendis (DNS)",
     "In fune",
     "In porta communi",
     "Apud praebitorem"
    ],
    "Fasciculi interrete attingunt; itaque via bene se habet. Sola nominis versio deficit."
   ],
   [
    "`nslookup files` rectam inscriptionem dat, sed `ping files` ad veterem it. Quid facis?",
    [
     "Copiam DNS vacuefacis, deinde fasciculum hosts probas",
     "Servitorem DNS iterum incipis",
     "Chartam retis mutas",
     "Inscriptionem DNS mutas"
    ],
    "nslookup servitorem ipsum rogat. Vetus responsum ex tuo computatro venit."
   ],
   [
    "`Test-NetConnection WEB01 -Port 443` succedit, sed pagina errorem ostendit. Ubi quaeris?",
    [
     "In programmate servitoris",
     "In muro igneo",
     "In tabula itinerum",
     "In servitore DHCP"
    ],
    "Coniunctio valet; itaque rete opus suum fecit. Difficultas post ianuam est."
   ],
   [
    "Computatrum tuum `10.20.10.14/24` habet. Quam inscriptionem sine porta attingit?",
    [
     "`10.20.10.200`",
     "`10.20.0.14`",
     "`10.22.10.14`",
     "`8.8.8.8`"
    ],
    "Cum /24 tres primi numeri pares esse debent."
   ],
   [
    "Quid ultima columna mandati `netstat -ano` ostendit?",
    [
     "Numerum processus cuius coniunctio est",
     "Numerum fasciculorum",
     "Tempus in millesimis secundi",
     "Nomen usoris"
    ],
    "Hoc numero `Get-Process -Id` tibi dicit quod programma sit."
   ],
   [
    "In `tracert` saltus 3 tres stellas ostendit, sed saltus 4 ad 7 respondent. Quid significat?",
    [
     "Nihil grave: hoc iter talibus probationibus non respondet",
     "Via in saltu 3 abrupta est",
     "Saltus 3 nimis oneratus est",
     "Destinatio exstincta est"
    ],
    "Si saltus posteriores respondent, fasciculi transeunt. Solae stellae usque ad finem difficultas sunt."
   ],
   [
    "Quot instrumenta in rete cum praefixo `/27` quadrant?",
    [
     "30",
     "27",
     "32",
     "254"
    ],
    "2 ad potestatem 5 est 32, minus inscriptio retis et diffusionis."
   ],
   [
    "Porta `503` respondet. Ubi quaeris?",
    [
     "In servitore: programma eius non currit",
     "In inscriptione tua",
     "In nomine DNS",
     "In litteris paginae"
    ],
    "5xx est servitor. 503 significat neminem adesse qui laborem faciat."
   ],
   [
    "Interrete valet, sed computatrum moderatorem dominii non invenit. Quid primum probas?",
    [
     "Num servitoribus DNS dominii utatur",
     "Num quadrum visibile coniunctum sit",
     "Num tessera satis longa sit",
     "Num portus 80 apertus sit"
    ],
    "Moderatores per inscriptiones SRV inveniuntur, et soli servitores interni eas habent."
   ],
   [
    "`ipconfig` inscriptionem IPv6 ostendit quae a `fe80` incipit. Quid significat?",
    [
     "Solitum est: quaeque charta talem inscriptionem sibi dat",
     "Servitor DHCP mortuus est",
     "Computatrum cum alieno reti coniunctum est",
     "IPv4 exstinctum est"
    ],
    "Inscriptiones locales nexui omnium chartarum sunt. Non est sicut 169.254."
   ]
  ]
 }
};
