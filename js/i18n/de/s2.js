/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s2, de. The fields are explained at fill() in js/i18n.js.
export default {
 "s2-person": {
  "title": "Am anderen Ende ist ein Mensch",
  "body": "Die Tickets eines Helpdesks sehen technisch aus, aber geschrieben haben sie Menschen, die eigentlich etwas anderes tun wollten. Niemand ruft an, weil er sich für Computer interessiert. Sie rufen an, weil der Bericht fällig ist, weil der Lastwagen wartet oder weil sie fürchten, es kaputt gemacht zu haben. Du kannst beim Computer recht haben und die Arbeit trotzdem schlecht machen.\n\nGuter Support hat einen Rhythmus. **Hör zu**, bis die Person fertig ist, denn der wichtige Satz kommt meistens zuletzt („ach ja, und seitdem leuchtet das Licht orange“). **Wiederhole** das Problem in deinen eigenen Worten. **Sag, was du tun wirst,** bevor du es tust, besonders bevor du etwas neu startest, etwas schließt oder auf jemandes Bildschirm schaust. **Sag Bescheid, wenn du fertig bist,** und lass sie es ausprobieren, solange du noch da bist.\n\nTechnisch musst du in der ersten Minute schnell sein. Während die Person noch redet, kannst du schon wissen, wer angemeldet ist, wie lange der Rechner läuft, ob die Festplatte voll ist und welches Programm den Prozessor frisst. Vier Fragen, ein Befehl. Wir bauen ihn in der nächsten Lektion, und du wirst ihn so oft benutzen, dass du ihn in Kapitel 9 in dein eigenes Modul legst.\n\nUnd ein Wort über Macht. Mit deinem Konto kannst du auf jedem Computer dieser Firma jede Datei sehen und jedes Programm beenden. Die Technik hindert dich nicht am Hinschauen. Deine Kollegen vertrauen darauf, dass etwas anderes es tut. Öffne also niemals private Dateien, weil du gerade dort bist, schau nie ungefragt auf einen Bildschirm, und sprich beim Mittagessen nie über das, was du gesehen hast. Das ist keine technische Regel, und es ist die, die du nur einmal brechen kannst."
 },
 "s2-triage": {
  "title": "Sechzig Sekunden zum Einordnen",
  "body": "Tomas ruft aus dem Lager an. „Er ist heute komisch“, sagt er über `BR2-WS07`. Während er das Wort komisch beschreibt, stellst du dem Rechner vier Fragen: Wer ist angemeldet, seit wann läuft er, wie viel Platz ist frei, und was benutzt den Speicher?\n\nAlles passt in ein einziges `Invoke-Command`, das ein einziges Objekt zurückgibt. `[pscustomobject]@{ ... }` baut dieses Objekt aus benannten Werten, und mit den runden Klammern kannst du auf die rechte Seite einen ganzen Befehl setzen. Dieses Muster, ein Objekt pro Rechner, ist das nützlichste in diesem Kurs. Morgen gibst du ihm zehn Namen statt einem, und die Antwort ist eine Tabelle.",
  "task": "Hole von `BR2-WS07` den angemeldeten Benutzer (`Win32_ComputerSystem`), den letzten Start (`Win32_OperatingSystem`), den freien Platz auf Laufwerk C und die drei größten Prozesse. Schreibe dann in `C:\\Reports\\br2-ws07.txt` den Benutzernamen und wie viele Tage der Rechner schon läuft.",
  "key": "Benutzer, Laufzeit, Platz, Speicher. Wisse es, bevor der Anrufer seinen Satz beendet hat.",
  "linux": "Du kennst sie als `who`, `uptime`, `df -h` und `ps`.",
  "anatomy": [
   "dort drüben",
   "baue ein Objekt",
   "wer angemeldet ist",
   "freier Platz, gerundet",
   ""
  ]
 },
 "s2-sessions": {
  "title": "Wer ist hier noch drin?",
  "body": "`quser /server:WEB01` listet die angemeldeten Leute auf, mit einer Sitzungsnummer, einem Zustand und der Zeit seit ihrem letzten Tastendruck. `Active` heißt, dass jemand arbeitet. `Disc` heißt, dass jemand das Fenster geschlossen hat, ohne sich abzumelden, die Sitzung ist also mit allen Programmen noch da, manchmal wochenlang.\n\nSolche Gespenster brauchen Speicher, sie sperren Dateien, und nach einer Kennwortänderung probieren sie immer wieder das alte Kennwort und sperren das Konto. `logoff 5 /server:WEB01` beendet Sitzung 5. Schau dir die Nummer zweimal an. Die Sitzung einer aktiven Person zu beenden schließt alles, ohne zu speichern, und `msg * /server:WEB01 \"text\"` wäre die freundliche Art gewesen, vorher zu fragen.",
  "task": "Liste die Sitzungen auf `WEB01` auf. Eine ist seit Tagen getrennt: Beende genau diese. Die aktive Sitzung muss überleben.",
  "key": "Disc ist ein Gespenst. Active ist ein Kollege. Lies den Zustand vor der Nummer.",
  "linux": "`who` und `loginctl terminate-session`.",
  "anatomy": [
   "frage die Benutzersitzungen ab",
   "auf diesem Server"
  ]
 },
 "s2-restart": {
  "title": "Neu starten, aber mit Manieren",
  "body": "`Restart-Computer PRN01 -Wait -For PowerShell -Timeout 300` startet einen Rechner neu und gibt dir den Prompt erst zurück, wenn er wieder Befehle annimmt. Genau das willst du nachts bei einem Server. Prüfe danach immer, ob die Dienste wieder da sind. Der Neustart ist nicht das Ende der Aufgabe, er ist die Mitte.\n\nSitzt ein Mensch vor dem Rechner, warnst du zuerst. `shutdown /r /m \\\\WS-047 /t 600 /c \"Update, please save your work\"` zeigt eine Nachricht und gibt zehn Minuten. `shutdown /a /m \\\\WS-047` bricht es ab, falls die Person anruft und um Gnade bittet. Wenn du eines Tages so einen Kommentar auf deinem eigenen Bildschirm siehst, weißt du, dass ein Kollege höflich war.",
  "task": "Plane einen Neustart von `WS-047` in 10 Minuten mit einem Kommentar, und brich ihn ab. Starte dann `PRN01` mit `-Wait` neu, und prüfe, dass sein `Spooler` wieder läuft.",
  "key": "Server: -Wait und prüfen. Menschen: warnen und warten.",
  "linux": "`shutdown -r +10 \"message\"`, und `shutdown -c` bricht ab.",
  "anatomy": [
   "neu starten",
   "diesen entfernten Rechner",
   "in 600 Sekunden",
   "mit dieser Nachricht für den Benutzer"
  ]
 },
 "s2-software": {
  "title": "Welche Version haben sie?",
  "body": "Installierte Programme tragen sich in der Registrierung ein, unter `HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall`. `Get-ItemProperty` mit einem Stern liest alle Einträge auf einmal, und `DisplayName` und `DisplayVersion` sind die interessanten Werte. Ältere Anleitungen benutzen dafür die CIM-Klasse `Win32_Product`. Meide sie: Sie ist langsam, und während sie die Pakete auflistet, prüft und manchmal repariert sie jedes einzelne.\n\nÜber das Netzwerk zu installieren braucht wegen des zweiten Sprungs zwei Schritte. Zuerst kopierst **du** das Paket auf den Rechner, dann installiert der Rechner es von seiner eigenen Festplatte: `Start-Process msiexec -ArgumentList '/i C:\\Windows\\Temp\\app.msi /qn' -Wait`. `/i` heißt installieren, `/qn` heißt still, ohne Fenster. Ohne `-Wait` würde dein Skript weiterlaufen, während die Installation noch arbeitet.",
  "task": "Finde heraus, welcher der Rechner `WS-021`, `WS-033` und `WS-047` noch Version 3 des `Harborpine VPN Client` hat. Kopiere `\\\\FS01\\Software\\vpn-client.msi` nach `C:\\Windows\\Temp` auf diesem Rechner, und installiere es ohne Fenster.",
  "key": "Erst kopieren, lokal installieren, das Ende abwarten.",
  "linux": "`dpkg -l` und `apt install -y`. Der Registrierungsschlüssel spielt die Rolle der Paketdatenbank.",
  "anatomy": [
   "der Windows Installer",
   "installiere dieses Paket ohne Fenster",
   "und komm erst zurück, wenn er fertig ist"
  ]
 },
 "s2-print": {
  "title": "Die Druckerwarteschlange aus der Ferne",
  "body": "Gedruckt wird bei Harborpine über `PRN01`. Die Computer schicken ihre Dokumente dorthin, und der Server spricht mit den Druckern. Wenn „der Drucker nicht druckt“, gibt es drei Stellen zum Nachschauen, in dieser Reihenfolge: das **Gerät** (antwortet es auf Port 9100?), die **Warteschlange** (blockiert ein Auftrag die anderen?) und der **Dienst** auf dem Druckserver.\n\n`Get-Printer -ComputerName PRN01` zeigt die Drucker und `Get-PrintJob` die wartenden Dokumente. Ein Auftrag im Zustand `Error` an der Spitze der Schlange hält alle dahinter auf. Entferne genau diesen mit `Remove-PrintJob`. Den ganzen Spooler neu zu starten ginge auch und würde für ein Dokument einer Person alle im Gebäude unterbrechen.",
  "task": "Prüfe, ob der Drucker `PRT-HQ` auf Port 9100 antwortet. Sieh dir die Aufträge von `HQ-Office` auf `PRN01` an, und entferne nur den mit dem Fehler. Die anderen zwei müssen bleiben.",
  "key": "Gerät, Warteschlange, Dienst. Ein hängender Auftrag ist kein kaputter Drucker.",
  "linux": "`lpstat -o` und `cancel`.",
  "anatomy": [
   "zeige die wartenden Dokumente",
   "auf dem Druckserver",
   "für diesen Drucker"
  ]
 },
 "s2-question": {
  "title": "Die Frage hinter der Frage",
  "body": "„Können Sie die Schrift im System größer machen?“, fragt ein Mann aus dem Lager. Du kannst. Es dauert zwei Minuten. Du tust es, er bedankt sich, und drei Tage später ruft er wieder an, weil jetzt die Schaltflächen nicht mehr auf den Bildschirm passen.\n\nWas er nicht gesagt hatte: Seit letzter Woche steht sein Bildschirm am anderen Ende des Tisches, weil der neue Etikettendrucker den Platz brauchte. Seine Augen waren in Ordnung. Er brauchte keine größere Schrift. Er brauchte den Bildschirm näher, oder ein längeres Kabel für den Drucker.\n\nMenschen bringen dir **Lösungen**. Sie haben über ihr Problem nachgedacht, sie haben eine Idee gefunden, und sie bitten dich um die Idee. Das ist höflich von ihnen, und es führt oft in die falsche Richtung. Die nützlichste Frage eines Helpdesks lautet deshalb: „Was möchten Sie tun, wenn es funktioniert?“\n\nSie klingt unschuldig, und sie öffnet alles. Wer Administratorrechte will, will ein Programm installieren. Wer ein neues Kennwort für einen Kollegen will, will eine Datei, die in dessen Ordner liegt. Wer „das Internet schneller“ braucht, wartet auf eine einzige Seite, und diese Seite ist für alle langsam.\n\nZwei Regeln gehören dazu. Erstens: Frag, **bevor** du tust, worum du gebeten wurdest, nicht anstatt es zu tun. Wenn wirklich die Schrift das Problem ist, mach sie größer. Zweitens: Frag neugierig und nicht wie eine Behörde. „Wozu brauchen Sie das?“ bringt Menschen dazu, sich zu verteidigen. „Woran arbeiten Sie gerade?“ bringt sie dazu, dir eine Geschichte zu erzählen, und die Ursache steckt meistens im zweiten Satz."
 },
 "s2-notes": {
  "title": "Ein Zeuge, der alles aufschreibt",
  "body": "Ein Telefonat ist vorbei, das Problem ist gelöst, und drei Wochen später kommt es wieder. Was genau hast du damals getan? Du erinnerst dich nicht, und das ist normal. Gute Supportleute haben kein besseres Gedächtnis. Sie haben eine **Aufzeichnung**.\n\n`Start-Transcript` schreibt alles, was du tippst, und alles, was zurückkommt, in eine Datei, bis `Stop-Transcript`. Starte es vor dem ersten Befehl, und benenne die Datei nach dem Ticket. Am Ende kopierst du die drei wichtigen Zeilen ins Ticket, und die Datei bleibt als Beweis.\n\nEine Warnung: Es schreibt wirklich alles auf. Tippst du ein Kennwort im Klartext, steht es in der Datei. Das ist ein Grund mehr für `Get-Credential`, das es nicht zeigt.",
  "task": "Starte eine Aufzeichnung in `C:\\Reports\\ticket-5120.txt`. Sieh auf `BR2-WS03` nach, wer angemeldet ist und wie viel Platz Laufwerk C: hat. Beende die Aufzeichnung, und schau in die Datei.",
  "key": "Vor dem ersten Befehl: Start-Transcript. Nach dem letzten: Stop-Transcript.",
  "linux": "Der Befehl `script` tut dasselbe.",
  "anatomy": [
   "fang an mitzuschreiben",
   "in diese Datei",
   "und hör auf"
  ]
 },
 "s2-compare": {
  "title": "Vergleiche mit einem gesunden",
  "body": "„Bei allen geht es, nur bei mir nicht.“ Das ist ein Geschenk. Es heißt, dass es irgendwo einen Computer gibt, auf dem alles stimmt, und dass du nur den Unterschied finden musst.\n\n`Compare-Object` legt zwei Listen nebeneinander und zeigt nur, was nicht gleich ist. Der kleine Pfeil nennt dir die Seite: `<=` gibt es nur links, `=>` nur rechts. Es funktioniert mit den Zeilen einer Datei, mit Namen von Diensten, mit installierten Programmen, mit allem, was eine Liste ist.\n\nWähle den gesunden Computer gut aus: dasselbe Modell, dieselbe Abteilung, dieselbe Version. Je mehr sie gemeinsam haben, desto weniger Unterschiede bleiben übrig, die keine Rolle spielen.",
  "task": "Das Kundenprogramm läuft auf `WS-021`, aber nicht auf `WS-033`. Vergleiche die Datei `C:\\ProgramData\\HarborCRM\\crm.ini` beider Computer. Schreibe den falschen Servernamen (nur den Namen, etwa `xxx.harborpine.example`) in `C:\\Reports\\difference.txt`.",
  "key": "Wenn es bei jemand anderem geht, such nicht den Fehler. Such den Unterschied.",
  "linux": "`diff`, und es kann auch Objekte vergleichen.",
  "anatomy": [
   "der gesunde",
   "der andere",
   "nur die Unterschiede"
  ]
 },
 "s2-sc-strange": {
  "title": "Szenario: Er ist schon wieder komisch",
  "body": "Wieder Tomas, `BR2-WS07`. Diesmal ist er genau. „Ich kann meine Inventur nicht speichern. Da steht, es ist kein Platz. Und der Lüfter klingt wie ein Hubschrauber.“\n\nZwei Symptome. Sie könnten eine Ursache haben. Die Scannersoftware spinne seit drei Tagen, fügt er hinzu, und das ist der Satz, der zuletzt kam.",
  "key": "Erst stoppen, was die Festplatte füllt, dann die Festplatte leeren.",
  "hint": "Beende zuerst das Programm. Eine Datei, in die noch geschrieben wird, kommt schneller zurück, als du sie löschen kannst.",
  "goals": [
   "Finde das Programm, das den Prozessor beschäftigt, und beende es.",
   "Mach die Festplatte frei: Mehr als 50 GB müssen verfügbar sein.",
   "Lösche nichts, was Tomas gehört: Seine Dokumente und `notes.txt` müssen überleben.",
   "Schreibe `C:\\Reports\\tomas.txt` mit den Zeilen `Symptom:`, `Cause:`, `Fix:` und `Verified:`."
  ]
 },
 "s2-sc-label": {
  "title": "Szenario: Der Etikettendrucker",
  "body": "Lucia im Lager hat einen Lastwagen vor dem Tor und keine Etiketten. „Ich drücke auf Drucken, und nichts passiert. Der Drucker ist an, er hat sogar ein grünes Licht.“\n\nGestern Abend wurde der Drucker auf Garantie ausgetauscht, und ein Kollege hat die Warteschlange auf `PRN01` neu eingerichtet, aus dem Gedächtnis. Laut DNS heißt das Gerät `PRT-BR2`.",
  "key": "Das Gerät geht, und die Warteschlange geht. Dann sieh dir die Leitung dazwischen an.",
  "hint": "Vergleiche zwei Adressen: die, die das DNS kennt, und die, die die Warteschlange benutzt.",
  "goals": [
   "Zeige, dass das Gerät auf Port 9100 antwortet.",
   "Finde heraus, an welche Adresse die Warteschlange `BR2-Labels` auf `PRN01` ihre Daten schickt.",
   "Korrigiere den Anschluss des Druckers. Die wartenden Aufträge dürfen nicht verloren gehen."
  ]
 },
 "s2-sc-onlyme": {
  "title": "Szenario: Bei allen geht es, nur bei mir nicht",
  "body": "Priya kann das Kundenprogramm auf `WS-033` nicht öffnen. Daniel sitzt neben ihr, an `WS-021`, und bei ihm läuft alles. Dieselbe Version, dieselbe Abteilung.\n\nSuch nicht den Fehler. Such den **Unterschied**. Es geht um den Dienst `HarborCRM` und seine Einstellungen in `C:\\ProgramData\\HarborCRM\\crm.ini`. Es kann mehr als einen Unterschied geben.",
  "key": "Ein gesunder Nachbar ist das beste Handbuch.",
  "hint": "Stell den gesunden Computer neben den kranken: die Datei, den Status, den Starttyp.",
  "goals": [
   "Vergleiche die Einstellungsdatei beider Computer.",
   "Die Einstellungen auf `WS-033` sind dieselben wie auf `WS-021`.",
   "Der Dienst läuft auf `WS-033` und startet von selbst, wie auf dem anderen."
  ]
 },
 "s2-check": {
  "title": "Wissenstest: Support aus der Ferne",
  "q": [
   [
    "Was sagst du einer Person, bevor du ihren Computer neu startest?",
    [
     "Was du tun wirst, warum, und dass sie ihre Arbeit speichern soll",
     "Nichts, um Zeit zu sparen",
     "Die technische Ursache",
     "Dass sie selbst schuld ist"
    ],
    "Ungespeicherte Arbeit geht verloren, und das Vertrauen auch."
   ],
   [
    "`quser /server:TS01` zeigt eine Sitzung im Zustand `Disc`. Was heißt das?",
    [
     "Die Person hat das Fenster geschlossen, sich aber nicht abgemeldet",
     "Die Festplatte ist voll",
     "Die Person arbeitet",
     "Das Konto ist deaktiviert"
    ],
    "Die Sitzung und alle ihre Programme laufen noch."
   ],
   [
    "Warum meidest du `Win32_Product` bei einer Softwareliste?",
    [
     "Es ist langsam und kann Reparaturen der Pakete auslösen",
     "Es zeigt nur Software von Microsoft",
     "Es braucht eine Internetverbindung",
     "Es löscht alte Versionen"
    ],
    "Die Uninstall-Schlüssel in der Registrierung zu lesen ist schnell und hat keine Nebenwirkungen."
   ],
   [
    "Wie installierst du ein Paket aus `\\\\FS01\\Software` auf einem entfernten Computer?",
    [
     "Auf den Computer kopieren, dann dort lokal mit `msiexec` installieren",
     "`msiexec` in einer entfernten Sitzung mit dem Pfad der Freigabe starten",
     "Es per E-Mail schicken",
     "Die Freigabe im Browser öffnen"
    ],
    "Aus einer entfernten Sitzung wäre der Pfad zur Freigabe ein zweiter Sprung."
   ],
   [
    "Ein Dokument in der Warteschlange hat den Zustand `Error`, und drei andere warten dahinter. Was tust du?",
    [
     "Diesen einen Auftrag entfernen",
     "Den Druckserver neu starten",
     "Den Drucker löschen",
     "Alle Aufträge entfernen"
    ],
    "Der kleinste Schritt, der das Problem löst, ist der richtige."
   ],
   [
    "Was bringt dir `Restart-Computer -Wait -For PowerShell`?",
    [
     "Der Prompt kommt zurück, wenn der Rechner wieder Befehle annimmt",
     "Einen Neustart, der wartet, bis der Benutzer zustimmt",
     "Einen Neustart nur von PowerShell",
     "Einen Neustart in der Nacht"
    ],
    "Dann kannst du mit dem nächsten Befehl die Dienste prüfen."
   ],
   [
    "Jemand bittet dich um Administratorrechte. Was fragst du zuerst?",
    [
     "„Was möchten Sie tun, wenn Sie sie haben?“",
     "„Welches Kennwort hätten Sie gern?“",
     "„Wozu brauchen Sie das schon wieder?“",
     "„Für wie viele Tage?“"
    ],
    "Menschen bringen dir Lösungen. Frag nach der Aufgabe dahinter."
   ],
   [
    "„Bei allen geht es, nur bei mir nicht.“ Was ist der schnellste Weg?",
    [
     "Den Computer mit einem vergleichen, auf dem es geht",
     "Windows neu installieren",
     "Das Handbuch des Programms lesen",
     "Warten, bis es auch anderen passiert"
    ],
    "Irgendwo gibt es einen gesunden Computer. Du brauchst nur den Unterschied."
   ],
   [
    "Was solltest du dir über `Start-Transcript` merken?",
    [
     "Es schreibt auch Kennwörter auf, die du im Klartext tippst",
     "Es funktioniert nur auf Servern",
     "Es macht jeden Befehl langsamer",
     "Es schickt die Datei an Microsoft"
    ],
    "Es schreibt alles auf. Benutze für Kennwörter Get-Credential."
   ]
  ]
 }
};
