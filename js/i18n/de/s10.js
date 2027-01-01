/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s10, de. The fields are explained at fill() in js/i18n.js.
export default {
 "s10-change": {
  "title": "Die Kunst, etwas zu ändern",
  "body": "Sehr viele Ausfälle beginnen mit dem Satz „Ich wollte doch nur“. Niemand macht einen Server mit Absicht kaputt. Man macht ihn mit einer kleinen, vernünftigen Änderung kaputt, an einem Nachmittag, der sonst ruhig war. Der Unterschied zwischen Hobby und Beruf ist also nicht das Wissen. Es ist das, was **vor** der Eingabetaste passiert.\n\nIn Firmen heißt das **Change Management**, und viele denken dabei an Formulare. Vergiss die Formulare. Ein Änderungsplan ist eine Antwort auf sechs Fragen, und für eine kleine Änderung passt er auf eine Karteikarte.\n\n- **Was** änderst du, auf welchem Rechner, von welchem Wert auf welchen Wert?\n- **Warum?** Lautet die Antwort „weil es neuer ist“, denk noch einmal nach.\n- **Wer** wird es merken, und wissen sie davon?\n- **Wann?** Nicht am Freitagnachmittag. Nicht vor einem Feiertag. Nicht fünf Minuten, bevor du gehst.\n- **Woran erkennst du, dass es geklappt hat?** An einem Test, den du vorher aufgeschrieben hast, und nicht an einem Gefühl.\n- **Wie kommst du zurück?** Mit Befehlen, die du schon in den Plan getippt hast, denn in jenem Moment wirst du nicht klar denken können.\n\nDie letzte Frage trennt Profis von Optimisten. Kannst du sie nicht beantworten, hast du keine Änderung. Du hast eine Wette.\n\nUnd danach: eine Zeile in der Dokumentation, eine Nachricht an die Leute, die gewartet haben. Mara hat dafür einen Satz, der neben ihrem Monitor hängt, auf gelbem Papier, das fast weiß geworden ist. *Was nicht aufgeschrieben ist, ist nicht passiert. Was niemandem gesagt wurde, hat nicht geholfen.*"
 },
 "s10-plan": {
  "title": "Eine Änderung mit Netz",
  "body": "Die DNS-Server von Harborpine leiten unbekannte Namen an `1.1.1.1` weiter. Antwortet diese eine Adresse nicht, steht die ganze Firma ohne Namen aus dem Internet da. Du fügst eine zweite hinzu, `8.8.8.8`. Es ist eine kleine Änderung am empfindlichsten Dienst des Hauses, also bekommt sie einen Plan.\n\nSchreib zuerst den Plan, mit dem Wert, der jetzt gesetzt ist, vom Server gelesen und nicht aus dem Gedächtnis. Ändere dann, und teste mit dem Test aus dem Plan: Wird ein Name von draußen noch aufgelöst? Beachte, dass `Set-DnsServerForwarder` die Liste ersetzt. Nennst du nur die neue Adresse, ist die alte weg. Genau solche Einzelheiten sind der Grund, warum du den Rückweg aufschreibst, bevor du anfängst.",
  "task": "Lies die aktuellen Weiterleitungen von `DC01`. Schreibe `C:\\Reports\\change-01.txt` mit den Zeilen `What:`, `Why:`, `Who:`, `When:`, `Test:` und `Rollback:`. Setze dann die Weiterleitungen auf `1.1.1.1` und `8.8.8.8`, und führe deinen Test aus (`Resolve-DnsName example.com -Server DC01`).",
  "key": "Wenn du den Rückweg nicht aufschreiben kannst, ist es keine Änderung. Es ist eine Wette.",
  "linux": "Die Zeile `forwarders { ... };` in `named.conf`, mit demselben Bedarf an einem Plan.",
  "anatomy": [
   "die Server, die wir nach fremden Namen fragen",
   "die vollständige Liste, alt und neu",
   "auf diesem DNS-Server"
  ]
 },
 "s10-doc": {
  "title": "Dokumentation, die sich selbst schreibt",
  "body": "Niemand schreibt gern Dokumentation, und deshalb ist sie immer alt. Der Trick: Lass den Rechner den Teil schreiben, den ein Rechner weiß. Name, Adresse, Version, Arbeitsspeicher, Rollen, Freigaben, letztes Update: All das kommt aus Befehlen, die du kennst. Ein Skript schreibt für jeden Server eine Datei, jede Nacht, und sie ist nie älter als einen Tag.\n\nVon Hand schreibst du dann nur, was kein Befehl verraten kann: **wozu der Server da ist, wer verantwortlich ist und was man mit ihm nicht tun darf**. Das sind drei Zeilen, und für drei Zeilen hat jeder Zeit. In zwanzig Jahren voller Ausfälle hat noch nie jemand gesagt: „Wenn ich nur wüsste, wie viele Prozessoren er hat.“ Gesagt haben sie: „Wenn ich nur wüsste, wen ich anrufen soll.“",
  "task": "Erstelle `C:\\Reports\\FS01.md` mit Werten, die von `FS01` kommen: Name, IP-Adresse, Betriebssystem und die Namen der Freigaben. Füge drei Zeilen von Hand hinzu: `Purpose:`, `Owner:` und `Warning:`.",
  "key": "Der Rechner schreibt, was er weiß. Du schreibst, wen man anruft.",
  "linux": "Ansible-Facts und eine Jinja-Vorlage tun dasselbe.",
  "anatomy": [
   "sammle, was der Rechner weiß",
   "beginne einen Text über mehrere Zeilen",
   "mit Werten darin",
   "beende ihn, und speichere ihn"
  ]
 },
 "s10-message": {
  "title": "Worte für Menschen, die warten",
  "body": "Während eines Ausfalls ist Schweigen die schlimmste Nachricht. Den Rest stellen sich die Leute vor, und sie sind kreativ. Eine gute Nachricht ist kurz und beantwortet vier Fragen: **Was geht nicht? Wer ist betroffen? Was können Sie bis dahin tun? Wann hören Sie wieder von uns?** Die Ursache gehört nicht in die erste Nachricht. Du kennst sie noch nicht, und niemand hat gefragt.\n\nDie wertvollste Zeile ist die letzte. „Wir arbeiten daran“ ist eine Wand. „Nächste Meldung um 09:30 Uhr“ ist eine Tür, aber nur, wenn um 09:30 Uhr wirklich eine Meldung kommt, selbst wenn darin steht: „Nichts Neues, die nächste um 10:00 Uhr“. So gewinnst du etwas, das dir kein Befehl geben kann: Leute, die nicht anrufen, weil sie dir vertrauen.",
  "task": "Der Etikettendrucker im Lager fällt für eine Stunde aus. Schreibe `C:\\Reports\\message.txt` für die Belegschaft mit den Zeilen `Affected:`, `Who:`, `Until then:` und `Next update:` (mit einer Uhrzeit). Benutze höchstens 80 Wörter und keine Fachwörter wie spooler, port, queue oder driver.",
  "key": "„Nächste Meldung um 09:30 Uhr“ ist mehr wert als jede Erklärung.",
  "linux": "Auf jedem Betriebssystem ist es dasselbe, denn Menschen haben keine Kernelversion.",
  "anatomy": [
   "was nicht geht, in den Worten der Benutzer",
   "wer dieses Problem hat und wer nicht",
   "was sie jetzt tun können",
   "eine Uhrzeit, und dann hältst du sie ein"
  ]
 },
 "s10-oncall": {
  "title": "Das Telefon um 02:47 Uhr",
  "body": "Die erste Nacht in Bereitschaft ist ein Initiationsritus. Du wirst im Bett liegen und der Stille des Telefons zuhören. Wenn es endlich klingelt, ist dein Puls schneller als deine Gedanken. Das ist normal, es geht allen so, und es wird besser. Bis dahin ein paar Sätze von Leuten, die es seit zwanzig Jahren machen:\n\n**Die ersten fünf Minuten gehören der Frage und nicht der Antwort.** Wer ist betroffen? Seit wann? Was genau haben sie gesehen? Öffne eine Textdatei, und schreib alles mit der Uhrzeit auf. Das beruhigt dich, und am Morgen ist es dein Bericht.\n\n**Erst wiederherstellen, später verstehen.** Nachts ist das Ziel, dass die Leute wieder arbeiten können. Ein Neustart, der hilft, ist erlaubt, wenn du vorher die Protokolle sicherst. Die Ursache ist für den Tag, mit Kaffee und Kollegen.\n\n**Ändere eine Sache auf einmal.** Bei zwei Änderungen zugleich weißt du nicht, welche geholfen hat oder welche es schlimmer gemacht hat.\n\n**Ruf jemanden an.** Nach dreißig Minuten ohne Fortschritt weckst du eine Kollegin. Das ist keine Schwäche, das ist die Abmachung. Noch nie war jemand wütend über einen Anruf um drei. Wütend waren die Leute über einen Anruf um sieben, mit den Worten: „Ich arbeite seit drei daran.“\n\nUnd am nächsten Tag gibt es das Gespräch, das gute Teams besser macht. Es heißt **Nachbesprechung ohne Schuldzuweisung** (blameless postmortem). Ihr schreibt auf, was passiert ist, in der Reihenfolge der Zeit. Ihr fragt, warum es möglich war, und nicht, wer es getan hat. Kann ein Mensch mit einem Befehl eine Firma lahmlegen, dann ist nicht der Mensch das Problem. Jemand hat eine Maschine ohne Geländer gebaut, und jetzt baut ihr das Geländer.\n\nDie nächste Lektion ist so eine Nacht. Du weißt alles, was du brauchst."
 },
 "s10-runbook": {
  "title": "Schreib es für jemanden um drei Uhr morgens",
  "body": "Ein **Runbook** ist ein Rezept für eine Situation. Es ist kein Buch über den Druckserver. Es ist eine Seite: *Niemand kann drucken, was nun?* Geschrieben ist es für jemanden, der vor zwei Minuten noch geschlafen hat.\n\nGute sehen alle gleich aus. Ein Satz, woran man die Situation erkennt. Die Schritte, nummeriert, mit den genauen Befehlen zum Kopieren. Nach jedem Schritt: was du sehen solltest. Und am Ende die wichtigste Zeile: Wen rufe ich an, wenn es nicht hilft?\n\nSchreib es direkt nach dem Vorfall, solange du noch weißt, was dir gefehlt hat. Und lass es von dem Menschen testen, der am wenigsten davon versteht. Jede Frage, die auftaucht, ist eine fehlende Zeile.",
  "task": "Schreibe `C:\\Reports\\runbook-printing.md` für den Fall *Niemand kann drucken*. Es braucht einen Titel mit `#`, mindestens drei nummerierte Schritte, mindestens einen echten Befehl für den Dienst `Spooler` auf `PRN01`, eine Zeile, die mit `Expected:` beginnt, und eine Zeile, die mit `Escalation:` beginnt.",
  "key": "Eine Situation, eine Seite: erkennen, tun, sehen, anrufen.",
  "linux": "Dieselbe Seite, mit anderen Befehlen.",
  "anatomy": [
   "die Situation als Titel",
   "nummerierte Schritte mit Befehlen",
   "was du sehen solltest",
   "wen man anruft"
  ]
 },
 "s10-order": {
  "title": "Was kommt zuerst?",
  "body": "Montagmorgen, elf Tickets. Arbeitest du sie von oben nach unten ab, entscheidet der Zufall. Fängst du mit dem leichtesten an, fühlst du dich gut, und die Filiale steht mittags immer noch still.\n\nZwei Fragen geben dir die Reihenfolge. **Wie viele Menschen betrifft es?** Und **können sie noch arbeiten?** Ein Mensch, der nicht arbeiten kann, kommt vor zehn, die sich ärgern. Wenn niemand arbeiten kann, kommt das vor allem anderen. Die meisten Ticketsysteme machen daraus eine Zahl, von 1 (alles steht still) bis 4 (irgendwann).\n\nUnd noch etwas gehört zur Reihenfolge: Sag es den anderen. Wer weiß, dass er um elf an der Reihe ist, ruft nicht um zehn an. Eine Liste mit Uhrzeiten beruhigt mehr Leute als eine schnelle Lösung für einen von ihnen.",
  "task": "Hole die offenen Tickets von `http://intranet/api/tickets`, sortiert nach `priority` und dann nach `id`. Speichere `id`, `priority`, `site` und `title` in dieser Reihenfolge in `C:\\Reports\\today.csv`.",
  "key": "Wie viele, und können sie noch arbeiten? Dann sortieren und ihnen die Uhrzeit sagen.",
  "linux": "`curl ... | jq \"sort_by(.priority)\"`.",
  "anatomy": [
   "alle Tickets",
   "nur die offenen",
   "nach Dringlichkeit, dann nach Alter"
  ]
 },
 "s10-after": {
  "title": "Ohne Schuldigen",
  "body": "An einem Dienstag war das Portal vier Stunden lang ausgefallen. Am Mittwoch sitzen alle in einem Raum, und jemand fragt: „Wer war es?“ Es wird still. Von diesem Moment an findest du nichts mehr heraus.\n\nEs gibt eine bessere erste Frage: „Wie konnte es sein, dass das möglich war?“ Sie klingt fast gleich und ändert alles. Ein Kollege hat den falschen Servernamen getippt. Das stimmt, und es hilft dir nicht, denn morgen tippt jemand anders einen falschen Namen. Warum lief der Befehl, ohne nachzufragen? Warum unterschieden sich die Namen nur in einem Buchstaben? Warum hat die Überwachung es erst nach vierzig Minuten bemerkt? Diese Dinge lassen sich reparieren. Dass Menschen Fehler machen, lässt sich nicht reparieren.\n\nSchreib es auf eine Seite. **Was passiert ist**, mit Uhrzeiten, aus den Protokollen und nicht aus dem Gedächtnis. **Wen es betraf**, und wie lange. **Was geholfen hat**: Dieser Teil wird oft vergessen, und er ist der schönste. **Was wir ändern**: höchstens drei Punkte, jeder mit einem Namen und einem Datum. Zehn gute Vorsätze sind weniger wert als einer, der umgesetzt wird.\n\nSo eine Seite heißt Post-mortem, und gute Teams veröffentlichen ihre für die ganze Firma. Das braucht Mut, einmal. Danach kommen die Leute von selbst mit ihren Fehlern zu dir, früh, solange sie noch klein sind.\n\nDas funktioniert übrigens auch für dich selbst. Nach einem schlechten Tag: Was ist passiert, was hat geholfen, was ändere ich? Drei Zeilen in einem Notizbuch. In einem Jahr hast du ein Buch, das dir niemand verkaufen kann."
 },
 "s10-night": {
  "title": "Die erste Nacht",
  "body": "02:47 Uhr. Lucia Santos ruft aus der Nachtschicht in Filiale 2 an. Sie ist müde und genau, die beste Mischung. „Drei Sachen. Der Computer von Tomas, `BR2-WS07`, hat kein Netzwerk. Das Portal geht nicht mehr auf, bei niemandem hier, und der Lkw-Fahrer fragt schon. Und Etiketten kommen nicht heraus, an keinem der Computer. Der Lkw fährt um vier.“\n\nDrei Probleme zugleich müssen nicht eine Ursache haben. Du hast etwa eine Stunde, eine Textdatei und alles, was du gelernt hast. Schreib auf, was du findest. Am Morgen will Mara es lesen.",
  "key": "Eins nach dem anderen, und neben allem eine Uhrzeit. Dann wird aus der Nacht ein Bericht.",
  "hint": "Nimm dir eins nach dem anderen vor, und richte die Reihenfolge nach dem Lkw. Für jedes: Antwortet der Rechner, führt der Name an die richtige Stelle, läuft der Dienst?",
  "goals": [
   "`BR2-WS07` hat wieder eine richtige Adresse. (Er fragt von selbst alle paar Sekunden nach einer.)",
   "`portal.harborpine.example` führt zu einem Rechner, den es gibt, und öffnet sich von `ADM01` aus.",
   "Der Druckdienst auf `PRN01` läuft und startet nach einem Neustart von selbst.",
   "Sieh im Ereignisprotokoll nach, warum DHCP angehalten hat, bevor du wieder ins Bett gehst.",
   "Schreibe `C:\\Reports\\night.md` mit `Timeline:`, `DHCP:`, `Portal:`, `Printing:` und `Follow-up:`."
  ]
 },
 "s10-project": {
  "title": "Abschlussprojekt: Filiale 3 eröffnen",
  "body": "Harborpine eröffnet eine dritte Filiale, in einem kleinen Hafen mit schlechtem Kaffee und gutem Wetter. Die Leitung und den Switch installiert der Anbieter. **Alles andere ist deine Sache**, und niemand sagt dir die Befehle. So sieht die Arbeit aus: eine Seite Anforderungen und dein Name darunter.\n\nDas Netzwerk von Filiale 3 ist `10.23.10.0/24` mit dem Gateway `10.23.10.1`. Die erste Mitarbeiterin ist Nina Falk, Disponentin. Die Namen aller Dinge sollen dem Muster folgen, das Harborpine schon benutzt. Sieh dir zuerst die vorhandenen Objekte an, denn die beste Vorgabe einer Firma ist das, was sie schon tut.\n\nEs gibt keine Reihenfolge, die du einhalten musst, und es gibt kein Zeitlimit. Wenn alles grün ist, hast du ein echtes Projekt von Anfang bis Ende durchgeführt.",
  "key": "Du hast einen Ort gebaut, an dem Menschen arbeiten können. Sie werden es nie bemerken, und das ist das höchste Lob.",
  "hint": "Sieh für jede Anforderung zuerst nach, wie es Filiale 2 gemacht hat: Get-DhcpServerv4Scope, Get-ADOrganizationalUnit -Filter *, Get-SmbShare, Get-Printer.",
  "goals": [
   "**DHCP** auf `DC01`: ein Bereich `Branch 3 Clients` für `10.23.10.0`, von `.100` bis `.150`, aktiv, mit der Router-Option `10.23.10.1` und den DNS-Servern `10.20.0.10` und `10.20.0.11`.",
   "**DNS**: ein A-Eintrag `PRT-BR3` mit der Adresse `10.23.10.60`. Ein DHCP-Ausschluss ist nicht nötig, weil sie außerhalb des Bereichs liegt.",
   "**Active Directory**: eine OU `Branch3` unterhalb von `OU=Workstations`, verknüpft mit der Richtlinie `Workstation Baseline`.",
   "**Person**: die Gruppe `GG-Branch3` in `OU=Groups` und das Konto `n.falk` (Nina Falk, Abteilung Warehouse) in `OU=Warehouse,OU=Staff`, aktiviert, mit einem Kennwort, das geändert werden muss, in `GG-Warehouse` und `GG-Branch3`.",
   "**Dateien** auf `FS01`: der Ordner `D:\\Shares\\Branch3`, freigegeben als `Branch3`. `GG-Branch3` hat `Change` an der Freigabe und `Modify` in NTFS. Niemand sonst aus der Belegschaft hat Zugriff.",
   "**Drucken** auf `PRN01`: ein Drucker `BR3-Labels` mit dem Treiber `ZDesigner ZT411` und einem Port für `10.23.10.60`.",
   "**Übergabe**: `C:\\Reports\\branch3.md` mit `Network:`, `Accounts:`, `Files:`, `Printing:`, `Owner:`, `Test:` und `Rollback:`."
  ]
 },
 "s10-career": {
  "title": "Was als Nächstes kommt",
  "body": "Angefangen hast du mit `dir`. Inzwischen hast du ein gestohlenes Konto gefunden, die Rechnungen gerettet, um drei Uhr morgens eine Filiale wieder zum Leben erweckt und aus einer Seite Anforderungen eine neue gebaut. Die Rechner waren simuliert. Die Art zu denken war es nicht.\n\nJetzt brauchst du die echten. Microsoft bietet **Testversionen** von Windows Server an, die 180 Tage laufen, kostenlos. Zwei virtuelle Maschinen auf deinem eigenen Computer genügen: ein Domänencontroller, ein Mitgliedsserver. Mach sie kaputt, und repariere sie, ohne neu zu installieren. Ein Abend, an dem nichts funktioniert und du um halb zwölf den Grund findest, lehrt dich mehr als eine Woche Videos.\n\nWenn du Prüfungen magst oder dein Arbeitgeber, gibt es ein paar mit gutem Ruf. Bei **CompTIA Network+** und **Cisco CCNA** geht es um Netzwerke, und sie sind für alle in diesem Beruf nützlich. Für Windows-Server hat Microsoft **AZ-802**, das im September 2026 die beiden Prüfungen AZ-800 und AZ-801 ersetzt hat. Für die Cloud gibt es **AZ-104** und für die Computer der Benutzer **MD-102**. Prüfungen ändern sich oft, lies also die Seite des Anbieters, bevor du ein Buch kaufst. Ein Zertifikat öffnet eine Tür. Hinter der Tür bittet dich jemand, von einem Problem zu erzählen, das du gelöst hast.\n\nSammle also diese Probleme. Heb deine Notizen auf, die mit *Symptom, Cause, Fix, Verified*. Nach einem Jahr hast du ein Buch, das es nur einmal gibt.\n\nUnd drei Gewohnheiten, damit dir dieser Kurs bleibt, wenn du seine Befehle vergessen hast:\n\n- **Schau, bevor du tippst.**\n- **Schreib auf, was du geändert hast.**\n- **Sei die Kollegin oder der Kollege, den du dir an deinem ersten Tag gewünscht hast.**\n\nMara nimmt den gelben Zettel von ihrem Monitor. Sie brauche ihn nicht mehr, sagt sie. Sie klebt ihn an deinen."
 },
 "s10-sc-handover": {
  "title": "Szenario: Übergabe um sechs",
  "body": "Deine Schicht endet in zehn Minuten. Der Kollege von der Nacht, Yusuf, wird sich auf deinen Stuhl setzen, und er weiß nichts. Was du nicht aufschreibst, muss er um drei Uhr morgens herausfinden.\n\nSieh dir schnell die fünf Server `DC01`, `DC02`, `FS01`, `WEB01` und `PRN01` an, und schreibe `C:\\Reports\\handover.md`. Darin soll stehen: welche **offenen Tickets** mit Priorität 1 es gibt (mit ihren Nummern), welches **Laufwerk** weniger als 15 Prozent frei hat, welcher **Dienst**, der automatisch starten sollte, nicht läuft und wo, und wessen **Konto** gesperrt ist. Du musst nichts reparieren. Er muss es nur wissen.",
  "key": "Die Schicht ist vorbei, wenn der Nächste weiß, was du weißt.",
  "hint": "Vier Fragen, vier Befehle, vier Zeilen.",
  "goals": [
   "Die Übergabe nennt jedes offene Ticket mit Priorität 1.",
   "Sie nennt den Server und das Laufwerk, das voll wird.",
   "Sie nennt den Dienst, der nicht läuft, und seinen Server.",
   "Sie nennt das gesperrte Konto."
  ]
 },
 "s10-exam": {
  "title": "Abschlussprüfung: Fernverwaltung und Support",
  "body": "Vierzig Fragen aus allen elf Kapiteln, jedes Mal in neuer Auswahl. Mit 80 Prozent bestehst du. Nimm dir Zeit. Niemand ruft an.",
  "q": [
   [
    "Was muss ein Änderungsplan außer was, warum, wer und wann enthalten?",
    [
     "Einen Test und einen Rückweg",
     "Den Namen des Chefs",
     "Die Seriennummer",
     "Ein Budget"
    ],
    "Ohne Test weißt du nicht, ob es geklappt hat, und ohne Rückweg ist es eine Wette."
   ],
   [
    "Was ist die wertvollste Zeile in einer Nachricht über einen Ausfall?",
    [
     "Die Uhrzeit der nächsten Meldung",
     "Die technische Ursache",
     "Der Name des Verantwortlichen",
     "Eine Entschuldigung"
    ],
    "Sie schafft Vertrauen, und die Leute hören auf anzurufen."
   ],
   [
    "Nach dreißig Minuten in der Nacht ohne Fortschritt: Was tust du?",
    [
     "Eine Kollegin oder einen Kollegen anrufen",
     "Alle Server neu starten",
     "Bis zum Morgen warten",
     "Mehrere Dinge zugleich ändern"
    ],
    "Das ist keine Schwäche, das ist die Abmachung."
   ],
   [
    "Wozu dient eine Nachbesprechung ohne Schuldzuweisung?",
    [
     "Herauszufinden, warum der Fehler möglich war",
     "Den Schuldigen zu finden",
     "Das verlorene Geld zu zählen",
     "Die Versicherung zufriedenzustellen"
    ],
    "Kann ein Mensch mit einem Befehl eine Firma lahmlegen, fehlt ein Geländer."
   ],
   [
    "Welche Zeile gehört ans Ende jedes Runbooks?",
    [
     "Wen man anruft, wenn es nicht hilft",
     "Der Name des Autors",
     "Der Preis des Servers",
     "Ein Witz"
    ],
    "Wer es um drei Uhr morgens liest, braucht einen Ausweg."
   ],
   [
    "Drei Tickets: Ein Mensch kann gar nicht arbeiten, zehn Leute finden etwas lästig, eine Filiale steht still. In welcher Reihenfolge?",
    [
     "Die Filiale, der eine Mensch, die zehn",
     "Die zehn, die Filiale, der eine Mensch",
     "Der eine Mensch, die zehn, die Filiale",
     "In der Reihenfolge, in der sie hereinkamen"
    ],
    "Können sie noch arbeiten, und wie viele sind es?"
   ],
   [
    "Was ist die beste erste Frage nach einem Ausfall?",
    [
     "„Wie war es möglich, dass das passieren konnte?“",
     "„Wer war es?“",
     "„Wer bezahlt das?“",
     "„Können wir es geheim halten?“"
    ],
    "Wer nach einem Schuldigen fragt, erfährt die Ursache nicht."
   ]
  ]
 }
};
