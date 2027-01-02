/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n4, la. The fields are explained at fill() in js/i18n.js.
export default {
 "n-wifi": {
  "title": "Aerem communicare",
  "body": "In fune solus es. In aere omnes omnes audiunt, et unus tantum simul loqui potest. Haec una sententia plerasque querelas de Wi-Fi explicat.\n\n## Tres fasciae\n\n**2.4 GHz** longe et per muros pertinet, et referta est: vicini, furni microundarum, custodes infantium. Tres tantum canales sunt qui non superponuntur: **1, 6 et 11**. Disce eos ut diem natalem tuum. **5 GHz** multo plures **canales non superpositos** habet, celerior est, et muros non amat. **6 GHz** nova, vacua, celerrima est. WPA3 postulat, et machinas non nimis veteres.\n\n**Latitudo canalis** numerus viarum est: 20, 40, 80, 160 MHz. Lata celeris est, et lata canales consumit. In officio cum multis punctis accessus angusta omnibus melior est.\n\n**Band steering** machinas quae 5 GHz possunt leniter a 2.4 pellit. Et quaeque civitas decernit qui canales et quanta vis liceat. Haec pars **legitima** in usu refert: **802.11h** facit ut punctum accessus canalem 5 GHz statim relinquat cum radar tempestatum audit. Si Wi-Fi tuum prope aeriportum exsilit, hoc umbra non est.\n\n## Nomina\n\n**SSID** nomen est quod homines vident. **BSSID** inscriptio MAC radii unius puncti accessus est. Si plura puncta accessus unum nomen communicant, omnia simul **ESSID** sunt, et ab uno ad proximum ambulare potes.\n\n## Formae\n\nUsitatus est modus **infrastructurae**: omnes cum puncto accessus loquuntur. **Ad hoc** duae machinae sine eo sunt. In **mesh** puncta accessus data per radium tradunt, bonum ubi nullus funis ire potest, et omni saltu tardius. **Punctum ad punctum** linea radii inter duo aedificia est.\n\nAntenna **omnidirectionalis** ut lampas lucet, in omnes partes. **Directa** lucerna manualis est: pro longo androne, aut aedificio trans viam.\n\nPunctum accessus **sui iuris** (autonomous) configurationem suam habet, bonum pro uno aut duobus. **Leve** (lightweight) omnia a moderatore accipit, et sine eo pauca potest.\n\n## Claustrum\n\nCum **WPA2** aut **WPA3** duae viae intro sunt. **Clavis ante communicata** (PSK) una tessera secreta omnibus est, et cum operarius abit, eam omnibus mutare deberes. **Enterprise** quemque rationem suam rogat, per 802.1X et servitorem RADIUS. Hospitibus est **rete hospitum**, ab omnibus separatum, saepe cum **porta captiva** (captive portal): pagina ubi regulas accipis antequam exeas."
 },
 "n-air": {
  "title": "Quis in quo canali clamat?",
  "body": "In uno angulo officii Wi-Fi tardum est, quamquam signum forte est. Forte quaestio non est. Quaestio est: quis praeterea in eodem canali loquitur?\n\n`netsh wlan show networks mode=bssid` omnem radium circum te enumerat, cum signo et canali suo. Numera pro quoque trium canalium 1, 6 et 11 quis ibi sit, et quam clare. Optimus canalis est ubi ceteri taciti sunt.\n\nNoli canalem 3 eligere quia vacuus videtur. Inter 1 et 6 iacet, et ambos turbat. Homo est qui in ianua stat et cum utroque conclavi loquitur.",
  "task": "Inspice retia circum `WS-014`. Quis trium canalium optimus est novo puncto accessus in 2.4 GHz? Scribe solum numerum in `C:\\Users\\Public\\channel.txt`.",
  "key": "1, 6, 11. Et deinde tacitissimus.",
  "linux": "`nmcli dev wifi list` aut `iw dev wlan0 scan`.",
  "anatomy": [
   "quis circum est",
   "omnis radius, cum signo et canali"
  ]
 },
 "n-wifi-match": {
  "title": "Verba in aere",
  "body": "Quod verbum ad quam sententiam pertinet?",
  "key": "B una capsa est, E omnes.",
  "ask": "Verbum",
  "rows": [
   [
    "Nomen quod homines in indice vident",
    "SSID"
   ],
   [
    "Inscriptio MAC unius radii",
    "BSSID"
   ],
   [
    "Omnia puncta accessus cum eodem nomine simul",
    "ESSID"
   ],
   [
    "Pagina ubi hospes regulas accipit",
    "Porta captiva"
   ],
   [
    "Punctum accessus canalem propter radar relinquit",
    "802.11h"
   ],
   [
    "Telephonum a 2.4 ad 5 GHz movere",
    "Band steering"
   ],
   [
    "Antenna pro aedificio trans viam",
    "Directa"
   ],
   [
    "Punctum accessus quod omnia a moderatore accipit",
    "Leve (lightweight)"
   ],
   [
    "Quisque cum ratione sua init",
    "WPA3 Enterprise"
   ]
  ]
 },
 "n-room": {
  "title": "Conclave ubi strepitus est",
  "body": "Omne rete conclave habet quod nemo purgare vult. Funis praebitoris tui in **MDF** finitur, distributore principali (main distribution frame). Inde lineae ad **IDF** ducunt, armaria minora in quoque tabulato. Memento: M principale est, I in medio.\n\n## Pegma\n\nMachinae in **unitatibus pegmatis** (rack units) mensurantur: una **U** 1.75 uncias habet, et communis **magnitudo pegmatis** 42 U est. Antequam petis, etiam profunditatem metire. Triste momentum est cum ianua non clauditur.\n\nIn **tabula conexionum** (patch panel) funes ex muro in perpetuum finiuntur. Numquam eos iterum tangis, et solum breves funes a tabula ad commutatrum inseris. Pro fibra idem **tabula distributionis fibrarum** vocatur. Inscribe utrumque finem. Tibi ipse gratias ages, et omnes post te quoque.\n\n**Claudi posse** res parva non est. Qui armarium aperire potest parvam machinam inserere potest, et nulla tessera secreta ad id eget.\n\n## Aer\n\nCommutatrum aerem ex una parte haurit et ex altera efflat. Cum **port-side intake** aer frigidus intrat ubi portus sunt. Cum **port-side exhaust** ibi exit. In centro datorum omnes machinae in eandem partem flare debent, cum aere frigido ante et calido post. Una inversa aerem a vicinis efflatum spirat, et mature moritur.\n\n## Vis electrica\n\n**UPS** pila est quae prima minuta superat. **PDU** series foraminum pro adultis est, saepe talis quam per rete metiri et accendere potes. Adde **onus electricum** antequam aliquid inseris: interruptor non disputat. Et proba **tensionem**: 120 aut 208 aut 230 voltae, pro machina et civitate. Machinae cum duobus fontibus potentiae in duos circuitus diversos pertinent. Ambo in eandem seriem ornamentum est.\n\n## Caelum\n\n**Temperatura** fere 64 ad 81 gradus Fahrenheit (18 ad 27 Celsius). **Humiditas** fere 40 ad 60 centesimae: nimis siccum vim electricam staticam significat, nimis umidum robiginem. Ad **incendium exstinguendum** gas aut systema speciale est pro aspersoribus communibus, quia aqua aedificium servat et omnia in pegmate necat. Si systema gasis clamat, primum conclave relinque, et postea cogita."
 },
 "n-room-match": {
  "title": "Circuitus conclavis servitorum",
  "body": "Nova collega res digito monstrat. Quid respondes?",
  "key": "Principale, et in medio.",
  "ask": "Est",
  "rows": [
   [
    "«Ubi linea praebitoris intrat?»",
    "MDF"
   ],
   [
    "«Et parvum armarium in tertio tabulato?»",
    "IDF"
   ],
   [
    "«Omnes funes ex muris hic finiuntur?»",
    "Tabula conexionum"
   ],
   [
    "«Gravis capsa cum pilis?»",
    "UPS"
   ],
   [
    "«Series foraminum cum fune retis?»",
    "PDU"
   ],
   [
    "«Aer frigidus intrat ubi funes sunt?»",
    "Port-side intake"
   ],
   [
    "«Idem ac haec tabula, sed pro vitro?»",
    "Tabula distributionis fibrarum"
   ]
  ]
 },
 "n4-check": {
  "title": "Probatio scientiae: Wi-Fi et conclave post ianuam",
  "q": [
   [
    "Qui canales in 2.4 GHz non superponuntur?",
    [
     "1, 6, 11",
     "1, 5, 9",
     "2, 7, 12",
     "3, 6, 9"
    ],
    "Disce eos ut diem natalem tuum."
   ],
   [
    "Officium 30 puncta accessus prope habet, omnia cum canalibus 160 MHz. Homines queruntur. Quid mutas?",
    [
     "Canalibus angustioribus uti",
     "Maiore vi mittendi uti",
     "Uno canali pro omnibus uti",
     "Diverso SSID in quoque uti"
    ],
    "Lati canales spatium consumunt, et puncta accessus inter se turbant."
   ],
   [
    "Prope aeriportum puncta accessus 5 GHz canalem suum sua sponte mutant. Cur?",
    [
     "802.11h facit ut radar vitent",
     "Band steering ea depellit",
     "Moderator licentiam suam amisit",
     "Porta captiva exspiravit"
    ],
    "Regula magistratuum est, non vitium."
   ],
   [
    "Quid BSSID tibi dicit?",
    [
     "Cui puncto accessus coniunctus sis",
     "Qua tessera secreta rete utatur",
     "Ad quod VLAN hospites pertineant",
     "Quae latitudo canalis posita sit"
    ],
    "Inscriptio MAC unius radii est."
   ],
   [
    "Operarius abit. In qua configuratione UNAM solum rationem claudere debes?",
    [
     "WPA3 Enterprise",
     "WPA3 cum PSK",
     "WPA2 cum PSK",
     "Rete hospitum apertum"
    ],
    "Cum clavi communi eam omnibus mutare deberes."
   ],
   [
    "Aedificium trans viam per radium coniungere debes. Quae antenna?",
    [
     "Directa",
     "Omnidirectionalis",
     "Mesh lampadum",
     "Levis (lightweight)"
    ],
    "Lucerna manualis, non lampas."
   ],
   [
    "80 puncta accessus administras. Quod genus emis?",
    [
     "Levia, cum moderatore",
     "Sui iuris, quodque cum optionibus suis",
     "Ad hoc, sine ullo puncto accessus",
     "Sui iuris, cum PSK pro quoque"
    ],
    "Sui iuris bonum est pro uno aut duobus."
   ],
   [
    "Signum forte est, et Wi-Fi tardum. Quid primum inspicis?",
    [
     "Qui alii eodem canali utantur",
     "Num SSID nimis longum sit",
     "Num antenna munda sit",
     "Qui numerus VLAN constitutus sit"
    ],
    "Forte quaestio non est. Quis praeterea loquitur?"
   ],
   [
    "Qua re fascia 6 GHz nota est?",
    [
     "Paucis turbationibus, et WPA3 opus est",
     "Longissimo spatio per muros crassos",
     "Omnibus veteribus machinis simul operari",
     "Tribus solum canalibus non superpositis"
    ],
    "Nova, vacua, celeris, neque omnibus."
   ],
   [
    "Ubi linea praebitoris interretialis plerumque finitur?",
    [
     "In MDF",
     "In IDF",
     "In PDU",
     "In SVI"
    ],
    "M pro main. Inde lineae ad IDF ducunt."
   ],
   [
    "Servitor duos fontes potentiae habet. Quomodo eos coniungis?",
    [
     "Duobus circuitibus diversis",
     "Eidem seriei UPS",
     "Unum potentiae, alterum in subsidium",
     "Ambos proximo foramini muri"
    ],
    "Alioquin unus interruptor ambos aufert."
   ],
   [
    "Cur omnes machinae in pegmate in eandem partem flare debent?",
    [
     "Ne ulla aerem calidum spiret",
     "Ut ventilatores taciturniores sint",
     "Ut pulvis foris maneat",
     "Ut portus in fronte sint"
    ],
    "Andron frigidus ante, calidus post."
   ],
   [
    "Aer in conclavi servitorum multo nimis siccus est. Quod periculum est?",
    [
     "Vis electrica statica",
     "Robigo in contactibus",
     "Tensio minor",
     "Mucor in pegmate"
    ],
    "Nimis umidum robiginem significaret."
   ],
   [
    "Cur funes ex muro in tabula conexionum finiuntur neque in commutatro?",
    [
     "Ut numquam iterum moveantur",
     "Ut signum fortius fiat",
     "Ut quisque VLAN suum accipiat",
     "Ut commutatrum minore vi egeat"
    ],
    "Solum breves funes in fronte moves."
   ]
  ]
 }
};
