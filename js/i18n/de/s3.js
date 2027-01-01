/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s3, de. The fields are explained at fill() in js/i18n.js.
export default {
 "s3-tree": {
  "title": "Zweihundert Menschen, eine Liste",
  "body": "Stell dir Harborpine ohne Domäne vor. Zweihundert Menschen, sechzig Computer, und jeder Computer hat seine eigene Liste von Konten. Jemand ändert ein Kennwort, und du gehst zu sechzig Schreibtischen. Jemand geht, und du hoffst, dass du Schreibtisch einundvierzig nicht vergessen hast. In den Neunzigern haben viele Firmen wirklich so gearbeitet, und ihre Administratoren waren körperlich in ausgezeichneter Verfassung.\n\n**Active Directory** kam mit Windows 2000 und ersetzte die sechzig Listen durch eine. Es ist eine Datenbank mit jedem Menschen, jedem Computer und jeder Gruppe, und sie wohnt auf besonderen Servern, den **Domänencontrollern**. Wenn du dich irgendwo anmeldest, entscheidet nicht der Computer vor dir. Er fragt einen Domänencontroller und glaubt der Antwort.\n\nDie Datenbank sieht aus wie ein Baum, und jedes Objekt hat eine vollständige Adresse, die man von rechts nach links liest. `CN=Daniel Okafor,OU=Finance,OU=Staff,DC=harborpine,DC=example` heißt: in der Domäne harborpine.example, in der Einheit Staff, in der Einheit Finance, das Objekt Daniel Okafor. Die **Organisationseinheiten** (OU) sind Ordner. Sie sind nicht für Berechtigungen da. Sie sind dafür da, dass du Einstellungen verteilen kannst, und das ist die Aufgabe der **Gruppenrichtlinie**.\n\nZwei Wörter werden ständig verwechselt, also trennen wir sie jetzt. Eine **Gruppe** beantwortet die Frage „Worauf darfst du zugreifen?“. Eine **OU** beantwortet die Frage „Welche Einstellungen bekommst du?“. Ein Mensch ist in genau einer OU und in so vielen Gruppen wie nötig.\n\nUnd es gibt immer mindestens zwei Domänencontroller. Sie kopieren jede Änderung binnen Minuten zueinander. Fällt einer aus, merkt es niemand außer dir. Fallen beide aus, merken es alle, denn dann kann sich niemand mehr anmelden, Namen lassen sich nicht übersetzen, und das Telefon hört nicht auf zu klingeln. Das Wichtigste in diesem Kapitel kommt deshalb zuletzt: wie man sieht, dass sie gesund sind."
 },
 "s3-find": {
  "title": "Einen Menschen finden",
  "body": "`Get-ADUser d.okafor` findet ein Konto über seinen Anmeldenamen. Die Antwort enthält nur zehn Eigenschaften, weil das Verzeichnis nicht mehr schickt, solange du nicht fragst. `-Properties LockedOut, LastLogonDate, PasswordLastSet` fügt hinzu, was du brauchst. `-Properties *` zeigt alles und ist gut, um Namen zu entdecken, aber nicht für Skripte.\n\nZum Suchen nimm `-Filter`: `Get-ADUser -Filter \"Department -eq 'Finance'\"`. Der Filter reist zum Domänencontroller, und nur die Treffer kommen zurück. Er sieht aus wie PowerShell, ist aber eine kleine eigene Sprache mit `-eq`, `-like`, `-and` und `-lt`. Erinnere dich an **links filtern**. Mit `-Filter *` bestellst du das ganze Telefonbuch, um eine Nummer zu finden.",
  "task": "Zeige Daniel (`d.okafor`) mit `LastLogonDate` und `LockedOut` an. Finde dann mit einem `-Filter` alle in der Abteilung `Warehouse`, und exportiere `Name` und `Title` nach `C:\\Reports\\warehouse.csv`.",
  "key": "Das Verzeichnis beantwortet, was du fragst, und kein Wort mehr. Nenne die Eigenschaften.",
  "linux": "`getent passwd` und `ldapsearch`, ohne den Dialekt von LDAP.",
  "anatomy": [
   "Benutzer im Verzeichnis",
   "der Server sucht",
   "und schicke diese zwei auch mit"
  ]
 },
 "s3-unlock": {
  "title": "Gesperrt und vergessen",
  "body": "Diese beiden sind die häufigsten Tickets der Welt. **Gesperrt** heißt, dass das Kennwort fünfmal falsch war, und das Konto schützt sich selbst eine halbe Stunde lang. `Search-ADAccount -LockedOut` listet die Opfer auf, und `Unlock-ADAccount p.nair` befreit eines. Das Kennwort bleibt dasselbe.\n\n**Vergessen** braucht ein neues Kennwort. `Set-ADAccountPassword -Reset -NewPassword $pw` setzt es, und `Set-ADUser -ChangePasswordAtLogon $true` sorgt dafür, dass du es nicht länger als fünf Minuten kennst. Vor beidem gibt es einen Schritt ohne Befehl: **Sei sicher, wer anruft.** „Hier ist Priya, ich habe es eilig, sagen Sie mir einfach das neue Kennwort“ ist der älteste und immer noch der erfolgreichste Angriff auf jede Firma. Ruf unter der Nummer zurück, die im Verzeichnis steht.",
  "task": "Finde das gesperrte Konto und entsperre es. Priya hat außerdem ihr Kennwort vergessen: Setze es auf ein neues zurück (mindestens 12 Zeichen), und zwinge sie, es bei der nächsten Anmeldung zu ändern.",
  "key": "Erst den Menschen prüfen, dann das Konto entsperren.",
  "linux": "`passwd -u`, `passwd` und `chage -d 0`.",
  "anatomy": [
   "für dieses Konto",
   "ohne das alte Kennwort zu kennen",
   "setze dieses (als SecureString)"
  ]
 },
 "s3-new": {
  "title": "Eine neue Kollegin",
  "body": "`New-ADUser` erstellt ein Konto. Ohne Kennwort bleibt das Konto deaktiviert, und ohne `-Path` landet es im Container `Users`, wo keine Abteilungsrichtlinie es erreicht. Ein vollständiger Befehl nennt also die Person, den Anmeldenamen, den Platz im Baum, das Kennwort und `-Enabled $true`.\n\nDas Konto allein kann nichts. Was Ida öffnen darf, hängt von ihren **Gruppen** ab. Der schnellste Weg, es richtig zu machen, ist nicht, alles von einem Kollegen zu kopieren, obwohl jeder darum bittet („sie braucht dasselbe wie Daniel“). Daniel ist seit vier Jahren hier, und er hat Rechte angesammelt wie ein Schiff Muscheln. Gib ihr die Gruppe der Abteilung, und füge den Rest hinzu, wenn jemand sagen kann, warum.",
  "task": "Erstelle `Ida Berg` mit dem Anmeldenamen `i.berg` in `OU=Finance,OU=Staff,DC=harborpine,DC=example`, Abteilung `Finance`, aktiviert und mit einem Kennwort, das sie ändern muss. Füge sie der Gruppe `GG-Finance` hinzu.",
  "key": "Name, Platz, Kennwort, Gruppe. Kopiere nie die Rechte eines Veteranen.",
  "linux": "`useradd -m -G finance i.berg`, für die ganze Firma auf einmal.",
  "anatomy": [
   "Person und Anmeldename",
   "der Platz im Baum",
   "einsatzbereit",
   "und nur sie kennt das Kennwort"
  ]
 },
 "s3-bulk": {
  "title": "Vierzehn neue Kollegen",
  "body": "Die Personalabteilung schickt eine Tabelle, und du weißt schon, was eine Tabelle ist: eine Liste schlafender Objekte. `Import-Csv` weckt sie auf, `foreach` geht durch sie hindurch, und die Spalten werden zu Werten: `$p.First`, `$p.Department`.\n\nBaue die veränderlichen Teile aus den Spalten. Die OU ist `\"OU=$($p.Department),OU=Staff,DC=harborpine,DC=example\"`, und die Gruppe ist `\"GG-$($p.Department)\"`. Das funktioniert, weil jemand bei den Namen konsequent war. Das ist der stille Lohn einer Namenskonvention: Deine Skripte werden kurz. Lass es zuerst für eine Person laufen, sieh dir das Ergebnis an, und dann für alle. Und gib im wirklichen Leben nicht allen dasselbe Startkennwort.",
  "task": "Schreibe `C:\\Scripts\\new-staff.ps1`, das alle Personen aus `C:\\Scripts\\new-staff.csv` in der OU ihrer Abteilung erstellt, aktiviert, mit einem zu ändernden Kennwort, und jede in `GG-<Department>` aufnimmt. Führe es aus.",
  "key": "Gute Namen machen kurze Skripte.",
  "linux": "Die Schleife ist dieselbe wie `while IFS=, read -r ...`, aber niemand muss wissen, was IFS ist.",
  "anatomy": [
   "für jede Zeile der Tabelle",
   "erstelle diese Person",
   "und füge die Abteilungsgruppe hinzu",
   ""
  ]
 },
 "s3-leave": {
  "title": "Jemand geht",
  "body": "Ein Konto, das niemand benutzt, ist eine Tür, die niemand bewacht. Wenn ein Mensch geht, gehören vier Schritte zusammen. **Deaktiviere** das Konto, damit sich niemand mehr anmelden kann. **Entferne die Gruppen**, damit es nichts kann, falls jemand es aus Versehen aktiviert. **Verschiebe** es nach `OU=Disabled`, damit jeder sieht, was es ist. **Schreib in die Beschreibung,** wann und warum.\n\nLösche es noch nicht. Dateien gehören dazu, ein Postfach gehört dazu, und in der dritten Woche fragt jemand nach einem Dokument. Die meisten Firmen löschen nach 90 Tagen. `Search-ADAccount -AccountInactive -TimeSpan 90 -UsersOnly` findet die Konten, die so lange niemand benutzt hat. Diese Liste ist immer länger als erwartet und enthält immer eine Überraschung.",
  "task": "Finde die Benutzerkonten, die seit 90 Tagen inaktiv sind. Jordan Hale (`j.hale`) hat die Firma verlassen: Deaktiviere das Konto, entferne es aus `GG-Sales` und `GG-VPN-Users`, verschiebe es nach `OU=Disabled,DC=harborpine,DC=example`, und schreibe einen Vermerk in `Description`.",
  "key": "Deaktivieren, leer räumen, verschieben, beschreiben. Löschen in neunzig Tagen.",
  "linux": "`usermod -L -G \"\" j.hale`. Der Unterschied ist, dass hier ein Befehl für das ganze Gebäude gilt.",
  "anatomy": [
   "nimm das Konto",
   "und verschiebe es",
   "in die Einheit für ehemalige Konten"
  ]
 },
 "s3-trust": {
  "title": "Der Computer, der sein Vertrauen verloren hat",
  "body": "„The trust relationship between this workstation and the primary domain failed.“ Diesen Satz siehst du, wenn sich jemand anmelden will. Er klingt wie ein Drama und ist eine Kleinigkeit. Jeder Computer in einer Domäne hat ein Konto mit einem Kennwort, genau wie ein Mensch, und er ändert dieses Kennwort alle 30 Tage selbst. Stellt jemand den Computer aus einem alten Abbild wieder her, erinnert er sich an das alte Kennwort. Die Domäne hat das neue.\n\nAlte Anleitungen sagen dir, du sollst den Computer aus der Domäne entfernen und neu aufnehmen, mit zwei Neustarts und, wenn du Pech hast, einem neuen Benutzerprofil. Das brauchst du nicht. `Test-ComputerSecureChannel` sagt dir, ob das Vertrauen funktioniert, und mit `-Repair` und administrativen Anmeldedaten einigen sich die beiden in einer Sekunde auf ein neues Kennwort.",
  "task": "Du bist an `WS-021` angemeldet. Prüfe den sicheren Kanal, repariere ihn mit den Anmeldedaten von `HARBORPINE\\adm-{user}`, und prüfe ihn noch einmal.",
  "key": "Auch Computer haben Kennwörter. Repariere den Kanal, tritt der Domäne nicht neu bei.",
  "linux": "Mit `sssd` und `realmd` ist es ein neues `adcli update`, und dieselbe Erleichterung.",
  "anatomy": [
   "vertrauen wir uns noch?",
   "wenn nicht, einigt euch auf ein neues Kennwort",
   "mit der Autorität eines Domänenadministrators"
  ]
 },
 "s3-policy": {
  "title": "Regeln, die nachts reisen",
  "body": "Du könntest PowerShell-Remoting auf sechzig Arbeitsplatzrechnern mit sechzig Befehlen aktivieren. Nächsten Monat wären es dreiundsechzig, und drei davon hätten es nicht. Die **Gruppenrichtlinie** löst das andersherum. Du schreibst die Regel einmal und hängst sie an einen Ast des Baumes. Jeder Computer, der zu diesem Ast gehört, holt sich die Regel selbst, beim Start und danach etwa alle 90 Minuten.\n\nEin **Gruppenrichtlinienobjekt** (GPO) ist eine benannte Sammlung von Einstellungen. Allein tut es nichts. Erst wenn du es mit einer Domäne oder einer OU **verknüpfst**, gilt es für alles darunter. Ein einziges GPO namens „Workstation Baseline“, verknüpft mit der OU Workstations, erreicht also jeden heutigen und künftigen Computer darin.\n\nWenn eine Einstellung nicht ankommt, gibt es vier übliche Verdächtige, und du kannst sie in dieser Reihenfolge prüfen:\n\n- Der Computer oder der Benutzer ist **nicht in der OU**, mit der das GPO verknüpft ist.\n- Die Richtlinie wurde **noch nicht geholt**. `gpupdate /force` beschleunigt das.\n- **Ein anderes GPO gewinnt.** Das nähere am Objekt wird zuletzt angewendet, und das letzte gewinnt.\n- Der Computer **erreicht keinen Domänencontroller**, und dann ist es ein Netzwerkproblem in einem seltsamen Kostüm.\n\n`gpresult /r` zeigt, welche Richtlinien ein Computer wirklich angewendet hat und welche er abgelehnt hat und warum. Es ist einer der nützlichsten und am wenigsten geliebten Befehle in Windows. Lerne ihn zu lieben, und du gewinnst viele Diskussionen, die mit „aber ich habe es doch eingestellt“ beginnen."
 },
 "s3-gpo": {
  "title": "Eine Regel an einen Ast hängen",
  "body": "`Get-GPO -All` listet die Richtlinien auf. `Get-GPInheritance -Target 'OU=Workstations,DC=harborpine,DC=example'` zeigt, welche in diesem Ast ankommen. `New-GPLink` hängt eine an.\n\nNach dem Verknüpfen holen sich die Arbeitsplatzrechner die neue Richtlinie in den nächsten 90 Minuten. Willst du nicht warten, bittet `Invoke-GPUpdate -Computer WS-021 -Force` einen Rechner, es jetzt zu tun. Beweise es dann am Ziel: `Invoke-Command WS-021 { gpresult /r }`. Das Wort „verknüpft“ in deiner Konsole heißt, dass du die Regel geschrieben hast. Das Wort „angewendet“ in `gpresult` heißt, dass jemand sie gelesen hat.",
  "task": "Die Richtlinie `Remote Support` existiert, ist aber nirgends verknüpft. Verknüpfe sie mit `OU=Workstations,DC=harborpine,DC=example`, lass `WS-021` sie jetzt holen, und beweise mit `gpresult /r` auf `WS-021`, dass sie angewendet wurde.",
  "key": "Verknüpft ist, was du geschrieben hast. Angewendet ist, was sie gelesen haben. Prüfe mit gpresult.",
  "linux": "Puppet und Ansible Pull arbeiten mit demselben Gedanken: Rechner holen sich ihre Konfiguration selbst.",
  "anatomy": [
   "hänge diese Richtlinie an",
   "an diesen Ast des Baumes"
  ]
 },
 "s3-health": {
  "title": "Sind die Controller gesund?",
  "body": "Wenn die Domänencontroller krank sind, ist alles krank, und es sagt es nicht. Drei Befehle gehören in deine wöchentliche Runde. `dcdiag /s:DC01` führt ein Dutzend Tests auf einem Controller aus und gibt `passed` oder `failed` aus. `repadmin /replsummary` zeigt, ob die Controller ihre Änderungen zueinander kopieren und wie alt die letzte Kopie ist. `nltest /dsgetdc:harborpine.example` zeigt, welchen Controller ein Computer gerade benutzt.\n\nAuch die Zeit gehört dazu. Kerberos nimmt Tickets nur an, wenn die Uhren um weniger als **fünf Minuten** voneinander abweichen, denn ein altes Ticket könnte gestohlen sein. Wenn sich „in der Filiale niemand anmelden kann“ und alle Dienste laufen, schau auf die Uhr: `w32tm /query /status`.",
  "task": "Führe `dcdiag` für `DC01` und für `DC02` aus. Einer der beiden hat einen gestoppten Dienst. Starte diesen Dienst auf diesem Rechner, führe `dcdiag` noch einmal aus, und prüfe die Replikation mit `repadmin /replsummary`.",
  "key": "dcdiag für den Körper, repadmin für das Gespräch, w32tm für die Uhr.",
  "linux": "Bei Samba: `samba-tool drs showrepl`. Für die Uhren: `chronyc tracking`.",
  "anatomy": [
   "untersuche",
   "diesen Domänencontroller"
  ]
 },
 "s3-groups": {
  "title": "Warum nie jemand ein Recht bekommt",
  "body": "Jeder Administrator lernt diese Regel in der ersten Woche und bricht sie in der zweiten: **Menschen bekommen keine Rechte. Gruppen bekommen Rechte, und Menschen sind in Gruppen.**\n\nEs sieht aus wie ein Umweg. Daniel braucht einen Ordner. Du könntest Daniel am Ordner eintragen, und er wäre in zehn Sekunden glücklich. Stattdessen suchst du eine Gruppe oder machst eine, trägst die Gruppe am Ordner ein und steckst Daniel hinein. Das dauert zwei Minuten.\n\nDann vergeht ein Jahr. Daniel wechselt die Abteilung. In welche Ordner kommt er noch hinein? Ist er in Gruppen, zeigt dir ein Befehl die Liste. Steht er an Ordnern, muss jemand jeden Ordner auf jedem Server ansehen, und das wird niemand tun. Wenn er geht, steht an den Ordnern eine Nummer, wo einmal sein Name war, eine lange, die mit `S-1-5-21` beginnt. Jeder alte Dateiserver ist voll von solchen Nummern. Sie sind die Grabsteine der Zehn-Sekunden-Lösungen.\n\nGrößere Firmen gehen einen Schritt weiter. Sie benutzen zwei Arten von Gruppen: Die eine sagt, **wer jemand ist**, etwa *Buchhaltung*, und die andere sagt, **was man tun darf**, etwa *Ordner Finanzen, ändern*. Die erste wird in die zweite gesteckt. Dann kannst du jederzeit beide Fragen beantworten: Was darf die Buchhaltung? Und wer kann diesen Ordner ändern?\n\nDie Kunst liegt in den Namen. `GG-Finance` sagt dir in fünf Jahren noch etwas. `Test2new` nicht. Nimm ein Muster, schreib es auf, und bleib dabei, auch an einem Freitag um 16:55 Uhr. Gerade dann."
 },
 "s3-ageing": {
  "title": "Konten, die niemand benutzt",
  "body": "Jedes Verzeichnis sammelt Staub. Praktikanten kommen und gehen, Projekte enden, Laptops werden ersetzt, und die Konten bleiben. Jedes davon ist ein Schlüssel, den jemand finden könnte.\n\n`Search-ADAccount` hat die richtigen Fragen eingebaut. `-AccountInactive -TimeSpan 90` findet alles, was sich seit neunzig Tagen nicht angemeldet hat. `-PasswordNeverExpires`, `-AccountDisabled`, `-LockedOut` und `-AccountExpired` tun, was sie sagen. Mit `-UsersOnly` oder `-ComputersOnly` trennst du Menschen von Rechnern.\n\nLösche am ersten Tag nichts. Deaktiviere es, verschiebe es in eine eigene Organisationseinheit, und schreib das Datum in die Beschreibung. Hat nach neunzig Tagen niemand angerufen, lösche es. Das Datum der letzten Anmeldung kann übrigens bis zu zwei Wochen hinterherhinken, weil die Controller es einander nicht jedes Mal erzählen.",
  "task": "Finde die **Benutzer**, die seit 90 Tagen inaktiv sind, und die Konten, deren Kennwort nie abläuft. Speichere die Namen der inaktiven **Computer** (`Name`, `LastLogonDate`) in `C:\\Reports\\inactive-computers.csv`. Ändere nichts.",
  "key": "90 Tage still: deaktivieren, Datum aufschreiben, warten, später löschen.",
  "linux": "`lastlog -b 90`, für eine ganze Firma.",
  "anatomy": [
   "Konten, die still waren",
   "neunzig Tage lang",
   "Menschen, keine Computer"
  ]
 },
 "s3-ends": {
  "title": "Ein Konto mit einem Ende",
  "body": "Manche Konten sind von Anfang an vorläufig: Praktikanten, Berater, Prüfer. Ihr Ende ist am ersten Tag bekannt, und am letzten denkt niemand daran. Schreib es also dort auf, wo es von selbst wirkt.\n\n`Set-ADAccountExpiration` gibt einem Konto ein Ende. Ab diesem Moment kann es sich nicht mehr anmelden, egal wer gerade Urlaub hat. Das Datum ist der Moment, **ab dem** es vorbei ist. Ist der 30. der letzte Arbeitstag, dann setze den 31. oder den Ersten des nächsten Monats.\n\nEin abgelaufenes Konto ist nicht deaktiviert und nicht gelöscht. Es wartet. Wird das Projekt verlängert, setzt du ein neues Datum, und alles ist wie vorher. `Clear-ADAccountExpiration` entfernt das Ende, und dafür solltest du einen guten Grund brauchen.",
  "task": "Die Beraterin Kim Moreau (`k.moreau`) arbeitet bis zum **31. Dezember 2026** für euch, und das ist der letzte Arbeitstag. Setze das Ende des Kontos so, dass dieser Tag noch zählt. Prüfe es dann mit `Get-ADUser`.",
  "key": "Kennst du das Ende am ersten Tag, dann setz es am ersten Tag.",
  "linux": "`chage -E 2027-01-01 name`.",
  "anatomy": [
   "dieses Konto",
   "endet zu Beginn dieses Tages"
  ]
 },
 "s3-sc-lockout": {
  "title": "Szenario: Gesperrt, und wieder, und wieder",
  "body": "Daniel hat am Freitag sein Kennwort geändert. Seitdem sperrt sich sein Konto jede Stunde, obwohl er alles richtig tippt. Der Helpdesk hat ihn viermal entsperrt. „Ich fühle mich wie ein Verbrecher“, sagt er.\n\nIrgendwo benutzt ein Rechner noch sein altes Kennwort, höflich und unermüdlich. Der Domänencontroller schreibt jede Sperre als Ereignis `4740` auf, und darin steht der Name des Computers, der sie verursacht hat.",
  "key": "Entsperren ist keine Reparatur. Ereignis 4740 nennt den Rechner mit dem alten Kennwort.",
  "hint": "Aufgaben, Dienste, verbundene Laufwerke, Telefone: An diesen Orten überleben alte Kennwörter. Das Ereignis sagt dir, auf welchem Rechner du suchen musst.",
  "goals": [
   "Finde im Sicherheitsprotokoll von `DC01` (Ereignis 4740) den Computer, der Daniel aussperrt.",
   "Finde auf diesem Computer die geplante Aufgabe, die mit Daniels altem Kennwort läuft, und deaktiviere sie.",
   "Entsperre das Konto, und zwar **nachdem** du die Ursache beseitigt hast.",
   "Schreibe in `C:\\Reports\\lockout.txt`, welcher Computer und welche Aufgabe es war."
  ]
 },
 "s3-sc-monday": {
  "title": "Szenario: Erster Tag, 07:45 Uhr",
  "body": "Rafael Costa fängt heute als Schichtleiter im Lager an. Das Konto hat ein Kollege am Freitag um fünf vorbereitet. Du findest es, und du findest heraus, was „vorbereitet“ an einem Freitag um fünf bedeutet: Es ist deaktiviert, es liegt am falschen Platz, es hat keine Abteilung und keine Gruppen.\n\nIn fünfzehn Minuten steht er am Tor. Er braucht außerdem Zugriff von zu Hause, dafür gibt es eine Gruppe namens `GG-VPN-Users`.",
  "key": "Aktiviere zuletzt. Ein Konto sollte fertig sein, bevor es lebt.",
  "hint": "Attribut, Platz, Gruppen, Kennwort, aktivieren. Zuletzt aktivieren, damit das Konto vollständig ist, wenn es aufwacht.",
  "goals": [
   "Trage die Abteilung `Warehouse` in sein Konto (`r.costa`) ein.",
   "Verschiebe es nach `OU=Warehouse,OU=Staff,DC=harborpine,DC=example`.",
   "Füge es `GG-Warehouse` und `GG-VPN-Users` hinzu und sonst nichts.",
   "Setze ein neues Kennwort, das er ändern muss, und aktiviere das Konto."
  ]
 },
 "s3-sc-rename": {
  "title": "Szenario: Die Abteilung bekommt einen neuen Namen",
  "body": "Ab heute heißt das Lager **Logistics**. Der Vorstand hat es beschlossen, es wird Kuchen geben, und das Adressbuch muss bis zehn Uhr stimmen.\n\nÄndere die Abteilung bei allen, die dort arbeiten. Die Gruppe `GG-Warehouse` behält ihren Namen, weil Rechte davon abhängen. Und die Personalabteilung will eine Liste derer, die geändert wurden: `C:\\Reports\\logistics.csv` mit `Name` und `Department`. Deaktivierte Konten werden ebenfalls geändert, gehören aber nicht auf die Liste.",
  "key": "Erst die Liste, dann die Änderung, beide mit demselben Filter.",
  "hint": "Schau zuerst mit dem Filter. Stimmt die Liste, schick dieselbe Liste an den nächsten Befehl.",
  "goals": [
   "Niemand arbeitet mehr in der Abteilung `Warehouse`. Alle, die es taten, sind jetzt in `Logistics`.",
   "Die anderen Abteilungen wurden nicht angefasst, und die Gruppe hat ihre Mitglieder noch.",
   "Die Liste für die Personalabteilung enthält genau die drei aktiven Personen."
  ]
 },
 "s3-check": {
  "title": "Wissenstest: Active Directory",
  "q": [
   [
    "Was ist der Unterschied zwischen einer Gruppe und einer OU?",
    [
     "Eine Gruppe gibt Zugriff, eine OU empfängt Einstellungen",
     "Eine Gruppe enthält Computer, eine OU enthält Menschen",
     "Es gibt keinen",
     "Eine OU ist eine Gruppe für Administratoren"
    ],
    "Ein Mensch ist in einer OU und in so vielen Gruppen wie nötig."
   ],
   [
    "Ein Konto wird jede Stunde gesperrt. Welches Ereignis auf dem Domänencontroller nennt den Computer, der es verursacht?",
    [
     "`4740`",
     "`4625`",
     "`1074`",
     "`7036`"
    ],
    "4740 enthält das Feld Caller Computer Name."
   ],
   [
    "Eine Einstellung aus einem neuen GPO kommt auf einem Computer nicht an. Was siehst du dir zuerst an?",
    [
     "`gpresult /r` auf diesem Computer",
     "Das Ereignisprotokoll des Dateiservers",
     "Die Version von PowerShell",
     "Den DHCP-Server"
    ],
    "Es zeigt, welche Richtlinien angewendet und welche herausgefiltert wurden, und warum."
   ],
   [
    "Warum ist `Get-ADUser -Filter * | Where-Object Department -eq Finance` eine schlechte Angewohnheit?",
    [
     "Der Server schickt jedes Konto, und du wirfst die meisten weg",
     "Es liefert falsche Ergebnisse",
     "Es sperrt die Konten",
     "Es braucht mehr Rechte"
    ],
    "Schreib die Bedingung in `-Filter`, damit der Domänencontroller sucht."
   ],
   [
    "Jemand ruft an, sagt, er sei der Chef, und will sofort ein neues Kennwort. Was tust du?",
    [
     "Die Person prüfen, zum Beispiel durch Rückruf unter der bekannten Nummer",
     "Es zurücksetzen, weil es der Chef ist",
     "Es per E-Mail schicken",
     "Auflegen"
    ],
    "Druck und Autorität sind die Werkzeuge des Social Engineering."
   ],
   [
    "Die Uhren in der Filiale gehen acht Minuten nach. Was passiert?",
    [
     "Kerberos lehnt die Anmeldungen ab",
     "Nichts",
     "Nur die E-Mails haben eine falsche Zeit",
     "DNS hört auf zu funktionieren"
    ],
    "Kerberos erlaubt standardmäßig höchstens fünf Minuten Unterschied."
   ],
   [
    "Daniel braucht Zugriff auf einen Ordner. Was ist der saubere Weg?",
    [
     "Ihn in eine Gruppe aufnehmen, die das Recht hat",
     "Ihn am Ordner eintragen",
     "Ihm das Kennwort eines Kollegen geben",
     "Ihn in `Domain Admins` aufnehmen"
    ],
    "Rechte gehören Gruppen. Dann weißt du in fünf Jahren noch, warum."
   ],
   [
    "Der letzte Arbeitstag einer Beraterin ist der 30. Juni. Welches Enddatum setzt du?",
    [
     "1. Juli",
     "29. Juni",
     "30. Juni",
     "31. Dezember"
    ],
    "Das Konto endet zu Beginn des Tages, den du nennst."
   ],
   [
    "Du findest 14 Konten, die seit 90 Tagen inaktiv sind. Was jetzt?",
    [
     "Deaktivieren, das Datum notieren, später löschen",
     "Sofort löschen",
     "Ihnen neue Kennwörter geben",
     "Sie ignorieren"
    ],
    "Vielleicht ist jemand in Elternzeit. Deaktivieren lässt sich in zehn Sekunden rückgängig machen."
   ]
  ]
 }
};
