/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a9, de. The fields are explained at fill() in js/i18n.js.
export default {
 "a-safety": {
  "title": "Du bist kein Ersatzteil",
  "body": "Einen Computer kann man ersetzen. Dieses Kapitel ist kurz, und es ist das einzige, in dem dich ein Fehler verletzen kann.\n\n## Strom\n\n- **Trenne den Strom, bevor du** einen PC **reparierst**. Nicht nur ausschalten: Zieh den Stecker, und drück dann einmal den Einschaltknopf, damit auch der Rest der Ladung weg ist.\n- **Öffne nie ein Netzteil**, und nie einen alten Röhrenmonitor. Ihre Kondensatoren können eine tödliche Ladung halten, lange nachdem der Stecker gezogen ist. Man ersetzt sie und repariert sie nicht.\n- **Erdung der Geräte**: Der Schutzleiter im Stecker führt einen gefährlichen Strom in die Erde statt durch dich. Benutze nie einen Adapter, der ihn umgeht.\n\n## Der Funke, den du nicht spürst\n\n**ESD**, elektrostatische Entladung, ist der kleine Schlag vom Teppich. Du spürst ihn ab etwa 3.000 Volt. Ein Chip stirbt schon bei viel weniger, und oft nicht sofort, sondern drei Wochen später beim Kunden.\n\n- Ein **ESD-Armband** verbindet dich mit dem Gerät. Eine **ESD-Matte** tut das für den Tisch.\n- Bauteile reisen und schlafen in **Antistatikbeuteln**. *Im* Beutel. Obendrauf hilft er nicht.\n- Halte Karten an den Kanten, und berühre keine Kontakte.\n- Eine Ausnahme: Wenn du an einem Netzteil oder an Hochspannung arbeitest, trägst du **kein** Armband. Es würde dich sehr gut verbinden.\n\n## Der Körper\n\n- **Heben**: Knie beugen, Rücken gerade, die Last nah am Körper. Ein Server mit 30 Kilogramm ist etwas für zwei.\n- **Kabelführung**: Ein loses Kabel am Boden ist eine Falle mit einem Monitor am Ende.\n- **Schutzbrille**, wenn du bohrst, schneidest oder Druckluft benutzt. Eine **Filtermaske** bei Staub und Toner.\n- **Feuer**: für elektrische Geräte ein CO2- oder Pulverlöscher, in den USA **Klasse C**. Nie Wasser. Und zuerst die Menschen, dann der Feueralarm, dann der Computer.\n\n**Staatliche Vorschriften** stehen über all dem, in den USA vor allem die der **OSHA**, der Behörde für Arbeitssicherheit. Dein Arbeitgeber muss sie befolgen und dir die Ausrüstung geben. Sagt ein Chef: „Das wird schon gut gehen“, gilt die Regel trotzdem."
 },
 "a-climate": {
  "title": "Computer mögen dasselbe Wetter wie du",
  "body": "Nicht zu warm, nicht zu feucht, kein Staub, und bitte keine Überraschungen aus der Steckdose.\n\n## Die Luft\n\n- **Temperatur**: Serverräume hält man bei etwa 18 bis 27 °C (64 bis 80 °F).\n- **Luftfeuchtigkeit**: etwa 40 bis 60 Prozent. Zu trocken, und Funken fliegen (ESD). Zu feucht, und Wasser kondensiert und Metall rostet.\n- **Belüftung** und **Aufstellung**: Luft muss hinein- und hinauskommen. Ein Computer in einem geschlossenen Schrank oder mit dem Rücken an der Heizung ist ein Schongarer.\n- **Staub** hält die Wärme drinnen. Benutze **Druckluft** draußen oder am offenen Fenster, in kurzen Stößen, die Dose aufrecht, und halte den Lüfter fest. Für Toner nur einen besonderen **Staubsauger**: Ein gewöhnlicher bläst das feine Pulver durch den Raum und kann Funken schlagen.\n\n## Der Strom\n\n- **Überspannung**: für einen Moment zu viel Spannung, zum Beispiel durch einen Blitz in der Nähe. Ein **Überspannungsschutz** fängt sie ab. Er nutzt sich jedes Mal ab, und die gewöhnliche Steckdosenleiste aus der Küche ist keiner.\n- **Brownout**, auch Unterspannung genannt: Das Licht wird schwächer, der Computer stürzt ab. **Blackout**: gar nichts.\n- **USV**, eine unterbrechungsfreie Stromversorgung: eine Batterie, die gegen beides hilft. Sie gibt dir Minuten, nicht Stunden. Genug zum Speichern und ordentlichen Herunterfahren. Schließ keinen Laserdrucker daran an: Beim Aufheizen will er mehr, als die Batterie geben kann.\n\n## Wohin damit?\n\n- **Batterien und Akkus**: zu einer Sammelstelle. Nie in den Müll, vor allem kein Lithium. Klebe die Kontakte ab.\n- **Toner**: zurück zum Hersteller oder Händler, viele nehmen ihn kostenlos.\n- **Altgeräte**: zu einem zertifizierten Recyclingbetrieb. Und denk an die Daten.\n- Zu Chemikalien gibt es ein Papier mit allem, was wichtig ist: was darin ist, was zu tun ist, wenn es in die Augen kommt, und wie man es entsorgt. Die Prüfung nennt es **MSDS**, material safety data sheet. Heute heißt es offiziell **SDS**, auf Deutsch Sicherheitsdatenblatt. Der Hersteller muss es bereitstellen."
 },
 "a-climate-match": {
  "title": "Was hilft dagegen?",
  "body": "Sicherheit und Umwelt in einer Übung. Wähle, was am besten passt.",
  "key": "Zuerst du, dann die anderen, dann die Maschine.",
  "ask": "Antwort",
  "rows": [
   [
    "Das Licht flackert und wird mehrmals am Tag schwächer, und die Computer stürzen ab",
    "USV"
   ],
   [
    "Ein Gewitter kommt, und es gibt keine Batterie",
    "Überspannungsschutz"
   ],
   [
    "Du tauschst auf einem Teppich ein Speichermodul aus",
    "ESD-Armband"
   ],
   [
    "Hinter dem Kopierer ist Toner verschüttet",
    "Spezialstaubsauger für Toner"
   ],
   [
    "Aus einem Akku läuft Flüssigkeit, und du musst wissen, wie gefährlich sie ist",
    "Sicherheitsdatenblatt"
   ],
   [
    "Ein neues Speichermodul muss mit der Post verschickt werden",
    "Antistatikbeutel"
   ],
   [
    "Das Netzteil eines PCs ist tot",
    "Ersetzen, ohne es zu öffnen"
   ],
   [
    "Du bohrst durch alte Festplatten",
    "Schutzbrille"
   ]
  ]
 },
 "a-law": {
  "title": "Dinge, die du lieber nicht gesehen hättest",
  "body": "Beim Reparieren siehst du Dinge. Die meisten gehen dich nichts an, und du vergisst sie noch vor dem Kaffee. Aber manche davon sind keine Privatsache. Sie sind ein Fall, und dann gibt es einen festen Weg.\n\n## Reaktion auf einen Vorfall\n\nDu findest etwas Verbotenes auf einem Computer: gestohlene Daten, Drohungen, Missbrauchsbilder.\n\n- **Aufhören.** Öffne nichts weiter, kopiere es nicht auf deinen Stick, lösche nichts.\n- **Informiere** deine Leitung, und die **Strafverfolgung**, wo das Gesetz oder die Richtlinie es verlangt. Nicht den Kollegen am Nachbartisch, und nicht den Benutzer.\n- **Dokumentiere**: was, wann, wo, wer dabei war. Nur Tatsachen.\n- **Bewahre.** Spezialisten machen eine exakte **Kopie des Laufwerks** und arbeiten nur damit. Ein Hash beweist, dass sie nicht verändert wurde: Das ist **Datenintegrität**.\n- **Beweismittelkette** (chain of custody): ein Papier, das lückenlos zeigt, wer das Gerät hatte, von wann bis wann. Eine Lücke, und vor Gericht ist es nichts wert.\n- **Reihenfolge der Flüchtigkeit**: Sichere zuerst, was zuerst verschwindet. Cache und Register des Prozessors, dann den Arbeitsspeicher (RAM), dann laufende Prozesse und Verbindungen, dann den Datenträger, dann Protokolle auf anderen Systemen, und zuletzt die Sicherungen. Schalte den Computer also **nicht** aus.\n\n## Lizenzen\n\n- **EULA**, der Endbenutzer-Lizenzvertrag: der Text, den niemand liest. Er sagt, was du darfst. **DRM**, digitale Rechteverwaltung, ist die Technik, die dafür sorgt.\n- **Lizenz für privaten Gebrauch** oder **für Firmen**: Viele kostenlose Programme sind nur zu Hause kostenlos. In der Firma ist das ein Verstoß, und er wird teuer.\n- **Unbefristete Lizenz**: einmal bezahlt, für immer benutzt. Das Gegenteil ist ein Abonnement.\n- **Open-Source-Lizenz**: Der Quelltext ist offen, und es gibt trotzdem Bedingungen. Lies sie, bevor du ein Produkt damit baust.\n- Nur **gültige Lizenzen**, gezählt und dokumentiert. Eine Prüfung kann morgen per Brief angekündigt werden.\n\n## Schweigen\n\nEin **NDA**, eine Vertraulichkeitsvereinbarung, verpflichtet dich zum Schweigen. Bei einem **MNDA**, einem gegenseitigen, gilt das für beide Seiten. Es gilt auch, nachdem du die Firma verlassen hast, und auch auf dem Sofa mit deinen Freunden.\n\n## Geregelte Daten\n\nManche Daten schützt das Gesetz: **Zahlungsdaten von Kreditkarten** (PCI DSS), **vom Staat ausgestellte persönliche Angaben** wie Pass- und Sozialversicherungsnummern, **PII** überhaupt und **Gesundheitsdaten** (in den USA HIPAA). Es gibt Regeln, wie man sie aufbewahrt, wer sie sehen darf und nach welcher Zeit sie gelöscht werden müssen: **Aufbewahrungsfristen**.\n\nEine **Nutzungsrichtlinie** (AUP) sagt, was du mit den Geräten der Firma darfst. Und der **Hinweis** vor der Anmeldung, „Dieses System wird überwacht ...“, steht dort, damit später niemand sagen kann, er habe es nicht gewusst."
 },
 "a-volatile-order": {
  "title": "Was verschwindet zuerst?",
  "body": "Ein Computer wurde angegriffen und läuft noch. Die Spezialisten sind gleich da. In welcher Reihenfolge werden die Spuren gesichert? Die flüchtigste ist Nummer 1.",
  "key": "Sichere, was zuerst stirbt. Und zieh nie den Stecker, bevor der Arbeitsspeicher gesichert ist.",
  "ask": "Spur",
  "rows": [
   "Register und Cache des Prozessors | 1",
   "Der Arbeitsspeicher (RAM), mit laufenden Prozessen und Verbindungen | 2",
   "Temporäre Dateien und die Auslagerungsdatei | 3",
   "Die Festplatte | 4",
   "Protokolle, die an einen anderen Server geschickt wurden | 5",
   "Sicherungen im Archiv | 6"
  ]
 },
 "a-t-evidence": {
  "title": "Etwas, das dort nicht sein sollte",
  "body": "Du reparierst den Laptop eines Vertriebsmitarbeiters. Beim Kopieren seiner Daten siehst du einen Ordner mit der vollständigen Kundenliste eines Konkurrenten. Kennwörter sind auch darin. In diesem Moment kommt er herein.",
  "key": "Aufhören, nichts verändern, die richtige Person informieren und aufschreiben, wer das Gerät hat.",
  "who": "Martin Cole",
  "talk": [
   [
    "Hallo! Ist mein Laptop fertig? Ich brauche ihn in zehn Minuten.",
    [
     [
      "Noch nicht. Ich bin nicht fertig und kann ihn Ihnen jetzt nicht geben. Ich rufe Sie in einer halben Stunde an.",
      "Eine halbe Stunde? Na gut ...",
      "Wahr, ruhig, und es beschuldigt niemanden. Der Laptop bleibt bei dir, und du gewinnst Zeit, die Richtigen zu informieren."
     ],
     [
      "Martin, ich habe den Ordner mit den Kunden des Konkurrenten gesehen. Was ist das?",
      "Welcher Ordner? Geben Sie mir den Laptop. Sofort.",
      "Jetzt ist er gewarnt. In zehn Minuten könnte der Ordner weg sein und mit ihm jeder Beweis. Jemanden zu befragen ist nicht deine Aufgabe."
     ],
     [
      "Ja, einen Moment. Ich muss nur schnell etwas löschen.",
      "Löschen? Was denn?",
      "Du würdest Beweise vernichten und dich selbst zum Teil der Sache machen."
     ]
    ]
   ],
   [
    "(Er ist gegangen.) Du rufst deine Vorgesetzte an. Was sagst du?",
    [
     [
      "Ich habe etwas auf Martins Laptop gefunden. Er ist bestimmt ein Krimineller. Das sollten alle wissen.",
      "Langsam. Wem haben Sie es noch erzählt?",
      "Ein Verdacht ist keine Tatsache, und „alle“ ist die falsche Gruppe. Ist es ein Missverständnis, hast du jemanden ruiniert."
     ],
     [
      "Beim Kopieren habe ich einen Ordner mit Kundendaten einer anderen Firma und Kennwörtern gesehen. Ich habe aufgehört und nichts verändert. Der Laptop ist hier bei mir.",
      "Sehr gut. Lassen Sie ihn, wie er ist. Ich rufe die Rechtsabteilung an.",
      "Was, wo, was du getan hast und wo das Gerät ist. Keine Meinung. Genau so wird es im Bericht stehen."
     ],
     [
      "Auf einem Laptop ist etwas Seltsames. Könnten Sie irgendwann mal draufsehen?",
      "Klar. Morgen?",
      "Vorsichtig, aber niemand hört, wie dringend es ist."
     ]
    ]
   ],
   [
    "Jemand aus der Rechtsabteilung kommt, um den Laptop zu holen. Was tust du?",
    [
     [
      "Ich gebe ihn ihr, und das war es.",
      "Danke.",
      "Sie ist die richtige Person. Aber jetzt gibt es eine Lücke: Wer hatte ihn, und seit wann?"
     ],
     [
      "Ich notiere die Uhrzeit, die Seriennummer und ihren Namen, und wir unterschreiben beide.",
      "Das haben Sie schon öfter gemacht, oder?",
      "Das ist die Beweismittelkette. Zwei Minuten Arbeit, und sie hält auch in zwei Jahren noch vor Gericht."
     ],
     [
      "Ich mache mir schnell eine Kopie des Ordners, um auf der sicheren Seite zu sein.",
      "Wie bitte?",
      "Jetzt hast *du* gestohlene Daten auf deinem Computer."
     ]
    ]
   ]
  ],
  "after": "Später kann sich herausstellen, dass alles legal war, zum Beispiel, weil seine Firma die andere gekauft hat. Dann ist nichts passiert, weil du niemanden beschuldigt hast. Das ist das Schöne an einem guten Verfahren: Es ist in beiden Fällen richtig."
 },
 "a9-check": {
  "title": "Wissenstest: Sicherheit, Umwelt, Recht",
  "q": [
   [
    "Wann solltest du KEIN ESD-Armband tragen?",
    [
     "Bei der Arbeit an einem Netzteil oder anderer Hochspannung",
     "Beim Austausch des Speichers eines Servers oder Laptops",
     "Beim Einbau eines Prozessors auf einer neuen Hauptplatine",
     "Bei der Arbeit in einem Raum mit dickem Teppich"
    ],
    "Es würde dich mit dem Strom verbinden."
   ],
   [
    "Wohin gehören Bauteile, die empfindlich gegen statische Elektrizität sind, beim Transport?",
    [
     "In einen Antistatikbeutel",
     "Auf einen Antistatikbeutel",
     "In Alufolie mit Zeitungspapier",
     "In eine Brotdose aus Plastik"
    ],
    "Nur das Innere des Beutels schützt."
   ],
   [
    "Das Netzteil eines PCs ist kaputt. Was tust du?",
    [
     "Es als Ganzes ersetzen",
     "Es öffnen und die Sicherung suchen",
     "Es mit Wasser reinigen",
     "Es an ein längeres Kabel hängen"
    ],
    "Seine Kondensatoren können eine gefährliche Ladung halten, auch ohne Stecker."
   ],
   [
    "Was tust du als Erstes, bevor du einen Desktop-PC öffnest?",
    [
     "Ihn ausschalten und den Stecker ziehen",
     "Die Firewall einschalten",
     "Die Helligkeit verringern",
     "Die Seitenwand abnehmen, während er läuft"
    ],
    "Und dann einmal den Einschaltknopf drücken."
   ],
   [
    "Ein Switch in einem Schrank brennt. Welcher Löscher ist richtig?",
    [
     "Einer für elektrische Brände (Klasse C)",
     "Ein Eimer Wasser",
     "Einer nur für brennendes Fett",
     "Keiner, Tür zu und warten"
    ],
    "Wasser leitet Strom. Und zuerst die Menschen."
   ],
   [
    "Was macht eine USV bei einem Stromausfall?",
    [
     "Sie gibt genug Zeit zum ordentlichen Herunterfahren",
     "Sie versorgt das ganze Gebäude einige Tage lang",
     "Sie repariert die Leitung des Stromversorgers",
     "Sie kühlt die Computer, bis der Strom zurückkommt"
    ],
    "Minuten, nicht Stunden."
   ],
   [
    "Die Spannung fällt immer wieder für ein paar Sekunden ab, und das Licht wird schwächer. Wie heißt das?",
    [
     "Brownout",
     "Blackout",
     "Überspannung",
     "Erdung"
    ],
    "Eine USV hilft, ein Überspannungsschutz nicht."
   ],
   [
    "Jemand hat Reinigungsflüssigkeit für Drucker in die Augen bekommen. Wo steht, was zu tun ist?",
    [
     "Im Sicherheitsdatenblatt (SDS, in der Prüfung auch MSDS)",
     "Im Endbenutzer-Lizenzvertrag (EULA) des Druckers",
     "In der Dienstleistungsvereinbarung (SLA) mit dem Händler",
     "In der Konfigurationsdatenbank (CMDB)"
    ],
    "Und ruf den Notruf an. Das Blatt sagt dem Arzt, was es war."
   ],
   [
    "Die Luft im Serverraum ist sehr trocken. Was wird wahrscheinlicher?",
    [
     "Elektrostatische Entladung",
     "Rost",
     "Kondenswasser",
     "Brownouts"
    ],
    "Unter etwa 40 Prozent fliegen Funken leichter."
   ],
   [
    "Du findest illegale Inhalte auf dem Computer eines Kunden. Was ist dein erster Schritt?",
    [
     "Aufhören und die zuständige Person informieren",
     "Sie löschen, damit sie niemand sonst sieht",
     "Sie als Beweis auf deinen eigenen Stick kopieren",
     "Den Kunden fragen, woher sie kommen"
    ],
    "Verändere nichts, und warne niemanden."
   ],
   [
    "Was beweist die Beweismittelkette?",
    [
     "Wer den Beweis hatte, von wann bis wann, ohne Lücke",
     "Wie schnell der Computer repariert wurde, und von wem",
     "Welche Lizenzen installiert waren, als er gefunden wurde",
     "Ob die Sicherung des Beweises vollständig ist"
    ],
    "Mit einer Lücke kann er vor Gericht wertlos sein."
   ],
   [
    "Was wird nach der Reihenfolge der Flüchtigkeit zuerst gesichert?",
    [
     "Der Inhalt des Arbeitsspeichers",
     "Die Festplatte",
     "Die Sicherungen",
     "Die gedruckten Protokolle"
    ],
    "Er ist weg, sobald der Strom weg ist. Nur die Register und der Cache des Prozessors sind noch flüchtiger."
   ],
   [
    "Ein Mitarbeiter benutzt in der Firma ein Programm, das „für den privaten Gebrauch“ kostenlos ist. Was ist das Problem?",
    [
     "Es verstößt gegen die Lizenz",
     "Keines, kostenlos ist kostenlos",
     "Es ist immer Schadsoftware",
     "Es braucht ein TPM"
    ],
    "Die Firma braucht eine Firmenlizenz."
   ],
   [
    "Zwei Firmen wollen über ein gemeinsames Produkt sprechen, und beide werden Geheimnisse preisgeben. Was unterschreiben sie?",
    [
     "Ein MNDA",
     "Eine AUP",
     "Eine EULA",
     "Eine SOP"
    ],
    "Eine gegenseitige Vertraulichkeitsvereinbarung."
   ],
   [
    "Warum steht vor der Anmeldung ein Text, dass das System überwacht wird?",
    [
     "Damit niemand sagen kann, er habe die Regeln nicht gekannt",
     "Damit der Computer mehr Zeit hat, das Profil zu laden",
     "Damit Angreifer glauben, das System sei ausgeschaltet",
     "Damit der Benutzer sieht, welche Version von Windows es ist"
    ],
    "So ein Hinweis ist eine Sache von Vorschrift und Recht."
   ]
  ]
 }
};
