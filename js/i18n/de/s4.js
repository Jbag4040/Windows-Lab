/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s4, de. The fields are explained at fill() in js/i18n.js.
export default {
 "s4-layers": {
  "title": "Vom Kabel bis zum Namen",
  "body": "Ein Netzwerkfehler hat ein Stockwerk, auf dem er wohnt. Suchst du auf dem falschen, kannst du brillant sein und trotzdem nichts finden. Geh also von unten nach oben durch das Haus, und nimm nicht den Aufzug.\n\n- **Erdgeschoss: das Kabel und der Port.** Leuchtet das Licht? Ist der Port am Switch aktiviert und im richtigen VLAN? Stimmt das nicht, kann nichts darüber funktionieren.\n- **Erster Stock: die Adresse.** Hat der Rechner eine Adresse aus dem richtigen Netzwerk oder eine, die mit 169.254 beginnt? Lebt DHCP, und hat es noch Adressen übrig?\n- **Zweiter Stock: der Weg.** Gibt es ein Gateway? Führt der Pfad zum Ziel, **und führt er auch zurück**?\n- **Dritter Stock: die Tür.** Hört der Dienst zu, und lässt die Firewall dich herein?\n- **Oberster Stock: der Name.** Gibt das DNS die richtige Antwort, und glaubt der Client sie?\n\nDer Satz „führt er auch zurück“ verdient eine Extraminute, denn er ist der am häufigsten vergessene in der Netzwerktechnik. Jedes Gespräch braucht zwei Wege. Du kannst ein perfektes Paket an einen Server schicken, und der Server kann es empfangen, beantworten und seine Antwort ins Leere schicken, weil **seine** Route zu dir falsch ist. Von deiner Seite sieht das genau aus wie ein toter Server. Wenn ein Rechner aus dem einen Netzwerk erreichbar ist und aus dem anderen nicht, sieh dir die Routen des **Ziels** an.\n\nIn diesem Kapitel arbeitest du auf allen fünf Stockwerken, und zwar aus der Ferne. Das hat eine Folge, die du auf einen Zettel schreiben und an deinen Monitor kleben solltest: **Säge nicht den Ast ab, auf dem du sitzt.** Wenn du die Adresse, die Route, die Firewall oder den Switch-Port änderst, über den du verbunden bist, und dabei einen Fehler machst, ist die einzige Reparatur ein Auto. Also: vorher testen, eine Sache ändern und einen Weg zurück haben, der ohne dich funktioniert."
 },
 "s4-records": {
  "title": "Ins Telefonbuch schreiben",
  "body": "Der DNS-Server läuft auf den Domänencontrollern, und du verwaltest ihn mit Cmdlets, in denen `DnsServer` steckt. Weil du nicht auf dem Server bist, nenne ihn jedes Mal: `-ComputerName DC01`. `Get-DnsServerResourceRecord -ZoneName harborpine.example` listet die Einträge unserer Zone auf.\n\nNimm einen **A**-Eintrag für einen Rechner (Name zu Adresse) und einen **CNAME** für einen Dienst (Name zu Name). Der Unterschied zahlt sich am Tag eines Umzugs aus. Kennen alle Benutzer `reports.harborpine.example`, einen CNAME, der auf WEB01 zeigt, dann änderst du eine Zeile, wenn der Dienst umzieht. Kennen sie alle den Namen des Servers, änderst du zweihundert Computer. Gib Diensten eigene Namen, und behalte die Namen der Rechner für dich.",
  "task": "Füge einen A-Eintrag `scale01` mit der Adresse `10.22.10.70` hinzu und einen CNAME `reports`, der auf `WEB01.harborpine.example` zeigt. Beweise dann beide mit `Resolve-DnsName`.",
  "key": "Rechner bekommen einen A-Eintrag. Dienste bekommen einen CNAME, damit sie umziehen können.",
  "linux": "Du würdest eine Zonendatei für BIND bearbeiten und die Seriennummer erhöhen. Hier erledigt der Server beides.",
  "anatomy": [
   "ein zusätzlicher Name",
   "reports.harborpine.example",
   "meint in Wahrheit diesen Rechner",
   "in dieser Zone, auf diesem Server"
  ]
 },
 "s4-move": {
  "title": "Eine Adresse umziehen, ohne Tränen",
  "body": "`PRN01` ist letzte Nacht auf die neue Adresse `10.20.0.51` umgezogen. Das DNS sagt immer noch `.50`, also kann niemand drucken. Den Eintrag zu korrigieren ist die leichte Hälfte: den alten entfernen, den neuen hinzufügen.\n\nDie andere Hälfte sind die Clients. Sie merken sich die alte Antwort, bis ihre **Lebensdauer** (TTL) abgelaufen ist, hier 20 Minuten. Für einen ungeduldigen Benutzer leerst du den Zwischenspeicher aus der Ferne: `Invoke-Command WS-033 { Clear-DnsClientCache }`. Für die ganze Firma plant ein Profi voraus. Am Tag vor dem Umzug setzt man die TTL des Eintrags auf fünf Minuten. Am Tag selbst vergisst die ganze Welt schnell. Danach setzt man sie zurück.",
  "task": "Ersetze den A-Eintrag von `PRN01` im DNS: `10.20.0.51` statt `10.20.0.50`. Leere den DNS-Zwischenspeicher auf `WS-033`, und beweise, dass `WS-033` jetzt `PRN01` erreicht.",
  "key": "Senke die TTL am Tag davor. Dann vergisst die Welt rechtzeitig.",
  "linux": "`dig +noall +answer prn01` zeigt die verbleibende TTL, die beim Zusehen herunterzählt.",
  "anatomy": [
   "lösche",
   "den A-Eintrag dieses Rechners",
   "aus unserer Zone",
   "auf diesem Server, ohne Rückfrage"
  ]
 },
 "s4-dhcp": {
  "title": "Wer wohnt unter welcher Adresse?",
  "body": "Der DHCP-Server auf `DC01` hat für jedes Client-Netzwerk einen **Bereich** (scope): eine Spanne von Adressen, eine Maske, ein Gateway und eine Mietdauer. `Get-DhcpServerv4Scope -ComputerName DC01` listet sie auf, `Get-DhcpServerv4Lease` zeigt, welcher Rechner welche Adresse hat, und `Get-DhcpServerv4ScopeStatistics`, wie voll sie sind.\n\nManche Geräte brauchen jeden Tag dieselbe Adresse, ein Drucker zum Beispiel. Du kannst sie in das Gerät eintippen, und dann lebt dieses Wissen in einem grauen Kasten im Lager. Oder du machst eine **Reservierung**: Das Gerät fragt wie üblich per DHCP, und der Server erkennt seine MAC-Adresse und gibt ihm immer dieselbe Antwort. Dann ist der Plan an einem Ort, und dieser Ort hat eine Sicherung.",
  "task": "Liste die Bereiche und die Leases des Lagers (`10.22.10.0`) auf. Der Etikettendrucker `PRT-BR2` hat die MAC-Adresse `3c-2a-f4-22-60-01`: Reserviere `10.22.10.60` für ihn, mit dem Namen `PRT-BR2`.",
  "key": "Eine Reservierung ist eine feste Adresse, die jemand wiederfinden kann.",
  "linux": "`host prt-br2 { hardware ethernet ...; fixed-address ...; }` in `dhcpd.conf`.",
  "anatomy": [
   "gib immer dieselbe Adresse",
   "im Bereich des Lagers",
   "diese hier",
   "dem Gerät mit dieser MAC-Adresse"
  ]
 },
 "s4-switch": {
  "title": "Sprich mit dem Switch",
  "body": "Der Switch im Lager kennt kein PowerShell. Er spricht die Sprache, die die meisten Netzwerkgeräte sprechen, und du erreichst ihn mit SSH: `ssh netadmin@SW-BR2`. Der Prompt endet mit `#`. Du kannst jedes Wort kürzen, solange es eindeutig bleibt, `sh int status` heißt also `show interfaces status`.\n\nVier Fragen bringen dich weit. `show interfaces status` listet die Ports auf: verbunden oder nicht, und in welchem VLAN. `show mac address-table` zeigt, welche MAC-Adresse an welchem Port gesehen wurde, und so findest du, **wo** ein Rechner eingesteckt ist. `show vlan brief` listet die virtuellen Netzwerke auf. `show running-config interface Gi1/0/7` zeigt, wie ein Port konfiguriert ist. Mit einem `|` und `include` filterst du: `show mac address-table | include 0a67`. Mit `exit` gehst du wieder.",
  "task": "Finde von `ADM01` aus die MAC-Adresse von `BR2-WS07` heraus (sein Lease auf dem DHCP-Server kennt sie). Verbinde dich dann mit `SW-BR2`, finde den Port mit dieser MAC-Adresse, und sieh dir den Status der Ports an. Verlasse den Switch, und schreibe den Port (zum Beispiel `Gi1/0/5`) in `C:\\Reports\\port.txt`.",
  "key": "Von der MAC-Adresse zum Port: Der Switch weiß, wo die Dinge wirklich sind.",
  "linux": "Auch hier bist du nicht auf Linux. Viele Switches haben es allerdings innen drin und verstecken es gut.",
  "anatomy": [
   "verbinde dich mit dem Switch",
   "führe einen Befehl aus und komm zurück"
  ]
 },
 "s4-vlan": {
  "title": "Einen Port ändern",
  "body": "Um am Switch etwas zu ändern, gehst du zwei Stufen hinunter. `configure terminal` öffnet den Konfigurationsmodus, und der Prompt wird zu `(config)#`. `interface Gi1/0/15` wählt einen Port aus, und der Prompt wird zu `(config-if)#`. Jetzt legt `switchport access vlan 20` den Port in das VLAN für Drucker und Geräte. `shutdown` schaltet einen Port aus, `no shutdown` schaltet ihn wieder ein.\n\n`end` bringt dich zurück. Und nun der Teil, den jeder einmal im Leben vergisst: Die Änderung lebt nur im Arbeitsspeicher des Switches. Sie funktioniert tadellos bis zum nächsten Stromausfall, und dann kommt die alte Konfiguration zurück, an einem Tag, an dem sich niemand an deine erinnert. **`write memory` speichert sie.** Andererseits kann dir diese Vergesslichkeit helfen. Hast du dich mit einer ungespeicherten Änderung ausgesperrt, zieht jemand den Stecker, und alles ist wie vorher.",
  "task": "Eine neue Waage hängt am Port `Gi1/0/15` von `SW-BR2`. Lege diesen Port in VLAN 20, prüfe es mit `show running-config interface Gi1/0/15`, und speichere die Konfiguration.",
  "key": "Kein write memory, keine Erinnerung.",
  "linux": "Laufende und gespeicherte Konfiguration sind zwei Dinge, wie bei `iptables` und `iptables-save`.",
  "anatomy": [
   "ich will etwas ändern",
   "an diesem Port",
   "er gehört jetzt zu VLAN 20",
   "fertig",
   "und merk es dir"
  ]
 },
 "s4-route": {
  "title": "Der Weg zurück",
  "body": "Das Lager erreicht den Dateiserver nicht, die Zentrale aber schon. Von `BR2-WS07` aus sieht `FS01` tot aus. Von deinem Schreibtisch aus ist alles gut. Du erinnerst dich an die erste Seite dieses Kapitels: Wenn es davon abhängt, **von wo aus du fragst**, sieh dir die Routen des Ziels an.\n\n`Invoke-Command FS01 { Get-NetRoute }` zeigt seine Tabelle. Die Zeile `0.0.0.0/0` schickt alles Unbekannte an das Gateway `10.20.0.1`, und das wäre auch für das Lager richtig. Aber eine genauere Route gewinnt immer, und jemand hat eine hinzugefügt. `Remove-NetRoute` löscht sie. Eine dauerhafte Route ist ein Klebezettel an einem Server: einen Tag lang nützlich und jahrelang vergessen.",
  "task": "Zeige das Problem: Teste Port 445 von `FS01` **von** `BR2-WS07` aus. Sieh dir die Routen von `FS01` an, entferne die falsche für das Lager, und teste noch einmal von `BR2-WS07` aus.",
  "key": "Von hier erreichbar, von dort nicht? Das Ziel kennt den Weg zurück nicht.",
  "linux": "`ip route get 10.22.10.107` würde dir sofort sagen, welche Route gewinnt.",
  "anatomy": [
   "lösche eine Route",
   "für dieses Ziel",
   "ohne Rückfrage, weil dort drüben niemand antworten kann"
  ]
 },
 "s4-capture": {
  "title": "Sieh dir die Pakete selbst an",
  "body": "Wenn zwei Leute das Gegenteil sagen („wir schicken es“, „wir bekommen nichts“), hörst du auf zu fragen und siehst dir die Leitung an. Windows hat einen Paketrekorder eingebaut: `pktmon`. Du setzt einen Filter, damit du nicht die ganze Welt aufzeichnest, dann `pktmon start --capture`, wartest auf das Problem, `pktmon stop`, und machst mit `pktmon etl2txt` Text aus der Aufzeichnung. Mit `etl2pcap` bekommst du eine Datei für Wireshark.\n\nDu musst nur ein einziges Muster erkennen: den **Handshake**, der jede TCP-Verbindung eröffnet. Der Client schickt `S` (SYN: Darf ich?). Der Server antwortet `S.` (SYN-ACK: Ja, du darfst). Der Client bestätigt mit `.` (ACK). Siehst du das Erste und dann immer wieder dasselbe Erste, kam die Frage an, und **niemand hat geantwortet**. Dann ist das Netzwerk unschuldig, und der Server oder seine Firewall schweigt.",
  "task": "Das Lager kann das Portal nicht öffnen. Zeichne auf `WEB01` mit `pktmon` Port 443 auf, und wandle die Aufzeichnung in `C:\\Windows\\Temp\\cap.txt` um. Lies sie: Wessen Frage bekommt keine Antwort? Finde die verantwortliche Firewallregel auf `WEB01`, und entferne sie.",
  "key": "S, S-Punkt, Punkt: ein Gespräch. S, S, S: Jemand klopft, und niemand macht auf.",
  "linux": "`tcpdump -ni eth0 port 443`. Die Flags sehen gleich aus, weil die Pakete dieselben sind.",
  "anatomy": [
   "nur Port 443",
   "aufzeichnen",
   "genug",
   "und mach es lesbar"
  ]
 },
 "s4-vpn": {
  "title": "Das Büro zu Hause: VPN",
  "body": "Ein VPN ist ein Tunnel von einem Computer draußen in das Firmennetzwerk. Windows hat einen Client eingebaut, und `Add-VpnConnection` richtet ihn mit einer Zeile ein, du musst also nicht am Telefon elf Klicks erklären. `-TunnelType Ikev2` ist die moderne Wahl. Meide PPTP, das seit Jahren gebrochen ist.\n\nDie wichtige Entscheidung heißt **Split-Tunneling**. Ohne es geht alles durch die Firma, auch der Film, den jemand abends schaut. Mit `-SplitTunneling` geht nur der Verkehr für die Firma durch den Tunnel, und du musst sagen, welcher das ist: `Add-VpnConnectionRoute -DestinationPrefix 10.20.0.0/16`. Das spart Bandbreite, und es bedeutet, dass der Computer gleichzeitig mit der Firma und mit dem offenen Internet verbunden ist. Das ist eine Frage für deine Sicherheitskollegen und keine Frage der Bequemlichkeit.",
  "task": "Erstelle die VPN-Verbindung `Harborpine` zu `vpn.harborpine.example` mit IKEv2 und Split-Tunneling. Füge Routen für `10.20.0.0/16` und `10.22.0.0/16` hinzu, und zeige die Verbindung an.",
  "key": "Split-Tunnel: Nur die Firma geht durch die Firma. Entscheide es zusammen mit der Sicherheit.",
  "linux": "Die Routen sind das, was bei WireGuard `AllowedIPs` ist.",
  "anatomy": [
   "eine neue Verbindung",
   "zu diesem Server",
   "mit diesem Protokoll",
   "und nur für Firmenverkehr"
  ]
 },
 "s4-safe": {
  "title": "Das Netzwerk ändern, ohne Rettungswagen",
  "body": "Ein alter DNS-Server, `10.20.0.12`, wurde abgeschaltet, aber einige Server fragen ihn immer noch zuerst. Jede Frage wartet dann auf eine Antwort, die nie kommt, auf diesen Servern ist also alles langsam, ohne sichtbaren Grund. Du musst sie alle finden und korrigieren, aus der Ferne.\n\nDie Reihenfolge einer sicheren Änderung: **Erst alle fragen**, ohne etwas zu ändern. Die alten Werte sichern. **Einen** Rechner ändern und testen. Dann den Rest. Weil es bei der Einstellung um DNS geht und nicht um die Adresse, verlierst du die Verbindung nicht. Musst du je die Adresse oder die Firewall eines entfernten Rechners ändern, lege dort zuerst eine geplante Aufgabe an, die in zehn Minuten den alten Zustand wiederherstellt, und lösche die Aufgabe, wenn alles funktioniert. Funktioniert es nicht, trinkst du einen Kaffee und wartest.",
  "task": "Frage `DC01`, `DC02`, `FS01`, `WEB01` und `PRN01` nach ihren DNS-Servern. Speichere das Ergebnis in `C:\\Reports\\dns-before.txt`. Korrigiere nur die Rechner, die noch `10.20.0.12` benutzen: Sie sollen `10.20.0.10` und `10.20.0.11` benutzen.",
  "key": "Plane vor einer riskanten Änderung aus der Ferne ihre Rücknahme ein.",
  "linux": "Der Trick mit der Aufgabe ist das alte `at now + 10 minutes` mit `iptables-restore`.",
  "anatomy": [
   "frage sie alle",
   "wen fragt ihr nach Namen?",
   ""
  ]
 },
 "s4-cable": {
  "title": "Das Kabel, das funktionierte, meistens",
  "body": "In einem Lager war ein Computer langsam. Nicht kaputt, langsam. Seiten gingen auf, aber Kopieren dauerte ewig. Neuer Computer: dasselbe. Neuer Benutzer: dasselbe. Nach zwei Wochen fragte jemand den Switch, und der Switch hatte es die ganze Zeit gewusst: vierzigtausend beschädigte Pakete an Port 7, und jede Minute mehr.\n\nEin Gabelstapler war über das Kabel gefahren. Nicht hindurch, das wäre einfach gewesen. Es war nur gequetscht. Die meisten Pakete kamen durch. Manche kamen mit einem umgefallenen Bit an, und der Empfänger warf sie weg und verlangte sie noch einmal. Und noch einmal.\n\nEine Verbindung hat mehr Zustände als *an* und *aus*. Deshalb sagt das Licht an der Buchse so wenig. Es ist grün, wenn am anderen Ende etwas ist. Es sagt nichts darüber, wie gut sich die beiden verstehen.\n\nDer Switch zählt mit. `show interfaces Gi1/0/7` zeigt eine Zeile mit `input errors` und `CRC`. Null ist gut. Eine kleine alte Zahl, die nicht wächst, ist Geschichte. Eine Zahl, die wächst, während du hinsiehst, ist ein Kabel, ein Stecker oder ein Port, in dieser Reihenfolge der Wahrscheinlichkeit.\n\nDas Großartige daran: Du siehst es von deinem Schreibtisch aus, zwei Stunden entfernt. Und dann kannst du einen Satz sagen, der die Leute immer beeindruckt: „Bitte tauschen Sie das blaue Kabel hinter dem dritten Schreibtisch aus. Es ist gequetscht worden.“"
 },
 "s4-errors": {
  "title": "Was der Switch gezählt hat",
  "body": "Du hast gerade die Geschichte vom Gabelstapler gelesen. Hier ist der Befehl dazu. Auf dem Switch zeigt `show interfaces`, gefolgt vom Port, dessen Tagebuch: aktiv oder nicht, Geschwindigkeit, Duplex und die Zeile mit den Fehlern.\n\nAchte auf drei Dinge. **Geschwindigkeit**: Ein Port, der mit 100 statt mit 1000 läuft, hat oft ein Kabel, in dem eines der vier Adernpaare gebrochen ist. **Duplex**: Da sollte full stehen. **Fehler**: `CRC` heißt, dass Pakete beschädigt ankommen.\n\nEine Zahl allein sagt wenig, weil du nicht weißt, seit wann sie sammelt. Schau zweimal hin, mit einer Minute dazwischen, oder vergleiche mit dem Nachbarport.",
  "task": "In der Filiale ist einer der beiden Computer langsam. Sieh dir die Ports `Gi1/0/3` und `Gi1/0/7` von `SW-BR2` an, und schreibe den **Namen des Computers** mit dem beschädigten Kabel in `C:\\Reports\\cable.txt`.",
  "key": "Grünes Licht heißt verbunden. Der CRC-Zähler sagt dir, wie gut.",
  "linux": "`ip -s link` zeigt dieselben Zähler für eine eigene Karte.",
  "anatomy": [
   "an den Switch",
   "alles über diesen Port"
  ]
 },
 "s4-options": {
  "title": "Mehr als eine Adresse",
  "body": "Ein DHCP-Server verteilt mehr als Adressen. Mit jeder Adresse schickt er eine kleine Liste von **Optionen**: Nummer 3 ist der Weg nach draußen (das Gateway), Nummer 6 sind die DNS-Server, Nummer 15 ist der Name der Domäne. Ist daran etwas falsch, ist es für alle falsch, und das ist auch die gute Nachricht: Du reparierst es für alle an einer Stelle.\n\nOptionen kann man für den ganzen Server oder für einen Bereich setzen, und die nähere gewinnt. Wenn du etwas änderst, merken die Computer es nicht sofort. Sie fragen wieder, wenn die Hälfte ihrer Lease um ist, nach einem Neustart oder wenn du es ihnen mit `ipconfig /renew` sagst.\n\nEin klassischer Fehler ist ein einzelner DNS-Server. Alles funktioniert, jahrelang, bis dieser eine Server seine Updates bekommt.",
  "task": "Vergleiche die Optionen der beiden Bereiche. Die Filiale (`10.22.10.0`) bekommt nur einen DNS-Server. Gib ihr beide, `10.20.0.10` und `10.20.0.11`, lass `BR2-WS03` seine Adresse erneuern, und prüfe dort das Ergebnis.",
  "key": "Für alle in einem Gebäude falsch: Sieh dir die Optionen des Bereichs an.",
  "linux": "Die Zeile `option domain-name-servers` in `dhcpd.conf`.",
  "anatomy": [
   "ändere, was mitgeschickt wird",
   "in diesem Bereich",
   "beide Server",
   "auf diesem DHCP-Server"
  ]
 },
 "s4-sc-vanished": {
  "title": "Szenario: Der verschwundene Computer",
  "body": "`BR2-WS07` ist seit 07:40 Uhr offline. Tomas hat das Kabel geprüft und den Computer zweimal neu gestartet. Der Computer daneben, `BR2-WS03`, funktioniert. Die Leitung zum Lager ist also in Ordnung, und der Switch lebt.\n\nJemand hat heute Morgen am Switch gearbeitet, um einen neuen Drucker anzuschließen. Den Computer erreichst du nicht, aber das Ding, in dem er steckt, erreichst du.",
  "key": "Wenn du den Rechner nicht erreichst, frag den Switch, in dem er steckt.",
  "hint": "Vergleiche die Ports der beiden Computer. Ein Wort ist anders, und es ist eine Zahl.",
  "goals": [
   "Zeige, dass `BR2-WS07` nicht antwortet, `BR2-WS03` aber schon.",
   "Finde auf `SW-BR2` heraus, was am Port dieses Computers nicht stimmt, und korrigiere es.",
   "Speichere die Konfiguration des Switches.",
   "Beweise, dass `BR2-WS07` wieder da ist."
  ]
 },
 "s4-sc-full": {
  "title": "Szenario: Keine Zimmer mehr frei",
  "body": "Lucia ruft vom Handy an: `BR2-WS03` hat seit heute Morgen kein Netzwerk. Sie liest dir die Adresse vom Bildschirm vor: `169.254.22.103`. Du weißt, was das heißt. Er hat gefragt, und niemand hat ihm eine Adresse gegeben.\n\nAber der DHCP-Server läuft, und `BR2-WS07` im selben Raum geht es gut. Im Hintergrund hörst du, wie jemand Kartons auspackt. „Ach, die? Die neuen Handscanner. Fünfzig Stück. Die laden gerade.“",
  "key": "DHCP lebt, und der Client hat 169.254: Zähl die freien Adressen.",
  "hint": "Einundfünfzig Adressen, fünfzig neue Scanner und zwei Computer. Rechne.",
  "goals": [
   "Prüfe, wie voll der Bereich des Lagers ist.",
   "Schaffe Platz: Erweitere den Bereich `10.22.10.0` bis `10.22.10.200` (der Drucker auf `.60` liegt außerhalb).",
   "`BR2-WS03` bekommt wieder eine Adresse. Er fragt von selbst alle paar Sekunden weiter.",
   "Erreiche ihn von hier aus, um es zu beweisen."
  ]
 },
 "s4-sc-labels": {
  "title": "Szenario: Der Switch ohne Namen",
  "body": "Die Beschreibungen auf dem Switch `SW-BR2` sind verloren gegangen. Wenn das nächste Mal jemand fragt: „An welchem Port hängt der Etikettendrucker?“, wird es niemand wissen. Du hast eine halbe Stunde Ruhe. Nutze sie.\n\nIn der Filiale gibt es zwei Computer, `BR2-WS03` und `BR2-WS07`, und den Etikettendrucker `PRT-BR2` mit der Adresse `10.22.10.60`. Der DHCP-Server kennt die MAC-Adressen der Computer, und der Switch weiß, an welchem Port sie sind. Der Drucker hängt am dritten benutzten Port. Lass den Uplink in Ruhe.",
  "key": "Benenne die Ports an einem ruhigen Tag. Am lauten wirst du es brauchen.",
  "hint": "Vergleiche das Ende der MAC-Adressen in den beiden Listen.",
  "goals": [
   "Port `Gi1/0/3` trägt die Beschreibung des Geräts, das dort eingesteckt ist.",
   "Port `Gi1/0/7` ebenso.",
   "Der Port des Etikettendruckers sagt, dass es der Drucker ist.",
   "Die Konfiguration ist gespeichert, und nichts wurde abgeschaltet."
  ]
 },
 "s4-check": {
  "title": "Wissenstest: Netzwerkdienste",
  "q": [
   [
    "Ein Server ist aus der Zentrale erreichbar, aus der Filiale aber nicht. Was prüfst du auf dem Server?",
    [
     "Seine Routen und sein Gateway, denn der Weg zurück könnte falsch sein",
     "Seinen Prozessor",
     "Seinen DNS-Namen",
     "Seine Lizenz"
    ],
    "Dein Paket kommt an, aber die Antwort geht den falschen Weg."
   ],
   [
    "Warum gibst du einem Dienst einen CNAME, statt den Namen des Servers zu benutzen?",
    [
     "Der Dienst kann umziehen, ohne dass sich an den Clients etwas ändert",
     "Ein CNAME ist schneller",
     "Ein CNAME ist verschlüsselt",
     "A-Einträge sind veraltet"
    ],
    "Du änderst einen Eintrag, und alle folgen."
   ],
   [
    "Du hast einen Port an einem Switch geändert, und nach einem Stromausfall ist der alte Zustand zurück. Was fehlte?",
    [
     "`write memory`",
     "`no shutdown`",
     "`enable`",
     "`show running-config`"
    ],
    "Ohne ihn lebt die Änderung nur in der laufenden Konfiguration."
   ],
   [
    "Eine Aufzeichnung zeigt SYN, SYN, SYN vom Client und nichts vom Server. Was heißt das?",
    [
     "Die Frage kommt an, aber der Server oder seine Firewall antwortet nicht",
     "Das Kabel des Clients ist kaputt",
     "Die Verbindung steht",
     "Das DNS ist falsch"
    ],
    "Du zeichnest auf dem Server auf, das Netzwerk hat die Pakete also geliefert."
   ],
   [
    "Was tust du am Tag, bevor du einen Server auf eine neue Adresse umziehst?",
    [
     "Die TTL seines DNS-Eintrags senken",
     "Seinen DNS-Eintrag löschen",
     "Den DNS-Server neu starten",
     "Den Namen kürzen"
    ],
    "Dann vergessen die Clients die alte Adresse binnen Minuten."
   ],
   [
    "Wie findest du heraus, in welchem Port eines Switches ein Computer steckt?",
    [
     "Seine MAC-Adresse in `show mac address-table` suchen",
     "Den Switch anpingen",
     "Das Ereignisprotokoll lesen",
     "Im DNS nachsehen"
    ],
    "Der Switch lernt, an welchem Port er jede MAC-Adresse gesehen hat."
   ],
   [
    "Was ist der Vorteil einer DHCP-Reservierung gegenüber einer Adresse, die man ins Gerät tippt?",
    [
     "Der Plan bleibt an einem Ort, auf dem Server",
     "Sie ist schneller",
     "Sie funktioniert ohne Netzwerk",
     "Das Gerät braucht keine MAC-Adresse"
    ],
    "Niemand muss zum Gerät laufen, um sie herauszufinden oder zu ändern."
   ],
   [
    "Das Licht am Port ist grün, aber die Verbindung ist sehr langsam. Was siehst du dir am Switch an?",
    [
     "Den Zähler für CRC-Fehler an diesem Port",
     "Den Namen des Switches",
     "Die Anzahl der VLANs",
     "Das Datum"
    ],
    "Grün heißt nur, dass etwas verbunden ist. Der Zähler zeigt, wie gut."
   ],
   [
    "Alle Computer eines Gebäudes bekommen das falsche Gateway. Wo reparierst du es?",
    [
     "In den Optionen des DHCP-Bereichs",
     "Auf jedem Computer",
     "In der hosts-Datei",
     "In Active Directory"
    ],
    "Was alle von einer Stelle bekommen, wird an einer Stelle repariert."
   ],
   [
    "Du hast eine DHCP-Option geändert. Wann merkt ein Computer es?",
    [
     "Wenn er seine Lease erneuert, oder nach `ipconfig /renew`",
     "Sofort",
     "Nie",
     "Nach einer Neuinstallation"
    ],
    "Er fragt wieder, wenn die Hälfte der Lease um ist oder wenn du es ihm sagst."
   ]
  ]
 }
};
