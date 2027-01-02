/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n3, de. The fields are explained at fill() in js/i18n.js.
export default {
 "n-routing": {
  "title": "Wie ein Router wählt",
  "body": "Ein Router ist ein Verkehrspolizist mit einem sehr kurzen Gedächtnis. Er sieht auf die Zieladresse eines Pakets, sieht in seine Tabelle, schickt das Paket zur nächsten Kreuzung und vergisst es. Alles hängt also von der Tabelle ab. Woher kommt sie?\n\n**Statisches Routing**: Ein Mensch schreibt die Wege auf. Nichts geschieht überraschend, und nichts repariert sich selbst. Richtig für ein kleines Netzwerk und für den einen Weg hinaus ins Internet.\n\n**Dynamisches Routing**: Die Router sprechen miteinander und finden einen neuen Weg, wenn eine Leitung ausfällt.\n\n- **OSPF**: innerhalb einer Firma, für Router aller Hersteller. Jeder Router kennt die ganze Karte und berechnet den besten Weg aus der Geschwindigkeit der Leitungen.\n- **EIGRP**: auch innerhalb einer Firma, von Cisco. Schnell, und meistens dort zu finden, wo alles von Cisco ist.\n- **BGP**: zwischen Firmen und Anbietern. Es hält das Internet zusammen. Es fragt nicht nach dem schnellsten Weg, sondern nach dem, den die Verträge erlauben.\n\n## Drei Fragen, in dieser Reihenfolge\n\nMehrere Einträge können zu einer Adresse passen. Der Router entscheidet so:\n\n- **1. Das längste Präfix.** Das genauere Schild gewinnt. Für 10.22.10.5 schlägt ein Eintrag für `10.22.10.0/24` einen für `10.0.0.0/8`, egal was sonst dabeisteht. Die **Standardroute**, `0.0.0.0/0`, ist die ungenaueste von allen und deshalb die letzte Hoffnung.\n- **2. Die administrative Distanz.** Wem vertraust du bei demselben Netzwerk mehr? Die kleine Zahl gewinnt. Direkt verbunden 0, statisch 1, BGP von außen 20, EIGRP 90, OSPF 110.\n- **3. Die Metrik.** Kennt dasselbe Protokoll zwei Wege, gewinnt der billigere.\n\nIn der Prüfung bringen die Leute das durcheinander, weil sie mit der zweiten Frage anfangen. Beginne immer mit der Länge.\n\n## Wie man sie liest\n\n`show ip route` listet die Tabelle auf. Der Buchstabe vorn nennt dir die Quelle: **C** verbunden, **S** statisch, **O** OSPF, **D** EIGRP, **B** BGP. In den Klammern `[110/2]` stehen die administrative Distanz und die Metrik. Und `Gateway of last resort` ist der Weg für alles, was nicht in der Liste steht. Heißt es dort „not set“, endet hier das Internet."
 },
 "n-route-add": {
  "title": "Ein Wegweiser fehlt",
  "body": "Das Netzwerkteam hat einen neuen Router ins Rack gestellt, `RTR-HQ`. Er hat noch keinen Verkehr, und das ist ein Luxus: Du darfst an ihm lernen. Du erreichst ihn wie den Switch, mit `ssh netadmin@RTR-HQ`.\n\nDie Filiale kann er erreichen, denn diesen Weg hat er über OSPF von seinem Nachbarn gelernt. Aber die Clients in der Zentrale, `10.20.10.0/24`, kennt er nicht. Also schickt er Pakete für sie ins Internet, seinen letzten Ausweg, und dort fühlt sich niemand zuständig. Ein fehlender Wegweiser heißt nicht „kein Weg“. Er heißt **der falsche Weg**.\n\n`ip route` schreibt einen Wegweiser: das Netzwerk, seine Maske und den nächsten Router auf dem Weg. Der nächste Router ist nicht das Ziel. Er ist die nächste Kreuzung.",
  "task": "Sieh dir auf `RTR-HQ` die Routingtabelle an, und pinge `10.20.10.14` an. Füge eine statische Route nach `10.20.10.0/24` über `10.20.0.1` hinzu. Pinge noch einmal, bis es antwortet, speichere mit `write memory`, und geh wieder.",
  "key": "Kein Eintrag heißt: Die Standardroute nimmt es.",
  "linux": "`ip route add 10.20.10.0/24 via 10.20.0.1`",
  "anatomy": [
   "einen Wegweiser schreiben",
   "zu diesem Netzwerk",
   "mit dieser Maske",
   "frag als Nächstes diesen Router"
  ]
 },
 "n-ad-match": {
  "title": "Welchen Weg nimmt das Paket?",
  "body": "Ein Router kennt vier Wege. **A**: `10.0.0.0/8`, statisch. **B**: `10.22.0.0/16`, OSPF, Metrik 20. **C**: `10.22.10.0/24`, OSPF, Metrik 300. **D**: `0.0.0.0/0`, statisch. Wohin schickt er jedes Paket?",
  "key": "Länge, dann Vertrauen, dann Kosten.",
  "ask": "Eintrag",
  "rows": [
   [
    "An 10.22.10.9",
    "C, das genaueste Schild gewinnt"
   ],
   [
    "An 10.22.50.9",
    "B, das /16 ist das längste, das passt"
   ],
   [
    "An 10.99.1.1",
    "A, nur das /8 passt"
   ],
   [
    "An 198.51.100.7",
    "D, sonst passt nichts"
   ],
   [
    "An 10.22.10.9, während der Nachbar von Weg C tot ist",
    "B, weil C aus der Tabelle verschwunden ist"
   ]
  ],
  "after": "Beim ersten Paket hat Eintrag C die schlechteste Metrik von allen, und er gewinnt trotzdem. Die Metrik wird erst gefragt, wenn zwei Einträge dieselbe Länge und dieselbe Quelle haben."
 },
 "n-nat": {
  "title": "Eine Adresse für alle",
  "body": "Dein Büro hat 200 Computer und eine öffentliche Adresse. Also tut der Router am Rand etwas, das 1981 niemand geplant hat: Er schreibt auf jeden Brief einen anderen Absender. Das ist **NAT**, Network Address Translation.\n\nIn der einfachen Form bekommt eine innere Adresse eine äußere Adresse. Die Form, die jeder zu Hause hat, ist **PAT**, Port Address Translation: Alle teilen sich **eine** Adresse, und der Router hält sie am Port auseinander. In seinem Notizbuch steht: Port 1024 ist Marias Browser, Port 1025 ist der Drucker von Herrn Novak. Kommt die Antwort, schlägt er nach, wem sie gehört. Cisco nennt das **overload**, und es heißt nicht, dass etwas überlastet ist.\n\nEine Folge, die Anfänger überrascht: Von außen kann niemand ein Gespräch mit einem Computer drinnen beginnen, weil es im Notizbuch keinen Eintrag gibt. Das schützt dich ein wenig. Es ist keine Firewall, und es ersetzt keine.\n\n## Ein Gateway, das nicht stirbt\n\nJeder Computer kennt genau ein Standardgateway. Stirbt dieser Router, nützt ein zweiter im Schrank nichts, weil ihn niemand kennt. Ein **FHRP** (First Hop Redundancy Protocol, zum Beispiel HSRP oder VRRP) löst das: Zwei Router teilen sich eine dritte Adresse, die keinem von beiden gehört, die **virtuelle IP** (VIP). Die Computer benutzen die VIP. Ein Router antwortet für sie, der andere horcht, ob sein Kollege noch atmet. Wenn nicht, übernimmt er in wenigen Sekunden.\n\n## Ein Kabel, viele Netzwerke\n\nEin Router hat wenige Ports, und du hast viele VLANs. Mit **Subinterfaces** schneidest du einen Port in mehrere: `Gi0/0.30` gehört zu VLAN 30 und hat seine eigene Adresse. Das Kabel trägt alle VLANs mit ihren Etiketten, als Trunk. Die Leute nennen das „Router on a Stick“ (Router am Stiel), und wenn du es einmal gezeichnet hast, weißt du, warum."
 },
 "n-stick": {
  "title": "Ein Netzwerk für die Kameras",
  "body": "Die Kameras stehen im selben Netzwerk wie die Bürocomputer. Eine Kamera hat Software von einem Hersteller, von dem du noch nie gehört hast, und ihr letztes Update war 2021. Sie bekommt ein eigenes Zimmer: VLAN 30, mit dem Netzwerk `10.20.30.0/24`.\n\nDu brauchst zwei Dinge. Auf dem **Switch** `SW-CORE`: Das VLAN existiert, hat einen Namen, und der Port der Kamera gehört dazu. Auf dem **Router** `RTR-HQ`: ein **Subinterface** `Gi0/0.30` mit dem Tag 30 und der Adresse, die das Gateway der Kameras sein wird.\n\nAuf dem Router ist die Reihenfolge wichtig: zuerst `encapsulation dot1Q 30` und dann die Adresse. Andersherum weigert er sich, weil ein Subinterface ohne Tag nicht weiß, zu wem es gehört.",
  "task": "Erstelle auf `SW-CORE` das VLAN 30 mit dem Namen `CAMERAS`, leg den Port `Gi1/0/10` hinein, und speichere. Erstelle auf `RTR-HQ` `Gi0/0.30` mit dem Tag 30 und der Adresse `10.20.30.1/24`, prüfe mit `show ip interface brief`, und speichere.",
  "key": "Zuerst der Tag, dann die Adresse.",
  "linux": "`ip link add link eth0 name eth0.30 type vlan id 30`",
  "anatomy": [
   "eine Scheibe des Ports",
   "für Frames mit diesem Tag",
   "das Gateway dieses Netzwerks"
  ]
 },
 "n-pat": {
  "title": "Alle durch eine Tür",
  "body": "`RTR-HQ` hat eine Leitung ins Internet, `Gi0/2`, mit der öffentlichen Adresse `203.0.113.10`. Jetzt sollen die Server und Clients dadurch hinaus, alle mit dieser einen Adresse. Das ist PAT, und es braucht drei Sätze.\n\n**Wer** darf übersetzt werden? Eine Zugriffsliste sagt es: `access-list 1 permit 10.20.0.0 0.0.255.255`. Die zweite Zahl ist eine **Wildcard-Maske**, eine umgestülpte Maske: 0 heißt „muss gleich sein“, 255 heißt „ist mir egal“.\n\n**Wo** ist innen, und wo ist außen? `ip nat inside` auf dem Port zur Firma, `ip nat outside` auf dem zum Internet. Vergisst du einen davon, geschieht nichts, und keine Meldung sagt es dir. **Was** soll getan werden? `ip nat inside source list 1 interface Gi0/2 overload`: Jeder auf Liste 1 bekommt die Adresse dieses Ports, und viele zugleich.",
  "task": "Richte PAT auf `RTR-HQ` ein: Liste 1 erlaubt `10.20.0.0/16`, `Gi0/0` ist innen, `Gi0/2` ist außen, und alle gehen mit der Adresse von `Gi0/2` hinaus. Sieh dir `show ip nat translations` an, und speichere.",
  "key": "Wer, wo, was. Und für jede Seite einen Port.",
  "linux": "`nft add rule nat postrouting oif eth2 masquerade`",
  "anatomy": [
   "wer",
   "wo",
   "übersetze die auf der Liste",
   "alle auf diese eine Adresse"
  ]
 },
 "n-vip": {
  "title": "Die Adresse, die niemandem gehört",
  "body": "Ein zweiter Router, `10.20.0.252`, steht neben `RTR-HQ` und wartet schon. Jetzt sollen sich die beiden die Adresse `10.20.0.254` teilen. Die Computer werden diese als Gateway benutzen, und sie wird den Tod jedes der beiden Router überleben.\n\nBei Cisco ist das HSRP, und der Befehl heißt `standby`. `standby 1 ip 10.20.0.254` nennt die gemeinsame Adresse der Gruppe 1. `standby 1 priority 110` sagt, wie gern dieser Router der Chef sein will: Der Nachbar hat 100, und die höhere Zahl gewinnt.\n\nUnd dann das kleine Wort, das die Leute vergessen: `standby 1 preempt`. Ohne das bleibt ein Router, der weg war, bei seiner Rückkehr höflich in der zweiten Reihe, sogar mit der höheren Priorität. Damit nimmt er seinen Platz wieder ein.",
  "task": "Konfiguriere die HSRP-Gruppe 1 auf `Gi0/0` von `RTR-HQ`: virtuelle Adresse `10.20.0.254`, Priorität 110, mit Preempt. `show standby brief` muss sagen, dass dieser Router Active ist. Speichere.",
  "key": "Die Clients kennen die VIP und nie die Router.",
  "linux": "`keepalived` macht es mit VRRP, dem offenen Standard für dieselbe Idee.",
  "anatomy": [
   "die gemeinsame Adresse",
   "ich will es mehr als der andere",
   "und ich nehme es mir zurück"
  ]
 },
 "n-switching": {
  "title": "Was ein Switch im Kopf behält",
  "body": "Du hast schon mit einem Switch gesprochen. Hier ist, woran er den ganzen Tag denkt, in den Worten der Prüfung.\n\n**VLANs.** Die Liste aller VLANs ist die **VLAN-Datenbank**. Eine Nummer, die nicht darin steht, existiert nicht, selbst wenn ein Port dazugehört. Ein **Access-Port** gehört zu einem VLAN. Ein **Trunk** trägt viele, und jeder Frame bekommt ein kleines Etikett mit seiner Nummer. Das Etikett ist der Standard **802.1Q**. Ein VLAN reist ohne Etikett: das **native VLAN**. Es muss an beiden Enden dasselbe sein. Sonst kommen Frames aus einem Netzwerk leise in einem anderen an, und das ist einer der seltsamsten Fehler, die du je sehen wirst.\n\n**Das Telefon auf dem Schreibtisch.** Eine Dose, zwei Geräte: das Telefon und der Computer, der darin steckt. Der Port bekommt ein Daten-VLAN und ein **Voice-VLAN**. Das Telefon erfährt seine Nummer vom Switch, und seine Gespräche bekommen eine eigene Spur.\n\n**Eine Adresse für ein VLAN.** Ein Switchport hat keine IP-Adresse. Aber ein **Switch Virtual Interface** (SVI) hat eine. Über `interface vlan 99` mit einer Adresse erreichst du den Switch selbst. Auf einem Layer-3-Switch sind die SVIs die Gateways der Netzwerke, und dazwischen braucht es keinen Router.\n\n**Zwei Kabel für eine Aufgabe.** **Link Aggregation** bündelt mehrere Leitungen zu einer. LACP ist das Protokoll, mit dem sich beide Seiten einigen. Du gewinnst Geschwindigkeit, und fällt eine Leitung aus, machen die anderen weiter. Alle Mitglieder müssen genau dieselben Einstellungen haben, sonst wird das abweichende ausgesperrt.\n\n**Geschwindigkeit und Duplex.** Lass beide Seiten auf Automatik. Ist eine Seite fest auf Vollduplex eingestellt und die andere rät, rät sie Halbduplex. Dann funktioniert die Leitung und ist schrecklich.\n\n## Der Baum\n\nZwei Leitungen zwischen zwei Switches, ohne Bündel, sind ein Kreis. Ein Broadcast läuft darin ewig herum, verdoppelt sich bei jeder Runde, und nach ein paar Sekunden ist das ganze Gebäude tot. **Spanning Tree** verhindert das. Die Switches wählen einen Chef, die **Root Bridge**, und sperren jede Leitung, die einen Kreis schließen würde. Reißt die aktive Leitung, wacht die gesperrte auf. Chef ist der Switch mit der **niedrigsten** Priorität, und haben alle dieselbe, der mit der niedrigsten MAC-Adresse. Das ist meistens der älteste Switch im Gebäude, also wähl den Chef selbst.\n\n**Größe.** Ein Frame trägt bis zu 1500 Byte, die **MTU**. **Jumbo Frames** tragen etwa 9000 und machen Speichernetzwerke schneller. Aber nur, wenn jedes einzelne Gerät auf dem Weg es kann. Eines, das es nicht kann, genügt, und dann kommen kleine Pakete durch und große verschwinden."
 },
 "n-root": {
  "title": "Wer ist hier der Chef?",
  "body": "`SW-CORE` ist neu, schnell und steht in der Mitte. Aber der Chef des Spanning Tree ist `SW-OLD`, ein Switch aus einem Hinterzimmer, den der Staub am Leben hält. Niemand hat das entschieden. Alle haben die Priorität 32768, und dann gewinnt die niedrigste MAC-Adresse. Alte Geräte haben niedrige MAC-Adressen.\n\n`show spanning-tree vlan 10` sagt dir, wer es ist. Liest du `This bridge is the root`, ist es der Switch, auf dem du bist. Sonst siehst du einen **Root Port**, den Weg zum Chef. Und sieh auf die letzte Zeile: Eines der beiden Kabel zu `SW-OLD` ist `Altn BLK`, gesperrt. Das ist kein Fehler. Das ist der Baum bei der Arbeit.\n\n`spanning-tree vlan 10 root primary` setzt eine Priorität, die niedrig genug ist, um zu gewinnen. Du kannst auch eine Zahl angeben, aber nur in Schritten von 4096.",
  "task": "Finde auf `SW-CORE` heraus, wer die Root von VLAN 10 ist. Mach `SW-CORE` zur Root für die VLANs 10 **und** 20, prüfe es, und speichere.",
  "key": "Die niedrigste Zahl gewinnt. Wählst du nicht, gewinnt der Älteste.",
  "linux": "`bridge link show` und `ip link set br0 type bridge priority 24576`.",
  "anatomy": [
   "wer ist der Chef?",
   "für dieses VLAN",
   "ich will es sein"
  ]
 },
 "n-lag": {
  "title": "Zwei Kabel, eine Leitung",
  "body": "Eines der beiden Kabel zu `SW-OLD` tut nichts, weil Spanning Tree es sperrt. Du hast zwei Leitungen bezahlt und benutzt eine. Bündelst du sie, sieht der Baum **eine** Leitung, hat nichts zu sperren, und beide tragen Verkehr.\n\nAuf jedem Port tritt `channel-group 1 mode active` der Gruppe 1 bei und spricht LACP. Die andere Seite ist schon vorbereitet und wartet. Dann zeigt `show etherchannel summary` die Wahrheit in kleinen Buchstaben: `SU` hinter dem Bündel heißt in Benutzung, `P` hinter einem Port heißt, dass er dazugehört, und ein kleines `s` heißt **ausgesperrt** (suspended): Dieser Port hat andere Einstellungen als die übrigen und steht draußen.",
  "task": "Bündle `Gi1/0/23` und `Gi1/0/24` auf `SW-CORE` mit LACP zur Gruppe 1. Beide müssen in `show etherchannel summary` den Buchstaben `P` haben. Speichere.",
  "key": "Gleiche Einstellungen auf allen Mitgliedern, oder einer bleibt draußen.",
  "linux": "Ein Bond mit `mode=802.3ad`.",
  "anatomy": [
   "das erste Kabel",
   "gehört zum Bündel 1",
   "und verhandelt mit LACP"
  ]
 },
 "n-voice": {
  "title": "Das Telefon und der Computer dahinter",
  "body": "Am Empfang ist ein Telefon mit dem Port `Gi1/0/9` verbunden, und der Computer steckt im Telefon. Im Moment leben beide in VLAN 10. Lädt jemand etwas Großes herunter, hört der Anrufer einen Roboter.\n\n`switchport voice vlan 40` gibt dem Telefon auf demselben Kabel sein eigenes Netzwerk. Der Computer bleibt in VLAN 10 und merkt nichts. VLAN 40 muss zuerst existieren, sonst hat das Telefon eine Spur, die nirgendwohin führt.\n\nWenn du schon da bist, sieh dir `show interfaces trunk` an. Auf den Trunks zu den anderen Geräten sind alle VLANs erlaubt, und das native VLAN ist 1. Das ist die Werkseinstellung, und im Kapitel über Angriffe wirst du sehen, warum sie keine gute ist.",
  "task": "Erstelle auf `SW-CORE` das VLAN 40 mit dem Namen `VOICE`. Gib dem Port `Gi1/0/9` das Voice-VLAN 40, und lass sein Daten-VLAN auf 10. Prüfe mit `show running-config interface Gi1/0/9`, und speichere.",
  "key": "Eine Dose, zwei Spuren.",
  "linux": "LLDP-MED sagt dem Telefon sein VLAN. `lldpcli` kann es anzeigen.",
  "anatomy": [
   "das VLAN muss existieren",
   "für den Computer, wie bisher",
   "für das Telefon, mit Etikett"
  ]
 },
 "n-mtu": {
  "title": "Kleine kommen durch, große verschwinden",
  "body": "Aus der Filiale kommt die Meldung: „Die Seite geht auf, und dann bleibt sie weiß.“ Der Ping klappt. DNS klappt. Kleines kommt durch, und Großes verschwindet. Wann immer du das hörst, denk an die **MTU**.\n\nDie Leitung zur Filiale läuft durch einen Tunnel. Ein Tunnel legt um jedes Paket seinen eigenen Umschlag, also bleibt weniger Platz für den Inhalt. Irgendwo passt ein Paket nicht mehr hinein.\n\nDu kannst es messen. `ping -f` verbietet, das Paket in Stücke zu schneiden, und `-l` setzt die Größe des Inhalts. Zähl 28 Byte für die beiden Header dazu, und du hast die Größe des Pakets: Ein Ping mit 1472 ist ein volles Paket von 1500. Geh so weit hinunter, bis es durchkommt.",
  "task": "Finde mit `ping -f -l` den größten Inhalt, der `BR2-WS07` noch erreicht. Schreib die MTU, die sich ergibt (Inhalt plus 28), in `C:\\Reports\\mtu.txt`.",
  "key": "Inhalt plus 28 ist das Paket.",
  "linux": "`ping -M do -s 1472 br2-ws07`",
  "anatomy": [
   "schneide es nicht in Stücke",
   "1472 Byte Inhalt, plus 28 sind 1500",
   "auf der anderen Seite des Tunnels"
  ]
 },
 "n3-check": {
  "title": "Wissenstest: Router und Switches",
  "q": [
   [
    "Ein Router hat Einträge für 10.0.0.0/8 (statisch) und 10.5.5.0/24 (OSPF). Wohin schickt er ein Paket für 10.5.5.9?",
    [
     "Zum nächsten Hop des /24",
     "Zum nächsten Hop des /8",
     "Abwechselnd zu beiden",
     "Zum Standardgateway"
    ],
    "Das längste Präfix wird vor dem Vertrauen gefragt."
   ],
   [
    "Dasselbe Netzwerk ist durch OSPF und durch eine statische Route bekannt. Welche kommt in die Tabelle?",
    [
     "Die statische Route",
     "Die OSPF-Route",
     "Alle beide",
     "Die neuere"
    ],
    "Administrative Distanz: statisch 1, OSPF 110."
   ],
   [
    "Welches Routingprotokoll verbindet Firmen mit ihren Anbietern?",
    [
     "BGP",
     "OSPF",
     "EIGRP",
     "RSTP"
    ],
    "Es hält das Internet zusammen."
   ],
   [
    "„Gateway of last resort is not set.“ Was ist die Folge?",
    [
     "Unbekannte Ziele werden nicht erreicht",
     "Der Router startet nach einer Weile neu",
     "Verbundene Netzwerke werden nicht erreicht",
     "OSPF spricht nicht mehr mit seinen Nachbarn"
    ],
    "Ohne Standardroute wird alles verworfen, was nicht in der Tabelle steht."
   ],
   [
    "Womit hält PAT die inneren Computer auseinander?",
    [
     "Mit der Portnummer",
     "Mit der MAC-Adresse",
     "Mit der VLAN-Nummer",
     "Mit dem TTL-Wert"
    ],
    "Eine Adresse und ein Notizbuch voller Ports."
   ],
   [
    "Zwei Router teilen sich die virtuelle Adresse, die alle Clients als Gateway benutzen. Wie heißt das?",
    [
     "Ein First Hop Redundancy Protocol",
     "Ein Spanning Tree Protocol",
     "Ein Router on a Stick",
     "Eine Link Aggregation Group"
    ],
    "HSRP und VRRP sind zwei davon."
   ],
   [
    "Ein Router hat einen Port zum Switch und muss zwischen fünf VLANs routen. Was konfigurierst du?",
    [
     "Subinterfaces mit 802.1Q-Tags",
     "Fünf statische Routen zu einem Port",
     "Ein Voice-VLAN auf dem Routerport",
     "Fünf virtuelle IP-Adressen mit HSRP"
    ],
    "Router on a Stick."
   ],
   [
    "PAT ist konfiguriert, die Zugriffsliste stimmt, aber es erscheint keine Übersetzung. Was wurde am WAHRSCHEINLICHSTEN vergessen?",
    [
     "Einen Port als innen oder außen zu markieren",
     "Jedem Client eine öffentliche Adresse zu geben",
     "Alle Clients im Büro neu zu starten",
     "Den Port 443 auf den Clients zu öffnen"
    ],
    "Ohne beide Seiten wird nichts übersetzt, und keine Meldung sagt es dir."
   ],
   [
    "Das native VLAN ist an den beiden Enden eines Trunks verschieden. Was geschieht?",
    [
     "Frames landen im falschen VLAN",
     "Der Trunk wird doppelt so langsam",
     "Der Switch verschlüsselt die Frames ohne Tag",
     "Alle VLANs bekommen eine neue Nummer"
    ],
    "Frames ohne Tag gehören auf jeder Seite zu einem anderen Netzwerk."
   ],
   [
    "Was ist ein SVI?",
    [
     "Die IP-Schnittstelle eines VLANs auf einem Switch",
     "Ein Kabel zwischen zwei virtuellen Switches",
     "Die Liste aller VLANs auf einem Switch",
     "Ein Port, der mehrere VLANs trägt"
    ],
    "Switch Virtual Interface, etwa interface vlan 99."
   ],
   [
    "Alle Switches haben die Standardpriorität. Welcher wird zur Root Bridge?",
    [
     "Der mit der niedrigsten MAC-Adresse",
     "Der mit der höchsten MAC-Adresse",
     "Der mit den meisten benutzten Ports",
     "Der, der zuletzt eingeschaltet wurde"
    ],
    "Und das ist meistens der älteste."
   ],
   [
    "Du willst, dass SW-CORE zur Root Bridge wird. Was änderst du?",
    [
     "Seine Bridge-Priorität senken",
     "Seine Bridge-Priorität erhöhen",
     "Sein natives VLAN senken",
     "Seine MTU auf 9000 erhöhen"
    ],
    "Der niedrigste Wert gewinnt."
   ],
   [
    "Zwischen zwei Switches liegen zwei Kabel, und nur eines trägt Daten. Du willst beide benutzen. Was tust du?",
    [
     "Sie mit LACP bündeln",
     "Spanning Tree abschalten",
     "Sie in zwei VLANs legen",
     "Beide auf Halbduplex stellen"
    ],
    "Ohne den Baum bekommst du eine Schleife. Mit einem Bündel gibt es nichts zu sperren."
   ],
   [
    "Ein Port eines Bündels zeigt den Zustand „suspended“. Was ist der WAHRSCHEINLICHSTE Grund?",
    [
     "Seine Einstellungen weichen von den anderen ab",
     "Sein Kabel ist länger als die anderen",
     "Das Bündel hat die volle Geschwindigkeit erreicht",
     "Der Port hat zu viel Strom"
    ],
    "Alle Mitglieder brauchen dieselben VLANs, dieselbe Geschwindigkeit und dasselbe Duplex."
   ],
   [
    "Telefon und Computer teilen sich eine Wanddose. Wie trennst du ihren Verkehr?",
    [
     "Mit einem Voice-VLAN auf dem Port",
     "Mit einem zweiten Standardgateway",
     "Mit Jumbo Frames auf dem Port",
     "Mit Port Address Translation"
    ],
    "Das Telefon versieht seine Frames mit einem Tag, und der Computer nicht."
   ],
   [
    "Der Ping zu einem Standort klappt, aber große Downloads bleiben hängen, und die Leitung ist ein VPN-Tunnel. Was vermutest du?",
    [
     "Die MTU",
     "Die TTL",
     "Den DNS-Cache",
     "Das native VLAN"
    ],
    "Der Tunnel braucht Platz für seinen eigenen Header."
   ],
   [
    "Was ist nötig, bevor du Jumbo Frames einschaltest?",
    [
     "Jedes Gerät auf dem Weg unterstützt sie",
     "Jeder Client hat eine öffentliche IP-Adresse",
     "Spanning Tree wird zuerst abgeschaltet",
     "Das Netzwerk hat nur ein einziges VLAN"
    ],
    "Eines, das es nicht kann, genügt."
   ],
   [
    "Welcher Standard schreibt die VLAN-Nummer in den Frame?",
    [
     "802.1Q",
     "802.1X",
     "802.11h",
     "802.3af"
    ],
    "Q für das Etikett, X für die Anmeldung am Port."
   ],
   [
    "Was bedeutet die Wildcard-Maske 0.0.0.255 in einer Zugriffsliste?",
    [
     "Die letzte Zahl darf beliebig sein",
     "Nur die letzte Zahl wird verglichen",
     "Die Liste gilt für eine Adresse",
     "Die Regel gilt 255 Sekunden lang"
    ],
    "Es ist eine umgestülpte Maske."
   ]
  ]
 }
};
