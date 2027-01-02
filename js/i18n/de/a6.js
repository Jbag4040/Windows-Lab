/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a6, de. The fields are explained at fill() in js/i18n.js.
export default {
 "a-phones": {
  "title": "Der kleinste Computer weiß am meisten",
  "body": "Ein Telefon weiß, wo du schläfst, wen du liebst und wie das Kennwort deiner Bank lautet. Es wird in Cafés gestohlen, in Taxis vergessen und Kindern geliehen. Es verdient also mindestens so viel Schutz wie ein Laptop.\n\n## Auf dem Gerät\n\n- **Geräteverschlüsselung**: auf modernen iPhones und Android-Telefonen standardmäßig an, aber nur zusammen mit einer Bildschirmsperre etwas wert.\n- **Bildschirmsperre**: **Gesichtserkennung** und **Fingerabdruck** sind gut, ein sechsstelliger **PIN-Code** ist gut, ein **Muster** sieht man auf einem fettigen Display, und **Wischen** ist überhaupt keine Sperre.\n- **Fehlversuche**: Nach mehreren falschen Codes wartet das Telefon immer länger. Man kann auch einstellen, dass es sich nach zehn selbst löscht.\n- **Updates** für das System *und* für die Apps.\n- **Antivirus**, **Anti-Malware** und **Inhaltsfilter**: vor allem auf Android und auf Firmengeräten.\n\n## Wenn es weg ist\n\n**Ortungs-Apps** (*Find My*, *Find Hub*) zeigen es auf einer Karte und lassen es klingeln. Zuerst kommt die **Fernsperre**, dann die **Fernlöschung**. Löschen klingt schrecklich und ist es nicht, wenn es eine **entfernte Sicherung** in der Cloud gibt. Ohne Sicherung muss jemand zwischen den Bildern der Kinder und den Daten der Kunden wählen. Richte die Sicherung also vor der Reise ein.\n\n## In der Firma\n\n**MDM**, die Verwaltung mobiler Geräte, schickt **Konfigurationsprofile** an die Telefone: WLAN, E-Mail, eine Mindestlänge für die PIN, verbotene Apps. Und es kann löschen.\n\nWichtig ist, wessen Telefon es ist. Ein **firmeneigenes** Gerät gehört der Firma und darf ganz gelöscht werden. Bei **BYOD** gehört es dem Mitarbeiter. Dort bekommt die Firma ihre eigene verschlossene Ecke, ein Arbeitsprofil, und darf nur diese Ecke löschen. Schreib *vor* dem ersten Fall auf, was geschehen darf, und lass es unterschreiben. Sonst erklärst du eines Tages jemandem, warum die Hochzeitsbilder weg sind."
 },
 "a-t-lostphone": {
  "title": "Das Telefon ist im Taxi",
  "body": "18:20 Uhr. Priya ruft vom Telefon eines Fremden an. Ihres ist in einem Taxi, und das Taxi ist weg. Es ist ihr eigenes privates Telefon, und die E-Mail der Firma ist darauf, in einem Arbeitsprofil.",
  "key": "Sperren, orten, abmelden und nur löschen, was der Firma gehört.",
  "who": "Priya Nair",
  "talk": [
   [
    "Mein Telefon ist weg! Alles ist darauf, mein ganzes Leben! Können Sie es finden?",
    [
     [
      "Das machen wir zusammen. Ich sperre es jetzt von hier aus, und dann sehen wir, wo es ist. Wann hatten Sie es zuletzt?",
      "Vor zehn Minuten. Oh, gut. Sperren Sie es, bitte!",
      "Erst sperren, dann suchen. Es kostet nichts und lässt sich rückgängig machen."
     ],
     [
      "Ich lösche es jetzt sofort, um auf der sicheren Seite zu sein. Sicherheit geht vor.",
      "WAS? Nein! Da sind die Bilder meiner Tochter drauf!",
      "Es ist ihr Telefon, und es gibt einen sanfteren Schritt, der genauso schnell ist. Was gelöscht ist, findet man auch auf der Karte nicht mehr."
     ],
     [
      "Es ist Ihr privates Telefon, da müssten Sie Ihren Mobilfunkanbieter fragen.",
      "Aber da sind Firmen-E-Mails drauf!",
      "Der Anbieter muss die SIM sperren, das stimmt. Aber die Firmendaten sind deine Aufgabe."
     ]
    ]
   ],
   [
    "Ich sehe es auf der Karte! Es fährt durch die Stadt. Muss ich meine Kennwörter ändern?",
    [
     [
      "Nein, es ist gesperrt. Damit kann niemand etwas anfangen.",
      "Wirklich? Dann bin ich erleichtert.",
      "Wahrscheinlich stimmt das, und „wahrscheinlich“ reicht nicht. Sperrbildschirme zeigen Nachrichten, und eine PIN kann jemand gesehen haben."
     ],
     [
      "Ja: zuerst Ihre E-Mail, dann die Bank. Ich melde Sie bei allen Firmen-Apps ab, damit sie eine neue Anmeldung verlangen.",
      "Gut. E-Mail, dann Bank.",
      "Das Postfach zuerst, weil es alle anderen öffnet. Und deinen Teil erledigst du."
     ],
     [
      "Ändern Sie sie, wenn Sie Zeit haben. Das Wichtigste ist, das Telefon zurückzubekommen.",
      "Gut, dann morgen.",
      "Freundlich. Aber eine Nacht ist lang."
     ]
    ]
   ],
   [
    "Der Taxifahrer geht nicht ran. Was passiert jetzt mit den Firmendaten?",
    [
     [
      "Wir müssen das ganze Telefon löschen. So steht es in den BYOD-Regeln, die Sie unterschrieben haben.",
      "DAS habe ich unterschrieben?",
      "Wenn das wirklich so dasteht, sind die Regeln schlecht. Ein Arbeitsprofil lässt sich einzeln entfernen."
     ],
     [
      "Ich entferne nur das Arbeitsprofil. Ihre Bilder und Ihre Apps bleiben, wie sie sind, und wenn das Telefon zurückkommt, richten wir es in fünf Minuten wieder ein.",
      "Nur das? Oh, Gott sei Dank.",
      "Genau dafür haben private Telefone eine eigene Ecke. Die Firma ist sicher, und ihr Leben ist noch da."
     ],
     [
      "Warten wir bis morgen. Vielleicht ruft der Fahrer an.",
      "Hoffentlich ...",
      "Der Fahrer ist vielleicht ehrlich. Aber das Profil zu entfernen schadet niemandem, und Warten könnte es."
     ]
    ]
   ]
  ],
  "after": "Die Reihenfolge ist bei jedem verlorenen Gerät dieselbe: sperren, orten, die Konten schließen, die Daten entfernen und die SIM sperren. Und am nächsten Tag kommt die Frage, die niemand mag: Gab es eine Sicherung?"
 },
 "a-destroy": {
  "title": "Weg ist nicht dasselbe wie gelöscht",
  "body": "Leerst du den Papierkorb, entfernt Windows den Eintrag aus dem Inhaltsverzeichnis. Die Seiten sind noch im Buch. Jeder kann sie mit einem kostenlosen Programm lesen. Jedes Jahr werden im Internet gebrauchte Computer mit den Patientenakten einer Arztpraxis verkauft, und immer hatte jemand geglaubt, sie seien leer.\n\n## Das Laufwerk behalten, die Daten entfernen\n\n- **Standardformatierung**, vor allem die schnelle: schreibt ein neues Inhaltsverzeichnis. Genügt, wenn der Computer im Haus bleibt.\n- **Low-Level-Formatierung**: ursprünglich in der Fabrik gemacht. Heute meint man damit, dass jede Stelle überschrieben wird.\n- **Löschen durch Überschreiben** (Wiping): Jede Stelle wird überschrieben. `cipher /w:C:\\` überschreibt den *freien* Platz, und `clean all` in diskpart den ganzen Datenträger. Bei einer **SSD** ist Überschreiben nicht verlässlich, weil sie die Daten selbst verteilt. Benutze das *Secure Erase* des Herstellers. Oder verschlüssele sie vom ersten Tag an und wirf den Schlüssel weg.\n\n## Das Laufwerk zerstören\n\n- **Schreddern**: kleine Stücke. Der sicherste Weg bei großen Mengen.\n- **Bohren**: mehrere Löcher durch die Scheiben, oder durch jeden Chip einer SSD. Schutzbrille!\n- **Entmagnetisieren** (Degaussing): ein sehr starker Magnet. Gut für Festplatten und Bänder, nutzlos bei einer SSD, weil sie nichts magnetisch speichert.\n- **Verbrennen**: in einer Anlage, die dafür gemacht ist. Nicht im Hof.\n\n## Jemand anders macht es\n\nDie meisten Firmen geben die Arbeit einem **externen Dienstleister**. Verlange eine **Vernichtungsbescheinigung** (oder eine über das Recycling) mit den Seriennummern, und bewahre sie auf. Ohne dieses Papier *glaubst* du es nur.\n\nUnd dann ist da das Gesetz. Elektronik gehört nicht in den Müll. Batterien, Blei und Quecksilber auch nicht. Die **gesetzlichen und Umweltvorschriften** sind je nach Ort verschieden. Die Stadt oder der Dienstleister kennt sie, und „Das wusste ich nicht“ ist keine Entsorgungsmethode."
 },
 "a-destroy-match": {
  "title": "Was geschieht mit diesem Laufwerk?",
  "body": "Sechs Laufwerke liegen auf deinem Tisch. Wähle, was passt.",
  "key": "Magnete beeindrucken eine SSD nicht. Und ohne Bescheinigung ist die Vernichtung nur ein Gerücht.",
  "ask": "Methode",
  "rows": [
   [
    "Der Laptop geht in der Buchhaltung von einem Kollegen zum nächsten",
    "Standardformatierung"
   ],
   [
    "Vierhundert Festplatten mit Patientendaten, und ein Prüfer, der Beweise will",
    "Schreddern durch einen Dienstleister, mit Bescheinigung"
   ],
   [
    "Alte Sicherungsbänder, und ein sehr starker Magnet ist vorhanden",
    "Entmagnetisieren"
   ],
   [
    "Eine SSD, die gebraucht verkauft werden soll",
    "Secure Erase mit dem Werkzeug des Herstellers"
   ],
   [
    "Eine kaputte SSD mit Geheimnissen, und du hast nur eine Werkstatt",
    "Durch jeden Chip bohren"
   ],
   [
    "Eine funktionierende Festplatte soll an eine Schule gehen",
    "Jede Stelle überschreiben (Wiping)"
   ]
  ]
 },
 "a-wipe": {
  "title": "Ein Stick für die Schule",
  "body": "Harborpine schenkt einer Schule alte USB-Sticks. Auf diesem war die Lohnabrechnung. Jemand hat schon „alles gelöscht“.\n\nZuerst gibt eine normale Formatierung dem Stick ein neues Inhaltsverzeichnis. Dann überschreibt `cipher /w:E:\\` alles, was nicht benutzt wird: erst Nullen, dann Einsen, dann Zufallszahlen. Nach einer Formatierung ist *alles* unbenutzt. Auf einem großen Laufwerk dauert das Stunden. Auf einem Stick ist es ein Kaffee.\n\nSticks sind gebaut wie SSDs, also kann ein kleiner Rest in Zellen bleiben, die nicht mehr benutzt werden. Für eine Schule ist das in Ordnung. Für geheime Daten gibt es den Hammer.",
  "task": "Formatiere Laufwerk `E:` mit exFAT und dem Namen `SCHOOL`, und überschreibe dann den freien Platz.",
  "key": "Löschen reißt das Inhaltsverzeichnis heraus. Wiping übermalt die Seiten.",
  "linux": "`shred -v /dev/sdb`, oder `blkdiscard` für eine SSD.",
  "anatomy": [
   "ein neues Inhaltsverzeichnis; die alten Seiten sind noch da",
   "den ganzen freien Platz überschreiben"
  ]
 },
 "a-router": {
  "title": "Der graue Kasten im Flur",
  "body": "In einem **SOHO**-Netzwerk, einem kleinen Büro oder Heimbüro, macht ein grauer Kasten alles: Router, Switch, Access Point und Firewall. Er wurde 2019 aufgestellt, das Kennwort steht auf seiner Unterseite, und seitdem hat ihn niemand angesehen. Außer vielleicht jemand von sehr weit weg.\n\n## Am ersten Tag\n\n- **Ändere das Standardkennwort** des Administrators. Vor allem anderen.\n- **Aktualisiere die Firmware**, und schalte automatische Updates ein, wenn er das kann.\n- **Sichere den Verwaltungszugang**: nur mit HTTPS, nur von innen, nie aus dem Internet.\n- **Stell ihn gut auf**: in die Mitte der Räume, hoch oben und nicht dort, wo jeder Besucher die Reset-Taste drücken kann.\n- **Schalte UPnP aus**, Universal Plug and Play. Damit darf jedes Gerät im Haus selbst Ports in der Firewall öffnen, auch die billige Kamera.\n\n## Das WLAN\n\n- **Ändere die SSID**, den Namen. Nicht in *Familie Schmidt, 3. Stock*, und nicht in das Modell des Routers.\n- **Verschlüsselung**: WPA3, oder WPA2 mit AES.\n- **Gastzugang**: ein eigenes Netzwerk, das nur ins Internet führt. Auch der richtige Ort für den Fernseher und den Staubsauger.\n- **Das Aussenden der SSID abschalten**: Der Name ist versteckt. Die Prüfung kennt es als Möglichkeit. In der Praxis schützt es kaum, weil jedes Telefon, das das Netzwerk sucht, dessen Namen laut ruft.\n\n## Die Firewall\n\n- **Schalte unbenutzte Ports ab**, in der Firewall und auch die Dosen in der Wand des Wartezimmers.\n- **Portweiterleitung** (oder Port-Mapping): Verkehr für einen Port wird an *einen* Computer im Inneren weitergegeben. Jeder weitergeleitete Port ist eine Tür zur Straße. Leite niemals Remotedesktop (3389) weiter. Nimm ein VPN.\n- **Abgeschirmtes Subnetz**, früher DMZ genannt: ein eigenes Netzwerk zwischen außen und innen, für Server, die erreichbar sein müssen. Fällt der Webserver, steht das Büro noch.\n- **IP-Filterung** erlaubt oder blockiert Adressen, und **Inhaltsfilterung** blockiert Kategorien von Webseiten."
 },
 "a-router-match": {
  "title": "Welcher Schalter im grauen Kasten?",
  "body": "Eine Zahnarztpraxis hat dich angerufen. Hier ist die Wunschliste. Welche Einstellung erfüllt welchen Wunsch?",
  "key": "Der Router ist ein Computer mit einem Schloss zur Straße. Behandle ihn auch so.",
  "ask": "Einstellung",
  "rows": [
   [
    "Patienten im Wartezimmer sollen Internet haben, aber die Computer der Praxis nicht sehen",
    "Gastnetzwerk"
   ],
   [
    "Niemand soll sich am Router mit dem Kennwort vom Aufkleber anmelden können",
    "Das Standardkennwort ändern"
   ],
   [
    "Die neue Kamera darf die Firewall nicht selbst öffnen",
    "UPnP abschalten"
   ],
   [
    "Die Buchungswebseite auf einem Server im Keller muss erreichbar sein, und die Praxis muss sicher sein, selbst wenn sie gehackt wird",
    "Abgeschirmtes Subnetz"
   ],
   [
    "Eine Wartungsfirma muss genau einen Port auf genau einem Gerät erreichen",
    "Portweiterleitung"
   ],
   [
    "Glücksspielseiten sollen sich nicht öffnen",
    "Inhaltsfilterung"
   ],
   [
    "Eine bekannte Lücke im Router selbst muss geschlossen werden",
    "Firmwareupdate"
   ],
   [
    "Nur die Adresse der Zentrale darf die Verwaltungsseite erreichen",
    "IP-Filterung"
   ]
  ]
 },
 "a-browser": {
  "title": "Das Programm mit den meisten Feinden",
  "body": "Für viele Menschen ist der Browser der Computer. Er öffnet den ganzen Tag fremde Programme von fremden Servern. Das macht er erstaunlich gut, solange du ihm ein wenig hilfst.\n\n## Vor der ersten Seite\n\nLade Browser und Programme nur aus **vertrauenswürdigen Quellen**: vom Hersteller oder aus dem Store. Nicht aus der ersten Zeile einer Suche, denn diese Zeile kann Werbung sein. Viele Hersteller veröffentlichen neben dem Download einen **Hash**, eine Art Fingerabdruck der Datei. Hat deine einen anderen, hat sie unterwegs jemand verändert. Das prüfst du gleich.\n\nDann **Patchen**: Browser aktualisieren sich selbst, aber erst nach einem Neustart des Browsers. Wer 140 offene Tabs hat und ihn seit März nicht geschlossen hat, surft mit einem Browser vom März.\n\n## Erweiterungen und Plug-ins\n\nEine **Erweiterung** kann *jede Seite, die du siehst*, lesen und verändern, auch die der Bank. Dieselbe Regel wie bei Programmen: vertrauenswürdige Quelle, wenige, und wirf hinaus, was niemand benutzt. Gute Erweiterungen werden manchmal verkauft, und der neue Besitzer hat andere Pläne. In Firmen entscheidet eine Richtlinie, was erlaubt ist.\n\n## Die Einstellungen, die die Prüfung kennt\n\n- **Popupblocker**, und **Werbeblocker** als Erweiterung\n- **Browserdaten löschen** und **den Cache leeren**: die Erste Hilfe, wenn eine Seite seltsam aussieht. Der Cache ist ein Lager alter Kopien. Löschst du die *Cookies*, wird der Benutzer überall abgemeldet, also sag es vorher\n- **Privates Surfen**: Auf *diesem* Computer bleibt nichts. Die Firma, der Anbieter und die Webseite sehen trotzdem alles. Es ist auch ein hervorragender Test: Geht die Seite im privaten Fenster, liegt der Fehler an einem Cookie, am Cache oder an einer Erweiterung\n- **Anmeldung und Synchronisierung**: Lesezeichen und Kennwörter auf allen Geräten. In einer Firma nur mit dem Firmenkonto\n- **Kennwort-Manager**, eingebaut oder als Erweiterung. Er hat eine wunderbare Nebenwirkung: Auf einer falschen Seite füllt er das Kennwort *nicht* aus\n- **Proxy** und **sicheres DNS** (DNS über HTTPS): wer sieht, welche Seiten du suchst\n\n## Das Schloss in der Adresszeile\n\nEin **gültiges Zertifikat** sagt zwei Dinge: Die Verbindung ist verschlüsselt, und sie führt zu dem Namen, der dort steht. Es sagt nicht, dass der Name einem ehrlichen Menschen gehört. Auch Kriminelle haben Zertifikate. Kommt eine **Zertifikatswarnung**, sieh zuerst auf die Uhr des Computers, dann auf den Namen, und dann klick nicht auf „trotzdem fortfahren“."
 },
 "a-hash": {
  "title": "Der Fingerabdruck eines Downloads",
  "body": "Du hast dasselbe Programm zweimal heruntergeladen: einmal vom Hersteller und einmal von „free-downloads-fast“. Beide Dateien haben auf der Seite denselben Namen und dasselbe Bild. Nur eine davon ist echt.\n\nEin **Hash** ist eine Zahl, die aus dem ganzen Inhalt einer Datei berechnet wird. Ändere ein einziges Zeichen, und es kommt eine völlig andere Zahl heraus. Der Hersteller hat die richtige auf seine Seite geschrieben, und `Get-FileHash` berechnet deine. Du musst nicht alle 64 Zeichen mit den Augen vergleichen: Lass es PowerShell mit `-eq` tun.",
  "task": "In `C:\\Users\\{user}\\Downloads` liegen `viewer-setup-A.exe` und `viewer-setup-B.exe`. Die Datei `manufacturer.txt` enthält den richtigen Hash. Lösche die Datei, die **nicht** echt ist.",
  "key": "Derselbe Name beweist nichts. Derselbe Hash beweist, dass es dieselbe Datei ist.",
  "linux": "`sha256sum file`, oder `sha256sum -c` mit einer Liste.",
  "anatomy": [
   "der Fingerabdruck, standardmäßig SHA256",
   "True, wenn beide gleich sind"
  ]
 },
 "a-proxy": {
  "title": "Jemand steht dazwischen",
  "body": "Sofias Computer wurde gestern bereinigt. Die Adware ist weg, und trotzdem führt jede Suche auf eine seltsame Seite. Der Browser ist unschuldig: Jemand hat einen **Proxy** eingetragen, einen Mittelsmann, und der ganze Webverkehr geht durch dessen Hände. Das Entfernen des Programms hat die Einstellung nicht entfernt.\n\nWindows hat eine solche Einstellung für Dienste und viele Programme, und `netsh winhttp show proxy` zeigt sie. Bei Harborpine gibt es überhaupt keinen Proxy. Also ist jeder Eintrag dort ein Fremder. `reset` wirft ihn hinaus.",
  "task": "Sieh dir den Proxy an und entferne ihn. Sieh dann auch in die zwei anderen beliebten Verstecke: die DNS-Server (`Get-DnsClientServerAddress`) und die Datei `C:\\Windows\\System32\\drivers\\etc\\hosts`.",
  "key": "Sieh nach jeder Bereinigung nach dem Proxy, den DNS-Servern und der hosts-Datei. Dort hat der Gast seinen Mantel gelassen.",
  "anatomy": [
   "gibt es einen Mittelsmann?",
   "zurück zur direkten Verbindung"
  ]
 },
 "a6-check": {
  "title": "Wissenstest: Telefone, Router und Browser",
  "q": [
   [
    "Was davon schützt ein Telefon überhaupt nicht?",
    [
     "Entsperren durch Wischen",
     "Eine sechsstellige PIN",
     "Gesichtserkennung",
     "Ein Fingerabdruck"
    ],
    "Es verhindert nur Anrufe aus der Hosentasche."
   ],
   [
    "Ein Firmentelefon mit Kundendaten ist gestohlen und kommt nicht zurück. Es gibt eine Sicherung. Was tust du?",
    [
     "Es aus der Ferne löschen",
     "Warten, bis es wieder eingeschaltet wird",
     "Es jede Stunde anrufen",
     "Per MDM das Hintergrundbild ändern"
    ],
    "Es gehört der Firma, und es gibt eine Sicherung."
   ],
   [
    "Mitarbeiter benutzen private Telefone für Firmen-E-Mail. Was darf die Firma löschen, wenn jemand geht?",
    [
     "Nur das Arbeitsprofil mit den Firmendaten",
     "Das ganze Telefon, weil Firmen-E-Mail darauf war",
     "Gar nichts, weil das Telefon privat ist",
     "Die Apps und Bilder, aber nicht die Kontakte"
    ],
    "Dafür haben BYOD-Geräte einen getrennten Bereich. Und das muss vorher aufgeschrieben sein."
   ],
   [
    "Wie bekommen 200 Telefone die WLAN-Einstellungen und eine Mindestlänge für die PIN, ohne dass sie jemand anfasst?",
    [
     "Mit Konfigurationsprofilen aus einem MDM",
     "Mit einer SMS, die das Kennwort enthält",
     "Mit einem Anmeldeskript aus der Domäne",
     "Mit einer Gruppenrichtlinie für mobile Benutzer"
    ],
    "Mobile Device Management, die Verwaltung mobiler Geräte."
   ],
   [
    "Welche Methode ist bei einer SSD nutzlos?",
    [
     "Entmagnetisieren",
     "Schreddern",
     "Secure Erase",
     "Durch jeden Chip bohren"
    ],
    "Eine SSD speichert nichts magnetisch."
   ],
   [
    "Ein Dienstleister vernichtet eure alten Datenträger. Was verlangst du?",
    [
     "Eine Vernichtungsbescheinigung mit den Seriennummern",
     "Ein Foto des Gebäudes, in dem es geschah",
     "Die Telefonnummer des Lkw-Fahrers",
     "Eine Quittung mit dem Gesamtgewicht der Datenträger"
    ],
    "Sie ist dein Beweis, wenn in drei Jahren jemand fragt."
   ],
   [
    "Was macht eine Schnellformatierung mit den Daten?",
    [
     "Sie lässt sie auf dem Datenträger und schreibt ein neues Inhaltsverzeichnis",
     "Sie überschreibt jede Stelle des Datenträgers einmal mit Nullen",
     "Sie verschlüsselt sie mit einem Schlüssel, der danach weggeworfen wird",
     "Sie verschiebt sie für dreißig weitere Tage in den Papierkorb"
    ],
    "Ein kostenloses Wiederherstellungsprogramm kann sie lesen."
   ],
   [
    "Was tust du bei einem neuen Router als Allererstes?",
    [
     "Das Standardkennwort des Administrators ändern",
     "Die SSID vor den Nachbarn verstecken",
     "Port 3389 an deinen Computer weiterleiten",
     "UPnP für alle Geräte einschalten"
    ],
    "Die Standardkennwörter aller Modelle sind öffentlich."
   ],
   [
    "Warum sollte UPnP ausgeschaltet sein?",
    [
     "Geräte können selbst Ports in der Firewall öffnen",
     "Es macht das WLAN für alle anderen Geräte langsamer",
     "Es löscht jede Nacht die Protokolle des Routers",
     "Es zeigt die SSID jedem auf der Straße"
    ],
    "Praktisch für Spielkonsolen, und für Schadsoftware."
   ],
   [
    "Eine Mitarbeiterin will ihren Bürocomputer von zu Hause per Remotedesktop erreichen. Was empfiehlst du?",
    [
     "Ein VPN, und Remotedesktop darin",
     "Portweiterleitung für 3389",
     "Ein abgeschirmtes Subnetz für ihren Computer",
     "Fernverwaltung des Routers aus dem Internet"
    ],
    "Einen offenen Port 3389 finden Angreifer innerhalb von Stunden."
   ],
   [
    "Was ist ein abgeschirmtes Subnetz?",
    [
     "Ein getrenntes Netzwerk für Server, die von außen erreichbar sein müssen",
     "Ein WLAN mit verstecktem Namen für die Mitarbeiter der Firma",
     "Ein Teil des Netzwerks, in dem ein Monitor den ganzen Verkehr zeigt",
     "Eine Kopie der Routerkonfiguration für den Fall eines Ausfalls"
    ],
    "Früher hieß es DMZ."
   ],
   [
    "Was bringt es, die SSID zu verstecken?",
    [
     "Kaum Sicherheit, weil Geräte den Namen verraten, wenn sie danach suchen",
     "Große Sicherheit, weil niemand ohne den Namen einem Netzwerk beitreten kann",
     "Verschlüsselung der Daten, solange der Name in der Firma geheim bleibt",
     "Eine schnellere Verbindung, weil weniger Geräte beitreten wollen"
    ],
    "Eine Möglichkeit für die Prüfung, und kein Ersatz für ein gutes Kennwort."
   ],
   [
    "Der Hash deines Downloads ist anders als der auf der Seite des Herstellers. Was heißt das?",
    [
     "Die Datei ist nicht die, die der Hersteller veröffentlicht hat",
     "Dein Computer war zu langsam, um ihn richtig zu berechnen",
     "Die Datei ist eine neuere Version und deshalb besser",
     "Die Lizenz für das Programm ist noch nicht bezahlt"
    ],
    "Sie ist beschädigt oder wurde verändert. Lösche sie, und lade sie von der echten Seite neu herunter."
   ],
   [
    "Eine Webseite sieht nur bei einem Benutzer kaputt aus. In einem privaten Fenster geht sie. Was ist die wahrscheinliche Ursache?",
    [
     "Der Cache, ein Cookie oder eine Erweiterung",
     "Der Server",
     "Das Netzwerkkabel",
     "Der DNS-Server des Anbieters"
    ],
    "Ein privates Fenster startet ohne alle drei."
   ],
   [
    "Was tut privates Surfen NICHT?",
    [
     "Die besuchten Seiten vor der Firma und dem Anbieter verbergen",
     "Den Verlauf vergessen, wenn das letzte private Fenster geschlossen wird",
     "Ohne die Cookies der normalen Fenster starten",
     "Die besuchten Seiten aus dem Verlauf des Browsers heraushalten"
    ],
    "Es räumt nur auf diesem Computer auf."
   ],
   [
    "Nach dem Entfernen von Adware führen alle Suchen immer noch auf eine fremde Seite, in jedem Browser. Was prüfst du?",
    [
     "Die Proxyeinstellungen von Windows",
     "Die Auflösung des Bildschirms",
     "Den aktiven Energiesparplan",
     "Den Standarddrucker"
    ],
    "Auch die DNS-Server und die hosts-Datei."
   ]
  ]
 }
};
