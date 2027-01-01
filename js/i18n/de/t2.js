/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t2, de. The fields are explained at fill() in js/i18n.js.
export default {
 "r-objects": {
  "title": "Der Gedanke, der die Shell verändert hat",
  "body": "Stell dir vor, du fragst einen Kollegen nach der Telefonnummer eines Kunden, und statt einer Nummer gibt er dir das Foto einer Seite aus dem Telefonbuch. Die Nummer steht darauf. Du kannst sie mit den Augen suchen oder mit der Schere ausschneiden. So arbeitet eine klassische Shell: Jeder Befehl druckt ein Bild aus Buchstaben, und der nächste Befehl schneidet den Teil aus, den er braucht. Die Scheren heißen `findstr`, `awk` und `cut`, und sie funktionieren, bis jemand eine Spalte hinzufügt.\n\n2002 schrieb Jeffrey Snover bei Microsoft ein Papier mit dem Namen Monad Manifesto. Sein Vorschlag war einfach und ein wenig skandalös: Drucke kein Bild. Gib die Sache selbst weiter. Ein Prozess soll beim nächsten Befehl als Prozess ankommen, mit Namen, Kennnummer, Startzeit und Speichermenge, jedes mit seinem eigenen Etikett. Nach seiner eigenen Darstellung wurde er degradiert, weil er daran festhielt. 2006 erschien es als **PowerShell**.\n\nDeshalb ist der Bildschirm das Erste, was du verlernen musst. Wenn `Get-Service` drei Spalten zeigt, siehst du eine Höflichkeit. Hinter jeder Zeile steht ein Objekt mit einem Dutzend Eigenschaften, und die Tabelle auf dem Bildschirm entsteht erst im allerletzten Moment, für menschliche Augen. Bis dahin kannst du mit echten Werten filtern, sortieren, gruppieren und rechnen. Ein Datum ist ein Datum. Eine Zahl ist eine Zahl. Nichts muss irgendwo ausgeschnitten werden.\n\nDas erklärt auch die langen Namen. Jedes Cmdlet ist ein **Verb**, ein Bindestrich und ein **Substantiv** in der Einzahl: `Get-Service`, `Stop-Process`, `Test-NetConnection`. Das sieht nach mehr Tipparbeit aus, bis du merkst, dass du Befehle erraten kannst, die du nie gesehen hast. Wenn es `Get-Service` gibt, wie würdest du einen Dienst neu starten?"
 },
 "t2-verbs": {
  "title": "Verb-Substantiv: Errate den Befehl",
  "body": "In deinem Fenster läuft jetzt **PowerShell**. Du erkennst es an den Buchstaben `PS` vor dem Prompt. Die Befehle heißen **Cmdlets**, und alle folgen einem Muster: ein Verb aus einer festen Liste, ein Bindestrich, ein Substantiv in der Einzahl. `Get` liest und ändert nichts. `Set` ändert, `New` erzeugt, `Remove` löscht, `Test` antwortet mit Ja oder Nein.\n\n`Get-Command` ist das Telefonbuch. Suche nach der Sache, um die es dir geht, mit `Get-Command -Noun Service`, oder nach dem, was du tun willst, mit `Get-Command -Verb Test`. Sterne funktionieren auch hier: `Get-Command *firewall*`. Groß- und Kleinschreibung spielt nie eine Rolle, und die Tabulatortaste ergänzt Namen und Parameter, also tippt niemand diese langen Wörter ganz aus.",
  "task": "Finde jeden Befehl, der mit dem Substantiv `Service` arbeitet, und dann jeden Befehl mit dem Verb `Test`.",
  "key": "Lerne keine Befehle auswendig. Lerne die Grammatik, und rate.",
  "linux": "Dafür gibt es kein echtes Gegenstück. Am nächsten kommt `apropos`, aber die Befehlsnamen von Linux folgen keiner Grammatik, also kannst du sie nicht erraten.",
  "anatomy": [
   "zeige mir Befehle",
   "deren Gegenstand",
   "ein Dienst ist"
  ]
 },
 "t2-help": {
  "title": "Frag den Rechner",
  "body": "`Get-Help` erklärt jedes Cmdlet. Allein zeigt es eine Zusammenfassung und die Syntax. Mit `-Examples` zeigt es nur Beispiele, und in neun von zehn Fällen willst du genau das. Mit `-Full` beschreibt es jeden Parameter. Für den Überblick über ein Konzept gibt es die Themen mit `about_`, zum Beispiel `Get-Help about_Operators`.\n\nSyntax zu lesen ist eine kleine Kunst für sich. Eckige Klammern bedeuten wahlfrei. `[[-Name] <Object>]` sagt, dass der Parameter wahlfrei ist und dass du sogar seinen Namen weglassen und nur den Wert schreiben darfst. `[-Force]` ohne Wert ist ein **Schalter**: Steht er da, heißt das ja. Führe auf einem echten Rechner einmal `Update-Help` in einem Fenster mit erhöhten Rechten aus, denn Windows wird ohne die vollständigen Hilfetexte geliefert.",
  "task": "Zeige die Beispiele für `Get-Service`, dann die vollständige Hilfe für `Stop-Process`, und lies das Thema `about_Comparison_Operators`.",
  "key": "Zuerst die Beispiele: Get-Help NAME -Examples.",
  "linux": "`Get-Help` ist `man`, und `help` und `man` funktionieren hier sogar als Alias."
 },
 "t2-files": {
  "title": "Alte Gewohnheiten, neue Namen",
  "body": "Alles aus dem letzten Kapitel funktioniert noch, und manches davon ist nicht, was es scheint. Wenn du hier `dir` tippst, benutzt du einen **Alias**, einen Spitznamen für `Get-ChildItem`. `cd` ist `Set-Location`, `copy` ist `Copy-Item`, `del` ist `Remove-Item`. Sogar `ls` und `cat` funktionieren, denn PowerShell ist höflich zu Besuchern aus Linux. `Get-Alias dir` zeigt, was ein Spitzname bedeutet.\n\nDie Namen sind dieselben, die Optionen nicht. `dir /s` scheitert hier; in PowerShell heißt es `Get-ChildItem -Recurse`. Benutze Aliasse an der Tastatur, wo du schnell und allein bist. Schreibe die vollen Namen in Skripte und in die Dokumentation, wo jemand sie ein Jahr später verstehen muss. Neues entsteht mit `New-Item`: `New-Item C:\\Work -ItemType Directory`.",
  "task": "Finde mit `Get-Alias` heraus, was `dir` und `cat` wirklich sind. Liste alle `.log`-Dateien unterhalb von `C:\\Logs` mit `-Recurse` auf. Lege den Ordner `C:\\Work` mit `New-Item` an.",
  "key": "Aliasse für deine Finger, volle Namen für deine Leser.",
  "linux": "`ls`, `cat`, `cp`, `mv`, `rm` und `pwd` gibt es alle als Alias, `ls -la` aber nicht. Für die versteckten Dateien brauchst du `-Force`.",
  "anatomy": [
   "liste auf, was drin ist",
   "in diesem Ordner",
   "nur solche Namen",
   "und in jedem Ordner darunter"
  ]
 },
 "t2-objects": {
  "title": "Sieh in ein Objekt hinein",
  "body": "`Get-Service Spooler` zeigt drei Spalten, aber das Objekt hinter der Zeile weiß viel mehr. `Get-Member` listet auf, was ein Objekt hat: seine **Eigenschaften** (Werte, die du lesen kannst) und seine **Methoden** (Dinge, die es tun kann). `Select-Object` wählt die Eigenschaften aus, die du willst, und `Format-List *` zeigt alle.\n\nUm einen einzelnen Wert zu benutzen, setze den Befehl in Klammern und hänge einen Punkt an: `(Get-Service Spooler).StartType`. Lies es als „der Starttyp des Ergebnisses“. Dieser kleine Trick ersetzt das meiste Textschneiden, das du in anderen Shells machen würdest. Wenn du den Namen einer Eigenschaft nicht kennst, rate nicht: Schick das Objekt durch die Pipe an `Get-Member` und sieh nach.",
  "task": "Sieh dir die Member eines Dienstobjekts an. Zeige alle Eigenschaften des Dienstes `Spooler` als Liste. Gib dann mit dem Punkt nur seinen `StartType` aus.",
  "key": "Der Bildschirm zeigt eine Zusammenfassung. Get-Member zeigt die Wahrheit.",
  "linux": "Hier gibt es nichts zu vergleichen. An dieser Stelle trennen sich die beiden Welten: kein `awk`, kein `cut`, kein Spaltenzählen.",
  "anatomy": [
   "führe zuerst dies aus, und nimm das Ergebnis",
   "davon",
   "die Eigenschaft mit diesem Namen"
  ]
 },
 "t2-where": {
  "title": "Behalte nur, was zählt",
  "body": "`Where-Object` ist ein Tor. Jedes Objekt von links wird geprüft, und nur wer besteht, geht weiter. Die kurze Form liest sich wie Englisch: `Get-Service | Where-Object Status -eq Stopped`. Für mehr als eine Bedingung benutzt du einen Skriptblock in geschweiften Klammern, in dem `$_` „das Objekt, das ich gerade ansehe“ bedeutet: `Where-Object { $_.Status -eq 'Stopped' -and $_.StartType -eq 'Automatic' }`.\n\nPowerShell vergleicht mit Wörtern, weil `>` schon für Dateien vergeben ist: `-eq` gleich, `-ne` ungleich, `-gt` größer, `-lt` kleiner, `-like` mit Platzhaltern, `-match` mit einem regulären Ausdruck. Das Beispiel oben lohnt sich, so wie es dasteht, zu merken. Es findet Dienste, die laufen sollten und es nicht tun, und das ist die erste Frage an jeden Windows-Rechner, der Ärger macht.",
  "task": "Liste die Dienste auf, die angehalten sind. Liste dann nur die auf, die angehalten sind, obwohl ihr `StartType` auf `Automatic` steht, und speichere diese Liste in `C:\\Logs\\suspects.txt`.",
  "key": "Stopped, aber Automatic: die erste Frage an einen kranken Rechner.",
  "linux": "`Where-Object` tut, was `grep` tut, aber es fragt nach einer Eigenschaft und nicht nach den Buchstaben einer Zeile.",
  "anatomy": [
   "schicke jeden Dienst an",
   "ein Tor, das nur die durchlässt",
   "deren Status Stopped ist",
   ""
  ]
 },
 "t2-sort": {
  "title": "Sortieren, gruppieren, zählen",
  "body": "Drei Cmdlets machen aus einer Liste eine Antwort. `Sort-Object WorkingSet -Descending` setzt die Größten nach vorn, und `Select-Object -First 5` behält den Anfang der Liste. `Group-Object Status` zählt, wie viele es von jeder Art gibt. `Measure-Object` zählt, und mit `-Property Length -Sum` rechnet es zusammen.\n\nDie Reihenfolge ist wichtig. Filtere so früh wie möglich, damit der Rest weniger zu tun hat, dann sortiere, dann schneide ab. PowerShell kennt auch die Einheiten, in denen du denkst: `1KB`, `1MB` und `1GB` sind Zahlen, also funktioniert `Where-Object WorkingSet -gt 200MB` genau so, wie es dasteht. Kein Taschenrechner, kein Nullenzählen.",
  "task": "Zeige die fünf Prozesse mit dem größten `WorkingSet`. Zähle die Dienste nach `Status` mit `Group-Object`. Rechne dann mit `Measure-Object` die Größe aller Dateien in `C:\\Logs` zusammen.",
  "key": "Filtern, sortieren, abschneiden. In dieser Reihenfolge.",
  "linux": "Aus `sort | uniq -c | sort -rn | head` wird `Group-Object | Sort-Object Count -Descending | Select-Object -First 10`."
 },
 "r-format": {
  "title": "Links filtern, rechts formatieren",
  "body": "Hier kommt der Fehler, den alle beim Lernen von PowerShell genau einmal machen. Du baust eine schöne Pipeline, dir gefällt, wie `Format-Table` aussieht, und du hängst `Export-Csv` dahinter. Die Datei ist voller Unsinn: Wörter wie `ClassId2e4f51ef21dd47e99d3c952918aff9cd`. Was ist passiert?\n\n`Format-Table` tut, was es sagt. Es nimmt Objekte und macht daraus eine Tabelle für menschliche Augen: Spaltenbreiten, Zeilenumbrüche, Leerzeichen. Danach sind die Dienste weg, und nur Anweisungen für das Layout sind übrig. Du hast den nächsten Befehl gebeten, den Bilderrahmen zu exportieren.\n\nDie Regel ist also vier Wörter lang, und du wirst sie in jedem PowerShell-Team der Welt hören: **Links filtern, rechts formatieren.** Alles, was die Daten verkleinert, kommt so weit nach links wie möglich. Alles, was sie hübsch macht, kommt zuletzt, oder du lässt es weg. Wenn die Ausgabe an einen anderen Befehl geht oder in eine Datei, die ein Programm lesen wird, braucht sie nie ein Format-Cmdlet.\n\nDie linke Hälfte der Regel wird teuer, sobald du aus der Ferne arbeitest. `Get-ADUser -Filter 'Department -eq \"Finance\"'` bittet den Server um zwölf Personen. `Get-ADUser -Filter * | Where-Object Department -eq Finance` bittet den Server, dir alle vierzigtausend zu schicken, und wirft die meisten dann auf deinem Rechner weg. Das Ergebnis sieht gleich aus. Wer bei euch das Netzwerk betreut, wird den Unterschied bemerken.\n\nIn diesem Labor liefert dir `Format-Table` an der falschen Stelle eine leere oder eine seltsame Datei, genau wie im echten Leben. Probiere es einmal aus, mit Absicht. Fehler, die du absichtlich machst, sind billig, und du merkst sie dir."
 },
 "t2-export": {
  "title": "Nimm das Ergebnis mit",
  "body": "Was auf dem Bildschirm steht, ist morgen weg. `Export-Csv` schreibt Objekte in eine Tabelle, die Excel öffnen kann, eine Spalte für jede Eigenschaft, also wähle die Spalten zuerst mit `Select-Object` aus. `ConvertTo-Json` erzeugt das Format, das Webdienste sprechen. `Out-File` oder `>` speichert genau den Text, den du siehst.\n\nDer Rückweg funktioniert auch, und hier wird die Sache mächtig. `Import-Csv` liest die Datei und gibt dir wieder **Objekte**, mit den Spaltennamen als Eigenschaften. Eine Liste von Computern in einer Tabelle ist deshalb kein Dokument. Sie ist die Eingabe für deinen nächsten Befehl. Eine Warnung: Alles aus einer CSV-Datei ist Text, also schreibe `[int]$_.Count -gt 5`, wenn du Zahlen vergleichst.",
  "task": "Exportiere `Name`, `Status` und `StartType` aller Dienste nach `C:\\Logs\\services.csv`. Importiere dann deine Datei `Documents\\inventory.csv` und zeige nur die Zeilen, deren `Site` gleich `Branch2` ist.",
  "key": "Eine CSV-Datei ist eine Liste von Objekten, die auf einer Festplatte schläft.",
  "linux": "Wahrscheinlich hast du CSV schon mit `cut -d,` zerlegt. Hier sind Kommas in Anführungszeichen keine Falle mehr.",
  "anatomy": [
   "nimm die Dienste",
   "behalte zwei Eigenschaften",
   "und schreibe sie als Tabelle"
  ]
 },
 "t2-text": {
  "title": "Text lesen und schreiben",
  "body": "`Get-Content` liest eine Datei Zeile für Zeile. Bei Protokollen zählt das Ende: `Get-Content app.log -Tail 5`. Mit `-Wait` bleibt es offen und zeigt neue Zeilen, sobald sie eintreffen, und so beobachtest du einen Dienst, während du ihn neu startest. `Select-String` sucht in Dateien und nennt dir die Datei und die Zeile: `Select-String ERROR *.log`.\n\n`Set-Content` ersetzt den Inhalt einer Datei, und `Add-Content` fügt eine Zeile hinzu, genau wie `>` und `>>`. Um Text in einer Datei zu ändern, lies sie, ersetze, und schreibe sie zurück: `(Get-Content app.ini) -replace 'old', 'new' | Set-Content app.ini`. Die Klammern sind nicht wahlfrei. Sie sorgen dafür, dass PowerShell fertig liest, bevor es zu schreiben beginnt.",
  "task": "Zeige die letzten 3 Zeilen von `app.log`. Suche `ERROR` in allen `.log`-Dateien des Ordners. Ändere dann in der Datei `agent.ini` den Namen `WEB99` in `WEB01`.",
  "key": "Lesen, ersetzen, zurückschreiben. Und achte auf die Klammern.",
  "linux": "`tail -n 5`, `tail -f`, `grep -n` und `sed`, in dieser Reihenfolge. Alles da, alles mit längeren Namen."
 },
 "t2-whatif": {
  "title": "Probe, bevor du löschst",
  "body": "Befehle, die etwas ändern, verstehen zwei Sicherheitsschalter. `-WhatIf` beschreibt, was passieren würde, und tut nichts. `-Confirm` fragt vor jedem Schritt. `Remove-Item C:\\Data\\*.tmp -WhatIf` gibt für jede Datei eine Zeile aus: eine Liste der Opfer, bevor es welche gibt.\n\nBenutze es jedes Mal, wenn ein Muster oder ein Filter entscheidet, was betroffen ist. Du tippst den Befehl mit `-WhatIf`, liest die Liste, drückst den Pfeil nach oben, entfernst den Schalter und drückst die Eingabetaste. Diese fünf Sekunden sind die billigste Versicherung in diesem Beruf. Um alte Dateien zu löschen, verbinde es mit einem Datum: `(Get-Date).AddDays(-30)` ist der Moment vor dreißig Tagen, und `LastWriteTime -lt` diesem Moment bedeutet älter.",
  "task": "Lösche in `C:\\Logs\\Archive` die Protokolle, die älter als 45 Tage sind. Probe es zuerst mit `-WhatIf`. Die Datei vom Oktober muss überleben.",
  "key": "-WhatIf macht aus einer Katastrophe eine Liste.",
  "linux": "Linux hat keine allgemeine Generalprobe. `rsync --dry-run` und `apt -s` gibt es, aber `rm` kennt keine solche Gnade.",
  "anatomy": [
   "jedes archivierte Protokoll",
   "älter als 45 Tage",
   "löschen",
   "aber erzähl mir nur davon"
  ]
 },
 "t2-calc": {
  "title": "Spalten, die es noch nicht gibt",
  "body": "`Get-Process` gibt dir den Speicher in Bytes: `421527552`. Du willst Megabytes, gerundet, und einen kürzeren Titel. Eine solche Eigenschaft hat das Objekt nicht. Also erfindest du eine, an Ort und Stelle.\n\nÜberall, wo `Select-Object` einen Namen erwartet, darfst du auch eine kleine Tabelle mit zwei Einträgen angeben: `Name` (oder `n`) für den Titel und `Expression` (oder `e`) für ein Stück Code. In diesem Code ist `$_` das Objekt, das gerade vorbeikommt. PowerShell kennt die Einheiten `KB`, `MB`, `GB` und `TB` als Zahlen, also genügt `$_.WorkingSet / 1MB`. Den Rest erledigt `[math]::Round(..., 1)`.",
  "task": "Exportiere eine Liste aller Prozesse nach `C:\\Logs\\memory.csv` mit genau zwei Spalten: `Name` und `MB` (das `WorkingSet` in Megabytes, auf ganze Zahlen gerundet). Der Prozess mit dem meisten Speicher steht an erster Stelle.",
  "key": "Eine fehlende Spalte ist nur eine kleine Tabelle entfernt: Name und Ausdruck.",
  "linux": "Dafür ist `awk '{ print $1, $6/1024 }'` da, nur dass du hier keine Spalten zählen musst.",
  "anatomy": [
   "nimm den Namen, wie er ist",
   "und eine neue Spalte namens MB",
   "für jedes Objekt berechnet"
  ]
 },
 "t2-compare": {
  "title": "Zwei Listen, ein Unterschied",
  "body": "„Am Freitag ging es noch.“ In diesem Satz steckt eine wunderbare Frage: Was ist heute anders? Wenn du eine Liste vom Freitag hast, musst du die Antwort nicht suchen. `Compare-Object` liest zwei Listen und zeigt nur, was nicht in beiden steht.\n\nDas Ergebnis hat zwei Spalten, die Sache selbst und einen Pfeil. `<=` bedeutet, dass es nur in der ersten Liste steht, der Referenz. `=>` bedeutet nur in der zweiten. Sag es dir so: Der Pfeil zeigt auf die Liste, die es hat. Mit `-IncludeEqual` siehst du auch, was sich nicht geändert hat, markiert mit `==`.",
  "task": "Vergleiche die laufenden Dienste von Freitag und Montag (`services-friday.txt` und `services-monday.txt` in `C:\\Logs`). Speichere nur die Namen der Dienste, die am Montag **neu** sind, in `C:\\Logs\\new.txt`, und den Namen des einen, der fehlt, in `C:\\Logs\\missing.txt`.",
  "key": "Hebe eine Liste von einem guten Tag auf. Der Pfeil zeigt auf die Seite, die es hat.",
  "linux": "`diff` vergleicht Zeilen in ihrer Reihenfolge. `Compare-Object` vergleicht Mengen, also spielt die Reihenfolge keine Rolle. Es ist näher an `comm`.",
  "anatomy": [
   "zeige die Unterschiede",
   "erste Liste: wie es war",
   "zweite Liste: wie es ist"
  ]
 },
 "t2-json": {
  "title": "Daten mit geschweiften Klammern",
  "body": "CSV ist eine Tabelle, und die Welt ist nicht immer eine Tabelle. Webdienste, Cloud-Portale und moderne Programme sprechen **JSON**: Namen und Werte in geschweiften Klammern, Listen in eckigen Klammern, und alles so tief verschachtelt, wie es jemandem gefiel.\n\n`ConvertFrom-Json` macht aus einem solchen Text Objekte. Von da an ist es gewöhnliches PowerShell, mit einem Punkt für jede Stufe nach unten: `$data.sites[0].city`. Der Rückweg heißt `ConvertTo-Json`. Merke dir den Parameter `-Depth`: Ohne ihn geht es nur zwei Ebenen tief und macht aus dem Rest stillschweigend Müll. Das ist ein Klassiker.",
  "task": "Lies `C:\\Data\\sites.json`. Exportiere die Standorte mit mehr als 10 Computern nach `C:\\Data\\large-sites.csv` (mit allen Spalten). Schreibe dann die Gesamtzahl der Computer aller Standorte in `C:\\Data\\total.txt`.",
  "key": "JSON hinein, Objekte heraus. Auf dem Rückweg an -Depth denken.",
  "linux": "Unter Linux würdest du zu `jq` greifen, und das hat eine eigene Sprache. Hier kennst du die Sprache schon.",
  "anatomy": [
   "lies die Datei als einen Text",
   "und mache Objekte daraus",
   "die Liste darin"
  ]
 },
 "t2-dates": {
  "title": "Mit der Zeit kannst du rechnen",
  "body": "Ein Datum ist in PowerShell kein Text, der wie ein Datum aussieht. Es ist ein Objekt, und du kannst damit rechnen. `(Get-Date).AddDays(-30)` ist vor dreißig Tagen, auf die Sekunde genau. Wenn du ein Datum von einem anderen abziehst, bekommst du eine **Zeitspanne** mit Eigenschaften wie `Days` und `TotalHours`.\n\nSo werden aus vagen Wörtern genaue. Aus „alte Dateien“ wird `Where-Object LastWriteTime -lt (Get-Date).AddDays(-30)`. Für Dateinamen nimm `-Format yyyy-MM-dd`. In dieser Reihenfolge geschrieben, sortieren sich Daten von selbst richtig, und jemand aus Amerika und jemand aus Europa können dieselbe Datei lesen, ohne zu telefonieren.",
  "task": "Speichere die vollen Namen aller Dateien unterhalb von `C:\\Logs`, die vor mehr als 30 Tagen zuletzt geändert wurden, in `C:\\Logs\\old.txt`. Schreibe dann in `C:\\Logs\\days.txt`, wie viele ganze Tage zwischen dem 16. November 2026 und dem 31. Dezember 2026 liegen (`New-TimeSpan` oder eine Subtraktion).",
  "key": "AddDays mit einem Minus geht zurück. In Dateinamen: Jahr, Monat, Tag.",
  "linux": "`find -mtime +30` und `date -d \"30 days ago\"`. Dort sind die Teile Texte, hier sind es Objekte, die ihren Wochentag kennen.",
  "anatomy": [
   "alle Dateien darunter",
   "deren letzte Änderung vor diesem Moment war",
   "vor dreißig Tagen"
  ]
 },
 "t2-sc-inventory": {
  "title": "Szenario: Zahlen für die Budgetsitzung",
  "body": "Sofia Brandt leitet die Finanzabteilung und plant das nächste Jahr. „Ich brauche eine Liste, keine Geschichte“, schreibt sie. „Welche der Rechner in eurem Inventar sind Arbeitsplatzrechner, in welchem Gebäude, und wie viele sind es pro Gebäude? Bitte eine Tabelle. Etwas, das Excel öffnen kann.“\n\nDas Rohmaterial ist `Documents\\inventory.csv`. Du könntest die Datei öffnen und mit dem Finger zählen. Nächsten Monat wird sie wieder fragen.",
  "key": "Wenn jemand wieder fragen wird, mach eine Pipeline daraus und keinen Nachmittag.",
  "hint": "Baue die Pipeline Stufe für Stufe und sieh dir nach jeder Stufe das Ergebnis an: importieren, filtern, sortieren, auswählen, exportieren.",
  "goals": [
   "Erstelle `Documents\\workstations.csv` nur mit den Arbeitsplatzrechnern und nur mit den Spalten `Name` und `Site`.",
   "Sortiere die Liste nach Standort.",
   "Erstelle `Documents\\per-site.csv` mit einer Zeile pro Standort und der Zahl der Arbeitsplatzrechner (Spalten `Name` und `Count` aus `Group-Object`)."
  ]
 },
 "t2-sc-log": {
  "title": "Szenario: Der Import, der leise scheitert",
  "body": "Der nächtliche Import der Sendungen „verliert manchmal Daten“, sagt das Lager. Das Protokoll ist `C:\\Logs\\app.log`. Mara hat eine Theorie: „Es ist nie nur ein Problem. Gruppiere die Fehler, dann wissen wir, ob es eine Sache ist, die oft passiert, oder mehrere, die einmal passieren.“\n\nSie will zwei Dinge: die Fehlerzeilen in einer eigenen Datei, und einen Satz in einer Notiz, der die Datei nennt, die der Import nicht schreiben konnte.",
  "key": "Lies Fehler in Gruppen. Zwei Ursachen sehen aus wie Chaos, aber es sind nur zwei Ursachen.",
  "hint": "Die Objekte von Select-String haben eine Eigenschaft namens Line, und jede Liste hat eine Eigenschaft namens Count.",
  "goals": [
   "Speichere den Text aller Zeilen mit `ERROR` (nur die Zeilen, es sind vier) in `C:\\Logs\\errors.txt`.",
   "Erstelle `C:\\Logs\\note.txt` mit dem vollen Pfad der Datei, die nicht geschrieben werden kann.",
   "Füge derselben Notiz die Zahl der Warnungen (`WARN`) hinzu."
  ]
 },
 "t2-sc-licenses": {
  "title": "Szenario: Wer braucht das noch?",
  "body": "Harborpine bezahlt jeden Monat für Software, pro Person. Die Leiterin der Finanzabteilung hat dir eine Liste geschickt, `C:\\Data\\licenses.csv`, mit der Frage: „Wer hat sie seit mehr als **90 Tagen** nicht benutzt, und wie viel würden wir pro Monat sparen?“\n\nEiner der Benutzer ist ein Beamer. Das ist in solchen Listen ganz normal. Denk daran, dass in einer CSV-Datei zunächst alles Text ist: Sag PowerShell, dass ein Datum ein Datum ist (`[datetime]$_.LastUsed`).",
  "key": "Texte werden zu Daten und Zahlen, wenn du es sagst: [datetime], [int].",
  "hint": "Importieren, nach Datum filtern, nach Kosten sortieren, exportieren. Dann die Kosten derselben Variable zusammenrechnen.",
  "goals": [
   "Erstelle `C:\\Data\\unused.csv` mit allen Spalten der Lizenzen, die vor mehr als 90 Tagen zuletzt benutzt wurden.",
   "Sortiere diese Liste nach Kosten, die teuerste zuerst.",
   "Schreibe einen Satz in `C:\\Data\\answer.txt`, der die Summe enthält, die sich pro Monat sparen lässt.",
   "Ändere die ursprüngliche Liste nicht."
  ]
 },
 "t2-check": {
  "title": "Wissenstest: PowerShell",
  "q": [
   [
    "Was wandert durch eine PowerShell-Pipeline?",
    [
     "Objekte mit Eigenschaften und Methoden",
     "Textzeilen",
     "CSV-Zeilen",
     "Dateien"
    ],
    "Text entsteht erst ganz am Ende, für den Bildschirm. Bis dahin behält jedes Element seine Eigenschaften."
   ],
   [
    "Du willst wissen, welche Eigenschaften ein Prozess hat. Was führst du aus?",
    [
     "`Get-Process | Get-Member`",
     "`Get-Process /?`",
     "`Get-Process -List`",
     "`Get-Command Process`"
    ],
    "`Get-Member` listet die Eigenschaften und Methoden von allem auf, was du hineinleitest."
   ],
   [
    "Welcher Befehl zeigt Dienste, die laufen sollten, es aber nicht tun?",
    [
     "`Get-Service | Where-Object { $_.Status -eq 'Stopped' -and $_.StartType -eq 'Automatic' }`",
     "`Get-Service -Stopped -Automatic`",
     "`Get-Service | Where-Object Status = 'Stopped'`",
     "`Get-Service > Stopped`"
    ],
    "Zwei Bedingungen brauchen einen Skriptblock, `$_` und `-and`. Das Zeichen `=` weist einen Wert zu; zum Vergleichen nimm `-eq`."
   ],
   [
    "Deine exportierte CSV-Datei enthält seltsame Wörter wie `ClassId2e4f51`. Warum?",
    [
     "Vor `Export-Csv` steht ein Format-Cmdlet",
     "Die Datei hat die falsche Kodierung",
     "Excel hat die Datei beschädigt",
     "Die Dienste haben seltsame Namen"
    ],
    "`Format-Table` macht aus Objekten ein Layout. Links filtern, rechts formatieren, und nie vor einem Export formatieren."
   ],
   [
    "Was macht `Remove-Item C:\\Data\\*.tmp -WhatIf`?",
    [
     "Es listet auf, was gelöscht würde, und löscht nichts",
     "Es fragt vor jeder Datei",
     "Es verschiebt die Dateien in den Papierkorb",
     "Es löscht die Dateien und schreibt ein Protokoll"
    ],
    "`-WhatIf` ist eine Generalprobe. `-Confirm` ist der Schalter, der fragt."
   ],
   [
    "Warum setzt du `Get-Content` in `(Get-Content a.txt) -replace 'x', 'y' | Set-Content a.txt` in Klammern?",
    [
     "Damit die Datei vollständig gelesen ist, bevor sie geschrieben wird",
     "Damit es schneller läuft",
     "Weil `-replace` nur mit Zahlen funktioniert",
     "Sie sind Verzierung"
    ],
    "Ohne sie wäre die Datei noch zum Lesen geöffnet, wenn `Set-Content` sie ersetzen will."
   ],
   [
    "`Compare-Object $friday $monday` zeigt `WinRM` mit dem Pfeil `=>`. Was bedeutet das?",
    [
     "`WinRM` steht nur in der zweiten Liste, `$monday`",
     "`WinRM` steht nur in der ersten Liste, `$friday`",
     "`WinRM` steht in beiden Listen",
     "`WinRM` hat am Montag einen höheren Wert"
    ],
    "Der Pfeil zeigt auf die Seite, die es hat."
   ],
   [
    "Wie bekommst du eine Spalte `MB` aus der Eigenschaft `WorkingSet`, die in Bytes angegeben ist?",
    [
     "`Select-Object Name, @{ n = 'MB'; e = { $_.WorkingSet / 1MB } }`",
     "`Select-Object Name, WorkingSet -As MB`",
     "`Select-Object Name, MB(WorkingSet)`",
     "`Format-Table Name, WorkingSet -Unit MB`"
    ],
    "Eine berechnete Eigenschaft hat einen Namen und einen Ausdruck."
   ],
   [
    "Du wandelst ein tief verschachteltes Objekt mit `ConvertTo-Json` um, und die inneren Teile sind abgeschnitten. Was fehlt?",
    [
     "`-Depth`, weil es ohne Angabe nur zwei Ebenen tief geht",
     "`-Recurse`, weil die Objekte in Ordnern liegen",
     "`-Raw`, weil der Text mehrere Zeilen hat",
     "`-Force`, weil die Teile versteckt sind"
    ],
    "Die Standardtiefe ist 2. Alles darunter wird zu nutzlosem Text."
   ],
   [
    "Welcher Ausdruck beschreibt „älter als 30 Tage“?",
    [
     "`LastWriteTime -lt (Get-Date).AddDays(-30)`",
     "`LastWriteTime -gt (Get-Date).AddDays(-30)`",
     "`LastWriteTime -lt (Get-Date).AddDays(30)`",
     "`LastWriteTime -eq '30 days'`"
    ],
    "Älter bedeutet früher, und früher bedeutet kleiner als. Das Minus geht in der Zeit zurück."
   ]
  ]
 }
};
