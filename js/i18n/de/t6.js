/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t6, de. The fields are explained at fill() in js/i18n.js.
export default {
 "r-script": {
  "title": "Wenn du es zum zweiten Mal tippst",
  "body": "Es gibt in jeder Administratorenwoche einen Moment, in dem die Pfeiltaste nach oben nicht mehr reicht. Du hast drei Morgen hintereinander dieselben fünf Server mit denselben vier Befehlen geprüft. Beim vierten Mal revoltiert etwas in dir. Dieses Gefühl ist keine Faulheit. Es ist der Anfang der Automatisierung, und du solltest ihm trauen.\n\nEin **Skript** ist nichts Geheimnisvolles. Es ist eine Textdatei mit den Befehlen, die du getippt hättest, einer nach dem anderen. Die Datei endet auf `.ps1`, du startest sie über ihren Pfad, und PowerShell liest sie von oben nach unten. Alles, was du bisher gelernt hast, ist schon Skriptsprache. Du musst es nur aufschreiben.\n\nWas sich ändert, ist die Leserschaft. An der Tastatur schreibst du für eine Maschine, die die Zeile vergisst, sobald sie gelaufen ist. Ein Skript lesen Menschen: Mara, die Person, die in drei Jahren deine Stelle hat, und du um 02:40 Uhr, und niemand liest ungeduldiger. Deshalb benutzt ein Skript volle Befehlsnamen statt Aliasse, Variablen mit Namen, die etwas bedeuten, und einen Kommentar überall dort, wo jemand fragen könnte, warum.\n\nIn diesem Kapitel brauchst du einen Editor. Tippe `notepad` und einen Pfad, und gleich hier im Labor öffnet sich ein kleiner Editor. Schreibe, drücke auf Speichern, und führe die Datei aus. Auf deinem eigenen Computer nimm **Visual Studio Code** mit der PowerShell-Erweiterung. Es unterstreicht deine Fehler, bevor die Maschine sie findet, und es findet sie höflicher."
 },
 "t6-first": {
  "title": "Dein erstes Skript",
  "body": "Lege eine Datei an, schreibe Befehle hinein, und führe sie über ihren Pfad aus: `.\\hello.ps1`. Das `.\\` bedeutet „in diesem Ordner“ und ist Pflicht. Sonst würde Windows nach einem Befehl dieses Namens suchen, und niemand soll dich hereinlegen können, indem er eine Datei namens `dir.ps1` in einem gemeinsamen Ordner liegen lässt.\n\nDer erste Versuch scheitert, denn auf einem Windows-Arbeitsplatzrechner verbietet die **Ausführungsrichtlinie** (execution policy) alle Skripte. `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` erlaubt deine eigenen Skripte und verlangt bei heruntergeladenen eine Signatur. Mit dem Bereich `CurrentUser` brauchst du kein Fenster mit erhöhten Rechten. Sei dir im Klaren, was diese Einstellung ist: ein Sicherheitsgurt gegen Unfälle, kein Schloss gegen Angreifer. Wer tippen kann, kann sie auch ändern.",
  "task": "Schreibe mit `notepad hello.ps1` ein Skript, das den Namen dieses Computers und das Datum ausgibt. Versuche, es auszuführen, erlaube Skripte für dein Konto, und führe es noch einmal aus.",
  "key": "Die Ausführungsrichtlinie ist ein Sicherheitsgurt, kein Schloss.",
  "linux": "Kein `chmod +x` und keine Zeile mit `#!`. Die Endung `.ps1` und die Richtlinie entscheiden.",
  "anatomy": [
   "welche Skripte laufen dürfen",
   "meine ja, heruntergeladene nur mit Signatur",
   "nur für mein Konto"
  ]
 },
 "t6-vars": {
  "title": "Gib den Dingen einen Namen",
  "body": "Eine **Variable** ist ein Name für einen Wert, und sie beginnt mit einem Dollarzeichen: `$server = 'WEB01'`. Sie kann eine Zahl enthalten, einen Text, ein Datum oder das vollständige Ergebnis eines Befehls: `$stopped = Get-Service | Where-Object Status -eq Stopped`. Danach ist `$stopped.Count` die Zahl der angehaltenen Dienste, und du musstest nicht zweimal fragen.\n\nAnführungszeichen machen einen Unterschied. In **doppelten** werden Variablen durch ihren Wert ersetzt: `\"Checking $server\"`. In **einfachen** bleibt alles genau so, wie du es geschrieben hast. Wenn du eine Eigenschaft in einem Text haben willst, pack sie in `$( )`: `\"Found $($stopped.Count) services\"`. Ohne diese Klammern liest PowerShell nur bis zum Punkt und gibt etwas Albernes aus.",
  "task": "Schreibe `count.ps1`: Speichere alle angehaltenen Dienste in einer Variable, und gib einen Satz mit ihrer Anzahl und dem Namen des Computers aus. Führe es aus, und speichere die Ausgabe in `count.txt`.",
  "key": "Doppelte Anführungszeichen denken, einfache plappern nach.",
  "linux": "Bash verbietet Leerzeichen um `=`; PowerShell ist es egal. Und Bash schreibt `$x` nur beim Lesen, PowerShell immer.",
  "anatomy": [
   "ein Text in doppelten Anführungszeichen",
   "hier kommt etwas zum Ausrechnen",
   "die Zahl der Objekte",
   "und der Text geht weiter"
  ]
 },
 "t6-if": {
  "title": "Entscheide",
  "body": "`if` führt einen Block nur aus, wenn eine Bedingung wahr ist, `else` nimmt den anderen Fall, und `elseif` fügt weitere hinzu. Die Bedingung steht in runden Klammern, der Block in geschweiften, und die Vergleiche sind die, die du kennst: `-eq`, `-lt`, `-and`.\n\nDie Bedingung darf ein ganzer Befehl sein. `if (Test-Path C:\\Logs)` fragt, ob es etwas gibt, und `if (Test-Connection WEB01 -Count 1 -Quiet)` fragt, ob etwas antwortet. PowerShell behandelt ein leeres Ergebnis, die Null und `$null` als „nein“ und fast alles andere als „ja“. `if ($stopped)` liest sich also ganz natürlich: wenn etwas drin ist.",
  "task": "Schreibe `disk.ps1`: Lies den freien Platz von Laufwerk C in eine Variable (`(Get-Volume C).SizeRemaining`), und gib eine Zeile aus, die mit `OK` beginnt, wenn mehr als 20 GB frei sind, und sonst mit `LOW`. Führe es aus, und speichere die Ausgabe in `disk.txt`.",
  "key": "Leer heißt nein. Irgendetwas heißt ja.",
  "linux": "Kein `[ ]`, kein `then`, kein `fi` und keine Anführungszeichen-Rituale.",
  "anatomy": [
   "wenn weniger als 20 GB frei sind",
   "sag LOW",
   "sonst sag OK"
  ]
 },
 "t6-loop": {
  "title": "Mach es für jeden von ihnen",
  "body": "`foreach ($name in $names) { ... }` nimmt eine Liste und führt den Block einmal für jedes Element aus. Die Liste kann getippt sein (`'WEB01','FS01'`), aus einer Datei kommen (`Get-Content servers.txt`) oder aus irgendeinem Befehl. An dieser Stelle wird aus einer Zeile Arbeit das Fünfzigfache.\n\nIn der Pipeline macht `ForEach-Object` dasselbe mit `$_`. Nimm die Pipeline-Form für Kurzes an der Tastatur und die Anweisung `foreach` in Skripten, denn eine Schleifenvariable namens `$server` erklärt sich selbst und `$_` nicht. Lass für die Ergebnisse jede Runde der Schleife **ein Objekt zurückgeben**, statt einen Text auszugeben. Eine Liste von Objekten kann man sortieren, filtern und exportieren. Einen ausgegebenen Satz kann man nur bewundern.",
  "task": "Schreibe `reach.ps1`: Gehe in einer Schleife durch `WEB01`, `FS01`, `DC01` und `WS-999`, und gib für jeden ein Objekt mit den Eigenschaften `Name` und `Online` zurück (aus `Test-Connection -Count 1 -Quiet`). Führe es aus, und exportiere das Ergebnis nach `reach.csv`.",
  "key": "Gib aus einer Schleife Objekte zurück, keine Sätze.",
  "linux": "`for s in web01 fs01; do ...; done`",
  "anatomy": [
   "für jeden Namen in dieser Liste",
   "antwortet er? True oder False"
  ]
 },
 "t6-func": {
  "title": "Bring der Shell einen neuen Befehl bei",
  "body": "Eine **Funktion** ist ein Skript mit einem Namen. Du definierst sie einmal und benutzt sie dann wie jedes Cmdlet. Halte dich an die Grammatik, und gib ihr ein Verb und ein Substantiv: `Get-DiskReport`, nicht `diskstuff`. Der Block `param` nennt, was sie annimmt, und `[Parameter(Mandatory)]` macht einen Wert zur Pflicht.\n\nAuch Skripte haben einen `param`-Block, in der ersten Zeile, und dann kannst du sie mit Parametern aufrufen: `.\\report.ps1 -ComputerName WEB01`. Dieser kleine Schritt trennt ein Skript, das funktioniert, von einem, das andere benutzen. Ein Wert, den du mitten in die Datei geschrieben hast (ein Servername, ein Pfad, eine Grenze), ist das Versprechen, dass du diese Datei wieder bearbeiten wirst. Ein Parameter mit einer Vorgabe ist das nicht.",
  "task": "Schreibe `portcheck.ps1` mit den Parametern `$ComputerName` und `$Port` (Vorgabe 443). Es gibt ein Objekt mit `ComputerName`, `Port` und `Open` zurück. Rufe es für `WEB01` auf und dann für `FS01` mit Port 445.",
  "key": "Wenn du die Datei bearbeiten würdest, um sie wieder zu benutzen, will es ein Parameter sein.",
  "linux": "Statt `$1` und `$2` haben Parameter Namen, Typen und Vorgaben.",
  "anatomy": [
   "ein neuer Befehl",
   "nimmt einen Namen an und hat eine Vorgabe",
   "und tut damit seine Arbeit"
  ]
 },
 "t6-errors": {
  "title": "Wenn es schiefgeht",
  "body": "PowerShell kennt zwei Arten von Fehlern. Ein **nicht abbrechender** Fehler gibt roten Text aus, und das Skript macht mit dem nächsten Element weiter. Ein **abbrechender** Fehler hält es an. `try { } catch { }` behandelt nur die zweite Art, und das überrascht alle: Dein `catch` bleibt stumm, obwohl der Bildschirm rot ist. Das Gegenmittel ist `-ErrorAction Stop`, denn es macht aus jedem Fehler einen, den man fangen kann.\n\nIn `catch` ist `$_` der Fehler, und `$_.Exception.Message` ist sein Text. Mach etwas Nützliches daraus: Schreibe ihn in ein Protokoll, gib ein Objekt zurück, das sagt, was gescheitert ist, oder versuche einen anderen Weg. Das Einzige, was du nicht tun solltest, ist überall `-ErrorAction SilentlyContinue`. Das ist, als würdest du im Auto die Warnleuchte überkleben. Die Stille ist angenehm, bis sie es nicht mehr ist. Bei Programmen wie `ping` oder `robocopy` schau stattdessen auf `$LASTEXITCODE`.",
  "task": "Schreibe `names.ps1`: Lies `C:\\Logs\\hosts.txt`, löse jeden Namen mit `Resolve-DnsName` in einem `try`-Block auf, und füge in `catch` eine Zeile mit dem Namen an `C:\\Logs\\failed.txt` an. Das Skript muss nach dem Fehler mit den weiteren Namen fortfahren.",
  "key": "Ohne -ErrorAction Stop kein catch.",
  "linux": "`set -e` und `|| echo failed` kommen dem nahe. `$LASTEXITCODE` ist `$?`.",
  "anatomy": [
   "versuche es, und nimm jeden Fehler ernst",
   "wenn es scheitert, sag, welcher und warum"
  ]
 },
 "t6-batch": {
  "title": "Alte Batchdateien lesen",
  "body": "Du wirst nicht viele Batchdateien schreiben, aber du wirst sie erben. Sie enden auf `.cmd` oder `.bat`, sie wurden von jemandem geschrieben, der gegangen ist, und die Firma kann ohne sie nicht leben. Also solltest du eine lesen können.\n\n`@echo off` verhindert, dass die Befehle ausgegeben werden. `rem` ist ein Kommentar. `%1` ist das erste Argument. Jedes Programm hinterlässt eine Zahl, den **Fehlerwert**, wobei 0 Erfolg bedeutet, und `if errorlevel 1` heißt „1 **oder höher**“. `goto` springt zu einer Zeile, die mit einem Doppelpunkt beginnt, und `goto :eof` beendet das Skript. Das ist fast die ganze Sprache. Bevor du so eine Datei ersetzt, schreibe in einem Satz auf, was sie tut. Wenn du das nicht kannst, bist du noch nicht bereit, sie zu ersetzen.",
  "task": "Lies `C:\\Tools\\morning.cmd` mit `type`. Führe sie ohne Argument aus, dann für `FS01`, dann für `WS-999`. Speichere die letzte Ausgabe in `C:\\Logs\\morning.txt`.",
  "key": "Lies sie, beschreibe sie in einem Satz, und ersetze sie erst dann.",
  "linux": "Batch ist der gemeinsame Vorfahre von gar nichts. Hab Geduld damit."
 },
 "t6-params": {
  "title": "Skripte, die wissen, was sie brauchen",
  "body": "Ein gutes Skript lässt sich nur schwer falsch benutzen. Bisher haben deine Parameter alles angenommen. Mit ein paar Wörtern über jedem von ihnen prüft PowerShell die Eingabe für dich, bevor die erste Zeile deines Skripts läuft.\n\n`[Parameter(Mandatory)]` bedeutet: Ohne diesen Wert fange ich nicht an, und PowerShell fragt danach. `[string[]]` mit den zusätzlichen Klammern bedeutet: Du darfst mir **mehrere** geben. `[ValidateSet('Start', 'Stop')]` erlaubt nur diese Wörter, und die Tabulatortaste ergänzt sie. `[int]` weist ein Wort ab, wo eine Zahl hingehört. All das steht einmal da, ganz oben, und du musst nie wieder `if (-not $Name) { ... }` schreiben.",
  "task": "Schreibe `C:\\Tools\\online.ps1` mit einem **verpflichtenden** Parameter `$ComputerName`, der mehrere Namen annimmt. Für jeden Namen gibt es ein Objekt mit `Computer` und `Online` zurück (`Test-Connection -Quiet -Count 1`). Führe es in einem Aufruf für `FS01`, `WEB01` und `WS-999` aus, und speichere das Ergebnis in `C:\\Tools\\online.csv`.",
  "key": "Sag oben, was du brauchst, und PowerShell sagt für dich nein.",
  "linux": "In Bash würdest du `$#` prüfen und eine Funktion `usage` schreiben. Hier ist die Parameterliste die Dokumentation.",
  "anatomy": [
   "muss angegeben werden",
   "ein Name oder mehrere",
   "nur eines davon",
   "in dieser Variable"
  ]
 },
 "t6-switch": {
  "title": "Einer von vielen",
  "body": "`if` ist gut für zwei Wege. Bei fünf bekommst du eine Treppe aus `elseif`, die niemand lesen will. `switch` nimmt einen Wert und vergleicht ihn mit einer Liste. Das erste Wort jeder Zeile ist der Fall, und dahinter steht in geschweiften Klammern, was zu tun ist. `default` fängt alles auf, was nicht passte.\n\nEs kann mehr als seine Verwandten in anderen Sprachen. Gib ihm eine **Liste**, und es geht von selbst durch alle Elemente. Mit `switch -Wildcard` darfst du Sterne benutzen und mit `-Regex` Muster. Das ist perfekt für Protokolle, in denen das Wort irgendwo in der Zeile steht.",
  "task": "Schreibe `C:\\Tools\\levels.ps1`: Es liest `C:\\Logs\\app.log`, geht mit `switch -Wildcard` durch die Zeilen, zählt `ERROR`, `WARN` und alles andere, und gibt ein Objekt mit `Errors`, `Warnings` und `Other` zurück. Führe es aus, und speichere das Ergebnis in `C:\\Tools\\levels.csv`.",
  "key": "Zwei Wege: if. Viele Wege: switch. Und ein default für die Überraschung.",
  "linux": "`case \"$line\" in *ERROR*) ... ;; esac`. Bash beendet es mit seinem eigenen Namen rückwärts. PowerShell ist ernsthafter.",
  "anatomy": [
   "vergleiche diesen Text, Sterne erlaubt",
   "wenn das passt, tu jenes",
   "wenn nichts passt"
  ]
 },
 "t6-log": {
  "title": "Ein Skript, das Tagebuch führt",
  "body": "Ein Skript, das nachts läuft, hat niemanden, der ihm zusieht. Wenn etwas schiefgeht, ist der einzige Zeuge das, was es aufgeschrieben hat. Gib also jedem ernsthaften Skript vom ersten Tag an ein Tagebuch.\n\nDu brauchst eine kleine Funktion, und du wirst sie durch dein ganzes Berufsleben tragen. Sie nimmt einen Text, setzt Datum und Uhrzeit davor und hängt die Zeile mit `Add-Content` an eine Datei an. Das Format `yyyy-MM-dd HH:mm:ss` sortiert sich richtig und lässt sich durchsuchen. Schreibe eine Zeile am Anfang, eine für jeden wichtigen Schritt und eine am Ende. Wenn eines Morgens die letzte Zeile fehlt, weißt du schon eine Menge.",
  "task": "Schreibe `C:\\Tools\\nightly.ps1` mit einer Funktion `Write-Log`. Das Skript schreibt `Start`, löscht dann alle `.tmp`-Dateien in `C:\\Users\\{user}\\Downloads` und schreibt, wie viele es waren, und am Ende `Done`. Das Tagebuch ist `C:\\Logs\\nightly.log`, jede Zeile mit Datum und Uhrzeit. Führe es aus.",
  "key": "Anfang, Schritte, Ende. Eine fehlende letzte Zeile ist eine Auskunft.",
  "linux": "`echo \"$(date +%F\\ %T) $1\" >> file.log`, oder `logger`. Die Gewohnheit ist dieselbe.",
  "anatomy": [
   "eine Funktion mit einem Parameter",
   "Zeitstempel und Text",
   "füge es am Ende der Datei an"
  ]
 },
 "t6-until": {
  "title": "Warte, aber nicht ewig",
  "body": "Manches braucht einen Moment. Ein Server startet neu, ein Dienst läuft warm, eine Datei trifft ein. Ein Skript, das nur einmal fragt, meldet dir, dass es gescheitert ist, und eine Sekunde später hätte es geklappt. Also soll es noch einmal fragen, mit einer Pause, und irgendwann soll es aufgeben.\n\n`do { ... } until (condition)` läuft mindestens einmal und wiederholt sich, bis die Bedingung wahr ist. Was Anfänger vergessen, ist die zweite Hälfte der Bedingung: ein **Zähler**. Ohne ihn wartet das Skript bis ans Ende der Welt, oder bis es im März jemand im Task-Manager findet. `Start-Sleep -Seconds 5` ist die Pause dazwischen.",
  "task": "Der Dienst `SlowSync` braucht oft mehrere Versuche, um zu starten. Schreibe `C:\\Tools\\start-slow.ps1`: Es versucht den Dienst zu starten, bis er läuft, höchstens 5 Mal, mit einer Pause dazwischen, und gibt dann `Running after N attempts` oder `Gave up` aus. Führe es aus, und speichere die Ausgabe in `C:\\Tools\\slow.txt`.",
  "key": "Jede Schleife, die wartet, braucht zwei Ausgänge: Erfolg und genug.",
  "linux": "`until systemctl is-active x; do sleep 5; done`, und auch dort vergessen die Leute den Zähler.",
  "anatomy": [
   "fang an",
   "zähle, und atme durch",
   "hör auf, wenn es geklappt hat",
   "oder nach fünf Versuchen"
  ]
 },
 "t6-sc-broken": {
  "title": "Szenario: Das Skript, das nicht laufen will",
  "body": "Ein Kollege bittet um Hilfe mit `C:\\Tools\\report.ps1`. „Erstens läuft es überhaupt nicht. Und wenn ich es auf einem anderen Rechner ausführe, sagt es immer, dass die Festplatte knapp ist, und den Namen des Computers gibt es nicht aus. Außerdem liegt in meinem Ordner eine seltsame Datei namens 50GB.“\n\nDrei Fehler, alle sehr beliebt. Lies das Skript, bevor du etwas änderst, und erkläre dir jede Zeile selbst.",
  "key": "In PowerShell schreibt > eine Datei. Zum Vergleichen brauchst du ein Wort.",
  "hint": "Was tut > in PowerShell? Und welche Anführungszeichen ersetzen Variablen durch ihren Wert?",
  "goals": [
   "Erlaube lokale Skripte für dein Konto.",
   "Repariere den Vergleich.",
   "Repariere die Zeile, die den Namen des Computers ausgeben soll.",
   "Führe das Skript aus, und speichere seine Ausgabe in `C:\\Logs\\report.txt`."
  ]
 },
 "t6-sc-morning": {
  "title": "Szenario: Die Morgenrunde",
  "body": "Jeden Morgen um acht prüft Mara von Hand, ob die Server da sind: `DC01`, `DC02`, `FS01`, `WEB01`, `PRN01`. „Es kostet mich zehn Minuten, und ich mache es seit sechs Jahren“, sagt sie. „Ich habe ausgerechnet, was das bedeutet, und ich wünschte, ich hätte es gelassen.“\n\nSchreibe das Skript, das ihr diese zehn Minuten zurückgibt. Es darf nicht an einem Server stehen bleiben, der aus ist, denn genau für diesen Fall gibt es das Skript.",
  "key": "Eine Prüfung, die jeden Tag läuft, sollte etwas übernehmen, das sich nicht langweilt.",
  "hint": "Fast dasselbe Skript hast du vor einigen Lektionen geschrieben. Wiederverwenden ist kein Schummeln, es ist der Sinn der Sache.",
  "goals": [
   "Erstelle `Documents\\morning.ps1` mit einer Schleife über eine Liste von Servern.",
   "Das Skript gibt Objekte mit `Name` und `Online` zurück. Exportiere sie nach `Documents\\morning.csv`.",
   "Ein Server ist aus. Die Datei muss zeigen, welcher."
  ]
 },
 "t6-sc-photos": {
  "title": "Szenario: IMG_0001 bis IMG_0040",
  "body": "Das Lager hat beschädigte Paletten für die Versicherung fotografiert. Die Dateien heißen `IMG_0001.jpg` und so weiter, wie Kameras das eben machen. Die Versicherung will Namen, die sich nach Datum sortieren: `2026-11-09_pallet_0001.jpg`.\n\nDas Datum ist der Tag, an dem das Foto zuletzt geändert wurde (`LastWriteTime`). Die Nummer bleibt die der Kamera. Heute sind es zwölf Fotos, und nächsten Monat werden es mehr. Schreibe also ein Skript und keine zwölf Befehle.",
  "key": "Baue den neuen Namen aus Teilen, und probe die Schleife zuerst mit -WhatIf.",
  "hint": "Für jedes Foto brauchst du zwei Teile: das Datum als Text, `ToString('yyyy-MM-dd')`, und die Nummer, also den Namen ohne `IMG_`.",
  "goals": [
   "`C:\\Tools\\rename-photos.ps1` gibt es, und es enthält eine Schleife.",
   "Alle zwölf Fotos in `C:\\Data\\Photos` haben einen Namen wie `2026-11-09_pallet_0001.jpg`, mit ihrem eigenen Datum und ihrer eigenen Nummer.",
   "Die Datei `notes.txt` behält ihren Namen."
  ]
 },
 "t6-check": {
  "title": "Wissenstest: Skripte",
  "q": [
   [
    "Was gibt `\"Found $stopped.Count services\"` aus?",
    [
     "Die Liste selbst, gefolgt von `.Count`, denn `$( )` fehlt",
     "Die Zahl der Dienste",
     "Einen Fehler",
     "Den Text genau wie geschrieben"
    ],
    "In einem Text ersetzt PowerShell nur die Variable. Für eine Eigenschaft brauchst du `$($stopped.Count)`."
   ],
   [
    "Dein `catch`-Block läuft nie, obwohl rote Fehler erscheinen. Warum?",
    [
     "Die Fehler brechen nicht ab; füge `-ErrorAction Stop` hinzu",
     "Das `catch` steht an der falschen Stelle",
     "`catch` funktioniert nur in Funktionen",
     "Die Ausführungsrichtlinie verbietet es"
    ],
    "`try` fängt nur abbrechende Fehler, und die meisten Fehler von Cmdlets sind keine."
   ],
   [
    "Was ist die Ausführungsrichtlinie?",
    [
     "Ein Schutz davor, Skripte aus Versehen auszuführen",
     "Ein Schutz vor Angreifern",
     "Die Liste der erlaubten Administratoren",
     "Eine Firewall für Skripte"
    ],
    "Jeder kann sie für die eigene Sitzung ändern oder umgehen. Sie verhindert Unfälle."
   ],
   [
    "Was macht `if ($free > 50GB)` in PowerShell?",
    [
     "Es schreibt eine Datei namens 50GB",
     "Es vergleicht zwei Zahlen",
     "Es gibt einen Syntaxfehler",
     "Es gibt 50 GB frei"
    ],
    "`>` leitet die Ausgabe in eine Datei um. Zum Vergleichen nimm `-gt`."
   ],
   [
    "Warum sollte eine Schleife Objekte statt Text zurückgeben?",
    [
     "Weil man Objekte sortieren, filtern und exportieren kann",
     "Weil Text in Schleifen nicht erlaubt ist",
     "Weil Objekte kürzer sind",
     "Weil Text ein Fenster mit erhöhten Rechten braucht"
    ],
    "Ein Objekt behält seine Eigenschaften für den nächsten Befehl. Ein Satz nicht."
   ],
   [
    "Was bedeutet `if errorlevel 1` in einer Batchdatei?",
    [
     "Das letzte Programm endete mit 1 oder einer höheren Zahl",
     "Das letzte Programm endete mit genau 1",
     "Das letzte Programm war erfolgreich",
     "Zeile 1 enthält einen Fehler"
    ],
    "Es bedeutet größer oder gleich. Null ist Erfolg."
   ],
   [
    "Was macht `[Parameter(Mandatory)]`?",
    [
     "PowerShell startet das Skript nicht ohne diesen Wert",
     "Der Wert wird in der Registrierung gespeichert",
     "Das Skript läuft als Administrator",
     "Der Wert darf nur einen Buchstaben haben"
    ],
    "Es fragt nach dem Wert, wenn du ihn vergisst."
   ],
   [
    "Dein Skript wartet mit `do { ... } until (...)` auf einen Server, der nie zurückkommt. Was wurde vergessen?",
    [
     "Ein zweiter Ausgang, zum Beispiel eine Zahl von Versuchen",
     "Eine längere Pause",
     "Ein zweiter Server",
     "Ein Kommentar"
    ],
    "Jede Schleife, die wartet, braucht einen Weg, aufzugeben."
   ],
   [
    "Warum schreibt ein nächtliches Skript am Ende seines Protokolls eine Zeile `Done`?",
    [
     "Wenn sie fehlt, weißt du, dass das Skript unterwegs stehen geblieben ist",
     "Weil Windows es verlangt",
     "Damit die Datei nicht leer ist",
     "Um das nächste Skript zu starten"
    ],
    "Eine fehlende letzte Zeile ist der einfachste Alarm."
   ]
  ]
 }
};
