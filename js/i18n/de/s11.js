/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s11, de. The fields are explained at fill() in js/i18n.js.
export default {
 "s11-hybrid": {
  "title": "Die andere Hälfte der Firma ist woanders",
  "body": "Irgendwann in den letzten Jahren wurde der Mailserver von Harborpine aus dem Gebäude getragen. Niemand hielt eine Rede. Die Postfächer, die Kalender, Teams und die gemeinsamen Dokumente leben jetzt in **Microsoft 365**, in Rechenzentren, die du nie besuchen wirst, und die Konten dafür leben in **Microsoft Entra ID**, das bis 2023 Azure AD hieß. Ältere Kollegen sagen immer noch Azure AD. Die meisten Artikel, die du findest, auch.\n\nHarborpine ist **hybrid**, wie die meisten Firmen dieses Alters. Jeder Mensch hat weiterhin ein Konto in Active Directory, auf DC01. Ein kleines Programm namens Entra Connect kopiert die Konten alle dreißig Minuten in die Cloud. Die Kopie hat eine Richtung, und diese Richtung erklärt die Hälfte der seltsamen Tickets in diesem Kapitel: **Der Name, die Abteilung und die Kennwortrichtlinie gehören Active Directory, und die Cloud zeigt sie nur an**. Versuchst du, einen synchronisierten Namen in der Cloud zu ändern, bekommst du eine Fehlermeldung mit den Worten „on-premises mastered“. Es ist nicht kaputt. Du stehst am falschen Ende des Rohrs.\n\nManches gibt es jedoch nur in der Cloud, und niemand kann es auf DC01 ändern: **Lizenzen**, Postfächer, die Methoden für den zweiten Faktor und die offenen Sitzungen eines Menschen. Daraus ergibt sich eine Faustregel für die ersten zehn Sekunden eines Tickets. Wer jemand *ist*: Active Directory. Was jemand *benutzen darf*: die Cloud.\n\nDu könntest das alles mit der Maus tun, in den Admin-Centern, und für einen einzelnen Klick ist das völlig in Ordnung. Aber die Admin-Center werden öfter umgebaut als die Büroküche, und die Befehle bleiben. In diesem Kapitel benutzt du zwei Module: **Microsoft Graph** für die Konten und **Exchange Online** für die Postfächer."
 },
 "s11-connect": {
  "title": "Bitte um Erlaubnis, und sag, um welche",
  "body": "Bevor du die Cloud irgendetwas fragen kannst, meldest du dich bei ihr an. `Connect-MgGraph` öffnet die Sitzung, und es will etwas wissen, das dich kein anderer Befehl in diesem Kurs gefragt hat: **Welche Berechtigungen brauchst du?** Sie heißen **Scopes** und sehen aus wie `User.Read.All`. Selbst wenn du der mächtigste Administrator der Firma bist, kann diese Sitzung nur, worum du gebeten hast. Das ist keine Bürokratie. Eine Sitzung, die nur lesen kann, kann niemanden aus Versehen löschen.\n\n`Get-MgContext` zeigt, wer du bist und welche Scopes du hast. Antwortet ein Befehl später „Insufficient privileges“, fehlt fast immer ein Scope und keine Rolle: Verbinde dich noch einmal, und nenne ihn. Die Scopes beider Aufrufe addieren sich.",
  "task": "Verbinde dich mit Graph, mit dem einen Scope `User.Read.All`. Sieh dir deine Sitzung mit `Get-MgContext` an, und liste dann alle Benutzer auf.",
  "key": "Bitte um den kleinsten Scope, der für die Arbeit reicht. Nachfragen kannst du immer.",
  "linux": "Dasselbe Modul läuft in PowerShell unter Linux, Buchstabe für Buchstabe.",
  "anatomy": [
   "melde dich bei der Cloud an",
   "diese Sitzung darf alle Benutzer lesen und sonst nichts"
  ]
 },
 "s11-find": {
  "title": "Ein Benutzer und die leeren Spalten",
  "body": "`Get-MgUser -UserId p.nair@harborpine.example` findet einen Menschen über den Anmeldenamen, der in der Cloud wie eine E-Mail-Adresse aussieht und **User Principal Name** (UPN) heißt. Dann kommt die Falle, die jeden Administrator schon einen Nachmittag gekostet hat: Du fragst nach `AccountEnabled`, und die Spalte ist **leer**. Nicht false. Leer. Graph schickt von sich aus nur eine Handvoll Eigenschaften, und der Rest bleibt ohne jede Warnung leer.\n\nNenne also, was du brauchst, zweimal: `-Property` bestellt es beim Server, und `Select-Object` zeigt es an. Filter schreibt man in der Sprache von Graph, und das ist nicht die Sprache von PowerShell: `-Filter \"department eq 'Sales'\"`, ohne Bindestrich vor `eq` und mit einfachen Anführungszeichen innerhalb der doppelten.",
  "task": "Verbinde dich mit `User.Read.All`. Zeige `DisplayName`, `AccountEnabled` und `UsageLocation` von Priya (`p.nair@harborpine.example`), und finde dann mit einem `-Filter` alle in der Abteilung `Sales`.",
  "key": "In Graph heißt eine leere Spalte meistens, dass du nicht danach gefragt hast.",
  "anatomy": [
   "der Anmeldename",
   "bestelle diese beim Server",
   "und zeige sie an"
  ]
 },
 "s11-licence": {
  "title": "Keine Lizenz, kein Postfach",
  "body": "„Outlook sagt, dass es mein Postfach nicht findet.“ Bevor du Outlook anfasst, sieh dir die Lizenz an. In Microsoft 365 hat ein Mensch ohne Lizenz ein Konto, einen Namen und eine Berufsbezeichnung, und sonst nichts. `Get-MgSubscribedSku` zeigt, was die Firma gekauft hat. Jedes Produkt ist eine **SKU**, und ihr Kurzname ist ein Rätsel: `SPE_E3` ist Microsoft 365 E3. Vergleiche `ConsumedUnits` mit `PrepaidUnits.Enabled`, denn was nicht gekauft wurde, kannst du nicht verteilen.\n\n`Set-MgUserLicense` gibt und nimmt in einem einzigen Aufruf, und es besteht auf beiden Listen, auch wenn eine davon leer ist: `-RemoveLicenses @()`. Und es hat eine zweite Falle: Microsoft verkauft nicht jeden Dienst in jedem Land, also braucht ein Konto zuerst einen **Nutzungsstandort** (usage location). Konten, die aus Active Directory kommen, haben oft keinen. `Update-MgUser -UsageLocation US` setzt ihn.",
  "task": "Tomas Weber (`t.weber`) hat kein Postfach. Verbinde dich mit `User.ReadWrite.All` und `Organization.Read.All`, prüfe, dass noch eine Lizenz `SPE_E3` übrig ist, setze seinen Nutzungsstandort auf `US`, und weise die Lizenz zu.",
  "key": "Erst der Nutzungsstandort, dann die Lizenz, und dann erscheint das Postfach von selbst.",
  "anatomy": [
   "für diesen Menschen",
   "gib diese hier",
   "und nimm nichts (die leere Liste ist Pflicht)"
  ]
 },
 "s11-mfa": {
  "title": "Ein neues Handy",
  "body": "Der zweite Faktor ist die beste Idee der letzten zwanzig Jahre auf diesem Gebiet, und er erzeugt eine neue Art von Ticket: „Ich habe ein neues Handy, und der Code kommt auf dem alten an. Das alte liegt in einer Schublade. Bei meinem Ex-Mann.“ Der Mensch kennt das Kennwort und kommt trotzdem nicht hinein.\n\n`Get-MgUserAuthenticationMethod` listet alles auf, womit ein Konto sich ausweisen darf. Du entfernst die **eine** Methode, die weg ist, und der Mensch registriert das neue Handy bei der nächsten Anmeldung. Entferne nicht alles, und schalte den zweiten Faktor nicht „nur für heute“ aus. Und weil das genau der Anruf ist, den ein Angreifer machen würde, zählt die Regel aus dem Kapitel über Active Directory hier doppelt: **Ruf unter der Nummer im Verzeichnis zurück**, oder schau in ein Gesicht.",
  "task": "Daniel (`d.okafor`) stand mit seinem neuen Handy an deinem Schreibtisch. Verbinde dich mit `UserAuthenticationMethod.ReadWrite.All`, liste seine Methoden auf, und entferne die alte **Authenticator**-App. Seine Telefonnummer bleibt.",
  "key": "Wer einen zweiten Faktor entfernt haben will, hat entweder Pech oder ist ein Angreifer. Finde heraus, was davon, bevor du tippst.",
  "anatomy": [
   "der längste Befehl in diesem Kurs",
   "für diesen Menschen",
   "dieses eine Handy"
  ]
 },
 "s11-signin": {
  "title": "Wo war ich letzte Nacht?",
  "body": "Jede Anmeldung hinterlässt eine Zeile: wer, wann, mit welchem Programm, von welcher Adresse und aus welchem Land, und ob es geklappt hat. `Get-MgAuditLogSignIn` liest sie und braucht den Scope `AuditLog.Read.All`. Ein Fehlercode von `0` bedeutet Erfolg, und das liest man leicht falsch herum, wenn man müde ist.\n\nWonach suchst du? Nicht einfach nach einem fremden Land, denn Menschen reisen. Du suchst nach Dingen, die nicht zusammenpassen: Portland um acht und ein anderer Kontinent um neun. Mehrere falsche Kennwörter und dann ein richtiges. Und du siehst es dir an, **bevor** du den Menschen fragst, damit du eine gute Frage stellen kannst: „Waren Sie heute Morgen im Ausland?“ statt „Ist Ihnen etwas aufgefallen?“\n\nManche Werte sind in anderen verpackt. Das Land steht in `Location`, und der Code steht in `Status`. Eine berechnete Spalte holt sie heraus: `@{ n = 'Country'; e = { $_.Location.CountryOrRegion } }`.",
  "task": "Verbinde dich mit `AuditLog.Read.All`. Speichere die Anmeldungen von Sofia (`s.brandt@harborpine.example`) in `C:\\Reports\\signins.csv`, mit den Spalten `CreatedDateTime`, `IPAddress`, `Country` und `Error`.",
  "key": "Fehlercode 0 ist ein Erfolg. Such nach dem, was nicht zusammenpasst.",
  "anatomy": [
   "nur ihre Anmeldungen",
   "eine Spalte mit einem Wert von innen"
  ]
 },
 "s11-mailbox": {
  "title": "Das Postfach, das niemandem gehört",
  "body": "`invoices@harborpine.example` ist kein Mensch. Es ist ein **freigegebenes Postfach** (shared mailbox): eine Adresse, ein Postfach und kein Kennwort, und mehrere Leute öffnen es neben ihrem eigenen. Bis 50 GB braucht es keine Lizenz. Firmen, die das nicht wissen, legen stattdessen ein normales Konto an, geben das Kennwort fünf Leuten und haben von da an ein zweites Problem.\n\nDie Befehle wohnen im anderen Modul, du brauchst also eine zweite Verbindung: `Connect-ExchangeOnline`. Dann gibt es **zwei** Berechtigungen, und alle vergessen die zweite. `Add-MailboxPermission … -AccessRights FullAccess` lässt jemanden das Postfach öffnen und lesen. `Add-RecipientPermission … -AccessRights SendAs` lässt jemanden mit dessen Adresse antworten. Vergibst du nur die erste, ist der Mensch glücklich, bis zur ersten Antwort.",
  "task": "Priya (`p.nair`) hilft diesen Monat bei den Rechnungen. Verbinde dich mit Exchange Online, sieh nach, wer `invoices` jetzt öffnen darf, und gib ihr beide Berechtigungen: es öffnen und in seinem Namen senden.",
  "key": "Ein Postfach öffnen und von ihm aus senden sind zwei verschiedene Berechtigungen.",
  "anatomy": [
   "Priya darf es öffnen",
   "und alles darin lesen",
   "und mit seiner Adresse antworten"
  ]
 },
 "s11-trace": {
  "title": "Die Mail, die nie ankam",
  "body": "„Die sagen, sie haben sie geschickt. Ich habe sie nie bekommen.“ Für diesen Satz gibt es einen Befehl, und er beendet die Diskussion: `Get-MessageTraceV2` folgt einer Nachricht auf ihrem Weg durch Exchange Online. Ohne Datumsangaben schaut er 48 Stunden zurück. Er kann 90 Tage zurückgehen, aber nie mehr als zehn Tage in einer Frage.\n\nDie Spalte `Status` ist die Antwort. `Delivered` heißt: Sie ist im Postfach, sieh dir also die Ordner und die Regeln an. `FilteredAsSpam` heißt: Junk-Ordner. `Quarantined` heißt: Exchange hielt sie für gefährlich und hat sie behalten. `Failed` heißt: Sie wurde abgelehnt, und der Absender hat eine Nachricht darüber bekommen. **Und wenn es gar keine Zeile gibt, hat die Mail euch nie erreicht**, und der Absender muss auf seiner Seite nachsehen. `Get-MessageTraceDetailV2` erzählt die Geschichte einer einzelnen Nachricht. Der ältere Befehl, `Get-MessageTrace`, steht in jedem Blogartikel, und er ist in Rente gegangen.",
  "task": "Priya wartet auf ein Angebot von `quotes@bluewater.example`. Finde heraus, was damit passiert ist, sieh dir die Einzelheiten an, und schreibe eine Zeile mit dem Status in `C:\\Reports\\quote.txt`.",
  "key": "Keine Zeile in der Nachverfolgung heißt, dass die Mail nie bei eurer Firma ankam.",
  "anatomy": [
   "folge Nachrichten",
   "von diesem Absender",
   "und erzähl mir die Geschichte"
  ]
 },
 "s11-forward": {
  "title": "Wohin geht die Mail?",
  "body": "Mail kann ein Postfach auf zwei Arten von selbst verlassen, und du musst beide kennen. Die erste ist eine **Weiterleitungsadresse** am Postfach. Sie wird von einem Administrator oder vom Benutzer gesetzt, und `Get-Mailbox j.hale | Format-List Forwarding*, DeliverToMailboxAndForward` zeigt sie. Die zweite ist eine **Posteingangsregel**, und das ist die nächste Lektion.\n\nEine Weiterleitung an eine private Adresse ist meistens nicht böse gemeint. Jemand wollte im Zug Mails lesen. Trotzdem ist sie ein Loch in der Firma, denn von diesem Moment an liegen die Angebote, die Rechnungen und die Kennwörter, die nie per Mail hätten verschickt werden dürfen, auf einem fremden Server. Setzt man die Adresse auf `$null`, ist sie weg. Und dann rufst du den Menschen an, weil ihm morgen etwas fehlen wird und weil du etwas Besseres anbieten kannst: die App auf dem Handy.",
  "task": "Ein Postfach bei Harborpine leitet an eine Adresse außerhalb weiter. Finde es unter allen Postfächern, und entferne die Weiterleitung.",
  "key": "Zwei Stellen leiten Mail weiter: das Postfach selbst und die Posteingangsregeln. Sieh dir beide an.",
  "anatomy": [
   "ändere dieses Postfach",
   "leite an niemanden weiter",
   "und leere die zweite Hälfte der Einstellung"
  ]
 },
 "s11-rules": {
  "title": "Eine Regel ohne Namen",
  "body": "Hat jemand ein Postfach gestohlen, liest er es nicht als Erstes. Er legt eine **Regel** an. Sie wartet auf Wörter wie „Rechnung“ oder „Zahlung“, schickt diese Nachrichten an den Dieb und löscht sie aus dem Posteingang. Der Besitzer bemerkt nichts, außer dass es angenehm ruhig geworden ist. Eines Tages bezahlt dann ein Kunde eine Rechnung auf das falsche Bankkonto.\n\nDiese Regeln haben Namen, die man übersieht: einen Punkt, ein Leerzeichen oder gar nichts. Und manche sind **versteckt**, das heißt, weder Outlook noch der einfache Befehl zeigen sie. Frag also immer mit `-IncludeHidden`. `Format-List Name, Description` sagt dir in Worten, was eine Regel tut, und `Remove-InboxRule` entfernt sie. Lass die harmlosen Regeln in Ruhe. Jemand sortiert damit Newsletter.",
  "task": "Kunden sagen, dass Sofia (`s.brandt`) auf Mails über Rechnungen nicht mehr antwortet. Finde die Regel, die dafür verantwortlich ist, und entferne sie. Ihre andere Regel bleibt.",
  "key": "Such Regeln mit -IncludeHidden. Die interessanten sind versteckt.",
  "anatomy": [
   "die Regeln dieses Posteingangs",
   "auch die versteckten",
   "und sag in Worten, was sie tun"
  ]
 },
 "s11-stolen": {
  "title": "Das Kennwort zu ändern genügt nicht",
  "body": "Jemand klickt auf einen Link, tippt das Kennwort in eine Seite, die fast richtig aussieht, bestätigt den Code auf dem Handy und hat einen Fremden im Postfach. Du setzt das Kennwort zurück. Der Fremde bleibt. Warum?\n\nWeil nach der Anmeldung niemand mehr nach dem Kennwort fragt. Der Browser hat ein **Token** bekommen, eine Art Armband auf einem Festival, und es wird immer wieder erneuert. Wer das Armband hat, ist drin, auch wenn das Schloss am Tor ausgetauscht wurde. `Revoke-MgUserSignInSession` macht die Erneuerung für alle Geräte dieses Menschen unmöglich. Ein schon ausgestelltes Zugriffstoken kann noch kurz weiterleben, ab Werk etwa eine Stunde, und deshalb kommt es auf die Reihenfolge an.\n\n## Die Reihenfolge bei einem gestohlenen Konto\n\n1. **Das Konto sperren**: `Update-MgUser -AccountEnabled:$false`. In einer hybriden Firma sperrst du es auch in Active Directory, sonst öffnet die nächste Synchronisierung es wieder.\n2. **Die Sitzungen kappen**: `Revoke-MgUserSignInSession`.\n3. **Neues Kennwort**, und prüfe die Methoden für den zweiten Faktor. Diebe tragen gern ihr eigenes Telefon ein.\n4. **Such, was zurückgelassen wurde**: Weiterleitung, Posteingangsregeln mit `-IncludeHidden`, Berechtigungen am Postfach.\n5. **Dann** öffne das Konto wieder, und sprich mit dem Menschen.\n\nDer letzte Schritt entscheidet darüber, ob du vom nächsten Fall erfährst. Wer wie ein Dummkopf behandelt wurde, sagt beim nächsten Mal nichts. Wem gedankt wurde, der ruft binnen einer Minute an. Diese Minute ist mehr wert als jedes Produkt, das Sicherheitsverkäufer in der Tasche haben."
 },
 "s11-sc-stolen": {
  "title": "Szenario: Jemand liest mit",
  "body": "Daniel (`d.okafor`) ruft an. Vor zwei Stunden hat er sich auf einer Seite angemeldet, die „aussah wie Microsoft, nur die Adresse war etwas lang“. Es ist ihm peinlich, und er tut gut daran anzurufen. Das Anmeldeprotokoll zeigt eine erfolgreiche Anmeldung aus einem Land, in dem Harborpine keine Kunden hat.\n\nArbeite in der Reihenfolge des letzten Lesestücks. Öffne das Konto noch nicht wieder. Die Sicherheitsbeauftragte will es sich zuerst ansehen.",
  "key": "Sperren, Sitzungen kappen, aufräumen, und erst dann die Tür wieder öffnen.",
  "hint": "Zuerst Graph: sperren, widerrufen, die Anmeldemethoden ansehen. Dann Exchange: Weiterleitung und versteckte Regeln. Seine eigene Telefonnummer beginnt mit +1 503.",
  "goals": [
   "Das Cloud-Konto von `d.okafor` ist gesperrt.",
   "Sein Konto in Active Directory ist ebenfalls deaktiviert, sonst öffnet die nächste Synchronisierung die Tür wieder.",
   "Seine Sitzungen sind widerrufen.",
   "Die fremde Telefonnummer ist aus seinen Anmeldemethoden verschwunden. Seine eigenen Methoden bleiben.",
   "Die versteckte Regel in seinem Posteingang ist weg."
  ]
 },
 "s11-sc-leaver": {
  "title": "Szenario: Jordans letzter Tag",
  "body": "Jordan Hale verlässt Harborpine heute, mit Kuchen und im Guten. Die Vertriebsleiterin hat aufgeschrieben, was passieren soll: Niemand meldet sich mehr als Jordan an, Priya antwortet den Kunden, die noch an Jordan schreiben, wer schreibt, bekommt eine freundliche automatische Antwort, und die Lizenz geht zurück in den Vorrat, weil am Montag der neue Kollege anfängt.\n\nEines sagt das Schreiben nicht: Ein Postfach verliert seinen Inhalt 30 Tage, nachdem ihm die Lizenz genommen wurde. Es sei denn, es ist bis dahin ein **freigegebenes Postfach**.",
  "key": "Erst das Postfach freigeben, dann die Lizenz nehmen. Andersherum tickt die Uhr.",
  "hint": "Auf die Reihenfolge kommt es an: Mach das Postfach zuerst zu einem freigegebenen, und nimm die Lizenz danach weg.",
  "goals": [
   "Niemand kann sich als `j.hale` anmelden: Das Cloud-Konto ist gesperrt, und die Sitzungen sind widerrufen.",
   "Das Postfach ist ein freigegebenes Postfach, und es existiert noch.",
   "Priya darf es öffnen und in seinem Namen senden.",
   "Wer von außen schreibt, bekommt eine automatische Antwort, die Priya nennt.",
   "Die Lizenz ist wieder frei, und sie wurde genommen, nachdem das Postfach freigegeben war."
  ]
 },
 "s11-sc-nolicence": {
  "title": "Szenario: Die letzte Lizenz",
  "body": "Ruth Adeyemi (`r.adeyemi`) hat heute Morgen angefangen. Sie hat einen Schreibtisch, eine Pflanze und kein Postfach. Dein Kollege hat schon versucht, ihr eine Lizenz zu geben, und bekam „does not have any available licenses“. Er schlägt vor, eine neunte zu bestellen.\n\nBevor du Geld ausgibst: Wer benutzt die acht, die ihr habt? Eine davon gehört zu einem Konto, das gesperrt wurde. Jordan ist letzten Monat gegangen, das Postfach wird nicht mehr gebraucht, und die Vertriebsleiterin hat das schriftlich bestätigt.",
  "key": "Bevor du eine Lizenz kaufst, such die, die niemand benutzt.",
  "hint": "Such ein gesperrtes Konto, das noch eine Lizenz hat. Denk bei Ruth an den Nutzungsstandort.",
  "goals": [
   "Das gesperrte Konto hält keine Lizenz mehr.",
   "Ruth hat einen Nutzungsstandort (`US`) und die Lizenz `SPE_E3`.",
   "Niemand sonst hat eine Lizenz verloren."
  ]
 },
 "s11-careful": {
  "title": "Kleine Schlüssel für ein großes Haus",
  "body": "Im Gebäude hat ein Fehler Wände um sich herum. Du löschst auf FS01 die falsche Datei, und die Leute einer Abteilung merken es. In der Cloud gibt es keine Wände. Eine unachtsame Zeile mit `Get-MgUser | …` erreicht binnen Sekunden jedes Konto der Firma, deines inbegriffen.\n\nDrei Gewohnheiten sind hier also mehr wert als irgendwo sonst in diesem Kurs. **Kleine Scopes:** Verbinde dich mit den Berechtigungen für diese Arbeit, und trenne die Verbindung, wenn du fertig bist. **Erst schauen:** Führe die linke Hälfte der Pipeline allein aus, und lies die Namen, bevor du einen Befehl dahinter setzt, der etwas ändert. Viele Befehle kennen auch `-WhatIf`. **Einen nach dem anderen:** Probier es an einem Menschen, sieh dir das Ergebnis an, und nimm dir dann die anderen vor.\n\nUnd es gibt bei Harborpine ein Konto namens `breakglass`. Es gehört niemandem, sein Kennwort liegt in einem Umschlag im Safe, und es ist von den klugen Regeln ausgenommen, die entscheiden, wer sich anmelden darf. Eines Tages wird eine dieser Regeln alle aussperren, die sie reparieren könnten. Das ist schon Firmen passiert, die viel größer sind als Harborpine. An diesem Tag geht jemand zum Safe. **Lass dieses Konto in Ruhe**, und wenn es je im Anmeldeprotokoll auftaucht, obwohl niemand den Umschlag geöffnet hat, dann lauf."
 },
 "s11-check": {
  "title": "Wissenstest: Microsoft 365",
  "q": [
   [
    "Du fragst `Get-MgUser` nach einem Menschen, und die Spalte `AccountEnabled` ist leer. Was ist der wahrscheinlichste Grund?",
    [
     "Du hast die Eigenschaft nicht mit `-Property` bestellt",
     "Das Konto wurde gelöscht",
     "Das Konto ist gesperrt",
     "Du hast keine Lizenz"
    ],
    "Graph schickt von sich aus nur wenige Eigenschaften. Die anderen bleiben leer, ohne Warnung."
   ],
   [
    "Ein Name wird aus Active Directory synchronisiert und ist falsch geschrieben. Wo korrigierst du ihn?",
    [
     "In Active Directory",
     "In Entra ID",
     "In Exchange Online",
     "In Outlook, am Computer des Menschen"
    ],
    "Die Cloud zeigt nur, was Active Directory sagt. Eine Änderung dort wird abgelehnt."
   ],
   [
    "`Set-MgUserLicense` antwortet „invalid usage location“. Was fehlt?",
    [
     "Ein Ländercode aus zwei Buchstaben am Konto",
     "Eine Filiale im Verzeichnis",
     "Eine freie Lizenz",
     "Der Scope `AuditLog.Read.All`"
    ],
    "Nicht jeder Dienst darf in jedem Land benutzt werden, das Konto braucht also zuerst eine `UsageLocation`."
   ],
   [
    "Ein gestohlenes Kennwort wurde geändert, und der Dieb liest immer noch die Mails. Welcher Schritt wurde vergessen?",
    [
     "Die Sitzungen zu widerrufen",
     "Den Computer des Benutzers neu zu starten",
     "Den Junk-Ordner zu leeren",
     "Eine Nachrichtenverfolgung zu starten"
    ],
    "Ein schon angemeldeter Browser fragt nicht noch einmal nach dem Kennwort. `Revoke-MgUserSignInSession` beendet das."
   ],
   [
    "Die Nachverfolgung zeigt keine Zeile für eine Mail, die ein Lieferant heute Morgen geschickt haben will. Was heißt das?",
    [
     "Die Mail hat eure Firma nie erreicht",
     "Die Mail liegt im Junk-Ordner",
     "Die Mail ist in Quarantäne",
     "Der Empfänger hat sie gelöscht"
    ],
    "Junk, Quarantäne und Zustellung hinterlassen alle eine Zeile. Keine Zeile: Der Absender muss auf seiner Seite nachsehen."
   ],
   [
    "Jemand kann das freigegebene Postfach öffnen, aber nicht mit dessen Adresse antworten. Was fügst du hinzu?",
    [
     "Die Berechtigung `SendAs`",
     "Die Berechtigung `FullAccess`",
     "Eine Lizenz für das Postfach",
     "Eine Weiterleitungsadresse"
    ],
    "Öffnen und Senden sind zwei Berechtigungen. `Add-RecipientPermission` vergibt die zweite."
   ],
   [
    "Warum suchst du Posteingangsregeln mit `-IncludeHidden`?",
    [
     "Weil Angreifer die Regeln verstecken, die weiterleiten und löschen",
     "Weil alle Regeln ab Werk versteckt sind",
     "Weil der Befehl ohne es fehlschlägt",
     "Weil es schneller ist"
    ],
    "Eine versteckte Regel erscheint weder in Outlook noch in der einfachen Ausgabe."
   ],
   [
    "Jemand verlässt die Firma, und das Postfach soll ohne Lizenz erhalten bleiben. Was kommt zuerst?",
    [
     "Das Postfach freigeben, und dann die Lizenz entfernen",
     "Die Lizenz entfernen, und dann das Postfach freigeben",
     "Das Konto löschen, und dann das Postfach wiederherstellen",
     "Alles an eine private Adresse weiterleiten"
    ],
    "Ohne Lizenz wird ein normales Postfach nach 30 Tagen gelöscht. Ein freigegebenes bleibt."
   ]
  ]
 }
};
