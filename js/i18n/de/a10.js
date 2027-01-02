/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a10, de. The fields are explained at fill() in js/i18n.js.
export default {
 "a-manners": {
  "title": "Was die Prüfung unter guten Manieren versteht",
  "body": "Das Kapitel *Schwierige Kunden* in Teil 1 hat dir die Gespräche beigebracht. Hier ist dasselbe als Liste, weil die Prüfung danach als Liste fragt. In jeder Frage gibt es eine Antwort, die den Kunden an die erste Stelle setzt, ohne ihn anzulügen. Die ist es.\n\n- **Kleidung**: Zieh dich an wie die Leute dort, wo du hingehst. **Formell** in der Bank, **Business Casual** in den meisten Büros, Arbeitskleidung im Lager.\n- **Sprache**: kein Fachjargon, keine Abkürzungen, kein Slang. „Ihr Computer hat seine Adresse verloren“ statt „Die DHCP-Lease ist abgelaufen“.\n- **Haltung**: positiv und **zuversichtlich**. „Das habe ich noch nicht gesehen, und ich werde es herausfinden.“\n- **Hör zu**, mach Notizen, und **unterbrich nicht**, auch wenn du die Antwort nach drei Wörtern weißt.\n- **Kultur**: Benutze Titel und Namen so, wie die Leute es möchten. Dr. Nguyen ist Dr. Nguyen, bis sie dir etwas anderes anbietet. Frag, wie man einen Namen ausspricht. Das ist ein Zeichen von Respekt und nicht von Schwäche.\n- **Sei pünktlich.** Bist du spät dran, ruf *vor* dem Termin an, nicht danach.\n- **Keine Ablenkung**: keine privaten Anrufe, keine Nachrichten, keine sozialen Medien, kein Plausch mit dem Kollegen, während jemand wartet.\n\n## Wenn es schwierig wird\n\n**Streite nicht**, und **verteidige dich nicht**. **Spiel** ein Problem **nicht herunter** („So schlimm ist das nicht“). **Urteile nicht** („Wer installiert denn so etwas?“). **Kläre**: Stell **offene Fragen** („Was geschah, bevor die Meldung erschien?“), und wiederhole in eigenen Worten, was du verstanden hast. Und was du mit einem Kunden erlebt hast, gehört nicht ins Internet, auch nicht ohne Namen.\n\n## Erwartungen\n\nSag, was du tun wirst, bis wann, und was es kosten wird. Gibt es mehrere Wege, biete **Reparatur oder Ersatz** an, mit beiden Preisen. Melde dich, **bevor** die Zeit um ist, auch wenn es nichts Neues gibt. Lass etwas **Schriftliches** da: was gemacht wurde. Und **frag nach** ein paar Tagen **nach**: „Funktioniert noch alles?“ Zwei Minuten, und kaum jemand tut es.\n\n## Was du siehst, gehört dir nicht\n\nAuf dem Schreibtisch, auf dem Bildschirm und im Drucker liegen Dinge, die **vertraulich** sind. Bitte den Kunden, sie wegzulegen oder zu schließen. Muss etwas offen sein, sieh nur an, was du brauchst."
 },
 "a-scripts": {
  "title": "Welche Sprache spricht diese Datei?",
  "body": "In Teil 1 hast du selbst Skripte geschrieben. In der Prüfung musst du sie an ihrer Endung erkennen und sagen, wofür sie gut sind und was schiefgehen kann.\n\n- `.bat`: Batch, für die Eingabeaufforderung. Alt, einfach, überall\n- `.ps1`: PowerShell. Das Werkzeug von heute für Windows\n- `.vbs`: VBScript. Ein Überbleibsel. Microsoft entfernt es schrittweise aus Windows: Seit 2024 ist es nur noch eine optionale Funktion, und ab 2027 ist es standardmäßig ausgeschaltet\n- `.sh`: ein Shellskript für Linux und macOS\n- `.js`: JavaScript. Im Browser, und auch außerhalb\n- `.py`: Python. Läuft überall, muss aber erst installiert werden\n\n## Wofür\n\nFür alles, was langweilig ist und wiederkommt. **Maschinen neu starten**, nachts. **Netzlaufwerke neu verbinden**, nachdem ein Server umgezogen ist. **Anwendungen installieren** auf sechzig Computern. **Automatische Sicherungen.** **Informationen sammeln**: Welcher Computer hat welche Version? **Updates anstoßen.** Die Faustregel: Was du zum dritten Mal tust, schreibst du auf. Was du zum zehnten Mal tust, macht ein Skript.\n\n## Was schiefgehen kann\n\n- **Schadsoftware.** Ein Skript aus dem Internet tut genau, was darin steht, und du hast es nicht gelesen. Lies jede Zeile, oder führ es nicht aus.\n- **Geänderte Einstellungen.** Ein Skript, das für den Testcomputer gemacht war, läuft auf dem Server. Es fragt niemanden.\n- **Falscher Umgang mit Ressourcen.** Eine Endlosschleife, eine Variable, die wächst, bis der Speicher voll ist, oder sechzig Browserfenster auf einmal. Das System stürzt ab, und es war dein eigenes Skript.\n\nAlso: zuerst auf einem Computer, mit `-WhatIf`, wenn es so einen Schalter gibt. Mit einem Protokoll. Ohne Kennwörter im Text. Und nie am Freitagnachmittag."
 },
 "a-scripts-match": {
  "title": "Wer liest das?",
  "body": "Sechs Dateien aus dem Posteingang des Helpdesks. Welches Programm würde sie ausführen?",
  "key": "Die Endung ist ein Versprechen, kein Beweis. Sieh in die Datei, bevor du sie ausführst.",
  "ask": "Sprache",
  "rows": [
   [
    "`map-drives.bat`, die mit `@echo off` beginnt",
    "Eingabeaufforderung (Batch)"
   ],
   [
    "`report.ps1` mit der Zeile `Get-Service",
    "Export-Csv`",
    "PowerShell"
   ],
   [
    "`backup.sh`, die mit `#!/bin/bash` beginnt",
    "Shell unter Linux oder macOS"
   ],
   [
    "`import.py` mit der Zeile `import csv`",
    "Python"
   ],
   [
    "`menu.js` von einer Webseite",
    "JavaScript"
   ],
   [
    "`login.vbs` aus dem Jahr 2006",
    "VBScript"
   ]
  ]
 },
 "a-remote": {
  "title": "Acht Wege in einen entfernten Computer",
  "body": "Teil 2 dieses Labors handelt von nichts anderem. Hier ist der Überblick, mit der Frage, die die Prüfung wirklich stellt: Was passt, und was ist daran gefährlich?\n\n- **RDP**, Remotedesktop, Port 3389: der ganze Desktop von Windows. Nie direkt im Internet, nur durch ein VPN oder ein Gateway, mit MFA.\n- **SSH**, Port 22: eine Befehlszeile, verschlüsselt. Linux, Switches, und auch Windows. Schlüssel statt Kennwörter.\n- **WinRM**, Ports 5985 und 5986: PowerShell-Remoting. Befehle auf vielen Maschinen zugleich. Nur innerhalb des Netzwerks.\n- **VNC**, Port 5900: das Bild jedes Systems, auch Mac und Linux. In seiner alten Form kaum verschlüsselt, also nur durch einen Tunnel.\n- **SPICE**: der Bildschirm einer virtuellen Maschine, meist unter Linux und KVM. Eine Frage für Fachleute, und jetzt kennst du das Wort.\n- **VPN**: keine Fernsteuerung, sondern der Weg. Es setzt deinen Computer in das entfernte Netzwerk. Ein gestohlener Laptop mit gespeichertem VPN ist ein Schlüssel zur Firma.\n- **RMM**, Fernüberwachung und -verwaltung: ein Programm auf allen Geräten aller Kunden, für Updates, Alarme und Hilfe. Sehr mächtig, und deshalb ein beliebtes Ziel. MFA ist hier nicht freiwillig.\n\n## Werkzeuge von Drittherstellern\n\n- **Bildschirmfreigabe**: Der Benutzer sieht, was du tust, und kann dich unterbrechen. Ideal für den Helpdesk, und auch ideal für Betrüger. Bring deinen Benutzern bei: Wir rufen nie ungefragt an.\n- **Videokonferenz**: zeigt einen Bildschirm, gut zum Erklären.\n- **Dateiübertragung**: SFTP statt FTP, weil FTP das Kennwort im Klartext sendet.\n- **Desktopverwaltung**: Software und Einstellungen für viele Computer.\n\n## Die Fragen hinter jedem Werkzeug\n\nIst die Verbindung **verschlüsselt**? Wer darf sich verbinden, und mit welchem **zweiten Faktor**? Wird es **protokolliert**? Muss der Benutzer **zustimmen**? Und wird der Zugang wieder geschlossen, wenn ihn niemand mehr braucht? Willst du es üben: Jede einzelne Lektion von Teil 2 ist eine Fernverbindung."
 },
 "a-ai": {
  "title": "Der Kollege, der alles weiß und manchmal Dinge erfindet",
  "body": "Künstliche Intelligenz, KI, ist am Helpdesk angekommen. Sie schreibt Skripte, fasst Protokolle zusammen und formuliert um zehn nach vier freundliche E-Mails. Dieses Lernziel ist neu in der Prüfung, und es fragt nicht, wie KI funktioniert. Es fragt, ob du sie wie ein erwachsener Mensch benutzt.\n\n## Eingebaut\n\n**Integration in Anwendungen** heißt: Die KI ist keine Webseite mehr, sondern sitzt im E-Mail-Programm, in den Office-Programmen, im Ticketsystem. Das ist bequem. Und es heißt, dass sie sehen kann, was du siehst. Ihre Rechte müssen also so gut überlegt sein wie die eines Menschen.\n\n## Drei Schwächen\n\n- **Halluzinationen**: Sie erfindet etwas und klingt sehr sicher. Ein Cmdlet, das es nicht gibt, ein Registrierungsschlüssel, der wunderbar passt, ein Gerichtsurteil, das nie jemand gefällt hat.\n- **Voreingenommenheit** (Bias): Sie hat aus Texten von Menschen gelernt, mit all deren Vorurteilen. Gefährlich, wenn sie Bewerbungen sortieren soll.\n- **Genauigkeit**: Sie kann schlicht veraltet oder falsch sein. Sie ist ein Entwurf, nie eine Autorität. Wer den Befehl ausführt, ist dafür verantwortlich, und das bist du.\n\n## Richtlinie\n\n**Angemessene Nutzung**: Die Firma sagt, wofür KI benutzt werden darf und wofür nicht. **Plagiat**: Einen Text der KI als eigene Arbeit auszugeben oder den Text eines anderen zu benutzen, den die KI dir zurückgegeben hat, kann gegen Regeln, Verträge oder das Urheberrecht verstoßen. Wirst du gefragt, sag es.\n\n## Öffentlich oder privat\n\nBei einem **öffentlichen** KI-Dienst verlässt dein Text die Firma. Vielleicht wird er gespeichert, vielleicht trainiert jemand damit das nächste Modell. Also keine Kundendaten, keine Kennwörter, keine internen Pläne und kein Protokoll mit Namen. Ein **privater** läuft unter der Kontrolle der Firma, oder mit einem Vertrag, der sagt, was mit den Daten geschieht. Stell drei Fragen: **Datensicherheit** (wer kommt daran?), **Datenquelle** (woraus hat sie gelernt, und stimmt das?) und **Datenschutz** (stecken Menschen in diesen Daten?).\n\nEine gute Regel für jeden Tag: Beschreib das *Problem* und nicht den *Kunden*. „Ein Computer mit Windows 11 zeigt jede Minute das Ereignis 4625“ genügt. Der Name der Frau, die davor sitzt, geht niemanden etwas an."
 },
 "a-t-ai": {
  "title": "Nur schnell in den Chatbot",
  "body": "Jordan aus dem Vertrieb steht strahlend an deinem Schreibtisch. Er hat etwas entdeckt, das ihm jeden Tag eine Stunde spart.",
  "key": "Beschreib das Problem und nicht den Kunden. Und biete einen besseren Weg an, nicht nur ein Verbot.",
  "who": "Jordan Hale",
  "talk": [
   [
    "Sieh dir das an! Ich kopiere die ganze Kundenliste in diese kostenlose KI im Internet, mit Namen, Umsätzen und Telefonnummern, und sie schreibt mir einen Brief an jeden davon!",
    [
     [
      "Hör sofort damit auf! Weißt du, was du getan hast? Das ist eine Datenpanne, und sie kann uns ein Vermögen kosten!",
      "Na, entschuldige mal! Ich wollte nur schneller arbeiten.",
      "Du hast vielleicht sogar recht. Aber nächstes Mal macht er es, ohne es dir zu zeigen, und alle anderen auch."
     ],
     [
      "Die Idee ist gut. Aber bei einem öffentlichen Dienst verlässt diese Liste unsere Firma. Welcher Dienst war es, und wann?",
      "Oh. Ähm. Heute Morgen. Und gestern. Ist das schlimm?",
      "Du lobst die Idee, nennst das Problem und fragst nach den Tatsachen, die du brauchst. Er erzählt dir mehr, als du gefragt hast."
     ],
     [
      "Cool. Aber sei ein bisschen vorsichtig damit, ja?",
      "Klar, ich bin immer vorsichtig!",
      "Nett, und er hat keine Ahnung, was „vorsichtig“ bedeutet."
     ]
    ]
   ],
   [
    "Und was passiert jetzt? Bekomme ich Ärger?",
    [
     [
      "Gar nichts. Wir sagen es einfach niemandem, und nächste Woche ist es vergessen.",
      "Puh. Danke!",
      "Kundendaten haben die Firma verlassen. Ob die Kunden informiert werden müssen, entscheidest nicht du, und er auch nicht. Und es gibt Fristen."
     ],
     [
      "Ich melde es unserem Datenschutzbeauftragten und sage, dass du selbst zu mir gekommen bist. Schreib bitte auf, was darin stand.",
      "In Ordnung. Das ist fair.",
      "Es ist gemeldet und dokumentiert, und die Chats werden danach gelöscht, wenn der Beauftragte es sagt. Und er hat erlebt, dass sich Ehrlichkeit lohnt."
     ],
     [
      "Lösch die Chats, dann ist es wahrscheinlich in Ordnung.",
      "Mache ich sofort.",
      "Gut, und nicht genug. „Gelöscht“ im Fenster heißt nicht, dass es dort weg ist."
     ]
    ]
   ],
   [
    "Und die Briefe? Muss ich die wieder von Hand schreiben? Das war so praktisch!",
    [
     [
      "Ja. KI ist hier verboten.",
      "Natürlich. Alles, was Spaß macht, ist verboten.",
      "Vielleicht ist das die Regel. Aber ein Verbot ohne Alternative schafft heimliche Benutzer."
     ],
     [
      "Nimm unseren eigenen Assistenten, den mit dem Vertrag. Die Namen kommen aus dem Seriendruck, und du liest jeden Brief.",
      "Wir haben einen eigenen? Das hat mir niemand gesagt!",
      "Ein sicherer Weg zum selben Ziel. Und die Erinnerung, dass die Verantwortung bei ihm bleibt."
     ],
     [
      "Ersetz einfach die Namen durch Nummern, dann kannst du den kostenlosen weiter benutzen.",
      "Genial!",
      "Umsätze, Städte und Telefonnummern stehen noch darin. Jemanden erkennt man auch ohne Namen."
     ]
    ]
   ]
  ],
  "after": "Die meisten Datenlecks mit KI kommen nicht aus böser Absicht. Sie kommen von Leuten, die eine gute Arbeit schneller machen wollen. Behandelst du sie als Feinde, verstecken sie sich. Behandelst du sie als Kollegen, fragen sie dich vorher."
 },
 "a10-check": {
  "title": "Wissenstest: Menschen, Skripte, Fernzugriff, KI",
  "q": [
   [
    "Du hast um 10:00 Uhr einen Termin und steckst um 9:40 Uhr im Stau. Was tust du?",
    [
     "Den Kunden jetzt anrufen und eine neue Zeit nennen",
     "Dich entschuldigen, wenn du ankommst",
     "Am Abend eine E-Mail schreiben",
     "Nichts, zehn Minuten machen nichts"
    ],
    "Vor dem Termin, nicht danach."
   ],
   [
    "Was ist eine offene Frage?",
    [
     "Was geschah, kurz bevor die Meldung erschien?",
     "Ist der Computer im Moment eingeschaltet?",
     "Ist das ein Computer mit Windows 11?",
     "Haben Sie den Computer schon neu gestartet?"
    ],
    "Man kann sie nicht mit Ja oder Nein beantworten, und deshalb bringt sie Neues."
   ],
   [
    "Du arbeitest am Schreibtisch eines Kunden, und darauf liegen Gehaltslisten. Was ist richtig?",
    [
     "Den Kunden bitten, sie wegzulegen",
     "Sie lesen, damit du weißt, was darin steht",
     "Sie umdrehen und nichts sagen",
     "Zum Beweis ein Foto machen"
    ],
    "Vertrauliches zu sichern ist Sache des Kunden."
   ],
   [
    "Die Reparatur würde 300 Dollar kosten, und ein neues Gerät 380. Was tust du?",
    [
     "Beide Wege erklären und den Kunden entscheiden lassen",
     "Reparieren, weil das der Auftrag war",
     "Das neue Gerät bestellen",
     "Nichts empfehlen"
    ],
    "Biete Reparatur und Ersatz an, mit Preisen."
   ],
   [
    "Ein Kunde erklärt ausführlich sein Problem, und du weißt die Lösung nach zehn Sekunden. Was tust du?",
    [
     "Ihn ausreden lassen und dann kurz wiederholen, was du verstanden hast",
     "Ihn höflich unterbrechen, weil du die Antwort schon weißt",
     "Mit der Reparatur beginnen, während er spricht, um Zeit zu sparen",
     "Deine Nachrichten ansehen, bis er zum Punkt gekommen ist"
    ],
    "Der letzte Satz enthält oft das entscheidende Detail."
   ],
   [
    "Welche Datei ist ein Skript für PowerShell?",
    [
     "cleanup.ps1",
     "cleanup.sh",
     "cleanup.py",
     "cleanup.vbs"
    ],
    ".ps1 ist PowerShell."
   ],
   [
    "Du findest im Internet ein Skript, das genau dein Problem löst. Was tust du, bevor du es benutzt?",
    [
     "Es ganz lesen und auf einem einzelnen Testcomputer ausprobieren",
     "Es als Administrator ausführen, damit alle Teile funktionieren",
     "Es gleich auf allen Computern ausführen, weil es gut ist",
     "Das Antivirenprogramm abschalten, damit es nicht blockiert wird"
    ],
    "Es tut, was darin steht, und nicht, was du hoffst."
   ],
   [
    "Ein Skript startet in einer Endlosschleife ein neues Programm, bis der Computer einfriert. Welches Risiko war das?",
    [
     "Falscher Umgang mit Ressourcen",
     "Plagiat",
     "Spoofing",
     "Ein Zero-Day-Angriff"
    ],
    "Auch eigene Skripte können ein System zum Absturz bringen."
   ],
   [
    "Wofür eignen sich Skripte NICHT?",
    [
     "Einen kaputten Lüfter ersetzen",
     "Informationen von sechzig Computern sammeln",
     "Netzlaufwerke neu verbinden",
     "Nächtliche Sicherungen"
    ],
    "Manches braucht noch einen Schraubenzieher."
   ],
   [
    "Du willst einer Benutzerin helfen, und sie soll alles sehen, was du tust. Was passt am besten?",
    [
     "Bildschirmfreigabe",
     "SSH",
     "WinRM",
     "SFTP"
    ],
    "Und sie kann dich jederzeit unterbrechen."
   ],
   [
    "Welcher Zugang gehört NICHT direkt ins Internet?",
    [
     "RDP auf Port 3389",
     "HTTPS auf Port 443 des Webservers",
     "Das VPN-Gateway",
     "Das E-Mail-Gateway"
    ],
    "Angreifer suchen Tag und Nacht nach offenem RDP. Setz ein VPN davor."
   ],
   [
    "Ein Dienstleister betreut 80 Kunden, mit Updates und Alarmen für alle Geräte. Welches Werkzeug benutzt er?",
    [
     "RMM",
     "SPICE",
     "VNC",
     "FTP"
    ],
    "Remote Monitoring and Management. Weil es so mächtig ist, muss es besonders gut geschützt werden."
   ],
   [
    "Warum SFTP statt FTP?",
    [
     "FTP sendet das Kennwort und die Dateien unverschlüsselt",
     "FTP kann keine Dateien über 4 GB übertragen",
     "FTP funktioniert nur zwischen zwei Computern mit Linux",
     "FTP braucht ein Konto, und SFTP geht ohne"
    ],
    "SFTP läuft durch SSH."
   ],
   [
    "Eine KI nennt einen Befehl, den es nicht gibt, und klingt überzeugt. Wie heißt das?",
    [
     "Halluzination",
     "Voreingenommenheit",
     "Plagiat",
     "Verschlüsselung"
    ],
    "Schlag ihn also nach, bevor du ihn ausführst."
   ],
   [
    "Was darfst du in einen öffentlichen KI-Dienst eingeben?",
    [
     "Eine allgemeine Frage zu einer Fehlermeldung",
     "Ein Protokoll mit Kundennamen",
     "Den Netzwerkplan mit Kennwörtern",
     "Eine Liste der Mitarbeiter mit Gehältern"
    ],
    "Beschreib das Problem und nicht den Kunden."
   ],
   [
    "Wer ist verantwortlich, wenn ein Befehl von einer KI Daten auf einem Server zerstört?",
    [
     "Der Mensch, der ihn ausgeführt hat",
     "Die KI",
     "Der Hersteller des Servers",
     "Niemand"
    ],
    "Die KI macht einen Vorschlag. Du drückst die Eingabetaste."
   ]
  ]
 }
};
