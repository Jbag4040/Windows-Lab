/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter p4, de. The fields are explained at fill() in js/i18n.js.
export default {
 "p-ransom": {
  "from": [
   "Sofia Brandt, Leiterin Finanzen",
   "Telefon, 08:12"
  ],
  "title": "Dateien mit einer neuen Endung",
  "body": "„Unsere Dateien haben eine seltsame Endung, `.locked`, und keine lässt sich öffnen. Und im Ordner liegt eine Textdatei, auf der steht *read me now*. Während ich mit Ihnen rede, kommt schon die nächste dazu.“\n\nDie Dateien liegen auf `FS01`, in `D:\\Shares\\Finance`. Auf Laufwerk `E:` sind die Sicherungen der letzten Nächte. Irgendwo in der Firma arbeitet in diesem Moment ein Computer sehr fleißig, und während du liest, wird er schneller.",
  "key": "Isolieren, Konto sperren, Beweise sichern, wiederherstellen. In dieser Reihenfolge.",
  "expect": [
   [
    "Der Computer, der es tut, erreicht den Dateiserver nicht mehr.",
    "Der befallene Computer (`WS-021`) ist noch verbunden und kann weitermachen."
   ],
   [
    "Das benutzte Konto kann im Moment nichts tun.",
    "Das Konto von Daniel Okafor ist noch aktiv, mit demselben Kennwort."
   ],
   [
    "Die Dateien der Finanzabteilung sind zurück und lesbar.",
    "Mindestens eine Datei der Finanzabteilung fehlt noch oder ist verschlüsselt."
   ],
   [
    "Die Beweise sind noch da: die Nachricht der Erpresser und das Programm auf dem Computer.",
    "Die Nachricht ist weg, oder ein Ereignisprotokoll wurde geleert. Polizei und Versicherung werden danach fragen."
   ],
   [
    "`C:\\Reports\\incident.txt` sagt, was du weißt: `Source:`, `Account:`, `Contained:` und `Restored:`.",
    "Der Bericht `C:\\Reports\\incident.txt` fehlt, ist unvollständig oder nennt den Computer nicht."
   ]
  ],
  "direction": "Der Dateiserver weiß, wer die Dateien offen hat. Erst anhalten, dann wiederherstellen. Andersherum fütterst du ihn.",
  "debrief": "Die Reihenfolge hat alles entschieden. Die offizielle Checkliste der CISA beginnt mit demselben Schritt: herausfinden, welche Systeme betroffen sind, und sie sofort **isolieren**. Trenne den Computer vom Netzwerk und lass ihn eingeschaltet, denn sein Arbeitsspeicher enthält vielleicht den Schlüssel und den Beweis.\n\nDann das Konto, dann der Weg zurück, und erst dann die Fragen. Wer zuerst wiederherstellt, sieht zu, wie auch die frischen Dateien verschlüsselt werden.\n\nDiese Firma konnte über die Nachricht lächeln, und zwar nur aus einem Grund: Die Sicherung war gut, und sie lag außer Reichweite für das Konto eines Buchhalters."
 },
 "p-nonames": {
  "from": [
   "Alle",
   "07:25, alle Telefone gleichzeitig"
  ],
  "title": "Nichts hat einen Namen",
  "body": "„Nichts geht.“ Diesmal stimmt es. Kein Portal, keine Laufwerke, keine Anmeldung, kein Internet, kein Drucken. Du versuchst, dich mit einem Server zu verbinden, und liest: Der Name kann nicht aufgelöst werden. Kein Name, auf keiner Maschine.\n\nAn der Wand neben deinem Schreibtisch hängt ein Blatt, das jemand vor Jahren gedruckt hat: `DC01 10.20.0.10`, `DC02 10.20.0.11`, `FS01 10.20.0.20`, `WEB01 10.20.0.30`, `HV01 10.20.0.40`, `PRN01 10.20.0.50`. `DC01` ist eine virtuelle Maschine auf `HV01`, und `DC02` ist eine eigene Maschine.\n\nPowerShell-Remoting mag keine Adressen ohne Namen. Es will die Adresse in der Liste der vertrauenswürdigen Hosts sehen (`Set-Item WSMan:\\localhost\\Client\\TrustedHosts`), und es will deine Anmeldedaten.",
  "key": "Es war das DNS. Arbeite mit Adressen, und prüfe den Ersatz, bevor du ihn brauchst.",
  "expect": [
   [
    "Namen gehen wieder, in der Zentrale und in der Filiale.",
    "Computer können noch immer keine Namen auflösen."
   ],
   [
    "`DC01` läuft wieder.",
    "Die virtuelle Maschine `DC01` ist noch aus."
   ],
   [
    "**Beide** Domänencontroller beantworten DNS-Fragen und tun es auch nach einem Neustart.",
    "Einer der beiden DNS-Server läuft nicht oder startet nicht von selbst. Dann legt der nächste einzelne Ausfall wieder alles lahm."
   ],
   [
    "Die Liste der vertrauenswürdigen Hosts bleibt nicht weit offen.",
    "TrustedHosts auf `ADM01` enthält `*`. Für einen Notfall ist das verständlich. Für morgen ist es das nicht."
   ]
  ],
  "direction": "Wenn Namen nicht gehen, arbeite mit Zahlen. Welcher der beiden Controller lebt, und warum antwortet er nicht?",
  "debrief": "`DC01` ist um 07:20 abgestürzt. Das hätte ein kleines Ereignis sein sollen, denn es gibt einen zweiten. Aber auf `DC02` hatte jemand 19 Tage vorher den DNS-Dienst deaktiviert, und niemand hatte es gemerkt, weil `DC01` alles beantwortete. Zwei Sicherheitsnetze, und eines davon lag seit Wochen am Boden.\n\nDie größten Ausfälle sind selten ein großer Fehler. Sie sind ein kleiner, der auf einen älteren, stillen trifft. Prüfe das Ersatzrad. Und lass das Blatt an der Wand, auf Papier."
 },
 "p-timeroot": {
  "from": [
   "Produktionsplanung, dann alle",
   "08:00"
  ],
  "title": "Die Uhr von allen",
  "body": "Jede Uhr in der Firma geht elf Minuten vor, und die Kunden haben es vor euch bemerkt: Token laufen ab, bevor sie gültig sind, und die Bank weist die Überweisungen der Finanzabteilung zurück, weil sie „aus der Zukunft kommen“. Computer, die du von Hand stellst, gehen nach einer Weile wieder falsch.\n\nIn einer Domäne fragen die Computer einen Controller, und die Controller fragen `DC01`. `DC01` sollte eine verlässliche Quelle im Internet fragen, `0.pool.ntp.org`. Er ist eine virtuelle Maschine auf `HV01`. Am Freitag bekam `HV01` eine neue Hauptplatine.",
  "key": "Die Zeit hat eine Wurzel. Repariere sie dort und schneide den Faden zum Host durch.",
  "expect": [
   [
    "Die Uhr von `DC01` stimmt.",
    "Die Uhr von `DC01` geht noch falsch."
   ],
   [
    "`DC01` bezieht seine Zeit aus einer echten Quelle und nicht von seinem Host.",
    "`DC01` fragt noch immer keine Zeitquelle außerhalb."
   ],
   [
    "Der Host stellt die Uhr von `DC01` nicht mehr.",
    "Hyper-V gleicht die Uhr von `DC01` noch mit seiner eigenen ab. In einer Minute ist der Fehler wieder da."
   ],
   [
    "Der Zeitdienst läuft auf beiden Controllern.",
    "Der Zeitdienst läuft auf einem Domänencontroller nicht."
   ]
  ],
  "direction": "Folge der Zeit nach oben: Wer fragt wen? Ganz oben streiten sich zwei Quellen um dieselbe Uhr.",
  "debrief": "Die Zeit fließt von einer Maschine herab: dem Controller mit der Rolle des PDC-Emulators. Geht dieser falsch, gehen alle falsch, gemeinsam und in völliger Einigkeit. Deshalb ging die Anmeldung noch: Kerberos vergleicht die Uhren miteinander und nicht mit der Sonne.\n\nHyper-V gibt seinen Maschinen die eigene Zeit, für gewöhnliche ein freundlicher Dienst. Für die Wurzel der Domäne entsteht daraus ein Kreis. Microsoft rät, es dort abzuschalten und eine echte Zeitquelle anzugeben."
 },
 "p-replication": {
  "from": [
   "Der Helpdesk",
   "10:15"
  ],
  "title": "Zwei Wahrheiten",
  "body": "„Das klingt jetzt komisch. Ich habe das Kennwort eines Benutzers zurückgesetzt. Auf manchen Computern geht das neue, auf anderen nur das alte. Den neuen Mitarbeiter von gestern gibt es in der Zentrale und in der Filiale nicht. Und Priya ist in der Gruppe *und* nicht in der Gruppe, je nachdem, wen ich frage.“\n\nAm Wochenende hat ein Berater die Server „gehärtet“. Sein Bericht hat 40 Seiten. Die Firewall muss an bleiben, darauf bestehen die Prüfer, und sie haben recht.",
  "key": "Zwei Antworten auf eine Frage: Prüfe die Replikation.",
  "expect": [
   [
    "Die beiden Controller können wieder miteinander reden.",
    "Die Replikation zwischen `DC01` und `DC02` schlägt noch fehl."
   ],
   [
    "Die Änderungen der letzten zwei Tage sind angekommen.",
    "Die Verbindung steht, aber seitdem wurde nichts kopiert. Überlass es nicht dem Zufall, wann das geschieht."
   ],
   [
    "Die Firewall von `DC02` ist an.",
    "Du hast die Firewall eines Domänencontrollers abgeschaltet. Das Problem war die Regel und nicht die Firewall."
   ],
   [
    "Beide Controller bestehen ihre Untersuchung.",
    "Niemand hat `DC02` nach der Reparatur untersucht (`dcdiag`), oder einer seiner Dienste ist angehalten."
   ]
  ],
  "direction": "Zwei Antworten auf dieselbe Frage, je nachdem, wen du fragst. Wann haben die beiden zuletzt miteinander geredet, und was steht zwischen ihnen?",
  "debrief": "Im Bericht hieß es „veraltetes RPC“. Es ist der Port, über den Domänencontroller einander seit 25 Jahren ihre Änderungen kopieren, und sie tun es noch. Die Regel war nicht böse. Nur hatte niemand gefragt, was davon abhängt.\n\nReden Controller länger als etwa 180 Tage nicht miteinander, dürfen sie es nie wieder tun. Deshalb gehört die Replikation in die wöchentliche Prüfung. Härten ist richtig und nötig, und es ist eine Änderung wie jede andere: auf einer Maschine getestet, mit einer Liste dessen, was danach noch gehen soll."
 },
 "p-massdisable": {
  "from": [
   "Alle, die nicht in der IT sind",
   "08:10"
  ],
  "title": "Alle sind gefeuert",
  "body": "„Ihr Konto wurde deaktiviert. Wenden Sie sich an den Systemadministrator.“ Der Empfang, das Lager, die Finanzabteilung, der Vertrieb. Die Leiterin der Finanzen steht in deiner Tür und möchte wissen, ob es etwas gibt, das man ihr sagen sollte.\n\nUm 07:48 ist etwas geschehen. Dein Auszubildender schlägt vor: `Get-ADUser -Filter * | Enable-ADAccount`. Das wäre schnell. Es würde auch alle zurückholen, die die Firma jemals verlassen haben.",
  "key": "Mach es nach dem Protokoll rückgängig, nicht nach dem Gefühl. Und gib jedem Skript einen Punkt, an dem es anhält.",
  "expect": [
   [
    "Die fünf Mitarbeiter können wieder arbeiten: Priya, Daniel, Sofia, Tomas und Lucia.",
    "Mindestens eines der fünf Konten ist noch deaktiviert. Falls du es schon aktiviert hattest: Etwas hat es wieder deaktiviert."
   ],
   [
    "Jordan Hale, der im Oktober ging, bleibt draußen.",
    "Das Konto von Jordan Hale ist aktiv. Er hat die Firma im Oktober verlassen."
   ],
   [
    "Was auch immer es war, es kann es in einer Stunde nicht wieder tun.",
    "Der Auftrag, der das verursacht hat, ist noch aktiv und läuft jede Stunde."
   ],
   [
    "`C:\\Reports\\hr-sync.txt` erklärt es Leuten, die nicht dabei waren: `Cause:`, `Effect:`, `Fix:`, `Prevention:`.",
    "Der Bericht `C:\\Reports\\hr-sync.txt` fehlt oder ist unvollständig."
   ]
  ],
  "direction": "Das Sicherheitsprotokoll von `DC01` kennt jedes deaktivierte Konto, die Uhrzeit und **wer es getan hat**. Erst die Ursache anhalten, dann genau diese Liste zurückdrehen.",
  "debrief": "Die Liste aus der Personalabteilung war leer angekommen. Das Skript fragte „wer steht nicht auf der Liste?“ und bekam die Antwort: alle. Es tat genau, was man ihm gesagt hatte, schnell und ohne Zweifel. So ist Automatisierung.\n\nDie Reparatur stützte sich auf das Protokoll und nicht auf das Gedächtnis. Es nennt die fünf Konten und trennt sie von dem einen, das im Oktober aus gutem Grund deaktiviert wurde. Die Vorbeugung ist eine Zeile: Ist die Liste leer, oder würden sich mehr als eine Handvoll Konten ändern, halte an und frag einen Menschen."
 },
 "p-nightadmin": {
  "from": [
   "Mara Lindqvist, IT",
   "Auf dem Weg zur Arbeit, 08:12"
  ],
  "title": "03:12",
  "body": "„Unser System hat mir gemeldet, dass ich letzte Nacht um 03:12 ein Konto angelegt habe. Um 03:12 habe ich geschlafen. Ich habe noch nichts angefasst, ich sitze im Bus. Mein Laptop ist bei mir. Kannst du anfangen?“\n\nDie Meldung nennt das Konto `helpdesk01`. Die Protokolle sind auf `DC01`, und Mara sagt: „Wäre ich an deren Stelle, wäre ich zuerst auf den Webserver gegangen. Der ist von außen erreichbar.“ Nimm an, dass alles, was sie angefasst haben, noch offen ist.",
  "key": "Konten, Sitzungen, Rückrufe: Schließ alle drei, und behalte die Protokolle.",
  "expect": [
   [
    "Das fremde Konto kann nichts mehr tun.",
    "`helpdesk01` ist noch aktiv, oder es ist noch Mitglied der `Domain Admins`."
   ],
   [
    "Das gestohlene Konto hat ein neues Kennwort.",
    "Das Konto, das die Eindringlinge zuerst benutzt haben, hat noch das Kennwort, das sie kennen."
   ],
   [
    "Auf `WEB01` ist niemand Fremdes angemeldet.",
    "Auf `WEB01` läuft noch eine Sitzung oder ein Programm der Eindringlinge."
   ],
   [
    "Sie können nicht von selbst zurückkommen.",
    "Auf `WEB01` ruft sie jede Stunde etwas zurück."
   ],
   [
    "Die Spuren sind unberührt.",
    "Die Protokolle, die den Angriff beweisen, sind weg."
   ],
   [
    "`C:\\Reports\\intrusion.txt` hat eine `Timeline:`, die `Accounts:`, die `Systems:` und was noch `Open:` ist.",
    "Der Bericht `C:\\Reports\\intrusion.txt` fehlt oder nennt das Konto und den Server nicht."
   ]
  ],
  "direction": "Folge ihrem Weg: Wer hat das Konto angelegt, von wo hat sich diese Person angemeldet, und was hat sie dort hinterlassen? Drei Dinge halten sie drinnen: Konten, Sitzungen und etwas, das zurückruft.",
  "debrief": "Sind Eindringlinge erst einmal drinnen, haben sie es nicht mehr eilig. Sie richten sich ein: ein Konto mit langweiligem Namen, eine Aufgabe, die nach Windows klingt, eine Sitzung, die offen bleibt. Deaktivierst du nur das Konto, bleiben zwei von dreien.\n\nMara für die tägliche Arbeit aus den `Domain Admins` zu nehmen wäre die nächste Entscheidung. Ein gewöhnliches Konto, das zugleich Administrator ist, macht aus einem gestohlenen Kennwort eine gestohlene Firma.\n\nDu hast es eingedämmt, und es ist nicht vorbei. Ein Server, auf dem jemand fünf Stunden lang Administrator war, wird neu aufgebaut und nicht gesäubert."
 },
 "p-shares": {
  "from": [
   "Die ganze Zentrale",
   "07:15"
  ],
  "title": "Alle Dateien, keine Türen",
  "body": "Der Systemdatenträger von `FS01` ist in der Nacht gestorben. Der diensthabende Kollege hat Windows auf einem neuen installiert und den Datenträger mit den Daten angeschlossen. „Alle Dateien sind da, ich habe nachgesehen. Um fünf war ich im Bett.“\n\nDie Dateien sind da, und niemand kommt an sie heran. Die Freigaben waren in der Registrierung des alten Systemdatenträgers gespeichert. Auf deinem Computer gibt es eine Liste vom Oktober: `C:\\Reports\\shares-2026.csv`.",
  "key": "Freigaben wohnen in der Registrierung. Exportiere sie an einem ruhigen Tag.",
  "expect": [
   [
    "Alle drei Freigaben gibt es wieder, mit ihren alten Namen und Ordnern.",
    "Mindestens eine der drei Freigaben fehlt oder führt zum falschen Ordner."
   ],
   [
    "Die Finanzabteilung kann in ihrem Ordner arbeiten, und nur sie.",
    "Die Finanzabteilung kann ihre Dateien nicht ändern, oder andere können sie lesen."
   ],
   [
    "Der Zugriff auf die Freigaben ist der aus der Liste.",
    "Die Berechtigungen der Freigaben stimmen nicht mit der Liste überein."
   ],
   [
    "Die Dateien und ihre eigenen Berechtigungen wurden nicht verändert.",
    "Die Berechtigungen der Ordner selbst wurden geändert. Sie waren nicht beschädigt."
   ]
  ],
  "direction": "Die Liste sagt dir alles, was die Registrierung vergessen hat. Leg die Freigaben an, wie es dort steht, und teste mit jemandem, der hinein muss, und mit jemandem, der es nicht darf.",
  "debrief": "Die Berechtigungen von Dateien liegen auf dem Datenträger, neben den Dateien. Die Freigaben liegen in der Registrierung des Servers. Stirbt der Systemdatenträger, überlebt eines von beiden.\n\nDie Liste vom Oktober hat den Morgen gerettet. Sie anzulegen hat eine Zeile gekostet: `Get-SmbShare | Get-SmbShareAccess | Export-Csv`. Sicherungen retten Daten. Dokumentation rettet die Dinge, die in keiner Datei stehen."
 },
 "p-switch": {
  "from": [
   "Lucia Santos, Filiale 2",
   "Von ihrem Privattelefon, 07:20"
  ],
  "title": "Der Switch hat alles vergessen",
  "body": "„Zehn Minuten lang war der Strom weg. Jetzt ist er wieder da, alle Lampen sind an, und nichts geht: weder die beiden Computer noch der Etikettendrucker. Der Lkw kommt um neun.“\n\nDer Switch `SW-BR2` antwortet. In seinem Protokoll steht, dass er eine Konfiguration vom August letzten Jahres geladen hat. In deinen Berichten liegt `C:\\Reports\\sw-br2-ports.txt`, und das ist viel neuer.",
  "key": "Was nicht gespeichert ist, existiert bis zum nächsten Stromausfall.",
  "expect": [
   [
    "Beide Computer und der Etikettendrucker sind erreichbar.",
    "Mindestens eines der drei Geräte in der Filiale ist noch immer nicht erreichbar."
   ],
   [
    "Die Leitung zur Zentrale wurde nicht angefasst.",
    "Der Uplink des Switches wurde geändert."
   ],
   [
    "Der nächste Stromausfall wird langweilig.",
    "Die Konfiguration wurde nicht gespeichert. Repariert ist es nur bis zum nächsten Stromausfall."
   ]
  ],
  "direction": "Vergleiche, was der Switch über seine Ports sagt, mit dem, was das Dokument sagt.",
  "debrief": "Ein Switch hat zwei Konfigurationen: die, die gerade läuft, und die, die er beim Start lädt. Fünfzehn Monate lang hatten Leute die erste geändert und nie gespeichert. Alles ging, bis der Strom ausfiel. In den Foren der Hersteller taucht diese Frage immer wieder auf, und die erste Antwort lautet immer: Hast du gespeichert?\n\n`write memory` am Ende jeder Änderung und eine Kopie der Konfiguration an einem anderen Ort."
 },
 "p-lockout": {
  "from": [
   "Dein Kollege Jonas",
   "An deinem Schreibtisch, sehr blass, 11:30"
  ],
  "title": "Die Regel, die ihren Autor aussperrte",
  "body": "„Da war eine Adresse aus `203.0.113.0/24`, die ständig unseren Webserver abgesucht hat. Ich wollte dieses Netz auf `WEB01` sperren. Daneben hatte ich den Netzwerkplan offen, und ich glaube, ich habe die falsche Zeile kopiert. Meine Sitzung ist eingefroren. Aus dem Servernetz kommt niemand mehr hinein, und ich traue mich nicht, ihn neu zu starten.“\n\nFür die Kunden geht das Portal noch. `WEB01` ist eine virtuelle Maschine auf `HV01`, und der Weg durch den Host braucht das Netzwerk nicht.",
  "key": "Bevor du sperrst, plane den Weg zurück. Und kenne die Tür, die kein Netzwerk braucht.",
  "expect": [
   [
    "`WEB01` lässt sich wieder von `ADM01` aus verwalten.",
    "`ADM01` kann sich noch immer nicht mit `WEB01` verbinden."
   ],
   [
    "Das Netz, das er meinte, ist gesperrt.",
    "Der Scanner aus `203.0.113.0/24` erreicht den Webserver noch. Die ursprüngliche Aufgabe ist nicht erledigt."
   ],
   [
    "Die Firewall ist an, und das Portal war nie unterbrochen.",
    "Die Firewall ist aus, der Server wurde neu gestartet, oder das Portal antwortet nicht."
   ]
  ],
  "direction": "Geh durch den Host hinein. Such dort nach Regeln, die sperren, und sieh dir an, welche Adressen sie sperren.",
  "debrief": "Jeder, der Firewalls aus der Ferne verwaltet, hat das einmal getan, und wer es abstreitet, macht es noch nicht lange. Eine Regel, die sperrt, schlägt jede Regel, die erlaubt.\n\nEs gibt einen einfachen Schutz: Plane vor einer riskanten Änderung den Weg zurück. Eine geplante Aufgabe, die die Regel in zehn Minuten entfernt, kostet eine Zeile. Kommst du noch hinein, löschst du die Aufgabe. Wenn nicht, trinkst du einen Kaffee und wartest.\n\nUnd sei nett zu Jonas. Er kam nach zwei Minuten zu dir und nicht nach zwei Stunden."
 },
 "p-growing": {
  "from": [
   "Überwachung",
   "Alarm, 15:52"
  ],
  "title": "Das Laufwerk, das sich beim Zusehen füllt",
  "body": "„`WEB01`: 14 GB frei auf C:.“ Zwei Minuten später: „12 GB“. Dann: „11 GB“. Man braucht keinen Taschenrechner, um zu sehen, wo das endet, und auf diesem Laufwerk lebt das Portal.\n\nJeder Befehl, den du tippst, kostet ein wenig Zeit, und das Laufwerk wartet nicht.",
  "key": "Erst der Hahn, dann der Eimer.",
  "expect": [
   [
    "Das Laufwerk füllt sich nicht weiter.",
    "Was auch immer das Laufwerk füllt, ist noch am Werk."
   ],
   [
    "Auf C: sind mindestens 60 GB frei.",
    "Auf C: ist noch zu wenig Platz."
   ],
   [
    "Es beginnt nach dem nächsten Neustart nicht von vorn.",
    "Nach dem nächsten Neustart geht es wieder los."
   ],
   [
    "Das Portal geht, und seine eigenen Protokolle sind vollständig.",
    "Das Portal antwortet nicht, oder auch seine Besucherprotokolle wurden gelöscht."
   ]
  ],
  "direction": "Läuft ein Boot voll, fängst du nicht mit dem Eimer an. Welche Datei wächst, und wer schreibt sie?",
  "debrief": "Hättest du die Datei zuerst gelöscht, hättest du 71 GB, ein falsches Gefühl von Sicherheit und beim Abendessen den nächsten Alarm bekommen. Also: die größte Datei mit dem neuesten Datum finden, den Prozess finden, der sie schreibt, den Prozess anhalten, den Dienst deaktivieren, und dann aufräumen.\n\nDer Lieferant hatte für einen Test eine ausführliche Ablaufverfolgung eingeschaltet, mit der freundlichen Erinnerung, sie wieder abzuschalten. Erinnerungen in einem Ereignisprotokoll liest niemand."
 },
 "p-hostpatch": {
  "from": [
   "Der Kollege vom Nachtdienst",
   "Übergabe, 07:30"
  ],
  "title": "Läuft, gesund, unerreichbar",
  "body": "„Der Host `HV01` hat neue Netzwerktreiber bekommen. Alles grün. Alle virtuellen Maschinen laufen, ich habe sie geprüft.“ Er hat recht. Sie laufen. Und trotzdem antworten `FS01`, `PRN01` und `WEB01` nicht, und die Telefone klingeln.\n\n`DC01` ist auf demselben Host und geht. Die Server von Harborpine gehören in VLAN 20.",
  "key": "Läuft heißt nicht erreichbar. Vergleiche den, der geht, mit denen, die nicht gehen.",
  "expect": [
   [
    "`FS01`, `PRN01` und `WEB01` sind wieder erreichbar.",
    "Mindestens einer der drei Server antwortet noch immer nicht."
   ],
   [
    "Die Benutzer merken es: Dateien, Drucken und das Portal.",
    "Von den Computern der Benutzer aus fehlt noch einer der Dienste."
   ],
   [
    "Keine Maschine wurde dafür neu gestartet.",
    "Ein Server wurde neu gestartet. In seinem Inneren war nichts falsch."
   ],
   [
    "`DC01` ist, wo er war.",
    "Du hast auch das Netzwerk von `DC01` geändert, dem einzigen, der ging."
   ]
  ],
  "direction": "Eine Maschine geht und drei nicht, auf demselben Host. Vergleiche die vier: An welchem Switch hängen sie, und in welchem VLAN sind sie?",
  "debrief": "Eine virtuelle Maschine hat ein virtuelles Kabel. Nach dem Treiberupdate war der Switch neu angelegt worden, und zwei Kabel lagen auf dem Boden. Das dritte steckte im richtigen Switch, im falschen VLAN. Im Inneren der Maschinen war nichts falsch, also hätte ein Neustart nichts geändert.\n\n„Läuft“ ist der Zustand der Maschine und nicht der des Dienstes. Prüfe nach einer Wartung, was die Benutzer benutzen: eine Datei, eine Seite, einen Ausdruck."
 },
 "p-friday": {
  "from": [
   "Vier Tickets in sechs Minuten",
   "Freitag, 16:40"
  ],
  "title": "Freitag, 16:40",
  "body": "„Das Portal ist aus.“ „Alle gemeinsamen Laufwerke sind weg.“ „Niemand kann drucken.“ Und die Überwachung fügt hinzu: „`DC02`: DNS antwortet nicht.“ Dein Zug fährt um 17:30.\n\nVier Systeme, vier Teams, vier Anfänge einer Besprechung. Du hast in den letzten Wochen gesehen, dass mehrere Ausfälle in derselben Minute selten mehrere Ursachen haben. Reparierst du sie einzeln, dann sei schnell, und sei darauf gefasst, es noch einmal zu tun.",
  "key": "Vier Ausfälle, eine Minute, eine Ursache. Anhalten, alles reparieren, die stillen prüfen, aufschreiben.",
  "expect": [
   [
    "Das Portal, die gemeinsamen Laufwerke und das Drucken gehen für die Benutzer.",
    "Mindestens einer der drei Dienste fehlt noch. War er schon zurück: Etwas hat ihn wieder angehalten."
   ],
   [
    "Der zweite DNS-Server antwortet wieder.",
    "Der DNS-Dienst auf `DC02` läuft nicht."
   ],
   [
    "Alle betroffenen Dienste starten wieder von selbst, auch die stillen.",
    "Mindestens ein Dienst ist noch deaktiviert. Sechs wurden angefasst, und nur vier davon haben ein Telefon klingeln lassen."
   ],
   [
    "Die Ursache ist abgeschaltet.",
    "Die gemeinsame Ursache ist noch aktiv und schlägt innerhalb der nächsten Stunde wieder zu."
   ],
   [
    "`C:\\Reports\\friday.txt` erzählt die Geschichte: `Cause:`, `Effect:`, `Fix:`, `Prevention:`.",
    "Der Bericht `C:\\Reports\\friday.txt` fehlt oder ist unvollständig."
   ]
  ],
  "direction": "Was haben die vier Server in derselben Minute gemeinsam? Ihre Ereignisprotokolle sagen dir, was mit ihnen gemacht wurde. Frag dann, wer alle vier erreichen kann.",
  "debrief": "Ein Skript, im Internet gefunden, mit einem Versprechen in der ersten Zeile. Es lief mit den höchsten Rechten auf der einen Maschine, die alle anderen erreichen kann. Dein Verwaltungshost ist ein Schlüssel zu allem, und so sieht ein verliehener Schlüssel aus.\n\nDie Lehre war wieder die Reihenfolge: erst die gemeinsame Ursache, dann die Dienste, und dann die zwei stillen, wegen derer niemand angerufen hatte. `W32Time` wäre am Dienstag ein Ticket geworden, mit dem Titel „falsches Kennwort“.\n\nDann der Bericht, solange du die Uhrzeiten noch weißt. Dein Zug fährt um 17:30, und du wirst darin sitzen."
 },
 "p-badupdate": {
  "from": [
   "Die ganze Firma",
   "Montag, 08:05"
  ],
  "title": "Freitags gepatcht, montags Panik",
  "body": "Niemand kann drucken. Auf `PRN01` stirbt der Druckdienst eine Sekunde nach jedem Start. Die Warteschlange ist leer, diesmal ist es also kein beschädigter Auftrag.\n\nLetzte Woche war alles in Ordnung. Ein Hinweis des Druckerlieferanten liegt in `C:\\Reports\\advisory.txt`. Auf `PRN01` ist niemand angemeldet, du darfst ihn also neu starten. Auf allen anderen Servern gilt: Updates bleiben Updates.",
  "key": "So wenig wie möglich entfernen, von so wenigen wie möglich, und mit einem Datum für den Weg zurück.",
  "expect": [
   [
    "Der Druckdienst läuft und bleibt am Laufen.",
    "Der Druckdienst auf `PRN01` läuft nicht."
   ],
   [
    "Nur das fehlerhafte Update wurde dort entfernt. Die anderen sind noch da.",
    "Das fehlerhafte Update ist auf `PRN01` noch aktiv, oder du hast auch eines entfernt, das du brauchtest."
   ],
   [
    "Alle anderen Server haben ihre Updates behalten und wurden nicht neu gestartet.",
    "Du hast ein Update von einem Server entfernt, der nicht betroffen war, oder einen neu gestartet."
   ],
   [
    "Die Leute können wieder drucken.",
    "`PRN01` ist nicht erreichbar."
   ]
  ],
  "direction": "Was hat sich geändert, seit es das letzte Mal ging? Und wie entfernt man ein Paket ohne Fenster?",
  "debrief": "Ein Update, das etwas kaputt macht, ist eine Entscheidung zwischen zwei Risiken. Mit ihm kann niemand drucken. Ohne es bleibt ein Loch offen. Für einen Server, für acht Tage, mit einem Datum, an dem die korrigierte Version kommt, ist das eine gute Entscheidung. Für alle Server wäre es eine schlechte gewesen.\n\nSchreib es auf: welcher Server, welches Update, bis wann. Ein entferntes Update, das alle vergessen haben, ist schlimmer als der Absturz."
 },
 "p-recyclebin": {
  "from": [
   "Der neue Auszubildende",
   "An deinem Schreibtisch, blass, 08:20"
  ],
  "title": "Zwei Menschen sind weg",
  "body": "„Ich sollte zwei alte Testkonten löschen. Ich glaube, ich habe die falschen Zeilen markiert. Die Finanzabteilung hat gerade angerufen. Zwei Leute können sich nicht mehr anmelden. Es ... es gibt sie nicht mehr.“\n\nEs sind Daniel Okafor und Sofia Brandt. Der Papierkorb von Active Directory ist eingeschaltet. Im selben Papierkorb liegt Jordan Hale, dessen Konto vor zwei Monaten mit Absicht gelöscht wurde.",
  "key": "Wiederherstellen, nie neu anlegen. Und danke dem, der sofort gekommen ist.",
  "expect": [
   [
    "Daniel und Sofia gibt es wieder, und sie können sich anmelden.",
    "Mindestens eines der beiden Konten fehlt noch."
   ],
   [
    "Es sind **dieselben** Konten wie vorher und keine neuen mit demselben Namen.",
    "Du hast neue Konten angelegt. Sie sehen gleich aus, aber Windows kennt sie nicht: Die alten Rechte, Dateien und Profile gehören zu einer anderen Nummer."
   ],
   [
    "Sie können mit ihren Dateien arbeiten, ohne neues Kennwort.",
    "Sie können ihre Dateien nicht öffnen, oder sie haben ein neues Kennwort bekommen."
   ],
   [
    "Jordan Hale blieb im Papierkorb.",
    "Du hast auch ein Konto zurückgeholt, das mit Absicht gelöscht worden war."
   ]
  ],
  "direction": "Leg niemanden an. Sieh in den Papierkorb, nimm genau zwei heraus, und prüfe, was sie mitgebracht haben.",
  "debrief": "Ein Benutzer ist kein Name, sondern eine lange Nummer, die SID. Daran hängen alle Rechte in der Firma. Ein neues Konto mit demselben Namen wäre ein Fremder gewesen, der aussieht wie Daniel. Der Papierkorb gibt das Original zurück, mit seinen Gruppen und seinem Kennwort.\n\nUnd der Auszubildende: Er kam innerhalb von zehn Minuten und hat es offen gesagt. Deshalb hat das hier fünf Minuten gedauert und nicht fünf Tage. Sag ihm das, bevor du über irgendetwas anderes redest. Zeig ihm dann, wie man ein Objekt vor versehentlichem Löschen schützt."
 },
 "p-dnsfake": {
  "from": [
   "Priya Nair, Vertrieb",
   "Chat, 08:15"
  ],
  "title": "Das Portal sieht ein bisschen anders aus",
  "body": "„Wurde das Portal neu gestaltet? Das Logo ist etwas unscharf, und der Browser hat mich vor dem Zertifikat gewarnt. Ich habe das weggeklickt und zweimal mein Kennwort eingegeben, aber es lässt mich nicht hinein.“\n\nSie arbeitet an `WS-033`. Aus der Filiale meldet Tomas (`BR2-WS07`) dieselbe Warnung. Er hat **nichts** eingegeben. Das echte Portal ist auf `WEB01`.",
  "key": "Eine Zertifikatswarnung auf der eigenen Site ist ein Alarm. Folge dem Namen zu seiner Adresse und der Änderung zu ihrem Konto.",
  "expect": [
   [
    "Der Name `portal` führt wieder zu `WEB01`, für alle, die fragen.",
    "Mindestens ein Computer landet noch an der falschen Adresse. Vielleicht erinnert er sich noch an die alte Antwort."
   ],
   [
    "Im DNS ist keine Spur der falschen Adresse mehr.",
    "Der falsche Eintrag ist noch in der Zone."
   ],
   [
    "Priyas Kennwort ist für den Angreifer wertlos, und sie muss ein neues wählen.",
    "Priya hat ihr Kennwort auf der falschen Seite eingegeben, und es gilt noch."
   ],
   [
    "Das Konto, das den Eintrag geändert hat, kann keinen Schaden mehr anrichten.",
    "Das Konto, das es war, ist noch aktiv. Das Protokoll des DNS-Servers kennt seinen Namen."
   ],
   [
    "Tomas wurde in Ruhe gelassen.",
    "Tomas hat kein Kennwort eingegeben. Du hast ihn grundlos ausgesperrt."
   ]
  ],
  "direction": "Nicht die Seite ist falsch, sondern die Adresse. Wohin führt der Name, und wer hat ihn geändert?",
  "debrief": "Alles, was Priya sah, war ein Hinweis: ein unscharfes Logo, eine Warnung, ein Kennwort, das nicht geht. Sie hat es gemeldet, und das war mehr wert als jede Firewall.\n\nDie Tür war ein altes Dienstkonto: sechs Jahre ohne neues Kennwort und Mitglied der `Domain Admins`, weil „sonst die Drucker nicht gingen“. So eines gibt es in fast jeder Firma. Such danach, bevor es jemand anders tut.\n\nDie Reihenfolge: erst dem Angreifer den Schlüssel wegnehmen, dann den Eintrag reparieren, dann das Gedächtnis der Computer leeren, und dann das Kennwort."
 },
 "p-defaced": {
  "from": [
   "Ein Kunde",
   "E-Mail mit Bildschirmfoto, 07:58"
  ],
  "title": "Eine neue Startseite",
  "body": "„Soll das so aussehen?“ Die Startseite des Portals zeigt einen Gruß von jemandem, der sich *n1ghtfl00d* nennt. Die Geschäftsleitung will die echte Seite zurück, und zwar **jetzt**. Mara will wissen, wie er hereinkam, und braucht die fremden Dateien als Beweis.\n\nAuf `WEB01` liegt die Site in `C:\\inetpub\\portal`. Eine Kopie vom letzten Freitag ist in `C:\\Backup\\portal-2026-11-13`. Bitte leg die Beweise auf demselben Server in `C:\\Evidence` ab.",
  "key": "Such nach dem, was neu ist, und nicht nur nach dem, was kaputt ist. Beweise, Loch, Reparatur.",
  "expect": [
   [
    "Besucher sehen wieder das echte Portal.",
    "Die Startseite ist noch immer nicht die echte."
   ],
   [
    "Die Hintertür des Angreifers ist von der Website verschwunden.",
    "Irgendwo unter `C:\\inetpub` liegt noch eine Datei des Angreifers. In einer Stunde ist er zurück."
   ],
   [
    "Seine Dateien sind als Beweis aufgehoben, beide.",
    "In `C:\\Evidence` fehlt die geänderte Seite oder die versteckte Datei. Ohne sie findet niemand heraus, was geschehen ist."
   ],
   [
    "Nicht mehr jeder darf in die Website schreiben.",
    "Der Ordner erlaubt `Everyone` noch immer, ihn zu ändern. Das war der Weg hinein."
   ]
  ],
  "direction": "Sortiere die Dateien nach der Zeit. Was wurde heute Nacht geändert, und was ist neu? Sichere es, schließ die Tür, und räum dann auf.",
  "debrief": "Der sichtbare Schaden war eine Datei, und alle sahen nur auf diese eine. Die gefährliche hatte einen harmlosen Namen und lag in einem Ordner mit Bildern. Stellst du nur die Startseite wieder her, reparierst du das Fenster und lässt den Einbrecher im Keller.\n\nErst die Beweise, dann das Loch, dann die Reparatur. Im echten Leben folgt noch ein Schritt: Einem Server, auf dem eine fremde Shell gelaufen ist, vertraut man nicht mehr. Er wird neu gebaut, und alle Kennwörter, die auf ihm waren, werden geändert."
 },
 "p-powerout": {
  "from": [
   "Der Hausmeister",
   "Telefon, 06:20"
  ],
  "title": "Das Licht ist wieder an",
  "body": "„Der Strom ist zurück. Vier Stunden war er weg. So lange haben die Batterien nicht gehalten. In Ihrem Raum brummt der Große wieder.“ Das ist `HV01`. Alle seine virtuellen Maschinen sind aus.\n\nIn vierzig Minuten beginnt die erste Schicht. Der Plan für diesen Fall liegt in `C:\\Reports\\start-plan.txt`.",
  "key": "Erst die Namen, dann die Dateien, dann der Rest. Der Plan gehört auf Papier.",
  "expect": [
   [
    "Alle vier Server laufen, und `TEST01` ist aus.",
    "Einer der vier Server ist aus, oder `TEST01` läuft."
   ],
   [
    "Du hast `DC01` zuerst gestartet und `FS01` vor den anderen beiden.",
    "Die Reihenfolge war nicht die aus dem Plan. Dienste, die vor dem Domänencontroller starten, finden niemanden, den sie fragen können."
   ],
   [
    "Der Dienst `ShipSync` läuft.",
    "Schritt 2 hat zwei Teile. Der Dienst `ShipSync` läuft noch nicht."
   ],
   [
    "Die erste Schicht kann arbeiten: Dateien, Drucken, Portal.",
    "Dateien, Drucken oder das Portal gehen noch nicht."
   ]
  ],
  "direction": "Lies zuerst den Plan, dann starte einen nach dem anderen. Und prüfe jeden, bevor der nächste ihn braucht.",
  "debrief": "Alles auf einmal wäre drei Minuten schneller und eine Stunde langsamer gewesen: Server ohne Namen, Dienste ohne Anmeldung und Fehler, die aussehen wie kaputte Maschinen.\n\nDer Plan war gut, und jemand hatte ihn an einem ruhigen Tag geschrieben. Er sagte auch, wann man fertig ist: nicht, wenn die Maschinen laufen, sondern wenn jemand eine Datei öffnen kann. Hat deine Firma so ein Blatt nicht, schreib es. Es braucht eine Seite, auf Papier, denn an diesem Tag ist der Dateiserver aus."
 },
 "p-exfil": {
  "from": [
   "Der Internetprovider",
   "Telefon, 07:10"
  ],
  "title": "Da wird etwas hinausgetragen",
  "body": "„Ihre Leitung sendet seit elf Uhr nachts mit voller Geschwindigkeit. Das ist bei Ihnen ungewöhnlich. Soll das so sein?“ Soll es nicht. Laut Router kommt der Verkehr von `FS01`, dem Dateiserver.\n\nMara sitzt im Zug und schreibt: *Halt es an. Lösch nichts. Ich will wissen, **wohin** es geht und **was** mitgenommen wurde.* Bitte schreib es in `C:\\Reports\\exfil.txt`.",
  "key": "Prozess, Start, Konto: Halte alle drei an. Und behalte jede Datei.",
  "expect": [
   [
    "Nichts verlässt den Server mehr.",
    "Das Programm sendet noch."
   ],
   [
    "Es startet nicht wieder.",
    "Beim nächsten Start des Servers geht es weiter. Irgendetwas startet das Programm."
   ],
   [
    "Das benutzte Konto geht mit dem alten Kennwort nicht mehr.",
    "Der Angreifer kennt noch ein gültiges Konto: das, unter dem das Programm lief."
   ],
   [
    "Die Beweise sind noch da.",
    "Du hast das Programm oder seine Konfiguration gelöscht. Mara hatte dich gebeten, das nicht zu tun."
   ],
   [
    "Die Notiz für Mara sagt, wohin die Daten gingen und welcher Ordner mitgenommen wurde.",
    "In `C:\\Reports\\exfil.txt` fehlt das Ziel oder die Quelle. Die Konfiguration des Programms kennt beides."
   ]
  ],
  "direction": "Wer redet da mit draußen? Eine Verbindung hat einen Prozess, der Prozess hat eine Datei, und die Datei hat einen Nachbarn mit Einstellungen.",
  "debrief": "Der Name war gut gewählt. *OneDrive Sync Helper* klingt wie etwas, das immer schon da war. Das echte liegt nicht in `ProgramData`, läuft nicht auf einem Dateiserver und redet nicht mit einer nackten Adresse.\n\nDrei Dinge hielten es am Leben: der Prozess, die Aufgabe und das Konto. Übersiehst du eines, ist er heute Nacht zurück. Und du hast nichts gelöscht. Die Konfiguration sagt, was mitgenommen wurde, und genau das muss die Firma jetzt wissen, denn es gibt Gesetze darüber, wen sie informieren muss und wie schnell."
 },
 "p-spray": {
  "from": [
   "Sicherheitsüberwachung",
   "Alarm, 07:00"
  ],
  "title": "Ein Kennwort für alle",
  "body": "„Viele fehlgeschlagene Anmeldungen auf `DC01` seit halb fünf. Verschiedene Konten, jeweils nur ein oder zwei Versuche.“ Kein Konto ist gesperrt. Genau das ist das Seltsame daran.\n\nFinde heraus, von wo es kam und ob einer der Versuche erfolgreich war. Der Computer, von dem es kam, muss aus dem Netzwerk, aber er muss **eingeschaltet** bleiben, für die Untersuchung. Der Switch in der Filiale ist `SW-BR2` (`netadmin`).",
  "key": "Wenige Versuche bei vielen Konten: Such nach dem, der geklappt hat.",
  "expect": [
   [
    "Der Computer, von dem der Angriff kam, ist vom Netzwerk getrennt.",
    "Der angreifende Computer erreicht noch alles. Seine Adresse steht in jedem einzelnen Eintrag."
   ],
   [
    "Er ist noch eingeschaltet.",
    "Der Computer wurde heruntergefahren oder neu gestartet. Alles, was in seinem Arbeitsspeicher war, ist weg."
   ],
   [
    "Das gefallene Konto hat ein neues Kennwort oder ist geschlossen.",
    "Einer der Versuche war erfolgreich, und dieses Konto geht noch. Such nach Anmeldungen, die **nicht** fehlgeschlagen sind (4624)."
   ],
   [
    "Der andere Computer in der Filiale kann noch arbeiten, und die unschuldigen Konten sind unberührt.",
    "Du hast mehr abgetrennt als nötig oder Konten geändert, in die niemand hineinkam."
   ]
  ],
  "direction": "Fehlgeschlagene Versuche haben die Nummer 4625, erfolgreiche 4624. Alle nennen die Adresse, von der sie kamen.",
  "debrief": "Normalerweise probiert jemand viele Kennwörter an einem Konto, und nach fünf Versuchen wird es gesperrt. Hier war es andersherum: **ein** Kennwort an **allen** Konten, dann eine Pause, dann das nächste. Kein Konto erreicht die Grenze, und kein Alarm geht los. In einer Firma mit ein paar Hundert Leuten hat immer jemand ein Kennwort wie *Autumn2026!*.\n\nDeshalb ist die erfolgreiche Anmeldung zwischen den fehlgeschlagenen die wichtigste Zeile im Protokoll. Und deshalb helfen lange Kennwörter, eine Liste verbotener und ein zweiter Faktor mehr als jede Grenze."
 },
 "p-inspection": {
  "from": [
   "Dein Kalender",
   "Montag, 06:30"
  ],
  "title": "Noch hat niemand angerufen",
  "body": "*Morgenprüfung.* Es gibt kein Ticket. Es gibt keinen Alarm. Das Gebäude ist noch dunkel, und um acht Uhr kommen die Prüfer.\n\nDie Checkliste liegt in `C:\\Reports\\checklist.txt`. Sie ist kurz und gilt für fünf Server. Repariere, was du findest, und schreib zu jedem davon eine Zeile in `C:\\Reports\\morning-check.txt`. Wie viele es sind, sagt dir niemand.",
  "key": "Wisse, wie normal aussieht. Such nach dem, was anders ist, bevor es jemand anders spürt.",
  "expect": [
   [
    "Alle Dienste, die die Firma braucht, laufen und starten morgen von selbst.",
    "Auf einem der Server ist ein wichtiger Dienst abgeschaltet. In einer Stunde wollen alle drucken."
   ],
   [
    "Auf jedem Laufwerk ist genug Platz, und nichts wurde gelöscht, was jemand braucht.",
    "Ein Laufwerk hat noch weniger als 15 Prozent frei, oder es wurde zu viel gelöscht."
   ],
   [
    "Die Firewall ist überall an, in allen Profilen.",
    "Auf einem der Server ist die Firewall in einem Profil aus."
   ],
   [
    "Kein Konto ist gesperrt.",
    "Jemand wird sich heute Morgen nicht anmelden können."
   ],
   [
    "Die Aufträge der Firma sind aktiviert.",
    "Eine geplante Aufgabe ist abgeschaltet, und zwar eine, die du erst vermisst, wenn es zu spät ist."
   ],
   [
    "Dein Protokoll nennt die Server, auf denen du etwas gefunden hast.",
    "In `C:\\Reports\\morning-check.txt` fehlt mindestens ein Server, auf dem etwas nicht stimmte."
   ]
  ],
  "direction": "Stell allen fünf Servern dieselbe Frage, fünfmal. Sieh auf das, was anders ist, und traue nichts, was nur ruhig aussieht.",
  "debrief": "Um acht Uhr kamen die Prüfer, und nichts geschah. Niemand hat dir gedankt. Niemand wusste es überhaupt.\n\nDas ist der beste Tag in diesem Beruf. Du hast nicht gewartet, bis etwas wehtat. Du wusstest, wie normal aussieht, du hast fünf Servern fünf Fragen gestellt, und du hast repariert, was anders war. Die deaktivierte Sicherung hätte man am schlimmsten Tag des Jahres entdeckt.\n\nWenn du allein so weit gekommen bist, hast du hundert Tickets gelöst. Du hast zugehört, hingesehen, nachgedacht und geprüft und erst dann etwas geändert. Alles andere an dieser Arbeit ist Übung, und wie sich Übung anfühlt, weißt du jetzt."
 }
};
