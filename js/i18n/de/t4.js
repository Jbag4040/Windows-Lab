/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t4, de. The fields are explained at fill() in js/i18n.js.
export default {
 "r-process": {
  "title": "Ein Programm ist ein Rezept, ein Prozess ist eine Mahlzeit",
  "body": "Ein Programm ist eine Datei auf der Festplatte. Es tut nichts. Es ist ein Rezept in einer Schublade. Wenn du es startest, schlägt Windows das Rezept auf, reserviert etwas Speicher, gibt der ganzen Angelegenheit eine Nummer und fängt an zu kochen. Dieses laufende Etwas ist ein **Prozess**, und die Nummer ist seine **PID**. Starte dasselbe Programm dreimal, und du hast ein Rezept und drei Mahlzeiten.\n\nDie Nummer ist wichtiger als der Name. Namen wiederholen sich: Auf einem gesunden Windows-Rechner laufen Dutzende Prozesse namens `svchost`, jeder ein Behälter für ein paar Systemdienste. Wenn du „svchost“ nach dem Namen beendest, löst du kein Problem, du wirst eines. Also findest du den richtigen Prozess über den Namen und handelst über die Nummer.\n\nDann gibt es die Prozesse, die niemand sieht. Ein **Dienst** ist ein Prozess, der ohne Benutzer startet, kein Fenster hat und von einem Aufseher betreut wird, dem Service Control Manager. Die Druckwarteschlange, der DNS-Client und der Webserver leben alle so. Wenn du den Prozess eines Dienstes beendest, schreibt der Aufseher auf, dass sein Kind unerwartet gestorben ist. Wenn du **den Dienst anhältst**, wissen alle Bescheid, und niemand gerät in Panik. Nimm lieber den zweiten Weg.\n\nZum Schluss eine Warnung vor einer beliebten Gewohnheit. Wenn ein Computer langsam ist, suchen die Leute etwas zum Beenden. Einen Prozess zu beenden ist keine Diagnose. Es entfernt das Symptom zusammen mit den Beweisen, und derselbe Prozess ist morgen um dieselbe Zeit wieder da. Sieh zuerst nach, wer ihn gestartet hat, seit wann er läuft und was er ins Protokoll geschrieben hat. Danach darfst du ihn gern beenden."
 },
 "t4-ps": {
  "title": "Was läuft gerade?",
  "body": "`Get-Process` listet die laufenden Programme auf. Die wichtigen Spalten sind `Id`, die Nummer des Prozesses, `WS` (working set), der Speicher, den er wirklich benutzt, und `CPU`, die Prozessorzeit in Sekunden **seit dem Start**. Letzteres ist kein Prozentwert. Ein Prozess, der seit einem Monat läuft, kann eine große Zahl zeigen und völlig unschuldig sein.\n\nDas ältere `tasklist` funktioniert in jeder Shell und in jeder Version von Windows. Zwei seiner Optionen sind schwer zu ersetzen: `tasklist /svc` zeigt, welche Dienste in welchem Prozess leben, und so siehst du in ein `svchost` hinein. `tasklist /fi \"STATUS eq NOT RESPONDING\"` listet die Programme auf, die hängen.",
  "task": "Zeige den Prozess `OUTLOOK`. Dann die fünf Prozesse mit der meisten Prozessorzeit. Sieh dann mit `tasklist /svc` nach, welche Dienste sich in den `svchost`-Prozessen verstecken.",
  "key": "CPU bedeutet hier Sekunden seit dem Start, nicht Prozent in diesem Moment.",
  "linux": "`Get-Process` ist `ps`, `tasklist` ist `ps aux`, und ein eingebautes `top` gibt es nicht. Sortieren und die ersten fünf nehmen ist der übliche Ersatz."
 },
 "t4-kill": {
  "title": "Einen Prozess beenden",
  "body": "`Stop-Process -Name notepad` beendet jeden Prozess mit diesem Namen, und `Stop-Process -Id 6720` beendet genau einen. `taskkill` tut dasselbe mit `/im` für den Namen und `/pid` für die Nummer. Nicht gespeicherte Arbeit geht verloren, also fragst du am Computer eines anderen, bevor du es tust.\n\nEin Programm, das hängt, ignoriert vielleicht eine normale Bitte. `-Force`, oder `/f` bei `taskkill`, beendet es, ohne das Programm zu fragen. Die Reihenfolge ist immer dieselbe: finden, prüfen, ob es der richtige ist, höflich bitten, und erst dann Gewalt anwenden.",
  "task": "Ein Programm antwortet nicht. Finde es, notiere seine `Id`, und beende es über seine Nummer. Lass `notepad` in Ruhe, dort stehen ungespeicherte Notizen.",
  "key": "Über den Namen finden, über die Nummer handeln.",
  "linux": "`Stop-Process` ist `kill`, und `-Force` ist `kill -9`.",
  "anatomy": [
   "alle Prozesse",
   "die nicht antworten"
  ]
 },
 "t4-services": {
  "title": "Dienste: anhalten, starten und die dritte Frage",
  "body": "Ein Dienst hat einen **Status** und einen **Starttyp**, und sie beantworten verschiedene Fragen. Der Status sagt, ob er jetzt läuft. Der Starttyp sagt, was beim nächsten Hochfahren passiert: `Automatic` startet ihn, `Manual` wartet, bis ihn etwas braucht, `Disabled` verbietet ihn. `Get-Service Spooler | Select-Object Name, Status, StartType` zeigt beides.\n\n`Start-Service` und `Stop-Service` ändern die Gegenwart. `Set-Service -StartupType Automatic` ändert die Zukunft. Meistens brauchst du beides, und das Zweite zu vergessen ist ein Klassiker: Alles läuft, das Ticket ist geschlossen, und nach der nächsten Update-Nacht ist dasselbe Ticket wieder da. Ein Dienst, der auf `Disabled` steht, lässt sich gar nicht starten, bis du seinen Starttyp änderst.",
  "task": "Der Druckdienst `Spooler` läuft nicht, und er weigert sich zu starten. Finde heraus, warum, repariere ihn so, dass er auch einen Neustart übersteht, und starte ihn.",
  "key": "Läuft er jetzt, und wird er morgen laufen? Zwei Fragen, zwei Befehle.",
  "linux": "`Start-Service` ist `systemctl start`, `Set-Service -StartupType Automatic` ist `systemctl enable`, und `Disabled` ist `mask`, nicht `disable`.",
  "anatomy": [
   "richte diesen Dienst ein",
   "starte bei jedem Hochfahren"
  ]
 },
 "t4-sc": {
  "title": "Dasselbe von der alten Seite: sc und net",
  "body": "In einer Rettungsumgebung, in einem alten Skript oder auf einem Rechner, auf dem PowerShell kaputt ist, hast du immer noch `sc` und `net`. `sc query Spooler` zeigt den Zustand, `sc qc Spooler` zeigt die Konfiguration: das Programm hinter dem Dienst, seinen Starttyp und das Konto, unter dem er läuft. `net start` und `net stop` warten, bis die Arbeit getan ist, und melden das Ergebnis, während `sc start` nur die Anforderung schickt und zurückkehrt.\n\n`sc config` hat eine Eigenheit, die die Welt viele Stunden gekostet hat: **Das Leerzeichen nach dem Gleichheitszeichen ist Pflicht.** `start= auto` funktioniert, `start=auto` wurde jahrzehntelang nicht angenommen. Und in Windows PowerShell 5.1 ist `sc` ein Alias für einen ganz anderen Befehl, `Set-Content`. Dort musst du `sc.exe` tippen.",
  "task": "Mit den alten Werkzeugen: Sieh dir die Konfiguration von `W32Time` an (dem Zeitdienst von Windows), stelle ihn auf automatischen Start, und starte ihn mit `net start`.",
  "key": "start= auto, mit dem Leerzeichen. Niemand weiß, warum, alle merken es sich.",
  "linux": "Denk bei `sc qc` an `systemctl cat`: Es zeigt, wie der Dienst definiert ist."
 },
 "r-events": {
  "title": "Der Rechner führt Tagebuch",
  "body": "Jeder Windows-Computer führt ein Tagebuch, und es ist ehrlicher als jeder Benutzer. „Ich habe nichts angefasst“ ist ein Satz, den du oft hören wirst. Im Ereignisprotokoll steht auf die Sekunde genau, wann es angefasst wurde.\n\nDrei Bücher solltest du beim Namen kennen. **System** gehört Windows selbst: Dienste, Treiber, Neustarts, Uhrzeit. **Application** gehört den Programmen. **Security** hält fest, wer sich angemeldet hat, wem es nicht gelang und wer ein Konto geändert hat, und nur Administratoren dürfen es lesen. Unter diesen dreien gibt es Hunderte kleinere Protokolle für einzelne Bestandteile, zum Beispiel das der Aufgabenplanung.\n\nJeder Eintrag hat eine Quelle, eine Stufe und eine **Ereignis-ID**. Die ID ist das Nützliche, denn dieselbe Sache hat immer dieselbe Nummer, in jeder Sprache und auf jedem Rechner. Du brauchst nicht viele davon. Diese tragen dich durch die meisten Vorfälle:\n\n- `1074` jemand oder etwas hat einen Neustart verlangt, und der Eintrag sagt, wer\n- `41` und `6008` der Rechner ging aus, ohne sich zu verabschieden: Strom, Absturz oder ein Finger auf dem Knopf\n- `7000` bis `7034` ein Dienst ist nicht gestartet oder gestorben\n- `4624` eine Anmeldung ist gelungen, `4625` eine ist gescheitert\n- `4740` ein Konto wurde gesperrt\n- `4720` ein Konto wurde angelegt\n- `1102` das Sicherheitsprotokoll wurde gelöscht, was ehrliche Leute selten tun\n\nEine Warnung, denn hier stolpern alle: **Ein gesunder Rechner hat Fehler im Protokoll.** Dutzende, jeden Tag. Wenn du das Protokoll öffnest und nach Rot jagst, wirst du etwas finden, und es wird mit deinem Problem nichts zu tun haben. Fang also mit der Uhrzeit an. Wann hat es angefangen? Was wurde in den zwei Minuten davor geschrieben? Ein Protokoll ist keine Liste von Verdächtigen. Es ist ein Zeitstrahl."
 },
 "t4-events": {
  "title": "Lies das Tagebuch",
  "body": "`Get-WinEvent -LogName System -MaxEvents 10` zeigt die zehn neuesten Einträge. Zum Suchen nimm eine **Filter-Hashtabelle**, denn sie lässt den Protokolldienst die Arbeit machen, statt hunderttausend Einträge durch die Pipeline zu schleppen: `Get-WinEvent -FilterHashtable @{LogName='System'; Level=2; StartTime=(Get-Date).AddHours(-4)}`.\n\nDie Stufen sind Zahlen: 1 kritisch, 2 Fehler, 3 Warnung, 4 Information. Du kannst auch nach `Id` filtern. Die Tabelle schneidet lange Meldungen ab, also schicke den interessanten Eintrag an `Format-List`, um alles zu lesen. In älteren Skripten findest du `Get-EventLog`. Das gibt es nur in Windows PowerShell 5.1.",
  "task": "Zeige die Fehler (Stufe 2) der letzten 4 Stunden im Protokoll `System`. Etwas hat die Druckwarteschlange beendet. Sieh im Protokoll `Application` in derselben Minute nach, und schreibe den Namen des schuldigen Moduls (eine `.dll`) in `C:\\Logs\\cause.txt`.",
  "key": "Jage nicht nach Rot. Fang mit der Uhrzeit an.",
  "linux": "Das ist `journalctl -p err --since \"4 hours ago\"`, mit geschweiften Klammern.",
  "anatomy": [
   "suche in den Protokollen nach",
   "Einträgen im Protokoll System",
   "die Fehler sind",
   "aus den letzten vier Stunden"
  ]
 },
 "t4-info": {
  "title": "Wer bist du, Rechner?",
  "body": "Bevor du einen Computer reparierst, finde heraus, was er ist. `systeminfo` druckt eine Seite über Windows, die Hardware, den letzten Start und die installierten Updates. Für einzelne Tatsachen nimm **CIM**, die Inventardatenbank, die in Windows eingebaut ist. `Get-CimInstance Win32_OperatingSystem` kennt die Version und den Zeitpunkt des letzten Starts, `Win32_ComputerSystem` das Modell und den Speicher, `Win32_BIOS` die Seriennummer.\n\nDer Zeitpunkt des letzten Starts ist mehr wert, als es scheint. „Ich starte ihn jeden Tag neu“ bedeutet oft, dass jemand den Deckel zuklappt. `(Get-Date) - (Get-CimInstance Win32_OperatingSystem).LastBootUpTime` gibt dir die wahre Laufzeit. In alten Anleitungen findest du `wmic`. Microsoft hat dieses Werkzeug aus Windows 11 entfernt, und `Get-CimInstance` ist sein Ersatz.",
  "task": "Führe `systeminfo` aus. Hole dann die Seriennummer aus `Win32_BIOS`, und berechne die Laufzeit aus `Win32_OperatingSystem`.",
  "key": "Frag den Rechner nach seiner Laufzeit, nicht den Benutzer.",
  "linux": "`uptime`, `uname -a`, `dmidecode` und `free`, alles aus einer Datenbank.",
  "anatomy": [
   "jetzt",
   "minus",
   "der Moment des letzten Starts"
  ]
 },
 "t4-disk": {
  "title": "Wo ist der Platz geblieben?",
  "body": "`Get-Volume` zeigt, wie viel Platz übrig ist. Eine volle Systemfestplatte macht Probleme, die nach allem aussehen, nur nicht nach einer vollen Festplatte: Updates scheitern, Programme speichern nicht, Profile werden nicht geladen. Deshalb gehört diese Prüfung an den Anfang jeder Diagnose.\n\nUm den Platz zu finden, lass den Rechner nach seinen größten Dateien suchen. Die Pipeline lohnt sich aufzuheben: alles auflisten, die Dateien behalten, nach `Length` sortieren, die ersten zehn nehmen. Füge `-Force` hinzu, um versteckte Ordner einzuschließen, und `-ErrorAction SilentlyContinue`, um die zu überspringen, die du nicht lesen darfst. Dann halt inne und denk nach, bevor du löschst. Eine große Datei ist nicht unbedingt nutzlos, und `C:\\Windows` räumt man mit seinen eigenen Werkzeugen auf, nie mit `del`.",
  "task": "Prüfe den freien Platz. Finde die zehn größten Dateien auf `C:`. Drei Absturzabbilder eines Etikettenprogramms füllen die Festplatte: Lösche diese Abbilder, aber lass die Einstellungsdatei des Programms in Ruhe.",
  "key": "Ein seltsames Problem? Prüfe den freien Platz, bevor du deinen Verstand prüfst.",
  "linux": "`Get-Volume` ist `df -h`. Die Pipeline ist das, was du mit `du -a | sort -rn | head` machst.",
  "anatomy": [
   "jede Datei, auch versteckte",
   "die größte zuerst",
   "zehn davon, mit Pfad und Größe"
  ]
 },
 "t4-tasks": {
  "title": "Arbeit, die von selbst beginnt",
  "body": "Die **Aufgabenplanung** startet Programme zu einer bestimmten Zeit, beim Hochfahren oder wenn sich jemand anmeldet. Eine Aufgabe hat drei Teile: eine **Aktion** (was), einen **Auslöser** (wann) und einen **Prinzipal** (als wer). In PowerShell machst du zuerst die Teile und registrierst sie dann zusammen.\n\nDer dritte Teil macht den meisten Ärger. Eine Aufgabe, die als du läuft, läuft nur, solange du angemeldet bist, es sei denn, du hinterlegst dein Kennwort. Aufgaben für den Rechner laufen deshalb oft als `SYSTEM`, das immer da ist und auf diesem Computer alle Rechte hat. Das heißt auch: Wer das Skript ändern kann, kann hier alles tun. Bewahre solche Skripte also in einem Ordner auf, in den normale Benutzer nicht schreiben können. `Get-ScheduledTaskInfo` zeigt das letzte Ergebnis: **0 bedeutet Erfolg**, alles andere ist eine Nachricht an dich.",
  "task": "Erstelle die Aufgabe `Cleanup`, die jeden Tag um 2 Uhr nachts `pwsh -ExecutionPolicy Bypass -File C:\\Tools\\cleanup.ps1` als `SYSTEM` ausführt. Starte sie einmal von Hand, und prüfe ihr letztes Ergebnis.",
  "key": "Was, wann, als wer. Wenn eine Aufgabe scheitert, stell die dritte Frage zuerst.",
  "linux": "Das ist `cron`, mit einem eigenen Objekt für jede Spalte der Crontab.",
  "anatomy": [
   "was",
   "wann",
   "registriere beides, als SYSTEM"
  ]
 },
 "r-memory": {
  "title": "Was „Speicher voll“ wirklich bedeutet",
  "body": "„Mein Computer braucht mehr Speicher.“ Diesen Satz wirst du jede Woche hören, und in der Hälfte der Fälle stimmt er. Die andere Hälfte lohnt es sich zu verstehen.\n\nDer **Speicher**, RAM, ist der Schreibtisch. Die **Festplatte** ist der Schrank. Ein Programm, das arbeitet, braucht seine Papiere auf dem Tisch. Ist der Tisch voll, nimmt Windows die Papiere, die eine Weile niemand angesehen hat, und legt sie in eine Schublade des Schranks, die **Auslagerungsdatei**. Wenn das Programm sie wieder will, werden sie geholt. Das ist normal, und ein wenig davon schadet niemandem.\n\nSchlimm wird es, wenn der Tisch so klein ist, dass für jeden Satz jedes Papier geholt werden muss. Dann arbeitet die Festplatte ohne Pause, der Prozessor wartet, und die Maus bewegt sich wie ein Boot in dicker Suppe. Der Benutzer sagt „die Festplatte ist langsam“. Die Festplatte ist unschuldig. Man hat ihr die Arbeit des Speichers gegeben.\n\nNun das Überraschende. Auf einem gesunden Computer sollte **fast der gesamte** Speicher benutzt sein. Windows füllt den freien Teil des Tisches mit Papieren, die du wahrscheinlich als Nächstes brauchst. Das ist die **Standby**-Liste, und sie wird in dem Moment zurückgegeben, in dem ein Programm danach fragt. Freier Speicher ist verschwendeter Speicher. Schau also nicht auf „in Verwendung“. Schau auf **Available**, verfügbar. Ist das lange Zeit nahe null, gibt es ein Problem.\n\nUnd es gibt eine dritte Zahl, über die Leute stolpern, die nur auf die ersten beiden schauen. Der **Commit** ist die Summe von allem, was Windows allen Programmen versprochen hat. Die Grenze ist Speicher plus Auslagerungsdatei. Ein Programm, das immer mehr verlangt und nie etwas zurückgibt, hat ein **Leck**. Es kann Tage dauern. Eines Morgens ist die Grenze erreicht, Programme sterben ohne sichtbaren Grund, und ein Neustart „repariert“ es, bis zum nächsten Donnerstag. Diesem hier begegnest du sehr bald in einem Szenario."
 },
 "t4-path": {
  "title": "Das falsche svchost",
  "body": "Auf jedem Windows gibt es viele Prozesse namens `svchost`. Es ist das Haus, in dem Windows seine Dienste unterbringt, und es ist völlig normal, ein Dutzend davon zu sehen. Genau deshalb benutzen unerwünschte Programme den Namen gern. In einer Liste von zwölf fällt niemandem ein dreizehnter auf.\n\nEin Name lässt sich frei wählen. Ein **Ort** ist schwerer zu fälschen. Das echte `svchost.exe` wohnt in `C:\\Windows\\System32` und nirgendwo sonst. Die Frage ist also nicht „ist dieser Name gut?“, sondern „von wo wurde es gestartet?“. `Get-Process` kennt die Antwort in der Eigenschaft `Path`. In einem normalen Fenster siehst du sie nicht für alle Prozesse, also nimm eines mit erhöhten Rechten.",
  "task": "Ein Prozess mit dem Namen `svchost` kommt nicht aus `C:\\Windows\\System32`. Schreibe seinen **Pfad** in `C:\\Logs\\impostor.txt`, beende genau diesen Prozess, und lass die echten in Ruhe. Lösche die Datei nicht: Jemand wird sie untersuchen wollen.",
  "key": "Trau dem Namen eines Prozesses nicht. Frag nach seinem Pfad.",
  "linux": "`ls -l /proc/PID/exe` beantwortet dieselbe Frage.",
  "anatomy": [
   "alle Prozesse mit diesem Namen",
   "mit der Datei, aus der sie kamen"
  ]
 },
 "t4-depend": {
  "title": "Dienste, die sich aneinander lehnen",
  "body": "Manche Dienste können nicht allein stehen. Die Firewall braucht das *Basisfiltermodul* (Base Filtering Engine) und weigert sich, ohne es zu laufen. Windows kennt diese Beziehungen. Wenn du einen Dienst startest, wird zuerst alles gestartet, was er braucht. Wenn du einen anhalten willst, an den sich andere lehnen, warnt Windows dich.\n\n`Get-Service NAME -RequiredServices` fragt nach unten: Was braucht er? `-DependentServices` fragt nach oben: Wer braucht ihn? Stell die zweite Frage, bevor du auf einem Rechner, den du nicht kennst, etwas anhältst. Es dauert drei Sekunden und hat schon viele Nachmittage gerettet.",
  "task": "Finde heraus, was der Firewall-Dienst `mpssvc` braucht und wer von `BFE` abhängt. Schreibe den Namen des Dienstes, der von `BFE` abhängt, in `C:\\Logs\\depends.txt`.",
  "key": "Bevor du einen Dienst anhältst, frag, wer sich an ihn lehnt.",
  "linux": "`systemctl list-dependencies`, und mit `--reverse` in die andere Richtung.",
  "anatomy": [
   "dieser Dienst",
   "wer würde ohne ihn umfallen?"
  ]
 },
 "t4-recovery": {
  "title": "Wenn er fällt, heb ihn auf",
  "body": "Dienste stürzen ab. Gute selten, andere dienstags. Windows kann von selbst reagieren: den Dienst nach einer Minute wieder starten, einmal, zweimal oder jedes Mal. Das gehört zur Konfiguration des Dienstes, und ab Werk steht dort nichts.\n\nDas Werkzeug ist ein altes, und seine Grammatik ist eigen. `sc.exe failure NAME reset= 86400 actions= restart/60000/restart/60000//` bedeutet: Starte ihn nach einem Absturz nach 60000 Millisekunden neu, beim zweiten Mal genauso, und beim dritten Mal tu nichts. Nach 86400 Sekunden ohne Absturz fang wieder an zu zählen. Das Leerzeichen **nach** dem Gleichheitszeichen ist Pflicht. Schreibe in PowerShell `sc.exe`, denn ältere Versionen hielten `sc` für etwas anderes.\n\nSei vorsichtig mit der Bequemlichkeit. Ein Dienst, der jede Nacht neu gestartet wird, hat ein Problem, und jetzt sieht es niemand mehr. Sieh also ab und zu im System-Protokoll nach dem Ereignis `7034`.",
  "task": "Richte den Dienst `LabelPump` so ein, dass Windows ihn eine Minute nach einem Absturz neu startet (`restart/60000`). Prüfe es mit `sc.exe qfailure`.",
  "key": "Lass Windows ihn neu starten, und lass dir vom Protokoll sagen, wie oft.",
  "linux": "`Restart=on-failure` und `RestartSec=60` in der Unit-Datei von systemd.",
  "anatomy": [
   "was passiert, wenn dieser Dienst abstürzt",
   "vergiss die Abstürze nach einem Tag",
   "starte ihn nach 60 Sekunden neu"
  ]
 },
 "t4-sc-print": {
  "title": "Szenario: Nichts druckt",
  "body": "„Der Drucker ist kaputt“, steht auf dem Zettel auf deinem Schreibtisch. Ist er nicht. Andere drucken darauf. Auf diesem Computer ist die Warteschlange tot, und wenn du den Dienst startest, stirbt er eine Sekunde später wieder.\n\nEin Dienst, der immer wieder stirbt, verschluckt sich meistens an etwas. Finde heraus, woran.",
  "key": "Halte die Druckwarteschlange an, leere ihren Ordner, starte sie. Der älteste Trick am Helpdesk funktioniert immer noch.",
  "hint": "Das Application-Protokoll nennt eine Datei. Druckaufträge warten als Dateien in einem Ordner, und ein beschädigter bringt den Dienst jedes Mal um.",
  "goals": [
   "Finde den Grund im Ereignisprotokoll.",
   "Entferne den defekten Druckauftrag aus dem Spool-Ordner.",
   "Bring den Dienst `Spooler` zum Laufen."
  ]
 },
 "t4-sc-slow": {
  "title": "Szenario: Jeden Tag ein bisschen langsamer",
  "body": "Dieser Arbeitsplatzrechner war vor drei Wochen schnell. Jeden Tag ist er ein wenig langsamer, und niemand hat etwas installiert. Dieses Muster, langsam und stetig, hat eine typische Ursache: ein Programm, das Speicher verlangt und nie zurückgibt. Man nennt es ein **Speicherleck**.\n\nFinde den Schuldigen, beweise es mit Zahlen, und beende das Elend ordentlich. Es ist ein Dienst, also behandle ihn wie einen.",
  "key": "Jeden Tag langsamer heißt, dass jeden Tag etwas wächst. Suche das, was wächst.",
  "hint": "Sortiere nach WorkingSet, nicht nach CPU. Frag dann, wie lange der Rechner schon läuft.",
  "goals": [
   "Sortiere die Prozesse nach Speicher und finde den Schuldigen.",
   "Starte den Dienst dahinter neu, damit der Speicher freigegeben wird.",
   "Schreibe eine Notiz `C:\\Logs\\leak.txt` mit dem Namen des Dienstes und der Zeit, die der Rechner schon gelaufen war."
  ]
 },
 "t4-sc-port": {
  "title": "Szenario: Zwei Dienste, eine Tür",
  "body": "Der Dienst `ShipSync` hat monatelang funktioniert. Seit der Computer heute Morgen neu gestartet wurde, startet er nicht mehr: „The process terminated unexpectedly.“ Die Datei ist da, das Konto stimmt, und auf der Festplatte ist Platz.\n\nAn einem Port kann nur ein Programm lauschen. Wollen zwei denselben, gewinnt das schnellere, und nach einem Neustart kann das auf einmal das andere sein.",
  "key": "Ein Port, ein Programm. Nach einem Neustart gewinnt das schnellere.",
  "hint": "Das Ereignisprotokoll nennt eine Nummer. Frag, wer auf dieser Nummer sitzt.",
  "goals": [
   "Finde den Grund im Ereignisprotokoll.",
   "Finde heraus, welcher Prozess den Port belegt und zu welchem Dienst er gehört.",
   "Der alte Dienst `LegacyWeb`, den seit dem Frühjahr niemand mehr braucht, ist angehalten und startet nicht mehr von selbst.",
   "`ShipSync` läuft."
  ]
 },
 "t4-check": {
  "title": "Wissenstest: Der laufende Rechner",
  "q": [
   [
    "Ein Dienst läuft heute, ist aber nach jedem Neustart wieder angehalten. Was änderst du?",
    [
     "Seinen Starttyp, mit `Set-Service -StartupType Automatic`",
     "Seinen Status, mit `Start-Service`",
     "Seinen Prozess, mit `Stop-Process`",
     "Seinen Anzeigenamen"
    ],
    "Der Status ist die Gegenwart und der Starttyp die Zukunft."
   ],
   [
    "Was bedeutet die Spalte `CPU` von `Get-Process`?",
    [
     "Verbrauchte Prozessorsekunden seit dem Start des Prozesses",
     "Die aktuelle Auslastung in Prozent",
     "Die Zahl der Prozessorkerne",
     "Die Priorität des Prozesses"
    ],
    "Ein Prozess, der lange läuft, hat eine große Zahl, ohne ein Problem zu sein."
   ],
   [
    "Zehn Prozesse heißen `svchost`. Wie findest du heraus, welcher den DNS-Client beherbergt?",
    [
     "`tasklist /svc`",
     "`Get-Process svchost`",
     "`taskkill /im svchost.exe`",
     "`sc query`"
    ],
    "`/svc` gibt die Dienste in jedem Prozess aus."
   ],
   [
    "Du willst wissen, wer letzte Nacht einen Server neu gestartet hat. Nach welcher Ereignis-ID suchst du?",
    [
     "`1074`",
     "`4625`",
     "`7036`",
     "`1000`"
    ],
    "1074 nennt den Benutzer und den Prozess, die den Neustart verlangt haben. 4625 ist eine gescheiterte Anmeldung."
   ],
   [
    "Was bedeutet `0` als letztes Ergebnis einer Aufgabe?",
    [
     "Die Aufgabe war erfolgreich",
     "Die Aufgabe ist noch nie gelaufen",
     "Die Aufgabe ist deaktiviert",
     "Die Aufgabe wurde nicht gefunden"
    ],
    "Programme melden 0 für Erfolg. Jede andere Zahl ist ein Fehlercode."
   ],
   [
    "Ein Programm hängt und ignoriert `Stop-Process`. Was kommt als Nächstes?",
    [
     "Derselbe Befehl mit `-Force`",
     "Ein Neustart des Computers",
     "Das Löschen der Programmdatei",
     "Das Beenden aller Prozesse des Benutzers"
    ],
    "Erst höflich bitten, dann Gewalt, auf einen Prozess und über seine Nummer."
   ],
   [
    "Eine Liste zeigt zwölfmal `svchost`. Wie findest du heraus, ob eines davon falsch ist?",
    [
     "Am Pfad: Das echte liegt in `C:\\Windows\\System32`",
     "An der Zahl: Mehr als zehn sind verdächtig",
     "Am Speicher: Das größte ist das falsche",
     "Am Namen: Das falsche hat einen Großbuchstaben"
    ],
    "Ein Name lässt sich frei wählen. Der Ort ist schwerer zu fälschen."
   ],
   [
    "Was fragst du, bevor du auf einem unbekannten Server einen Dienst anhältst?",
    [
     "Welche Dienste von ihm abhängen",
     "Wie alt er ist",
     "Wie viel Platz er auf der Festplatte braucht",
     "In welcher Sprache er geschrieben ist"
    ],
    "`Get-Service NAME -DependentServices` zeigt, wer mit ihm umfallen würde."
   ],
   [
    "Fast der gesamte Speicher eines Computers ist in Benutzung, aber `Available` ist hoch. Wie ist die Lage?",
    [
     "Normal: Windows benutzt freien Speicher als Zwischenspeicher",
     "Dringend: Der Computer braucht mehr Speicher",
     "Es ist ein Speicherleck",
     "Es ist ein Virus"
    ],
    "Der Zwischenspeicher wird sofort zurückgegeben, wenn ein Programm ihn braucht. Schau auf Available."
   ],
   [
    "Ein Dienst startet nicht: „Cannot listen on port 8085“. Wonach suchst du?",
    [
     "Nach einem anderen Programm, das diesen Port schon benutzt",
     "Nach einem kaputten Netzwerkkabel",
     "Nach einem falschen Kennwort des Dienstes",
     "Nach einer vollen Festplatte"
    ],
    "An einem Port kann nur ein Programm lauschen."
   ]
  ]
 }
};
