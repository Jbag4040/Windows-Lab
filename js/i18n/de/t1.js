/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t1, de. The fields are explained at fill() in js/i18n.js.
export default {
 "r-welcome": {
  "title": "Willkommen: eine andere Art von Gespräch",
  "body": "An einem Dienstag um 02:40 Uhr druckt ein Lager in einer anderen Stadt keine Versandetiketten mehr. Die Lastwagen fahren um fünf. Niemand dort kann dir ein Einstellungsfenster öffnen, denn dort ist niemand wach. Du hast ein schwarzes Rechteck, einen blinkenden Cursor und ein Netzwerkkabel, das 300 Kilometer entfernt endet. Auf diesen Moment bereitet dich dieser Kurs vor.\n\nWindows ist für seine Fenster berühmt, deshalb überrascht es viele, dass die ernsthafte Arbeit ohne sie stattfindet. Jedes große Windows-Netzwerk wird mit Text betrieben: eine Zeile, die fünfzig Computern dieselbe Frage stellt, eine Zeile, die einen Dienst in einem Gebäude neu startet, das du nie gesehen hast. Die Maus ist hervorragend, um etwas einmal zu tun. Mit der Tastatur tust du es hundertmal, genau gleich, und kannst hinterher beweisen, was du getan hast.\n\nEs gibt zwei Sprachen zu lernen, und zwischen ihnen liegt eine Generation. Die **Eingabeaufforderung** (Command Prompt) geht auf das Jahr 1981 und den ersten IBM-PC zurück. Sie reicht einfachen Text herum, sie ist wortkarg, und sie ist auf jedem Windows-Rechner, der dir je begegnen wird. **PowerShell** kam 2006, weil ihrem Erfinder Jeffrey Snover etwas aufgefallen war: Unix hält seine Konfiguration in Textdateien, also können Textwerkzeuge sie verwalten, aber Windows hält seine in Objekten hinter Programmierschnittstellen, und dort rutschen Textwerkzeuge einfach ab. Also baute er eine Shell, die stattdessen Objekte weiterreicht. Du lernst zuerst die alte, weil sie klein ist, und siehst dann genau, was die neue besser macht.\n\nDu wirst einen Befehl eintippen, er wird scheitern, und du wirst die Fehlermeldung lesen. Das ist kein Zeichen dafür, dass du schlecht darin bist. Fehlermeldungen in Ruhe zu lesen, das ist der Beruf. Die Computer in diesem Labor sind simuliert, also kostet nichts, was du hier kaputt machst, irgendjemanden einen Lastwagen.\n\n## So funktioniert das Labor\n\n- **Lesetexte** wie dieser erklären, warum die Dinge so sind, wie sie sind. Sie halten dich nie auf.\n- **Lektionen** lehren einen Gedanken und lassen dich ihn dann anwenden. Das Labor schaut auf den Zustand des Rechners und darauf, was du ausgeführt hast, nicht auf deine genaue Schreibweise. Jeder richtige Weg zählt also.\n- **Szenarien** geben dir eine Beschwerde und kein Rezept. Sie fühlen sich an wie der Beruf.\n- **Wissenstests** schließen jedes Kapitel ab. Du brauchst 80 Prozent, jede Antwort wird erklärt, und du kannst sie so oft wiederholen, wie du willst.\n- **Hinweise** kommen in drei Schritten: eine Richtung, die Werkzeuge und dann die vollständigen Befehle. Sie kosten nichts.\n- Das **Handbuch** oben auf der Seite ist dein Nachschlagewerk. Es enthält den Plan des Netzwerks, die Befehle in allen drei Dialekten (Eingabeaufforderung, PowerShell, Linux) und alle Kernideen, die du gesammelt hast."
 },
 "r-company": {
  "title": "Das ist Harborpine: das Netzwerk, um das du dich kümmerst",
  "body": "Das Gedächtnis mag Orte und Menschen, deshalb bekommst du in diesem Kurs beides. Auf der ganzen Reise arbeitest du bei **Harborpine**, einer kleinen Spedition, und bist dort neu in der Netzwerktechnik. Deine Mentorin ist **Mara Lindqvist**, eine erfahrene Netzwerkingenieurin mit zwei Regeln. Regel eins: Schau hin, bevor du tippst. Regel zwei: Schreib auf, was du geändert hast.\n\n## Die Orte\n\n- Die **Zentrale** hat Server im Netzwerk `10.20.0.0/24` und Arbeitsplatzrechner in `10.20.10.0/24`.\n- **Filiale 2** ist ein Lager in `10.22.10.0/24`, mit der Zentrale durch eine einzige Mietleitung verbunden. Wenn diese Leitung ausfällt, ist das Lager eine Insel.\n\n## Die Rechner, denen du begegnen wirst\n\n- `WS-014` ist dein Arbeitsplatz. In Teil 1 verbringst du hier die meiste Zeit.\n- `DC01` und `DC02` sind die Domänencontroller. Sie kennen jedes Konto, und sie beantworten die DNS-Fragen. DC01 verteilt außerdem IP-Adressen.\n- `FS01` bewahrt die gemeinsamen Dateien auf, `WEB01` das Intranet und das Kundenportal, `PRN01` die Drucker.\n- `HV01` ist der physische Host, auf dem die meisten dieser Server als virtuelle Maschinen leben.\n- `BR2-WS07` ist ein Computer im Lager, `PRT-BR2` sein Etikettendrucker und `SW-BR2` der Switch, an dem beide hängen.\n- `ADM01` ist der Rechner, von dem aus die Administratoren arbeiten. Er wartet in Teil 2 auf dich.\n\nSieh dir die Adressen einen Moment an. Die zweite Zahl ist das Gebäude (20 oder 22), und die dritte ist der Zweck (0 für Server, 10 für Menschen). Mara hat das mit Absicht so gemacht. Wenn du um drei Uhr nachts `10.22.10.60` in einem Protokoll siehst, weißt du schon, dass es etwas im Lager ist. Ein guter Adressplan ist Dokumentation, die in jedem Paket mitreist."
 },
 "r-letters": {
  "title": "Warum deine Festplatte C heißt",
  "body": "Deine Festplatte heißt C, weil es früher ein A und ein B gab. Die ersten PCs hatten gar keine Festplatte. Sie hatten ein oder zwei Diskettenlaufwerke, und das System nannte sie A und B. Als Festplatten bezahlbar wurden, war der nächste freie Buchstabe das C, und vier Jahrzehnte später fängt ein Computer, auf dessen Kontinent es kein einziges Diskettenlaufwerk mehr gibt, immer noch bei drei an zu zählen.\n\nAuch der umgekehrte Schrägstrich hat eine Geschichte. Die erste Version von DOS hatte keine Ordner, und sie benutzte den normalen Schrägstrich schon für Optionen, wie in `dir /w`. Als 1983 mit DOS 2.0 die Ordner kamen, war das naheliegende Zeichen vergeben, und so lehnen sich Windows-Pfade in die andere Richtung: `C:\\Users\\Public`. Optionen verwenden weiterhin den normalen Schrägstrich. Wenn du das weißt, sind die beiden keine Falle mehr: **Der umgekehrte Schrägstrich geht einen Pfad hinunter, der normale bittet um eine Option.**\n\nEin Windows-Rechner ist also kein Baum, sondern ein kleiner Wald. Jeder Laufwerksbuchstabe hat seine eigene Wurzel, geschrieben als `C:\\`, und darunter seine eigenen Ordner. In jedem Moment stehst du in genau einem dieser Ordner, und der Prompt sagt dir, in welchem. `C:\\Users\\{user}>` ist keine Verzierung. Es ist die Antwort auf die Frage, die die meisten Unfälle verursacht: Wo wird dieser Befehl seine Arbeit tun?\n\nNoch ein Unterschied, falls du von Linux kommst: Namen behalten unter Windows ihre Großbuchstaben, aber niemand vergleicht sie. `Notes.txt` und `NOTES.TXT` sind dieselbe Datei. Es ist höflich von Windows, darüber nicht zu streiten."
 },
 "t1-where": {
  "title": "Wo bin ich?",
  "body": "Der Text links von deinem Cursor ist der **Prompt**, und er zeigt immer den Ordner, in dem du stehst. Dieser Ordner heißt **aktuelles Verzeichnis**. Wenn du einem Befehl nur einen Dateinamen gibst, sucht er hier und nirgendwo sonst.\n\nDer Befehl `dir` listet auf, was im aktuellen Verzeichnis ist. Jede Zeile zeigt das Datum der letzten Änderung, das Wort `<DIR>` oder eine Größe in Bytes, und den Namen. Am Ende siehst du, wie viel Platz frei ist. Wenn du nur die Namen willst und sonst nichts, füge die Option `/b` hinzu, für „bare“ (nackt). `cd` allein gibt das aktuelle Verzeichnis aus, und das ist in Skripten nützlich, wo niemand einen Prompt sieht.",
  "anatomy": [
   "liste den Inhalt auf",
   "von diesem Ordner (weglassen für den aktuellen)",
   "bare, nackt: nur die Namen"
  ],
  "linux": "`dir` ist `ls`, und `cd` allein ist `pwd`. Unter Linux bringt dich `cd` allein nach Hause; hier sagt es dir nur, wo du bist.",
  "key": "Der Prompt ist dein Standort. Lies ihn vor jedem Befehl, der etwas ändert.",
  "task": "Liste deinen aktuellen Ordner mit `dir` auf. Liste dann den Ordner `C:\\Logs` auf, und dann noch einmal nur mit den Namen."
 },
 "t1-move": {
  "title": "Sich bewegen",
  "body": "`cd` mit einem Pfad dahinter bringt dich woandershin. Ein Pfad, der mit einem Laufwerk oder einem umgekehrten Schrägstrich beginnt, ist **absolut**: Er meint denselben Ort, egal wo du stehst. Alles andere ist **relativ** und beginnt beim aktuellen Verzeichnis. Zwei Punkte bedeuten immer eine Ebene nach oben, also verlässt `cd ..` einen Ordner und `cd ..\\..` zwei.\n\nLange Namen tippt man selten ganz aus. Drücke nach den ersten Buchstaben **Tab**, und die Shell vervollständigt den Namen; drücke noch einmal für den nächsten Treffer. Das ist nicht nur schneller. Wenn Tab nichts findet, gibt es den Ordner nicht, und das weißt du, bevor du irgendetwas ausgeführt hast. Namen mit Leerzeichen brauchen Anführungszeichen, wie in `cd \"C:\\Program Files\"`. Um mit dem Ordner auch das Laufwerk zu wechseln, nimm `cd /d D:\\Data`.",
  "linux": "Dieselben Ideen mit anderen Schrägstrichen. `cd ~` funktioniert in der Eingabeaufforderung nicht; nimm `cd %USERPROFILE%`.",
  "key": "Tab ist eine Frage an die Festplatte: Gibt es das?",
  "task": "Geh in `Documents`, dann in `Reports`, und liste den Ordner auf. Geh mit einem einzigen Befehl zwei Ebenen nach oben. Geh zum Schluss nach `C:\\Program Files`, mit Anführungszeichen."
 },
 "t1-create": {
  "title": "Ordner und Dateien anlegen",
  "body": "`mkdir` (oder `md`) legt einen Ordner an, und zwar den ganzen Pfad, wenn Teile davon fehlen. `md C:\\Work\\2026\\Q4` macht also drei Ordner auf einmal.\n\nEs gibt keinen Befehl, der „neue Datei“ bedeutet. Stattdessen schickst du die Ausgabe eines Befehls in eine Datei. Das macht das Zeichen `>`: `echo Ticket 4102 > note.txt` schreibt eine Zeile in eine neue Datei. Wenn die Datei schon existiert, **ersetzt `>` alles darin, ohne zu fragen**. Zwei davon, `>>`, hängen stattdessen hinten an. `type` zeigt eine Datei auf dem Bildschirm. Gewöhne dir an, `>>` zu tippen, wenn du ein Protokoll führst, und zweimal hinzusehen, wenn du ein einzelnes `>` siehst.",
  "anatomy": [
   "gib diesen Text aus",
   "der Text",
   "aber hänge ihn ans Ende von",
   "dieser Datei"
  ],
  "linux": "Dieselben Operatoren wie in Bash. `type` ist `cat`, und `md` verhält sich wie `mkdir -p`.",
  "key": "Ein Pfeil ersetzt, zwei Pfeile hängen an.",
  "task": "Lege den Ordner `C:\\Work\\Tickets` an. Erstelle darin die Datei `4102.txt` mit einer Zeile Text, füge eine zweite Zeile hinzu, und zeige die Datei mit `type`."
 },
 "t1-copy": {
  "title": "Kopieren, verschieben, umbenennen, löschen",
  "body": "Vier Befehle erledigen die Hausarbeit. `copy` macht eine zweite Datei und lässt die erste in Ruhe. `move` bringt die Datei woandershin. `ren` gibt ihr am selben Ort einen neuen Namen. `del` löscht sie.\n\nDieser letzte verdient eine Pause. Im Datei-Explorer landet eine gelöschte Datei im Papierkorb. **Auf der Befehlszeile gibt es keinen Papierkorb.** `del` ist endgültig, es fragt nicht, und es gratuliert dir auch nicht. Profis kopieren deshalb, bevor sie ändern, und benennen um, bevor sie löschen: Eine Datei namens `config.old` hat mehr Karrieren gerettet als jedes Zertifikat. Wenn du wirklich löschst, lass vorher `dir` mit demselben Muster laufen. Was `dir` zeigt, das nimmt `del` mit.",
  "linux": "`copy` ist `cp`, `move` und `ren` sind beide `mv`, `del` ist `rm`. Ordner entfernt man mit `rmdir /s`, das ist `rm -r`.",
  "key": "Vor del kommt dir, mit denselben Worten.",
  "task": "Du bist in `Documents\\Reports`. Kopiere `shipments-oct.txt` unter dem neuen Namen `shipments-oct.bak`, benenne `budget-draft.txt` in `budget-old.txt` um, und lösche `shipments-sep.txt`."
 },
 "r-star": {
  "title": "Der Stern, das Fragezeichen und ein sehr schlechter Nachmittag",
  "body": "1981 musste jemand entscheiden, wie man „alle“ sagt, und wählte ein Sternchen. `*.log` bedeutet jeden Namen, der auf .log endet. `report-?.txt` bedeutet genau ein Zeichen an der Stelle des Fragezeichens. Das ist die ganze Mustersprache, und sie reicht für den größten Teil eines Berufslebens.\n\nDie Gefahr ist, dass ein Muster ein Versprechen über Dateien ist, die du nicht angesehen hast. Jeder erfahrene Administrator hat eine Geschichte, die mit einem Stern beginnt. Die übliche Fassung geht so: Jemand will `C:\\Temp\\Export` aufräumen, das `cd` scheitert an einem Tippfehler, niemand liest den Prompt, und `del *.*` tut treu seine Arbeit in dem Ordner, in dem die Person immer noch stand.\n\nAchte darauf, was schiefging. Nicht der Stern. Der Stern tat genau, was er sagt. Schief ging, dass zwei Befehle voneinander abhingen und nur der zweite beobachtet wurde. Es gibt drei billige Schutzmaßnahmen, und zusammen kosten sie etwa vier Sekunden:\n\n- Nenne im gefährlichen Befehl den ganzen Pfad: `del C:\\Temp\\Export\\*.tmp`. Dann ist es egal, wo du stehst.\n- Lass vorher `dir` mit demselben Muster laufen, und lies die Anzahl am Ende.\n- Verbinde abhängige Befehle mit `&&`. In `cd C:\\Temp\\Export && del *.tmp` läuft die zweite Hälfte nur, wenn die erste geklappt hat.\n\nPowerShell brachte später eine bessere Antwort mit, einen Schalter namens `-WhatIf`, der den Schaden beschreibt, ohne ihn anzurichten. Du lernst ihn im nächsten Kapitel kennen. Bis dahin ist `dir` deine Generalprobe."
 },
 "t1-wild": {
  "title": "Viele Dateien auf einmal",
  "body": "`*` steht für beliebig viele Zeichen und `?` für genau eines. `dir *.tmp` listet jede temporäre Datei hier auf, und `del *.tmp` entfernt sie. Mit der Option `/s` geht `dir` durch alle Ordner darunter, also findet `dir C:\\ /s /b *.log` jede Protokolldatei auf der Festplatte.\n\nJeder Befehl erklärt sich selbst. Hänge `/?` an, und du bekommst die Optionen mit je einer Zeile: `dir /?`, `copy /?`, `shutdown /?`. Du musst keine Optionen auswendig lernen, und niemand tut es. Merken musst du dir nur, dass die Antwort zwei Zeichen entfernt ist.",
  "linux": "In Bash löst die Shell `*` auf, bevor der Befehl es sieht. In der Eingabeaufforderung macht das jedes Programm selbst, und deshalb verstehen ein paar alte Werkzeuge keine Sterne.",
  "key": "Lerne nie Optionen auswendig. Lerne stattdessen /? auswendig.",
  "task": "Lies `dir /?`. Finde jede `.log`-Datei unterhalb von `C:\\Logs`, auch in den Unterordnern. Lösche dann alle `.tmp`-Dateien in deinem Ordner `Downloads`, und sonst nichts."
 },
 "t1-pipe": {
  "title": "Filter und Pipes",
  "body": "Der senkrechte Strich `|` ist eine **Pipe**. Er nimmt, was der linke Befehl ausgibt, und reicht es dem rechten. So werden aus kleinen Werkzeugen genaue Fragen.\n\n`findstr` behält nur die Zeilen, die einen Text enthalten: `findstr ERROR app.log`. Nützliche Optionen sind `/i` (Groß- und Kleinschreibung ignorieren), `/n` (Zeilennummern zeigen) und `/v` (die Zeilen behalten, die **nicht** passen). `find /c \"ERROR\"` zählt nur, und es besteht auf den Anführungszeichen. `sort` sortiert, und `more` zeigt eine lange Ausgabe Seite für Seite. So holt `ipconfig /all | findstr DNS` die Zeilen über DNS aus drei Bildschirmen Text heraus.",
  "anatomy": [
   "gib das Protokoll aus",
   "und reiche den Text weiter an",
   "einen Zähler für die Zeilen, die ERROR enthalten"
  ],
  "linux": "`findstr` ist `grep`, `find /c` ist `grep -c`, und `more` ist `more`. Verwechsle `find` hier nicht mit dem `find`, das du kennst: Dieses sucht Text, keine Dateien.",
  "key": "Eine Pipe macht aus einer Wand aus Text eine Antwort.",
  "task": "Zeige in `C:\\Logs` die Zeilen von `app.log` mit `ERROR` und ihren Zeilennummern. Zähle sie dann mit einer Pipe, und speichere nur die Zeilen mit `WARN` in `C:\\Logs\\warnings.txt`."
 },
 "t1-vars": {
  "title": "Die Umgebung: %Variablen%",
  "body": "Windows hält für jedes Programm einen kleinen Satz benannter Werte bereit, die **Umgebungsvariablen**. In der Eingabeaufforderung liest du eine, indem du Prozentzeichen um den Namen setzt: `echo %USERNAME%`, `echo %COMPUTERNAME%`. `set` listet alle auf. Sie machen Befehle übertragbar, denn `cd %USERPROFILE%` funktioniert für jeden Benutzer auf jedem Rechner.\n\nDie wichtigste ist `PATH`. Wenn du `ping` tippst, geht Windows durch die Ordner in `PATH`, bis es ein Programm mit diesem Namen findet. Wenn es ein Werkzeug gibt, es aber „nicht erkannt“ wird, steht sein Ordner wahrscheinlich nicht in der Liste. `where ping` zeigt, welche Datei laufen würde. Variablen, die du mit `set NAME=value` anlegst, leben nur in diesem Fenster. `setx` speichert sie für künftige Fenster, aber nicht für das, in dem du gerade bist, und das verwirrt jeden genau einmal.",
  "linux": "`%NAME%` ist `$NAME`, `set` ist `env`, `where` ist `which`, und `setx` ist eine Zeile in `~/.bashrc`.",
  "key": "Nicht erkannt? Frag PATH, bevor du irgendetwas neu installierst.",
  "task": "Gib deinen Benutzernamen und den Namen des Computers mit `echo` aus. Finde mit `where` heraus, wo `ping` liegt. Setze dann eine Variable `SITE` auf `HQ`, und gib sie aus."
 },
 "t1-sc-lost": {
  "title": "Szenario: Der verlorene Bericht",
  "body": "Daniel aus der Finanzabteilung ruft an. Letzte Woche hat er eine Datei mit dem Wort `invoice` im Namen gespeichert, „irgendwo unter C:\\Data“, und jetzt findet er sie nicht. Er braucht sie in einem Ordner, den er sich merken kann, und er braucht sie vor seiner Besprechung.\n\nDu hast eine Tatsache, einen Teil eines Namens, und eine Festplatte voller Ordner. Das reicht.",
  "goals": [
   "Finde die Datei unterhalb von `C:\\Data` über einen Teil ihres Namens.",
   "Lege den Ordner `C:\\Data\\For-Daniel` an, und kopiere die Datei hinein.",
   "Lass das Original, wo es war.",
   "Zeige den Inhalt der Kopie, damit du ihn am Telefon bestätigen kannst."
  ],
  "hint": "Ein Stern auf beiden Seiten eines Wortes findet es überall in einem Namen, und eine Option von dir schaut in jeden Unterordner.",
  "key": "Du musst nicht wissen, wo eine Datei ist. Du musst eine wahre Sache über sie wissen."
 },
 "t1-sc-evidence": {
  "title": "Szenario: Wer klopft da ständig an?",
  "body": "Mara legt dir eine Datei hin: `C:\\Logs\\web-access.log`. Jede Zeile hat ein Datum, eine Uhrzeit, die Adresse des Besuchers, die Seite und einen Statuscode. Der Code 401 bedeutet, dass jemand eine geschützte Seite öffnen wollte und abgewiesen wurde.\n\n„Einer dieser Besucher ist nicht von hier“, sagt sie. „Unsere eigenen Adressen beginnen mit 10. Finde heraus, wer es ist, leg die Beweise in eine Datei, und sag mir, wie oft er da war. In einer Datei, bitte. Was man mir auf dem Flur erzählt, vergesse ich.“",
  "goals": [
   "Speichere jede Zeile des verdächtigen Besuchers (der mit den 401-Fehlern) in `C:\\Logs\\evidence.txt`.",
   "Erstelle `C:\\Logs\\summary.txt`. Der Text muss die Adresse und die Anzahl der Anfragen enthalten.",
   "Ändere das ursprüngliche Protokoll nicht."
  ],
  "hint": "Such zuerst nach dem Code 401. Vergiss dann den Code, und such nach der Adresse, die du gefunden hast.",
  "key": "Folge der Adresse, nicht dem Fehler. Der Fehler hat dich nur darauf gebracht."
 },
 "t1-check": {
  "title": "Wissenstest: Erste Begegnung",
  "q": [
   [
    "Dein Prompt zeigt `C:\\Windows>`, und du tippst `del *.log`. Was passiert?",
    [
     "Alle .log-Dateien in `C:\\Windows` werden sofort gelöscht",
     "Windows fragt bei jeder Datei nach",
     "Die Dateien wandern in den Papierkorb",
     "Nichts, denn der Befehl braucht einen vollständigen Pfad"
    ],
    "Ein Muster ohne Pfad wirkt im aktuellen Verzeichnis, und die Befehlszeile hat keinen Papierkorb. Darum liest man zuerst den Prompt."
   ],
   [
    "Was ist der Unterschied zwischen `>` und `>>`?",
    [
     "`>` ersetzt die Datei, `>>` hängt hinten an",
     "`>` hängt hinten an, `>>` ersetzt die Datei",
     "`>` schreibt in eine Datei, `>>` schreibt auf den Bildschirm",
     "Es gibt keinen, beide fügen der Datei etwas hinzu"
    ],
    "Ein Pfeil ersetzt, ohne zu fragen, zwei Pfeile hängen an. Für Protokolle und Notizen willst du fast immer zwei."
   ],
   [
    "Welcher Befehl findet jede `.cfg`-Datei irgendwo unterhalb von `C:\\App`?",
    [
     "`dir /s /b C:\\App\\*.cfg`",
     "`dir C:\\App\\*.cfg`",
     "`cd C:\\App *.cfg`",
     "`findstr .cfg C:\\App`"
    ],
    "`/s` geht durch alle Unterordner. Ohne das schaut `dir` nur in den Ordner selbst. `findstr` schaut in die Dateien hinein, nicht auf ihre Namen."
   ],
   [
    "Ein Werkzeug ist installiert, aber Windows sagt, es werde „nicht erkannt“. Was prüfst du zuerst?",
    [
     "Ob sein Ordner in der Variablen `PATH` steht",
     "Ob das Dateisystem beschädigt ist",
     "Ob du mit der Domäne verbunden bist",
     "Ob das Werkzeug ein Virus ist"
    ],
    "Windows sucht nur in den Ordnern, die in `PATH` stehen. Sonst musst du den vollständigen Pfad zum Programm tippen."
   ],
   [
    "Was macht `ipconfig /all | findstr DNS`?",
    [
     "Es zeigt nur die Zeilen der Ausgabe, die DNS enthalten",
     "Es ändert den DNS-Server",
     "Es sucht nach einer Datei namens DNS",
     "Es speichert die Ausgabe in einer Datei namens DNS"
    ],
    "Die Pipe reicht die Ausgabe von `ipconfig` an `findstr` weiter, und das behält nur die passenden Zeilen."
   ],
   [
    "Welche Art, einen Ordner aufzuräumen, ist die sicherste?",
    [
     "`dir C:\\Temp\\*.tmp`, die Liste lesen, dann `del C:\\Temp\\*.tmp`",
     "`cd C:\\Temp` und dann `del *.*`",
     "`del C:\\Temp\\*.* /q`",
     "`rmdir /s C:\\Temp`"
    ],
    "Mit dem vollständigen Pfad ist dein Standort egal, und `dir` mit demselben Muster ist eine Generalprobe."
   ],
   [
    "In der Ausgabe von `dir` fehlt eine Datei, aber das Programm, das sie benutzt, läuft noch. Was versuchst du zuerst?",
    [
     "`dir /a`, denn die Datei könnte versteckt sein",
     "`del /f`, denn die Datei ist beschädigt",
     "`chkdsk`, denn die Festplatte ist beschädigt",
     "`ver`, denn Windows könnte zu alt sein"
    ],
    "Ein einfaches dir listet versteckte Dateien nicht auf. Der Schalter /a zeigt alles."
   ],
   [
    "Du willst mit `findstr` die Wortgruppe *access denied* finden. Was ist richtig?",
    [
     "`findstr /c:\"access denied\" app.log`",
     "`findstr \"access denied\" app.log`",
     "`findstr access denied app.log`",
     "`findstr /v \"access denied\" app.log`"
    ],
    "Ohne /c: trennt das Leerzeichen zwei Wörter, und es werden Zeilen mit einem von beiden gefunden."
   ],
   [
    "Was macht `ping -n 1 FS01 >nul && echo OK`?",
    [
     "Es gibt `OK` nur aus, wenn der Ping erfolgreich war",
     "Es gibt immer `OK` aus",
     "Es gibt `OK` nur aus, wenn der Ping gescheitert ist",
     "Es pingt zweimal und gibt dann `OK` aus"
    ],
    "&& führt den zweiten Befehl nur aus, wenn der erste mit null geendet hat."
   ],
   [
    "Was ist `%~nf` in einer `for`-Schleife?",
    [
     "Der Name der Datei ohne ihre Endung",
     "Die Anzahl der Dateien",
     "Die Größe der Datei",
     "Die nächste Datei"
    ],
    "n steht für den Namen, x für die Endung, z für die Größe und dp für Laufwerk und Pfad."
   ]
  ]
 },
 "r-prompt": {
  "title": "Ein Fenster, das nicht sterben wollte",
  "body": "1981 zeigte der erste IBM-PC seinem Besitzer einen Buchstaben, ein Zeichen und einen kleinen blinkenden Strich. `A>`. Es gab kein Bild, kein Menü und keinen Knopf. Es gab eine Maschine, die sehr geduldig auf einen Satz wartete.\n\nAlle erwarteten, dass das einmal aufhört. 1995 legte Windows ein grünes Bild und einen Knopf darüber, und das schwarze Fenster wurde zu dem Ding, in dem alte Leute und Hacker saßen. Im Film ist es das immer noch. In den Büros geschah etwas anderes. Die Zahl der Computer wuchs, und mit ihr die Zahl der Male, die jemand dasselbe zweihundertmal tun musste. Ein Bild mit einem Knopf ist beim ersten Mal wunderbar. Beim zweihundertsten Mal wird es nicht besser.\n\nAlso kam das Fenster zurück, und diesmal von der anderen Seite. 2006 veröffentlichte Microsoft **PowerShell**, und die Entwickler mussten zuerst die eigene Firma überzeugen, denn Windows war dafür berühmt, so etwas nicht zu brauchen. Drei Jahre später gehörte es zu jedem Windows. Heute veröffentlicht Microsoft Server, die gar keinen Desktop haben. Man verwaltet sie mit Text, oder man verwaltet sie nicht.\n\nDu wirst beide Generationen lernen. Die alte, **cmd**, weil sie dir in jeder Firma begegnet, in Batchdateien, die niemand anzufassen wagt, und in der Wiederherstellungsumgebung, wenn sonst nichts mehr startet. Und die neue, weil sie die Sprache ist, in der die Arbeit getan wird.\n\nEs gibt einen zweiten Grund, und er ist der bessere. Einen Befehl kann man aufschreiben. Man kann ihn einer Kollegin schicken, ihn lesen, bevor er läuft, ihn morgen wiederholen und in einen Bericht setzen. „Ich habe auf irgendetwas geklickt, und dann ging es“ kann nichts davon. Die Befehlszeile ist nicht für Leute, die es gern schwierig haben. Sie ist für Leute, die hinterher wissen wollen, was sie getan haben."
 },
 "t1-hidden": {
  "title": "Was dir dir nicht verrät",
  "body": "`dir` ist ehrlich, aber nicht vollständig. Dateien können kleine Markierungen tragen, die **Attribute**. Zwei davon gehen dich etwas an: `H` für versteckt (hidden) und `R` für schreibgeschützt (read-only). Eine versteckte Datei ist noch da, sie lässt sich noch öffnen, und `dir` erwähnt sie einfach nicht. Windows versteckt so seine eigenen empfindlichen Teile, und manche Schadsoftware macht es genauso, aus einem anderen Grund.\n\n`dir /a` zeigt alles, egal welche Attribute es hat, und `dir /a:h` zeigt nur das Versteckte. `attrib` ohne etwas dahinter listet die Markierungen der Dateien in einem Ordner auf. Mit einem Plus oder Minus setzt oder entfernt es sie: `attrib -h file.txt` holt eine Datei zurück ans Licht.",
  "anatomy": [
   "liste nur die versteckten Dateien auf",
   "zeige oder ändere die Markierungen",
   "nimm die Markierung „versteckt“ weg",
   "von dieser Datei"
  ],
  "linux": "Linux versteckt eine Datei durch einen Punkt am Anfang des Namens, und `ls -a` zeigt sie. Hier ist es eine Eigenschaft, und der Name bleibt, wie er war.",
  "key": "Wenn eine Datei weg ist, frag mit dir /a, bevor du nach dem Backup fragst.",
  "task": "Tomas vermisst den Routenplan in `C:\\Data\\Shipments`. Finde dort die versteckte Datei, und entferne die Markierung, damit alle sie wieder sehen können."
 },
 "t1-search": {
  "title": "In welcher dieser Dateien steht es?",
  "body": "In der letzten Lektion über Filter hat `findstr` eine einzige Datei gelesen. Richtig nützlich wird es, wenn du nicht weißt, welche Datei es ist. `/s` durchsucht alle Unterordner, `/i` ignoriert den Unterschied zwischen großen und kleinen Buchstaben, und `/m` gibt nur die **Namen** der Dateien aus, die etwas enthalten, einen pro Zeile.\n\nEine Wortgruppe mit Leerzeichen braucht `/c:`, denn `findstr \"access denied\"` sucht nach Zeilen mit *access* **oder** *denied*. Diese kleine Falle hat viele Leute einen Nachmittag gekostet. Und mit `/r` wird der Text zu einem Muster: `\"06:4[0-9]\"` findet alles zwischen 06:40 und 06:49.",
  "anatomy": [
   "suche in Dateien",
   "Unterordner, egal ob groß oder klein, nur Dateinamen",
   "genau diese Wortgruppe",
   "in allen Protokolldateien von hier abwärts"
  ],
  "linux": "`grep -ril \"access denied\" /var/log`. Die Optionen haben andere Buchstaben und dieselben Ideen.",
  "key": "Eine Wortgruppe mit Leerzeichen braucht /c:. Ohne das suchst du nach einem der beiden Wörter.",
  "task": "Finde alle `.log`-Dateien unterhalb von `C:\\Logs`, die die Wortgruppe `access denied` enthalten, und speichere die Liste ihrer Namen in `C:\\Logs\\denied.txt`. Es sind drei. Zeige dann alle Zeilen von `C:\\Logs\\app.log` aus den Minuten 06:40 bis 06:49."
 },
 "t1-chain": {
  "title": "Wenn dies klappt, dann das",
  "body": "Jeder Befehl hinterlässt am Ende eine Zahl. **Null** bedeutet Erfolg, und alles andere bedeutet irgendeine Art von Ärger. Du kannst sie mit `echo %errorlevel%` lesen. Menschen schauen selten auf diese Zahl. Die Maschine schaut ständig darauf.\n\nZwei Zeichen benutzen sie. `A && B` führt B nur aus, wenn A erfolgreich war. `A || B` führt B nur aus, wenn A gescheitert ist. Ein einzelnes `&` kümmert sich nicht darum und führt beide aus. Und weil eine Fehlermeldung oft nur Lärm ist, schickt `2>nul` sie ins Nichts, während `>nul` dasselbe mit der normalen Ausgabe macht. Mit diesen Teilen kannst du eine kleine Entscheidung in eine Zeile schreiben.",
  "anatomy": [
   "versuche dies",
   "und sei dabei still",
   "wenn es geklappt hat",
   "wenn nicht"
  ],
  "linux": "Dieselben Zeichen mit derselben Bedeutung. Die Zahl ist `$?`, und das Nichts ist `/dev/null`.",
  "key": "Null ist gut. && wartet auf eine Null, || wartet auf alles andere.",
  "task": "Schreibe eine Zeile, die `Logs are there` ausgibt, wenn sich der Ordner `C:\\Logs` auflisten lässt, ohne die Liste zu zeigen. Schreibe eine zweite Zeile, die `No backup folder` ausgibt, wenn sich `C:\\Backup` nicht auflisten lässt, ohne Fehlermeldung. Versuche dann, nur `C:\\Backup` aufzulisten, und gib den Fehlerwert aus."
 },
 "t1-for": {
  "title": "Dasselbe, vierzigmal",
  "body": "Früher oder später willst du mit jeder Datei in einem Ordner etwas tun, das kein Stern kann. Die alte Shell hat dafür eine Schleife. `for %f in (*.txt) do ...` nimmt jede passende Datei, legt ihren Namen in `%f` und führt aus, was hinter `do` steht. Die Variable hat nur einen Buchstaben, und sie ist die einzige Stelle, an der cmd auf Großbuchstaben achtet.\n\nInteressant ist, was du `%f` fragen kannst. `%~nf` ist nur der **N**ame ohne die Endung, `%~xf` ist die Endung, `%~zf` die Größe, und `%~dpf` Laufwerk und Pfad. In einer Batchdatei muss jedes dieser Prozentzeichen doppelt geschrieben werden. Niemand kennt einen guten Grund dafür, und jeder hat es schon einmal vergessen.",
  "anatomy": [
   "für jede Textdatei hier",
   "kopiere sie, und gib den Befehl nicht aus (@)",
   "unter ihrem Namen",
   "auf denselben Namen mit einer neuen Endung"
  ],
  "linux": "`for f in *.txt; do cp \"$f\" \"${f%.txt}.bak\"; done`. Das mit dem Prozentzeichen ist ein Zufall, und ein schöner.",
  "key": "for %f in (was) do (dies). %~nf ist der Name ohne seine Endung.",
  "task": "Du bist in `Documents\\Reports`. Mach mit einer einzigen `for`-Schleife von jeder `.txt`-Datei hier eine Kopie mit der Endung `.bak`. Die Originale bleiben, wo sie sind."
 },
 "t1-sc-inbox": {
  "title": "Szenario: Der Ordner, den alle benutzt haben",
  "body": "`C:\\Data\\Inbox` war als Ablage für einen Tag gedacht. Das war 2023. Mara bittet dich, vor der Prüfung etwas Ordnung hineinzubringen: „Die Rechnungen und die Frachtlisten bekommen je einen eigenen Ordner. Das temporäre Zeug kann weg. Und da liegt eine Datei drin, die jemand vermissen wird.“\n\nAcht Dateien sind nicht viele. Mach es so, als wären es achttausend, mit Sternen und ohne Maus.",
  "key": "Sieh mit dir nach, handle mit demselben Stern. Was du aufgelistet hast, das triffst du.",
  "hint": "Erst die Ordner, dann mit einem Stern für jede Endung verschieben, dann mit einem Stern löschen. Sieh vor jedem Stern mit `dir` nach.",
  "goals": [
   "Lege `C:\\Data\\Sorted\\Invoices` und `C:\\Data\\Sorted\\Manifests` an.",
   "Verschiebe alle `.pdf`-Dateien in den ersten Ordner und alle `.csv`-Dateien in den zweiten.",
   "Lösche die temporären Dateien.",
   "Lass die Datei des Empfangs, wo sie ist, und speichere eine Liste von allem in `C:\\Data\\Sorted` (mit Unterordnern, nur Namen) in `C:\\Data\\Sorted\\list.txt`."
  ]
 }
};
