/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s7, de. The fields are explained at fill() in js/i18n.js.
export default {
 "s7-normal": {
  "title": "Was ist normal?",
  "body": "Ein Arzt, der einen Puls von 48 sieht, fragt zuerst: Sind Sie krank, oder laufen Sie Marathon? Die Zahl allein sagt nichts. Zur Auskunft wird sie erst, wenn du weißt, was für diesen Menschen normal ist. Bei Servern ist es genauso. Ein Prozessor bei 70 Prozent kann eine Katastrophe sein oder ein Montag.\n\nDie wichtigste Messung ist also die, die du an einem langweiligen Tag machst, an dem sich niemand beschwert. Sie heißt **Baseline**. Vier Zahlen genügen für den Anfang: Prozessor, freier Arbeitsspeicher, freier Speicherplatz und die Länge der Schlange vor der Festplatte. Schreib sie für jeden Server auf, einmal pro Woche, mit einem Skript, das du in diesem Kapitel schreibst. Sagt dann im März jemand, alles sei so langsam geworden, musst du nicht über Gefühle diskutieren. Du schlägst den November auf.\n\nDann ist da die Kunst der **Alarme**. Ein Anfänger lässt die Überwachung alles melden. Nach einer Woche kommen zweihundert Nachrichten am Tag, und nach zwei Wochen schiebt ein Filter sie alle in einen Ordner, den niemand öffnet. Am Tag des echten Problems liegt die Nachricht darin, Nummer 143, und sie ist richtig. Ein Alarm sollte zwei Bedingungen erfüllen: Jemand muss etwas tun, und es kann nicht warten. Alles andere ist ein Bericht, und Berichte liest man morgens beim Kaffee.\n\nUnd behalte eine Tabelle im Kopf. Ein langsamer Rechner hat immer einen von vier Engpässen: Prozessor, Arbeitsspeicher, Festplatte oder Netzwerk. Der Arbeitsspeicher ist der große Lügner unter ihnen. Ist er voll, lagert Windows ihn auf die Festplatte aus, und dann sieht die **Festplatte** beschäftigt aus, und alle sehen sich die Festplatte an. Prüf zuerst den Arbeitsspeicher, und du ersparst dir ein paar Irrwege."
 },
 "s7-counter": {
  "title": "Fühl allen Servern den Puls",
  "body": "`Get-Counter` liest die Messgeräte ab, die in Windows eingebaut sind. Ein Zähler hat einen Namen wie ein Pfad: `\\Processor(_Total)\\% Processor Time`. Mit `-ComputerName` liest du viele Rechner auf einmal ab, und `-SampleInterval 2 -MaxSamples 5` macht fünf Messungen statt einer. Eine einzelne Messung ist ein Foto von einem Wasserfall.\n\nDie vier, die du brauchst: `\\Processor(_Total)\\% Processor Time` (über 85 für lange Zeit ist zu viel), `\\Memory\\Available MBytes` (unter 10 Prozent des Arbeitsspeichers ist zu wenig), `\\PhysicalDisk(_Total)\\Avg. Disk Queue Length` (mehr als 2 pro Festplatte heißt Warten) und `\\LogicalDisk(C:)\\% Free Space`. Das Ergebnis hat eine Eigenschaft `CounterSamples`, und darin stehen `Path` und `CookedValue`, die Zahl, die schon für dich ausgerechnet ist.",
  "task": "Lies `\\Memory\\Available MBytes` und `\\PhysicalDisk(_Total)\\Avg. Disk Queue Length` von `DC01`, `FS01`, `WEB01` und `PRN01`. Ein Server hat fast keinen freien Arbeitsspeicher und eine beschäftigte Festplatte. Finde den Prozess, der den Arbeitsspeicher verbraucht, und schreibe Server und Prozessnamen in `C:\\Reports\\memory.txt`.",
  "key": "Zuerst der Arbeitsspeicher. Ist er voll, bekommt die Festplatte die Schuld.",
  "linux": "`vmstat 2 5`, `iostat` und `free`, mit einer Grammatik für alle.",
  "anatomy": [
   "wie viel Arbeitsspeicher ist frei",
   "auf diesen Rechnern",
   "hole die Werte heraus",
   "und zeige Rechner und Zahl"
  ]
 },
 "s7-space": {
  "title": "Die Festplatten einer ganzen Firma",
  "body": "Festplatten füllen sich langsam und hören plötzlich auf. Das macht sie zum freundlichsten Problem der Branche: Du siehst es Wochen vorher kommen. Du musst nur hinsehen, und weil niemand jeden Tag hinsieht, tut es ein Skript.\n\nFrag jeden Server nach allen seinen Volumes, und lass PowerShell den Prozentsatz mit einer **berechneten Eigenschaft** ausrechnen: `@{ n = 'FreePct'; e = { ... } }`. `n` ist der Name der neuen Spalte, `e` der Ausdruck, der sie füllt. Prozent und Gigabyte gehören zusammen. Fünf Prozent von 4 TB sind viel Platz, und dreißig Prozent von 40 GB sind fast nichts.",
  "task": "Exportiere Computer, Laufwerksbuchstaben und `FreePct` für die Volumes aller sechs Server nach `C:\\Reports\\disks.csv`, sortiert mit dem vollsten zuerst. Schreibe dann nur die Volumes mit weniger als 15 Prozent frei in `C:\\Reports\\disk-alarm.csv`.",
  "key": "Prozent und Gigabyte zusammen. Eine Zahl allein kann in beide Richtungen lügen.",
  "linux": "`df -h` in einer Schleife, und `awk` für den Prozentsatz.",
  "anatomy": [
   "alle Volumes aller Server",
   "nur die mit einem Buchstaben",
   "wer und welches",
   "und eine neue Spalte: freier Platz in Prozent"
  ]
 },
 "s7-logs": {
  "title": "Sechs Tagebücher, eine Tabelle",
  "body": "Jeder Server schreibt ein Tagebuch, und das meiste darin ist uninteressant. Die Kunst ist, wenig davon zu verlangen, von allen, jeden Morgen: Fehler und Warnungen der letzten 24 Stunden. `-FilterHashtable` mit `Level = 1, 2, 3` und `StartTime` erledigt das auf dem entfernten Rechner, sodass nur die interessanten Zeilen reisen.\n\nDann gruppierst du: `Group-Object PSComputerName, ProviderName, Id`. Eine 1 ist ein Ereignis. Eine 9 ist ein **Muster**, und Muster sind der Grund für diese Übung. Achte besonders auf den Anbieter `disk`. Eine Festplatte, die ihre Vorgänge wiederholt (Ereignis 153), ist noch nicht kaputt. Sie bittet dich, höflich und schriftlich, sie zu ersetzen.",
  "task": "Sammle Fehler und Warnungen des letzten Tages aus den System-Protokollen aller sechs Server, und gruppiere sie. Ein Server hat ein wiederkehrendes Festplattenproblem: Schreibe seinen Namen und das Wort `disk` in `C:\\Reports\\pattern.txt`.",
  "key": "Eins ist ein Ereignis. Neun sind ein Muster.",
  "linux": "`journalctl -p warning --since yesterday`, über SSH, mit `sort | uniq -c`.",
  "anatomy": [
   "auf allen Servern",
   "Fehler und Warnungen des letzten Tages",
   "und keine Klage, wenn es keine gibt",
   "zähle die gleichen zusammen"
  ]
 },
 "s7-reboot": {
  "title": "Warum ist er neu gestartet?",
  "body": "„Der Server ist in der Nacht neu gestartet.“ Das ist eine Tatsache und noch keine Erklärung. Windows hält dafür drei Nummern bereit. **1074** ist ein geordneter Neustart, und die Meldung nennt den Prozess, den Benutzer und den Grund. **6008** sagt, dass das letzte Herunterfahren unerwartet war. **41** (Kernel-Power) sagt, dass der Rechner zurückkam, ohne heruntergefahren worden zu sein: ein Absturz, ein Stromausfall oder ein Finger auf dem Knopf.\n\nDie Suche ist also immer dieselbe: `Id = 1074, 6008, 41`. Findest du eine 1074, gibt es einen verantwortlichen Menschen oder ein Programm, und du kannst fragen. Findest du 41 und 6008, hat es niemand gewollt, und du machst mit der Hardware weiter, mit der Stromversorgung und mit der Datei `C:\\Windows\\MEMORY.DMP`.",
  "task": "Zwei Server sind heute Morgen neu gestartet: `FS01` und `PRN01`. Finde für jeden heraus, warum. Schreibe in `C:\\Reports\\restarts.txt` eine Zeile pro Server, mit der Ereignisnummer und dem Wort `planned` oder `unexpected`.",
  "key": "1074: Jemand wollte es. 41 und 6008: Niemand wollte es.",
  "linux": "`last -x reboot` und `journalctl --list-boots`.",
  "anatomy": [
   "frage das Ereignisprotokoll",
   "nach den drei Nummern eines Neustarts",
   "die letzten fünf davon"
  ]
 },
 "s7-report": {
  "title": "Eine Seite, die jemand liest",
  "body": "Jetzt setzt du alles zu einer Seite für den Morgen zusammen. `ConvertTo-Html` macht aus Objekten eine Tabelle. Mit `-Fragment` macht es nur die Tabelle, sodass du mehrere unter Überschriften setzen kannst, und mit `-PostContent` oder `-Body` baust du die Seite zusammen.\n\nDrei Regeln für einen Bericht, der nach einem Monat noch gelesen wird. **Das Schlechte zuerst**, denn nach zehn Zeilen hören die Leute auf zu lesen. **Nur, woraufhin jemand etwas tun kann.** Und **die Zeit der Erstellung** ganz oben, denn ein Bericht, der während des Ausfalls von heute die grünen Zahlen von gestern zeigt, ist schlimmer als keiner.",
  "task": "Schreibe `C:\\Scripts\\health.ps1`. Es fragt alle sechs Server nach Computername, letzter Startzeit und dem freien Platz von Laufwerk C in Prozent, sortiert nach dem freien Platz mit dem kleinsten zuerst und schreibt `C:\\Reports\\health.html` mit einer Überschrift und dem Datum. Führe es aus.",
  "key": "Schlechte Nachrichten zuerst, nur was zählt, und immer mit der Uhrzeit.",
  "linux": "Es ersetzt die Mail, die `logwatch` jeden Morgen schickt.",
  "anatomy": [
   "eine Seite mit einer Tabelle",
   "eine Überschrift und die Zeit",
   "speichere sie als Datei"
  ]
 },
 "s7-wolf": {
  "title": "Der Alarm, der immer „Wolf!“ rief",
  "body": "Ein Überwachungssystem schickte vierhundert Nachrichten am Tag. *Prozessor über 80 Prozent. Prozessor normal. Prozessor über 80 Prozent.* Nach zwei Wochen hatte jeder im Team eine Regel im Postfach, die diese Nachrichten in einen Ordner schob. Nach zwei Monaten lief die Festplatte des Mailservers voll. Die Nachricht darüber war pünktlich gekommen, drei Tage vorher. Sie lag im Ordner.\n\nEin Alarm ist keine Auskunft. Ein Alarm ist eine Unterbrechung, und er hat einen Preis. Diesen Preis ist er nur wert, wenn jemand etwas **tun** muss, und zwar **jetzt**.\n\nStell zu jedem Alarm drei Fragen. Merkt es ein Mensch? Prozessor bei 90 Prozent: vielleicht niemand. Das Portal braucht acht Sekunden: alle. Kann ich etwas dagegen tun? Und was passiert, wenn ich erst morgen nachsehe? Lautet die Antwort „nichts“, ist es kein Alarm. Es ist eine Zeile in einem Bericht.\n\nGute Alarme werden dort gemessen, wo der Benutzer steht. Frag nicht, ob der Dienst läuft. Frag, ob man etwas bestellen kann. Frag nicht, wie voll die Festplatte ist. Frag, in wie vielen Tagen sie voll ist. 85 Prozent auf einer Festplatte, die im Jahr um ein Prozent wächst, sind Frieden. 60 Prozent auf einer Festplatte, die seit gestern um 20 Prozent voller wurde, sind ein Feuer.\n\nUnd noch eine Regel, die schwerste: Ein Alarm, der dreimal falsch war, wird repariert oder gelöscht. Heute. Sonst bringt er deinem Team bei wegzusehen, und das ist das Einzige, was schlimmer ist als gar kein Alarm."
 },
 "s7-probe": {
  "title": "Klopf dort, wo die Kunden klopfen",
  "body": "Ein Ping sagt dir, dass ein Rechner wach ist. Er sagt nicht, ob dort jemand arbeitet. Deshalb klopfen gute Prüfungen an die Tür, die die Benutzer benutzen: Port 445 für Dateien, 443 für das Portal, 53 für Namen.\n\nSchreib die Prüfungen als **Liste**: eine kleine Tabelle mit einem Namen, einem Rechner und einem Port. Dann arbeitet eine Schleife sie ab. Eine neue Prüfung ist dann eine neue Zeile und kein neues Programm. `-InformationLevel Quiet` macht aus der langen Antwort von `Test-NetConnection` ein `True` oder `False`.\n\nSammle die Ergebnisse als Objekte und nicht als Text. Dann kannst du sie sortieren, filtern und speichern.",
  "task": "Prüfe vier Türen: Dateien (`FS01`, 445), Portal (`WEB01`, 443), Namen (`DC01`, 53) und die Fernverwaltung des Druckservers (`PRN01`, 5985). Speichere die Spalten `Name` und `OK` in `C:\\Reports\\doors.csv`. Finde dann mit `Get-Service` heraus, warum niemand drucken kann, obwohl alle vier Türen offen sind.",
  "key": "Frag nicht, ob der Server wach ist. Frag, ob die Tür aufgeht.",
  "linux": "`nc -z host port`, in einer Schleife über eine Liste.",
  "anatomy": [
   "die Liste",
   "arbeite sie ab",
   "True oder False",
   "ein Objekt für jedes Ergebnis"
  ]
 },
 "s7-trend": {
  "title": "Wie viele Tage bleiben noch?",
  "body": "„44 Prozent voll“ klingt nach einem ruhigen Leben. Ist es das? Das hängt davon ab, wo es vor einer Woche war. Eine Messung ist ein Foto. Zwei Messungen sind eine Richtung.\n\nSpeichere also jeden Tag eine kleine Zahl: das Datum und die belegten Gigabyte. Dann ist die Rechnung leicht. Die Differenz zwischen dem letzten und dem ersten Wert, geteilt durch die Tage dazwischen, ergibt das Wachstum **pro Tag**. Der freie Platz, geteilt durch dieses Wachstum, ergibt die **Tage, die bleiben**.\n\nDiese Zahl ist der beste Satz, den du in eine Besprechung mitbringen kannst. Wegen einer Prozentzahl kauft niemand eine Festplatte. „In zehn Wochen kann niemand mehr etwas speichern“ ist eine andere Sache.",
  "task": "`C:\\Reports\\fs01-used.csv` enthält den belegten Platz von Laufwerk D: von `FS01` für sieben Tage. Das Laufwerk hat 1024 GB. Berechne das Wachstum pro Tag und die Zahl der Tage, die bleiben. Schreibe die Tage als **ganze Zahl** (abgerundet) in `C:\\Reports\\days-left.txt`.",
  "key": "Ein Wert ist ein Foto, zwei sind eine Richtung. Sag es in Tagen.",
  "linux": "Dasselbe mit `awk` oder mit einem Diagramm in Grafana.",
  "anatomy": [
   "die gesammelten Werte",
   "letzter minus erster",
   "pro Tag"
  ]
 },
 "s7-sc-portal": {
  "title": "Szenario: Langsam seit zehn",
  "body": "Der Vertrieb meldet, das Portal sei „seit heute Morgen unglaublich langsam“. Es antwortet, es zeigt keine Fehler, und niemand hat etwas geändert. (Irgendjemand hat immer etwas geändert.)\n\nFinde den Engpass, dann den Prozess, dann den Grund, warum es anfing. Du hast drei Zeugen: die Zähler, die Prozessliste und die Ereignisprotokolle.",
  "key": "Die Linderung ist für die Benutzer. Die Ursache ist für morgen. Schreib beides auf.",
  "hint": "Das Ereignisprotokoll enthält eine Warnung, die sich mit wachsenden Zahlen wiederholt. Das ist die Handschrift eines Speicherlecks. Frag dann das Application-Protokoll, was installiert wurde.",
  "goals": [
   "Miss auf `WEB01`: Prozessor, verfügbaren Arbeitsspeicher und die Warteschlange der Festplatte.",
   "Finde den Prozess, der den Arbeitsspeicher verbraucht, und seit wann er wächst (System-Protokoll).",
   "Verschaffe den Benutzern jetzt Linderung: Starte den Anwendungspool `PortalPool` neu (recycle), sodass nur dieser eine neu beginnt.",
   "Schreibe `C:\\Reports\\portal.txt` mit `Symptom:`, `Cause:`, `Relief:` und `Next:`. Die Ursache enthält, was gestern Abend geändert wurde."
  ]
 },
 "s7-sc-three": {
  "title": "Szenario: Drei Alarme um 05:50",
  "body": "Die Überwachung schickte heute Morgen drei Alarme, alle innerhalb einer Minute: Der Dateiserver ist weg, das Portal ist weg, der Druckserver ist weg. Dein Kollege hat schon begonnen, den Dateiserver zu untersuchen, und fragt nach dem Installationsmedium.\n\nDu legst ihm eine Hand auf den Arm. Drei Rechner fallen nicht zufällig in derselben Minute aus. Was haben sie gemeinsam?",
  "key": "Mehrere Ausfälle in einer Minute haben eine Ursache. Sieh ein Stockwerk tiefer nach.",
  "hint": "Get-VM -ComputerName HV01 zeigt alle virtuellen Maschinen mit ihrem Zustand.",
  "goals": [
   "Zeige, dass `FS01`, `WEB01` und `PRN01` nicht antworten, `HV01` aber schon.",
   "Finde auf dem gemeinsamen Host heraus, was um 05:47 Uhr passiert ist.",
   "Starte die drei virtuellen Maschinen.",
   "Sorge dafür, dass alle produktiven Maschinen beim nächsten Mal von selbst starten (`AutomaticStartAction`).",
   "Schreibe `C:\\Reports\\0550.txt` mit `Cause:`, `Fix:` und `Prevention:`."
  ]
 },
 "s7-sc-green": {
  "title": "Szenario: Alles ist grün",
  "body": "„Das Portal ist seit einer Stunde ausgefallen, und eure Überwachung ist grün!“ Das Skript `C:\\Scripts\\portal-check.ps1` läuft alle fünf Minuten und sagt `Portal OK: True`.\n\nSieh dir an, was es prüft. Bring ihm dann bei, die Frage zu stellen, die ein Kunde stellt: Antwortet `https://portal.harborpine.example`? Die Zeile in `C:\\Reports\\portal-status.txt` soll gleich bleiben: `Portal OK: True` oder `Portal OK: False`. Führe das neue Skript zuerst aus, solange das Portal noch ausgefallen ist, repariere dann das Portal, und führe es noch einmal aus.",
  "key": "Miss, was der Kunde sieht, und teste die Prüfung, solange etwas kaputt ist.",
  "hint": "Ein Server kann auf ein Ping antworten, während seine Website ausgeschaltet ist.",
  "goals": [
   "Das Skript pingt nicht mehr nur. Es fragt die Website.",
   "Das neue Skript hat die Störung gemeldet, solange das Portal ausgefallen war.",
   "Das Portal funktioniert wieder.",
   "Nach der Reparatur steht in der Datei `Portal OK: True`."
  ]
 },
 "s7-check": {
  "title": "Wissenstest: Überwachung",
  "q": [
   [
    "Warum misst du an einem Tag ohne Probleme?",
    [
     "Um zu wissen, was für diesen Rechner normal ist",
     "Weil es schneller geht",
     "Weil die Zähler genauer sind",
     "Für die Lizenz"
    ],
    "Ohne Baseline ist eine Zahl nur eine Zahl."
   ],
   [
    "Die Festplatte eines Servers ist extrem beschäftigt. Was prüfst du, bevor du eine schnellere bestellst?",
    [
     "Den freien Arbeitsspeicher",
     "Die Netzwerkkarte",
     "Den DNS-Server",
     "Das Zertifikat"
    ],
    "Ist der Arbeitsspeicher voll, lagert Windows auf die Festplatte aus, und die Festplatte bekommt die Schuld."
   ],
   [
    "Welches Ereignis sagt, dass jemand oder etwas den Rechner geordnet neu gestartet hat?",
    [
     "`1074`",
     "`41`",
     "`6008`",
     "`4625`"
    ],
    "Es nennt den Prozess, den Benutzer und den Grund."
   ],
   [
    "Drei Server fallen in derselben Minute aus. Was ist die beste erste Frage?",
    [
     "Was haben sie gemeinsam?",
     "Welcher ist der älteste?",
     "Welcher hat die meisten Benutzer?",
     "Wer hat sich als Letzter angemeldet?"
    ],
    "Denselben Host, Switch, dieselbe Stromversorgung oder denselben Speicher."
   ],
   [
    "Welche Nachricht verdient nachts einen Alarm?",
    [
     "Eine, auf die hin jemand etwas tun muss und die nicht warten kann",
     "Jede Warnung",
     "Jeder Neustart",
     "Jede erfolgreiche Sicherung"
    ],
    "Alles andere ist ein Bericht für den Morgen."
   ],
   [
    "Eine Webanwendung wächst stündlich um 2 GB Arbeitsspeicher. Den Pool neu zu starten hilft. Was fehlt noch?",
    [
     "Die Ursache: herausfinden, was geändert wurde, und es beheben",
     "Nichts, es funktioniert",
     "Mehr Arbeitsspeicher",
     "Ein neuer Server"
    ],
    "Linderung ist keine Reparatur. In fünf Stunden ist es wieder da."
   ],
   [
    "Ein Server antwortet auf ein Ping, aber niemand kann etwas bestellen. Was sollte die Prüfung fragen?",
    [
     "Ob die Website antwortet",
     "Ob das Ping schneller als 1 ms ist",
     "Ob der Server eingeschaltet ist",
     "Ob der Lüfter läuft"
    ],
    "Miss, was der Kunde sieht."
   ],
   [
    "Auf einer Festplatte waren vor einer Woche 400 GB belegt, heute sind es 470 GB. Sie fasst 1000. Was meldest du?",
    [
     "Sie ist in etwa 53 Tagen voll",
     "Sie ist zu 47 Prozent voll, also ist alles in Ordnung",
     "Sie ist kaputt",
     "Nichts"
    ],
    "70 GB in sieben Tagen sind 10 GB pro Tag. 530 GB sind noch übrig."
   ],
   [
    "Ein Alarm war diese Woche dreimal falsch. Was tust du?",
    [
     "Ihn heute reparieren oder entfernen",
     "Ihn in einen Ordner verschieben",
     "Sich daran gewöhnen",
     "Ihn lauter machen"
    ],
    "Falsche Alarme bringen einem Team bei wegzusehen."
   ]
  ]
 }
};
