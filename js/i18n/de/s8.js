/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s8, de. The fields are explained at fill() in js/i18n.js.
export default {
 "s8-trust": {
  "title": "Ein Kollege, der nie nachfragt",
  "body": "Ein Skript ist ein Kollege mit bemerkenswerten Eigenschaften. Es wird nie müde, vergisst nie einen Schritt und arbeitet um drei Uhr morgens, ohne zu klagen. Es hat aber auch überhaupt kein Urteilsvermögen. Sagst du ihm, es solle alles in einem Ordner löschen, dessen Name leer ist, löscht es alles in dem Ordner, in dem es gerade steht, und meldet Erfolg.\n\nDie Frage ist also nicht, ob ein Skript funktioniert. Es funktioniert auf deinem Rechner, am Dienstag, mit deinen Daten. Die Frage ist, was es tut, wenn etwas anders ist: wenn der Server nicht antwortet, die Liste leer ist, die Festplatte voll ist oder dasselbe Skript schon läuft. Professionelle Skripte bestehen zu einem Drittel aus Arbeit und zu zwei Dritteln aus Antworten auf solche Fragen.\n\nFünf Gewohnheiten machen den Unterschied:\n\n- **Es kann zeigen, bevor es tut.** `-WhatIf` ist das beruhigendste Wort in PowerShell.\n- **Es kann zweimal laufen.** Der zweite Lauf stellt fest, dass schon alles stimmt, und tut nichts. Diese Eigenschaft hat einen schönen Namen, *idempotent*, und sie bedeutet, dass du ein Skript nach einer Unterbrechung ohne Angst wiederholen kannst.\n- **Es hält an, wenn es etwas nicht versteht**, statt mit der Hälfte der Daten weiterzumachen.\n- **Es schreibt auf, was es getan hat**, mit Zeit und Rechner.\n- **Es enthält kein Kennwort.** Niemals. Nicht einmal „vorläufig“.\n\nZum Schluss: Stell deine Skripte unter Versionsverwaltung. Mit `git` siehst du, wer was wann und warum geändert hat, und du kannst zurück. Der Tag, an dem jemand fragt: „Seit wann macht es das?“, wird kommen, und dann hast du eine Antwort statt eines Ordners mit `script_new_final2.ps1`."
 },
 "s8-whatif": {
  "title": "Zeig es mir zuerst",
  "body": "Du kennst `-WhatIf` von Cmdlets wie `Remove-Item`. Deine eigenen Funktionen können es auch haben. Setz `[CmdletBinding(SupportsShouldProcess)]` vor den `param`-Block, und PowerShell fügt `-WhatIf`, `-Confirm` und `-Verbose` von selbst hinzu. Jedes Cmdlet darin, das `-WhatIf` kennt, gehorcht.\n\nBei Schritten, die es nicht kennen, fragst du selbst: `if ($PSCmdlet.ShouldProcess($name, 'delete')) { ... }`. In einer Probe antwortet das mit Nein und gibt aus, was passiert wäre. Eine Kollegin, die dein Skript bekommt, ruft es aus reinem Instinkt zuerst mit `-WhatIf` auf. Es ist ein gutes Gefühl, wenn es dann tut, was sie erwartet. Es ist ein schlechter Tag, wenn nicht.",
  "task": "Schreibe `C:\\Scripts\\clean.ps1` mit `SupportsShouldProcess` und den Parametern `$Path` und `$Days` (Standardwert 30). Es löscht `*.tmp`-Dateien, die älter sind. Führe es zuerst mit `-WhatIf` für `C:\\Temp` aus, dann richtig.",
  "key": "Gib jedem Skript eine Probe, und es wird keine Entschuldigung brauchen.",
  "linux": "Das `--dry-run`, das du in jedem Bash-Skript selbst programmieren musstest.",
  "anatomy": [
   "diese Funktion kennt -WhatIf",
   "ihre Parameter",
   "gehorcht -WhatIf von selbst",
   "frag selbst, bei allen anderen Schritten"
  ]
 },
 "s8-errors": {
  "title": "Wenn ein Server nicht antwortet",
  "body": "In einer Schleife über viele Rechner wird einer fehlen. Von sich aus druckt PowerShell eine rote Zeile und macht weiter, und am Ende weiß niemand, welche Rechner erledigt sind. Behandle also jeden Rechner als kleine eigene Aufgabe: `try` macht die Arbeit mit `-ErrorAction Stop`, `catch` notiert den Fehlschlag, und beide erzeugen **dieselbe Art von Objekt** mit einem Zustand und einer Einzelheit.\n\nAm Ende hast du keinen Bildschirm voller Farben, sondern eine Tabelle. Filtere die Fehlschläge heraus, und gib sie dem Skript morgen noch einmal. Dieses Muster ist mehr wert als die meisten Werkzeuge, die man kaufen kann. Lern es auswendig: *für jeden Rechner, try, catch, ein Objekt*.",
  "task": "Schreibe `C:\\Scripts\\spooler.ps1`. Für `DC01`, `FS01`, `WEB01` und `PRN01` fragt es nach dem Zustand des Dienstes `W32Time` und erzeugt pro Server ein Objekt mit `Server`, `State` (`OK` oder `Failed`) und `Detail`. Exportiere das Ergebnis nach `C:\\Reports\\time.csv`. Ein Server ist ausgeschaltet.",
  "key": "Für jeden Rechner: try, catch, ein Objekt.",
  "linux": "`if ssh \"$h\" ...; then ...; else ...; fi`, aber mit einer Tabelle am Ende.",
  "anatomy": [
   "einer nach dem anderen",
   "ein Fehler muss den Versuch anhalten",
   "es hat geklappt",
   "es hat nicht geklappt, und hier steht, warum",
   ""
  ]
 },
 "s8-parallel": {
  "title": "Alle gleichzeitig",
  "body": "Die Schleife der letzten Lektion besucht einen Server nach dem anderen. Bei vier Servern ist das egal. Bei vierhundert und zehn Sekunden für jeden dauert es mehr als eine Stunde. `Invoke-Command` mit einer Liste von Namen arbeitet auf 32 Rechnern gleichzeitig, und `-ThrottleLimit` ändert diese Zahl.\n\n`-AsJob` schickt die Arbeit in den Hintergrund, und du bekommst deinen Prompt sofort zurück. `Get-Job` zeigt den Zustand, `Wait-Job` wartet, `Receive-Job` holt die Ergebnisse ab. Nimm `-Keep` dazu, sonst sind die Ergebnisse nach dem ersten Blick weg. Achte auf eines: Parallele Arbeit ist ein Vervielfacher. Sie vervielfacht auch deine Fehler. Also erst ein Rechner, dann fünf, dann alle.",
  "task": "Starte einen Auftrag in einer Variable, der alle sechs Server nach der Zahl der laufenden Prozesse fragt (`(Get-Process).Count`). Sieh ihn dir mit `Get-Job` an, warte auf ihn, hole die Ergebnisse mit `-Keep` ab, und entferne den Auftrag am Ende.",
  "key": "Erst einer, dann fünf, dann alle. Tempo vervielfacht auch Fehler.",
  "linux": "`xargs -P 32` oder `parallel`, und `&` mit `wait`.",
  "anatomy": [
   "auf allen, parallel",
   "höchstens 50 auf einmal",
   "im Hintergrund",
   "warte, und hole die Ergebnisse ab"
  ]
 },
 "s8-module": {
  "title": "Dein eigener Werkzeugkasten",
  "body": "Die vier Fragen der Triage hast du inzwischen mehr als einmal getippt. Mach einen Befehl daraus. Eine Funktion lebt, bis du das Fenster schließt. Ein **Modul** bleibt: eine Datei mit der Endung `.psm1` in einem Ordner mit demselben Namen, unterhalb von `Documents\\PowerShell\\Modules`. Dort findet PowerShell es von selbst und lädt es, wenn du einen seiner Befehle benutzt.\n\nNenne deine Funktionen wie die anderen: ein Verb aus der genehmigten Liste, ein Bindestrich und ein Substantiv mit einem kurzen Präfix der Firma, etwa `Get-HpTriage`. Dann verwechselt es niemand mit einem Befehl von Microsoft, und die Tab-Vervollständigung findet alle deine Werkzeuge, wenn du `Get-Hp` tippst. Schreib einen Kommentarblock mit `.SYNOPSIS` und `.EXAMPLE` darüber, und `Get-Help` erklärt einer Kollegin deinen Befehl, während du im Urlaub bist.",
  "task": "Erstelle das Modul `Harborpine` in deinem Modulordner, mit einer Funktion `Get-HpTriage`, die einen Parameter `$ComputerName` hat und den Benutzer, die Startzeit und die freien Gigabyte von Laufwerk C zurückgibt. Importiere es, und benutze es für `WS-021`.",
  "key": "Was du dreimal tippst, verdient einen Namen.",
  "linux": "Eine Datei mit Funktionen, die in `.bashrc` eingebunden wird, hier aber von selbst gefunden.",
  "anatomy": [
   "der Ordner trägt den Namen des Moduls",
   "und die Datei auch",
   "dein Befehl",
   "lade es nach einer Änderung neu"
  ]
 },
 "s8-schedule": {
  "title": "Es arbeitet, während du schläfst",
  "body": "Eine geplante Aufgabe hast du schon in Teil 1 angelegt. Auf einem Server werden drei Einzelheiten wichtig. **Das Konto:** Nimm `SYSTEM` für lokale Arbeit und für Arbeit über das Netzwerk ein **gruppenverwaltetes Dienstkonto**, dessen Kennwort nur die Domäne kennt. Nimm nie dein eigenes Konto. Änderst du dein Kennwort, sterben deine Aufgaben, und die Folgen haben wir in Kapitel 3 kennengelernt.\n\n**Der Start:** `-Execute pwsh.exe -Argument '-NoProfile -File C:\\Scripts\\health.ps1'`. Ohne `-NoProfile` hängt die Aufgabe von einem Profil ab, das eines Tages jemand ändert. **Der Beweis:** Eine Aufgabe, die noch nie erfolgreich lief, ist eine Hoffnung. Starte sie einmal von Hand, und sieh dir `LastTaskResult` an. `0` ist gut. Alles andere ist eine Zahl, die du nachschlagen kannst.",
  "task": "Registriere auf `ADM01` eine Aufgabe `Health Report`, die `C:\\Scripts\\health.ps1` jeden Tag um 6:00 Uhr als `SYSTEM` ausführt, mit `pwsh.exe` und `-NoProfile`. Starte sie einmal, und prüfe, dass das Ergebnis 0 ist.",
  "key": "Nie dein eigenes Konto. Nie ohne Probelauf.",
  "linux": "Ein `systemd`-Timer mit einem eigenen Dienstbenutzer.",
  "anatomy": [
   "was",
   "wann",
   "als wer und unter welchem Namen"
  ]
 },
 "s8-api": {
  "title": "Sprich mit anderen Systemen",
  "body": "Das Ticketsystem, die Firewall, die Cloud und der Chat deines Teams haben alle eine **API**: eine Adresse, die Programmen antwortet statt Menschen. Sie sprechen JSON, und `Invoke-RestMethod` übersetzt es ungefragt in Objekte. So wird ein Ticketsystem zum Cmdlet: `Invoke-RestMethod http://intranet/api/tickets | Where-Object status -eq open`.\n\nEs gibt vier Verben. **GET** liest. **POST** erstellt. **PATCH** ändert. **DELETE** tut, was du denkst. Um Daten zu schicken, baust du eine Hashtabelle, machst mit `ConvertTo-Json` JSON daraus und nennst die Art mit `-ContentType 'application/json'`. Gibt es ein Zugriffstoken, gehört es in einen Header, und es kommt aus einem Tresor und nicht aus dem Skript.",
  "task": "Lies die offenen Tickets des Intranets (`http://intranet/api/tickets`). Erstelle ein neues mit dem Titel `Disk almost full on FS01` und Priorität 1. Schließe Ticket `4102` mit `PATCH` und `status = closed`. Exportiere dann alle offenen Tickets nach `C:\\Reports\\open-tickets.csv`.",
  "key": "GET liest, POST erstellt, PATCH ändert. Und das Token steht nie im Skript.",
  "linux": "`curl -X POST -d @- | jq`, ohne die Anführungszeichen in Anführungszeichen.",
  "anatomy": [
   "an diese Adresse",
   "erstelle etwas",
   "mit diesen Daten, als JSON",
   "und das ist ihr Format"
  ]
 },
 "s8-config": {
  "title": "Halt die Zahlen aus dem Programm heraus",
  "body": "Ein Skript enthält zweierlei: wie etwas getan wird und womit. Die Namen der Server, die Grenze von 15 Prozent, der Pfad des Berichts: Das ändert sich, und das Programm nicht. Leg es in eine eigene Datei.\n\n**JSON** ist eine gute Form dafür. Es ist Text, jede Sprache kann es lesen, und `ConvertFrom-Json` macht daraus ein Objekt mit Eigenschaften. Ein Backslash muss in JSON doppelt geschrieben werden. Stimmt etwas nicht, schau dort zuerst nach.\n\nDer Vorteil zeigt sich an einem Freitagabend: Ein Kollege, der dein Skript nicht kennt, trägt einen Server in eine Liste ein und muss kein Programm anfassen. Und in der Testumgebung läuft dasselbe Skript mit einer anderen Datei.",
  "task": "Lies `C:\\Scripts\\settings.json`. Finde für jeden Server darin den freien Platz von Laufwerk C: in Prozent heraus, und speichere `Server` und `FreePercent` unter dem Pfad, der in der Datei bei `report` steht. Tippe selbst keinen Servernamen.",
  "key": "Das Programm bleibt, die Zahlen ändern sich. Trenne sie.",
  "linux": "`jq`, oder eine Datei mit Variablen, die eingebunden wird.",
  "anatomy": [
   "die ganze Datei als ein Text",
   "in ein Objekt",
   "und benutze es"
  ]
 },
 "s8-twice": {
  "title": "Zweimal ausführen, ohne Angst",
  "body": "Stell dir vor, dein Skript bleibt nach der Hälfte der Arbeit stehen. Das Netzwerk war kurz weg. Was tust du? Du startest es noch einmal. Und jetzt kommt es darauf an, wie es geschrieben wurde.\n\nEin schlechtes Skript sagt: *Erstelle den Ordner*, und bleibt stehen, weil es ihn schon gibt. Oder es fügt dieselbe Zeile zum zweiten Mal in eine Datei ein. Ein gutes Skript beschreibt das **Ziel**: *Der Ordner soll da sein*. Ist er schon da, gibt es nichts zu tun. Das Wort dafür ist **idempotent**. Es bedeutet: Einmal oder fünfmal ausgeführt macht keinen Unterschied.\n\nDas Rezept: erst schauen, dann nur handeln, wenn es nötig ist, und sagen, was du getan hast. `if (-not (Test-Path $p)) { New-Item ... }`. Alle großen Werkzeuge der Automatisierung, etwa Desired State Configuration oder Ansible, sind auf diesem Gedanken gebaut.",
  "task": "Schreibe `C:\\Scripts\\folders.ps1`. Es soll dafür sorgen, dass auf `FS01` und `WEB01` die Ordner `C:\\Data\\in` und `C:\\Data\\out` existieren, und nichts tun, wenn sie schon da sind. Führe es **zweimal** aus. Beim zweiten Mal darf es keinen Fehler geben.",
  "key": "Beschreibe das Ziel und nicht den Schritt. Erst schauen, dann handeln.",
  "linux": "`mkdir -p` und `grep -q line file || echo line >> file`.",
  "anatomy": [
   "nur wenn er nicht da ist",
   "erstelle ihn",
   "sonst sag es"
  ]
 },
 "s8-splat": {
  "title": "Ein Befehl, der auf den Bildschirm passt",
  "body": "Manche Befehle werden lang. Eine neue Firewallregel hat schnell acht Parameter, und das Ende der Zeile liegt irgendwo außerhalb des Fensters. Was du nicht siehst, prüfst du nicht.\n\n**Splatting** hilft: Du legst die Parameter in eine Tabelle, einen pro Zeile, und übergibst die ganze Tabelle. Geschrieben wird die Tabelle mit `@{ }`, und wenn du sie benutzt, wird aus dem `$` ein `@`. `New-NetFirewallRule @rule` ist dann der ganze Befehl.\n\nEs gibt einen zweiten Vorteil. Eine Tabelle kann man ändern. Füg eine Zeile nur unter bestimmten Bedingungen hinzu, nimm dieselbe Tabelle für drei Server, oder zeig sie einer Kollegin, bevor du sie ausführst.",
  "task": "Erstelle auf `PRN01` mit Splatting eine Firewallregel: Name `Label API`, eingehend, TCP, Port `9443`, nur von `10.20.0.30`, zulassen. Leg die Parameter in eine Tabelle `$rule` (`CimSession = 'PRN01'` darf einer davon sein).",
  "key": "Aus langen Befehlen werden Tabellen. Definiert mit $, benutzt mit @.",
  "linux": "Ein Array in Bash: `args=(-a -b)` und dann `command \"${args[@]}\"`.",
  "anatomy": [
   "eine Tabelle",
   "ein Parameter pro Zeile",
   "",
   "übergib die Tabelle: @ und nicht $"
  ]
 },
 "s8-sc-fleet": {
  "title": "Szenario: Jeder Rechner der Firma",
  "body": "Die Sicherheit will bei der Anmeldung auf jeder Arbeitsstation einen rechtlichen Hinweis. Die Einstellung steht in der Registrierung: `HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System`, Wert `legalnoticecaption`, Text `Harborpine`. Eine Gruppenrichtlinie wäre der richtige Weg, und sie kommt nächsten Monat. Bis dahin machst du es mit einem Skript.\n\nDie Liste kommt aus Active Directory und enthält deshalb auch Computer, die es längst nicht mehr gibt. Ein Rechner hat die Einstellung schon. Einer ist in einer Tasche unterwegs zu einem Kunden. Dein Skript muss mit alldem zurechtkommen, und es muss sich morgen für die fehlenden noch einmal ausführen lassen.",
  "key": "Ein Skript, das du ohne Angst wiederholen kannst, ist fertig. Alles andere ist ein Entwurf.",
  "hint": "Lies zuerst, entscheide dann. Stimmt der Wert schon, gib „Already“ zurück. Sonst setze ihn, und gib „Changed“ zurück. Der catch-Block gibt „Failed“ zurück.",
  "goals": [
   "`C:\\Scripts\\notice.ps1` holt die Computer aus Active Directory (alle Namen, die `WS` enthalten) und nicht aus einer getippten Liste.",
   "Die Einstellung ist auf allen erreichbaren Arbeitsstationen gesetzt.",
   "`C:\\Reports\\notice.csv` hat eine Zeile für jeden Computer mit `Computer` und `State`: `Changed`, `Already` oder `Failed`.",
   "Das Skript kann zweimal laufen: Führe es noch einmal aus, und nichts ist mehr `Changed`. (Schreibe das zweite Ergebnis in `C:\\Reports\\notice2.csv`, mit einem Parameter `$Report`.)"
  ]
 },
 "s8-sc-robot": {
  "title": "Szenario: Der Roboter, der Tickets schreibt",
  "body": "Mara hat es satt, von vollen Festplatten durch die Benutzer zu erfahren. „Können die Server nicht selbst Tickets schreiben?“, fragt sie, halb im Scherz. Du nimmst es ernst.\n\nBau ein Skript, das Laufwerk C aller Server prüft und für jeden mit weniger als 15 Prozent freiem Platz ein Ticket mit Priorität 1 erstellt. Und denk an morgen früh: Die Festplatte wird dann immer noch voll sein, und niemand will ein zweites Ticket für denselben Server.",
  "key": "Bevor ein Roboter etwas erstellt, muss er nachsehen, ob er es gestern schon getan hat.",
  "hint": "Lies zuerst die offenen Tickets, und vergleiche den Titel, bevor du ein neues erstellst. Und eine Kleinigkeit: Schreib in einer Zeichenkette ${title}: mit geschweiften Klammern, wenn ein Doppelpunkt folgt, sonst liest PowerShell den Doppelpunkt als Teil des Namens.",
  "goals": [
   "`C:\\Scripts\\disk-robot.ps1` existiert und erstellt ein Ticket für jeden Server mit weniger als 15 Prozent frei auf C: (Titel: `Low disk space on NAME`).",
   "Kein anderer Server bekommt ein Ticket.",
   "Führe es ein zweites Mal aus: Es gibt weiterhin nur ein offenes Ticket pro Server.",
   "Eine geplante Aufgabe `Disk Robot` führt es jeden Tag aus."
  ]
 },
 "s8-sc-standard": {
  "title": "Szenario: So soll es sein",
  "body": "Mara hat es satt, Dienste zu finden, die jemand „nur kurz“ ausgeschaltet hat. Sie hat in `C:\\Scripts\\standard.json` aufgeschrieben, wie es sein soll: für jeden Server die Dienste, die laufen und automatisch starten müssen.\n\nSchreibe `C:\\Scripts\\enforce.ps1`. Es liest die Datei, sieht sich jeden Dienst an und ändert **nur**, was abweicht. Für jede Änderung schreibt es eine Zeile in `C:\\Reports\\enforce.log`, mit dem Server und dem Dienst. Führe es zweimal aus. Beim zweiten Mal gibt es nichts mehr zu tun, und das Protokoll darf nicht wachsen.",
  "key": "Beschreibe, wie es sein soll, vergleiche, und repariere nur den Unterschied.",
  "hint": "Die Namen der Server sind die Eigenschaften des Objekts: `$standard.PSObject.Properties` gibt dir `Name` und `Value`.",
  "goals": [
   "Das Skript liest den Standard aus der Datei. Es enthält keine Dienstnamen.",
   "Auf allen drei Servern laufen die Dienste des Standards und starten automatisch.",
   "Das Protokoll enthält genau die drei Änderungen.",
   "Du hast es mindestens zweimal ausgeführt."
  ]
 },
 "s8-check": {
  "title": "Wissenstest: Automatisierung",
  "q": [
   [
    "Was bedeutet *idempotent* für ein Skript?",
    [
     "Du kannst es noch einmal ausführen, und es ändert nur, was noch nicht stimmt",
     "Es läuft sehr schnell",
     "Es braucht keine Rechte",
     "Es läuft auf jedem System"
    ],
    "Nach einer Unterbrechung startest du es einfach noch einmal."
   ],
   [
    "Was gibt `[CmdletBinding(SupportsShouldProcess)]` deiner Funktion?",
    [
     "Die Parameter `-WhatIf` und `-Confirm`",
     "Administratorrechte",
     "Mehr Tempo",
     "Eine Protokolldatei"
    ],
    "Und die Cmdlets darin gehorchen `-WhatIf` ebenfalls."
   ],
   [
    "Warum schreibst du innerhalb von `try` `-ErrorAction Stop`?",
    [
     "Sonst werden viele Fehler nur ausgegeben, und `catch` läuft nie",
     "Es versteckt den Fehler",
     "Es hält das ganze Skript an",
     "Es ist schneller"
    ],
    "Nur abbrechende Fehler erreichen `catch`."
   ],
   [
    "Unter welchem Konto sollte eine geplante Aufgabe auf einem Server laufen?",
    [
     "Unter `SYSTEM` oder einem verwalteten Dienstkonto, nie unter deinem eigenen",
     "Unter deinem Administratorkonto",
     "Unter dem Gastkonto",
     "Unter dem Konto des letzten Benutzers"
    ],
    "Änderst du dein Kennwort, schlägt eine Aufgabe mit deinem Konto fehl und sperrt dich womöglich aus."
   ],
   [
    "Welche Methode erstellt über eine REST-API etwas Neues?",
    [
     "`POST`",
     "`GET`",
     "`PATCH`",
     "`HEAD`"
    ],
    "GET liest, PATCH ändert, DELETE löscht."
   ],
   [
    "Wo muss ein Modul `Harborpine` liegen, damit PowerShell es findet?",
    [
     "`Documents\\PowerShell\\Modules\\Harborpine\\Harborpine.psm1`",
     "`C:\\Harborpine.psm1`",
     "`C:\\Windows\\Harborpine.ps1`",
     "Auf dem Desktop"
    ],
    "Ordner und Datei tragen denselben Namen, unterhalb eines Ordners aus `$env:PSModulePath`."
   ],
   [
    "Was heißt *idempotent*?",
    [
     "Mehrmals ausgeführt hat dasselbe Ergebnis wie einmal",
     "Es läuft ohne Kennwort",
     "Es läuft nur nachts",
     "Es kann keinen Fehler machen"
    ],
    "Erst schauen, nur handeln, wenn es nötig ist. Dann kannst du es ohne Angst noch einmal starten."
   ],
   [
    "Warum gehört eine Liste von Servern in eine eigene Datei und nicht ins Skript?",
    [
     "Man kann sie ändern, ohne das Programm anzufassen",
     "Weil PowerShell keine Listen speichern kann",
     "Es macht das Skript schneller",
     "Damit niemand sie lesen kann"
    ],
    "Die Zahlen ändern sich, das Programm bleibt."
   ],
   [
    "`$p = @{ Name = 'Spooler' }`. Wie übergibst du diese Tabelle an `Get-Service`?",
    [
     "`Get-Service @p`",
     "`Get-Service $p`",
     "`Get-Service #p`",
     "`Get-Service {p}`"
    ],
    "Definiert mit $, benutzt mit @. Das heißt Splatting."
   ]
  ]
 }
};
