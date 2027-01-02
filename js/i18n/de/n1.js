/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n1, de. The fields are explained at fill() in js/i18n.js.
export default {
 "n-osi": {
  "title": "Sieben Stockwerke",
  "body": "Zwei Computer wollen einen Satz austauschen. Dazwischen liegen Stecker, Strom, Adressen, Umwege um eine kaputte Leitung, Sprachen und Programme. Niemand kann an all das zugleich denken. Also hat jemand die Arbeit auf sieben Stockwerke verteilt, und jedes Stockwerk spricht nur mit dem darüber und dem darunter. Das ist das **OSI-Modell**. Kein Netzwerk ist genau so gebaut, und jeder Netzwerktechniker der Welt denkt darin.\n\n- **7 Anwendung** (Application): was das Programm sagen will. HTTP, DNS, SMTP.\n- **6 Darstellung** (Presentation): in welcher Form. Kodierung, Komprimierung, Verschlüsselung.\n- **5 Sitzung** (Session): Wer ist mit wem im Gespräch, und läuft es noch?\n- **4 Transport**: zu welchem Programm, und ist alles angekommen? **TCP** und **UDP** mit ihren Portnummern.\n- **3 Vermittlung** (Network): in welches Netzwerk, und auf welchem Weg? IP-Adressen, **Router**, ICMP.\n- **2 Sicherung** (Data Link): zu welchem Gerät an dieser Leitung? MAC-Adressen, **Switches**, VLANs, Frames.\n- **1 Bitübertragung** (Physical): Wie wird aus einer Eins Licht, Spannung oder Funk? Kabel, Stecker, Hubs.\n\n## Der Brief im Umschlag im Sack\n\nDein Satz beginnt ganz oben. Jedes Stockwerk steckt das, was es von oben bekommt, in einen eigenen Umschlag und schreibt darauf, was dasselbe Stockwerk auf der anderen Seite wissen muss. Das ist die **Kapselung**. Die Stücke wechseln auf dem Weg nach unten ihren Namen: oben **Daten**, auf Schicht 4 ein **Segment** (bei UDP ein **Datagramm**), auf Schicht 3 ein **Paket**, auf Schicht 2 ein **Frame**, und auf dem Draht **Bits**. Auf der anderen Seite öffnet jedes Stockwerk seinen eigenen Umschlag und reicht den Rest nach oben.\n\nEin Router öffnet das Paket, sieht die IP-Adresse an und steckt es für die nächste Leitung in einen **neuen Frame**. Die MAC-Adressen ändern sich also an jedem Router, und die IP-Adressen bleiben vom ersten Computer bis zum letzten gleich, es sei denn, jemand übersetzt sie. Dieser Satz beantwortet mehr Prüfungsfragen als jeder andere.\n\n## Wozu es gut ist\n\n„Das ist ein Problem auf Schicht 1“ heißt: Steh auf und sieh dir das Kabel an. „Das ist Schicht 7“ heißt: Das Netzwerk ist in Ordnung, ruf die Leute mit dem Programm an. Und es gibt eine inoffizielle **Schicht 8**, die vor der Tastatur. Sei vorsichtig mit diesem Witz. Die Hälfte der Zeit hatte Schicht 8 recht."
 },
 "n-osi-order": {
  "title": "Bau die sieben Stockwerke",
  "body": "Bring die Schichten in die richtige Reihenfolge, vom Kabel nach oben. Nummer 1 ist das Erdgeschoss.",
  "key": "Please Do Not Throw Sausage Pizza Away.",
  "ask": "Schicht",
  "rows": [
   "Bitübertragung (Physical) | 1",
   "Sicherung (Data Link) | 2",
   "Vermittlung (Network) | 3",
   "Transport | 4",
   "Sitzung (Session) | 5",
   "Darstellung (Presentation) | 6",
   "Anwendung (Application) | 7"
  ],
  "after": "Der Satz mit der Pizza („Bitte wirf keine Salamipizza weg“) hat Generationen von Technikern durch diese Prüfung gebracht: **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way. Andersherum heißt es „All People Seem To Need Data Processing“."
 },
 "n-osi-match": {
  "title": "In welchem Stockwerk wohnt es?",
  "body": "Jedes davon gehört zu einer Schicht. Zu welcher?",
  "key": "MAC ist zwei, IP ist drei, Port ist vier.",
  "ask": "Schicht",
  "rows": [
   [
    "Ein Switch, der eine MAC-Adresse nachschlägt",
    "2 Sicherung"
   ],
   [
    "Ein Router, der nach der IP-Adresse einen Weg wählt",
    "3 Vermittlung"
   ],
   [
    "Die Portnummer 443",
    "4 Transport"
   ],
   [
    "Ein Glasfaserstecker mit Staub darauf",
    "1 Bitübertragung"
   ],
   [
    "Die Anfrage „GET /index.html“",
    "7 Anwendung"
   ],
   [
    "Text in eine verschlüsselte Form bringen, in der Theorie",
    "6 Darstellung"
   ],
   [
    "Zwei Gespräche desselben Programms auseinanderhalten",
    "5 Sitzung"
   ]
  ],
  "after": "In der Praxis verschmelzen die Schichten 5 bis 7 zu einer, und eine verschlüsselte Webverbindung (TLS) sitzt irgendwo zwischen 4 und 7, je nachdem, wen du fragst. In der Prüfung gehören Verschlüsselung und Format zu Schicht 6."
 },
 "n-osi-walk": {
  "title": "Nimm die Treppe",
  "body": "Du kannst die Stockwerke auf jedem Windows-Computer hinaufsteigen, mit einem Befehl für jedes. `Get-NetAdapter` fragt Schicht 1 und 2: Gibt es eine Verbindung, und wie schnell ist sie? `arp -a` zeigt Schicht 2: Welche MAC-Adresse gehört zu welchem Nachbarn? `ping` fragt Schicht 3: Antwortet die Adresse?\n\n`Test-NetConnection WEB01 -Port 443` fragt Schicht 4: Öffnet jemand diese Tür? Und `Invoke-WebRequest` fragt Schicht 7: Sagt das Programm hinter der Tür etwas Vernünftiges?\n\n**Jedes Stockwerk steht auf dem darunter.** Klappt ein höherer Test, sind alle unteren in Ordnung, und du sparst dir die Zeit. Wenn die Webseite lädt, muss niemand das Kabel prüfen.",
  "task": "Steig vom Kabel zur Webseite hinauf: Sieh dir den Adapter an, dann die Nachbarn, pinge `WEB01` an, teste seinen Port 443, und lade die Seite `http://portal`. In dieser Reihenfolge.",
  "key": "Antwortet ein höheres Stockwerk, sind die unteren in Ordnung.",
  "linux": "`ip link`, `ip neigh`, `ping`, `nc -zv web01 443`, `curl`.",
  "anatomy": [
   "Schicht 1 und 2: die Leitung",
   "Schicht 2: die Nachbarn",
   "Schicht 3: die Adresse",
   "Schicht 4: die Tür",
   "Schicht 7: das Programm"
  ]
 },
 "n-boxes": {
  "title": "Die Kästen im Schrank",
  "body": "Du öffnest einen Netzwerkschrank und siehst eine Wand aus grauem Metall mit Lichtern. Alles sieht gleich aus. Innen hat jeder Kasten eine Aufgabe, und nach dieser Seite kannst du sie unterscheiden, indem du fragst, worauf sie schauen.\n\n- Ein **Switch** verbindet die Geräte eines Netzwerks. Er sieht auf MAC-Adressen und schickt einen Frame nur an den Port, an dem das Ziel wohnt.\n- Ein **Router** verbindet Netzwerke. Er sieht auf IP-Adressen und kennt Wege.\n- Eine **Firewall** entscheidet, was durchdarf. Eine einfache sieht auf Adressen und Ports. Eine „der nächsten Generation“ sieht hinein und weiß, welches Programm da spricht.\n- Ein **IDS** (Intrusion Detection System) beobachtet und ruft. Ein **IPS** (Intrusion Prevention System) steht im Weg und hält auf. Das IDS kann nie etwas kaputt machen. Das IPS kann es, und eines Tages wird es das tun.\n- Ein **Load Balancer** steht vor mehreren gleichen Servern und verteilt die Besucher. Stirbt ein Server, merkt es niemand.\n- Ein **Proxy** stellt Anfragen für jemand anderen. Er kann filtern, protokollieren und Kopien von dem behalten, was viele haben wollen. Ein **Reverse Proxy** tut dasselbe auf der Seite des Servers.\n- Ein **NAS** ist ein Kasten mit Festplatten, der über das normale Netzwerk **Dateien** anbietet. Ein **SAN** ist ein eigenes Netzwerk, das **Blöcke** anbietet: Für den Server sieht es aus wie eine eingebaute Festplatte.\n- Ein **Access Point** ist die Brücke zwischen Funk und Kabel. Bei mehr als einer Handvoll richtet ein **Controller** sie alle ein und reicht die Leute von einem zum nächsten weiter.\n\nJedes davon kann ein Metallkasten sein (**physisch**) oder ein Programm auf einem Server (**virtuell**). Die Aufgabe ist dieselbe. Das virtuelle ist in einer Minute kopiert und teilt sich seinen Computer mit anderen.\n\n## Drei Aufgaben ohne Kasten\n\n- Ein **CDN** (Content Delivery Network) hält auf der ganzen Welt Kopien deiner Webseite bereit, und jeder bekommt sie von um die Ecke.\n- Ein **VPN** ist ein privater Tunnel durch ein fremdes Netzwerk.\n- **QoS** (Quality of Service) ist die Busspur. Ist die Leitung voll, fährt das Telefongespräch zuerst, und die Sicherung wartet. Es macht die Straße nicht breiter. Es entscheidet nur, wer wartet.\n\nUnd eine Zahl: **TTL**, Time to Live. Jedes Paket beginnt mit einer, 128 bei Windows, 64 bei Linux, und jeder Router zieht eins ab. Bei null wird das Paket weggeworfen. Ohne das würde ein Paket, das sich im Kreis verirrt hat, ewig herumfahren, zusammen mit allen anderen. Bei DNS bedeuten dieselben drei Buchstaben etwas anderes: wie viele Sekunden du dir eine Antwort merken darfst."
 },
 "n-boxes-match": {
  "title": "Wen rufst du?",
  "body": "Jeder dieser Wünsche ist die Aufgabe eines Geräts. Welches?",
  "key": "Detection ruft, Prevention hält auf. NAS hat Dateien, SAN hat Blöcke.",
  "ask": "Gerät",
  "rows": [
   [
    "„Verteil die Besucher auf drei Webserver“",
    "Load Balancer"
   ],
   [
    "„Sag uns, wenn jemand angreift, aber blockiere nie etwas“",
    "IDS"
   ],
   [
    "„Halte den Angriff sofort auf, auch wenn du dich ab und zu irrst“",
    "IPS"
   ],
   [
    "„Gib dem Datenbankserver eine Festplatte über das Netzwerk“",
    "SAN"
   ],
   [
    "„Gib dem Büro einen Platz für gemeinsame Dateien“",
    "NAS"
   ],
   [
    "„Hol Webseiten für alle, filtere sie, und schreib es auf“",
    "Proxy"
   ],
   [
    "„Verbinde unsere beiden Büronetzwerke“",
    "Router"
   ],
   [
    "„Gib 60 Access Points dieselben Einstellungen“",
    "WLAN-Controller"
   ]
  ]
 },
 "n-cloud": {
  "title": "Ein Netzwerk, das du nie anfasst",
  "body": "Auch in der Cloud hast du Netzwerke, Router und Firewalls. Aber niemand trägt etwas. Du beschreibst, was du willst, und eine Minute später gibt es das. Das geht, weil die Aufgaben der Kästen zu Programmen geworden sind, und das hat einen Namen: **NFV**, Network Functions Virtualization.\n\nDeine Ecke im Gebäude des Cloudanbieters ist die **VPC**, die Virtual Private Cloud. Darin wählst du deine eigenen privaten Adressen. Am Anfang ist sie ein Raum ohne Türen. Dann baust du sie eine nach der anderen ein.\n\n- Ein **Internetgateway** ist die Vordertür. Was daran hängt, ist von außen erreichbar, wenn es eine öffentliche Adresse hat.\n- Ein **NAT-Gateway** ist die Tür ohne Klinke auf der Außenseite. Deine Server können Updates holen, und niemand kann herein.\n- Eine **Netzwerksicherheitsgruppe** (Network Security Group) ist eine Liste von Regeln um eine Maschine, wie eine kleine Firewall. Eine **Netzwerksicherheitsliste** (Network Security List) ist eine Liste von Regeln um einen ganzen Teil des Netzwerks. Frag bei jeder: Gilt sie für die Maschine oder für das Subnetz?\n- In dein eigenes Gebäude führt entweder ein **VPN** durch das Internet, billig und heute Nachmittag fertig, oder eine private Leitung wie **Direct Connect**, die teuer ist, Wochen dauert und immer gleich schnell ist.\n\n## Wem gehört sie?\n\n**Öffentlich**: ein Anbieter für alle. **Privat**: für dich allein. **Hybrid**: beides, verbunden. Und was mietest du? **IaaS** ist eine leere Maschine, und das Betriebssystem ist dein Problem. **PaaS** ist ein Platz für dein Programm, und alles darunter ist nicht dein Problem. **SaaS** ist das fertige Programm, etwa ein Postfach im Browser.\n\n## Drei Wörter, die ähnlich klingen\n\n**Skalierbarkeit**: Sie kann wachsen, wenn du es willst. **Elastizität**: Sie wächst *und schrumpft* von selbst, am Black Friday und am Samstag danach. **Mandantenfähigkeit** (Multitenancy): Viele Kunden wohnen im selben Gebäude, und niemand hört die Nachbarn. Das ist die Theorie, und die Anbieter geben viel Geld aus, damit sie wahr bleibt.\n\nDie Adresse eines Cloudnetzwerks ist in zehn Sekunden gewählt und wird jahrelang bereut. Ist sie dieselbe wie die in deinem Büro, lassen sich die beiden nie ohne Schmerzen verbinden. Bevor du also klickst: Öffne den Adressplan."
 },
 "n-cloud-match": {
  "title": "Finde das Wort",
  "body": "Jemand erklärt es mit normalen Worten. Wie heißt es?",
  "key": "Elastisch heißt, dass es auch kleiner wird.",
  "ask": "Cloudwort",
  "rows": [
   [
    "Unsere Server dürfen Updates holen, aber niemand von außen darf sie erreichen",
    "NAT-Gateway"
   ],
   [
    "Der Webserver muss aus der ganzen Welt erreichbar sein",
    "Internetgateway"
   ],
   [
    "Unser eigenes eingezäuntes Netzwerk beim Anbieter",
    "VPC"
   ],
   [
    "Am Freitag wurden es von selbst 40 Maschinen, und am Sonntag wieder zwei",
    "Elastizität"
   ],
   [
    "Wir benutzen das fertige Programm im Browser und kümmern uns um nichts",
    "SaaS"
   ],
   [
    "Wir bekommen eine leere virtuelle Maschine und installieren das System selbst",
    "IaaS"
   ],
   [
    "Ein Router und eine Firewall, die es nur als Software gibt",
    "NFV"
   ],
   [
    "Eine private Leitung von unserem Büro zum Anbieter, nicht über das Internet",
    "Direct Connect"
   ]
  ]
 },
 "n-shapes": {
  "title": "Die Form eines Netzwerks",
  "body": "Zeichne die Geräte als Punkte und die Verbindungen als Linien. Das Bild, das du bekommst, ist die **Topologie**, und es sagt dir, was geschieht, wenn eine Linie reißt. Stell jedes Mal diese Frage: *Was ist, wenn diese weg ist?*\n\n- **Stern**, auch **Hub and Spoke** genannt: Alles hängt an einem Punkt in der Mitte. Einfach und billig. Eine kaputte Leitung trifft ein Gerät. Die kaputte Mitte trifft alle.\n- **Mesh** (Vermaschung): Jeder ist mit jedem verbunden (voll) oder mit mehreren (teilweise). Kaum etwas kann es zerstören. Bei 5 Standorten braucht ein volles Mesh 10 Leitungen, bei 10 Standorten 45, und dann kommt die Rechnung. Die Formel ist n × (n − 1) ÷ 2.\n- **Punkt zu Punkt**: genau zwei Enden, etwa die Leitung zwischen zwei Gebäuden.\n- **Hybrid**: eine Mischung. Das wirst du in jeder echten Firma antreffen, weil niemand alles an einem Tag geplant hat.\n\n## Das Büro: drei Ebenen\n\nGroße Netzwerke werden in drei Stockwerken gebaut. Auf der **Access**-Ebene stecken die Leute ihre Kabel ein. Die **Distribution**-Ebene sammelt die Access-Switches, routet zwischen den VLANs und enthält die Regeln. Der **Core** ist die Autobahn: schnell, redundant und ohne eigene Meinung. In einem mittleren Gebäude sind Distribution und Core oft dasselbe Gerätepaar. Das ist ein **Collapsed Core**.\n\n## Das Rechenzentrum: Spine und Leaf\n\nServer sprechen meistens mit anderen Servern. Deshalb bekommt jedes Rack einen **Leaf**-Switch, und jeder Leaf ist mit jedem **Spine**-Switch verbunden, und nie mit einem anderen Leaf. Von jedem Server zu jedem anderen ist es immer derselbe kurze Weg: Leaf, Spine, Leaf. Brauchst du mehr Kapazität, fügst du einen Spine hinzu.\n\nUnd damit sind wir bei den Windrichtungen. **Nord-Süd** ist Verkehr, der in das Rechenzentrum hinein- oder aus ihm herausgeht: Ein Kunde öffnet die Webseite. **Ost-West** ist Verkehr zwischen den Servern darin. Die alte Firewall am Eingang sieht nur Nord-Süd. Ein Angreifer, der schon drin ist, bewegt sich von Ost nach West, und deshalb stellen moderne Netzwerke auch zwischen die Räume Wachen."
 },
 "n-shapes-match": {
  "title": "Nenn die Form",
  "body": "Sechs Beschreibungen, sechs Formen.",
  "key": "Was geschieht, wenn diese Leitung weg ist?",
  "ask": "Topologie",
  "rows": [
   [
    "Vierzig Filialen sind mit der Zentrale verbunden, und nicht miteinander",
    "Hub and Spoke"
   ],
   [
    "Vier Rechenzentren, jedes mit einer Leitung zu jedem anderen",
    "Volles Mesh"
   ],
   [
    "Jeder Rack-Switch ist mit allen oberen Switches verbunden, und nie mit einem anderen Rack-Switch",
    "Spine und Leaf"
   ],
   [
    "Eine Funkstrecke zwischen dem Büro und dem Lager gegenüber",
    "Punkt zu Punkt"
   ],
   [
    "Ein Paar Switches macht die Arbeit von Core und Distribution",
    "Collapsed Core"
   ],
   [
    "Access, Distribution und Core, jeweils mit eigenen Geräten",
    "Drei Ebenen"
   ]
  ]
 },
 "n1-check": {
  "title": "Wissenstest: die Form eines Netzwerks",
  "q": [
   [
    "Auf welcher Schicht des OSI-Modells arbeitet ein Switch, der nur auf MAC-Adressen sieht?",
    [
     "Schicht 2",
     "Schicht 1",
     "Schicht 3",
     "Schicht 4"
    ],
    "MAC-Adressen gehören zur Sicherungsschicht."
   ],
   [
    "Ein Paket läuft über drei Router. Was ändert sich unterwegs?",
    [
     "Die MAC-Adressen",
     "Die IP-Adressen",
     "Die Portnummern",
     "Die Nachricht selbst"
    ],
    "Jeder Router packt es für die nächste Leitung in einen neuen Frame. IP-Adressen ändern sich nur dort, wo jemand sie übersetzt."
   ],
   [
    "Wie heißt die Einheit auf der Transportschicht bei TCP?",
    [
     "Segment",
     "Frame",
     "Paket",
     "Bit"
    ],
    "Segment auf 4, Paket auf 3, Frame auf 2, Bits auf 1."
   ],
   [
    "Du kannst eine Webseite auf einem Server über seinen Namen öffnen. Welcher dieser Tests ist für diese Verbindung noch nützlich?",
    [
     "Keiner, alle unteren Schichten funktionieren",
     "Eine Prüfung des Kabels mit einem Tester",
     "Ein Ping an das Standardgateway",
     "Ein Blick auf die Lichter des Switches"
    ],
    "Wenn Schicht 7 antwortet, hat sich alles darunter gerade selbst bewiesen."
   ],
   [
    "Was geschieht bei der Kapselung?",
    [
     "Jede Schicht fügt den Daten ihren eigenen Header hinzu",
     "Jede Schicht verschlüsselt die Daten noch einmal",
     "Die Daten werden auf mehrere Kabel verteilt",
     "Der Router entfernt sämtliche Adressen"
    ],
    "Jedes Stockwerk steckt das Stück von oben in seinen eigenen Umschlag."
   ],
   [
    "Die Firma möchte von Angriffen erfahren, aber ein Fehlalarm darf nie die Produktion unterbrechen. Was passt am BESTEN?",
    [
     "Ein IDS",
     "Ein IPS",
     "Ein Proxy",
     "Ein NAS"
    ],
    "Detection sieht nur zu. Prevention steht im Weg, mit allen Folgen."
   ],
   [
    "Ein Datenbankserver braucht Blockspeicher über ein eigenes schnelles Netzwerk. Was ist das?",
    [
     "Ein SAN",
     "Ein NAS",
     "Ein CDN",
     "Ein VPN"
    ],
    "Blöcke sind SAN, Dateien sind NAS."
   ],
   [
    "Gespräche werden abgehackt, sobald der nächtliche Kopierauftrag zu früh beginnt. Die Leitung lässt sich nicht schneller machen. Was hilft?",
    [
     "QoS, das den Sprachverkehr bevorzugt",
     "Ein CDN für die Aufzeichnungen der Gespräche",
     "Eine höhere TTL für die Sprachpakete",
     "Ein zweiter DNS-Server im Büro"
    ],
    "QoS entscheidet, wer wartet, wenn die Straße voll ist."
   ],
   [
    "Wozu dient das TTL-Feld eines IP-Pakets?",
    [
     "Es verhindert, dass Pakete ewig kreisen",
     "Es verschlüsselt das Paket für einige Sekunden",
     "Es sagt, wie groß das Paket werden darf",
     "Es gibt die Reihenfolge der Pakete an"
    ],
    "Jeder Router zieht eins ab, und bei null wird das Paket verworfen."
   ],
   [
    "Server in einem privaten Cloudsubnetz müssen Updates herunterladen, dürfen aber aus dem Internet nicht erreichbar sein. Was brauchst du?",
    [
     "Ein NAT-Gateway",
     "Ein Internetgateway",
     "Eine öffentliche Adresse",
     "Ein CDN"
    ],
    "Hinaus ja, herein nein."
   ],
   [
    "Ein Webshop wächst am Abend auf zwanzig Server und schrumpft nachts auf drei, ohne dass jemand etwas tut. Wie heißt das?",
    [
     "Elastizität",
     "Mandantenfähigkeit",
     "Redundanz",
     "Hybride Cloud"
    ],
    "Skalierbarkeit heißt, dass es wachsen kann. Elastizität heißt, dass es der Last von selbst folgt, in beide Richtungen."
   ],
   [
    "Deine Entwickler wollen nur ihr eigenes Programm mitbringen und sich nicht um das Betriebssystem kümmern. Welches Modell ist das?",
    [
     "PaaS",
     "IaaS",
     "SaaS",
     "VPC"
    ],
    "Die Plattform ist gemietet, das Programm gehört dir."
   ],
   [
    "Was gibt dir eine Virtual Private Cloud (VPC)?",
    [
     "Dein eigenes isoliertes Netzwerk beim Anbieter",
     "Dein eigenes Gebäude beim Anbieter",
     "Einen privaten Computer unter deinem Schreibtisch",
     "Eine kostenlose Leitung zwischen zwei Anbietern"
    ],
    "Eigene Adressen und eigene Türen, in einem Gebäude, das du teilst."
   ],
   [
    "Sechs Standorte sind in einem vollen Mesh verbunden. Wie viele Leitungen braucht man?",
    [
     "15",
     "6",
     "12",
     "36"
    ],
    "6 × 5 ÷ 2."
   ],
   [
    "Zwei virtuelle Server im selben Rechenzentrum tauschen Daten aus. Welche Richtung ist das?",
    [
     "Ost-West",
     "Nord-Süd",
     "Hub and Spoke",
     "Punkt zu Mehrpunkt"
    ],
    "Nord-Süd geht in das Rechenzentrum hinein oder aus ihm heraus."
   ],
   [
    "Womit ist ein Leaf-Switch in einem Spine-Leaf-Netzwerk verbunden?",
    [
     "Mit jedem Spine-Switch",
     "Mit jedem anderen Leaf",
     "Mit einem Spine-Switch",
     "Nur mit dem Core-Router"
    ],
    "Deshalb ist der Weg immer gleich kurz."
   ],
   [
    "Ein mittleres Büro benutzt ein Paar Switches als Core und Distribution. Wie heißt dieser Aufbau?",
    [
     "Collapsed Core",
     "Teilweises Mesh",
     "Drei Ebenen",
     "Spine und Leaf"
    ],
    "Zwei der drei Stockwerke fallen zusammen."
   ],
   [
    "Ein Switch wird durch ein Programm auf einem Server ersetzt, das dieselbe Aufgabe erledigt. Wie heißt diese Idee?",
    [
     "Network Functions Virtualization",
     "Mandantenfähigkeit der Vermittlungsschicht",
     "Quality of Service für Funktionen",
     "Kapselung von Netzwerkgeräten"
    ],
    "NFV: Die Aufgabe bleibt, der Kasten geht."
   ]
  ]
 }
};
