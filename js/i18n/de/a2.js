/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a2, de. The fields are explained at fill() in js/i18n.js.
export default {
 "a-tools": {
  "title": "Die Fenster hinter der Befehlszeile",
  "body": "Du hast gelernt, Windows mit Befehlen zu fragen. Deine Benutzer, deine Kollegen und die Prüfung klicken gern. Jedes dieser Fenster hat einen kurzen Namen, und dieser Name ist der schnellste Weg dorthin: Drück die **Windows-Taste und R**, tippe den Namen, drück die Eingabetaste. Am Telefon ist das Gold wert, weil niemand etwas suchen muss.\n\n## Task-Manager\n\n`Ctrl+Shift+Esc`. **Prozesse**: wer den Computer gerade benutzt, und der Knopf, um es zu beenden. **Leistung**: Kurven für CPU, Arbeitsspeicher, Datenträger und Netzwerk. **Autostart**: was bei der Anmeldung startet, und die Stelle, an der du einen langsamen Start schnell machst. **Benutzer**: wer sonst noch angemeldet ist. **Dienste**: eine kurze Liste, mit Rechtsklick zum Starten und Beenden.\n\n## Die Konsolen des Administrators\n\nSie wohnen alle im selben Rahmen, der **Microsoft Management Console** (`mmc`), und du kannst darin deine eigene Sammlung bauen.\n\n- `eventvwr.msc`: Ereignisanzeige, das Tagebuch des Computers\n- `diskmgmt.msc`: Datenträgerverwaltung, für Partitionen und Laufwerksbuchstaben\n- `taskschd.msc`: Aufgabenplanung\n- `devmgmt.msc`: Geräte-Manager. Ein gelbes Zeichen heißt: Der Treiber fehlt oder ist falsch\n- `certmgr.msc`: die Zertifikate des Benutzers\n- `lusrmgr.msc`: Lokale Benutzer und Gruppen. Nicht in Home\n- `perfmon.msc`: Leistungsüberwachung, die Werte über Stunden aufzeichnet\n- `gpedit.msc`: der Editor für lokale Gruppenrichtlinien. Nicht in Home\n\n## Die übrigen Werkzeuge\n\n- `msinfo32.exe`: Systeminformationen. Alles über den Computer auf einer Seite, gut zum Exportieren\n- `resmon.exe`: Ressourcenmonitor. Welches Programm liest in diesem Moment welche Datei?\n- `msconfig.exe`: Systemkonfiguration. Abgesicherter Modus beim nächsten Start, und ein „sauberer Start“ ohne fremde Dienste\n- `cleanmgr.exe`: Datenträgerbereinigung\n- `dfrgui.exe`: Defragmentieren und optimieren. Nur Festplatten mit drehender Scheibe werden defragmentiert. Eine SSD bekommt stattdessen ein TRIM, und Windows kennt den Unterschied\n- `regedit.exe`: der Registrierungs-Editor. Kein Rückgängig, keine Rückfrage. Exportiere den Schlüssel, bevor du ihn änderst\n\nWas ist besser, das Fenster oder der Befehl? Für einen Computer und einen Blick: das Fenster. Für zehn Computer, für eine Notiz im Ticket oder für etwas, das du nächste Woche wieder tust: der Befehl. Profis benutzen beides, und sie kennen beide Namen."
 },
 "a-tools-match": {
  "title": "Windows-Taste, R, und dann?",
  "body": "Jemand beschreibt ein Problem. Welchen Namen tippst du in das kleine Feld?",
  "key": "Windows-Taste, R, Name, Eingabe. Der schnellste Weg für dich, und am Telefon der am leichtesten zu erklärende.",
  "ask": "Werkzeug",
  "rows": [
   [
    "Ein neuer Scanner hat ein gelbes Zeichen, und sein Treiber fehlt",
    "devmgmt.msc"
   ],
   [
    "Der Computer ist letzte Nacht neu gestartet, und du willst wissen, warum",
    "eventvwr.msc"
   ],
   [
    "Ein zweites Laufwerk ist eingebaut, hat aber keinen Buchstaben",
    "diskmgmt.msc"
   ],
   [
    "Ein altes Programm muss jede Nacht um zwei laufen",
    "taskschd.msc"
   ],
   [
    "Der Computer muss einmal ohne alle fremden Dienste starten",
    "msconfig.exe"
   ],
   [
    "Du brauchst eine vollständige Liste der Hardware als Datei",
    "msinfo32.exe"
   ],
   [
    "Ein lokales Konto muss Mitglied einer Gruppe werden",
    "lusrmgr.msc"
   ],
   [
    "Du willst sehen, welches Programm gerade auf den Datenträger schreibt, Datei für Datei",
    "resmon.exe"
   ]
  ],
  "after": "Im Labor antworten die meisten dieser Namen mit dem Befehl, der dasselbe tut. Probiere `eventvwr.msc` in einer beliebigen Lektion."
 },
 "a-commands": {
  "title": "Dreiundzwanzig Befehle, die die Prüfung sehen will",
  "body": "Die meisten hast du in Teil 1 benutzt. Hier sind sie zusammen, sortiert nach der Frage, die sie beantworten. Kommt dir einer fremd vor, geh zu seiner Lektion zurück. In der Prüfung siehst du die Ausgabe eines Befehls und musst sagen, was nicht stimmt.\n\n- **Wo bin ich, und was ist hier?** `cd`, `dir`\n- **Funktioniert das Netzwerk?** `ipconfig` (meine Adresse), `ping` (antwortet der andere), `tracert` (welcher Weg), `pathping` (wo auf dem Weg gehen Pakete verloren), `nslookup` (wer steckt hinter einem Namen), `netstat` (wer ist mit mir verbunden)\n- **Wie verbinde ich ein Laufwerk?** `net use Z: \\\\FS01\\Public`\n- **Ist der Datenträger gesund?** `chkdsk` sieht nach, `chkdsk /f` repariert, `chkdsk /r` sucht auch nach fehlerhaften Sektoren und braucht Stunden\n- **Wie bereite ich einen Datenträger vor?** `diskpart`, `format`\n- **Dateien und Ordner:** `md` erstellt einen Ordner, `rmdir` entfernt einen (`/s` mit allem darin), `robocopy` kopiert ganze Bäume und macht weiter, wo es unterbrochen wurde\n- **Wer und was ist dieser Computer?** `hostname`, `whoami`, `winver`, `net user`\n- **Ist das System in Ordnung?** `sfc /scannow` repariert Systemdateien, `gpupdate /force` holt die Richtlinien neu, `gpresult /r` zeigt, welche gelten\n\nUnd der eine, der bei allen anderen hilft: **der Name, gefolgt von `/?`**. Das geht ohne Internet, ohne Kollegen und ohne Peinlichkeit. Niemand kennt alle Schalter von `robocopy`. Profis wissen, dass es einen Schalter gibt und wo er steht.\n\n## Drei Fallen\n\n`sfc` und `chkdsk` brauchen ein Fenster mit erhöhten Rechten. `ping` beweist weniger, als es scheint: Viele Firewalls antworten nicht darauf, und der Dienst dahinter läuft tadellos. Und `ipconfig /release` in einer Fernsitzung ist das Geräusch eines Astes, der abgesägt wird, während du darauf sitzt."
 },
 "a-netuse": {
  "title": "Ein Laufwerksbuchstabe, und wohin er führt",
  "body": "Der öffentliche Ordner liegt auf dem Server, und sein richtiger Name ist lang. `net use` gibt ihm einen Buchstaben, und von da an sieht er aus wie ein eigenes Laufwerk. Die meisten Benutzer glauben, `Z:` sei ein Datenträger in ihrem Computer. Es ist eine Verknüpfung mit einem Buchstaben auf dem Rücken.\n\nOhne etwas dahinter zeigt `net use` die Liste: welcher Buchstabe wohin führt und ob die Verbindung lebt. Das ist der erste Befehl, wenn jemand sagt: „Mein Z-Laufwerk ist weg.“ `/persistent:yes` bringt das Laufwerk nach der nächsten Anmeldung zurück, und `/delete` entfernt es.",
  "task": "Verbinde den Buchstaben `P:` mit der Freigabe `\\\\FS01\\Public`, und zwar so, dass er nach der nächsten Anmeldung wiederkommt. Zeig die Liste und sieh nach, was darin ist.",
  "key": "Ein Netzlaufwerk ist eine Verknüpfung mit einem Buchstaben. net use zeigt, wohin sie führt.",
  "linux": "`mount -t cifs //fs01/public /mnt/public`, oder eine Zeile in `/etc/fstab`.",
  "anatomy": [
   "alle Verbindungen zeigen",
   "der Buchstabe",
   "Server und Freigabe",
   "nach der nächsten Anmeldung wieder"
  ]
 },
 "a-settings": {
  "title": "Zwei Häuser für dieselben Einstellungen",
  "body": "Windows hat zwei Orte für Einstellungen, weil sich nie jemand getraut hat, das alte Haus abzureißen. Die **Systemsteuerung** ist von 1985 und steht noch. Die **Einstellungen** sind das neue. Die Prüfung fragt nach beiden, und deine Benutzer werden sie dein ganzes Berufsleben lang verwechseln.\n\n## Die Systemsteuerung\n\nÖffne sie mit `control`.\n\n- **Internetoptionen**: Proxy, Zertifikate und Reste des alten Browsers, die manche Programme noch lesen\n- **Geräte und Drucker**, **Programme und Features** (deinstallieren), **Netzwerk- und Freigabecenter** (Adapter, und wer diesen Computer sehen kann)\n- **System**, **Geräte-Manager**, **Windows Defender Firewall**, **Benutzerkonten**\n- **Mail**: die Profile von Outlook. Es erscheint nur, wenn das klassische Outlook installiert ist, und es ist das am besten versteckte Heilmittel gegen „Outlook geht nicht auf“\n- **Sound**: welches Mikrofon, welcher Lautsprecher. Die Hälfte aller „Keiner hört mich“ endet hier\n- **Indizierungsoptionen**: Wenn die Suche nichts findet, lass den Index neu aufbauen\n- **Verwaltung**, heute **Windows-Tools** genannt: alle Konsolen in einem Ordner\n- **Erleichterte Bedienung**: große Schrift, Sprachausgabe, Kontrast. In den Einstellungen heißt sie **Barrierefreiheit**\n\nDie **Explorer-Optionen** verdienen auf jedem neuen Computer eines Technikers einen Besuch. Zeig **ausgeblendete Dateien** an, und schalte *Erweiterungen bei bekannten Dateitypen ausblenden* ab. Sonst sieht `invoice.pdf.exe` aus wie `invoice.pdf`, und genau darauf hofft ihr Urheber. Die Karte *Allgemein* entscheidet, wo der Explorer öffnet und ob ein Klick oder zwei eine Datei öffnen, und *Ansicht* hat die lange Liste.\n\n**Energieoptionen**: Ein **Energiesparplan** ist ein Ausgleich zwischen Tempo und Akku.\n\n- **Energie sparen**, auch **Standby** oder Anhalten genannt: Alles bleibt im Arbeitsspeicher, und der braucht ein wenig Strom. In einer Sekunde wach.\n- **Ruhezustand**: Der Arbeitsspeicher wird auf den Datenträger geschrieben, und der Computer ist wirklich aus. Langsamer, und sicher für eine Woche in der Tasche.\n- **Auswählen, was beim Zuklappen geschieht**: die erste Frage bei jedem Laptop mit zweitem Monitor.\n- **Schnellstart aktivieren**: ein halber Ruhezustand beim Herunterfahren. Deshalb ändert „Ich habe ihn aus- und wieder eingeschaltet“ manchmal nichts. *Neu starten* ist der wirkliche Neuanfang.\n- **Selektives USB-Energiesparen**: schickt stille USB-Geräte schlafen. Manche wachen nie wieder auf, und dann schaltest du es ab.\n\n## Einstellungen\n\n`Windows key + I`. Die Räume heißen: **System**, **Geräte** (Bluetooth, Drucker, Maus), **Netzwerk und Internet**, **Personalisierung** (Farben, Hintergrund, Sperrbildschirm), **Apps**, **Konten**, **Zeit und Sprache**, **Spielen**, **Barrierefreiheit**, **Datenschutz** und, in Windows 10, **Update und Sicherheit**. Windows 11 hat den letzten geteilt: *Windows Update* steht allein, und *Datenschutz und Sicherheit* gehört zusammen.\n\nUnter **Datenschutz** liegt die Antwort auf ein häufiges Ticket: Die Kamera ist in der Besprechung dunkel, das Programm ist in Ordnung, der Treiber ist in Ordnung, und Windows erlaubt dieser App einfach nicht, die Kamera zu benutzen."
 },
 "a-power": {
  "title": "Der Laptop, der nie wirklich aus ist",
  "body": "Jordans Laptop liegt jeden Freitagabend mit heißem Akku in der Tasche. Er fährt ihn herunter, sagt er. Das tut er auch. Aber Windows hat den **Schnellstart**: Beim Herunterfahren schreibt es das Herz des Systems auf den Datenträger, damit es am nächsten Tag schneller startet. Manche Geräte mögen das nicht, und manche wachen in der Tasche auf.\n\n`powercfg` ist der Befehl hinter den Energieoptionen. `/list` zeigt die Pläne mit einem Stern beim aktiven, `/setactive` wählt einen anderen, und `/a` sagt dir, welche Arten von Schlaf dieser Computer kennt. Der Schnellstart braucht den Ruhezustand. Schaltest du den **Ruhezustand** ab, verschwindet auch der Schnellstart, und mit ihm eine mehrere Gigabyte große Datei, `hiberfil.sys`.\n\nDas machst du nicht auf jedem Laptop. Wer den Deckel für drei Tage zuklappt, liebt den Ruhezustand. Frag erst, wie der Mensch arbeitet, und ändere dann eine Sache.",
  "task": "Sieh nach, welche Schlafzustände dieser Laptop hat. Schalte den Ruhezustand ab und mit ihm den Schnellstart. Prüfe das Ergebnis.",
  "key": "Herunterfahren ist wegen des Schnellstarts ein halber Schlaf. Neu starten ist der wirkliche Neuanfang.",
  "anatomy": [
   "alle Pläne, der Stern ist der aktive",
   "welche Arten von Schlaf es gibt",
   "kein Ruhezustand, und deshalb kein Schnellstart",
   "einen Plan wählen; SCHEME_MIN ist Höchstleistung (minimales Sparen)"
  ]
 },
 "a-network": {
  "title": "Das Netzwerk durchs Fenster",
  "body": "Alles aus dem Kapitel *Netzwerk* lässt sich auch mit der Maus finden, und die Prüfung fragt nach beidem. Hier ist die Karte.\n\n## Wer gehört zu wem\n\nEin Computer in einer **Arbeitsgruppe** teilt Ordner und Drucker direkt mit seinen Nachbarn, und jeder Computer hat seine eigene Liste von Leuten. In einer **Domäne** tun das ein **Dateiserver** und ein Druckserver, und die Anmeldung öffnet die Türen. **Verbundene Laufwerke** geben einer Freigabe einen Buchstaben. Im Explorer kannst du jederzeit den **Netzwerkpfad** selbst in die Adresszeile tippen: `\\\\FS01\\Public`. Das ist der schnellste Test, ob die Freigabe kaputt ist oder nur der Buchstabe.\n\n## Die Adresse\n\n*Einstellungen, Netzwerk und Internet, der Adapter, IP-Zuweisung.* **Dynamisch** heißt, dass DHCP die Adresse verteilt, die **Subnetzmaske**, das **Gateway** und den **DNS**-Server. **Statisch** heißt, dass du alle vier eintippst und in eine Liste schreibst, damit niemand sonst dieselbe Adresse benutzt. Arbeitsplätze: dynamisch. Server, Drucker und Router: statisch, oder eine Reservierung.\n\n## Wege in ein Netzwerk\n\n- **Kabelgebunden**: ein Kabel. Wenn etwas seltsam ist, versuch immer zuerst das.\n- **Drahtlos**: WLAN, und die *Einstellungen* behalten jedes Netzwerk, dem du je beigetreten bist.\n- **WWAN**, das Mobilfunknetz: eine SIM im Laptop, oder das Telefon als Hotspot.\n- **VPN**: ein Tunnel durch das Internet in die Firma. Einfache kann Windows selbst bauen, unter *Netzwerk und Internet, VPN*.\n\nEine **getaktete Verbindung** ist eine, bei der jedes Megabyte etwas kostet. Markierst du sie als getaktet, verschiebt Windows große Updates, und OneDrive wartet. Gut für den Hotspot am Telefon. Schrecklich, wenn jemand aus Versehen das WLAN im Büro so markiert hat und der Computer seit sieben Monaten kein Update bekommen hat.\n\n## Öffentlich oder privat\n\nSieht Windows ein neues Netzwerk, will es wissen, wie sehr es ihm trauen kann. **Privat**: zu Hause, im kleinen Büro. Andere Geräte dürfen diesen Computer sehen. **Öffentlich**: im Café, am Flughafen. Die Firewall schließt fast alles. In einer Domäne entscheidet Windows selbst. Eine falsche Antwort hier ist der Grund für „Der Drucker zu Hause ist verschwunden“ und auch für „Ein Fremder im Hotel sieht meine Ordner“.\n\n## Firewall und Proxy\n\nDie Firewall von Windows kennt **Ausnahmen** für Programme („Eine App durch die Firewall zulassen“) und Regeln für Ports in der erweiterten Ansicht. Mach eine Ausnahme für das Programm, schalte die Firewall nie „nur kurz“ aus. Ein **Proxy** ist ein Mittelsmann für den Webverkehr. Wenn eine Seite geht und eine andere nicht, oder wenn *gar keine* Seite geht, während `ping` in Ordnung ist, sieh nach, ob jemand einen Proxy eingetragen hat, und wer das war."
 },
 "a-public": {
  "title": "Das Café ist nicht dein Wohnzimmer",
  "body": "Priya arbeitet heute in einem Café. Als ihr Laptop dem WLAN beitrat, fragte Windows, ob andere Geräte ihren Computer sehen dürfen. Sie wollte ihren Kaffee trinken und klickte auf Ja. Jetzt behandelt Windows vierzig Fremde wie ihre Familie.\n\n`Get-NetConnectionProfile` zeigt, was Windows über das Netzwerk denkt. `NetworkCategory` ist *Private*, *Public* oder, in der Firma, *DomainAuthenticated*. Jedes davon hat sein eigenes Firewallprofil, und das öffentliche ist das strengste.",
  "task": "Finde heraus, was Windows über dieses Netzwerk denkt, und mach es **Public**. Prüfe es dann, und prüfe auch, ob das öffentliche Firewallprofil eingeschaltet ist.",
  "key": "Public ist die richtige Antwort für jedes Netzwerk, das nicht deins ist.",
  "anatomy": [
   "Name und Kategorie des aktuellen Netzwerks",
   "behandle es wie einen fremden Ort"
  ]
 },
 "a2-check": {
  "title": "Wissenstest: Windows von Hand",
  "q": [
   [
    "Eine Benutzerin sagt, ihr Computer brauche nach der Anmeldung fünf Minuten, bis man damit arbeiten kann. Welche Karte des Task-Managers öffnest du zuerst?",
    [
     "Autostart",
     "Benutzer",
     "Dienste",
     "Details"
    ],
    "Dort siehst du jedes Programm, das bei der Anmeldung startet, mit seiner Auswirkung, und kannst es deaktivieren."
   ],
   [
    "Welcher Befehl öffnet den Geräte-Manager?",
    [
     "devmgmt.msc",
     "diskmgmt.msc",
     "msinfo32.exe",
     "certmgr.msc"
    ],
    "dev für device (Gerät), mgmt für management (Verwaltung)."
   ],
   [
    "Eine Anwendung steht im Verdacht, Tausende kleiner Dateien zu lesen. Welches Werkzeug zeigt die Aktivität Datei für Datei?",
    [
     "Ressourcenmonitor (resmon.exe)",
     "Datenträgerbereinigung (cleanmgr.exe)",
     "Systeminformationen (msinfo32.exe)",
     "Aufgabenplanung (taskschd.msc)"
    ],
    "Die Karte Datenträger im Ressourcenmonitor listet Prozesse und Dateien auf."
   ],
   [
    "Du willst Windows ohne Dienste anderer Hersteller starten, um einen Konflikt zu finden. Wo?",
    [
     "In der Systemkonfiguration (msconfig.exe)",
     "Im Registrierungs-Editor (regedit.exe)",
     "Im Zertifikat-Manager (certmgr.msc)",
     "In der Datenträgerverwaltung (diskmgmt.msc)"
    ],
    "Dort kannst du alle Microsoft-Dienste ausblenden und den Rest deaktivieren. Das heißt sauberer Start."
   ],
   [
    "`gpedit.msc` ist auf einem Computer nicht zu finden. Was ist der wahrscheinlichste Grund?",
    [
     "Er hat Windows Home",
     "Der Benutzer ist kein Administrator",
     "Der Computer ist in einer Domäne",
     "Der Datenträger benutzt MBR"
    ],
    "Home hat keinen Editor für lokale Gruppenrichtlinien."
   ],
   [
    "Systemdateien sind beschädigt. Welcher Befehl prüft und repariert sie?",
    [
     "sfc /scannow",
     "chkdsk /r",
     "gpupdate /force",
     "format C: /q"
    ],
    "sfc ist der System File Checker. Er braucht ein Fenster mit erhöhten Rechten."
   ],
   [
    "Du willst wissen, an welchem Router zwischen zwei Büros Pakete verloren gehen. Welcher Befehl misst das?",
    [
     "pathping",
     "ipconfig",
     "nslookup",
     "netstat"
    ],
    "pathping verbindet ping und tracert und misst den Verlust an jeder Station."
   ],
   [
    "Welcher Befehl zeigt, welche Gruppenrichtlinien auf diesen Benutzer und Computer wirklich angewendet werden?",
    [
     "gpresult /r",
     "gpupdate /force",
     "net user",
     "whoami /all"
    ],
    "gpupdate holt sie, gpresult zeigt sie."
   ],
   [
    "Was tut `net use Z: \\\\FS01\\Sales`?",
    [
     "Es verbindet den Buchstaben Z: mit einer Freigabe auf einem Server",
     "Es kopiert den Ordner Sales vom Server nach Z:",
     "Es erstellt auf dem Server eine neue Freigabe namens Sales",
     "Es formatiert Laufwerk Z: mit der Bezeichnung Sales"
    ],
    "Ein verbundenes Laufwerk ist eine Verknüpfung mit einem Buchstaben."
   ],
   [
    "Du musst 400 GB zwischen zwei Servern kopieren, und die Verbindung bricht manchmal ab. Welcher Befehl ist dafür gemacht?",
    [
     "robocopy",
     "md",
     "dir",
     "diskpart"
    ],
    "Er wiederholt fehlgeschlagene Dateien und kopiert im zweiten Durchlauf nur, was fehlt."
   ],
   [
    "Ein Benutzer bekommt Dateien wie `invoice.pdf.exe`, sieht aber nur `invoice.pdf`. Welche Einstellung solltest du ändern?",
    [
     "Erweiterungen bei bekannten Dateitypen ausblenden, in den Explorer-Optionen",
     "Ausgeblendete Dateien und Ordner anzeigen, in den Explorer-Optionen",
     "Schnellstart aktivieren, in den Energieoptionen der Systemsteuerung",
     "Die zu indizierenden Dateitypen, in den Indizierungsoptionen"
    ],
    "Die Erweiterung sagt dir, was eine Datei wirklich ist."
   ],
   [
    "Ein Laptop soll seine offenen Programme eine Woche lang behalten, ohne Akku zu verbrauchen. Welcher Zustand ist richtig?",
    [
     "Ruhezustand",
     "Energie sparen",
     "Standby",
     "Gesperrt"
    ],
    "Der Ruhezustand schreibt den Arbeitsspeicher auf den Datenträger. Energie sparen und Standby behalten ihn im RAM und brauchen Strom."
   ],
   [
    "Ein Benutzer „schaltet den Computer jeden Tag aus und ein“, aber die Betriebszeit sagt 23 Tage. Warum?",
    [
     "Der Schnellstart bewahrt beim Herunterfahren das Herz des Systems auf",
     "Die Uhr des Computers geht um mehrere Wochen falsch",
     "Der Computer geht nachts nie in den Energiesparmodus",
     "BitLocker verhindert ein vollständiges Herunterfahren des Datenträgers"
    ],
    "Nur ein Neustart ist ein vollständiger Neuanfang."
   ],
   [
    "Die Kamera funktioniert in einem Programm und in einem anderen nicht. Der Treiber ist in Ordnung. Wo siehst du nach?",
    [
     "In den Einstellungen unter Datenschutz, ob die App die Kamera benutzen darf",
     "In den Energieoptionen, ob die Kamera schlafen gehen darf",
     "Im Geräte-Manager, ob die Kamera einen Treiber hat",
     "In Programme und Features, ob die App installiert ist"
    ],
    "Windows entscheidet bei jeder App, ob sie Kamera und Mikrofon benutzen darf."
   ],
   [
    "Ein Laptop hat seit Monaten keine großen Updates geladen, obwohl er jeden Tag im Büro online ist. Was könnte falsch eingestellt sein?",
    [
     "Das Büronetzwerk ist als getaktete Verbindung markiert",
     "Das Büronetzwerk ist als privates Netzwerk markiert",
     "Der Computer hat eine statische Adresse und eigenes DNS",
     "Die Firewall ist für alle drei Profile eingeschaltet"
    ],
    "Auf getakteten Verbindungen verschiebt Windows große Downloads."
   ],
   [
    "Jemand arbeitet in einem Hotel. Welches Netzwerkprofil ist richtig?",
    [
     "Öffentlich",
     "Privat",
     "Domäne",
     "Arbeitsgruppe"
    ],
    "Das öffentliche Profil schließt fast alles, was von außen kommt."
   ],
   [
    "Webseiten öffnen sich nicht, aber `ping` zu einer Adresse im Internet geht, und DNS geht auch. Was prüfst du in Windows?",
    [
     "Die Proxyeinstellungen",
     "Die Subnetzmaske",
     "Den Energiesparplan",
     "Die Bildschirmauflösung"
    ],
    "Browser benutzen den Proxy, und ping tut das nicht."
   ]
  ]
 }
};
