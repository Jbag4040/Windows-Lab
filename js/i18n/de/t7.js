/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t7, de. The fields are explained at fill() in js/i18n.js.
export default {
 "r-method": {
  "title": "Der Unterschied zwischen Reparieren und Raten",
  "body": "Im September 1947 fanden die Ingenieure des Harvard Mark II eine Motte in einem der Relais, klebten sie ins Logbuch und schrieben daneben: erster tatsächlicher Fall, in dem ein Käfer (bug) gefunden wurde. Der Witz ist neunundsiebzig Jahre alt. Was die Leute vergessen, ist das Logbuch. Über die Motte konnten sie lachen, weil jemand nachgesehen hatte, Relais für Relais, bis nur noch eine Stelle übrig war, an der der Fehler sein konnte.\n\nDie meisten Menschen reparieren Computer nicht so. Sie probieren Dinge. Sie starten neu, sie installieren neu, sie ändern eine Einstellung, die 2014 jemand in einem Forum erwähnt hat, und manchmal geht das Problem weg. Dann haben sie nichts gelernt, denn sie haben fünf Dinge geändert und wissen nicht, welches es war. Und manchmal geht das Problem weg, während ein neues einzieht.\n\nEine Methode ist in den ersten fünf Minuten langsamer und für den Rest deines Lebens schneller:\n\n- **1. Sag genau, was nicht stimmt.** Nicht „das Netzwerk ist kaputt“, sondern „dieser Computer kann das Portal nicht öffnen, seit heute Morgen, mit dieser Meldung“. Die Hälfte aller Probleme verliert hier ihr Geheimnis.\n- **2. Finde die Grenze.** Wer hat es noch? Geht es mit einem anderen Namen, einem anderen Benutzer, einem anderen Rechner? Jede Antwort schneidet die Welt in zwei Hälften.\n- **3. Schau, bevor du anfasst.** Status, Ereignisprotokoll, freier Platz, Netzwerk. Lesen ist kostenlos und kann nichts schlimmer machen.\n- **4. Bilde einen Verdacht, und prüfe nur diesen.** Sag laut, was du zu sehen erwartest, wenn du recht hast.\n- **5. Ändere eine Sache.** Wenn es nicht hilft, mach sie rückgängig, bevor du die nächste versuchst.\n- **6. Beweise, dass es geht,** von dort aus, wo der Benutzer steht.\n- **7. Schreib es auf.** Zwei Zeilen genügen. Das nächste Opfer dieses Problems bist vielleicht du.\n\nDie älteste Frage des Berufs passt in Schritt zwei, und sie löst mehr Fälle als jedes Werkzeug: **Was hat sich geändert?** Maschinen wachen nicht schlecht gelaunt auf. Etwas wurde installiert, verschoben, umbenannt, ist voll geworden, abgelaufen oder wurde „nur kurz getestet“."
 },
 "t7-gather": {
  "title": "Erst sammeln, dann denken",
  "body": "Wenn sich ein Rechner danebenbenimmt, mach ein Foto, bevor du ihn anfasst. Ein Neustart leert den Speicher und mit ihm die Beweise. Vier Bereiche decken fast alles ab: das System (Version, Laufzeit), der Platz auf der Festplatte, die Dienste, die laufen sollten und es nicht tun, und die Fehler im Protokoll.\n\nSchreibe das Bild in eine einzige Datei. Du wirst es mit dem Zustand nach deiner Reparatur vergleichen, an das Ticket hängen oder einer Kollegin zeigen, die die Frage stellt, die du vergessen hast. Der Operator `>>` und das Cmdlet `Out-File -Append` hängen an dieselbe Datei an, und eine Überschrift mit `Write-Output` zwischen den Teilen macht sie lesbar.",
  "task": "Erstelle `C:\\Logs\\snapshot.txt` mit vier Teilen: dem Betriebssystem mit der Zeit seines letzten Starts, den Angaben zu den Laufwerken, den Diensten, die `Stopped` sind, obwohl sie `Automatic` sind, und den Fehlern des Protokolls `System`.",
  "key": "Ein Neustart ist Reparatur und Aktenvernichter zugleich. Erst fotografieren.",
  "linux": "Das ist der Moment für `uptime`, `df -h`, `systemctl --failed` und `journalctl -p err`."
 },
 "t7-perf": {
  "title": "Langsam: aber welche Art von langsam?",
  "body": "„Langsam“ ist ein Gefühl. Einem Computer können vier Dinge fehlen: Prozessor, Speicher, Festplatte oder Netzwerk, und jedes hat sein eigenes Heilmittel. Speicher für einen Rechner mit überlasteter Festplatte zu kaufen ist eine teure Art, nichts zu ändern.\n\n`Get-Counter` misst sie. Liegt `\\Processor(_Total)\\% Processor Time` minutenlang über 85, ist der Prozessor die Grenze. Liegt `\\Memory\\Available MBytes` unter ein paar Hundert, zusammen mit vielen `\\Memory\\Pages/sec`, ist der Speicher knapp. Liegt `\\PhysicalDisk(_Total)\\Avg. Disk Queue Length` über 2 pro Festplatte, stehen Anforderungen Schlange. Ohne Parameter zeigt `Get-Counter` die wichtigsten auf einmal. Frag dann, welcher Prozess es verursacht.",
  "task": "Führe `Get-Counter` aus und entscheide, welches der vier der Engpass ist. Miss es dreimal mit `-MaxSamples 3`. Schreibe dann ein Wort in `C:\\Logs\\bottleneck.txt`: `processor`, `memory`, `disk` oder `network`.",
  "key": "Prozessor, Speicher, Festplatte, Netzwerk. Miss, welches, bevor du eines kaufst.",
  "linux": "`vmstat`, `iostat` und `top` in einem Cmdlet.",
  "anatomy": [
   "miss",
   "wie viele Anforderungen auf die Festplatte warten",
   "dreimal, denn ein einzelner Wert ist Zufall"
  ]
 },
 "r-registry": {
  "title": "Die Einstellungen hinter den Einstellungen",
  "body": "Hinter fast jedem Schalter in den Windows-Einstellungen steckt ein Wert in einer Datenbank, der **Registrierung** (registry). Sie ersetzte in den Neunzigern Hunderte kleiner Textdateien, und seitdem hat sie den Ruf eines Spukhauses. Das ist ungerecht. Sie ist ein Baum aus Ordnern, den **Schlüsseln**, mit benannten **Werten** darin, und du kannst durch sie hindurchgehen wie durch eine Festplatte.\n\nZwei Zweige zählen im Alltag. `HKLM` (HKEY_LOCAL_MACHINE) enthält die Einstellungen des Computers. Um sie zu ändern, brauchst du ein Fenster mit erhöhten Rechten. `HKCU` (HKEY_CURRENT_USER) enthält die Einstellungen der angemeldeten Person, und die darf sie frei ändern. Wenn sich ein Programm für zwei Benutzer desselben Computers verschieden verhält, wohnt der Unterschied meistens in HKCU.\n\nPowerShell zeigt die Registrierung als Laufwerke: `Get-ChildItem HKLM:\\SOFTWARE` listet Schlüssel auf, und `Get-ItemProperty` liest die Werte eines Schlüssels. Das alte Werkzeug `reg` tut dasselbe in jeder Shell.\n\nDrei Stellen lohnen sich zu merken. Programme, die bei jeder Anmeldung starten, stehen in `...\\CurrentVersion\\Run`, und dort tragen sich ungebetene Gäste gern ein. Die Liste der installierten Programme ist in `...\\CurrentVersion\\Uninstall`. Und ob Remote Desktop erlaubt ist, entscheidet ein Wert mit dem reizenden Namen `fDenyTSConnections`, bei dem 0 ja bedeutet, denn es ist erlaubt, wenn es nicht verweigert wird.\n\nDie Registrierung kennt kein Rückgängig und kein Gewissen. Sie nimmt jeden Wert an, auch die, mit denen Windows nicht mehr startet. Exportiere also den Schlüssel, bevor du ihn änderst. `reg export` dauert eine Sekunde, und die Datei, die es schreibt, ist eine Rückgängig-Taste, die du selbst gebaut hast."
 },
 "t7-registry": {
  "title": "Lesen, sichern, ändern",
  "body": "`Get-ItemProperty` mit einem Schlüssel gibt seine Werte aus. `Set-ItemProperty` ändert einen, `Remove-ItemProperty` löscht einen. Schreibe das Laufwerk immer mit seinem Doppelpunkt: `HKCU:\\Software\\...`. Pfade mit Leerzeichen brauchen Anführungszeichen.\n\nSichere vor jeder Änderung den Schlüssel: `reg export HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run C:\\Logs\\run.reg`. Beachte, dass `reg` denselben Pfad **ohne** den Doppelpunkt schreibt, weil es älter ist. Die Datei ist reiner Text, und ein Doppelklick darauf stellt wieder her, was da war.",
  "task": "Ein Programm namens `QuickCoupons` startet bei jeder Anmeldung dieses Benutzers, und niemand will es. Lies den Schlüssel `HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run`, exportiere ihn nach `C:\\Logs\\run.reg`, und entferne nur diesen einen Wert.",
  "key": "Erst exportieren. Die Registrierung hat kein Rückgängig, es sei denn, du baust eines.",
  "linux": "Stell dir vor, alle Dateien in `/etc` und in deinem `~/.config` wären ein einziger Baum mit Typen.",
  "anatomy": [
   "lösche einen Wert",
   "in diesem Schlüssel",
   "mit diesem Namen"
  ]
 },
 "t7-repair": {
  "title": "Wenn Windows selbst beschädigt ist",
  "body": "Manchmal steckt der Fehler nicht in einem Programm, sondern in Windows: ein Absturz während eines Updates, eine sterbende Festplatte, ein Reinigungswerkzeug, das zu viel gereinigt hat. Zwei Befehle reparieren die Systemdateien, und ihre Reihenfolge ist wichtig.\n\n`sfc /scannow` vergleicht jede geschützte Systemdatei mit einer Referenzkopie und ersetzt die beschädigten. Diese Referenzkopie, der **Komponentenspeicher**, kann ebenfalls beschädigt sein. Dann meldet `sfc`, dass es beschädigte Dateien gefunden hat und sie nicht reparieren konnte. Repariere in diesem Fall zuerst den Speicher mit `DISM /Online /Cleanup-Image /RestoreHealth`, das saubere Dateien von den Update-Servern holt, und führe dann `sfc /scannow` noch einmal aus. Beide brauchen ein Fenster mit erhöhten Rechten und etwas Geduld.",
  "task": "Führe `sfc /scannow` aus und lies das Ergebnis. Repariere den Komponentenspeicher mit DISM. Führe `sfc /scannow` noch einmal aus, bis es Erfolg meldet.",
  "key": "SFC repariert Windows aus dem Speicher. DISM repariert den Speicher. Wenn SFC scheitert: DISM, dann wieder SFC.",
  "linux": "Der Gedanke von `apt install --reinstall`, angewandt auf das ganze System.",
  "anatomy": [
   "arbeite am laufenden Windows",
   "an seinem Komponentenspeicher",
   "und ersetze, was beschädigt ist"
  ]
 },
 "t7-updates": {
  "title": "Was hat sich geändert? Updates und Installationen",
  "body": "„Seit gestern geht es nicht mehr.“ Was ist also gestern passiert? `Get-HotFix | Sort-Object InstalledOn -Descending` listet die Updates auf, das neueste zuerst. Das Application-Protokoll verzeichnet Installationen (Quelle `MsiInstaller`), und das System-Protokoll verzeichnet Neustarts (Ereignis `1074`).\n\nEin Update ist ein Verdächtiger, kein Täter. Die meisten Probleme nach einer Update-Nacht kommen vom **Neustart** und nicht vom Update: ein Dienst mit dem falschen Starttyp, ein verbundenes Laufwerk, ein Programm, das jemand im Frühjahr von Hand gestartet hatte. Stell also zwei getrennte Fragen. Was wurde installiert? Und was lief nach dem Neustart nicht mehr?",
  "task": "Finde das neueste installierte Update, und schreibe seine Nummer (KB...) in `C:\\Logs\\newest.txt`. Finde dann das Ereignis `1074` im System-Protokoll, um zu sehen, wer den letzten Neustart verlangt hat.",
  "key": "Nach einer Update-Nacht verdächtige zuerst den Neustart.",
  "linux": "`/var/log/apt/history.log` und `last reboot`."
 },
 "t7-ticket": {
  "title": "Schreib es auf",
  "body": "Eine gute Notiz beantwortet vier Fragen in vier Zeilen: Was war das **Symptom**, was war die **Ursache**, was war die **Lösung**, und wie hast du es **überprüft**. Nicht mehr. Eine Seite Prosa liest nachts niemand, und „repariert“ hilft keinem.\n\n`Start-Transcript` zeichnet alles auf, was du tippst und siehst, bis `Stop-Transcript`. Starte es, bevor du mit der Reparatur anfängst, und die Beweise schreiben sich von selbst. Sei dir aber bewusst, was in so einer Datei landet. Ein Kennwort, das du auf der Befehlszeile getippt hast, steht jetzt in einer Textdatei.",
  "task": "Starte eine Aufzeichnung in `C:\\Logs\\session.txt`, führe zwei Befehle deiner Wahl aus, und beende sie. Schreibe dann in `Documents` eine Notiz `ticket.txt` mit vier Zeilen, die mit `Symptom:`, `Cause:`, `Fix:` und `Verified:` beginnen, über irgendein Problem aus diesem Kurs.",
  "key": "Symptom, Ursache, Lösung, Überprüfung. Vier Zeilen, und du bist ein Profi.",
  "linux": "Die Aufzeichnung ist `script`. Die vier Zeilen sind überall dieselben."
 },
 "t7-crash": {
  "title": "Einen Absturz lesen",
  "body": "„Es stürzt ständig ab.“ Windows zählt genauer als Menschen. Jedes Mal, wenn ein Programm stirbt, steht im Application-Protokoll ein Ereignis mit der Nummer `1000`, von der Quelle `Application Error`. Es enthält zwei Namen. Die **Anwendung** ist das Opfer. Das **Modul** ist das Stück Code, das im Moment des Todes lief, und es stammt oft von einer anderen Firma.\n\nZwanzig Abstürze eines Programms mit demselben Modul erzählen eine klare Geschichte: Aktualisiere oder entferne dieses Modul, meistens ein Treiber oder ein Add-in. Zwanzig Abstürze verschiedener Programme mit verschiedenen Modulen erzählen eine andere: Sieh dir den Speicher oder die Festplatte an. Lies also nicht ein Ereignis. Lies sie alle, und gruppiere sie.",
  "task": "Finde aus den Ereignissen mit der Nummer `1000` heraus, welche **Anwendung** in den letzten Tagen am häufigsten abgestürzt ist und welches Modul jedes Mal beteiligt war. Schreibe `C:\\Logs\\crash.txt` mit den Zeilen `Application:` und `Module:`.",
  "key": "Die Anwendung ist das Opfer. Das Modul ist der Verdächtige.",
  "linux": "`coredumpctl list` hat dieselbe Aufgabe.",
  "anatomy": [
   "alle Abstürze",
   "hole das Modul aus jedem Text",
   "und zähle"
  ]
 },
 "t7-healthy": {
  "title": "Vergleiche es mit einem, der funktioniert",
  "body": "Das stärkste Werkzeug der Fehlersuche ist gar kein Werkzeug. Es ist ein zweiter Rechner, auf dem dasselbe funktioniert. Wenn zwei Computer gleich sein sollten und einer krank ist, steckt die Krankheit im Unterschied. Du musst das Programm nicht verstehen. Du musst nur finden, wo sich die beiden nicht gleichen.\n\nBei Einstellungen in Textdateien findet `Compare-Object` die Zeilen in einer Sekunde. Bei der Registrierung exportiere den Schlüssel auf beiden Seiten und vergleiche die zwei Dateien. Bei allem anderen stell auf beiden Rechnern dieselben Fragen und leg die Antworten nebeneinander: Versionen, Dienste, Treiber, Berechtigungen, Adressen.",
  "task": "Das Etikettenprogramm druckt auf diesem Computer nicht, auf `WS-021` aber schon. In `C:\\Tools\\LabelPrint` findest du deine `settings.ini` und eine Kopie vom anderen Computer. Finde die Unterschiede, und korrigiere `settings.ini` so, dass sie denselben Inhalt hat.",
  "key": "Frag nicht, was falsch ist. Frag, was anders ist.",
  "linux": "`diff -u good bad`, und `diff <(ssh a cmd) <(ssh b cmd)` für zwei Rechner.",
  "anatomy": [
   "zeige mir den Unterschied",
   "zwischen dem, der funktioniert",
   "und dem, der es nicht tut"
  ]
 },
 "t7-halves": {
  "title": "Schneide das Problem in zwei Hälften",
  "body": "Zwischen einem Benutzer und einer Webseite gibt es etwa zehn Dinge, die kaputtgehen können: das Kabel, die Adresse, das Gateway, der Name, der Port, das Zertifikat, der Webserver, das Programm, die Datenbank und der Benutzer. Prüfst du sie nacheinander, brauchst du im schlimmsten Fall zehn Schritte. Fängst du in der **Mitte** an, brauchst du vier.\n\nNimm eine Frage, deren Antwort die halbe Liste entlastet. „Geht es mit der Adresse statt des Namens?“ Wenn ja, ist alles unterhalb des Namens gesund: Kabel, Adresse, Gateway, Port, Server. Mit einem Befehl hast du sechs Dinge entlastet. Wenn nein, weißt du, dass der Name unschuldig ist. Dann schneide die übrige Hälfte wieder in zwei Hälften. Ingenieure nennen das **Bisektion**. Alle anderen nennen es Erfahrung.",
  "task": "`WEB01` ist von diesem Computer aus nicht erreichbar, von anderen aber schon. Teste Port 443 mit dem Namen und mit der Adresse `10.20.0.30`. Das Ergebnis sagt dir, in welcher Hälfte der Fehler steckt. Finde ihn dort, und repariere ihn, bis der Test mit dem Namen gelingt.",
  "key": "Stell die Frage, die die halbe Liste entlastet.",
  "linux": "Die Methode hat kein Betriebssystem.",
  "anatomy": [
   "ohne den Namen: Ist der Weg frei?",
   "mit dem Namen: Ist es der Name?"
  ]
 },
 "r-calm": {
  "title": "Die ersten fünf Minuten",
  "body": "Ein Telefon klingelt. Jemand ist laut. Dahinter sind andere laut. Drei Dinge sind ausgefallen, eines davon wichtig, und alle schauen dich an. Was in den nächsten fünf Minuten geschieht, entscheidet über die nächsten fünf Stunden.\n\n**Erstens: langsam.** Unter Druck tun Menschen das Erste, was ihnen einfällt. Das ist meistens ein Neustart, und ein Neustart vernichtet die Beweise. Nimm einen Stift. Schreib die Uhrzeit auf und was gesagt wurde. Das kostet zwanzig Sekunden, und es sieht aus, als hättest du einen Plan, was hilft, bis du einen hast.\n\n**Zweitens: Frag nach der Größe.** Eine Person oder alle? Ein Programm oder alle? Ein Gebäude? Seit wann genau? Diese vier Fragen kosten eine Minute und räumen die meisten möglichen Ursachen weg. Ein Problem, das um 08:03 Uhr alle trifft, steckt in niemandes Computer.\n\n**Drittens: Frag, was sich geändert hat.** Die Antwort wird „nichts“ sein. Frag noch einmal, mit Beispielen: ein Update, ein neues Gerät, ein verschobener Schreibtisch, ein geändertes Kennwort, ein Kollege, der aufgeräumt hat. Irgendetwas hat sich immer geändert.\n\n**Viertens: Sag etwas.** Menschen können auf eine Reparatur warten. Im Schweigen warten können sie nicht. „Wir wissen Bescheid. Das Portal und die Laufwerke sind betroffen, das Drucken geht. Ich rufe Sie um halb wieder an, auch wenn ich nichts Neues habe.“ Und dann ruf um halb an, ohne Neuigkeiten. Es wirkt besser, als du glauben würdest.\n\n**Fünftens: eine Änderung nach der anderen.** Ändere etwas, schau hin, und wenn es nicht geholfen hat, mach es rückgängig. Wenn du an vier Knöpfen gleichzeitig drehst und es geht, wirst du nie wissen, warum, und es wird an einem Tag wiederkommen, an dem du Urlaub hast.\n\nNichts davon ist technisch. Es ist das, was die Leute meinen, wenn sie über jemanden sagen: Sie bleibt ruhig. Ruhe ist kein Charakterzug. Sie ist eine Liste, und du hast sie gerade gelesen."
 },
 "t7-sc-monday": {
  "title": "Szenario: Montag, 08:12 Uhr",
  "body": "Die Sendungen auf diesem Arbeitsplatzrechner wurden seit der Update-Nacht nicht mehr abgeglichen. Der zuständige Dienst heißt `ShipSync`. Ein Kollege hat schon fünfmal versucht, ihn zu starten. „Immer derselbe Fehler. Ich installiere ihn jetzt neu.“\n\nBitte lass ihn nicht. Lies den Fehler, und folge der Kette vom Symptom hinunter zur Ursache. Es gibt noch eine weitere Sache, die das Ticket nach dem nächsten Neustart zurückbringen würde.",
  "key": "Der Dienst, der scheitert, ist oft nur der Bote. Folge dem Fehler einen Schritt weiter.",
  "hint": "Der Fehler erwähnt einen anderen Rechner. Kann dieser Computer dessen Namen übersetzen? Wen fragt er?",
  "goals": [
   "Finde aus dem Ereignisprotokoll heraus, warum `ShipSync` nicht startet.",
   "Repariere die DNS-Server dieses Computers (`10.20.0.10` und `10.20.0.11`).",
   "Starte `ShipSync`.",
   "Sorge dafür, dass er auch nach dem nächsten Neustart startet.",
   "Schreibe `C:\\Logs\\shipsync.txt` mit den Zeilen `Symptom:`, `Cause:`, `Fix:` und `Verified:`."
  ]
 },
 "t7-sc-update": {
  "title": "Szenario: Nach dem Update",
  "body": "Das Programm *ShipSync* läuft ohne jeden Fehler, und trotzdem ist seit gestern Abend keine Sendung angekommen. „Wir haben nichts geändert“, sagt das Lager. „Na ja, es gab ein Update. Aber das war nur ein Update.“\n\nEin Dienst, der läuft und das Falsche tut, ist schwieriger als einer, der tot ist. Finde heraus, was das Update geändert hat. Die neue Version kennt eine Einstellung mehr als die alte, also leg nicht einfach die alte Datei darüber.",
  "key": "Laufen heißt nicht funktionieren. Vergleiche nach einem Update die Konfiguration.",
  "hint": "Das Update hat die alte Datei unter einem anderen Namen liegen lassen. Zwei Zeilen unterscheiden sich auf eine Weise, die zählt.",
  "goals": [
   "Finde das Update und die Warnung im Ereignisprotokoll.",
   "Vergleiche die neue Konfiguration mit der von vor dem Update.",
   "In `C:\\Program Files\\ShipSync\\shipsync.conf` haben `server` und `share` wieder ihre alten Werte, und die neue Einstellung `telemetry=off` ist noch da.",
   "Der Dienst wurde nach der Korrektur neu gestartet, damit er die Datei liest."
  ]
 },
 "t7-check": {
  "title": "Wissenstest: Fehlersuche",
  "q": [
   [
    "Was ist die beste erste Frage zu einem neuen Problem?",
    [
     "Was hat sich geändert?",
     "Wer war das?",
     "Wann können wir neu starten?",
     "Gibt es eine neuere Version?"
    ],
    "Etwas wurde installiert, verschoben, ist voll geworden oder abgelaufen. Finde es, und du hast einen Verdächtigen."
   ],
   [
    "Warum sammelst du Informationen, bevor du einen Computer neu startest?",
    [
     "Weil der Neustart Beweise vernichtet",
     "Weil der Neustart lange dauern kann",
     "Weil Windows es verbietet",
     "Weil der Benutzer zusieht"
    ],
    "Speicher, Prozesse und Verbindungen sind danach weg, und die Ursache mit ihnen."
   ],
   [
    "`sfc /scannow` findet beschädigte Dateien, kann sie aber nicht reparieren. Was kommt als Nächstes?",
    [
     "`DISM /Online /Cleanup-Image /RestoreHealth`, dann wieder `sfc`",
     "`chkdsk /f`",
     "Eine Neuinstallation von Windows",
     "`sfc /verifyonly`"
    ],
    "Der Speicher, aus dem SFC seine Kopien nimmt, ist beschädigt. DISM repariert den Speicher."
   ],
   [
    "Welcher Zweig der Registrierung enthält die Einstellungen des angemeldeten Benutzers?",
    [
     "`HKCU`",
     "`HKLM`",
     "`HKEY_USERS_ONLY`",
     "`C:\\Registry`"
    ],
    "HKEY_CURRENT_USER gehört dem Benutzer, HKEY_LOCAL_MACHINE dem Computer."
   ],
   [
    "Die durchschnittliche Länge der Festplattenwarteschlange bleibt bei 14. Was ist der Engpass?",
    [
     "Die Festplatte",
     "Der Speicher",
     "Der Prozessor",
     "Das Netzwerk"
    ],
    "Vierzehn Anforderungen stehen Schlange. Mehr Speicher oder ein schnellerer Prozessor würde nicht helfen."
   ],
   [
    "Welche vier Zeilen machen eine gute Notiz aus?",
    [
     "Symptom, Ursache, Lösung, Überprüfung",
     "Datum, Uhrzeit, Name, Unterschrift",
     "Benutzer, Kennwort, Server, Port",
     "Problem, Lösung, Rechnung, Dank"
    ],
    "Sie sagen der nächsten Person, wie es aussah, warum, was du getan hast und woher du weißt, dass es stimmt."
   ],
   [
    "Ein Ereignis 1000 nennt `labelprint.exe` als Anwendung und `zebradrv.dll` als Modul. Was aktualisierst du zuerst?",
    [
     "Den Treiber, zu dem `zebradrv.dll` gehört",
     "Windows selbst",
     "Den Virenschutz",
     "Die Netzwerkkarte"
    ],
    "Das Modul lief, als es passierte. Es ist der Verdächtige."
   ],
   [
    "Eine Seite öffnet sich nicht über den Namen, aber über die Adresse. Was ist schon entlastet?",
    [
     "Kabel, Adresse, Gateway, Port und Webserver",
     "Nur das Kabel",
     "Nur der Name",
     "Nichts"
    ],
    "Eine gute Frage entlastet die halbe Liste. Übrig bleibt der Name."
   ],
   [
    "Alle warten, und du kennst die Ursache noch nicht. Was tust du?",
    [
     "Sagen, was betroffen ist und wann du dich wieder meldest",
     "Nichts sagen, bis es repariert ist",
     "Alle Server neu starten",
     "Versprechen, dass es fünf Minuten dauert"
    ],
    "Menschen können auf eine Reparatur warten, aber nicht im Schweigen."
   ],
   [
    "Ein Dienst läuft ohne Fehler, tut aber seit einem Update das Falsche. Was vergleichst du?",
    [
     "Seine Konfiguration vor und nach dem Update",
     "Die Größe des Bildschirms",
     "Die Namen der Benutzer",
     "Die Zeitzonen"
    ],
    "Updates bringen gern eine frische Standardkonfiguration mit."
   ]
  ]
 }
};
