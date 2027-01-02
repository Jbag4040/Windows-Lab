/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n2, de. The fields are explained at fill() in js/i18n.js.
export default {
 "n-ports": {
  "title": "Türen mit Nummern",
  "body": "Eine IP-Adresse führt dich zum Gebäude. Der **Port** sagt dir, an welche Tür du klopfen musst. Einige davon hast du im Netzwerkkapitel gelernt. Die Prüfung will die vollständige Liste, und nach einem Jahr im Beruf kennst du sie ohnehin. Ordnen wir sie also danach, wozu sie da sind.\n\n**Dateien**: FTP 20 und 21, offen und alt. **SFTP** 22, dieselbe Idee innerhalb von SSH. **TFTP** 69, winzig und ohne Kennwort, von Switches und Telefonen benutzt, um ihre Software zu holen. **SMB** 445, die freigegebenen Ordner von Windows.\n\n**Mit einer Maschine sprechen**: SSH 22. **Telnet** 23, dasselbe ohne Verschlüsselung, also nie wieder. **RDP** 3389, der Windows-Desktop.\n\n**E-Mail und Web**: SMTP 25 zwischen Mailservern. **SMTPS** 587, E-Mail mit Verschlüsselung. HTTP 80 und HTTPS 443.\n\n**Der Haushalt**: DNS 53. DHCP 67 (der Server) und 68 (der Client). **NTP** 123, die Uhrzeit. **SNMP** 161 für Fragen und 162 für die Alarme, die ein Gerät von selbst schickt. **Syslog** 514, die Meldungen der Netzwerkgeräte. LDAP 389 und, verschlüsselt, **LDAPS** 636.\n\n**Der Rest**: Microsoft SQL Server 1433. **SIP** 5060, und verschlüsselt 5061: Es lässt das Telefon klingeln.\n\nEin ehrliches Wort zu 587: Die Liste von CompTIA nennt es SMTPS. Im Alltag beginnt 587 ohne Verschlüsselung und wechselt dann dazu (STARTTLS), und 465 ist vom ersten Byte an verschlüsselt. Für die Prüfung lernst du 587.\n\n## Wie es reist\n\n**TCP** gibt zuerst die Hand, zählt alles und schickt noch einmal, was verloren ging. Web, E-Mail, Dateien. **UDP** wirft die Pakete und sieht nicht zurück. Gespräche, Video, DNS, Uhrzeit. **ICMP** hat gar keine Ports: Es befördert die Meldungen des Netzwerks selbst, zum Beispiel den Ping. **GRE** ist ein Tunnel, der ein Paket in ein anderes packt, ohne Verschlüsselung. **IPsec** ist die Verschlüsselung dazu. Es hat drei Teile: **IKE** handelt die Schlüssel aus, **ESP** verschlüsselt den Inhalt, und **AH** beweist nur, dass niemand etwas geändert hat.\n\n## An wen?\n\n- **Unicast**: an einen. Fast alles.\n- **Broadcast**: an alle in diesem Netzwerk. „Wer hat diese Adresse?“ IPv6 kommt ohne ihn aus.\n- **Multicast**: an alle, die darum gebeten haben, etwa ein Video für vierzig Bildschirme.\n- **Anycast**: an den nächsten von vielen, die dieselbe Adresse teilen. Fragst du 8.8.8.8, antwortet eine Maschine in deiner Gegend der Welt."
 },
 "n-ports-match": {
  "title": "Welche Nummer steht an der Tür?",
  "body": "Ohne nachzuschlagen. Hier darfst du danebenliegen. Besser hier als dort.",
  "key": "Fragen auf 161, schreien auf 162.",
  "ask": "Port",
  "rows": [
   [
    "LDAP mit Verschlüsselung",
    "636"
   ],
   [
    "Ein Gerät schickt einen Alarm über SNMP",
    "162"
   ],
   [
    "Ein Switch schreibt seine Meldungen an einen Protokollserver",
    "514"
   ],
   [
    "Die Uhr fragt nach der Zeit",
    "123"
   ],
   [
    "Das Telefon möchte klingeln",
    "5060"
   ],
   [
    "Microsoft SQL Server",
    "1433"
   ],
   [
    "Ein Telefon holt seine Software ohne Kennwort",
    "69"
   ],
   [
    "E-Mail wird mit Verschlüsselung übergeben",
    "587"
   ],
   [
    "Dateien reisen innerhalb von SSH",
    "22"
   ]
  ]
 },
 "n-nmap": {
  "title": "Klopf an jede Tür",
  "body": "Welche Türen hat ein Gerät offen? Du kannst mit `Test-NetConnection` eine nach der anderen fragen, oder jemanden schicken, der an alle klopft: **Nmap**. Es ist kein Teil von Windows, aber auf `ADM01` ist es installiert. `nmap 10.20.10.60` probiert die üblichen Ports.\n\nDie Antwort hat drei Wörter. **open**: Da wohnt jemand. **closed**: Das Gerät antwortet, dass niemand zu Hause ist. **filtered**: gar keine Antwort, also steht da eine Firewall, die die Frage verschluckt.\n\n**Scanne nur, was dir gehört.** Für die andere Seite sieht ein Scan genau aus wie die erste Stunde eines Angriffs, weil er das ist. In deiner eigenen Firma sagst du den Leuten mit der Alarmanlage Bescheid, bevor du anfängst.",
  "task": "Der Drucker `PRT-HQ` sollte nur auf 80 und 9100 lauschen. Scanne ihn von `ADM01` aus, finde die Tür, die dort nicht offen sein dürfte, und schreib ihre Nummer in `C:\\Reports\\door.txt`.",
  "key": "Open, closed, filtered: ja, nein und Schweigen.",
  "linux": "Dasselbe Werkzeug mit denselben Optionen. Dort wurde es geboren.",
  "anatomy": [
   "klopfen",
   "nur an diese Türen",
   "dieses Geräts"
  ]
 },
 "n-cables": {
  "title": "Kupfer, Glas und Luft",
  "body": "Jeder schöne Plan endet an einem Stecker, der nicht passt. Diese Seite ist die, die du auf einer Leiter brauchen wirst.\n\n## Kupfer\n\nEthernet ist der Standard **802.3**, und sein übliches Kabel ist **Twisted Pair**: acht dünne Drähte, gegen Störungen verdrillt, mit einem **RJ45**-Stecker. Der kleine von alten Telefonen ist **RJ11**. Kategorie 5e trägt 1 Gigabit. Kategorie 6 trägt 10 Gigabit bis etwa 55 Meter, und **6a** über die vollen **100 Meter**. Kategorie 8 schafft 40 Gigabit, aber nur 30 Meter, innerhalb eines Rechenzentrums.\n\n**Koaxialkabel** hat einen dicken Draht in der Mitte und eine Abschirmung darum. Es ist das Kabel des Fernsehens, mit einem geschraubten **F-Stecker** oder einem **BNC**-Stecker zum Drehen, den du an alten Kameras findest. **Twinaxialkabel** hat zwei Drähte in der Mitte. Als **DAC** (Direct Attach Copper) kommt es mit einem festen Modul an jedem Ende, verbindet zwei Geräte in benachbarten Racks und kostet wenig.\n\nIm Raum über der Decke, in dem die Luft umläuft, dem **Plenum**, würde ein brennendes Kabel seinen Rauch in jedes Zimmer schicken. Dort brauchst du Kabel **mit Plenum-Zulassung**. Es kostet mehr, und der Brandschutzprüfer fragt danach. Überall sonst genügt Non-Plenum.\n\n## Glas\n\n**Singlemode**-Faser hat einen sehr dünnen Kern, benutzt einen Laser und reicht viele Kilometer weit. Der Mantel ist meistens gelb. **Multimode** hat einen dickeren Kern, billigeres Licht und reicht ein paar hundert Meter, innerhalb eines Gebäudes. Der Mantel ist orange, aqua oder grün. Die beiden vertragen sich nicht.\n\nDie Stecker: **SC** ist quadratisch und klickt, wenn du ihn hineinschiebst. **LC** ist klein, zwei davon nebeneinander, und heute der übliche. **ST** ist rund und dreht sich wie ein Bajonett. **MPO** ist breit und trägt 8, 12 oder mehr Fasern auf einmal.\n\n## Das Modul dazwischen\n\nEin **Transceiver** ist das kleine Metallstück, das du in den Switch schiebst und das Strom in Licht verwandelt. **SFP** ist 1 Gigabit, SFP+ ist 10. **QSFP** hat vier Spuren auf einmal, also 40 oder 100. Die meisten sprechen Ethernet, manche **Fibre Channel**, die Sprache von SAN-Speichern, und die beiden sehen gleich aus. Lies das Etikett.\n\n## Luft\n\n**802.11** ist WLAN. **Mobilfunk** ist das Telefonnetz, eine gute zweite Leitung, wenn der Bagger die erste gefunden hat. **Satellit** erreicht das Schiff und den Bauernhof. Aber ein klassischer Satellit steht so weit weg, dass jede Antwort mehr als eine halbe Sekunde braucht. Die, die tief fliegen, sind viel schneller."
 },
 "n-plugs-match": {
  "title": "Was brauche ich aus der Kiste?",
  "body": "Du stehst auf der Leiter, und unten reicht dir jemand Dinge hinauf.",
  "key": "Single ist fern, Multi ist nah.",
  "ask": "Teil",
  "rows": [
   [
    "Zwei Racks nebeneinander, 10 Gigabit, so billig wie möglich",
    "DAC"
   ],
   [
    "Zwölf Fasern in einem Stecker",
    "MPO"
   ],
   [
    "Ein kleiner Doppelstecker für Glasfaser, heute der übliche",
    "LC"
   ],
   [
    "Ein runder Glasfaserstecker, den man dreht",
    "ST"
   ],
   [
    "Vier Kilometer bis zum nächsten Gebäude",
    "Singlemode-Faser"
   ],
   [
    "Das Kabelfernsehen",
    "F-Stecker"
   ],
   [
    "Kabel in der Decke, wo die Luft umläuft",
    "Kabel mit Plenum-Zulassung"
   ],
   [
    "Ein Modul mit vier Spuren für 40 Gigabit",
    "QSFP"
   ],
   [
    "Ein altes Telefon",
    "RJ11"
   ]
  ]
 },
 "n-subnets": {
  "title": "Den Kuchen schneiden",
  "body": "Eine IPv4-Adresse ist eine Zahl mit 32 Bit, und wir schreiben sie nur deshalb als vier Zahlen, weil Menschen keine 32 Bit lesen können. Die Maske sagt, wo die Straße endet und die Hausnummer beginnt. `/24` heißt: Die ersten 24 Bit sind die Straße.\n\n## Wer was benutzen darf\n\n**Öffentliche Adressen** gibt es auf der Welt nur einmal, und jemand vermietet sie. **Private Adressen** darf jeder benutzen, und kein Router im Internet leitet sie weiter. Das Dokument **RFC 1918** nennt drei: `10.0.0.0/8`, `172.16.0.0/12` (also 172.16 bis 172.31) und `192.168.0.0/16`.\n\n**APIPA**, 169.254.x.x, gibt sich ein Computer selbst, wenn kein DHCP-Server antwortet. **Loopback** oder **localhost**, 127.0.0.1, ist der Computer selbst.\n\n## Klassen: Geschichte mit einem Platz in der Prüfung\n\nFrüher entschied allein die erste Zahl, wie groß ein Netzwerk war. **Klasse A**: 1 bis 126, Maske /8. **Klasse B**: 128 bis 191, /16. **Klasse C**: 192 bis 223, /24. **Klasse D**: 224 bis 239, für Multicast. **Klasse E**: 240 bis 255, für Versuche. Die Zahl 127 fehlt, weil sie der Loopback ist. Niemand baut heute so, und die Leute sagen immer noch „ein Klasse-C-Netz“, wenn sie ein /24 meinen.\n\n## Der moderne Weg\n\n**CIDR** hat die Klassen weggeworfen: Die Maske kann beliebig sein, geschrieben mit einem Schrägstrich. Und **VLSM** heißt, dass die Stücke eines Netzwerks verschieden groß sein dürfen. Ein großes Stück für das Büro und ein winziges für die Leitung zwischen zwei Routern.\n\n| Maske | Mit Punkten | Adressen | Nutzbar |\n| --- | --- | --- | --- |\n| /24 | 255.255.255.0 | 256 | 254 |\n| /25 | 255.255.255.128 | 128 | 126 |\n| /26 | 255.255.255.192 | 64 | 62 |\n| /27 | 255.255.255.224 | 32 | 30 |\n| /28 | 255.255.255.240 | 16 | 14 |\n| /29 | 255.255.255.248 | 8 | 6 |\n| /30 | 255.255.255.252 | 4 | 2 |\n\n## Der Trick für die Prüfung\n\nZieh die interessante Zahl der Maske von 256 ab. Das ist der **Schritt**. Beispiel: `10.20.0.77/27`. Die Maske endet mit 224, und 256 − 224 = 32. Die Netzwerke beginnen also bei 0, 32, 64, 96. Die 77 wohnt zwischen 64 und 96. Das Netzwerk ist `10.20.0.64`, der Broadcast ist die letzte Adresse vor dem nächsten Netzwerk, `10.20.0.95`, und alles dazwischen gehört den Geräten: `.65` bis `.94`.\n\nSchreib die Tabelle auf das Papier, das du bekommst, bevor du die erste Frage ansiehst. Es dauert zwei Minuten und zahlt sich fünfmal aus."
 },
 "n-step": {
  "title": "Der Schritt",
  "body": "Jetzt du. Ein Computer hat die Adresse `10.20.0.200/28`, und jemand will wissen, wer seine Nachbarn sind. Du brauchst vier Zahlen: das Netzwerk, die erste nutzbare Adresse, die letzte nutzbare Adresse und den Broadcast.\n\nDie Maske `/28` endet mit 240. Der Schritt ist also 256 − 240 = 16. Zähl in Schritten von 16 nach oben, bis du an 200 vorbei bist. Der letzte davor ist dein Netzwerk. Der Broadcast liegt eins vor dem nächsten Netzwerk.\n\nPowerShell kann für dich zählen, aber mach es einmal im Kopf. In der Prüfung gibt es kein PowerShell.",
  "task": "Rechne die vier Adressen für `10.20.0.200/28` aus, und schreib sie in `C:\\Reports\\subnet.txt`, eine pro Zeile: `Network: ...`, `First: ...`, `Last: ...`, `Broadcast: ...`.",
  "key": "256 minus die Maske ist der Schritt.",
  "linux": "`ipcalc 10.20.0.200/28` gibt die Antwort und lehrt nichts.",
  "anatomy": [
   "der Schritt: 16",
   "192, der letzte Anfang vor 200",
   "207, der Broadcast"
  ]
 },
 "n-vlsm": {
  "title": "Vier Gäste, ein Kuchen",
  "body": "Die Zentrale bekommt ein neues Netzwerk, `10.20.40.0/24`, und vier Gruppen wollen ein Stück davon. Das Büro hat 100 Geräte, das Lager 50, die Kameras 20, und die Leitung zwischen zwei Routern braucht genau 2.\n\nMit gleich großen Stücken geht das nicht: Viermal `/26` ergibt je 62, und das Büro passt nicht hinein. Also schneidest du Stücke **verschiedener Größe**, und das ist VLSM. Die Regel, die dich rettet: **Fang mit dem größten an**. Dann beginnt jedes Stück von selbst bei einer richtigen Zahl, und nichts überschneidet sich.\n\nNimm für jede Gruppe die kleinste Maske, die groß genug ist. Zähl die nutzbaren Adressen: Zwei gehen immer verloren, eine für das Netzwerk und eine für den Broadcast. 100 Geräte brauchen also ein `/25`, das 126 hat.",
  "task": "Schreib den Plan in `C:\\Reports\\plan.txt`, eine Zeile für jede Gruppe: `Office: 10.20.40.0/25`, und genauso `Warehouse`, `Cameras` und `Line`. Jedes Stück muss so klein wie möglich sein, innerhalb von `10.20.40.0/24` liegen und sich mit keinem der anderen überschneiden.",
  "key": "Das größte Stück zuerst.",
  "linux": "`ipcalc` mit `--split` macht dieselbe Arbeit.",
  "anatomy": [
   "126 Plätze, für die 100",
   "beginnt, wo das erste endet",
   "genau zwei Plätze, für eine Leitung"
  ]
 },
 "n-kind-match": {
  "title": "Was für eine Adresse ist das?",
  "body": "Ein Blick auf die ersten Zahlen, und du weißt viel über eine Adresse.",
  "key": "172.16 bis 172.31, und keine mehr.",
  "ask": "Art",
  "rows": [
   [
    "172.20.4.9",
    "Privat (RFC 1918)"
   ],
   [
    "169.254.18.200",
    "APIPA, kein DHCP-Server hat geantwortet"
   ],
   [
    "127.0.0.1",
    "Loopback, der Computer selbst"
   ],
   [
    "172.33.0.5",
    "Öffentlich"
   ],
   [
    "239.1.1.10",
    "Klasse D, Multicast"
   ],
   [
    "10.20.0.64/27",
    "Das Netzwerk selbst, kein Gerät"
   ],
   [
    "10.20.0.95/27",
    "Broadcast"
   ]
  ],
  "after": "`172.33.0.5` ist die Falle. Der private Bereich von 172 endet bei 31, und alles darüber ist eine gewöhnliche öffentliche Adresse, die jemandem gehört."
 },
 "n-modern": {
  "title": "Das Netzwerk als Textdatei",
  "body": "Dreißig Jahre lang hieß ein Netzwerk ändern: sich an vierzig Geräten anmelden, an einem nach dem anderen, und immer dasselbe tippen. Beim 23. vertippst du dich. Alle modernen Wörter auf dieser Seite sind verschiedene Antworten auf diesen einen Schmerz.\n\n**SDN**, Software-Defined Networking, trennt das Denken vom Tragen. Ein Controller kennt das ganze Netzwerk und entscheidet. Die Geräte tun nur, was man ihnen sagt.\n\n**SD-WAN** macht das für die Leitungen zwischen deinen Büros. Es ist **anwendungsbewusst** (application-aware): Das Videogespräch nimmt die gute Leitung, die Sicherung die billige. Es ist **transportunabhängig** (transport-agnostic): Glasfaser, Kabel oder Mobilfunk, das ist ihm egal. Es hat eine **zentrale Richtlinienverwaltung**. Und mit **Zero-Touch Provisioning** steckt jemand in der Filiale einen Kasten ein, trinkt einen Kaffee, und der Kasten holt sich seine Konfiguration selbst.\n\n**VXLAN** packt die Frames eines VLANs in normale Pakete, sodass sich ein Netzwerk über zwei Rechenzentren erstrecken kann (**Data Center Interconnect**). Das nennt man **Layer-2-Kapselung**. Es löst auch ein Zählproblem: Es gibt nur 4094 VLANs und 16 Millionen VXLANs.\n\n## Trau niemandem, aber höflich\n\nIn einem **Zero-Trust**-Netzwerk ist „er ist doch schon im Gebäude“ kein Argument. Jeder Zugriff wird geprüft: Wer bist du, mit welchem Gerät, und erlauben deine Regeln das? Das ist **richtlinienbasierte Authentifizierung**, dann **Autorisierung**, dann **geringste Rechte**: Du bekommst genau, was du brauchst. **SASE** verlegt das Netzwerk und seine Sicherheit zusammen in die Cloud, sodass jemand zu Hause an derselben Wache vorbeimuss wie jemand im Büro. **SSE** ist nur die Sicherheitshälfte davon.\n\n## Infrastruktur als Code\n\nBei **IaC** steckt die Konfiguration nicht in den Geräten. Sie steht in Dateien, und ein Programm bringt die Geräte in den Zustand, den die Dateien beschreiben. Ein **Playbook** beschreibt die Schritte, eine **Vorlage** (Template) das Formular mit leeren Feldern, und beides sind **wiederverwendbare Aufgaben**. Ein **dynamisches Inventar** fragt das Netzwerk selbst, welche Geräte es gibt. Upgrades laufen genauso, auf allen Geräten, in derselben Reihenfolge.\n\nDer stille Vorteil ist **Compliance**: Du kannst vergleichen. Weicht ein Gerät von seiner Datei ab, hat es jemand von Hand geändert. Das ist **Konfigurationsdrift**, und es geschah immer an einem Freitag.\n\nDie Dateien liegen in der **Quellcodeverwaltung**, etwa in Git: ein **zentrales Repository** mit **Versionsverwaltung**, sodass du siehst, wer was geändert hat und warum. Du probierst etwas in einem eigenen **Branch** aus. Haben zwei Leute dieselbe Zeile geändert, meldet das System einen **Konflikt**, statt den Späteren still gewinnen zu lassen."
 },
 "n-v6": {
  "title": "Mehr Adressen als Sand",
  "body": "IPv4 hat etwa vier Milliarden Adressen, und sie sind weg. Wegen dieser **Adressknappheit** versteckt sich dein Büro hinter einer einzigen öffentlichen Adresse. **IPv6** hat 128 Bit, so viele Adressen, dass niemand mehr zählen muss. Du hast es im Grundkurs kennengelernt. Hier ist, was die Prüfung hinzufügt: Wie leben die alte und die neue Welt zusammen?\n\n- **Dual Stack**: Jedes Gerät hat beides und benutzt IPv6, wenn die andere Seite es kann. Der einfachste Weg und der häufigste.\n- **Tunneling**: IPv6-Pakete reisen innerhalb von IPv4-Paketen durch einen Teil des Netzwerks, der IPv6 nicht kennt.\n- **NAT64**: ein Übersetzer zwischen den beiden. Ein Gerät, das nur IPv6 hat, kann einen Server erreichen, der nur IPv4 hat.\n\nSo liest man eine: `2001:db8:20::30`. Acht Gruppen mit je vier Zeichen. Nullen am Anfang einer Gruppe lässt man weg, und **ein einziges Mal** darf eine Reihe von Nullgruppen zu `::` werden. Zweimal wäre ein Rätsel.\n\nWas dir begegnen wird: `fe80::` ist die **verbindungslokale** Adresse, die jedes IPv6-Gerät hat, auch ohne ein Netzwerk um sich herum. `2000::/3` sind die öffentlichen, `fd00::/8` die privaten, `::1` ist der Loopback, und `ff02::1` spricht zu allen an dieser Leitung, weil es keinen Broadcast gibt.\n\nUnd eine Warnung aus der Praxis. Windows hat IPv6 eingeschaltet. Schützt und überwachst du nur IPv4, gibt es in deinem Gebäude ein zweites Netzwerk, und es ist das, auf das niemand achtet."
 },
 "n-template": {
  "title": "Zwölf Ports, ein Satz",
  "body": "Am Montag kommt ein neuer Switch, und jemand hat dir eine Liste mit seinen zwölf Ports geschickt. Du könntest 36 Zeilen tippen. Oder du schreibst den Satz einmal, mit Löchern darin, und lässt die Liste die Löcher füllen. Das ist eine **Vorlage** (Template), und es ist die ganze Idee von Infrastruktur als Code in ihrer kleinsten Form.\n\n`Import-Csv` liest die Liste. Für jede Zeile wird ein Text mit `$($_.Port)` und seinen Freunden zu drei Zeilen Konfiguration. In einem Text mit doppelten Anführungszeichen beginnt der Backtick, gefolgt vom Buchstaben n, eine neue Zeile.\n\nWill morgen jemand ein anderes VLAN für die Kameras, änderst du **die Liste**, nicht den Switch, und führst es noch einmal aus. Und die Datei gehört in die Versionsverwaltung, neben den Menschen, der sie erklären kann.",
  "task": "Sieh dir `C:\\Reports\\ports.csv` an. Erstelle daraus `C:\\Reports\\switch.cfg`: für jede Zeile die drei Zeilen `interface Gi1/0/<Port>`, ` description <Name>` und ` switchport access vlan <Vlan>`.",
  "key": "Ändere die Liste, nicht das Gerät.",
  "linux": "Ansible mit einer Jinja2-Vorlage ist die erwachsene Fassung.",
  "anatomy": [
   "die Liste",
   "der Satz mit Löchern",
   "ein Loch",
   "die fertige Konfiguration"
  ]
 },
 "n-modern-match": {
  "title": "Wörter aus dem Verkaufsprospekt",
  "body": "Ein Verkäufer benutzt das alles in einem Satz. Du weißt, was er meint.",
  "key": "SSE ist SASE ohne das Netzwerk.",
  "ask": "Wort",
  "rows": [
   [
    "Ein Kasten in der Filiale, der sich beim Einstecken selbst einrichtet",
    "Zero-Touch Provisioning"
   ],
   [
    "Ein VLAN, das über zwei Rechenzentren reicht",
    "VXLAN"
   ],
   [
    "Netzwerk und Sicherheit zusammen, aus der Cloud",
    "SASE"
   ],
   [
    "Jemand hat ein Gerät von Hand geändert, und es passt nicht mehr zu seiner Datei",
    "Konfigurationsdrift"
   ],
   [
    "IPv4 und IPv6 gleichzeitig auf jedem Gerät",
    "Dual Stack"
   ],
   [
    "Ein Gerät, das nur IPv6 hat, erreicht einen alten IPv4-Server",
    "NAT64"
   ],
   [
    "Das Programm fragt das Netzwerk, welche Geräte es gibt",
    "Dynamisches Inventar"
   ],
   [
    "Ein Gehirn entscheidet, die Geräte tragen nur",
    "SDN"
   ]
  ]
 },
 "n2-check": {
  "title": "Wissenstest: Türen, Kabel und Adressen",
  "q": [
   [
    "Welchen Port benutzt ein Gerät, um von selbst einen SNMP-Alarm zu schicken?",
    [
     "162",
     "161",
     "514",
     "123"
    ],
    "161 ist für die Fragen, 162 für die Traps."
   ],
   [
    "Ein alter Switch wird über Port 23 verwaltet. Warum muss sich das ändern?",
    [
     "Telnet sendet das Kennwort unverschlüsselt",
     "Telnet erlaubt nur einen Benutzer zugleich",
     "Port 23 ist für Mailserver reserviert",
     "Telnet wird von jedem Switch blockiert"
    ],
    "SSH auf Port 22 tut dasselbe, mit Verschlüsselung."
   ],
   [
    "Welcher Teil von IPsec verschlüsselt den Inhalt?",
    [
     "ESP",
     "AH",
     "IKE",
     "GRE"
    ],
    "AH beweist nur, dass nichts geändert wurde, und IKE handelt die Schlüssel aus."
   ],
   [
    "Viele Server auf der ganzen Welt teilen sich die Adresse 8.8.8.8, und der nächste antwortet. Was ist das?",
    [
     "Anycast",
     "Multicast",
     "Broadcast",
     "Unicast"
    ],
    "An irgendeinen von ihnen, meistens den nächsten."
   ],
   [
    "Welches Protokoll passt am BESTEN zu einem laufenden Telefongespräch?",
    [
     "UDP",
     "TCP",
     "FTP",
     "SMB"
    ],
    "Ein Wort, das zwei Sekunden zu spät kommt, ist nichts wert. Also schick es nicht noch einmal."
   ],
   [
    "Ein Scan meldet Port 3389 als „filtered“. Was heißt das?",
    [
     "Es kam keine Antwort, wahrscheinlich eine Firewall",
     "Der Dienst hat geantwortet und ist gesund",
     "Der Computer hat die Verbindung abgelehnt",
     "Die Portnummer gibt es überhaupt nicht"
    ],
    "Closed wäre ein klares Nein. Filtered ist Schweigen."
   ],
   [
    "Du brauchst 10 Gigabit über Kupfer und die vollen 100 Meter. Was ist das billigste richtige Kabel?",
    [
     "Kategorie 6a",
     "Kategorie 5e",
     "Kategorie 6",
     "Kategorie 8"
    ],
    "Kategorie 6 reicht bei dieser Geschwindigkeit nur etwa 55 Meter und Kategorie 8 nur 30."
   ],
   [
    "Zwei Gebäude liegen vier Kilometer auseinander. Was verlegst du?",
    [
     "Singlemode-Faser",
     "Multimode-Faser",
     "Kupfer der Kategorie 8",
     "Twinaxialkabel"
    ],
    "Multimode reicht ein paar hundert Meter."
   ],
   [
    "Warum will der Bauprüfer über der Decke Plenum-Kabel?",
    [
     "Es gibt bei einem Brand weniger Rauch und Gift ab",
     "Es trägt die Daten schneller durch warme Luft",
     "Es ist besser gegen Mäuse und Staub geschützt",
     "Es stört die Funksignale der Lampen nicht"
    ],
    "Die Luft dort erreicht jeden Raum, und der Rauch würde es auch."
   ],
   [
    "Welcher Stecker trägt zwölf Fasern auf einmal?",
    [
     "MPO",
     "LC",
     "SC",
     "ST"
    ],
    "Das M steht für Multi-Fiber."
   ],
   [
    "Zu welchem Netzwerk gehört 10.20.0.77/27?",
    [
     "10.20.0.64",
     "10.20.0.32",
     "10.20.0.72",
     "10.20.0.96"
    ],
    "256 − 224 = 32. Die Netzwerke beginnen bei 0, 32, 64, 96."
   ],
   [
    "Du brauchst ein Netzwerk für 50 Geräte und willst so wenig wie möglich verschwenden. Welche Maske?",
    [
     "/26",
     "/25",
     "/27",
     "/28"
    ],
    "/27 hat 30 nutzbare Adressen, /26 hat 62."
   ],
   [
    "Welche davon ist eine private Adresse?",
    [
     "172.31.4.2",
     "172.32.4.2",
     "192.169.1.1",
     "11.0.0.5"
    ],
    "Der private Bereich von 172 endet bei 31."
   ],
   [
    "Wie viele nutzbare Adressen hat ein /29?",
    [
     "6",
     "8",
     "14",
     "2"
    ],
    "Acht minus das Netzwerk und den Broadcast."
   ],
   [
    "Ein Computer zeigt 169.254.7.12. Was ist geschehen?",
    [
     "Kein DHCP-Server hat geantwortet",
     "Der DNS-Server ist ausgefallen",
     "Das Gateway hat sich geändert",
     "Die Adresse wird doppelt benutzt"
    ],
    "APIPA: Der Computer hat sich selbst eine Adresse gegeben."
   ],
   [
    "Was erlaubt VLSM?",
    [
     "Subnetze verschiedener Größe in einem Netzwerk",
     "Dieselbe Adresse auf zwei Computern zugleich",
     "VLANs mit mehr als 4094 Nummern",
     "Adressen ganz ohne Subnetzmaske"
    ],
    "Das große Stück für das Büro, das winzige für die Leitung."
   ],
   [
    "Was heißt transportunabhängig (transport-agnostic) bei SD-WAN?",
    [
     "Es funktioniert über jede Art von Leitung",
     "Es befördert nur den Sprachverkehr",
     "Es braucht keinen Router in der Filiale",
     "Es verschlüsselt unterwegs nichts"
    ],
    "Glasfaser, Kabel, Mobilfunk: Es ist ihm egal."
   ],
   [
    "Ein Gerät weicht von der Konfiguration im Repository ab, weil es jemand von Hand geändert hat. Wie heißt das?",
    [
     "Konfigurationsdrift",
     "Adressknappheit",
     "Versionskonflikt",
     "Dynamisches Inventar"
    ],
    "Ein Konflikt sind zwei Änderungen derselben Zeile in den Dateien."
   ],
   [
    "Welches Problem löst VXLAN mit seiner 24-Bit-Nummer?",
    [
     "Es gibt nur 4094 normale VLANs",
     "Es gibt zu wenige MAC-Adressen",
     "Ein Frame ist auf 1500 Byte begrenzt",
     "Die IPv4-Adressen sind alle aufgebraucht"
    ],
    "Mit 24 Bit sind es etwa 16 Millionen."
   ],
   [
    "Ein Gerät, das nur IPv6 hat, muss einen Server erreichen, der nur IPv4 hat. Was braucht man?",
    [
     "NAT64",
     "Dual Stack",
     "APIPA",
     "SSE"
    ],
    "Dual Stack würde heißen, dass das Gerät beides hat."
   ],
   [
    "Welche davon ist eine richtige Kurzform von 2001:0db8:0000:0000:0000:0000:0020:0030?",
    [
     "2001:db8::20:30",
     "2001:db8::2:3",
     "2001:db8:::20:30",
     "21:db8::20:30"
    ],
    "Nur Nullen am Anfang einer Gruppe dürfen weg, und der doppelte Doppelpunkt darf einmal vorkommen."
   ],
   [
    "Was heißt Zero Trust für einen Laptop im Büro?",
    [
     "Er wird geprüft wie einer von draußen",
     "Er darf alles öffnen",
     "Er ist bis zum nächsten Tag gesperrt",
     "Er braucht im Büro kein Kennwort"
    ],
    "Das Gebäude ist kein Argument."
   ]
  ]
 }
};
