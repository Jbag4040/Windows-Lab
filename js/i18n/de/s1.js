/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s1, de. The fields are explained at fill() in js/i18n.js.
export default {
 "s-welcome": {
  "title": "Der Stuhl ist weg",
  "body": "In Teil 1 hast du vor dem Computer gesessen, den du repariert hast. Das war bequem, und so sieht der Beruf nicht aus. Die Server von Harborpine stehen in einem Raum, den niemand ohne Grund betritt. Das Lager ist zwei Stunden entfernt. Der Mensch, der Hilfe braucht, ist am Telefon, und zwischen dir und dem Problem liegen ein Netzwerk, eine Firewall und eine Frage des Vertrauens: Warum sollte dieser Rechner dir gehorchen?\n\nDieser Teil beantwortet die Fragen in der Reihenfolge, in der die Arbeit sie stellt. Zuerst lernst du, einen Rechner zu erreichen und Befehle auf ihm auszuführen. Dann benutzt du das für Menschen, die Hilfe brauchen, für Konten, für das Netzwerk selbst, für Server, für die Sicherheit, und zuletzt, damit der Rechner es ohne dich tut.\n\nDu übernimmst hier eine neue Rolle. Ab jetzt sitzt du an `ADM01`, einem Server, der nur für die Verwaltung da ist, und du bist als `adm-{user}` angemeldet, mit deinem administrativen Konto. Das Fenster hat erhöhte Rechte. Das heißt, dass keine Frage mehr kommt, bevor etwas passiert. Du wolltest die Schlüssel, und hier sind sie.\n\n## Die elf Kapitel\n\n- **1. Grundlagen der Fernarbeit:** Sitzungen, ein Befehl auf vielen Rechnern, SSH, Remote Desktop\n- **2. Support aus der Ferne:** Einordnen, Software, Drucker und Menschen\n- **3. Active Directory:** Konten, Gruppen, Richtlinien, Domänencontroller\n- **4. Netzwerkdienste:** DNS, DHCP, Routing, ein Switch, Pakete\n- **5. Server und Dateien:** Rollen, Festplatten, Freigaben, Websites, Zertifikate\n- **6. Sicherheit:** Spuren, Kennwörter, Härtung, begrenzte Rechte\n- **7. Microsoft 365:** Entra ID, E-Mail, Lizenzen und Geräte, die nie im Gebäude sind\n- **8. Überwachung:** messen, vergleichen und eine Nacht verstehen\n- **9. Automatisierung:** Skripte, denen andere vertrauen können\n- **10. Virtuelle Maschinen und Wiederherstellung:** Prüfpunkte, Sicherungen, der Weg zurück\n- **11. Berufspraxis:** Änderungen, Dokumentation, die erste Nacht in Bereitschaft\n\nJede Lektion beginnt mit einem frischen Netzwerk, du kannst Harborpine also so oft kaputt machen, wie du es brauchst. Versuch, es mindestens einmal zu brauchen."
 },
 "s1-trust": {
  "title": "Drei Wege in einen Rechner, den du nie sehen wirst",
  "body": "Es gibt drei Türen in einen entfernten Windows-Rechner, und jede hat ihren eigenen Charakter.\n\n**PowerShell-Remoting** ist der Haupteingang. Es benutzt ein Protokoll namens WinRM auf Port **5985**, oder 5986 mit HTTPS, und es trägt Objekte in beide Richtungen. Es ist für einen Befehl auf hundert Rechnern gemacht. Der Name des Ports lässt es nicht vermuten, aber auch auf 5985 ist der Inhalt verschlüsselt, wenn die Rechner zu einer Domäne gehören.\n\n**SSH** ist der Besucher aus der Unix-Welt, und Windows hat seine Sprache gelernt. Es hört auf Port **22**, es funktioniert zwischen allen Systemen, und es ist als Einziges der drei auch für einen Netzwerk-Switch verständlich.\n\n**Remote Desktop** auf Port **3389** gibt dir den ganzen Bildschirm mit einer Maus. Es ist wunderbar für Programme, die nichts als Fenster haben, und furchtbar für alles, was du mehr als einmal tun musst. Es ist auch die Tür, die Angreifer zuerst probieren, also bleibt sie überall geschlossen, wo niemand sie braucht.\n\nHinter allen dreien steht dieselbe Frage: Wer bist du, und wer sagt das? In einer Domäne bürgt der Domänencontroller für dich, mit einem System, das nach dem dreiköpfigen Hund benannt ist, der die Unterwelt bewacht: **Kerberos**. Es arbeitet mit Namen, nicht mit Adressen. Deshalb gelingt `Enter-PSSession WEB01` sofort, während `Enter-PSSession 10.20.0.30` sich über vertrauenswürdige Hosts beschwert. Benutze Namen. Kerberos redet nicht mit Zahlen.\n\nUnd eine Regel über dich selbst. Du hast zwei Konten. Mit dem gewöhnlichen liest du E-Mails und öffnest Webseiten. Mit dem administrativen verwaltest du, und sonst nichts. Wenn sich ein vergifteter Anhang unter deinem gewöhnlichen Konto öffnet, hat ein Mensch einen schlechten Tag. Öffnet er sich unter dem anderen, hat ihn die Firma."
 },
 "s1-cred": {
  "title": "Der richtige Ausweis für die Aufgabe",
  "body": "Du sitzt an deinem Arbeitsplatzrechner, angemeldet mit deinem **gewöhnlichen** Konto. Versuch von hier aus, einen Befehl auf einem Server auszuführen: `Invoke-Command -ComputerName WEB01 -ScriptBlock { hostname }`. Das Netzwerk funktioniert, der Dienst antwortet, und trotzdem liest du „Access is denied“. Das ist richtig so. Dein gewöhnliches Konto hat auf einem Server nichts zu suchen.\n\n`Get-Credential` fragt nach einem anderen Konto und bewahrt Name und Kennwort in einem sicheren Objekt auf. Du legst es in eine Variable und gibst es den Befehlen mit, die es brauchen, mit `-Credential $cred`. Nur diese Befehle laufen mit dem stärkeren Konto. Alles andere in deinem Fenster bleibt gewöhnlich, und genau darum geht es.",
  "task": "Führe `hostname` auf `WEB01` mit deinem gewöhnlichen Konto aus und lies den Fehler. Lege dann die Anmeldedaten von `HARBORPINE\\adm-{user}` in eine Variable, und führe es mit diesen Anmeldedaten noch einmal aus.",
  "key": "Zwei Konten: eines für die Post, eines für die Rechner. Niemals mischen.",
  "linux": "Du würdest `ssh admin@web01 hostname` schreiben. Hier ist das Konto ein Objekt, das du wieder benutzen kannst.",
  "anatomy": [
   "einmal fragen, in einer Variable behalten",
   "auf diesem Server",
   "als dieses Konto",
   "führe das aus"
  ]
 },
 "s1-enable": {
  "title": "Öffne die Tür für das Remoting",
  "body": "Windows **Server** nimmt PowerShell-Remoting von Anfang an an. Windows auf einem **Arbeitsplatzrechner** nicht, und jemand muss es erlauben. `Enable-PSRemoting` in einem Fenster mit erhöhten Rechten erledigt alles auf einmal: Es startet den Dienst `WinRM`, stellt ihn auf automatischen Start und öffnet die Firewall für Port 5985.\n\n`Test-WSMan NAME` ist die Frage „Bist du bereit?“, ohne sich anzumelden. Kommen ein paar Zeilen über das Protokoll zurück, wird das Remoting funktionieren. In einer Firma würdest du dafür nicht von Tisch zu Tisch gehen. Die Gruppenrichtlinie erledigt es für alle Rechner, wie du in Kapitel 3 sehen wirst. Aber einmal solltest du es von Hand getan haben, damit du weißt, welche drei Dinge stimmen müssen: **Dienst, Starttyp, Firewall**.",
  "task": "Prüfe, ob dieser Arbeitsplatzrechner antwortet (`Test-WSMan localhost`). Aktiviere das Remoting. Prüfe noch einmal, und kontrolliere mit `Get-Service`, dass `WinRM` automatisch startet.",
  "key": "Remoting braucht drei Dinge: den Dienst, seinen Starttyp und die Firewallregel.",
  "linux": "Das ist der Moment, in dem du `openssh-server` installierst und Port 22 öffnest."
 },
 "s1-enter": {
  "title": "Tritt in den Rechner ein",
  "body": "`Enter-PSSession WEB01` öffnet eine Sitzung auf dem Server, und von da an läuft alles, was du tippst, **dort**. Der Prompt wird zu `[WEB01]: PS C:\\...>`. Das Wort in eckigen Klammern ist das wichtigste Wort auf deinem Bildschirm. Im falschen Fenster sind mehr Server aus Versehen neu gestartet worden als durch irgendeinen Virus.\n\nIn der Sitzung hast du die Festplatte, die Dienste und die Protokolle des Servers, aber keinen Desktop. `notepad` würde ein Fenster öffnen, das niemand sieht, also geht es nicht. Sieh dich um, tu, wofür du gekommen bist, und geh mit `exit` oder `Exit-PSSession`. Eine interaktive Sitzung ist zum Erkunden da. Für alles, was du schon kannst, gibt es in der nächsten Lektion ein besseres Werkzeug.",
  "task": "Betritt eine Sitzung auf `WEB01`. Frage nach dem `hostname`, sieh dir den Dienst `W3SVC` (den Webserver) und die letzten 3 Ereignisse des System-Protokolls an. Dann verlasse sie.",
  "key": "Lies den Namen in den Klammern. Jedes Mal. Vor Enter.",
  "linux": "Das ist `ssh web01`, mit Objekten statt Text."
 },
 "s1-many": {
  "title": "Ein Satz, viele Rechner",
  "body": "`Invoke-Command` schickt einen Skriptblock an einen oder an tausend Rechner, und zwar **gleichzeitig**, und sammelt die Antworten ein. `-ComputerName WEB01, FS01` nennt die Ziele, die geschweiften Klammern enthalten die Arbeit. PowerShell hängt an jedes Ergebnis die Eigenschaft `PSComputerName` an, damit du weißt, wer was gesagt hat.\n\nDenk darüber nach, wo die Arbeit geschieht. In `Invoke-Command FS01 { Get-Service | Where-Object Status -eq Stopped }` filtert der Server und schickt dir fünf Objekte. Steht der Filter außerhalb der Klammern, schickt der Server alle, und du filterst zu Hause. Beides ergibt dasselbe. Nur das Erste ist höflich zum Netzwerk. **Links filtern** hat jetzt eine zweite Bedeutung: dort filtern.",
  "task": "Frage `DC01`, `FS01`, `WEB01` und `PRN01` mit **einem** Befehl nach ihrem letzten Start (`Get-CimInstance Win32_OperatingSystem`, innerhalb der Klammern). Exportiere den Computernamen und die Startzeit nach `C:\\Reports\\boot.csv`.",
  "key": "Innerhalb der Klammern ist dort. Außerhalb der Klammern ist hier.",
  "linux": "Eine Schleife über `ssh`, oder Ansible im Ad-hoc-Modus, schon eingebaut und parallel.",
  "anatomy": [
   "auf beiden Rechnern gleichzeitig",
   "führe das dort drüben aus",
   "und sieh dir die Antworten hier an"
  ]
 },
 "s1-using": {
  "title": "Nimm etwas mit",
  "body": "Der andere Rechner kennt deine Variablen nicht. `$name = 'Spooler'; Invoke-Command WEB01 { Get-Service $name }` fragt nach einem Dienst ohne Namen, weil `$name` dort drüben leer ist. Schreib `$using:name`, und PowerShell nimmt den Wert von hier und packt ihn in den Koffer.\n\nDer zweite Weg ist ein `param`-Block mit `-ArgumentList`, den du in älteren Skripten sehen wirst. Brauchst du mehrere Schritte auf demselben Rechner, öffne eine Sitzung, die bleibt: `$s = New-PSSession WEB01`. Jedes `Invoke-Command -Session $s` läuft am selben Ort, erinnert sich an seine Variablen und spart die Zeit einer neuen Anmeldung. `Copy-Item file -ToSession $s` schickt Dateien hindurch, auch wenn es keine Dateifreigabe gibt. Schließe sie mit `Remove-PSSession $s`.",
  "task": "Lege den Namen `Spooler` in eine Variable und frage `PRN01` mit `$using:` nach diesem Dienst. Öffne dann eine Sitzung `$s` zu `WEB01`, erstelle dort den Ordner `C:\\Tools`, kopiere `C:\\Windows\\win.ini` von hier durch die Sitzung hinein, und schließe die Sitzung.",
  "key": "$using: packt einen Wert von hier in den Koffer.",
  "linux": "Bei `ssh` würdest du mit Anführungszeichen kämpfen, um eine Variable zu übergeben. `$using:` erspart dir diesen Kampf.",
  "anatomy": [
   "ein Wert hier",
   "auf dem anderen Rechner",
   "nimm den Wert von hier"
  ]
 },
 "s1-hop": {
  "title": "Der zweite Sprung",
  "body": "Hier ist der Fehler, der jeden Windows-Administrator schon einen Abend gekostet hat. Aus einer Sitzung auf `WEB01` versuchst du, eine Datei auf `FS01` zu öffnen, und es heißt „Access is denied“. Dasselbe Konto öffnet dieselbe Datei von deinem Schreibtisch aus. Mit den Berechtigungen ist alles in Ordnung.\n\nDie Erklärung: `WEB01` weiß, **dass** du du bist, weil die Domäne es gesagt hat. Aber dein Kennwort hast du ihm nicht gegeben, also kann es einem dritten Rechner deine Identität nicht beweisen. Das ist der **zweite Sprung** (second hop), und er ist ein Schutz. Sonst könnte jeder Server, den du besuchst, in deinem Namen handeln. Die beste Antwort ist, den Sprung zu vermeiden: Frag beide Rechner von deinem Schreibtisch aus, oder trag die Datei mit zwei Sitzungen selbst hinüber. Es gibt einen Schalter, der das Kennwort mitschickt (CredSSP). Lass die Finger davon, denn ein übernommener Server besäße dann dein administratives Konto.",
  "task": "Sieh dir den Fehler an: Führe `Get-ChildItem \\\\FS01\\Software` **auf** `WEB01` aus. Löse es dann ohne zweiten Sprung: Kopiere `vpn-client.msi` von `\\\\FS01\\Software` nach `C:\\Windows\\Temp` auf `WEB01`, und arbeite dabei von deinem Schreibtisch aus.",
  "key": "Schick dein Kennwort nicht auf Reisen. Geh selbst an beide Orte.",
  "linux": "Bei SSH ist es die Frage der Agent-Weiterleitung, und der Rat ist derselbe: lieber nicht, wenn du darum herumgehen kannst.",
  "anatomy": [
   "die Domäne bürgt für dich",
   "erster Sprung: geht",
   "zweiter Sprung: WEB01 kann nicht für dich bürgen"
  ]
 },
 "s1-ssh": {
  "title": "SSH, mit einem Schlüssel",
  "body": "Windows Server 2025 enthält schon einen OpenSSH-Server, aber er ist ausgeschaltet. Starte den Dienst `sshd`, stell ihn auf automatisch, und erlaube Port 22 in der Firewall. Danach funktioniert `ssh adm-{user}@WEB01` von Windows, Linux und einem Telefon aus.\n\nKennwörter kann man erraten, Schlüssel nicht. `ssh-keygen -t ed25519` erzeugt ein Paar. Die private Hälfte bleibt in deinem Ordner `.ssh` und verlässt diesen Rechner nie. Die öffentliche Hälfte (`.pub`) geht auf den Server. Windows hat hier eine besondere Regel, die Linux-Leute überrascht: Für Mitglieder der Gruppe **Administrators** liegen die Schlüssel nicht im Benutzerordner, sondern in einer Datei für alle: `C:\\ProgramData\\ssh\\administrators_authorized_keys`.",
  "task": "Auf `WEB01`: Starte `sshd`, stell es auf automatisch, und erlaube TCP-Port 22 eingehend. Erzeuge hier mit `ssh-keygen -t ed25519` ein Schlüsselpaar. Leg deinen öffentlichen Schlüssel in die richtige Datei auf `WEB01`, und führe `ssh adm-{user}@WEB01 hostname` aus.",
  "key": "Der private Schlüssel reist nie. Für Administratoren geht der öffentliche nach ProgramData.",
  "linux": "Dieselben Werkzeuge, bis auf `administrators_authorized_keys`, das für Administratoren an die Stelle von `~/.ssh/authorized_keys` tritt.",
  "anatomy": [
   "verbinde",
   "als dieser Benutzer, mit diesem Rechner",
   "führe einen Befehl aus und komm zurück"
  ]
 },
 "s1-rdp": {
  "title": "Remote Desktop öffnen und wieder schließen",
  "body": "Manchmal hat ein Programm nichts als Fenster, und du brauchst den Bildschirm. Remote Desktop ist standardmäßig ausgeschaltet, und es braucht zwei Schritte, um es zu öffnen. In der Registrierung muss der Wert `fDenyTSConnections` auf `0` stehen: Es ist erlaubt, wenn es nicht verweigert wird. Und die Firewallgruppe `Remote Desktop` muss aktiviert sein.\n\nBeides geht aus der Ferne in einem einzigen `Invoke-Command`. Dann verbindet `mstsc /v:WEB01`. Wenn du fertig bist, mach die Tür wieder zu. Ein Remote-Desktop-Port, der vor zwei Jahren „nur für heute“ geöffnet wurde, ist einer der häufigsten Eingänge für Angreifer. `quser /server:WEB01` zeigt, wer angemeldet ist, und auch, wer nur getrennt hat und die Sitzung weiterlaufen lässt.",
  "task": "Erlaube Remote Desktop auf `WEB01` (Registrierung und Firewall) und beweise es mit `Test-NetConnection WEB01 -Port 3389`. Schließe es dann wieder: Wert `1`, Firewallgruppe deaktiviert.",
  "key": "fDeny = 0 heißt erlaubt. Und wer eine Tür öffnet, schließt sie auch.",
  "linux": "Es gibt kein Gegenstück von gleicher Beliebtheit. X11-Forwarding hat es nie ins Büro geschafft.",
  "anatomy": [
   "in diesem Registrierungsschlüssel",
   "Verbindungen nicht verweigern",
   "und die Firewall dafür öffnen"
  ]
 },
 "s1-cim": {
  "title": "Fragen, ohne einzuziehen",
  "body": "`Invoke-Command` zieht für einen Moment in den anderen Rechner ein und führt dort etwas aus. Oft willst du gar nichts ausführen. Du willst nur etwas wissen: wie viel Speicher, welches Modell, seit wann. Dafür gibt es einen leiseren Weg. `Get-CimInstance` fragt die **Datenbank**, die jedes Windows über sich selbst führt, und es kann über das Netzwerk fragen.\n\nDie Tabellen haben lange Namen. `Win32_OperatingSystem` kennt die Version und den letzten Start. `Win32_ComputerSystem` kennt das Modell und den Speicher. `Win32_BIOS` kennt die Seriennummer. `Win32_LogicalDisk` kennt die Laufwerke.\n\nHast du mehrere Fragen an dieselben Rechner, öffne einmal eine **CIM-Sitzung** und benutze sie wieder. Die Anmeldung geschieht dann einmal und nicht jedes Mal. Viele andere Befehle kennen den Parameter `-CimSession` ebenfalls: `Get-Volume`, `Get-NetAdapter`, `Get-SmbShare`, `Get-ScheduledTask`.",
  "task": "Öffne CIM-Sitzungen zu `WS-021`, `WS-033` und `WS-047`. Lies durch sie das Betriebssystem (`Win32_OperatingSystem`) und das BIOS (`Win32_BIOS`) aus. Speichere `PSComputerName` und `SerialNumber` in `C:\\Reports\\serials.csv`. Schließe dann die Sitzungen.",
  "key": "Um etwas zu wissen: Get-CimInstance. Um etwas zu tun: Invoke-Command.",
  "linux": "So etwas gibt es dort nicht ganz. Die nächsten Verwandten sind `dmidecode`, `/proc` und `/sys`, gesammelt in einer Datenbank mit einer Sprache.",
  "anatomy": [
   "öffne zwei Sitzungen",
   "lies diese Tabelle",
   "auf beiden Rechnern",
   "schließe sie wieder"
  ]
 },
 "s1-carry": {
  "title": "Dateien durch die Tür tragen",
  "body": "Manchmal muss eine Datei auf den anderen Rechner oder von dort kommen. Der alte Weg ist die administrative Freigabe: `\\\\WS-021\\C$` ist Laufwerk C: des anderen Computers, offen nur für Administratoren. `Copy-Item` behandelt sie wie jeden Ordner. Sie braucht Port 445.\n\nIn vielen Netzwerken ist dieser Port zwischen den Computern geschlossen, und das zu Recht, denn Schadsoftware liebt ihn. Dann schickst du die Datei durch die Tür, die schon offen ist: die Sitzung. `Copy-Item -ToSession $s` trägt sie hin, und `-FromSession $s` bringt sie zurück.\n\nAchte auf die Richtung. Der Pfad am Anfang gehört immer zu der Seite, auf der die Datei **ist**, und `-Destination` gehört zu der Seite, auf die sie **geht**.",
  "task": "Öffne eine Sitzung zu `WS-021`. Hole `C:\\Logs\\agent.log` von dort nach `C:\\Reports` auf deinem Computer. Trage dann `C:\\Reports\\agent.conf` nach `C:\\ProgramData` auf `WS-021`. Schließe die Sitzung.",
  "key": "ToSession trägt hin, FromSession bringt zurück. Der erste Pfad ist dort, wo die Datei ist.",
  "linux": "`scp file host:` und `scp host:file .`, nur dass die Sitzung eine Variable ist.",
  "anatomy": [
   "öffne eine Sitzung",
   "diese Datei von hier",
   "in diesen Ordner dort",
   "durch diese Tür"
  ]
 },
 "s1-winrs": {
  "title": "Der kleine alte Schlüssel",
  "body": "Eines Tages sitzt du an einem Rechner, auf dem es nur eine Eingabeaufforderung gibt, oder du findest eine Batchdatei von 2009, die niemand anzufassen wagt. Dafür gibt es **winrs**: die kleine Schwester des Remotings, für `cmd`. Sie benutzt denselben Dienst und denselben Port 5985.\n\n`winrs -r:WS-021 ipconfig` führt dort einen Befehl aus und zeigt die Antwort hier. Du bekommst Text, keine Objekte. Für einen schnellen Blick reicht das, und es ist leicht zu tippen.\n\nManche der alten Werkzeuge brauchen nicht einmal das. `tasklist /s WS-021`, `query user /server:WS-021`, `sc \\\\WS-021 query Spooler`, `shutdown /m \\\\WS-021`: Sie fragen alle selbst, über andere Ports. Beachte, dass jedes den Namen des Computers auf seine eigene Weise schreibt. PowerShell wurde für Leute erfunden, die davon genug hatten.",
  "task": "In der Eingabeaufforderung: Führe `hostname` und `ipconfig` mit `winrs` auf `WS-033` aus. Frage dann denselben Computer mit `tasklist /s` nach seinen Prozessen und mit `sc` nach seinem Dienst `Spooler`.",
  "key": "winrs für einen schnellen Blick aus cmd. Für alles andere: Invoke-Command.",
  "linux": "`ssh host command`, und sonst nichts.",
  "anatomy": [
   "ausführen über WinRM",
   "auf diesem Rechner",
   "diesen Befehl"
  ]
 },
 "s1-sc-silent": {
  "title": "Szenario: Der Server, der dich nicht hereinlässt",
  "body": "`Invoke-Command PRN01 { hostname }` ging gestern noch. Heute weigert sich der Druckserver. Die Leute können weiterhin drucken, also lebt er. Jemand hat letzte Nacht „die Sicherheit verbessert“, und dieser Jemand sitzt im Flugzeug.\n\nDer Haupteingang ist von innen verschlossen. Aber Windows hatte lange vor PowerShell Werkzeuge für die Ferne, und sie benutzen eine andere Tür. Denk an den alten Befehl, der einen Namen mit zwei Backslashes davor annimmt.",
  "key": "Kenne immer eine zweite Tür. sc.exe \\\\NAME öffnet, wenn PowerShell es nicht kann.",
  "hint": "sc.exe \\\\SERVER spricht direkt mit der Dienstverwaltung, über RPC. Es braucht kein WinRM.",
  "goals": [
   "Zeige, dass der Server lebt, Port 5985 aber nicht antwortet.",
   "Finde die Ursache mit einem Werkzeug, das kein WinRM braucht.",
   "Repariere den Dienst, sodass er jetzt und nach einem Neustart läuft.",
   "Beweise es: Führe `hostname` auf `PRN01` über PowerShell-Remoting aus."
  ]
 },
 "s1-sc-inventory": {
  "title": "Szenario: Was haben wir eigentlich?",
  "body": "Die Versicherung will wissen, welche Server Harborpine besitzt, welche Windows-Version sie haben und wie viel Platz auf ihren Systemlaufwerken frei ist. „Bis zwölf Uhr“, schreibt die E-Mail, die um 11:20 Uhr ankam.\n\nFrag sie alle auf einmal: `DC01`, `DC02`, `FS01`, `WEB01`, `PRN01` und `HV01`. Einer wird gerade in einen anderen Schrank umgezogen und wird nicht antworten. Auch das sollte die Versicherung erfahren, statt eine Liste zu bekommen, in der stillschweigend ein Rechner fehlt.",
  "key": "Ein Bericht muss sagen, was er nicht weiß. Eine fehlende Zeile ist eine Lüge aus Höflichkeit.",
  "hint": "Baue innerhalb der Klammern ein [pscustomobject] mit drei Eigenschaften. Vergleiche dann deine Liste mit den Namen, die zurückkamen.",
  "goals": [
   "Erstelle `C:\\Reports\\servers.csv` mit einer Zeile für jeden Server, der antwortet. Sie muss den Namen, die Windows-Version (`Caption`) und den freien Platz auf Laufwerk C enthalten.",
   "Schreibe die Namen der Server, die nicht geantwortet haben, in `C:\\Reports\\missing.txt`."
  ]
 },
 "s1-sc-fivefiles": {
  "title": "Szenario: Fünf Dateien mit demselben Namen",
  "body": "Der Lieferant des Etikettenprogramms will das Protokoll jedes Arbeitsplatzrechners sehen. „Bitte schicken Sie uns die fünf Dateien.“ Auf jedem der Computer `WS-021`, `WS-033`, `WS-047`, `BR2-WS03` und `BR2-WS07` heißt es `C:\\ProgramData\\LabelHub\\service.log`.\n\nFünfmal derselbe Name: Wenn du sie einfach in einen Ordner kopierst, ist am Ende eine übrig. Gib jeder den Namen ihres Computers.",
  "key": "Von vielen einsammeln und die Herkunft in den Namen schreiben.",
  "hint": "Eine Schleife über die Namen, und der Name des Computers im Namen des Ziels.",
  "goals": [
   "Hole alle fünf Protokolle nach `C:\\Reports\\logs`, mit dem Namen des Computers im Dateinamen (zum Beispiel `WS-021.log`).",
   "Finde heraus, auf welchen Computern es ein `ERROR` gibt, und schreibe ihre Namen in `C:\\Reports\\label-errors.txt`, einen pro Zeile.",
   "Du hast auf den Computern nichts verändert."
  ]
 },
 "s1-check": {
  "title": "Wissenstest: Grundlagen der Fernarbeit",
  "q": [
   [
    "Welchen Port benutzt PowerShell-Remoting standardmäßig?",
    [
     "5985",
     "3389",
     "22",
     "443"
    ],
    "5985 ist WinRM über HTTP, mit verschlüsseltem Inhalt in einer Domäne. 5986 ist WinRM über HTTPS."
   ],
   [
    "`Invoke-Command WEB01 { Get-Service $name }` liefert nichts Brauchbares, obwohl `$name` einen Wert hat. Warum?",
    [
     "Die Variable gibt es nur hier; schreib `$using:name`",
     "Den Dienst gibt es nicht",
     "Remoting verbietet Variablen",
     "Die geschweiften Klammern müssten runde sein"
    ],
    "Der Skriptblock läuft an einem anderen Ort. `$using:` nimmt den Wert mit."
   ],
   [
    "Warum scheitert `Enter-PSSession 10.20.0.30`, wenn `Enter-PSSession WEB01` funktioniert?",
    [
     "Kerberos arbeitet mit Namen; eine Adresse braucht TrustedHosts oder HTTPS",
     "Die Adresse ist falsch",
     "Port 5985 ist für Adressen geschlossen",
     "DNS ist kaputt"
    ],
    "Die Domäne kann für einen Namen bürgen, nicht für eine Zahl."
   ],
   [
    "In einer Sitzung auf WEB01 kannst du eine Freigabe auf FS01 nicht öffnen, von deinem Schreibtisch aus schon. Was ist das?",
    [
     "Der zweite Sprung: WEB01 kann FS01 deine Identität nicht beweisen",
     "Eine falsche Berechtigung auf der Freigabe",
     "Eine Firewall zwischen den Servern",
     "Ein fehlender Laufwerksbuchstabe"
    ],
    "Dein Kennwort wurde WEB01 nicht geschickt, und das ist gut so."
   ],
   [
    "Wo muss der Filter stehen, um das Netzwerk zu schonen?",
    [
     "Innerhalb der Klammern von `Invoke-Command`",
     "Nach `Invoke-Command`, auf deiner Seite",
     "In einem eigenen Skript",
     "In der Exportdatei"
    ],
    "Innerhalb der Klammern filtert der entfernte Rechner und schickt nur das Ergebnis."
   ],
   [
    "WinRM auf einem Server ist gestoppt. Wie startest du es aus der Ferne?",
    [
     "`sc.exe \\\\SERVER start WinRM`",
     "`Enter-PSSession SERVER`",
     "`Invoke-Command SERVER { Start-Service WinRM }`",
     "`Test-WSMan SERVER`"
    ],
    "Die anderen drei brauchen selbst WinRM. `sc.exe` benutzt RPC."
   ],
   [
    "Du willst nur die Seriennummern von drei Computern wissen. Was passt am besten?",
    [
     "`Get-CimInstance Win32_BIOS -ComputerName ...`",
     "`Enter-PSSession`, dreimal",
     "`Restart-Computer`",
     "`Copy-Item -FromSession`"
    ],
    "Um etwas zu wissen, frag die Datenbank des Rechners. Einziehen ist nicht nötig."
   ],
   [
    "Port 445 zwischen dir und einem Computer ist geschlossen, aber Remoting geht. Wie bringst du eine Datei dorthin?",
    [
     "`Copy-Item ... -ToSession $s`",
     "`Copy-Item ... \\\\PC\\C$`",
     "Port 445 für alle öffnen",
     "Das ist nicht möglich"
    ],
    "Die Sitzung ist eine Tür, die schon offen ist, und sie kann Dateien tragen."
   ],
   [
    "Du sitzt an einem Rechner, der nur `cmd` hat. Wie führst du `ipconfig` auf `WS-021` aus?",
    [
     "`winrs -r:WS-021 ipconfig`",
     "`ipconfig \\\\WS-021`",
     "`cd \\\\WS-021`",
     "`ping WS-021 ipconfig`"
    ],
    "winrs ist Remoting für die Eingabeaufforderung, über denselben Dienst."
   ]
  ]
 }
};
