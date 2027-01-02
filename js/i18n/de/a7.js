/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a7, de. The fields are explained at fill() in js/i18n.js.
export default {
 "a-winfail": {
  "title": "Zwölf Arten, auf die Windows unglücklich ist",
  "body": "Die Prüfung beschreibt ein Symptom und fragt nach dem *ersten* oder *besten* Schritt. Lern die Symptome also zusammen mit ihrem ersten Schritt. Und eine Frage steht über allen: **Was hat sich geändert?**\n\n- **Bluescreen** (BSOD): Windows hat sich selbst angehalten, um die Daten zu schützen. Schreib den **Stoppcode** auf. Neue Hardware, ein neuer Treiber oder kaputter Speicher sind die üblichen Verdächtigen. Geh zum alten Treiber zurück und prüfe den RAM mit `mdsched`.\n- **Schlechtere Leistung**: zuerst der Task-Manager. CPU, Arbeitsspeicher oder Datenträger, eines der drei ist bei 100 Prozent.\n- **Startprobleme**: Die Wiederherstellungsumgebung hat die **Starthilfe**. Sie bietet auch den abgesicherten Modus und die Deinstallation des letzten Updates an.\n- **Kein Betriebssystem gefunden**: Sieh zuerst nach, ob ein USB-Stick steckt. Dann die Startreihenfolge in der Firmware. Erst dann denk an einen toten Datenträger.\n- **Häufiges Herunterfahren**: meistens Hitze oder Strom. Staub, ein Lüfter, der steht, ein loses Kabel. Ereignis 41 im Protokoll sagt nur, *dass* es passiert ist.\n\n- **Dienste starten nicht**: Sieh auf die Abhängigkeiten, das Konto des Dienstes und dessen Kennwort. Das Ereignisprotokoll nennt den Grund.\n- **Anwendungen stürzen ab**: aktualisieren, reparieren, neu installieren, in dieser Reihenfolge. Passiert es auch bei einem anderen Benutzer? Dann ist es das Programm. Nur bei diesem? Dann ist es das Profil.\n- **Warnungen über zu wenig Arbeitsspeicher**: Schließ etwas, such nach einem Leck, und prüfe die Auslagerungsdatei. Passiert es jeden Tag, kauf RAM.\n- **Warnungen über USB-Controller-Ressourcen**: „Not enough USB controller resources“. Zu viele Geräte hängen an einem Controller. Steck einige davon in andere Buchsen, am besten USB 2.0, oder entferne einen Hub.\n- **Instabiles System**: Abstürze ohne Muster. `sfc /scannow`, dann `DISM`, dann der Speichertest.\n- **Langsames Laden des Profils**: Die Anmeldung dauert Minuten. Ein Profil mit 40 GB auf dem Desktop, ein servergespeichertes Profil über eine langsame Leitung, oder ein Anmeldeskript, das einen Server sucht, den es nicht mehr gibt.\n- **Abweichende Uhrzeit**: Die Uhr geht falsch. Klingt harmlos, und dann kann sich niemand mehr anmelden, weil Kerberos höchstens fünf Minuten Unterschied annimmt. Zeitserver, und bei einem alten Computer die kleine Batterie auf der Hauptplatine.\n\n## Abgesicherter Modus\n\nIm **abgesicherten Modus** startet Windows mit dem Allernötigsten. Ist der Fehler dort weg, ist ein Treiber oder ein Programm schuld und nicht Windows und nicht die Hardware. Das ist keine Reparatur. Es ist die beste Frage, die du stellen kannst.\n\n## Die Reihenfolge der Prüfung\n\nVom Kleinen zum Großen: neu starten, aktualisieren, die letzte Änderung deinstallieren, reparieren, wiederherstellen, neu installieren. Eine Antwort, die mit „Windows neu installieren“ beginnt, ist fast immer falsch, außer bei Rootkits."
 },
 "a-winfail-match": {
  "title": "Was tust du zuerst?",
  "body": "Das Wort *zuerst* entscheidet. Auch spätere Schritte können richtig sein, aber danach wurde nicht gefragt.",
  "key": "Erst der billige, harmlose Schritt, der eine Frage beantwortet. Dann der große.",
  "ask": "Erster Schritt",
  "rows": [
   [
    "„Kein Betriebssystem gefunden“, heute Morgen, auf einem Computer, der gestern lief",
    "USB-Sticks abziehen und die Startreihenfolge prüfen"
   ],
   [
    "Bluescreens seit dem neuen Grafiktreiber von gestern",
    "Den Treiber zurücksetzen"
   ],
   [
    "Der Computer schaltet sich unter Last nach 20 Minuten aus, und der Lüfter ist still",
    "Die Kühlung prüfen"
   ],
   [
    "Ein Programm stürzt ab, aber nur bei einem von drei Benutzern des Computers",
    "Das Profil dieses Benutzers ansehen"
   ],
   [
    "„Not enough USB controller resources“",
    "Einige Geräte an andere Buchsen stecken"
   ],
   [
    "Niemand in der Filiale kann sich anmelden, und die Uhren gehen 20 Minuten nach",
    "Die Zeitsynchronisierung reparieren"
   ],
   [
    "Ein Dienst startet seit der Kennwortänderung vom Freitag nicht",
    "Das Anmeldekonto des Dienstes prüfen"
   ]
  ]
 },
 "a-sc-safeboot": {
  "title": "Alles ist groß und hässlich",
  "body": "„Seit gestern sieht mein Computer aus wie 1998. In allen vier Ecken steht *Safe Mode*, das Internet ist weg, und ich habe ihn elfmal neu gestartet!“ Daniel Okafor wollte gestern selbst ein Problem lösen, mit einem Video aus dem Internet.\n\nDer abgesicherte Modus ist nicht kaputt. Jemand hat in die Startkonfiguration geschrieben, dass Windows **immer** so starten soll. Im Fenster von *msconfig* ist das ein kleines Häkchen. Und das Video hat wahrscheinlich noch etwas anderes empfohlen.",
  "key": "Überlebt ein seltsamer Zustand jeden Neustart, ist er eine Einstellung. Such, wer sie geschrieben hat, und dann, was er noch geschrieben hat.",
  "hint": "bcdedit zeigt die Startkonfiguration, und eine ihrer Zeilen gehört dort nicht hin. Such dann nach Diensten, die deaktiviert sind, obwohl sie es nicht sein sollten.",
  "goals": [
   "Windows startet wieder normal: Der Wert `safeboot` ist aus der Startkonfiguration verschwunden.",
   "Der Druckdienst, den das Video abgeschaltet hat, startet wieder automatisch und läuft.",
   "`C:\\Users\\{user}\\Documents\\note.txt` enthält die Zeilen `Cause:` und `Fix:`."
  ]
 },
 "a-mobilefail": {
  "title": "Das Telefon will nicht",
  "body": "Bei Telefonen ist die Erste Hilfe kurz und fast immer dieselbe. Du lernst sie einmal, und sie deckt drei Viertel aller Tickets ab.\n\n- **1.** Die App ganz schließen und wieder öffnen\n- **2.** Das Telefon neu starten\n- **3.** Die App aktualisieren, dann das System\n- **4.** Den Cache der App leeren (Android), oder die App löschen und neu installieren. Frag vorher nach ihren Daten!\n- **5.** Die Netzwerkeinstellungen zurücksetzen\n- **6.** Auf Werkseinstellungen zurücksetzen, und nur mit Sicherung\n\n## Die Symptome\n\n- **App öffnet sich nicht, stürzt ab oder lässt sich nicht schließen**: Schritte 1 bis 4. Passiert es seit heute Morgen allen, ist es die App, und du wartest auf das Update.\n- **App lässt sich nicht installieren oder aktualisieren**: Ist genug Speicher da? Ist das System zu alt? Blockiert das MDM? Ist WLAN da, und ist das Konto des Stores angemeldet?\n- **Reagiert langsam**: Speicher fast voll, zu viele Apps im Hintergrund, oder das Telefon ist heiß.\n- **Das System aktualisiert sich nicht**: Es will Speicher, WLAN und einen mindestens halb vollen Akku oder ein Ladegerät. Und manche Geräte bekommen einfach keine Updates mehr.\n- **Akkulaufzeit**: *Einstellungen, Batterie* zeigt, wer frisst. Zuerst die Bildschirmhelligkeit, dann Apps mit Standort im Hintergrund, dann das Alter des Akkus.\n- **Zufällige Neustarts**: eine App, die Hitze, oder ein Akku, der sich aufbläht. Wölbt sich das Gehäuse, schalte es aus, lade es nicht mehr, und drück nicht darauf.\n\n## Verbindungen\n\n- **Bluetooth**: eingeschaltet? Sichtbar? Schon mit jemand anderem gekoppelt? Vergiss das Gerät und kopple es neu.\n- **WLAN**: Flugmodus an und aus. Das Netzwerk vergessen und neu beitreten. Richtiges Kennwort, richtige Reichweite?\n- **NFC** (Nahfeldkommunikation, zum Bezahlen und für Ausweise): eingeschaltet, das Telefon entsperrt, die richtige Stelle hinten, und keine dicke Hülle mit Metallplatte.\n- **Der Bildschirm dreht sich nicht**: die Ausrichtungssperre. Es ist fast immer die Ausrichtungssperre. Danach die App selbst, denn manche kennen nur eine Richtung."
 },
 "a-mobilesec": {
  "title": "Wenn das Telefon für jemand anderen arbeitet",
  "body": "Die Zeichen sind leise. Niemand ruft an und sagt: „Ich bin gehackt worden.“ Die Leute sagen: „Mein Akku ist mittags leer, und mein Datenvolumen ist nach zehn Tagen verbraucht.“\n\n## Woher der Ärger kommt\n\n- **Inoffizielle App-Stores** und Dateien, die von Hand installiert wurden (APK). Auch die offiziellen Stores machen Fehler, aber sie prüfen.\n- **Entwicklermodus**: für Entwickler sinnvoll, und für alle anderen öffnet er Türen.\n- **Root-Zugriff** auf Android und **Jailbreak** auf dem iPhone: Der Besitzer hat die Schlösser des Systems entfernt, und jetzt stehen sie auch allen anderen offen. Viele MDMs weisen so ein Gerät ab, und sie haben recht.\n- **Bösartige Apps** und **App-Spoofing**: Die App sieht aus wie die der Bank, heißt fast genauso, und der Entwickler nennt sich *Bank Apps Inc 2*.\n\n## Woran du es merkst\n\n- **Hoher Netzwerkverkehr**, oder eine **Meldung über das Datenlimit** mitten im Monat\n- **Langsame Reaktionen**, warm in der Tasche, obwohl es niemand benutzt\n- **Eingeschränktes oder kein Internet**, weil der ganze Verkehr durch ein fremdes VPN oder einen fremden Proxy geht\n- **Sehr viel Werbung**, auch außerhalb des Browsers\n- **Falsche Sicherheitswarnungen**: „Ihr Telefon hat 13 Viren! Rufen Sie jetzt an!“ Keine Webseite kann Viren zählen. Schließ den Tab\n- **Unerwartetes Verhalten** von Apps: Sie öffnen sich von selbst oder wollen Rechte, die sie nicht brauchen. Eine Taschenlampe braucht deine Kontakte nicht\n- **Durchgesickerte persönliche Dateien oder Daten**: Jemand weiß etwas, das nur auf diesem Telefon war\n\n## Was du tust\n\nFlugmodus. Sieh dir die neuesten Apps an und die mit vielen Rechten. Lösche, was nicht dorthin gehört, auch unbekannte VPN-Profile und Geräteadministratoren. Aktualisieren. Scannen. Ändere die Kennwörter von einem **anderen** Gerät aus. Und wenn du nicht sicher bist: Werkseinstellungen, und neu einrichten, und *nicht* aus einer Sicherung, die die App vielleicht auch enthält."
 },
 "a7-check": {
  "title": "Wissenstest: Windows und Telefone in Not",
  "q": [
   [
    "Morgens zeigt ein Computer „Kein Betriebssystem gefunden“. Gestern lief er. Was tust du zuerst?",
    [
     "USB-Sticks entfernen und die Startreihenfolge prüfen",
     "Die Festplatte durch eine neue ersetzen",
     "Windows von einem USB-Stick neu installieren",
     "Das BIOS auf die neueste Version aktualisieren"
    ],
    "Oft versucht der Computer einfach, vom Falschen zu starten."
   ],
   [
    "Seit einem Update des Netzwerktreibers zeigt ein Laptop Bluescreens. Was ist der beste erste Schritt?",
    [
     "Den Treiber zurücksetzen",
     "Windows neu installieren",
     "Arbeitsspeicher hinzufügen",
     "Das Netzwerkkabel ersetzen"
    ],
    "Was hat sich geändert? Der Treiber. Mach also genau das rückgängig."
   ],
   [
    "Ein Fehler verschwindet im abgesicherten Modus. Was sagt dir das?",
    [
     "Ein Treiber oder ein Programm ist schuld",
     "Der Arbeitsspeicher ist kaputt",
     "Das Netzteil ist zu schwach",
     "Windows ist nicht aktiviert"
    ],
    "Der abgesicherte Modus lädt nur das Allernötigste. Die Hardware ist dieselbe."
   ],
   [
    "Ein Computer schaltet sich ohne Meldung aus, vor allem bei großen Berechnungen. Was vermutest du?",
    [
     "Überhitzung",
     "Einen falschen DNS-Server",
     "Ein volles Postfach",
     "Ein abgelaufenes Kennwort"
    ],
    "Staub, ein toter Lüfter oder alte Wärmeleitpaste."
   ],
   [
    "Warum kann eine falsche Uhr Anmeldungen in einer Domäne verhindern?",
    [
     "Kerberos nimmt nur einen kleinen Zeitunterschied an",
     "Das Kennwort wird aus der aktuellen Uhrzeit berechnet",
     "DNS-Server beantworten keine Anfragen aus der Vergangenheit",
     "Der Bildschirmschoner sperrt den Computer zu früh"
    ],
    "Standardmäßig fünf Minuten."
   ],
   [
    "„Not enough USB controller resources“ erscheint nach der dritten Kamera. Was hilft?",
    [
     "Einige Geräte an andere Anschlüsse stecken, zum Beispiel USB 2.0",
     "Die USB-Sticks mit NTFS statt exFAT formatieren",
     "Mehr Arbeitsspeicher einbauen, damit mehr Platz für USB ist",
     "Die Firewall für alle Geräte abschalten, die USB benutzen"
    ],
    "Die Geräte teilen sich die Ressourcen eines Controllers."
   ],
   [
    "Eine Benutzerin wartet bei jeder Anmeldung vier Minuten, ihre Kollegen nicht. Was siehst du dir an?",
    [
     "Die Größe ihres Profils und ihr Anmeldeskript",
     "Den Energiesparplan des Domänencontrollers",
     "Die Lizenz von Windows auf ihrem Computer",
     "Das Kabel zwischen Monitor und PC"
    ],
    "Langsames Laden des Profils betrifft eine Person und reist mit ihr."
   ],
   [
    "Windows stürzt unregelmäßig ab, und jedes Mal wird etwas anderes genannt. Was prüfst du nach den Systemdateien?",
    [
     "Den Arbeitsspeicher, mit der Windows-Speicherdiagnose",
     "Den Cache des Browsers, mit dessen Einstellungen",
     "Die Zeitzone, mit der Systemsteuerung",
     "Den freien Platz, mit der Datenträgerbereinigung"
    ],
    "Kaputter RAM erzeugt Fehler ohne Muster."
   ],
   [
    "Eine App auf einem Telefon stürzt bei einem Benutzer seit heute Morgen ab. Was tust du zuerst?",
    [
     "Sie ganz schließen und wieder öffnen",
     "Das Telefon auf Werkseinstellungen zurücksetzen",
     "Einen neuen Akku bestellen",
     "Das MDM entfernen"
    ],
    "Kleine Schritte zuerst."
   ],
   [
    "Der Bildschirm eines Tablets dreht sich nicht. Was ist der wahrscheinlichste Grund?",
    [
     "Die Ausrichtungssperre ist eingeschaltet",
     "Der Akku ist zu alt dafür",
     "Das WLAN-Signal ist zu schwach",
     "Der Speicher ist fast voll"
    ],
    "Einmal wischen und einmal tippen."
   ],
   [
    "Ein Telefon installiert das Systemupdate nicht. Nenne die üblichen Gründe.",
    [
     "Zu wenig Speicher, kein WLAN oder ein schwacher Akku",
     "Zu viele Kontakte oder zu viele Kalender",
     "Bluetooth oder NFC ist eingeschaltet",
     "Der Bildschirm ist zu hell oder gesprungen"
    ],
    "Und für alte Geräte gibt es gar kein Update mehr."
   ],
   [
    "Die Rückseite eines Telefons wölbt sich. Was tust du?",
    [
     "Ausschalten, nicht mehr laden und den Akku richtig entsorgen",
     "Es vorsichtig flach drücken und eine enge Hülle darum legen",
     "Es einmal ganz laden und dann bis auf null leerlaufen lassen",
     "Es eine Nacht ins Gefrierfach legen, damit die Schwellung zurückgeht"
    ],
    "Ein aufgeblähter Akku kann Feuer fangen."
   ],
   [
    "Ein iPhone in der Firma hat einen Jailbreak. Warum weist das MDM es ab?",
    [
     "Der Schutz des Systems wurde entfernt",
     "Das Telefon ist langsamer als vorher",
     "Der Speicher ist größer, als das MDM verwalten kann",
     "Die Garantie des Herstellers ist erloschen"
    ],
    "Was der Besitzer öffnen kann, können andere auch öffnen."
   ],
   [
    "Eine Webseite sagt einem Benutzer: „13 Viren gefunden! Rufen Sie diese Nummer an!“ Was ist das?",
    [
     "Eine falsche Sicherheitswarnung",
     "Eine Meldung des Antivirenprogramms",
     "Eine Meldung des Betriebssystems",
     "Ein Windows-Update"
    ],
    "Eine Webseite kann ein Gerät nicht untersuchen. Schließ den Tab, und ruf nicht an."
   ],
   [
    "Das Datenvolumen eines Telefons ist nach einer Woche verbraucht, obwohl der Besitzer es benutzt wie immer. Wonach suchst du?",
    [
     "Nach einer App, die im Hintergrund Daten sendet",
     "Nach einem Lautsprecher, der immer eingeschaltet ist",
     "Nach einer falschen Sprach- oder Regionseinstellung",
     "Nach einer SIM-Karte, die zu alt für 5G ist"
    ],
    "Viel Verkehr ohne Grund ist ein typisches Zeichen."
   ]
  ]
 },
 "a-pcsec": {
  "title": "Der Computer benimmt sich seltsam",
  "body": "In diesem Lernziel geht es um den Moment, *bevor* du weißt, dass es Schadsoftware ist. Links stehen die Symptome, und rechts, was sie bedeuten.\n\n- **Kein Zugang zum Netzwerk**, obwohl das Kabel steckt: ein Proxy, ein geänderter DNS-Server, oder Schadsoftware, die sich vor Updates schützt.\n- **Desktopwarnungen** und **falsche Warnungen zu deinem Antivirus**: „Ihr Schutz ist abgelaufen!“, mit einem Knopf. Die echte Windows-Sicherheit zeigt ihre Meldungen in ihrem eigenen Fenster und will nie eine Kreditkarte.\n- **Veränderte Dateien**: umbenannte Dateien, fehlende Dateien, Dateien, die niemand mehr öffnen kann. Haben plötzlich *alle* eine neue Endung, ist das Ransomware, und jede Sekunde zählt. Zieh das Kabel. Schalte den Computer nicht aus, denn vielleicht finden die Fachleute den Schlüssel noch im Arbeitsspeicher.\n- **Unerwünschte Benachrichtigungen** in der Ecke des Bildschirms: meistens harmlos. Jemand hat einer Webseite erlaubt, sie zu senden. Nimm die Erlaubnis im Browser zurück.\n- **Updates schlagen fehl**, immer wieder: manchmal ein voller Datenträger, und manchmal jemand, der nicht will, dass die Lücke geschlossen wird.\n\n## Im Browser\n\n- **Zufällige oder häufige Popups**: eine Erweiterung, oder Adware.\n- **Zertifikatswarnungen** auf *allen* Seiten: Die Uhr geht falsch, oder jemand sitzt in der Mitte. Auf *einer* Seite: Ihr Zertifikat ist abgelaufen.\n- **Umleitung**: Du suchst das eine und landest woanders. Erweiterung, Proxy, DNS, hosts-Datei, in dieser Reihenfolge.\n- **Langsamer Browser**: zu viele Erweiterungen, ein voller Cache, oder ein Kryptominer in einem Tab.\n\nUnd wenn es Schadsoftware ist: Du kennst die zehn Schritte. Hinsehen, isolieren, den Rückweg schließen, bereinigen, aktualisieren, scannen, wenn nötig neu installieren, planen, sichern, erklären."
 },
 "a-pcsec-match": {
  "title": "Seltsam, aber was ist es?",
  "body": "Welche Erklärung passt am besten?",
  "key": "Eine Seite, ein Browser oder der ganze Computer? Die Größe des Kreises sagt dir, wo du suchen musst.",
  "ask": "Erklärung",
  "rows": [
   [
    "Jede Webseite zeigt eine Zertifikatswarnung, und das Datum des Computers sagt 2019",
    "Die Uhr geht falsch"
   ],
   [
    "Alle Dokumente heißen jetzt `.locked`, und es gibt eine Textdatei mit einer Forderung",
    "Ransomware"
   ],
   [
    "In der Ecke des Bildschirms erscheinen Meldungen über Gewinne, mit dem Namen einer Webseite",
    "Eine Webseite darf Benachrichtigungen senden"
   ],
   [
    "Die Suche führt in allen Browsern auf eine fremde Seite, auch nach deren Neuinstallation",
    "Ein geänderter Proxy oder DNS-Server"
   ],
   [
    "Nur eine Webseite zeigt eine Zertifikatswarnung, bei allen in der Firma",
    "Das Zertifikat dieser Webseite ist abgelaufen"
   ],
   [
    "Auf jeder Seite erscheint neue Werbung, nur in einem Browser",
    "Eine bösartige Erweiterung"
   ],
   [
    "Eine Seite im Vollbild mit einer Sirene und einer Telefonnummer",
    "Eine falsche Sicherheitswarnung"
   ]
  ]
 },
 "a-notify": {
  "title": "Wie groß ist der Kreis?",
  "body": "„Nur die Seite meiner Bank sieht anders aus. Alle anderen sind normal. Und meine Kollegin sieht die richtige.“ Eine Seite, ein Computer. Das ist ein kleiner Kreis, und ein ernster.\n\nWenn nur ein Name an den falschen Ort führt, und nur auf einem Computer, hat jemand geantwortet, bevor DNS gefragt wurde. Die Datei `hosts` wird immer zuerst gelesen. Angreifer mögen sie, weil nie jemand hineinsieht. In einem gesunden Windows enthält sie nur Zeilen, die mit `#` beginnen.\n\nNachdem du sie repariert hast, leere den DNS-Cache, denn Windows merkt sich die falsche Antwort eine Weile. Und dann kommt der unangenehme Satz: Wer sich auf dieser Seite angemeldet hat, muss heute noch die Bank anrufen.",
  "task": "Sieh in `C:\\Windows\\System32\\drivers\\etc\\hosts` hinein. Entferne die fremde Zeile, und behalte den Kommentar. Leere dann den DNS-Cache.",
  "key": "Ein Name, ein Computer: Sieh in die hosts-Datei. Und ruf die Bank an.",
  "anatomy": [
   "das private Adressbuch dieses Computers",
   "vergessen, was gemerkt wurde"
  ]
 },
 "a7-check2": {
  "title": "Wissenstest: Ist das ein Angriff?",
  "q": [
   [
    "In einer Sekunde bekommen alle Dateien auf einer Freigabe die Endung `.crypt`. Was tust du zuerst?",
    [
     "Den Computer, der das tut, vom Netzwerk trennen",
     "Den Hersteller von Windows anrufen und einen Fall eröffnen",
     "Den Dateiserver neu starten, damit der Prozess endet",
     "Die Dateien zurück umbenennen, bevor es jemand merkt"
    ],
    "Jede Sekunde kostet weitere Dateien. Lass ihn eingeschaltet, für die Fachleute."
   ],
   [
    "Jede Webseite zeigt eine Zertifikatswarnung. Was prüfst du zuerst?",
    [
     "Datum und Uhrzeit des Computers",
     "Die Lizenz des Browsers",
     "Den freien Platz auf dem Datenträger",
     "Das Tastaturlayout"
    ],
    "Zertifikate haben einen Anfang und ein Ende. Mit einem falschen Datum sind alle ungültig."
   ],
   [
    "Kleine Fenster mit Werbung erscheinen unten rechts, auch wenn der Browser geschlossen ist. Ein Webseitenname steht darin. Was ist die Ursache?",
    [
     "Der Benutzer hat der Webseite erlaubt, Benachrichtigungen zu senden",
     "Ein Rootkit hat den Desktop von Windows ersetzt",
     "Windows Update macht Werbung für seine neue Version",
     "Der Monitor zeigt Meldungen seines Herstellers"
    ],
    "Nimm die Erlaubnis in den Einstellungen des Browsers zurück."
   ],
   [
    "Nur ein Computer zeigt für die Bank eine falsche Seite, und nur für diesen einen Namen. Wo siehst du nach?",
    [
     "In der hosts-Datei",
     "Im Router der Firma",
     "In der Lizenz von Windows",
     "In der Datenträgerverwaltung"
    ],
    "hosts wird vor DNS gelesen."
   ],
   [
    "„Ihr Antivirus ist abgelaufen! Jetzt bezahlen!“ erscheint in einem Browserfenster. Was ist richtig?",
    [
     "Es ist eine falsche Warnung. Schließ das Fenster, und sieh dann in die Windows-Sicherheit",
     "Sie ist echt. Bezahl schnell, denn ohne Schutz ist alles verloren",
     "Sie ist wahrscheinlich echt. Ruf die Nummer an, und frag die netten Leute dort",
     "Es ist ein Fehler des Antivirenprogramms. Deinstalliere es, und starte den Computer neu"
    ],
    "Echte Meldungen kommen nicht aus einer Webseite."
   ],
   [
    "Windows-Updates schlagen seit Wochen fehl, und die Seiten der Antivirenfirmen öffnen sich nicht. Alle anderen Seiten schon. Was vermutest du?",
    [
     "Schadsoftware, die sich selbst schützt",
     "Eine langsame Verbindung",
     "Ein volles Postfach",
     "Einen alten Monitor"
    ],
    "Sie blockiert genau das, was ihr schaden könnte."
   ],
   [
    "Suchen werden umgeleitet, aber nur in einem von zwei Browsern. Was ist die wahrscheinlichste Ursache?",
    [
     "Eine Erweiterung in diesem Browser",
     "Der DNS-Server",
     "Die hosts-Datei",
     "Der Proxy von Windows"
    ],
    "Die anderen würden beide Browser betreffen."
   ],
   [
    "Ein Tab macht den Lüfter laut und den Computer langsam. Wird er geschlossen, ist alles still. Was könnte das sein?",
    [
     "Ein Kryptominer in der Webseite",
     "Ein Bootsektorvirus",
     "Ein kaputter Lüfter",
     "Ein voller Datenträger"
    ],
    "Er rechnet, solange der Tab offen ist."
   ],
   [
    "Warum sollte ein Computer mit Ransomware nicht sofort ausgeschaltet werden?",
    [
     "Der Schlüssel ist vielleicht noch im Arbeitsspeicher, und er ist ein Beweis",
     "Die Garantie erlischt, wenn er während eines Angriffs ausgeschaltet wird",
     "Windows würde beim Start alle verschlüsselten Dateien löschen",
     "Die Angreifer würden es merken und mehr Geld verlangen"
    ],
    "Isoliere ihn, und überlass die Entscheidung dem Notfallteam."
   ],
   [
    "Du hast Adware entfernt. Was gehört danach zu einer vollständigen Prüfung?",
    [
     "Proxy, DNS-Server, hosts-Datei und Erweiterungen",
     "Nur die Verknüpfungen auf dem Desktop des Benutzers",
     "Auflösung, Farben und Helligkeit des Monitors",
     "Die Namen aller Ordner unter Program Files"
    ],
    "Die Einstellungen bleiben zurück, wenn das Programm weg ist."
   ]
  ]
 }
};
