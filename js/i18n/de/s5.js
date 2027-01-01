/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s5, de. The fields are explained at fill() in js/i18n.js.
export default {
 "s5-server": {
  "title": "Ein Server ist ein Versprechen",
  "body": "Technisch ist ein Server ein Computer wie deiner, ohne Monitor und mit besseren Manieren. Zum Server macht ihn nicht die Hardware, sondern die Erwartung: Er ist da. Jemand verlässt sich um drei Uhr morgens auf ihn und kennt weder seinen Namen noch seinen Standort noch dich.\n\nDiese Erwartung verändert deine Arbeitsweise. Auf deinem eigenen Computer installierst du etwas, siehst, ob es dir gefällt, und entfernst es wieder. Auf einem Server installierst du nur, was die Aufgabe braucht, denn jedes zusätzliche Programm ist noch eine Sache, die aktualisiert werden muss, kaputtgehen und angegriffen werden kann. Microsoft folgt demselben Gedanken mit **Rollen und Features**: Ein frischer Windows Server kann fast nichts, und du fügst genau die Rolle hinzu, die er spielen soll. Es gibt sogar eine Installation ohne Desktop, **Server Core**. Sie braucht weniger Updates und weniger Neustarts, und wer diesen Kurs gelesen hat, fürchtet sich nicht vor ihr.\n\nSie verändert auch, wie du über Zeit denkst. Für jeden Server gibt es ein **Wartungsfenster**, zum Beispiel den zweiten Sonntag im Monat von 22:00 bis 02:00 Uhr. Innerhalb dieses Fensters darfst du neu starten. Außerhalb brauchst du einen sehr guten Grund und eine Telefonnummer. Bittet dich jemand um „einen schnellen Neustart, das merkt keiner“, denk an die Apotheke, die Nachtschicht und die Sicherung, die bis sechs läuft.\n\nNoch etwas für den Anfang dieses Kapitels. Server haben Eigentümer. Nicht im Sinne von Besitz, sondern von Verantwortung: einen Menschen, der weiß, wozu der Rechner da ist, und den man fragen muss. Findest du einen Server ohne Eigentümer, hast du dein nächstes Problem gefunden. Meistens läuft darauf ein Betriebssystem, das älter ist als manche deiner Kollegen, und er tut am letzten Freitag jedes Quartals etwas sehr Wichtiges."
 },
 "s5-features": {
  "title": "Gib dem Server seine Rolle",
  "body": "`Get-WindowsFeature -ComputerName FS01` listet alles auf, was ein Server könnte, und ein `X` in Klammern markiert, was er schon tut. `Install-WindowsFeature` fügt etwas hinzu, und `-IncludeManagementTools` installiert auch die Cmdlets zur Verwaltung mit. Vergiss diesen Schalter einmal, und du hast eine Rolle, die du nicht steuern kannst.\n\nAchte im Ergebnis auf zwei Spalten. `Success` sagt dir, ob es geklappt hat, und `Restart Needed` sagt dir, ob du jetzt einen Termin mit dem Wartungsfenster hast. `Uninstall-WindowsFeature` entfernt eine Rolle wieder, und auch das gehört zum Beruf. Eine Rolle, die niemand benutzt, ist nur eine Tür.",
  "task": "Zeige die installierten Features von `FS01`. Installiere darauf `FS-Resource-Manager` mit den Verwaltungstools, und beweise, dass es installiert ist.",
  "key": "Installiere, was die Aufgabe braucht, und kein Feature mehr.",
  "linux": "`apt install`, mit einem Katalog, der nur das Betriebssystem selbst enthält.",
  "anatomy": [
   "füge eine Rolle oder ein Feature hinzu",
   "dieses: Kontingente und Berichte für Dateiserver",
   "auf diesem Server",
   "samt seinen Werkzeugen"
  ]
 },
 "s5-disk": {
  "title": "Eine neue Festplatte taucht auf",
  "body": "Das Virtualisierungsteam hat `FS01` eine Festplatte hinzugefügt. Sie ist da, aber Windows zeigt sie als `RAW`: keine Struktur, kein Buchstabe, nur leerer Raum. Vier Schritte machen ein Laufwerk daraus, und in PowerShell kannst du sie als einen Satz schreiben. Die Festplatte **initialisieren**, eine **Partition** anlegen, ihr einen **Buchstaben** geben, sie **formatieren**.\n\nSchau vor der Pipe immer hin: `Get-Disk` zeigt Nummer, Größe und Stil. Du willst die, die `RAW` ist. Nach einer Nummer aus dem Gedächtnis zu wählen ist die Art, wie Leute die falsche Festplatte formatieren, und Formatieren ist eines der wenigen Dinge in Windows, die wirklich tun, was sie sagen, sofort und ohne Reue. Lass also den Filter wählen: `Where-Object PartitionStyle -eq 'RAW'`.",
  "task": "Finde auf `FS01` die RAW-Festplatte, und mach daraus Laufwerk `E:` mit NTFS und der Bezeichnung `Archive`. Prüfe es mit `Get-Volume`.",
  "key": "Lass einen Filter die Festplatte wählen, niemals dein Gedächtnis.",
  "linux": "`lsblk`, `parted`, `mkfs.ext4` und eine Zeile in `/etc/fstab`.",
  "anatomy": [
   "die leere Festplatte, und nur die leere",
   "gib ihr eine Partitionstabelle",
   "eine Partition über alles, Buchstabe E",
   "und ein Dateisystem mit einem Namen"
  ]
 },
 "s5-share": {
  "title": "Zwei Schlösser an einer Tür",
  "body": "Ein Ordner, den Menschen über das Netzwerk erreichen, hat zwei Schlösser. Die **Freigabeberechtigung** bewacht den Eingang vom Netzwerk. Die **NTFS-Berechtigung** bewacht den Ordner selbst. Ein Besucher muss an beiden vorbei, also gewinnt die **strengere**. Sagt eine von beiden nein, ist die Antwort nein, und die andere kann so laut ja sagen, wie sie will.\n\nAdministratoren halten es einfach. Sie öffnen die Freigabe für die richtige Gruppe mit `Change` und machen die feinen Unterschiede nur mit NTFS. Und gib nie einzelnen Menschen Rechte. Die Frage „Wer darf das lesen?“ sollte eine Antwort haben, den Namen einer Gruppe. `New-SmbShare` erstellt die Freigabe, `icacls` oder `Set-Acl` setzt den NTFS-Teil, und `Get-SmbShareAccess` zeigt das erste Schloss.",
  "task": "Gib auf `FS01` den Ordner `D:\\Shares\\Projects` als `Projects` frei. Die Gruppe `HARBORPINE\\GG-Sales` bekommt `Change` an der Freigabe und `Modify` in NTFS (vererbt an Dateien und Ordner). Niemand sonst aus der Belegschaft bekommt Zugriff.",
  "key": "Zwei Schlösser, und das strengere entscheidet.",
  "linux": "Samba hat dieselben zwei Schlösser: `smb.conf` und die Rechte im Dateisystem.",
  "anatomy": [
   "eine Freigabe mit diesem Namen",
   "für diesen Ordner auf dem Server",
   "diese Gruppe darf lesen und schreiben",
   "und diese dürfen alles"
  ]
 },
 "s5-open": {
  "title": "Jemand hat sie offen",
  "body": "„Die Datei ist zur Bearbeitung durch einen anderen Benutzer gesperrt.“ Der andere Benutzer sitzt im Zug, und Sofia braucht `budget-2027.xlsx` jetzt. `Get-SmbOpenFile` auf dem Dateiserver zeigt jede Datei, die über das Netzwerk geöffnet ist, samt dem Benutzer und der Adresse des Computers.\n\n`Close-SmbOpenFile -FileId 41 -Force` schließt eine davon. Das ist ein scharfes Werkzeug. Was die andere Person nicht gespeichert hat, ist verloren, und ihr Programm weiß es noch nicht einmal. Die professionelle Reihenfolge ist also: Finde heraus, wer es ist, **ruf an**, und schließe erst dann die Datei. Der Befehl dauert eine Sekunde. Die Entschuldigung dauert länger.",
  "task": "Finde heraus, wer `budget-2027.xlsx` auf `FS01` offen hat, und schreibe das Konto in `C:\\Reports\\open-file.txt`. (Du hast angerufen: Sie darf geschlossen werden.) Schließe diese Datei und keine andere.",
  "key": "Erst das Telefon, dann Close-SmbOpenFile.",
  "linux": "`smbstatus -L` bei Samba, oder `lsof`.",
  "anatomy": [
   "Dateien, die über das Netzwerk offen sind",
   "diese hier",
   "wer sie hat, und unter welcher Nummer"
  ]
 },
 "s5-robocopy": {
  "title": "Eine Abteilung umziehen",
  "body": "Um eine halbe Million Dateien umzuziehen, ziehst du sie nicht mit der Maus. `robocopy` (robust file copy) macht nach einer Unterbrechung weiter, kopiert nur, was sich geändert hat, und nimmt die Berechtigungen mit. Sein Parameter `/MIR` macht das Ziel zu einem genauen Spiegel der Quelle **und löscht deshalb am Ziel, was es in der Quelle nicht gibt**. Vertauschst du Quelle und Ziel, hast du einen leeren Ordner auf deine Daten gespiegelt. Das ist schon besseren Leuten als uns passiert.\n\nMach also zuerst eine Probe mit `/L`, das nur auflistet. Lies, welcher Pfad neben „Source“ steht. Dann kopiere. Der Profitrick bei großen Umzügen: Kopiere alles am Donnerstag, während die Leute arbeiten, und noch einmal am Sonntag, wenn es niemand tut. Der zweite Lauf dauert nur Minuten, weil er nur die Unterschiede kopiert.",
  "task": "Probe auf `FS01` mit `/L` eine Spiegelung von `D:\\Shares\\Finance` nach `E:\\Finance`. Dann mach es wirklich, mit `/COPYALL` und einem Protokoll in `C:\\Windows\\Temp\\copy.log`. Die Quelle muss vollständig bleiben.",
  "key": "Lies „Source“ laut vor, bevor du spiegelst. Und /L vor /MIR.",
  "linux": "`rsync -aHAX --delete`, und `-n` für die Probe.",
  "anatomy": [
   "von hier nach dort, in dieser Reihenfolge",
   "ein genauer Spiegel, Löschungen inbegriffen",
   "mit Berechtigungen, Besitzer und Zeiten",
   "zweimal versuchen, fünf Sekunden warten",
   "und ein Protokoll schreiben"
  ]
 },
 "s5-iis": {
  "title": "Der Webserver",
  "body": "Der Webserver von Windows heißt **IIS**. Drei Begriffe genügen für den Anfang. Eine **Website** (site) hat einen Ordner und eine **Bindung**: den Port und den Namen, unter dem sie zuhört. Hinter jeder Website arbeitet ein **Anwendungspool**, ein eigener Prozess mit eigenem Konto. Stürzt eine Anwendung ab, stirbt nur ihr Pool, und der Nachbar merkt nichts.\n\nDamit bekommst du eine Diagnose geschenkt. Antwortet der Port nicht, ist die **Website** oder der Dienst gestoppt. Bekommst du die Antwort `503 Service Unavailable`, ist die Website da, aber ihr **Pool** ist tot. Bekommst du `404`, läuft alles, und die Datei fehlt. `Get-Website`, `Get-IISAppPool` und `curl.exe -I` beantworten diese drei Fragen in zehn Sekunden.",
  "task": "Erstelle auf `WEB01` den Ordner `C:\\inetpub\\status` mit einer `index.html`, die `OK` enthält. Erstelle den Pool `StatusPool` und die Website `Status` auf Port `8080`, und öffne Port 8080 in der Firewall nur für `10.20.0.0/16`. Rufe dann von hier `http://WEB01:8080` ab.",
  "key": "Keine Antwort: die Website. 503: der Pool. 404: die Datei.",
  "linux": "Die Website ist ein `server`-Block von nginx, und der Pool ist wie ein Pool von PHP-FPM.",
  "anatomy": [
   "eine neue Website",
   "mit diesem Ordner",
   "auf diesem Port",
   "in ihrem eigenen Pool"
  ]
 },
 "s5-cert": {
  "title": "Das Zertifikat, das an einem Sonntag abläuft",
  "body": "Ein Zertifikat ist ein Ausweis für einen Server, und es hat ein Ablaufdatum. Nichts warnt dich, wenn es näher rückt. Eines Morgens zeigen die Browser aller Kunden eine rote Seite, obwohl niemand etwas geändert hat. Große Firmen, Telefonnetze und ganze Regierungen hatten deswegen schon Ausfälle. Du verhinderst es mit einer Zeile, die in den Speicher schaut: `Get-ChildItem Cert:\\LocalMachine\\My`.\n\nEin neues kommt von der Zertifizierungsstelle der Firma: `Get-Certificate -Template WebServer -DnsName portal.harborpine.example`. Dann hast du ein neues Zertifikat im Speicher, und die Website benutzt immer noch das alte. Dieser zweite Schritt ist der, den die Leute vergessen. Der **Bindung** muss man es sagen, mit dem Fingerabdruck des neuen Zertifikats.",
  "task": "Liste auf `WEB01` die Zertifikate auf, die innerhalb von 30 Tagen ablaufen. Fordere ein neues mit der Vorlage `WebServer` für `portal.harborpine.example` an, und hänge es mit `.AddSslCertificate($thumbprint, 'My')` an die Bindung von Port 443 der Website `Portal`.",
  "key": "Erneuert heißt nicht benutzt. Die Bindung muss auf das neue Zertifikat zeigen.",
  "linux": "`openssl x509 -enddate`, und `certbot renew` mit einem Neuladen des Webservers.",
  "anatomy": [
   "die Zertifikate dieses Computers",
   "die innerhalb von 30 Tagen ablaufen"
  ]
 },
 "s5-patch": {
  "title": "Der zweite Dienstag",
  "body": "Am zweiten Dienstag jedes Monats veröffentlicht Microsoft Updates für alles, was es macht. Administratoren nennen ihn **Patch Tuesday**. Auch der Tag danach hat einen Namen, **Exploit Wednesday**, denn Angreifer lesen dieselben Dokumente. Ein Update verrät der Welt genau, wo das Loch war. Ab diesem Moment ist jeder Computer ohne das Update ein Rätsel mit veröffentlichter Lösung.\n\nWarum also nicht alles am Dienstagabend installieren? Weil Updates auch etwas kaputt machen können. Im Juli 2024 legte ein fehlerhaftes Update eines Sicherheitsprodukts, nicht von Microsoft, binnen Stunden etwa achteinhalb Millionen Windows-Computer lahm. Flughäfen schrieben Bordkarten von Hand. Die Rechner konnten nicht mehr starten, und in vielen Fällen musste jemand zu jedem einzelnen hingehen. Das ist die andere Waagschale.\n\nDie Antwort des Berufs heißt **Ringe**. Im ersten Ring sind eure eigenen Computer und ein paar Testrechner, am ersten Tag. Im zweiten Ring sind zehn Prozent der Firma, aus jeder Abteilung, nach drei Tagen. Alle anderen folgen nach einer Woche. Ist etwas kaputt, merken es zehn Leute und nicht tausend. Bei einer Sicherheitslücke, die gerade angegriffen wird, verkürzt du die Tage, aber den ersten Ring lässt du nie aus.\n\nFür Server gibt es noch eine Regel. Aktualisiere nie beide eines Paares am selben Abend. DC01 am Sonntag, DC02 am Sonntag darauf. Der ganze Zweck eines zweiten ist, gesund zu sein, wenn der erste es nicht ist.\n\nUnd nach dem Update ist die Arbeit nicht fertig. Ist der Rechner wieder da? Laufen die Dienste, die vorher liefen? Kann ein Benutzer tun, was Benutzer tun? Die Antwort auf die zweite Frage findest du leicht, wenn du **vor** dem Update aufgeschrieben hast, welche Dienste liefen. Genau das tust du in der nächsten Lektion."
 },
 "s5-window": {
  "title": "Vorher und nachher",
  "body": "Ein Neustart ist ein kleines Erdbeben. Das meiste steht wieder auf, und eines tut es nicht. Kennst du den Zustand davor, findest du das Fehlende mit `Compare-Object` in Sekunden.\n\nSpeichere die Liste der laufenden Dienste vor dem Neustart in einer Variable. Starte mit `-Wait` neu. Nimm die Liste noch einmal auf, und vergleiche. Eine Zeile mit `<=` war vorher da und fehlt jetzt. Das klappt auch bei einem Server, den du zum ersten Mal im Leben siehst, und das ist das Schöne daran. Du musst nicht wissen, was normal ist. Der Rechner sagt es dir.",
  "task": "Speichere die laufenden Dienste von `WEB01` in `$before`, starte den Server neu und warte, speichere sie noch einmal in `$after`, und vergleiche. Starte, was fehlt, und beweise, dass `https://portal.harborpine.example` antwortet.",
  "key": "Fotografiere das Zimmer vor dem Erdbeben.",
  "linux": "`systemctl list-units --state=running > before.txt`, und dann `diff`.",
  "anatomy": [
   "der Zustand davor",
   "das Erdbeben",
   "wer ist nicht aufgestanden?"
  ]
 },
 "s5-grow": {
  "title": "Den Zaun versetzen",
  "body": "Eine virtuelle Festplatte wird mit ein paar Klicks vergrößert. Danach warten alle, dass auch das Laufwerk größer wird, und das tut es nicht. Es gibt drei Schichten: die **Festplatte** (das Land), die **Partition** (der Zaun) und das **Volume** (der Garten). Das Land zu vergrößern versetzt den Zaun nicht.\n\n`Get-Disk` zeigt das Land, `Get-Partition` den Zaun. `Get-PartitionSupportedSize` sagt dir, wie weit sich der Zaun versetzen lässt, und `Resize-Partition` versetzt ihn, samt dem Garten. Das geht, während Menschen das Laufwerk benutzen.\n\nEs geht nur, wenn das freie Land direkt **hinter** der Partition liegt. Liegt eine kleine Wiederherstellungspartition dazwischen, was bei Laufwerk C: oft vorkommt, steht sie im Weg. Dann brauchst du mehr Zeit und eine Sicherung.",
  "task": "Die Festplatte von `FS01` wurde vergrößert. Sieh dir die Festplatte und die Partitionen an, finde die größte Größe für Laufwerk `D:` heraus, und erweitere es auf diese Größe.",
  "key": "Festplatte, Partition, Volume. Sieh nach, welche Schicht noch nicht gewachsen ist.",
  "linux": "`growpart` und dann `resize2fs`, in einem Schritt.",
  "anatomy": [
   "wie groß kann sie werden?",
   "versetze den Zaun"
  ]
 },
 "s5-hosthead": {
  "title": "Zwei Namen, eine Adresse",
  "body": "`WEB01` hat eine Adresse, und Port 80 ist schon vergeben. Trotzdem kann er eine zweite Website tragen, und eine dritte, und eine hundertste. Das Geheimnis ist eine Zeile, die jeder Browser mitschickt: `Host: canteen.harborpine.example`. Der Webserver liest sie und wählt die richtige Website.\n\nDu brauchst zwei Dinge. Im DNS muss der neue Name zum Server führen, am besten als **Alias** (CNAME). Und im IIS braucht die Website eine **Bindung** mit diesem Namen, dem Hostheader. Eine Website ohne Namen in der Bindung nimmt alles, was sonst niemand will.\n\nDas erklärt auch ein häufiges Rätsel: Die Seite öffnet sich über ihren Namen, aber mit der Adresse des Servers siehst du etwas anderes. Das ist kein Fehler. Ohne Namen kann der Server nicht wissen, was du meinst.",
  "task": "Die Kantine bekommt eine Seite. Die Dateien liegen auf `WEB01` in `C:\\inetpub\\canteen`. Mach sie unter `http://canteen.harborpine.example` erreichbar, mit einem Alias im DNS und einer Website namens `Canteen`. Die alte Seite auf Port 80 muss bleiben.",
  "key": "Das DNS führt zum Haus. Der Hostheader führt zur richtigen Tür.",
  "linux": "Die Zeile `server_name` in nginx, oder `ServerName` in Apache.",
  "anatomy": [
   "der Name im DNS",
   "führt zu diesem Server",
   "eine neue Website",
   "für genau diesen Namen"
  ]
 },
 "s5-weblog": {
  "title": "Lies das Gästebuch",
  "body": "Jeder Webserver führt ein Gästebuch: eine Zeile für jeden Besuch, mit der Zeit, der Adresse, der Seite und der Antwort. Beim IIS liegt es in `C:\\inetpub\\logs\\LogFiles`. Ein ruhiger Server schreibt ein paar Zeilen am Tag, ein beschäftigter Millionen. Das liest niemand. Man **zählt** es.\n\nDas Rezept sind immer dieselben drei Wörter: trennen, gruppieren, sortieren. `-split ' '` schneidet die Zeile an den Leerzeichen, `[2]` nimmt das dritte Stück, und `Group-Object` zählt die gleichen.\n\nInteressant sind die Besucher mit vielen Fehlern. Ein Mensch macht einen 404. Wer nacheinander nach `/admin`, `/wp-login.php` und `/admin.php` fragt, ist kein Mensch. Es ist ein Programm, das an Türen rüttelt, und das tut es an jedem Server der Welt, jeden Tag. Es ist kein Grund zur Panik und ein guter Grund, sicher zu sein, dass die Türen zu sind.",
  "task": "Zähle auf `WEB01` in `C:\\inetpub\\logs\\LogFiles\\W3SVC1` die Besuche pro Adresse. Schreibe die Adresse, die an den Türen rüttelt, in `C:\\Reports\\visitor.txt`.",
  "key": "Lies ein Protokoll nicht, zähl es: trennen, gruppieren, sortieren.",
  "linux": "`awk '{print $3}' log | sort | uniq -c | sort -rn`, die berühmteste Zeile von allen.",
  "anatomy": [
   "die Zeilen von heute",
   "nur die Adresse",
   "zähle die gleichen",
   "die häufigste ganz oben"
  ]
 },
 "s5-sc-denied": {
  "title": "Szenario: Die Finanzabteilung kommt nicht hinein",
  "body": "Zwei Anrufe in fünf Minuten. Sofia (`s.brandt`): „Ich kann das Budget öffnen, aber nicht mehr speichern.“ Ida (`i.berg`), neu in der Finanzabteilung: „Ich kann nicht einmal den Ordner öffnen.“\n\nDer Dateiserver wurde am Freitag „aufgeräumt“. Es ist dieselbe Freigabe, aber nicht dasselbe Problem. Denk daran, dass es zwei Schlösser gibt und dass Menschen den richtigen Schlüsselbund brauchen.",
  "key": "Eine neue Gruppe wirkt erst nach einer neuen Anmeldung, weil das Token an der Tür gemacht wird.",
  "hint": "Frag für jede Person getrennt: Welches Schloss hält sie auf? Sofia ist durch die erste Tür, aber nicht ganz. Ida hat den Schlüssel überhaupt nicht.",
  "goals": [
   "Sieh dir beide Schlösser der Freigabe `Finance` auf `FS01` an: die Freigabeberechtigung und NTFS.",
   "Sofia: Gib `GG-Finance` wieder das Recht, Dateien zu ändern, an dem Schloss, das falsch ist.",
   "Ida: Löse es mit einer Gruppe und nicht mit einer Berechtigung nur für sie.",
   "Schreibe in `C:\\Reports\\finance.txt`, was die zwei Ursachen waren und dass Ida sich ab- und wieder anmelden muss."
  ]
 },
 "s5-sc-503": {
  "title": "Szenario: Dienst nicht verfügbar",
  "body": "Die Kunden von Harborpine verfolgen ihre Sendungen unter `https://portal.harborpine.example`. Seit 07:54 Uhr sagt die Seite `503 Service Unavailable`. Im Vertrieb klingeln die Telefone, und jemand hat schon „Ist das Internet kaputt?“ an alle geschrieben.\n\nDu weißt, was 503 bedeutet. Aber ein Pool hält nicht zum Spaß an. Startest du ihn nur wieder, triffst du ihn bald wieder.",
  "key": "Der IIS löscht seine Protokolle nie. Eine Aufgabe, die es jede Woche tut, gehört zur Installation.",
  "hint": "Versuch, den Pool zu starten, und lies, was das System-Protokoll dazu sagt. Dann frag, warum.",
  "goals": [
   "Hole dir die Antwort `503` selbst, und finde den gestoppten Anwendungspool auf `WEB01`.",
   "Finde den Grund im Ereignisprotokoll von `WEB01`.",
   "Beseitige die Ursache: Auf Laufwerk C müssen mindestens 20 GB frei sein. Lösche nicht die Website selbst.",
   "Starte den Pool, und beweise, dass das Portal mit 200 antwortet."
  ]
 },
 "s5-sc-archive": {
  "title": "Szenario: Frühjahrsputz",
  "body": "Der Ordner `D:\\Shares\\Public\\Projects` auf `FS01` wächst seit 2019. Die Regel der Firma: Was **drei Jahre** lang niemand geändert hat, kommt ins Archiv, nach `E:\\Archive\\Projects`. Es wird nicht gelöscht.\n\nDie Kollegen werden ihre Dateien suchen. Lass ihnen also am alten Platz eine Nachricht da: eine Datei `READ-ME.txt`, die sagt, wo die alten Dateien jetzt sind.",
  "key": "Verschieben, nicht löschen. Und an der alten Adresse eine Nachricht hinterlassen.",
  "hint": "Leg die alten Dateien in eine Variable, sieh sie dir an, und verschiebe dann genau diese.",
  "goals": [
   "Die Dateien, die älter als drei Jahre sind, liegen in `E:\\Archive\\Projects`.",
   "Im alten Ordner sind sie nicht mehr.",
   "Die Dateien, die noch benutzt werden, sind geblieben, wo sie waren.",
   "`READ-ME.txt` im alten Ordner sagt den Leuten, wo sie suchen sollen."
  ]
 },
 "s5-check": {
  "title": "Wissenstest: Server und Speicher",
  "q": [
   [
    "Die Freigabeberechtigung ist `Read`, die NTFS-Berechtigung ist `Modify`. Was kann der Benutzer über das Netzwerk tun?",
    [
     "Nur lesen",
     "Dateien ändern",
     "Nichts",
     "Das hängt vom Dateityp ab"
    ],
    "Beide Schlösser zählen, und das strengere entscheidet."
   ],
   [
    "Was ist an `robocopy /MIR` gefährlich?",
    [
     "Es löscht am Ziel Dateien, die es in der Quelle nicht gibt",
     "Es löscht die Quelle",
     "Es entfernt die Berechtigungen",
     "Es lässt sich nicht unterbrechen"
    ],
    "Vertausche einmal Quelle und Ziel, und du spiegelst Leere. Probe mit `/L`."
   ],
   [
    "Eine Website antwortet mit 503. Wo schaust du zuerst hin?",
    [
     "Auf den Anwendungspool",
     "Auf den DNS-Eintrag",
     "Auf die Firewall",
     "Auf den Switch"
    ],
    "Die Website hat die Verbindung angenommen, aber der Prozess dahinter ist nicht verfügbar."
   ],
   [
    "Du hast ein neues Zertifikat angefordert, aber die Browser zeigen noch das alte. Warum?",
    [
     "Die Bindung der Website zeigt noch auf das alte Zertifikat",
     "Der Browser braucht ein Update",
     "Der DNS-Zwischenspeicher ist voll",
     "Die Zertifizierungsstelle ist offline"
    ],
    "Die Website benutzt den Fingerabdruck, der in ihrer Bindung steht."
   ],
   [
    "Warum werden Updates in Ringen installiert?",
    [
     "Ein fehlerhaftes Update trifft erst wenige Rechner und nicht alle",
     "Das Netzwerk ist zu langsam",
     "Die Lizenz verlangt es",
     "Server müssen zuerst dran sein"
    ],
    "Zehn Leute bemerken das Problem, nicht tausend."
   ],
   [
    "Du nimmst einen Benutzer in eine Gruppe auf, aber er hat immer noch keinen Zugriff. Was fehlt?",
    [
     "Er muss sich ab- und wieder anmelden",
     "Ein Neustart des Domänencontrollers",
     "Ein neues Kennwort",
     "Eine zweite Gruppe"
    ],
    "Die Gruppen werden bei der Anmeldung ins Token geschrieben."
   ],
   [
    "Wie wählst du die neue Festplatte sicher aus, bevor du sie formatierst?",
    [
     "Mit einem Filter wie `PartitionStyle -eq 'RAW'`",
     "Du nimmst die höchste Nummer",
     "Du nimmst Festplatte 1",
     "Nach ihrer Farbe in der Datenträgerverwaltung"
    ],
    "Eine neue Festplatte hat noch keine Partitionstabelle, der Filter kann also nur eine leere finden."
   ],
   [
    "Die virtuelle Festplatte wurde vergrößert, aber Laufwerk D: ist so klein wie vorher. Was fehlt?",
    [
     "Die Partition muss erweitert werden",
     "Der Server braucht mehr Speicher",
     "Das Laufwerk muss formatiert werden",
     "Die Freigabe muss neu erstellt werden"
    ],
    "Festplatte, Partition, Volume: Der Zaun wurde noch nicht versetzt."
   ],
   [
    "Wie kann ein Server mehrere Websites auf Port 80 zeigen?",
    [
     "Er liest den Namen in der Anfrage und wählt die Website",
     "Er kann es nicht",
     "Jede Website braucht ihre eigene Netzwerkkarte",
     "Durch die Reihenfolge im Dateisystem"
    ],
    "Der Hostheader sagt dem Server, welche Website gemeint ist."
   ],
   [
    "Eine Adresse fragt binnen weniger Minuten nach `/admin`, `/wp-login.php` und `/admin.php`. Was ist das?",
    [
     "Ein Programm, das Türen ausprobiert",
     "Ein verirrter Kunde",
     "Die Sicherung",
     "Ein beschädigtes Kabel"
    ],
    "Das passiert jedem Server im Internet. Sorge dafür, dass die Türen zu sind."
   ]
  ]
 }
};
