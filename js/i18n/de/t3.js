/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t3, de. The fields are explained at fill() in js/i18n.js.
export default {
 "r-token": {
  "title": "Du bist eine Liste von Nummern",
  "body": "Wenn du dich anmeldest, prüft Windows dein Kennwort einmal und denkt danach nie wieder an deinen Namen. Stattdessen gibt es dir einen Ausweis, das **Zugriffstoken** (access token). Auf dem Ausweis stehen Nummern, die SIDs: eine für dich und eine für jede Gruppe, zu der du gehörst. Jedes Mal, wenn du eine Datei öffnest, ein Programm startest oder einen Dienst anhältst, hält Windows deinen Ausweis neben eine Liste am Objekt und sucht nach einer Übereinstimmung. Das ist das ganze Sicherheitsmodell, und es ist schnell, weil es Nummern vergleicht und keine Namen.\n\nDaraus folgen drei Dinge, und jedes erklärt ein Rätsel, mit dem manche Leute jahrelang leben.\n\n- **Ein Konto umzubenennen ändert nichts.** Der Name ist ein Etikett für Menschen. Die Nummer bleibt, und mit ihr alle Berechtigungen.\n- **Ein Konto zu löschen und mit demselben Namen neu anzulegen bringt seinen Zugriff nicht zurück.** Das neue Konto hat eine neue Nummer. Für die Schlösser ist es ein Fremder, der zufällig vertraut aussieht.\n- **Änderungen an Gruppen brauchen eine neue Anmeldung.** Der Ausweis wird beim Anmelden gedruckt. Wenn Mara dich um zehn Uhr in eine Gruppe aufnimmt, weiß dein Ausweis von acht Uhr nichts davon. Abmelden, anmelden, und es geht. Dieser eine Satz schließt erstaunlich viele Support-Tickets.\n\nAuf dem Ausweis steckt noch ein Trick. Wenn du Administrator bist, druckt Windows bei der Anmeldung **zwei** davon: einen vollen und einen schwachen. Du trägst den schwachen. Der starke bleibt in der Schublade, bis du nach ihm fragst, und diese Frage ist das Fenster, das alle wegklicken, ohne es zu lesen. Wir werden es lesen."
 },
 "t3-whoami": {
  "title": "Lies deinen eigenen Ausweis",
  "body": "`whoami` gibt dein Konto als DOMÄNE\\Name aus. `whoami /groups` gibt die Gruppen auf deinem Ausweis aus, und `whoami /priv` deine Privilegien, also die Rechte auf besondere Dinge wie das Herunterfahren des Rechners.\n\nSieh dir die Zeile `BUILTIN\\Administrators` in der Gruppenliste genau an. Ihr Attribut sagt **Group used for deny only**. Das bedeutet: Du bist Administrator, aber dieses Fenster trägt deinen schwachen Ausweis, und die Gruppe zählt nur gegen dich. Die letzte Zeile, das **Mandatory Level**, sagt es deutlicher. `Medium` ist ein normales Fenster und `High` eines mit erhöhten Rechten. Wenn ein Befehl mit „Access is denied“ scheitert, obwohl du Administrator bist, schau zuerst hier nach.",
  "task": "Gib deinen Kontonamen aus, dann die Gruppen auf deinem Ausweis, dann deine Privilegien.",
  "key": "Deny only heißt: Der Schlüssel gehört dir, aber er liegt in der Schublade.",
  "linux": "`whoami /groups` ist `id`. Der Unterschied zwischen Medium und High ist der Unterschied zwischen dir und `sudo`."
 },
 "t3-elevate": {
  "title": "Als Administrator ausführen",
  "body": "Wer das System ändern will, braucht den starken Ausweis, und ein Fenster, das schon offen ist, kannst du nicht aufwerten. Stattdessen öffnest du ein **neues Fenster mit erhöhten Rechten**. Aus PowerShell heißt der Befehl `Start-Process pwsh -Verb RunAs`. Windows bittet um Bestätigung (das ist die Benutzerkontensteuerung, UAC), und der Titel des neuen Fensters beginnt mit dem Wort **Administrator**.\n\nArbeite nur so lange mit erhöhten Rechten, wie du sie brauchst, und schließe das Fenster danach mit `exit`. Der Grund ist nicht Höflichkeit. Alles, was du aus einem solchen Fenster startest, hat ebenfalls erhöhte Rechte, auch das, was du gar nicht starten wolltest. Sieh in dieser Lektion zuerst zu, wie der Befehl scheitert. Einen Fehler, den du mit Absicht verursacht hast, erkennst du später leicht wieder.",
  "task": "Versuche, den Dienst `Spooler` in deinem normalen Fenster neu zu starten, und lies den Fehler. Öffne dann ein Fenster mit erhöhten Rechten, starte den Dienst dort neu, und verlasse das Fenster mit `exit`.",
  "key": "Schau auf die Titelleiste: Steht da Administrator?",
  "linux": "Linux erhöht mit `sudo` einen Befehl. Windows erhöht traditionell ein ganzes Fenster. Windows 11 hat inzwischen ein eigenes `sudo`, aber es ist ab Werk ausgeschaltet.",
  "anatomy": [
   "starte ein Programm",
   "eine neue PowerShell",
   "als Administrator: das löst die Frage der UAC aus"
  ]
 },
 "t3-users": {
  "title": "Lokale Konten",
  "body": "Jeder Windows-Computer hat seine eigene kleine Liste von Konten, auch wenn er zu einer Domäne gehört. `Get-LocalUser` zeigt sie. Fast immer siehst du `Administrator` und `Guest`, auf einem Arbeitsplatzrechner beide deaktiviert, und so soll es sein.\n\n`New-LocalUser` legt ein Konto an. Ein Kennwort in Klartext lehnt es ab, denn es will einen **SecureString**. Im echten Leben tippst du es auf Nachfrage ein: `$pw = Read-Host -AsSecureString`. In Skripten für ein Labor siehst du `ConvertTo-SecureString 'text' -AsPlainText -Force`, und das Wort **Force** steht da, damit du dich ein klein wenig schuldig fühlst. Ein neues Konto ist in keiner Gruppe Mitglied, also kann es nicht viel. Für Leute, die gehen, gilt: **erst deaktivieren, später löschen**. Ein deaktiviertes Konto kann mit allem zurückkommen, was es hatte, ein gelöschtes nicht.",
  "task": "Lege den lokalen Benutzer `kiosk` an, mit einem Kennwort von mindestens 8 Zeichen und der Beschreibung `Front desk`. Sorge dann dafür, dass das Konto `labtech` aktiviert ist, und liste alle lokalen Benutzer auf.",
  "key": "Erst deaktivieren, später löschen.",
  "linux": "`Get-LocalUser` liest, was in `/etc/passwd` steht, `New-LocalUser` ist `useradd`, und `Disable-LocalUser` ist `usermod -L`.",
  "anatomy": [
   "verpacke das Kennwort",
   "lege damit das Konto an",
   "und sag, wozu es da ist"
  ]
 },
 "t3-groups": {
  "title": "Gruppen tragen die Rechte",
  "body": "Rechte gehören Gruppen, und Menschen gehören zu Gruppen. Wenn du einer Person direkt eine Berechtigung gibst, musst du daran denken, wenn sie die Stelle wechselt, und das wirst du nicht. Die eingebauten Gruppen decken das meiste ab: `Users` für normale Arbeit, `Remote Desktop Users` für die Anmeldung aus der Ferne, `Event Log Readers` für Leute, die nur schauen.\n\nDie Gruppe `Administrators` verdient regelmäßige Kontrolle, denn dort versteckt sich die Bequemlichkeit. Irgendwann musste jemand einen Druckertreiber installieren, und drei Jahre später gehört der Rechner immer noch dem Empfang. `Get-LocalGroupMember Administrators` dauert zwei Sekunden. Das Prinzip dahinter hat einen Namen, **geringste Rechte** (least privilege): Jedes Konto bekommt, was seine Aufgabe braucht, und sonst nichts.",
  "task": "Sieh dir die Mitglieder von `Administrators` an. Das Konto `kiosk` gehört dort nicht hin: Entferne es. Füge es dann zu `Remote Desktop Users` hinzu, damit der Helpdesk aus der Ferne helfen kann.",
  "key": "Schau zuerst in Administrators. Dort wohnen die alten Gefälligkeiten.",
  "linux": "`Administrators` ist, was unter Linux `sudo` oder `wheel` ist. `Add-LocalGroupMember` ist `usermod -aG`."
 },
 "r-acl": {
  "title": "Die Liste an jeder Tür",
  "body": "Jede Datei und jeder Ordner auf einer Windows-Festplatte trägt eine Liste. Ihr richtiger Name ist **Zugriffssteuerungsliste** (access control list) oder ACL, und jede Zeile darin hat drei Teile: wer, was, und erlauben oder verweigern. Wenn du die Tür öffnest, vergleicht Windows die Nummern auf deinem Ausweis mit den Zeilen der Liste. Das ist alles. Es gibt kein Ermessen, keinen Zusammenhang und kein „aber es ist dringend“.\n\nVergleiche das mit den klassischen Rechten von Linux, wo eine Datei einen Besitzer hat, eine Gruppe und alle anderen, zusammen neun Bits. Eine Liste in Windows kann so lang sein, wie du willst. Du kannst hineinschreiben, dass die Finanzabteilung die Dateien ändern darf, die Prüfer sie lesen dürfen und ein bestimmter Dienstleister keines von beidem. Der Preis dieser Freiheit ist, dass Listen lang werden, und lange Listen liest niemand.\n\nZwei Regeln halten sie kurz. Die erste ist die **Vererbung**: Eine neue Datei übernimmt die Liste des Ordners, in dem sie geboren wird. Setze Berechtigungen also auf Ordner, weit oben, und lass einzelne Dateien in Ruhe. In der Ausgabe von `icacls` erkennst du geerbte Zeilen am Zeichen `(I)`. Die zweite Regel: Erlaube Gruppen etwas, nie einzelnen Personen.\n\nUnd dann gibt es das **Verweigern**. Eine Zeile, die verweigert, schlägt immer eine, die erlaubt. Das sieht nach einem praktischen Werkzeug aus und ist meistens eine Falle, denn es gilt für alle, deren Ausweis passt, und eine deiner Gruppen passt vielleicht auf eine Weise, an die du nicht gedacht hast. Administratoren haben sich schon mit einem einzigen `Deny Everyone` aus ihren eigenen Ordnern ausgesperrt. Wenn jemand keinen Zugriff haben soll, ist die saubere Lösung fast nie, es zu verbieten. Sie ist, es nicht mehr zu erlauben.\n\n## Die Buchstaben\n\n- `F` Vollzugriff, auch auf die Liste selbst\n- `M` ändern: lesen, schreiben, löschen\n- `RX` lesen und ausführen\n- `R` nur lesen\n- `W` nur schreiben\n- `(OI)(CI)` die Zeile wird an Dateien (object inherit) und Ordner (container inherit) darunter weitergegeben"
 },
 "t3-icacls": {
  "title": "Lies die Liste",
  "body": "`icacls` mit einem Pfad gibt die Zugriffsliste aus, eine Zeile pro Eintrag: das Konto, ein Doppelpunkt und die Rechte in Klammern. `HARBORPINE\\GG-Sales:(OI)(CI)(M)` bedeutet, dass die Gruppe GG-Sales hier alles ändern darf und dass Dateien und Ordner darunter es erben. Eine Zeile mit `(I)` wurde von oben geerbt, also kannst du sie nicht hier ändern, sondern nur dort, wo sie gesetzt wurde.\n\nIn PowerShell kommt dieselbe Auskunft als Objekte: `(Get-Acl C:\\Data\\Projects).Access`. Das ist mehr zu lesen und besser zu filtern, zum Beispiel wenn du jeden Ordner suchst, der `Everyone` etwas erlaubt. Für einen schnellen Blick greifen Administratoren weiterhin zu `icacls`, denn es gibt viel Wahrheit in vier Zeilen aus.",
  "task": "Lies die Liste von `C:\\Data\\Projects` mit `icacls`, dann die Liste der Datei `plan.txt` darin, und finde die geerbten Zeilen. Lies den Ordner dann mit `(Get-Acl ...).Access`.",
  "key": "(I) heißt: Repariere es nicht hier, repariere es weiter oben.",
  "linux": "`icacls` allein ist `ls -l` und `getfacl` in einem. Neun Bits gibt es nicht, nur die Liste."
 },
 "t3-grant": {
  "title": "Ändere die Liste",
  "body": "`icacls PATH /grant ACCOUNT:RIGHTS` fügt eine Zeile hinzu, und `/remove ACCOUNT` nimmt alle Zeilen eines Kontos weg. Schreibe bei einem Ordner die Vererbungszeichen vor den Buchstaben, sonst bekommen neue Dateien die Berechtigung nicht: `/grant \"HARBORPINE\\GG-Sales:(OI)(CI)M\"`.\n\nDie Anführungszeichen sind in PowerShell wichtig. Ohne sie versucht es **auszuführen**, was zwischen den Klammern steht, und die Fehlermeldung, die dann kommt, hat mit Berechtigungen nichts zu tun. Gib `M` an Leute, die mit den Dateien arbeiten. `F` ist nicht „ein bisschen mehr“. Es enthält das Recht, die Liste zu ändern, und damit das Recht, dich auszusperren.",
  "task": "Auf `C:\\Data\\Projects` hat Priya (`p.nair`) als Person Vollzugriff. Entferne ihren Eintrag, und gib der Gruppe `HARBORPINE\\GG-Sales` das Recht zu ändern, vererbt an alles darunter.",
  "key": "Gib Gruppen M. Vollzugriff ist ein Generalschlüssel und kein Gefallen.",
  "linux": "`/grant` ist `setfacl -m`, und `(OI)(CI)` ist, was `setfacl -d` tut: die Vorgabe für alles Neue.",
  "anatomy": [
   "auf diesem Ordner",
   "füge einen Eintrag hinzu",
   "für diese Gruppe",
   "Dateien und Ordner darunter erben ihn",
   "ändern"
  ]
 },
 "r-secrets": {
  "title": "Warum niemand Kennwörter mag",
  "body": "Ein Kennwort ist eine seltsame Erfindung. Es verlangt von Menschen ausgerechnet das, was sie schlecht können, nämlich sich etwas Bedeutungsloses zu merken, und es bestraft sie, wenn sie es aufschreiben. Also tun sie, was alle tun. Sie nehmen den Namen des Hundes, setzen vorn einen Großbuchstaben und hinten ein Ausrufezeichen, und benutzen ihn an elf Stellen.\n\nLange war die Antwort der Fachleute, es schwerer zu machen: Sonderzeichen, alle dreißig Tage ein neues. Es half nicht. Die Leute schrieben im Juni `Summer2026!` und im September `Autumn2026!`, und das wussten die Angreifer auch. Heute hat sich der Rat des amerikanischen Normungsinstituts NIST und vieler anderer umgekehrt. **Länge schlägt Kompliziertheit.** Zwinge niemanden ohne Grund, sein Kennwort zu ändern. Und vergleiche neue Kennwörter mit den Listen der gestohlenen.\n\nEin Satz aus vier zufälligen Wörtern ist leicht zu merken und sehr lang zu erraten. Noch besser: Lass einen **Kennwortmanager** sie erfinden und merken, für jede Stelle ein eigenes. Dann öffnet ein gestohlenes Kennwort eine Tür und nicht elf.\n\nDer größte Schritt ist der zweite Beweis. Etwas, das du weißt, kann dir gestohlen werden, ohne dass du es merkst. Etwas, das du **hast**, ein Telefon oder ein kleiner Schlüssel am Schlüsselbund, vermisst du sofort. Und die neueste Generation, die **Passkeys**, kommt ganz ohne Geheimnis aus: Dein Gerät beweist, wer es ist, und es bleibt nichts übrig, was du auf der falschen Seite eintippen könntest.\n\nAls Administrator hast du noch eine Pflicht mehr. Du bist die Person, die nach Kennwörtern gefragt wird und die die ersten vergibt. Frage niemals jemanden nach seinem, damit sich niemand daran gewöhnt, gefragt zu werden. Schreibe nie eines in ein Ticket, eine E-Mail oder ein Skript. Und hab selbst zwei Konten: eines zum Lesen der Post und eines für die Schlüssel zum Gebäude."
 },
 "t3-owner": {
  "title": "Die Datei, die niemandem gehört",
  "body": "Jede Datei hat einen **Besitzer**. Meistens ist es die Person, die sie angelegt hat, und der Besitzer hat immer ein besonderes Recht: die Liste der Berechtigungen zu ändern, selbst wenn die Liste nichts über ihn sagt. Wird das Konto des Besitzers gelöscht, bleibt eine Nummer übrig, `S-1-5-21-...`, und ein Ordner, den niemand öffnen kann. Nicht einmal ein Administrator steht auf der Liste.\n\nEin Administrator darf nicht einfach hineinsehen, aber er darf **den Besitz übernehmen**. Das ist eine bewusste Handlung, und sie wird ins Protokoll geschrieben. `takeown /f PATH /r` übernimmt den Ordner und alles darin. Danach kannst du als Besitzer mit `icacls` eine neue Liste schreiben. Zwei Schritte, immer in dieser Reihenfolge: erst besitzen, dann öffnen.",
  "task": "Der Ordner `C:\\Data\\Handover` gehört einem Konto, das es nicht mehr gibt. Versuche, ihn aufzulisten. Übernimm dann den Besitz, gib `BUILTIN\\Administrators` Vollzugriff (vererbt an alles darunter), und lies `supplier-list.txt`.",
  "key": "Ausgesperrt durch ein gelöschtes Konto: erst takeown, dann icacls.",
  "linux": "`chown -R`, mit dem Unterschied, dass root es zum Lesen nicht braucht. Ein Windows-Administrator muss darum bitten und hinterlässt eine Spur.",
  "anatomy": [
   "werde Besitzer dieses Ordners",
   "und von allem darin",
   "ändere dann die Liste",
   "und lass die Administratoren hinein"
  ]
 },
 "t3-sid": {
  "title": "Die Nummer hinter dem Namen",
  "body": "Windows kennt niemanden beim Namen. Wenn ein Konto angelegt wird, bekommt es eine **SID**, eine Sicherheitskennung, und diese Nummer steht auf jeder Liste von Berechtigungen. Der Name ist nur ein Etikett obendrauf. Deshalb kannst du ein Konto umbenennen, ohne etwas zu verlieren, und deshalb kommt ein gelöschtes Konto nicht zurück, wenn du ein neues mit demselben Namen anlegst. Für Windows ist es ein Fremder, der zufällig genauso heißt.\n\nManche Nummern sind überall gleich. Eine SID, die auf `-500` endet, ist immer der eingebaute Administrator, auch wenn ihn jemand in `Gandalf` umbenannt hat. `S-1-5-18` ist das System selbst, und `S-1-1-0` sind alle. `whoami /user` zeigt deine eigene Nummer, und `Get-LocalUser` hat eine Eigenschaft `SID`.",
  "task": "Zeige mit `whoami` deine eigene SID. Liste dann die lokalen Konten mit ihren SIDs auf, und schreibe den **Namen** des Kontos, dessen Nummer auf `-500` endet, in `C:\\Logs\\admin-500.txt`.",
  "key": "Namen sind Etiketten. -500 ist der Administrator, egal wie er heute heißt.",
  "linux": "Die Benutzernummer `uid` hat dieselbe Aufgabe, und `0` ist so berühmt wie `-500`. Die SID ist länger, weil sie in der ganzen Firma einmalig sein muss.",
  "anatomy": [
   "die Konten dieses Computers",
   "mit ihrer wahren Identität"
  ]
 },
 "t3-copyacl": {
  "title": "Ein Schloss für zwei Türen",
  "body": "Das neue Jahr braucht einen neuen Ordner, und er soll genau die Berechtigungen des alten haben. Du könntest die alte Liste lesen und noch einmal tippen. Oder du lässt es einen Ordner dem anderen sagen.\n\n`Get-Acl` gibt die vollständige Liste der Berechtigungen als Objekt zurück. `Set-Acl` nimmt ein solches Objekt und schreibt es irgendwohin. Mit einer Pipe dazwischen kopierst du das Schloss von einer Tür zur anderen. Das ist auch die einfachste Sicherung einer Liste: Bewahre sie vor einer heiklen Änderung in einer Variable auf, `$before = Get-Acl PATH`, und wenn du die Änderung bereust, gib sie zurück.",
  "task": "Kopiere die Berechtigungen von `C:\\Data\\Offers-2026` nach `C:\\Data\\Offers-2027`, und beweise mit `icacls`, dass beide Listen gleich sind.",
  "key": "Get-Acl | Set-Acl kopiert ein Schloss. Hebe das alte in einer Variable auf, bevor du es änderst.",
  "linux": "`getfacl old | setfacl --set-file=- new`. Derselbe Gedanke, mit Texten.",
  "anatomy": [
   "lies die Liste dieses Ordners",
   "und schreibe sie auf jenen"
  ]
 },
 "t3-sc-newdesk": {
  "title": "Szenario: Ein gemeinsamer Computer für den Empfang",
  "body": "Der Empfang bekommt diesen Arbeitsplatzrechner für eine Woche. Drei Kolleginnen werden sich abwechseln, also möchte Mara ein lokales Konto namens `frontdesk`. „Sie schreiben die Besucherliste in `C:\\Data\\Visitors`“, sagt sie. „Sie installieren keine Software, und sie lesen dort auch nichts anderes. Und leg bitte zuerst die Gruppe an. Nächsten Monat kommt ein zweites Konto, und ich will das nicht noch einmal machen.“",
  "key": "Rechte an die Gruppe, Menschen in die Gruppe. Die zweite Person ist dann ein Befehl.",
  "hint": "Gruppe, Benutzer, Mitgliedschaft, Ordner, Berechtigung. In dieser Reihenfolge muss nichts zweimal getan werden.",
  "goals": [
   "Lege die lokale Gruppe `Visitors-Edit` an.",
   "Lege den aktivierten lokalen Benutzer `frontdesk` an und nimm ihn in die Gruppe auf.",
   "Lege den Ordner `C:\\Data\\Visitors` an und lass die Gruppe ihn ändern, auch alles, was später dort entsteht.",
   "`frontdesk` darf kein Administrator sein."
  ]
 },
 "t3-sc-denied": {
  "title": "Szenario: Zugriff verweigert",
  "body": "Daniel arbeitet in der Finanzabteilung, und die Finanzabteilung darf `C:\\Data\\Payroll` ändern. Alle anderen aus seiner Abteilung können den Ordner öffnen. Er nicht. „Ich bin seit vier Jahren in der Gruppe“, sagt er, und er hat recht.\n\nWenn du schon dabei bist, sieh dir auch den Rest der Liste an. In diesem Ordner liegen Gehälter.",
  "key": "Wenn ein Gruppenmitglied als Einziges ausgesperrt ist, suche nach einem Verweigern.",
  "hint": "Suche nach dem Wort DENY. Eine Zeile der Liste schlägt alle anderen.",
  "goals": [
   "Finde den Eintrag, der Daniel aussperrt, und entferne ihn.",
   "Daniel kann die Dateien wieder ändern, über seine Gruppe und ohne eigenen Eintrag.",
   "Nimm allen den Zugriff, die weder zur Finanzabteilung noch zu den Administratoren gehören."
  ]
 },
 "t3-sc-intern": {
  "title": "Szenario: Der Praktikant ist weg",
  "body": "Im Sommer hat ein Praktikant sechs Wochen an diesem Computer gearbeitet, mit einem lokalen Konto namens `intern`. Im September ist er gegangen. Das Konto nicht. „Er war sehr gut“, sagt Mara, „und er war einen Tag lang Administrator, im Juli, wegen eines Druckers.“\n\nSein Ordner `C:\\Data\\Intern` enthält einen Plan, den das Team weiter benutzen möchte.",
  "key": "Deaktivieren, aus den Gruppen nehmen, Dateien übergeben. In dieser Reihenfolge, und alle drei.",
  "hint": "Drei Stellen kennen ihn: die Liste der Konten, die Gruppen und die Liste am Ordner.",
  "goals": [
   "Das Konto `intern` kann nicht mehr benutzt werden, aber es gibt es noch.",
   "Es ist in keiner Gruppe Mitglied, die Rechte gibt: `Administrators` und `Remote Desktop Users`.",
   "Die Gruppe `HARBORPINE\\GG-IT` kann die Dateien in `C:\\Data\\Intern` ändern, auch die, die später entstehen.",
   "Der Eintrag des Praktikanten selbst ist vom Ordner entfernt."
  ]
 },
 "t3-check": {
  "title": "Wissenstest: Benutzer und Berechtigungen",
  "q": [
   [
    "Du bist Administrator, aber `Stop-Service` sagt „Access is denied“. Was ist der wahrscheinlichste Grund?",
    [
     "Das Fenster hat keine erhöhten Rechte",
     "Der Dienst ist beschädigt",
     "Dein Kennwort ist abgelaufen",
     "Der Dienst gehört einem anderen Benutzer"
    ],
    "Ein normales Fenster trägt das schwache Token. `whoami /groups` zeigt Administrators als „used for deny only“."
   ],
   [
    "Mara hat einen Benutzer in eine Gruppe aufgenommen, aber er hat immer noch keinen Zugriff. Was tut er zuerst?",
    [
     "Abmelden und wieder anmelden",
     "Den Server neu starten",
     "Das Kennwort ändern",
     "24 Stunden warten"
    ],
    "Die Gruppen werden bei der Anmeldung ins Token geschrieben. Das alte Token kennt die neue Gruppe nicht."
   ],
   [
    "Was bedeutet das Zeichen `(I)` in der Ausgabe von `icacls`?",
    [
     "Der Eintrag ist von einem Ordner weiter oben geerbt",
     "Der Eintrag ist inaktiv",
     "Der Eintrag gilt für das Internet",
     "Der Eintrag ist ungültig"
    ],
    "Geerbte Einträge änderst du dort, wo sie gesetzt wurden, nicht hier."
   ],
   [
    "Ein Benutzer hat über eine Gruppe einen Eintrag, der erlaubt, und als Person einen, der verweigert. Was passiert?",
    [
     "Der Zugriff wird verweigert, denn Verweigern gewinnt",
     "Der Zugriff wird gewährt, denn die Gruppe ist größer",
     "Der neuere Eintrag gewinnt",
     "Windows fragt einen Administrator"
    ],
    "Verweigern schlägt Erlauben. Deshalb sind solche Einträge selten die saubere Lösung."
   ],
   [
    "Eine Abteilung soll in einen Ordner schreiben dürfen. Welcher Eintrag ist richtig?",
    [
     "`\"HARBORPINE\\GG-Sales:(OI)(CI)M\"`",
     "`\"HARBORPINE\\GG-Sales:F\"`",
     "`\"Everyone:(OI)(CI)M\"`",
     "`\"HARBORPINE\\GG-Sales:R\"`"
    ],
    "Ändern reicht für die tägliche Arbeit, die Gruppe ist die richtige Inhaberin, und `(OI)(CI)` sorgt dafür, dass neue Dateien es erben."
   ],
   [
    "Ein Mitarbeiter geht am Freitag. Was machst du am Freitag mit dem Konto?",
    [
     "Deaktivieren",
     "Löschen",
     "Umbenennen",
     "Dem Nachfolger geben"
    ],
    "Mit einem deaktivierten Konto kann sich niemand anmelden, und es behält seine Nummer und seinen Zugriff, falls noch etwas gerettet werden muss."
   ],
   [
    "Ein Ordner gehört einem gelöschten Konto, und nicht einmal ein Administrator kann ihn öffnen. Was ist die richtige Reihenfolge?",
    [
     "Erst `takeown`, dann `icacls /grant`",
     "Erst `icacls /grant`, dann `takeown`",
     "Erst `del`, dann `md`",
     "Erst neu starten, dann `dir`"
    ],
    "Nur der Besitzer darf eine neue Liste schreiben. Werde also zuerst Besitzer."
   ],
   [
    "Du löschst das lokale Konto `kiosk` und legst ein neues mit demselben Namen an. Hat es die alten Berechtigungen?",
    [
     "Nein, denn es hat eine neue SID",
     "Ja, denn der Name ist derselbe",
     "Ja, aber erst nach einem Neustart",
     "Nein, denn Namen dürfen nur einmal benutzt werden"
    ],
    "Berechtigungen bekommt die Nummer und nicht der Name."
   ],
   [
    "Was ist ein vernünftiger erster Schritt, bevor du eine komplizierte Liste von Berechtigungen änderst?",
    [
     "Die alte aufheben: `$before = Get-Acl PATH`",
     "`Everyone` vorläufig Vollzugriff geben",
     "Den Computer neu starten",
     "Alle Einträge löschen"
    ],
    "Dann kann `Set-Acl` sie zurückgeben, wenn etwas schiefgeht."
   ]
  ]
 }
};
