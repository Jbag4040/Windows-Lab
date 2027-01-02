/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter p2, de. The fields are explained at fill() in js/i18n.js.
export default {
 "p-oldsecret": {
  "from": [
   "Daniel Okafor, Finanzen",
   "Dritter Anruf heute, 10:20"
  ],
  "title": "Alle zwanzig Minuten gesperrt",
  "body": "„Ich habe am Freitag mein Kennwort geändert, weil der Computer mich darum gebeten hat. Seit Montagmorgen bin ich alle zwanzig Minuten gesperrt. Sie entsperren mich, es geht, und dann passiert es wieder. Ich tippe nicht einmal etwas!“\n\nEr teilt seinen Bildschirm und gibt dir die Steuerung. Du arbeitest **in seiner Sitzung**, auf `WS-021`, mit seinen Rechten. Für alles, was mehr braucht, nimm dein Administratorkonto (`Get-Credential HARBORPINE\\adm-{user}`).",
  "key": "Hinter einem Konto, das sich immer wieder sperrt, steckt eine Maschine.",
  "expect": [
   [
    "Was auch immer das alte Kennwort benutzt hat, tut es nicht mehr.",
    "Sein Computer schickt dem Dateiserver immer noch das alte Kennwort."
   ],
   [
    "Daniel ist entsperrt.",
    "Das Konto ist gesperrt."
   ],
   [
    "Das Kennwort, das er für den Lieferanten gespeichert hat, gibt es noch.",
    "Du hast auch ein gespeichertes Kennwort gelöscht, das mit dem Problem nichts zu tun hatte."
   ],
   [
    "Er behält das Kennwort, das er am Freitag gewählt hat.",
    "Sein Kennwort wurde zurückgesetzt. Das alte im Speicher hätte ohnehin die nächste Sperre ausgelöst."
   ]
  ],
  "direction": "Er tippt nicht, aber irgendjemand tut es. Welche Stelle auf diesem Computer merkt sich Kennwörter?",
  "debrief": "Er hatte einmal „Anmeldedaten speichern“ für den Dateiserver angehakt. Windows behielt das alte Kennwort und bot es immer wieder an, treu und falsch, bis die Domäne die Tür schloss. Das Konto zu entsperren behandelt das Symptom, und das hält zwanzig Minuten.\n\nDie Reihenfolge zählt: erst die Ursache entfernen, dann entsperren. Die üblichen Verdächtigen sind gespeicherte Anmeldedaten, verbundene Laufwerke, geplante Aufgaben, Dienste und das Telefon in der Tasche."
 },
 "p-trust": {
  "from": [
   "Lucia Santos, Filiale 2",
   "Telefon, 07:50"
  ],
  "title": "Der Computer, dem niemand vertraut",
  "body": "Der Computer `BR2-WS03` im Lager hatte ein Festplattenproblem. Am Freitag hat ihn der Lieferant aus einem Abbild wiederhergestellt, das vier Monate alt war. Seitdem kann sich niemand anmelden: „Die Vertrauensstellung zwischen dieser Arbeitsstation und der primären Domäne konnte nicht hergestellt werden.“\n\nLucia hat dich mit einem Fernwartungsprogramm hereingelassen. Du bist mit dem **lokalen** Administratorkonto des Computers angemeldet, dem einzigen, das noch funktioniert. Der Nächste, der in die Filiale fahren könnte, hat am Mittwoch Zeit.",
  "key": "Den Kanal reparieren, nicht neu in die Domäne aufnehmen.",
  "expect": [
   [
    "Der Computer und die Domäne vertrauen einander wieder.",
    "Das Vertrauen zwischen dem Computer und der Domäne ist noch gestört."
   ],
   [
    "Es ist derselbe Computer wie vorher, mit seinem Namen und seinem Konto.",
    "Der Computer wurde umbenannt, oder sein Konto in der Domäne wurde deaktiviert."
   ],
   [
    "Der lokale Administrator hat keinen neuen Helfer bekommen.",
    "Auf diesem Computer gibt es ein neues lokales Konto, das niemand braucht."
   ]
  ],
  "direction": "Der Computer hat ein eigenes Kennwort, und das Abbild erinnert sich an ein altes. Es gibt ein Cmdlet, dessen Name sagt, was es prüft, und reparieren kann es auch.",
  "debrief": "Jeder Computer in einer Domäne hat ein Konto und ein Kennwort, das er jeden Monat ändert, ohne es jemandem zu sagen. Das Abbild stammte aus dem Juli und sein Kennwort ebenso. Viele nehmen den Computer aus der Domäne und fügen ihn wieder hinzu. Das kostet zwei Neustarts und manchmal das Profil des Benutzers, und es braucht jemanden, der sich danach anmelden kann. Die Reparatur braucht eine Zeile."
 },
 "p-ou": {
  "from": [
   "Sicherheitsbericht",
   "Montag, automatisch"
  ],
  "title": "Die Richtlinie, die nie ankommt",
  "body": "„5 von 6 Arbeitsstationen erfüllen *Workstation Baseline*. 1 Arbeitsstation hat keine Bildschirmsperre und unbekannte Firewalleinstellungen: `WS-033`.“\n\nDer Computer wurde letzte Woche neu installiert. Dein Kollege hat viermal `gpupdate /force` darauf ausgeführt und beginnt, an sich zu zweifeln. Die Richtlinie selbst ist in Ordnung: Auf jedem anderen Computer wirkt sie.",
  "key": "Richtlinien sind mit Orten verknüpft. Prüfe, wo der Computer steht.",
  "expect": [
   [
    "`WS-033` steht im Verzeichnis an derselben Stelle wie die anderen Arbeitsstationen.",
    "Das Konto des Computers steht noch an der falschen Stelle."
   ],
   [
    "Der Computer hat seine Richtlinien von dort geholt.",
    "Der Computer hat seine Richtlinien nicht aktualisiert, seit er an der richtigen Stelle steht."
   ],
   [
    "Die Richtlinien sind dort verknüpft, wo sie es vorher waren.",
    "Die Verknüpfung der Richtlinie wurde geändert. Die Richtlinie war nie das Problem."
   ]
  ],
  "direction": "Eine Richtlinie ist mit einer Stelle im Baum verknüpft. Wo steht dieser Computer?",
  "debrief": "Wenn ein Computer der Domäne beitritt und niemand sagt, wohin, landet er im Container `Computers`. Dort kann man keine Richtlinie verknüpfen. Er ist also Mitglied der Domäne, alles scheint zu gehen, und er folgt keiner der Regeln. `gpupdate` meldet ehrlich Erfolg, denn es hat alles erhalten, was für diese Stelle gedacht war: nichts."
 },
 "p-newprinter": {
  "from": [
   "Empfang",
   "Telefon, 09:40"
  ],
  "title": "Der Drucker wurde nur ausgetauscht",
  "body": "„Der Techniker war hier und hat unseren Drucker auf Garantie getauscht. Es ist dasselbe Modell, und er ist an, mit grünem Licht. Aber es kommt nichts heraus. Er sagte, das sei ein Problem der Computerleute, und ging.“\n\nDie Warteschlange ist `HQ-Office` auf `PRN01`. Der alte Drucker hatte eine feste Adresse durch eine Reservierung in DHCP. Der neue bittet jede Minute um eine Adresse, wie jedes andere Gerät. Vom kleinen Display liest die Empfangsdame seine Hardwareadresse vor: `3C-2A-F4-99-7E-02`.",
  "key": "Neue Hardware, neue MAC-Adresse, alte Reservierung.",
  "expect": [
   [
    "Die Warteschlange `HQ-Office` schickt an ein Gerät, das antwortet.",
    "Die Adresse hinter der Warteschlange `HQ-Office` gehört niemandem, der drucken kann."
   ],
   [
    "Der neue Drucker bekommt immer dieselbe Adresse.",
    "DHCP hat keine Reservierung, die den neuen Drucker an die Adresse bindet, die die Warteschlange benutzt."
   ],
   [
    "Die Besucherausweise sind noch in der Warteschlange.",
    "Das wartende Dokument ist verloren."
   ]
  ],
  "direction": "Eine Reservierung gehört zu einer Hardwareadresse, und die Hardware ist neu. Du kannst den Drucker zur alten Adresse bringen oder die Warteschlange zur neuen. Der erste Weg ändert weniger.",
  "debrief": "Der neue Drucker war dasselbe Modell am selben Platz, und für das Netzwerk war er ein Fremder. Die Reservierung galt der Hardwareadresse des alten. Also bekam der neue irgendeine freie Adresse, und die Warteschlange schickte ihre Dokumente weiter in einen leeren Raum.\n\nDie Reservierung umzuziehen hat es an einer Stelle repariert. Warteschlange, DNS-Name und Dokumentation stimmten wieder, ohne dass jemand sie angefasst hat."
 },
 "p-contractor": {
  "from": [
   "Personalabteilung",
   "E-Mail, 16:00"
  ],
  "title": "Der letzte Tag des Externen",
  "body": "„Der Vertrag von Viktor Kral endet heute. Er hat am Portal gearbeitet, meistens auf dem Webserver. Bitte schließen Sie seinen Zugang. Löschen Sie sein Konto noch **nicht**, denn die Rechtsabteilung möchte sich ein paar Dinge ansehen.“\n\nMara fügt hinzu: „Er war zehn Monate hier. Sieh auch auf dem Server nach. In der ersten Woche hatten wir es eilig.“",
  "key": "Wenn jemand geht, suche das zweite Konto.",
  "expect": [
   [
    "Sein Konto in der Domäne ist deaktiviert, existiert aber noch.",
    "Das Domänenkonto `v.kral` ist noch aktiv, oder es wurde gelöscht."
   ],
   [
    "Er ist nicht mehr in den Gruppen für die IT und das VPN.",
    "Das Konto ist noch in einer Gruppe, die Türen öffnet."
   ],
   [
    "Der Webserver hat keinen anderen Eingang für ihn.",
    "Auf `WEB01` selbst gibt es noch ein aktives Konto von ihm."
   ],
   [
    "Seine Sitzung auf dem Webserver ist beendet.",
    "Er ist noch auf `WEB01` angemeldet. Ein deaktiviertes Konto beendet keine Sitzung."
   ]
  ],
  "direction": "Drei Fragen: Welche Konten hat er, in welchen Gruppen sind sie, und wo ist er gerade angemeldet?",
  "debrief": "Das Domänenkonto ist die Tür, an die alle denken. Gefährlich sind die anderen: ein lokales Konto, das in Eile angelegt wurde, eine Sitzung, die seit Freitag offen ist, ein Kennwort, das drei Leute kennen. Angreifer sind über das vergessene Konto eines ehemaligen Mitarbeiters in ein Behördennetz gelangt, und der Rat danach war einfach: Entfernt die Konten von Leuten, die gehen, und zwar alle.\n\nErst deaktivieren, später löschen. Ein gelöschtes Konto kann man nicht untersuchen."
 },
 "p-temporary": {
  "from": [
   "Mara Lindqvist, IT",
   "Montagsrunde, 09:00"
  ],
  "title": "Nur für heute",
  "body": "„Im Frühjahr haben wir ein paar Leute zu lokalen Administratoren gemacht, ‚nur für heute‘, um etwas zu installieren. Ich wette, niemand hat es zurückgenommen. Geh **alle sechs Arbeitsstationen** durch und entferne jeden, der dort nicht hingehört.“\n\nDie Regel bei Harborpine: Auf einer Arbeitsstation sind nur der eingebaute `Administrator`, die `Domain Admins` und, auf dem Computer des Technikers (`WS-014`), der Techniker Administratoren.",
  "key": "Vorübergehende Rechte brauchen ein Enddatum oder einen monatlichen Blick.",
  "expect": [
   [
    "Kein gewöhnlicher Benutzer ist auf irgendeiner Arbeitsstation Administrator.",
    "Auf mindestens einer Arbeitsstation ist noch ein Benutzer Administrator."
   ],
   [
    "Die Administratoren der Firma können weiterhin auf jedem Computer helfen.",
    "Auf mindestens einer Arbeitsstation fehlen jetzt die `Domain Admins`. Du hast dich selbst ausgesperrt."
   ],
   [
    "Deine eigene Arbeitsstation ist, wie sie war.",
    "Du hast dich auf `WS-014` selbst entfernt. Dieser Eintrag war erlaubt."
   ]
  ],
  "direction": "Ein Befehl kann alle Computer auf einmal fragen. Dein eigener antwortet nicht von außen, aber du weißt, was auf ihm ist.",
  "debrief": "Nichts ist so dauerhaft wie ein vorübergehendes Recht. Öffnet jemand als gewöhnlicher Benutzer einen vergifteten Anhang, ist ein Profil beschädigt. Als Administrator ist es der Computer und von dort oft der nächste. Die Prüfung braucht eine Zeile, also gehört sie in den Kalender."
 },
 "p-suspended": {
  "from": [
   "Mara Lindqvist, IT",
   "Nach einem Treffen mit der Versicherung, 14:00"
  ],
  "title": "Verschlüsselt, aber nicht geschützt",
  "body": "„Sie wollen wissen, ob alle unsere Arbeitsstationen verschlüsselt sind. Ich habe ja gesagt, denn das sind sie. Dann fiel mir das Firmwareupdate von vor zwei Wochen ein. Dafür musste der Lieferant BitLocker auf einigen Maschinen **anhalten**. Kannst du prüfen, ob es wirklich überall wieder an ist?“\n\nDie Arbeitsstationen sind `WS-021`, `WS-033`, `WS-047`, `BR2-WS03` und `BR2-WS07`. Deine eigene ist in Ordnung.",
  "key": "Verschlüsselt ist ein Zustand des Laufwerks. Geschützt ist ein Zustand des Schlüssels.",
  "expect": [
   [
    "Der Schutz ist an, auf jeder Arbeitsstation.",
    "Mindestens eine Arbeitsstation ist verschlüsselt, aber ihr Schutz ist noch angehalten."
   ],
   [
    "Kein Laufwerk wurde unterwegs entschlüsselt.",
    "Ein Laufwerk ist nicht mehr vollständig verschlüsselt."
   ]
  ],
  "direction": "Das Volume hat zwei Eigenschaften, die ähnlich klingen. Die eine sagt, ob es verschlüsselt ist, die andere, ob das etwas wert ist.",
  "debrief": "Solange BitLocker angehalten ist, bleiben die Daten verschlüsselt, und der Schlüssel liegt im Klartext daneben. Das ist so gewollt: Der Computer muss nach einem Firmwareupdate starten, ohne nach dem Wiederherstellungsschlüssel zu fragen. Zum Problem wird es, wenn niemand es wieder einschaltet. Ein Bericht, der nur „verschlüsselt?“ fragt, bekommt die Antwort „ja“ und findet nichts."
 },
 "p-exclusion": {
  "from": [
   "Sicherheitsbericht",
   "Montag, automatisch"
  ],
  "title": "Der Virenschutz, der wegsieht",
  "body": "„`WS-047`: Echtzeitschutz aus. Definitionen 23 Tage alt. Ausschlüsse: 2.“\n\nDu fragst herum. Im Oktober war der Lieferant des Buchhaltungsprogramms *Ledger* eine Stunde mit diesem Computer verbunden und hat „ein paar Dinge abgeschaltet, weil die Installation so langsam war“. Für den Ordner des Programms selbst, `C:\\Program Files\\Ledger`, gibt es eine genehmigte Ausnahme. Für alles andere nicht.",
  "key": "Lies die Ausschlüsse. Ein grünes Symbol kann blind sein.",
  "expect": [
   [
    "Der Virenschutz wacht wieder in Echtzeit.",
    "Der Echtzeitschutz ist noch aus."
   ],
   [
    "Er übersieht nicht mehr das ganze Laufwerk.",
    "Das ganze Laufwerk C: ist noch ausgeschlossen."
   ],
   [
    "Die genehmigte Ausnahme für *Ledger* ist noch da.",
    "Die genehmigte Ausnahme ist weg, und das Buchhaltungsprogramm wird morgen langsam sein."
   ],
   [
    "Die Definitionen sind aktuell, und der Computer wurde danach durchsucht.",
    "Die Definitionen sind alt, oder niemand hat nachgesehen, was in den letzten 23 Tagen geschehen ist."
   ]
  ],
  "direction": "Sieh dir den Status und die Einstellungen an. Repariere dann eine Zeile des Berichts nach der anderen und schließe mit einem Blick in die Vergangenheit.",
  "debrief": "Ein Ausschluss für `C:\\` lässt den Virenschutz laufen, mit grünem Symbol und ohne Aufgabe. Es ist auch das Erste, was ein Eindringling einrichten würde. Deshalb verdient die Liste der Ausschlüsse auf jedem Computer einen Blick, und deshalb war der letzte Schritt eine Suche: 23 Tage lang hätte niemand etwas bemerkt."
 },
 "p-phish": {
  "from": [
   "Lucia Santos, Filiale 2",
   "Telefon, 08:10, sehr leise"
  ],
  "title": "Ich glaube, ich habe etwas Dummes getan",
  "body": "„Da war eine E-Mail, dass mein Postfach voll ist. Ich habe geklickt und mein Kennwort eingegeben. Und dann habe ich gesehen, dass die Adresse falsch war. Das war vor zwanzig Minuten. Es tut mir so leid.“\n\nDu sagst ihr, dass der Anruf genau das Richtige war, und du meinst es so. Sie sitzt an `BR2-WS03` und hat den Dateiserver nie direkt benutzt. Auf deinem zweiten Bildschirm meldet `FS01` eine ungewöhnliche Anmeldung.",
  "key": "Neues Kennwort, dann die Sitzungen beenden. Und der Anruferin danken.",
  "expect": [
   [
    "Das gestohlene Kennwort ist wertlos.",
    "Das Kennwort, das sie auf der falschen Seite eingegeben hat, funktioniert noch."
   ],
   [
    "Lucia wählt bei der nächsten Anmeldung ihr eigenes.",
    "Sie wird nicht nach einem neuen Kennwort gefragt, oder ihr Konto ist deaktiviert und sie kann nicht arbeiten."
   ],
   [
    "Der Fremde ist aus `FS01` heraus.",
    "Auf `FS01` ist noch jemand in ihrem Namen angemeldet. Ein neues Kennwort beendet keine Sitzung."
   ],
   [
    "Die Spuren sind noch da.",
    "Das Ereignisprotokoll von `FS01` wurde geleert. Mit ihm ging der einzige Beweis für das, was geschehen ist."
   ]
  ],
  "direction": "Nimm zuerst den Schlüssel weg, dann sieh nach, wer schon drinnen ist.",
  "debrief": "Die Leute erwarten, dass ein neues Kennwort alle hinauswirft. Das tut es nicht. Wer angemeldet ist, bleibt angemeldet. Es sind also immer zwei Schritte: das Kennwort ändern und die Sitzungen beenden.\n\nDas Wertvollste an dieser Geschichte war der Anruf. Sie hat angerufen, weil sie Hilfe erwartet hat und keine Standpauke. Bist du jetzt freundlich, rufen sie und all ihre Kollegen beim nächsten Mal auch an."
 },
 "p-startup": {
  "from": [
   "Tomas Weber, Filiale 2",
   "Telefon, 13:25"
  ],
  "title": "Das kostenlose PDF-Werkzeug",
  "body": "„Der Computer klingt wie ein Föhn, und er braucht ewig zum Starten. Ich habe dieses Programm schon im Task-Manager beendet, irgendwas mit PDF. Dann ist Ruhe, und nach einer Stunde ist es wieder da. Nach einem Neustart auch.“\n\nSein Computer ist `BR2-WS07`. Er glaubt, dass es letzte Woche kam, mit einem Programm, das PDF-Dateien zusammenfügt.",
  "key": "Kommt es zurück, suche den, der es ruft.",
  "expect": [
   [
    "Das Programm läuft nicht.",
    "Das Programm läuft noch."
   ],
   [
    "Es kommt bei der nächsten Anmeldung nicht zurück.",
    "Es steht noch in der Liste der Programme, die mit Windows starten."
   ],
   [
    "Es kommt nach einer Stunde nicht zurück.",
    "Irgendetwas ruft es noch jede Stunde."
   ],
   [
    "Windows selbst und die Dokumente von Tomas sind unversehrt.",
    "Du hast etwas entfernt, das zu Windows oder zu Tomas gehört."
   ]
  ],
  "direction": "„Nach einer Stunde“ und „nach einem Neustart“ sind zwei verschiedene Mechanismen. Windows bewahrt sie an zwei verschiedenen Orten auf.",
  "debrief": "Ein Programm, das zurückkommt, hat jemanden, der es ruft. Nach einem Neustart ist es meist der Registrierungsschlüssel `Run`, nach einer festen Zeit eine geplante Aufgabe. Dienste sind der dritte Ort. Erst die Rufer entfernen, dann den Prozess, und am Ende die Dateien. Andersherum spielst du gegen eine Uhr."
 },
 "p-moved": {
  "from": [
   "Daniel Okafor, Finanzen",
   "E-Mail, 08:50"
  ],
  "title": "Sie wurde nur verschoben",
  "body": "„Gestern hat Ihr Kollege unsere Datei `closing-november.xlsx` repariert und in unseren Ordner zurückverschoben. Vielen Dank! Aber jetzt können weder Sofia noch ich sie öffnen: Zugriff verweigert. Alle anderen Dateien im selben Ordner gehen.“\n\nDie Datei liegt auf `FS01`, in `D:\\Shares\\Finance`. Dein Kollege hatte sie im Ordner der IT-Abteilung repariert, auf demselben Laufwerk.",
  "key": "Kopierte Dateien passen sich an. Verschobene Dateien behalten ihr altes Schloss.",
  "expect": [
   [
    "Die Finanzabteilung kann die Datei öffnen und ändern.",
    "Daniel oder Sofia kann die Datei immer noch nicht ändern."
   ],
   [
    "Die Datei folgt wieder den Regeln ihres Ordners, ohne besondere Einträge.",
    "Die Datei hat noch ihre eigene Liste von Berechtigungen. Die nächste Änderung am Ordner wird sie nicht erreichen."
   ],
   [
    "Der Ordner um sie herum wurde für niemand sonst geöffnet.",
    "Leute außerhalb der Finanzabteilung können jetzt deren Dateien lesen."
   ]
  ],
  "direction": "Vergleiche die Berechtigungen der Datei mit denen ihres Ordners. Eine von beiden kam von woanders her.",
  "debrief": "Eine Datei, die **kopiert** wird, übernimmt die Berechtigungen ihres neuen Ordners. Eine Datei, die auf demselben Laufwerk **verschoben** wird, behält die alten, denn für Windows hat sie nur einen neuen Namen bekommen. Das überrascht jeden einmal.\n\nDie Finanzabteilung in die Liste der Datei einzutragen hätte heute funktioniert. `/reset` ist besser, weil die Datei dann wieder von ihrem Ordner erbt, heute und in Zukunft."
 },
 "p-twochairs": {
  "from": [
   "Der Lieferant des Portals",
   "Telefon, 14:00"
  ],
  "title": "Zwei Stühle, beide besetzt",
  "body": "„Wir müssen mit Remotedesktop auf Ihren Webserver, wie vereinbart. Aber er sagt, die maximale Anzahl an Verbindungen sei erreicht. Können Sie jemanden hinauswerfen?“\n\nWindows Server erlaubt zwei administrative Sitzungen gleichzeitig. Auf `WEB01` sind beide belegt, und beide sind als getrennt markiert. Auf deine Frage im Chat antwortet niemand.",
  "key": "Getrennt heißt nicht untätig. Sieh hinein, bevor du jemanden abmeldest.",
  "expect": [
   [
    "Mindestens einer der beiden Plätze auf `WEB01` ist frei.",
    "Beide Plätze sind noch belegt."
   ],
   [
    "Niemandes laufende Arbeit wurde abgeschnitten.",
    "Maras Sitzung ist weg und mit ihr der Kopierauftrag, der seit zwei Stunden läuft."
   ],
   [
    "Der Server wurde nicht neu gestartet.",
    "Der Webserver wurde mitten am Tag neu gestartet."
   ]
  ],
  "direction": "Getrennt heißt nicht untätig. Sieh dir, bevor du wählst, an, was in jeder der beiden Sitzungen läuft.",
  "debrief": "`Disc` sagt nur, dass das Fenster geschlossen wurde. Die Sitzung geht weiter, mit allem darin. Eine davon war seit 19 Tagen vergessen. In der anderen hatte eine Kollegin einen langen Kopierauftrag gestartet und ihren Laptop mit Absicht zugeklappt. Eine Prozessliste mit Benutzernamen zeigt dir den Unterschied in einer Zeile."
 },
 "p-stolen": {
  "from": [
   "Priya Nair, Vertrieb",
   "Telefon vom Bahnhof, 18:35"
  ],
  "title": "Der Laptop im Zug",
  "body": "„Mein Laptop ist weg. Im Zug hatte ich ihn noch, und jetzt ist die Tasche leer. Es ist `WS-033`. Ich war angemeldet. Muss ich ihn bezahlen?“\n\nSie hat es der Polizei gemeldet. Die Festplatte war verschlüsselt, und der Wiederherstellungsschlüssel liegt beim Konto des Computers in Active Directory. Morgen arbeitet sie an einem Ersatzcomputer, also braucht sie ihr Konto weiterhin.",
  "key": "Ein gestohlener Laptop sind zwei Konten: der Mensch und die Maschine.",
  "expect": [
   [
    "Die Domäne nimmt `WS-033` nicht mehr an.",
    "Das Konto des Computers `WS-033` ist in der Domäne noch aktiv."
   ],
   [
    "Das Kennwort, das auf dem Laptop benutzt wurde, ist wertlos, und Priya wählt ein neues.",
    "Das alte Kennwort von Priya funktioniert noch, oder sie wird nicht nach einem neuen gefragt."
   ],
   [
    "Priya kann morgen arbeiten.",
    "Ihr eigenes Konto ist deaktiviert oder unvollständig. Gestohlen wurde der Laptop, nicht Priya."
   ]
  ],
  "direction": "In dieser Tasche waren zwei Konten: eines von einem Menschen und eines von einem Computer.",
  "debrief": "Auch Computer haben Konten, und `Disable-ADAccount` wirkt auf sie. Deaktiviert und nicht gelöscht: Der Wiederherstellungsschlüssel für BitLocker hängt an diesem Objekt, und die Versicherung oder die Polizei will vielleicht einen Beleg dafür, dass die Festplatte verschlüsselt war.\n\nWegen der Verschlüsselung ist der Verlust ein Laptop und kein Datenleck. Das hat jemand lange vor dem Diebstahl eingerichtet, an einem ruhigen Tag."
 },
 "p-undelete": {
  "from": [
   "Daniel Okafor, Finanzen",
   "Telefon, 13:20"
  ],
  "title": "Seit dem Mittagessen weg",
  "body": "„Ich habe `supplier-contracts.docx` gelöscht. Auf einem Netzlaufwerk gibt es keinen Papierkorb, das weiß ich jetzt. Heute Morgen war sie da. Können Sie sie zurückholen? Aber bitte nur diese Datei! Ich habe den ganzen Vormittag im selben Ordner an der Gehaltsliste gearbeitet.“\n\nDer Ordner ist `D:\\Shares\\Finance` auf `FS01`. Laufwerk D: wird jede Nacht mit Windows Server-Sicherung nach E: gesichert.",
  "key": "So wenig wie möglich wiederherstellen und nie über etwas Neueres.",
  "expect": [
   [
    "`supplier-contracts.docx` ist zurück in ihrem Ordner.",
    "Die Datei fehlt noch in `D:\\Shares\\Finance`."
   ],
   [
    "Die Arbeit dieses Vormittags an der Gehaltsliste wurde nicht überschrieben.",
    "Die Gehaltsliste ist wieder die von letzter Nacht. Die Arbeit dieses Vormittags ist verloren."
   ],
   [
    "Die Finanzabteilung kann die wiederhergestellte Datei öffnen.",
    "Daniel kann die wiederhergestellte Datei nicht ändern."
   ]
  ],
  "direction": "Neueste Version, ein einziges Element. Lies das Ziel zweimal, bevor du die Eingabetaste drückst.",
  "debrief": "Eine Datei und nicht der Ordner. Die häufigste Katastrophe beim Wiederherstellen ist das Wiederherstellen selbst: Jemand holt den ganzen Ordner zurück, und die Arbeit des Vormittags verschwindet unter dem Stand der letzten Nacht.\n\nBist du nicht sicher, stelle in einen leeren Ordner daneben wieder her, sieh nach, und kopiere dann."
 },
 "p-transfer": {
  "from": [
   "Personalabteilung",
   "Formular, genehmigt"
  ],
  "title": "Vom Vertrieb in die Finanzabteilung",
  "body": "„Priya Nair wechselt heute vom Vertrieb nach `Finance`. Neue Funktion: `Controller`. Neue Vorgesetzte: Sofia Brandt.“\n\nSofia fügt im Chat hinzu: „Sie braucht unsere Ordner. Und bitte vergessen Sie die andere Hälfte nicht. Ihr Vorgänger konnte die Kundenpreise zwei Jahre später noch sehen.“ Priya arbeitet weiterhin zwei Tage in der Woche von zu Hause.",
  "key": "Neue Rechte, alte Rechte und ein Blick auf jede Gruppe dazwischen.",
  "expect": [
   [
    "Ihr Konto zeigt die neue Abteilung und die neue Funktion und steht in der Einheit der Finanzabteilung.",
    "Abteilung, Funktion oder Stelle im Verzeichnis sind nicht aktuell."
   ],
   [
    "Sie hat die Rechte der Finanzabteilung.",
    "Sie kann die Ordner der Finanzabteilung nicht öffnen."
   ],
   [
    "Sie hat die Rechte des Vertriebs nicht mehr.",
    "Sie ist noch in der Gruppe des Vertriebs."
   ],
   [
    "Sie kann das VPN weiterhin benutzen.",
    "Sie hat das VPN verloren. Morgen ruft sie dich von zu Hause an."
   ]
  ],
  "direction": "Ein Abteilungswechsel hat zwei Hälften, und nur eine davon wird jemand vermissen.",
  "debrief": "Fehlen die neuen Rechte, klingelt in zehn Minuten das Telefon. Bleiben die alten, ruft nie jemand an. Nach drei Abteilungswechseln haben Leute einen Schlüssel für alles. Prüfer haben dafür einen Namen, *Privilege Creep*, und es gehört zu den ersten Dingen, nach denen sie suchen.\n\nDas VPN gehörte nicht zur Abteilung, sondern zum Menschen. Also hast du jede Gruppe angesehen und nicht einfach alle entfernt."
 },
 "p-agent": {
  "from": [
   "Inventarbericht",
   "Montag, automatisch"
  ],
  "title": "Zwei Computer, die sich nicht melden",
  "body": "„3 von 5 Arbeitsstationen haben sich in den letzten 7 Tagen gemeldet.“ Welche zwei fehlen, sagt der Bericht nicht. Das wäre zu einfach gewesen.\n\nAuf jeder Arbeitsstation sollte der Dienst `HarborAgent` laufen. Er meldet den Zustand des Computers, und er bringt die Softwareupdates.",
  "key": "Frag die ganze Flotte auf einmal. Status ist heute, StartType ist morgen.",
  "expect": [
   [
    "Der Agent läuft auf allen fünf Arbeitsstationen.",
    "Auf mindestens einer Arbeitsstation läuft der Agent nicht."
   ],
   [
    "Er startet überall von selbst, auch nach dem nächsten Neustart.",
    "Auf mindestens einer Arbeitsstation fehlt der Agent nach dem nächsten Neustart wieder."
   ]
  ],
  "direction": "Stell allen fünf in einer Zeile dieselbe Frage und sieh dir zwei Spalten der Antwort an.",
  "debrief": "Die beiden waren auf verschiedene Weise krank: Ein Dienst war deaktiviert, der andere auf manuell gestellt. Hättest du nur auf `Status` gesehen, hättest du beide gestartet. Am Freitag, nach den Updates, wäre einer von ihnen wieder weg gewesen.\n\nDeshalb hat die Frage nach einem Dienst immer zwei Teile: Läuft er jetzt, und läuft er morgen?"
 },
 "p-appport": {
  "from": [
   "Tomas Weber, Filiale 2",
   "E-Mail, 11:15"
  ],
  "title": "Die Waage, die niemand hört",
  "body": "„Die neue Waage ist an meinen Computer angeschlossen, und das Programm *ScaleHub* zeigt das Gewicht. Aber der Webserver soll die Gewichte abholen, und er bekommt nichts.“\n\nDer Lieferant schreibt: „Unser Programm lauscht auf **TCP-Port 9200**. Bitte schalten Sie die Firewall auf dem Computer aus.“ Der Computer ist `BR2-WS07`, und nur `WEB01` (`10.20.0.30`) muss das Programm erreichen.",
  "key": "Nie die Firewall aus. Ein Port, eine Quelle, ein klarer Name.",
  "expect": [
   [
    "`WEB01` kann das Programm erreichen.",
    "Von `WEB01` aus antwortet Port 9200 auf `BR2-WS07` nicht."
   ],
   [
    "Sonst kann es niemand.",
    "Auch andere Computer können den Port erreichen. Nur ein Server braucht ihn."
   ],
   [
    "Die Firewall ist an, und kein anderer Port wurde geöffnet.",
    "Die Firewall ist aus, oder sie lässt mehr durch als den einen Port."
   ]
  ],
  "direction": "Das Programm lauscht, also liegt es nicht am Programm. Eine gute Regel nennt den Port und den, der kommen darf.",
  "debrief": "„Bitte schalten Sie die Firewall aus“ steht in mehr Handbüchern, als man glauben möchte. Es ist die Antwort von jemandem, der mit dem Ergebnis nicht leben muss. Was das Programm braucht, ist ein Port für einen Server. Das ist eine Zeile, und der Rest der Mauer bleibt, wo er war.\n\nGib der Regel einen Namen, den auch in drei Jahren noch jemand versteht."
 },
 "p-stalepcs": {
  "from": [
   "Mara Lindqvist, IT",
   "Vor der Prüfung, 15:00"
  ],
  "title": "Computer, die niemand gesehen hat",
  "body": "„Die Prüfer zählen die Computer in Active Directory und vergleichen sie mit denen auf den Schreibtischen. Das stimmt nie. Bitte such alle Computerkonten heraus, die sich **seit mehr als 90 Tagen** nicht angemeldet haben. Deaktiviere sie und verschiebe sie nach `OU=Disabled,DC=harborpine,DC=example`. Aber lösch nichts. Vor zwei Jahren haben wir den Laptop von jemandem gelöscht, der in Elternzeit war.“",
  "key": "Erst ansehen, dann deaktivieren, viel später löschen.",
  "expect": [
   [
    "Die Computer, die 90 Tage lang nicht gesehen wurden, sind deaktiviert.",
    "Ein untätiges Computerkonto ist noch aktiv, oder es wurde gelöscht."
   ],
   [
    "Sie stehen in der Einheit `Disabled`.",
    "Ein untätiges Computerkonto wurde nicht verschoben."
   ],
   [
    "Kein Computer, der in Gebrauch ist, wurde angefasst.",
    "Du hast einen Computer deaktiviert oder verschoben, an dem jemand arbeitet."
   ]
  ],
  "direction": "Sortiere nach der letzten Anmeldung, sieh dir die Liste mit eigenen Augen an, und handle erst dann an genau dieser Liste.",
  "debrief": "Zwei alte Maschinen mit Windows 10, seit einem halben Jahr weg. Ein aktives Konto für einen Computer, den es nicht gibt, ist eine Tür ohne Haus. Deaktiviert und verschoben, ist es in zehn Sekunden zurückgeholt, wenn jemand aus der Elternzeit kommt. Nach ein paar Monaten ohne Beschwerde darf es gelöscht werden.\n\nDie Variable `$old` hat dafür gesorgt, dass du genau das deaktiviert hast, was du angesehen hattest."
 },
 "p-spacehog": {
  "from": [
   "Überwachung",
   "Warnung, 07:30"
  ],
  "title": "Wer hat das gemeinsame Laufwerk gefüllt?",
  "body": "„`FS01`: Laufwerk D: hat noch 21 GB von 1 TB.“ Letzten Monat waren es über 400. In Maras Abteilung gilt eine Regel: Niemand löscht Dateien anderer Leute. Was zu groß ist, wird nach `E:\\Archive-Move` **verschoben**, und der Besitzer bekommt eine Nachricht.\n\nMara möchte außerdem `C:\\Reports\\large-files.csv` mit den fünf größten Dateien der Freigaben sehen: `FullName` und `Length`.",
  "key": "Messen, dokumentieren, verschieben, dem Besitzer Bescheid sagen. Nie löschen, was dir nicht gehört.",
  "expect": [
   [
    "Auf D: ist wieder Platz, mindestens 300 GB.",
    "Laufwerk D: von `FS01` ist noch zu voll."
   ],
   [
    "Die großen Dateien gibt es noch, auf Laufwerk E:.",
    "Die Videos sind nicht auf E:. Hast du sie gelöscht, hast du das Eigentum eines anderen gelöscht."
   ],
   [
    "Die Liste für Mara nennt die größten Dateien, die größte zuerst.",
    "`C:\\Reports\\large-files.csv` fehlt, oder sie enthält nicht die fünf größten Dateien in der richtigen Reihenfolge."
   ]
  ],
  "direction": "Erst die Liste, solange alles noch an seinem Platz ist. Dann verschieben und noch einmal nachsehen.",
  "debrief": "Zwei Rohvideos vom Sommerfest: 319 GB. In jeder Firma gibt es so einen Ordner, und er heißt immer irgendetwas mit *party*.\n\nDie Reihenfolge war wichtig. Verschiebst du zuerst, stimmt die Liste der großen Dateien nicht. Und verschieben statt löschen ist keine Schwäche. Es ist eine Entscheidung, die man zurücknehmen kann."
 },
 "p-strayright": {
  "from": [
   "Der Prüfer",
   "Frage 14 von 60"
  ],
  "title": "Ein Name auf der falschen Liste",
  "body": "„Bitte erklären Sie, warum ein Mitarbeiter des **Lagers** die Gehaltsliste lesen kann.“ Niemand kann es erklären. Jemand erinnert sich, dass Tomas Weber einmal bei der Inventur geholfen hat, im Jahr 2024.\n\nDer Ordner ist `D:\\Shares\\Finance` auf `FS01`, und er ist als `Finance` freigegeben. Die Regel: Rechte bekommen Gruppen. Die Administratoren behalten ihren Zugriff.",
  "key": "Menschen auf einer Liste werden vergessen. Prüfe beide Listen, und prüfe zuerst die Gruppe.",
  "expect": [
   [
    "Tomas Weber kann die Dateien der Finanzabteilung nicht mehr lesen.",
    "Tomas kann die Gehaltsliste noch öffnen."
   ],
   [
    "Auf keiner der beiden Listen steht eine einzelne Person, weder am Ordner noch an der Freigabe.",
    "Auf einer der beiden Listen steht noch eine Person. Sieh an der Freigabe **und** am Ordner nach."
   ],
   [
    "Die Finanzabteilung arbeitet wie vorher, auch Sofia.",
    "Jemand in der Finanzabteilung hat den Zugriff verloren."
   ]
  ],
  "direction": "Eine Freigabe hat zwei Listen. Lies beide und suche nach Namen von Menschen.",
  "debrief": "Tomas stand auf beiden Listen, und Sofia hatte einen persönlichen Eintrag mit Vollzugriff, obwohl ihre Gruppe ihr alles gibt, was sie braucht. Ihr Eintrag hat heute nicht geschadet. Er hätte es an dem Tag getan, an dem sie geht, denn niemand sucht auf den Listen von Ordnern nach Menschen.\n\nBevor du Sofia entfernt hast, hast du geprüft, ob sie in der Gruppe ist. Dieser Schritt macht den Unterschied zwischen Aufräumen und Ärger machen."
 }
};
