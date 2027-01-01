/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s6, de. The fields are explained at fill() in js/i18n.js.
export default {
 "s6-think": {
  "title": "Wonach ein Einbrecher sucht",
  "body": "Die meisten Angriffe sind nicht genial. Im Film tippt jemand sehr schnell und sagt: „Ich bin drin.“ In Wirklichkeit schickt jemand vierhundert Firmen eine Rechnung als Anhang und geht Mittag essen. Nach dem Essen haben elf Leute sie geöffnet, und einer von ihnen hatte zu viele Rechte.\n\nWas folgt, hat ein Muster. Das Programm, das mit der Rechnung kam, sieht sich auf **einem** Computer um. Es sucht nach Kennwörtern in Dateien und im Arbeitsspeicher. Hat der lokale Administrator auf jedem Computer dasselbe Kennwort, gehört ihm jetzt jeder Computer. Es sucht nach alten Protokollen wie **SMB 1**, nach Servern ohne Updates, nach einem Dienstkonto mit einem Kennwort aus dem Jahr 2019. Es zieht von Rechner zu Rechner, leise, oft wochenlang, bis es einen Domänenadministrator findet, der sich irgendwo angemeldet hat. Dann löscht es die Sicherungen. Und dann sieht die Firma einen roten Text auf allen Monitoren.\n\nIm Mai 2017 tat ein Programm namens **WannaCry** das ganz ohne menschliche Hilfe. Es sprang durch ein Loch in SMB 1 von Computer zu Computer und erreichte in wenigen Tagen mehr als zweihunderttausend Computer in rund 150 Ländern, darunter Krankenhäuser. Das Update, das dieses Loch schloss, gab es da schon seit fast zwei Monaten.\n\nSiehst du dir das Muster noch einmal an, merkst du, dass jeder Schritt des Einbrechers etwas braucht, das du in der Hand hast. Updates. Ein anderes lokales Kennwort für jeden Rechner. Wenige Rechte. Geschlossene Ports. Protokolle, die jemand liest. Sicherungen, die niemand löschen kann. Nichts davon ist aufregend, und niemand wird dir je für den Angriff danken, der nicht stattfand. Aber dieses Kapitel handelt von genau diesen langweiligen Dingen, denn sie wirken.\n\nEine Regel steht über allen, und sie heißt: **So wenige Rechte wie möglich.** Jeder Mensch, jedes Programm und jeder Server bekommt die Rechte, die die Aufgabe braucht, und keine aus Bequemlichkeit. Wenn jemand fragt: „Kann ich nicht einfach Administrator sein?“, ist die freundliche Antwort eine Frage: „Was genau möchten Sie tun?“ Meistens gibt es einen Weg, der kleiner ist."
 },
 "s6-defender": {
  "title": "Sind alle geschützt?",
  "body": "Windows bringt sein eigenes Antivirenprogramm mit, **Microsoft Defender**, und es ist gut, solange es läuft und aktuell ist. Ob das so ist, sagt dir `Get-MpComputerStatus`. Zwei Werte zählen am meisten: `RealTimeProtectionEnabled` muss `True` sein, und `AntivirusSignatureAge` sollte 0 oder 1 sein. Das ist die Zahl der Tage seit dem letzten Update der Definitionen.\n\nAuf einem Rechner ist das eine Kleinigkeit. Über alle Rechner hinweg ist es eine Aussage über die Firma. Frag also alle auf einmal, und sortiere die aus, bei denen etwas nicht stimmt. Ein Schutz, der auf einem Computer ausgeschaltet ist, ist interessanter als eine alte Definition. Definitionen werden nicht mit Absicht alt, aber den Schutz muss jemand ausschalten. Frag, wer und warum, bevor du ihn wieder einschaltest.",
  "task": "Prüfe die sechs Computer `WS-021`, `WS-033`, `WS-047`, `BR2-WS03`, `BR2-WS07` und `FS01`. Aktualisiere die Definitionen dort, wo sie alt sind, und schalte den Echtzeitschutz dort ein, wo er aus ist (`Set-MpPreference -DisableRealtimeMonitoring $false`). Starte dort eine schnelle Überprüfung.",
  "key": "Alte Definitionen sind ein Versehen. Ausgeschaltet ist eine Entscheidung. Frag, wessen.",
  "linux": "Am ehesten wie `freshclam` und `clamdscan`, aber in Echtzeit aktiv.",
  "anatomy": [
   "frage sie alle",
   "behalte nur die, die dir Sorgen machen"
  ]
 },
 "s6-laps": {
  "title": "Ein Kennwort für sechzig Türen",
  "body": "Jeder Windows-Computer hat einen lokalen Administrator. Hat dieses Konto überall dasselbe Kennwort, weil die Computer von einem Abbild installiert wurden, dann hat, wer es von einem Rechner stiehlt, es für alle. Das war jahrelang der Aufzug jedes Angreifers.\n\n**Windows LAPS** (Local Administrator Password Solution) gibt jedem Computer ein eigenes zufälliges Kennwort, speichert es in Active Directory und ändert es regelmäßig. Du schlägst es nur nach, wenn du es brauchst: `Get-LapsADPassword WS-047 -AsPlainText`. Wenn du es benutzt oder am Telefon vorgelesen hast, lass es ablaufen, und der Computer denkt sich ein neues aus. Ein Kennwort, das zwei Leute kennen, hat seinen Ruhestand angetreten.",
  "task": "Schlage das Kennwort des lokalen Administrators von `WS-047` nach. Schreibe es nicht in eine Datei. Lass es dann mit `Set-LapsADPasswordExpirationTime` sofort ablaufen, und prüfe, dass das Verzeichnis ein neues zeigt.",
  "key": "Jeder Tür ihr eigener Schlüssel, und nach jedem Gebrauch ein neues Schloss.",
  "linux": "Eine direkte Entsprechung gibt es nicht. Am nächsten kommt ein root-Kennwort pro Server in einem Tresor.",
  "anatomy": [
   "frage das Verzeichnis",
   "nach diesem Computer",
   "lesbar, weil ich es jetzt tippen muss"
  ]
 },
 "s6-smb": {
  "title": "Ein alter Freund muss gehen",
  "body": "SMB ist die Sprache der Dateifreigaben. Version 1 stammt aus den Achtzigern. Sie kennt keinen echten Schutz, und WannaCry reiste durch sie hindurch. Ein modernes Windows installiert sie nicht mehr, aber Server, die immer wieder aktualisiert wurden, haben sie manchmal noch, zusammen mit einem Scanner im Keller, der sie angeblich braucht.\n\nFinde sie mit `Get-SmbServerConfiguration`, und schalte sie mit `Set-SmbServerConfiguration -EnableSMB1Protocol $false` aus. Wenn du schon dabei bist: `-RequireSecuritySignature $true` verlangt, dass jede Nachricht signiert ist, damit niemand in der Mitte sie verändern kann. Neue Versionen von Windows verlangen das bereits. Geht danach der Scanner im Keller nicht mehr, hast du ihn nicht kaputt gemacht. Du hast ihn gefunden.",
  "task": "Frage alle sechs Server (`DC01`, `DC02`, `FS01`, `WEB01`, `PRN01`, `HV01`), ob SMB 1 aktiviert ist. Schalte es dort aus, wo es an ist, und verlange dort auch die Signierung. Frage noch einmal.",
  "key": "Du hast den alten Scanner nicht kaputt gemacht. Du hast ihn gefunden.",
  "linux": "`server min protocol = SMB2` in `smb.conf`.",
  "anatomy": [
   "die Einstellungen des Dateiserverdienstes",
   "sprich Version 1 nicht mehr",
   "und signiere jede Nachricht",
   "ohne Rückfrage"
  ]
 },
 "s6-4625": {
  "title": "Lies die Fehlversuche",
  "body": "Jede fehlgeschlagene Anmeldung hinterlässt das Ereignis `4625` im Security-Protokoll, und jede erfolgreiche hinterlässt `4624`. Ein Fehlversuch ist ein abgerutschter Finger. Vier von Priyas eigenem Computer, gefolgt von einem Erfolg, sind ein Montag. Dreißig von einer Adresse draußen, mit Namen wie `admin`, `test` und `backup`, sind jemand, der die Türen der Straße ausprobiert.\n\nUm das Muster zu sehen, holst du die Felder aus den Ereignissen heraus. Sie stehen in `Properties`, oder du liest sie mit einem regulären Ausdruck aus dem Text der Meldung. Dann zählt `Group-Object` für dich: pro Adresse und pro Konto. Die Frage ist immer dieselbe, und sie hat drei Teile. **Von wo? Als wer? Und gab es danach einen Erfolg?** Nur der dritte entscheidet, ob du heute Nacht schläfst.",
  "task": "Zähle auf `WEB01` die fehlgeschlagenen Anmeldungen (`4625`) pro Quelladresse. Schreibe die Adresse mit den meisten Fehlversuchen in `C:\\Reports\\source.txt`. Prüfe dann, ob es von dieser Adresse einen Erfolg (`4624`) gibt, und füge der Datei eine Zeile `Success: yes` oder `Success: no` hinzu.",
  "key": "Von wo, als wer, und hat es geklappt?",
  "linux": "`grep 'Failed password' auth.log | awk ... | sort | uniq -c | sort -rn`.",
  "anatomy": [
   "alle fehlgeschlagenen Anmeldungen",
   "hole die Adresse aus dem Text",
   "und zähle"
  ]
 },
 "s6-audit": {
  "title": "Sag Windows, was es sich merken soll",
  "body": "Das Security-Protokoll enthält nur, was die **Überwachungsrichtlinie** (audit policy) anordnet. Ab Werk fehlen einige interessante Dinge, zum Beispiel, welche Programme gestartet wurden. Nach einem Vorfall ist das die erste Frage jedes Spezialisten: Was lief auf diesem Rechner, wann, und wer hat es gestartet? Hat es vorher niemand eingeschaltet, ist die Antwort ein Schulterzucken.\n\n`auditpol /get /category:*` zeigt die aktuelle Richtlinie, und `auditpol /set` ändert eine Unterkategorie. Mit `Process Creation` schreibt Windows für jedes Programm das Ereignis `4688`. Mehr Ereignisse brauchen mehr Platz, vergrößere also gleichzeitig das Protokoll: `wevtutil sl Security /ms:1073741824` gibt ihm 1 GB. Ein Protokoll, das nur bis heute Morgen zurückreicht, ist ein Tagebuch mit einer Seite.",
  "task": "Zeige auf `FS01` die Überwachungsrichtlinie. Aktiviere die Erfolgsüberwachung für `Process Creation`, und gib dem Security-Protokoll eine Höchstgröße von 1 GB (1073741824 Bytes). Prüfe die Richtlinie noch einmal.",
  "key": "Was du heute nicht aufzeichnest, kannst du morgen nicht lesen.",
  "linux": "`auditctl -a always,exit -S execve` für `auditd`.",
  "anatomy": [
   "ändere die Überwachungsrichtlinie",
   "für gestartete Programme",
   "schreibe für jedes ein Ereignis"
  ]
 },
 "s6-bitlocker": {
  "title": "Der Laptop im Zug",
  "body": "Vergisst jemand einen Laptop im Zug, schützt das Kennwort am Anmeldebildschirm gar nichts. Der Finder nimmt die Festplatte heraus, schließt sie an einen anderen Computer an und liest. **BitLocker** verschlüsselt die Festplatte, sodass er nur Rauschen liest. Der Schlüssel liegt in einem kleinen Chip im Laptop, dem TPM, und der Benutzer merkt von alledem nichts.\n\nFür den Tag, an dem der Chip misstrauisch wird, zum Beispiel nach einer Reparatur, gibt es einen **Wiederherstellungsschlüssel** mit 48 Ziffern. Er muss außerhalb des Laptops aufbewahrt werden, und zwar bevor du ihn brauchst. Die Reihenfolge ist also: `Add-BitLockerKeyProtector` erstellt diesen Schlüssel, `Backup-BitLockerKeyProtector` schreibt ihn in Active Directory, und erst dann beginnt `Enable-BitLocker` zu verschlüsseln. Verschlüsselung ohne hinterlegten Wiederherstellungsschlüssel ist ein sehr wirksames Mittel, um den Eigentümer auszusperren.",
  "task": "Finde heraus, welcher der Rechner `WS-021`, `WS-033` und `WS-047` nicht verschlüsselt ist. Füge auf diesem `C:` ein Wiederherstellungskennwort hinzu, sichere es in Active Directory, und aktiviere dann BitLocker mit dem TPM.",
  "key": "Erst den Wiederherstellungsschlüssel hinterlegen, dann den Laptop verlieren.",
  "linux": "LUKS mit `cryptsetup`, und `systemd-cryptenroll` für das TPM.",
  "anatomy": [
   "verschlüssele dieses Laufwerk",
   "der Chip im Laptop hält den Schlüssel",
   "nur den benutzten Teil: viel schneller auf einem neuen Rechner",
   "beginne jetzt und nicht erst nach dem nächsten Neustart"
  ]
 },
 "s6-jea": {
  "title": "Rechte für genau eine Aufgabe",
  "body": "Der Helpdesk soll auf `PRN01` den Spooler neu starten können. Dafür muss er nicht Administrator des Servers sein. **Just Enough Administration** (JEA) baut einen Eingang, durch den man nur die Befehle benutzen kann, die du erlaubst. Alles andere existiert dort nicht, nicht einmal `Get-ChildItem`.\n\nDu brauchst zwei Schritte. `New-PSSessionConfigurationFile` beschreibt den Eingang in einer Datei: `-SessionType RestrictedRemoteServer` nimmt alles weg, `-RoleDefinitions` nennt eine Gruppe und die wenigen Befehle, die sie zurückbekommt, und `-RunAsVirtualAccount` lässt die Arbeit unter einem vorübergehenden Konto laufen. `Register-PSSessionConfiguration` öffnet ihn unter einem Namen. Der Helpdesk verbindet sich mit `-ConfigurationName PrintDesk`.",
  "task": "Erstelle auf `PRN01` die Datei `C:\\ProgramData\\PrintDesk.pssc` für die Gruppe `HARBORPINE\\GG-PrintOperators` mit nur `Get-Service` und `Restart-Service`, und registriere sie als `PrintDesk`. Für den Test ist dein Konto Mitglied dieser Gruppe. Führe von `ADM01` aus durch diesen Eingang `Get-Service Spooler` aus, und versuch dann `Get-Process`, um zu sehen, wie es verweigert wird.",
  "key": "Gib nicht den Schlüsselbund her. Öffne eine Schublade.",
  "linux": "Eine strenge Zeile in `sudoers`, die nur `systemctl restart cups` erlaubt.",
  "anatomy": [
   "beschreibe den Eingang",
   "nichts ist erlaubt",
   "außer dass diese Gruppe",
   "diese zwei Befehle benutzen darf",
   "mit einem vorübergehenden Administratorkonto"
  ]
 },
 "s6-friendly": {
  "title": "Der freundlichste Angriff der Welt",
  "body": "Die meisten Einbrüche beginnen ganz ohne technisches Können. Jemand schreibt eine E-Mail oder ruft an und ist freundlich.\n\nEine neue Mitarbeiterin, zweite Woche. Am Telefon: „Hallo, hier ist Mark aus der IT, wir ziehen gerade Ihr Postfach um. Sie bekommen gleich einen Code aufs Handy. Könnten Sie mir den vorlesen? Sonst sind Ihre Mails heute Abend weg.“ Die Stimme ist nett, im Hintergrund telefonieren andere Leute. Sie liest sechs Ziffern vor. Das war alles.\n\nEs funktioniert, weil es gute Eigenschaften ausnutzt. Menschen wollen helfen. Sie wollen niemandem zur Last fallen. Sie achten Autorität, und sie haben Angst, einen Fehler zu machen. Nichts davon ist Dummheit, und deshalb darfst du dich nie über jemanden lustig machen, der darauf hereingefallen ist. Lachst du über einen, melden es dir zehn andere nicht.\n\nWas hilft? Kein Plakat mit einem Hacker in der Kapuze. Drei einfache Abmachungen helfen. **Wir fragen nie nach Ihrem Kennwort oder Ihrem Code. Nie, egal, wer das behauptet.** **Sie dürfen immer auflegen und zurückrufen**, unter der Nummer, die Sie kennen, auch wenn es die Chefin ist. Und: **Wer etwas meldet, bekommt ein Dankeschön**, auch um drei Uhr morgens, auch wenn nichts war.\n\nUnd sieh dir deine eigene Seite an. Rufst du manchmal Benutzer an und sagst: „Ich brauche nur kurz Ihr Kennwort“? Dann trainierst du sie für den Angreifer. Wer sich selbst an die Regeln hält, muss sie nicht so oft erklären."
 },
 "s6-scope": {
  "title": "Offen, aber nicht für alle",
  "body": "Eine Firewallregel beantwortet vier Fragen: welche Richtung, welcher Port, zulassen oder blockieren, und **von wo**. Die letzte wird am häufigsten vergessen. Dann steht da `Any`, und *irgendjemand* ist eine große Familie.\n\nAlles, was nur für Administratoren gedacht ist, sollte nur aus dem Netzwerk der Administratoren erreichbar sein: Remotedesktop, die Webseite des Druckers, die Verwaltung der Datenbank. `Set-NetFirewallRule -RemoteAddress` schränkt eine vorhandene Regel ein. Dafür brauchst du keine neue Regel und vor allem keine zusätzliche Blockierregel.\n\nBlockierregeln gewinnen gegen Zulassungsregeln, immer. Das klingt praktisch und führt zu Unfällen: Wer ein Netzwerk blockiert, in dem er selbst steckt, steht draußen im Regen.",
  "task": "Auf `PRN01` ist die Regel `Print Administration` (Port 8443) für alle offen. Beschränke sie auf das Verwaltungsnetzwerk `10.20.0.0/24`. Beweise es zweimal: Von hier geht es noch, und von `WS-021` geht es nicht mehr.",
  "key": "Jede Regel hat eine vierte Frage: Von wo?",
  "linux": "`ufw allow from 10.20.0.0/24 to any port 8443`.",
  "anatomy": [
   "ändere diese Regel",
   "nur aus diesem Netzwerk",
   "auf diesem Server"
  ]
 },
 "s6-powerful": {
  "title": "Wer kann alles?",
  "body": "Es gibt zwei Listen, die du auswendig kennen solltest. Die erste: Wer ist in `Domain Admins`? Diese Konten können alles, überall. In einer kleinen Firma sollten es zwei oder drei sein, und mit keinem davon sollte man E-Mails lesen.\n\nDie zweite Liste steht auf jedem einzelnen Computer: die lokale Gruppe `Administrators`. Normalerweise enthält sie den lokalen Administrator und die Domänenadministratoren. Jeder andere Name darin hat eine Geschichte, und die Geschichte beginnt meistens mit „nur für heute“.\n\nSieh dir auch das Alter der Kennwörter an. Ein Dienstkonto von 2021, mit einem Kennwort, das nie abläuft, in `Domain Admins`: Davon träumen Angreifer.",
  "task": "Sieh dir die Mitglieder von `Domain Admins` an, mit dem Alter ihrer Kennwörter. Sieh dir dann die lokale Gruppe `Administrators` auf `WS-021`, `WS-033` und `WS-047` an. Schreibe die zwei Konten, die dort nicht hingehören, in `C:\\Reports\\too-powerful.txt`, eines pro Zeile. Ändere noch nichts.",
  "key": "Zwei Listen: Domain Admins und die lokalen Administratoren jedes Rechners.",
  "linux": "Die Gruppen `sudo` und `wheel`, auf jedem Rechner.",
  "anatomy": [
   "die erste Liste",
   "die zweite, auf allen Computern"
  ]
 },
 "s6-sc-guess": {
  "title": "Szenario: Jemand rüttelt an der Tür",
  "body": "Die Überwachung meldet ungewöhnlich viele fehlgeschlagene Anmeldungen auf `WEB01`. Sein Remotedesktop-Port wurde vor einigen Wochen „nur für heute“ geöffnet. Du liest `4625` und siehst eine Adresse von draußen. Das allein wäre ein normaler Tag im Internet.\n\nDann stellst du die dritte Frage.",
  "key": "Schließ die Tür, bewahre die Spuren, und such den zweiten Schlüssel unter der Matte.",
  "hint": "Such nach einem Einbruch nach den Ereignissen, die etwas erschaffen: 4720 ist ein neues Konto, und 4732 ist ein neues Mitglied einer lokalen Gruppe.",
  "goals": [
   "Finde heraus, ob die Adresse mit den vielen Fehlversuchen (`4625`) einen Erfolg (`4624`) hatte, und mit welchem Konto.",
   "Schließ die Tür: Beende die fremde Sitzung auf `WEB01`, und schließe den Remotedesktop in der Firewall.",
   "Deaktiviere das gestohlene Konto in Active Directory.",
   "Der Besucher hat auf `WEB01` etwas zurückgelassen: Deaktiviere oder entferne das lokale Konto, das angelegt wurde.",
   "Lösche kein Protokoll. Schreibe `C:\\Reports\\incident.txt` mit den Zeilen `Source:`, `Account:`, `Backdoor:`, `Actions:` und `Open:`."
  ]
 },
 "s6-sc-audit": {
  "title": "Szenario: Am Donnerstag kommt die Prüferin",
  "body": "Eine externe Prüferin hat die Liste der Feststellungen vorab geschickt, und das ist großzügig. Fünf Punkte, alle auf Rechnern, die du von deinem Stuhl aus erreichst. „Bitte beheben Sie die Feststellungen, und legen Sie Nachweise vor.“\n\nDer letzte Satz ist wichtig. In einer Prüfung ist etwas, das du getan hast, aber nicht beweisen kannst, nicht passiert.",
  "key": "Was du nicht beweisen kannst, ist nicht passiert.",
  "hint": "Zu jeder Feststellung gibt es ein Cmdlet, das sie behebt, und eines mit Get, das es beweist. Hänge die Ausgabe des zweiten an den Bericht an.",
  "goals": [
   "SMB 1 ist auf `PRN01` deaktiviert.",
   "Der Remotedesktop ist in der Firewall von `FS01` geschlossen.",
   "Das Laufwerk `C:` von `WS-047` ist mit BitLocker verschlüsselt.",
   "Jordan Hale, der die Firma verlassen hat, ist kein Domänenadministrator mehr, und das Konto ist deaktiviert.",
   "Die Antivirendefinitionen von `BR2-WS07` sind aktuell.",
   "`C:\\Reports\\audit.txt` enthält Nachweise: mindestens die Namen `PRN01`, `FS01`, `WS-047`, `j.hale` und `BR2-WS07` mit dem neuen Zustand."
  ]
 },
 "s6-sc-listener": {
  "title": "Szenario: Wer hört auf 4444 zu?",
  "body": "Ein Scan des Netzwerks hat auf `PRN01` einen offenen Port gefunden, der auf keiner Liste steht: **4444**. Der Druckserver braucht ihn nicht. Niemand weiß, was es ist.\n\nFolge ihm vom Port zum Prozess und vom Prozess zur Datei. Stoppe ihn dann, sorge dafür, dass er nicht wiederkommt, und schließe den Port. Lösche die Datei **nicht**: Benenne sie um, oder lass sie, wo sie ist, denn das Sicherheitsteam will sie untersuchen. Schreibe ihren SHA-256-Hash in `C:\\Reports\\hash.txt`.",
  "key": "Port, Prozess, Datei. Dann stoppe ihn, seinen Start und seine Tür.",
  "hint": "Das echte `svchost.exe` wohnt in `System32` und hat keine Zahl im Namen.",
  "goals": [
   "Finde heraus, welches Programm hinter dem Port steckt.",
   "Auf Port 4444 hört nichts mehr zu.",
   "Nach dem nächsten Neustart kommt es nicht wieder.",
   "Die Firewall lässt den Port nicht mehr durch.",
   "Die Datei existiert noch, und ihr Hash steht in `C:\\Reports\\hash.txt`."
  ]
 },
 "s6-check": {
  "title": "Wissenstest: Sicherheit",
  "q": [
   [
    "Was tut Windows LAPS?",
    [
     "Es gibt jedem Computer ein eigenes Kennwort für den lokalen Administrator und ändert es",
     "Es sucht nach Viren",
     "Es verschlüsselt die Festplatte",
     "Es sperrt USB-Sticks"
    ],
    "Ein gestohlenes Kennwort öffnet dann nur eine Tür."
   ],
   [
    "Welches Ereignis steht für eine fehlgeschlagene Anmeldung?",
    [
     "`4625`",
     "`4624`",
     "`4740`",
     "`7045`"
    ],
    "4624 ist ein Erfolg, 4740 eine Sperrung, 7045 ein neuer Dienst."
   ],
   [
    "Du siehst Hunderte Fehlversuche von einer Adresse. Was ist die wichtigste nächste Frage?",
    [
     "Hatte diese Adresse danach einen Erfolg?",
     "Aus welchem Land kommt sie?",
     "Wie schnell waren die Versuche?",
     "Welcher Browser wurde benutzt?"
    ],
    "Sie trennt Lärm von einem Vorfall."
   ],
   [
    "Warum muss SMB 1 ausgeschaltet werden?",
    [
     "Es hat keinen echten Schutz, und WannaCry verbreitete sich darüber",
     "Es ist langsam",
     "Es braucht eine Lizenz",
     "Es verbraucht zu viel Speicher"
    ],
    "Es stammt aus den Achtzigern, und ein modernes Windows installiert es nicht mehr."
   ],
   [
    "Was muss passieren, bevor du einem Benutzer einen Laptop mit BitLocker gibst?",
    [
     "Der Wiederherstellungsschlüssel ist außerhalb des Laptops gespeichert",
     "Das TPM ist ausgeschaltet",
     "Das Kennwort steht auf einem Aufkleber",
     "Die Festplatte ist formatiert"
    ],
    "Sonst kann eine Reparatur der Hauptplatine den Eigentümer für immer aussperren."
   ],
   [
    "Der Helpdesk soll auf einem Server einen Dienst neu starten. Was gibst du ihm?",
    [
     "Einen JEA-Endpunkt mit genau diesen Befehlen",
     "Die Mitgliedschaft in Domain Admins",
     "Dein Kennwort",
     "Remotedesktop mit einem lokalen Administrator"
    ],
    "So wenige Rechte wie möglich: eine Schublade, nicht der Schlüsselbund."
   ],
   [
    "Was tust du nach einem Einbruch auf einem Server niemals zuerst?",
    [
     "Die Protokolle löschen",
     "Die Sitzung beenden",
     "Das Konto deaktivieren",
     "Jemanden informieren"
    ],
    "Die Protokolle sind die einzigen Zeugen."
   ],
   [
    "Eine zulassende und eine blockierende Firewallregel passen auf dieselbe Verbindung. Welche gewinnt?",
    [
     "Die blockierende",
     "Die zulassende",
     "Die ältere",
     "Die mit dem kürzeren Namen"
    ],
    "Blockieren schlägt Zulassen. Deshalb ist es meist besser, eine Zulassungsregel einzuschränken."
   ],
   [
    "Welche zwei Listen zeigen dir, wer in einer Firma am meisten kann?",
    [
     "`Domain Admins` und die lokale Gruppe `Administrators` auf jedem Computer",
     "`Domain Users` und `Guests`",
     "Die Telefonliste und der Kalender",
     "Die DHCP-Leases und die DNS-Einträge"
    ],
    "Die zweite Liste steht auf jedem einzelnen Rechner und wird am häufigsten vergessen."
   ],
   [
    "Eine Mitarbeiterin meldet, dass sie einem Anrufer ihren Code gegeben hat. Was sagst du zuerst?",
    [
     "„Danke, dass Sie mir das sofort sagen.“",
     "„Wie konnten Sie nur?“",
     "„Das kommt in Ihre Akte.“",
     "„Wird schon gut gehen.“"
    ],
    "Wem gedankt wird, der meldet sich früh. Hier zählen Minuten."
   ]
  ]
 }
};
