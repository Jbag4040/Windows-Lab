/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s9, de. The fields are explained at fill() in js/i18n.js.
export default {
 "s9-inside": {
  "title": "Computer in Computern",
  "body": "Die meisten Server von Harborpine gibt es gar nicht. Gehst du in den Serverraum und suchst `WEB01`, findest du einen grauen Kasten namens `HV01`, und `WEB01` wohnt darin, neben vier anderen. Er ist eine **virtuelle Maschine**: ein Computer, der aus einer Datei für die Festplatte, etwas reserviertem Arbeitsspeicher und einem sehr überzeugenden Programm besteht, dem **Hypervisor**, der ihm die Hardware vorspielt. `WEB01` glaubt fest an diese Hardware. Sag ihm nichts.\n\nDieser Gedanke hat den Beruf verändert. Ein neuer Server war früher eine Bestellung, eine Lieferung, zwei Leute und ein Schraubendreher. Jetzt ist er ein Befehl. Eine Maschine lässt sich kopieren, im laufenden Betrieb auf einen anderen Host umziehen und in den Zustand zurückversetzen, den sie vor zehn Minuten hatte.\n\nEr hat auch neue Arten des Scheiterns geschaffen. Fünf Server in einem Kasten heißt, dass ein Netzteil fünf Server mitreißen kann, wie du in Kapitel 8 gesehen hast. Und er führt zu **Wildwuchs**: Weil ein neuer Server nichts kostet, bekommt jeder einen, und nach zwei Jahren weiß niemand mehr, wozu `TEST01` da ist. Er wurde seitdem nicht aktualisiert, und er steht im selben Netzwerk wie alles andere.\n\nDer Hypervisor von Windows heißt **Hyper-V**. Du steuerst ihn mit einer Familie von Cmdlets, die alle `VM` im Namen tragen. Mit `-ComputerName HV01` funktionieren sie von deinem Schreibtisch aus. Sei bei einem kleinen Wort vorsichtig: `Stop-VM` bittet die Maschine höflich herunterzufahren, und `Stop-VM -TurnOff` zieht den Stecker. In einer Liste von fünf Maschinen legt ein `*` an der falschen Stelle eine Firma still."
 },
 "s9-vms": {
  "title": "Das Haus und seine Zimmer",
  "body": "`Get-VM -ComputerName HV01` zeigt die virtuellen Maschinen des Hosts: Zustand, Prozessor, Arbeitsspeicher und Laufzeit. `State` ist `Running` oder `Off`. Die Spalte `Heartbeat` verrät dir mehr als der Zustand: Sie sagt, ob das Betriebssystem **darin** antwortet. Eine Maschine, die `Running` ist und `NoContact` zeigt, ist wie ein erleuchtetes Fenster, hinter dem niemand die Tür öffnet.\n\nDen Arbeitsspeicher einer Maschine kannst du nur ändern, wenn sie aus ist, mit `Set-VM -MemoryStartupBytes 8GB`. Bevor du einer Maschine mehr Speicher gibst, sieh dir den Host an: Die Zimmer können nicht größer sein als das Haus. Und `AutomaticStartAction` entscheidet, was mit der Maschine passiert, wenn der Host wieder startet. Warum das wichtig ist, weißt du seit Kapitel 8.",
  "task": "Liste die Maschinen von `HV01` mit Zustand und Heartbeat auf. Gib `TEST01`, die aus ist, 8 GB Arbeitsspeicher, starte sie, und prüfe sie.",
  "key": "Running sagt, dass die Maschine an ist. Heartbeat sagt, dass jemand zu Hause ist.",
  "linux": "`virsh list --all` und `virsh setmem` für KVM.",
  "anatomy": [
   "die virtuellen Maschinen",
   "auf diesem Host",
   "und die vier Dinge, die zuerst zählen"
  ]
 },
 "s9-new": {
  "title": "Ein neuer Server in einer Minute",
  "body": "`New-VM` braucht einen Namen, den Arbeitsspeicher, eine Generation, eine Festplatte und ein Netzwerk. Nimm **Generation 2**: Sie startet mit UEFI und Secure Boot und ist für jedes aktuelle Windows die richtige Wahl. Das Netzwerk ist ein **virtueller Switch**, ein Switch aus Software im Inneren des Hosts, verbunden mit einem echten Kabel.\n\nUnd jetzt kehrt etwas aus Kapitel 4 zurück. Auch der virtuelle Switch kennt VLANs. Ohne Einstellung landet die neue Maschine im Standardnetzwerk des Hosts. `Set-VMNetworkAdapterVlan -Access -VlanId 20` bringt sie dorthin, wo sie hingehört. Hat eine neue virtuelle Maschine kein Netzwerk, sieh dir drei Dinge an: den Namen des Switches, das VLAN und ob sie überhaupt jemand eingesteckt hat.",
  "task": "Erstelle auf `HV01` die Maschine `APP01`: Generation 2, 4 GB Arbeitsspeicher, die Festplatte `D:\\VMs\\APP01.vhdx` mit 80 GB, verbunden mit `vSwitch-LAN`. Leg ihren Adapter in VLAN 20, lass sie automatisch starten, und starte sie.",
  "key": "Name, Speicher, Generation, Festplatte, Switch, VLAN. Dann starte sie.",
  "linux": "`virt-install --name app01 --memory 4096 --disk size=80 --network bridge=br0`.",
  "anatomy": [
   "eine neue virtuelle Maschine",
   "ihre Hardware",
   "eine neue Festplatte, als Datei",
   "eingesteckt in diesen Switch"
  ]
 },
 "s9-checkpoint": {
  "title": "Ein Lesezeichen in der Zeit",
  "body": "Vor einer riskanten Änderung an einer virtuellen Maschine setzt du ein Lesezeichen: `Checkpoint-VM WEB01 -SnapshotName 'before 5.2'`. Geht die Änderung schief, bringt `Restore-VMSnapshot` die Maschine in diesen Moment zurück, mit Festplatte und Einstellungen. Es fühlt sich an wie Zauberei, und wie jede Zauberei hat es einen Preis.\n\nVon diesem Moment an wird jede Änderung in eine zusätzliche Datei geschrieben, und diese Datei wächst. Ein Prüfpunkt, der drei Monate bleibt, frisst die Festplatte des Hosts auf, und dann bleiben **alle** Maschinen stehen. Lösch ihn also, wenn sich die Änderung bewährt hat, nach ein oder zwei Tagen. Und verwechsle ihn nie mit einer Sicherung. Er liegt auf derselben Festplatte im selben Kasten. Brennt der Kasten, verbrennt das Lesezeichen mit dem Buch. Für Domänencontroller gibt es eine besondere Warnung: Dreh keinen Controller zurück, während die anderen weiterlaufen. Das Verzeichnis mag keine Zeitreisenden.",
  "task": "Erstelle einen Prüfpunkt von `WEB01` mit dem Namen `before update`, und zeige ihn an. Das Update ging gut, also entferne den Prüfpunkt wieder.",
  "key": "Ein Prüfpunkt ist ein Lesezeichen. Er verbrennt zusammen mit dem Buch.",
  "linux": "`virsh snapshot-create-as`, mit demselben Preis und derselben Warnung.",
  "anatomy": [
   "setze ein Lesezeichen für diese Maschine",
   "mit einem Namen, den du in einer Woche noch verstehst",
   "auf diesem Host"
  ]
 },
 "s9-ghana": {
  "title": "Der Server in Ghana",
  "body": "An einem Dienstag im Juni 2017 wurden die Bildschirme in der Zentrale der Reederei Maersk in Kopenhagen schwarz, einer nach dem anderen, schneller, als die Leute durch die Flure rennen und die Stecker ziehen konnten. Das Programm hieß **NotPetya**. Es zerstörte allein in dieser Firma etwa 45.000 Computer und 4.000 Server, und in den Häfen der Welt stauten sich die Lastwagen vor Toren, die sich nicht mehr öffneten.\n\nEs gab Sicherungen von fast allem. Dann fragte jemand nach den Domänencontrollern, den Rechnern, die du aus Kapitel 3 kennst. Etwa 150 davon waren über die Welt verteilt, und sie kopierten alles voneinander, also hatte niemand an eine eigene Sicherung gedacht. Sie waren alle weg, denn sie hatten auch die Katastrophe voneinander kopiert.\n\nAlle bis auf einen. In einem Büro in Ghana war vor dem Angriff der Strom ausgefallen. Der Domänencontroller dort war ausgeschaltet, und so überlebte er. Die Leitung aus Ghana war zu langsam, um die Daten zu übertragen. Also flog ein Kollege mit der Festplatte nach Nigeria, übergab sie am Flughafen einem anderen Kollegen, und dieser brachte sie nach England. Das Netzwerk eines Weltkonzerns wurde von einer Festplatte aus dem Handgepäck neu aufgebaut.\n\nDie Regel, die aus dieser Geschichte folgt, heißt **3-2-1**. **Drei** Kopien deiner Daten, auf **zwei** verschiedenen Arten von Speicher, und **eine** davon woanders. Heute fügt man zwei weitere Zahlen hinzu: eine Kopie, die niemand ändern kann, nicht einmal mit deinem Administratorkonto, und **null** Fehler, wenn du die Wiederherstellung testest.\n\nDie letzte ist die wichtigste. Niemand will eine Sicherung. Was die Leute wollen, ist eine *Wiederherstellung*. Eine Sicherung, die nie wiederhergestellt wurde, ist ein Gerücht. In den nächsten Lektionen machst du eine Sicherung, und dann machst du den Teil, den die meisten Firmen weglassen."
 },
 "s9-backup": {
  "title": "Mach eine Sicherung",
  "body": "Windows Server bringt sein eigenes Sicherungsprogramm mit. Es ist ein Feature, das du installierst, `Windows-Server-Backup`, und du steuerst es mit `wbadmin`. Es ist nicht so bequem wie die großen Produkte, aber es ist da, es ist kostenlos, und du findest es in der kleinsten Filiale.\n\n`wbadmin start backup -backupTarget:E: -include:D: -quiet` sichert Laufwerk D auf E. Das Programm benutzt eine **Schattenkopie**: ein eingefrorenes Bild der Festplatte, sodass auch Dateien gesichert werden können, die gerade offen sind. `wbadmin get versions` listet auf, was du hast. Jede Sicherung hat eine Versionskennung, ein Datum und eine Uhrzeit, und du brauchst sie für den Rückweg. Im echten Leben wäre E: nur die erste der drei Kopien. Es steckt im selben Rechner.",
  "task": "Installiere auf `FS01` das Feature `Windows-Server-Backup`, sichere Laufwerk `D:` auf `E:`, und liste die Versionen auf.",
  "key": "Niemand will eine Sicherung. Alle wollen eine Wiederherstellung.",
  "linux": "`restic backup` oder `borg create`, und ein LVM-Snapshot für das eingefrorene Bild.",
  "anatomy": [
   "beginne jetzt eine Sicherung",
   "schreibe sie hierhin",
   "sichere dieses Laufwerk",
   "ohne Fragen, denn aus der Ferne kann niemand antworten"
  ]
 },
 "s9-restore": {
  "title": "Und jetzt der Rückweg",
  "body": "Wähle einmal im Monat eine zufällige Datei, und stelle sie wieder her. **Nicht am ursprünglichen Ort**, denn das Original ist neuer, und jemand arbeitet damit, sondern in einen eigenen Ordner. Beweise dann, dass es dieselbe Datei ist: `Get-FileHash` berechnet einen Fingerabdruck des Inhalts. Sind die beiden Fingerabdrücke gleich, sind die Dateien gleich, bis aufs letzte Bit.\n\nMiss auch die Zeit. Zu jeder Sicherung gehören zwei Zahlen, und über sie sollte die Geschäftsführung entscheiden und nicht du. **RPO** ist die Frage „Wie viel Arbeit dürfen wir verlieren?“. Sie entscheidet, wie oft du sicherst. **RTO** ist die Frage „Wie lange darf es dauern?“. Sie entscheidet, wie du wiederherstellst. Musst du 600 GB über eine langsame Leitung zurückkopieren, macht keine Rede das schneller.",
  "task": "Finde auf `FS01` die Sicherungsversion der letzten Nacht. Stelle `D:\\Shares\\Finance\\budget-2027.xlsx` nach `D:\\Restore` wieder her, und vergleiche die Hashes des Originals und der wiederhergestellten Datei.",
  "key": "Eine Sicherung, die nie wiederhergestellt wurde, ist ein Gerücht.",
  "linux": "`restic restore --target /restore`, und `sha256sum`.",
  "anatomy": [
   "hole etwas zurück",
   "aus dieser Sicherung",
   "diese Datei",
   "in diesen Ordner und nicht über das Original"
  ]
 },
 "s9-cloud": {
  "title": "Der Serverraum von jemand anderem",
  "body": "Vielleicht hast du dich gefragt, wann dieser Kurs über die Cloud spricht. Die Antwort ist, dass er es die ganze Zeit getan hat. Ein Windows-Server in Azure oder bei Amazon hat dieselben Dienste, dieselben Ereignisprotokolle und dieselbe Firewall im Inneren. Du verbindest dich mit demselben PowerShell. Nur der graue Kasten gehört jemand anderem, und du musst ihn nicht tragen.\n\nWas sich ändert, sind die Namen einiger Dinge, die du kennst. **Microsoft Entra ID** ist ein Verzeichnis in der Cloud. Es hat Benutzer und Gruppen wie Active Directory, aber keine OUs, kein Kerberos im Herzen und keine Domänencontroller, die du neu starten könntest. Viele Firmen haben beides und synchronisieren es. **Intune** tut für Laptops, was die Gruppenrichtlinie für Computer in einer Domäne tut, und es arbeitet über das Internet, der Laptop muss also nie ins Büro kommen. **Azure Arc** setzt einen Server aus deinem Keller in dieselbe Liste wie die in der Cloud.\n\nDrei Gewohnheiten werden dort wichtiger. **Kosten:** Eine vergessene Testmaschine im eigenen Serverraum kostet ein bisschen Strom, und in der Cloud schickt sie jeden Monat eine Rechnung. **Identität:** Um das Gebäude steht keine Mauer mehr, also ist das Konto die Mauer. Ein zweiter Faktor für jeden Administrator ist keine Empfehlung, er ist das Schloss. **Code:** In der Cloud klickt niemand vierzig Server zusammen. Man beschreibt sie in einer Textdatei und lässt ein Werkzeug sie erstellen. Du weißt schon, wie es sich anfühlt, wenn ein Skript das für dich tut.\n\nUnd ein Satz für Diskussionen: Der Cloudanbieter garantiert, dass der Dienst läuft. Er garantiert nicht, dass sich deine Daten wiederherstellen lassen, nachdem dein Kollege sie gelöscht hat. Die 3-2-1-Regel kennt keine Ausnahme für die Gebäude anderer Leute."
 },
 "s9-wake": {
  "title": "Wer wacht zuerst auf?",
  "body": "Verliert ein Host den Strom und kommt zurück, muss jemand entscheiden, welche virtuellen Maschinen starten. Die Einstellung heißt `AutomaticStartAction` und hat drei Werte. `Nothing`: Sie bleibt aus. `StartIfRunning`: Sie startet, wenn sie vorher lief. `Start`: Sie startet immer.\n\n`StartIfRunning` ist der Standard, und es klingt schlau. Aber denk an eine Maschine, die du gerade für eine Wartung heruntergefahren hattest, als der Strom ausfiel. Sie bleibt aus, und niemand merkt es vor Montag. Für Server, die die Firma braucht, ist `Start` die ehrliche Antwort.\n\nAuch die Reihenfolge zählt. Der Domänencontroller sollte zuerst kommen, denn alle anderen fragen ihn nach Namen und Kennwörtern. Mit `AutomaticStartDelay` warten die anderen ein paar Minuten.",
  "task": "Sieh dir die Startaktion aller Maschinen auf `HV01` an. Die vier Server `DC01`, `FS01`, `WEB01` und `PRN01` sollen immer starten, und `TEST01` soll nie von selbst starten. Schalte nichts ein oder aus.",
  "key": "Wichtige Maschinen: Start. Testmaschinen: Nothing.",
  "linux": "`virsh autostart name`.",
  "anatomy": [
   "wer tut was?",
   "diese Maschine",
   "startet immer",
   "auf diesem Host"
  ]
 },
 "s9-wire": {
  "title": "Das Kabel, das du nicht anfassen kannst",
  "body": "Eine virtuelle Maschine hat eine Netzwerkkarte, und diese Karte hat ein Kabel, und das Kabel steckt in einem Switch. All das gibt es nur als Einstellung, und all das kann falsch sein.\n\n`Get-VMNetworkAdapter` zeigt, mit welchem virtuellen Switch eine Maschine verbunden ist. Ist das Feld leer, liegt das Kabel auf dem Boden. `Get-VMNetworkAdapterVlan` zeigt das VLAN. Eine Maschine im falschen VLAN ist kerngesund und einsam.\n\nDas Gute: Du kannst sie im laufenden Betrieb umstecken, von deinem Stuhl aus. `Connect-VMNetworkAdapter` steckt sie ein, `Set-VMNetworkAdapterVlan -Access -VlanId` wählt das VLAN. Vergleiche mit einer Maschine, die funktioniert. Das geht schneller als jeder Plan.",
  "task": "Vergleiche das Netzwerk von `TEST01` mit dem von `WEB01`. Verbinde `TEST01` mit `vSwitch-LAN`, und lege sie in VLAN 20.",
  "key": "Running und nicht erreichbar: Sieh dir das Kabel (Switch) und das VLAN an.",
  "linux": "Eine `bridge` und ein `tap`-Gerät, mit freundlicheren Namen.",
  "anatomy": [
   "stecke das Kabel dieser Maschine ein",
   "in diesen Switch",
   "und wähle das VLAN"
  ]
 },
 "s9-drill": {
  "title": "Die Übung",
  "body": "Jedes Büro hat einmal im Jahr eine Brandschutzübung. Alle gehen die Treppe hinunter, stehen auf dem Parkplatz, und jemand merkt, dass die Tür zum Hof abgeschlossen ist. Dafür ist eine Übung da. Sie soll nicht zeigen, dass alles funktioniert. Sie soll die abgeschlossene Tür finden, an einem Tag ohne Feuer.\n\nFür den Serverraum macht das fast niemand. Es gibt Sicherungen, es gibt einen Plan, und es gibt die Hoffnung, dass beides zusammenpasst. Dann kommt der Tag, und es stellt sich heraus: Die Sicherung ist da, aber das Kennwort dafür steht in einer Datei auf dem Server, der gerade verbrannt ist. Niemand kennt die Reihenfolge. Die Wiederherstellung dauert neunzehn Stunden und nicht die zwei, die einmal jemand geschätzt hat.\n\nFang klein an. Hol einmal im Monat **eine Datei** zurück, in einen anderen Ordner, und vergleiche sie mit dem Original. Zehn Minuten. Hol einmal im Quartal einen ganzen Server zurück, auf einem Testhost ohne Netzwerk. Schreib auf, wie lange es gedauert hat. Diese Zahl ist mehr wert als alle Broschüren.\n\nZwei Begriffe helfen dir, mit der Geschäftsführung zu reden. **Wie viel darf verloren gehen?** Läuft die Sicherung nachts, lautet die Antwort: bis zu einem Tag. **Wie lange darf es dauern?** Stell diese Frage vor dem Notfall, und stell sie denen, die für das Geld verantwortlich sind. Meistens sagen sie „nichts und sofort“. Dann zeigst du ihnen, was das kostet, und danach könnt ihr reden.\n\nUnd druck den Plan aus. Auf Papier. Er sollte dort liegen, wo du ohne Computer herankommst, mit Telefonnummern, der Reihenfolge und dem Ort der Kennwörter. Im Notfall ist der Dateiserver mit dem Notfallplan das Erste, was weg ist."
 },
 "s9-sc-update": {
  "title": "Szenario: Das Update, das nicht aufwachte",
  "body": "Letzte Nacht installierte ein Kollege auf `WEB01` ein Update und startete ihn neu. Er kam nicht zurück. Das Portal ist seit 23:10 Uhr offline, der Kollege schläft, und in seinen Notizen steht der Satz des Tages: „vorher Prüfpunkt gemacht, für alle Fälle“.\n\nEs gibt zwei Prüfpunkte. Lies die Namen und die Daten, bevor du durch die Zeit reist. Der falsche würde das Portal in den August zurückversetzen.",
  "key": "Benenne einen Prüfpunkt so, dass ein Fremder ihn um drei Uhr morgens benutzen kann.",
  "hint": "Die Daten verraten dir, welcher Prüfpunkt letzte Nacht gemacht wurde.",
  "goals": [
   "Sieh dir die Maschine auf ihrem Host an: Sie ist `Running`, aber der Heartbeat fehlt.",
   "Liste die Prüfpunkte auf, und stelle den richtigen wieder her.",
   "Starte `WEB01`, und beweise, dass `https://portal.harborpine.example` antwortet.",
   "Entferne den vergessenen Prüfpunkt vom August, der die Festplatte des Hosts auffrisst."
  ]
 },
 "s9-sc-deleted": {
  "title": "Szenario: Es war nur ein kleiner Ordner",
  "body": "08:05 Uhr. Sofia Brandt ruft an und spricht sehr leise. Der Ordner `Invoices` in der Freigabe `Finance` ist weg. „Ich glaube, ich habe aufgeräumt.“ Im Papierkorb ist er nicht, denn Dateien auf einer Netzwerkfreigabe kommen dort nie hin. Das Finanzamt erwartet diese Rechnungen heute.\n\nDu hast zwei Sicherungen, von Samstag- und von Sonntagabend. Sie fügt hinzu, dass sie seit 07:00 Uhr am Budget arbeitet. Nimm ihr das nicht auch noch weg.",
  "key": "Stell das Kleine wieder her und nicht das Große. Und sei freundlich: Sie wissen es schon.",
  "hint": "Stell nur den Ordner wieder her, der fehlt, und nicht die ganze Freigabe.",
  "goals": [
   "Finde die Versionen der Sicherung auf `FS01`.",
   "Stelle den Ordner `D:\\Shares\\Finance\\Invoices` aus der **neuesten** Sicherung wieder her, mit allen drei Rechnungen.",
   "Das Budget von heute Morgen darf nicht überschrieben werden.",
   "Schreibe `C:\\Reports\\restore.txt` mit `What:`, `From:`, `Result:` und `Lesson:`."
  ]
 },
 "s9-sc-drill": {
  "title": "Szenario: Die Brandschutzübung",
  "body": "Es ist nichts passiert. Genau deshalb ist heute ein guter Tag. Mara fragt: „Wenn jetzt die Gehaltsliste weg wäre, könnten wir sie zurückholen? Sag es mir nicht. Zeig es mir.“\n\nStelle die Datei `payroll-nov.csv` aus dem Ordner `D:\\Shares\\Finance` von `FS01` aus der neuesten Sicherung wieder her, aber in den Ordner `D:\\Drill`, damit niemand es bemerkt. Vergleiche die wiederhergestellte Datei per Hash mit dem Original. Schreibe das Ergebnis in `C:\\Reports\\drill.txt`: die Version der Sicherung und das Wort `identical` oder `different`. Räume dann auf.",
  "key": "Eine Sicherung ist eine Hoffnung. Eine wiederhergestellte Datei ist eine Tatsache.",
  "hint": "Zuerst die Liste der Versionen. Dann eine Datei wiederherstellen, an einen anderen Ort.",
  "goals": [
   "Stelle die Datei aus der neuesten Sicherung nach `D:\\Drill` wieder her.",
   "Vergleiche sie per Hash mit dem Original.",
   "`C:\\Reports\\drill.txt` enthält die Version und das Ergebnis.",
   "Das Original wurde nie angefasst, und `D:\\Drill` ist wieder weg."
  ]
 },
 "s9-check": {
  "title": "Wissenstest: Virtuelle Maschinen und Wiederherstellung",
  "q": [
   [
    "Warum ist ein Prüfpunkt keine Sicherung?",
    [
     "Er liegt auf demselben Speicher wie die Maschine",
     "Er ist zu klein",
     "Er hat keinen Namen",
     "Er braucht eine Lizenz"
    ],
    "Fällt der Host oder seine Festplatte aus, sind beide weg."
   ],
   [
    "Was sagt die 3-2-1-Regel?",
    [
     "Drei Kopien, zwei Arten von Speicher, eine davon woanders",
     "Drei Server, zwei Festplatten, ein Administrator",
     "Drei Sicherungen am Tag, zwei in der Woche, eine im Monat",
     "Drei Kennwörter, zwei Faktoren, ein Konto"
    ],
    "Die Kopie woanders übersteht Feuer, Diebstahl und die meisten Angriffe."
   ],
   [
    "Eine virtuelle Maschine ist `Running`, aber ihr Heartbeat sagt `NoContact`. Was bedeutet das?",
    [
     "Die Maschine ist an, aber das System darin antwortet nicht",
     "Der Host ist aus",
     "Die Maschine ist angehalten",
     "Alles ist in Ordnung"
    ],
    "Der Zustand kommt vom Host, der Heartbeat von innen."
   ],
   [
    "Wohin stellst du eine Datei wieder her, wenn du eine Sicherung testest?",
    [
     "In einen eigenen Ordner, und dann vergleichst du die Hashes",
     "Über das Original",
     "Auf den Desktop des Benutzers",
     "Nirgendwohin, das Protokoll genügt"
    ],
    "Das Original könnte neuer sein, und jemand arbeitet vielleicht damit."
   ],
   [
    "Was beschreibt der RPO?",
    [
     "Wie viel Arbeit verloren gehen darf",
     "Wie lange die Reparatur dauern darf",
     "Wie groß die Sicherung ist",
     "Wer verantwortlich ist"
    ],
    "Er entscheidet, wie oft du sicherst. Die Zeit für die Reparatur ist der RTO."
   ],
   [
    "Was ist der Unterschied zwischen `Stop-VM` und `Stop-VM -TurnOff`?",
    [
     "Das Erste fährt das System ordentlich herunter, das Zweite zieht den Stecker",
     "Das Zweite ist nur schneller",
     "Das Erste löscht die Maschine",
     "Es gibt keinen"
    ],
    "Nimm `-TurnOff` nur, wenn das System darin nicht mehr antwortet."
   ],
   [
    "Welche Startaktion passt zu einem Server, den die Firma immer braucht?",
    [
     "`Start`",
     "`Nothing`",
     "`Save`",
     "`StartIfRunning`"
    ],
    "Mit StartIfRunning bleibt er aus, falls er beim Stromausfall zufällig aus war."
   ],
   [
    "Eine virtuelle Maschine läuft, und niemand kann sie erreichen. Was siehst du dir auf dem Host an?",
    [
     "Ihren virtuellen Switch und ihr VLAN",
     "Die Größe ihrer Festplatte",
     "Ihren Namen",
     "Die Anzahl ihrer Prüfpunkte"
    ],
    "Das Kabel einer virtuellen Maschine ist eine Einstellung."
   ],
   [
    "Was ist der beste Beweis, dass eine Sicherung gut ist?",
    [
     "Eine Datei, die daraus wiederhergestellt und verglichen wurde",
     "Ein grünes Häkchen im Programm",
     "Eine große Datei auf der Festplatte",
     "Die Rechnung des Lieferanten"
    ],
    "Tu es an einem ruhigen Tag, in einen anderen Ordner."
   ]
  ]
 }
};
