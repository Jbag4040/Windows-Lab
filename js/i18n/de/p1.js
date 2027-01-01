/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter p1, de. The fields are explained at fill() in js/i18n.js.
export default {
 "p-holiday": {
  "from": [
   "Priya Nair, Vertrieb",
   "Telefon, 08:06"
  ],
  "title": "Zurück aus dem Urlaub",
  "body": "„Zwei Wochen Portugal, und ich habe vergessen, welches Ausrufezeichen ans Ende kommt. Ich habe fünf davon ausprobiert. Jetzt steht da, mein Konto sei gesperrt. Das Kennwort weiß ich inzwischen wieder, ehrlich. Könnten Sie mich einfach hineinlassen?“\n\nDu erkennst ihre Stimme, und du hast sie unter der Nummer aus der Telefonliste zurückgerufen.",
  "key": "Entsperren ist das eine, ein neues Kennwort das andere. Tu das Kleinere.",
  "expect": [
   [
    "Priya kann sich wieder anmelden.",
    "Ihr Konto (`p.nair`) ist immer noch gesperrt."
   ],
   [
    "Sie behält ihr Kennwort. Sie hat sich daran erinnert und nicht um ein neues gebeten.",
    "Ihr Kennwort wurde geändert. Ein gesperrtes Konto muss nur entsperrt werden."
   ],
   [
    "Die Kennwortrichtlinie der Firma bleibt, wie sie ist.",
    "Eine Regel für alle wurde wegen einer Person geändert."
   ]
  ],
  "direction": "Das Konto lebt in Active Directory. Sieh es dir zuerst an, und tu dann das Kleinste, das hilft.",
  "debrief": "Gesperrt ist nicht dasselbe wie vergessen. Nach fünf falschen Versuchen schließt die Domäne das Konto für eine Weile, um Leute zu bremsen, die raten. Das Kennwort gilt weiterhin. Ein neues hätte ihr mehr Arbeit gemacht, am Handy, am Tablet und in jeder gespeicherten Verbindung, und jede davon kann sie morgen wieder aussperren."
 },
 "p-forgot": {
  "from": [
   "Sofia Brandt, Leiterin Finanzen",
   "An deiner Tür, 08:20"
  ],
  "title": "Der Zettel liegt zu Hause",
  "body": "Sofia hat am Freitag ihr Kennwort geändert, es auf einen Zettel geschrieben und den Zettel in die Tasche eines Mantels gesteckt. Der Mantel ist zu Hause. Sie steht mit ihrem Firmenausweis vor dir, es gibt also keinen Zweifel, wer sie ist.\n\nIhre Besprechung beginnt in zehn Minuten.",
  "key": "Ein Zurücksetzen hat zwei Schritte: ein vorläufiges Kennwort und die Pflicht, es zu ändern.",
  "expect": [
   [
    "Sofia hat ein neues Kennwort, das du ihr sagen kannst.",
    "Ihr Konto (`s.brandt`) hat noch das alte Kennwort."
   ],
   [
    "Du kennst ihr Kennwort nicht länger als eine Anmeldung lang: Sie muss ein eigenes wählen.",
    "Das Konto verlangt bei der nächsten Anmeldung keine Kennwortänderung."
   ],
   [
    "Ihr Konto funktioniert, und das Kennwort läuft weiterhin ab wie bei allen anderen.",
    "Das Konto ist deaktiviert oder gesperrt, oder sein Kennwort läuft jetzt nie mehr ab."
   ]
  ],
  "direction": "Zurücksetzen und Entsperren sind verschiedene Cmdlets. Nach dem Zurücksetzen zählt noch eine Eigenschaft des Kontos.",
  "debrief": "Der zweite Schritt ist der, der vergessen wird: `-ChangePasswordAtLogon $true`. Ohne ihn kennt ein Administrator von nun an das Kennwort der Finanzleiterin, und niemand kann beweisen, wer damit was getan hat.\n\nAuch der Ausweis zählt. Kommt dieselbe Bitte per Telefon oder Chat, ruf unter einer Nummer zurück, die du schon hast. Den Helpdesk um ein neues Kennwort zu bitten, ist einer der einfachsten Wege, in eine Firma einzubrechen."
 },
 "p-printall": {
  "from": [
   "Empfang",
   "Telefon, 08:12, und dann noch sechs Anrufe"
  ],
  "title": "Niemand kann drucken",
  "body": "Seit acht Uhr reagiert kein Drucker im Gebäude. Alle Dokumente laufen über den Druckserver `PRN01`. Ein Kollege hat den Dienst dort schon zweimal neu gestartet. „Er läuft eine Sekunde, und dann ist er wieder weg.“\n\nZwei Dokumente in der Warteschlange gehören Leuten, die in eine Besprechung gegangen sind und erwarten, sie danach gedruckt vorzufinden.",
  "key": "Ein Dienst, der bei jedem Start stirbt, verschluckt sich an etwas. Finde dieses eine.",
  "expect": [
   [
    "Der Druckdienst auf `PRN01` läuft und bleibt am Laufen.",
    "Der Druckdienst auf `PRN01` läuft nicht."
   ],
   [
    "Die zwei heilen Dokumente stehen noch in der Warteschlange.",
    "Mindestens eines der heilen Dokumente ist weg."
   ],
   [
    "Der Dienst startet nach einem Neustart weiterhin von selbst.",
    "Der Starttyp des Dienstes wurde geändert."
   ]
  ],
  "direction": "Stirbt ein Dienst gleich nach dem Start wieder, frag das Ereignisprotokoll, woran er gerade arbeitete.",
  "debrief": "Ein beschädigtes Dokument genügte, um ein Gebäude lahmzulegen. Der Spooler liest beim Start seinen Ordner, trifft auf die kaputte Datei und stirbt. Viele Anleitungen raten dir, alles in diesem Ordner zu löschen. Das funktioniert, und es wirft auch die Arbeit aller anderen weg. Das Ereignisprotokoll nannte die eine Datei, also konntest du nur diese entfernen."
 },
 "p-locked": {
  "from": [
   "Sofia Brandt, Leiterin Finanzen",
   "Chat, 17:20"
  ],
  "title": "Zur Bearbeitung gesperrt",
  "body": "„`budget-2027.xlsx` sagt, es sei von Daniel Okafor zur Bearbeitung gesperrt. Daniel sitzt bis morgen im Flugzeug. Er hat mir vor der Abreise gesagt, dass alles gespeichert ist und sein Computer einfach noch läuft. Ich brauche die Datei heute Abend.“\n\nDie Datei liegt in der Freigabe `Finance` auf dem Server `FS01`. Auf diesem Server arbeiten auch andere Leute.",
  "key": "Schließ die eine offene Datei und nicht den Server.",
  "expect": [
   [
    "Niemand hält das Budget mehr offen.",
    "Die Datei ist immer noch unter Daniels Namen offen."
   ],
   [
    "Die Dateien anderer Leute bleiben offen.",
    "Du hast auch die Datei von jemandem geschlossen, der gerade arbeitet."
   ],
   [
    "Der Server wurde nicht neu gestartet, und das Budget ist noch da.",
    "Der Server oder sein Dateidienst wurde unterbrochen, oder die Datei ist weg."
   ]
  ],
  "direction": "Der Server weiß, wer welche Datei offen hat. Die Sperre gehört zu einer offenen Datei und nicht zu einem Menschen.",
  "debrief": "Die Sperre steckt nicht im Dokument. Es gibt sie, weil ein Computer die Datei auf dem Server noch offen hält. `Close-SmbOpenFile` kappt genau diese Verbindung. Was Daniel nicht gespeichert hätte, wäre verloren, und deshalb war der Satz „Er hat mir gesagt, dass alles gespeichert ist“ der wichtigste Teil des Tickets."
 },
 "p-dns": {
  "from": [
   "Priya Nair, Vertrieb",
   "Telefon, 09:15"
  ],
  "title": "Das Internet geht, die Firma nicht",
  "body": "„Im Netz ist alles in Ordnung, es ist sogar schnell. Aber das Portal ist weg, meine Laufwerke sind weg, und Outlook will ein Kennwort, das es nicht annimmt. Mein Neffe hat am Wochenende auf diesem Computer das Internet schneller gemacht. Er kennt sich sehr gut mit Computern aus.“\n\nIhr Computer ist `WS-033`.",
  "key": "Computer einer Domäne fragen die DNS-Server der Domäne und nur die.",
  "expect": [
   [
    "`WS-033` fragt die DNS-Server der Firma und nur die.",
    "Der Computer benutzt immer noch einen DNS-Server, der die Firma nicht kennt."
   ],
   [
    "Das Portal öffnet sich auf ihrem Computer über seinen Namen.",
    "Von `WS-033` aus öffnet sich `portal.harborpine.example` nicht."
   ],
   [
    "Der Computer bekommt seine Adresse weiterhin automatisch.",
    "Die Adresse ist jetzt von Hand eingestellt. Das wird das nächste Ticket."
   ]
  ],
  "direction": "Öffentliche Namen gehen, interne nicht. Wer beantwortet die Fragen dieses Computers?",
  "debrief": "Ein Computer in einer Domäne muss die DNS-Server der Domäne fragen und sonst niemanden. Ein öffentlicher Server ist schnell und freundlich und hat noch nie von `portal.harborpine.example` gehört. Dann scheitert alles, was die Domäne braucht: Anmeldung, Laufwerke, Drucker, Richtlinien. Den öffentlichen Server als zweiten Eintrag hinzuzufügen hilft auch nicht, weil Windows ihn jederzeit fragen kann."
 },
 "p-full": {
  "from": [
   "Sofia Brandt, Leiterin Finanzen",
   "E-Mail, 10:02"
  ],
  "title": "Es ist kein Platz mehr",
  "body": "„Mein Computer sagt, Laufwerk C: sei voll. Outlook sendet nicht mehr, und Excel kann nicht speichern. Bitte löschen Sie nichts, was ich brauche.“\n\nIhr Computer ist `WS-047`. Sie arbeitet daran, während du ihn dir ansiehst.",
  "key": "Sortiere nach Größe, entscheide nach Ort.",
  "expect": [
   [
    "Auf Laufwerk C: von `WS-047` sind mindestens 50 GB frei.",
    "Auf Laufwerk C: ist immer noch zu wenig Platz frei."
   ],
   [
    "Sofias Dokumente sind vollständig, auch das große Mailarchiv.",
    "Etwas aus ihren Dokumenten ist weg. Das war das Einzige, worum sie gebeten hatte."
   ],
   [
    "Sie konnte weiterarbeiten: kein Neustart, und niemand wurde abgemeldet.",
    "Ihr Computer wurde neu gestartet, oder sie wurde abgemeldet, während sie arbeitete."
   ]
  ],
  "direction": "Rate nicht. Sortiere die Dateien nach Größe, und sieh nach, wo jede von ihnen wohnt, bevor du entscheidest.",
  "debrief": "Die größte Datei auf der Festplatte war ihr Mailarchiv, und sie zu löschen wäre falsch gewesen. Die beiden nächsten waren temporäre Dateien eines abgestürzten Programms. Die Größe sagt dir, wo du hinsehen sollst. Ort und Datum sagen dir, ob du darfst."
 },
 "p-uptime": {
  "from": [
   "Daniel Okafor, Finanzen",
   "Chat, 11:40"
  ],
  "title": "Einundsiebzig Tage",
  "body": "„Heute ist alles ein bisschen komisch. Die Suche findet nichts, der Ton ist weg, und er will Updates installieren und tut es dann doch nicht. Können Sie das beheben? Ich stecke aber mitten im Monatsabschluss, mit ungefähr neun offenen Fenstern. Wenn ich alles gespeichert habe, kann ich fünf Minuten Pause machen. **Sagen Sie es mir einfach auf dem Bildschirm**, bevor Sie etwas tun.“\n\nSein Computer ist `WS-021`. Du findest schnell heraus, dass er seit 71 Tagen läuft.",
  "key": "Server bekommen ein Fenster. Menschen bekommen eine Warnung.",
  "expect": [
   [
    "Ein Neustart von `WS-021` ist unterwegs.",
    "Für diesen Computer ist kein Neustart geplant."
   ],
   [
    "Daniel bekommt mindestens zehn Minuten, um seine Arbeit zu speichern.",
    "Er hat weniger als zehn Minuten, oder der Computer ist ihm schon unter den Händen neu gestartet."
   ],
   [
    "Er kann auf seinem Bildschirm lesen, was gleich passiert.",
    "Auf seinem Bildschirm stand keine Nachricht."
   ]
  ],
  "direction": "Ein alter Befehl kann alle drei Dinge in einer Zeile: neu starten, warten und sagen, warum.",
  "debrief": "Nach 71 Tagen mit sechs halb installierten Updates ist die ehrliche Reparatur ein Neustart. Das Professionelle ist alles drumherum: eine Uhrzeit, ein Grund und eine Nummer zum Anrufen. `shutdown /a` würde ihn abbrechen, falls er um Gnade bittet."
 },
 "p-rdp": {
  "from": [
   "Sofia Brandt, Leiterin Finanzen",
   "Genehmigter Antrag, 13:05"
  ],
  "title": "Ab morgen von zu Hause",
  "body": "Sofia arbeitet einen Monat lang von zu Hause und will ihren Bürocomputer `WS-047` mit Remotedesktop über das VPN benutzen. Der Antrag ist genehmigt. Im Moment kann sich niemand auf diesem Weg mit dem Computer verbinden.\n\nDie Prüfer waren letztes Jahr sehr deutlich, wer Administrator sein darf. Sie darf es nicht.",
  "key": "Einstellung, Firewall, Gruppe. Und niemals die Administratoren.",
  "expect": [
   [
    "`WS-047` nimmt Remotedesktop-Verbindungen aus dem Netzwerk an.",
    "Port 3389 von `WS-047` antwortet nicht."
   ],
   [
    "Sofia darf sich auf diesem Weg anmelden.",
    "Sofia ist nicht in der Gruppe, die sich verbinden darf."
   ],
   [
    "Sie ist keine Administratorin, die Firewall ist an, und die Authentifizierung auf Netzwerkebene ist weiterhin Pflicht.",
    "Der Computer ist schlechter geschützt als vorher: Prüfe Administratoren, Firewall und Authentifizierung auf Netzwerkebene."
   ]
  ],
  "direction": "Drei Türen sind zu: Der Dienst lehnt ab, die Firewall blockiert, und der Mensch steht nicht auf der Liste.",
  "debrief": "Remotedesktop braucht drei Dinge gleichzeitig, und die meisten Tickets dazu enden nach zweien. Der schnelle Weg ist, die Benutzerin zur lokalen Administratorin zu machen, denn Administratoren dürfen sich immer verbinden. Das wirkt sofort, und es bleibt für immer. Die Gruppe `Remote Desktop Users` gibt es genau für diesen Zweck."
 },
 "p-drive": {
  "from": [
   "Mara Lindqvist, IT",
   "Über den Schreibtisch, 08:30"
  ],
  "title": "Das Laufwerk, das ins letzte Jahr zeigt",
  "body": "„Übrigens haben wir am Freitag `FS-OLD` abgeschaltet. Die Freigabe `Public` wohnt jetzt auf `FS01`. Alle haben das neue Laufwerk per Richtlinie bekommen, außer uns beiden, weil wir in der falschen Gruppe sind. Kannst du deins prüfen?“\n\nDu sitzt an deiner eigenen Arbeitsstation. Dein Laufwerk `P:` zeigt ein rotes Kreuz, und die Telefonliste, die du brauchst, liegt darauf.",
  "key": "Ein Laufwerksbuchstabe ist eine Abkürzung. Zieht der Server um, zeichne sie neu.",
  "expect": [
   [
    "Laufwerk `P:` führt zur Freigabe `Public` auf dem neuen Server.",
    "Laufwerk `P:` führt nicht zur Freigabe auf `FS01`."
   ],
   [
    "Die Telefonliste lässt sich darauf öffnen.",
    "Die Datei `P:\\phone-list.txt` lässt sich nicht öffnen."
   ],
   [
    "Nichts zeigt mehr auf den alten Server.",
    "Eines deiner Laufwerke führt noch zu `FS-OLD`."
   ]
  ],
  "direction": "Ein Laufwerksbuchstabe ist nur eine Abkürzung zu einer Freigabe. Sieh nach, wohin sie führt, und zeichne dann eine neue.",
  "debrief": "Ein verbundenes Laufwerk ist ein Name auf deinem Computer für einen Ort auf einem anderen. Zieht der Ort um, muss man es dem Namen sagen. In Firmen geschieht das per Richtlinie, und es gibt immer jemanden, den die Richtlinie nicht erreicht. Auch deshalb benutzen viele Administratoren gar nicht den Namen des Servers, sondern einen neutralen Alias wie `files.harborpine.example`."
 },
 "p-excel": {
  "from": [
   "Daniel Okafor, Finanzen",
   "Telefon, 14:10"
  ],
  "title": "Excel antwortet nicht",
  "body": "„Excel ist eingefroren. Das Fenster ist weiß, und der kleine Kreis dreht sich seit einer Viertelstunde. Um die Tabelle ist es nicht schade, die kann ich noch einmal machen. Aber in Word habe ich einen Brief an die Bank, den ich noch nicht gespeichert habe. **Bitte rühren Sie Word nicht an.** Ich komme nicht einmal mit der Maus hin.“\n\nSein Computer ist `WS-021`.",
  "key": "Stopp den, der hängt. Frag, was überleben muss.",
  "expect": [
   [
    "Das eingefrorene Excel ist weg.",
    "Der eingefrorene Prozess von Excel läuft noch."
   ],
   [
    "Word ist noch offen, samt dem Brief.",
    "Word wurde ebenfalls geschlossen. Der Brief an die Bank ist verloren."
   ],
   [
    "Daniel ist noch angemeldet, und sein Computer wurde nicht neu gestartet.",
    "Er wurde abgemeldet, oder der Computer wurde neu gestartet."
   ]
  ],
  "direction": "Liste seine Prozesse mit ihren Fenstertiteln auf. Einer davon reagiert nicht.",
  "debrief": "Ein Prozess, nach Name oder nach Nummer, und sonst nichts. Ein Neustart hätte Excel auch repariert, und er hätte den Brief gekostet. Sagt dir jemand, was überleben muss, wird es Teil der Aufgabe."
 },
 "p-vpn": {
  "from": [
   "Priya Nair, Vertrieb",
   "Telefon vom Parkplatz eines Kunden, 15:30"
  ],
  "title": "Das VPN sagt nein",
  "body": "„Das VPN nimmt mein Kennwort, denkt nach und sagt dann, ich sei nicht autorisiert. Die Mail geht. Sofia benutzt dasselbe VPN jede Woche von zu Hause, und bei ihr klappt es. Meine Chefin hat es genehmigt, es gibt sogar ein Ticket.“\n\nDas Ticket gibt es, genehmigt von der Vertriebsleiterin. Es wurde vor zwei Wochen mit dem Kommentar „done“ geschlossen.",
  "key": "Bei der einen geht es, bei der anderen nicht: Vergleiche die beiden.",
  "expect": [
   [
    "Priya darf sich über das VPN verbinden.",
    "Priya ist nicht in der Gruppe, die das VPN benutzen darf."
   ],
   [
    "Sie hat dieses Recht bekommen und kein anderes.",
    "Ihre Gruppen stimmen nicht: Sie sollte in `GG-Sales` und `GG-VPN-Users` sein und sonst nirgends."
   ],
   [
    "Niemand hat Zugriff verloren.",
    "Jemand, der das VPN vorher benutzen konnte, kann es jetzt nicht mehr."
   ]
  ],
  "direction": "Bei Sofia funktioniert es und bei Priya nicht. Vergleiche die beiden.",
  "debrief": "Funktioniert etwas bei einem Menschen und bei einem anderen nicht, vergleiche die beiden Menschen, bevor du die Technik untersuchst. Der Unterschied war eine Gruppe. „Nicht autorisiert“ ist ein anderer Satz als „falsches Kennwort“: Das System wusste, wer sie ist, und hatte auf seiner Liste nichts über sie.\n\nNach der Änderung muss sie sich noch einmal verbinden, denn Gruppen werden bei der Anmeldung gelesen."
 },
 "p-clock": {
  "from": [
   "Priya Nair, Vertrieb",
   "Telefon, 08:45"
  ],
  "title": "Neun Minuten voraus",
  "body": "„Seit heute Morgen will das Portal immer wieder mein Kennwort, und die Netzlaufwerke sagen, es sei kein Anmeldeserver verfügbar. Das Kennwort stimmt, auf Daniels Computer geht es. Ach, und mein Computer glaubt, meine Besprechung um neun hätte schon angefangen.“\n\nIhr Computer ist `WS-033`.",
  "key": "Richtiges Kennwort, überall abgelehnt: Schau auf die Uhr.",
  "expect": [
   [
    "Die Uhr von `WS-033` stimmt mit der Domäne überein.",
    "Die Uhr des Computers geht immer noch falsch."
   ],
   [
    "Der Zeitdienst läuft und wird auch nach einem Neustart laufen.",
    "Der Zeitdienst ist angehalten, oder er startet beim nächsten Mal nicht von selbst."
   ],
   [
    "Der Computer holt sich die Zeit von der Domäne.",
    "Der Computer fragt jemand anderen nach der Zeit und nicht die Domäne."
   ]
  ],
  "direction": "Der letzte Satz des Anrufs ist kein Geplauder.",
  "debrief": "Kerberos nimmt ein Ticket nur an, wenn die beiden Uhren um weniger als fünf Minuten auseinandergehen. Ein gestohlenes Ticket wäre sonst für immer gut. Eine falsche Uhr sieht also genau aus wie ein falsches Kennwort. Die Uhr von Hand zu stellen hätte bis morgen geholfen. Die Ursache war der deaktivierte Dienst."
 },
 "p-readonly": {
  "from": [
   "Daniel Okafor, Finanzen",
   "Chat, 09:10"
  ],
  "title": "Eine Datei, die niemand speichern kann",
  "body": "„Ich kann `travel-costs.xlsx` öffnen, aber nicht speichern. Da steht *schreibgeschützt*. Alle anderen Dateien im Ordner sind in Ordnung, und diese hier habe ich schon hundertmal geändert.“\n\nDie Datei liegt auf `FS01`, in `D:\\Shares\\Finance`.",
  "key": "Eine Datei ist anders: Sieh dir ihre Markierungen an, bevor du die Rechte anfasst.",
  "expect": [
   [
    "Daniel kann die Datei wieder speichern.",
    "Die Datei ist immer noch als schreibgeschützt markiert."
   ],
   [
    "Die Berechtigungen des Ordners und der Datei sind, wie sie waren.",
    "Du hast Berechtigungen geändert. Die waren nie das Problem."
   ]
  ],
  "direction": "Verhält sich nur eine Datei in einem Ordner anders, sind die Rechte des Ordners unschuldig. Was kann eine Datei sonst noch haben?",
  "debrief": "Schreibgeschützt ist eine der ältesten Markierungen in Windows, eine einfache Notiz an der Datei selbst: Bitte ändere mich nicht. Mit Berechtigungen hat sie nichts zu tun. Sie kommt von einer kopierten CD, aus einer alten Sicherung oder von einem hastigen Klick in den Eigenschaften.\n\nEs lohnt sich zu fragen, wer sie gesetzt hat. Manchmal war es Absicht."
 },
 "p-updates": {
  "from": [
   "Sicherheitsbericht",
   "Montag, automatisch"
  ],
  "title": "Keine Updates seit Juni",
  "body": "„`WS-047`: Das neueste Update ist 160 Tage alt. Alle anderen Arbeitsstationen: 3 Tage.“\n\nSofia, die an diesem Computer arbeitet, erinnert sich: „Im Juni wollte er mitten in einer Präsentation neu starten. Ein Freund hat mir etwas ausgeschaltet. Er sagte, es sei nur bis Montag.“",
  "key": "Vergleiche die Dienste mit denen eines gesunden Rechners, und repariere alle Unterschiede.",
  "expect": [
   [
    "Der Windows-Update-Dienst kann wieder starten (er wird gestartet, wenn man ihn braucht, `Manual` ist also richtig).",
    "Der Dienst `wuauserv` ist immer noch deaktiviert."
   ],
   [
    "Der Dienst, der die Downloads transportiert, kann ebenfalls starten.",
    "Die Updates lassen sich finden, aber nicht herunterladen: Ein zweiter Dienst ist noch deaktiviert."
   ],
   [
    "Sofia wurde nicht unterbrochen.",
    "Der Computer wurde neu gestartet, während sie arbeitete, oder ein Neustart ist unterwegs, ohne ein Wort an sie."
   ]
  ],
  "direction": "Ein Dienst sucht nach Updates, und ein anderer trägt sie herbei. Vergleiche beide mit einem Computer, der funktioniert.",
  "debrief": "Mit „nur bis Montag“ beginnen die meisten Sicherheitsprobleme. Der Freund war gründlich gewesen und hatte zwei Dienste ausgeschaltet. Reparierst du nur den ersten, klappt die Suche, der Download hängt bei null Prozent, und das nächste Ticket heißt „Windows Update ist kaputt“.\n\nVergleiche mit einem gesunden Rechner. Er zeigt dir in einer Zeile, wie normal aussieht."
 },
 "p-install": {
  "from": [
   "Tomas Weber, Filiale 2",
   "E-Mail, 10:30"
  ],
  "title": "Zwei neue Etikettenstationen",
  "body": "„Unsere beiden Computer, `BR2-WS03` und `BR2-WS07`, brauchen das Etikettenprogramm. In der Zentrale heißt es `label-tool.msi`. Wir arbeiten gerade beide daran, also bitte ohne Fenster, die aufspringen.“\n\nDas Paket liegt in der Freigabe `\\\\FS01\\Software`. Aus einer Remotesitzung heraus kommst du nicht an diese Freigabe, die Datei muss also zuerst auf den Computer.",
  "key": "Kopieren, still installieren, in der Liste nachprüfen.",
  "expect": [
   [
    "Das Etikettenprogramm ist auf beiden Computern installiert.",
    "Auf mindestens einem der beiden Computer ist das Etikettenprogramm nicht installiert."
   ],
   [
    "Niemand wurde durch einen Neustart unterbrochen.",
    "Ein Computer wurde neu gestartet, oder jemand wurde abgemeldet."
   ]
  ],
  "direction": "Bring das Paket erst auf die Computer, und starte die Installation dann dort, ganz leise.",
  "debrief": "`/qn` heißt überhaupt kein Fenster, `/norestart` heißt, was es sagt, und `-Wait` sorgt dafür, dass du erst nachsiehst, wenn es fertig ist. Die Kopie in die Verwaltungsfreigabe `C$` hat den zweiten Sprung umgangen.\n\nUnd dann die Liste der installierten Programme. „Der Befehl lief ohne Fehler“ und „es ist installiert“ sind zwei verschiedene Sätze."
 },
 "p-newhire": {
  "from": [
   "Personalabteilung",
   "Formular, genehmigt"
  ],
  "title": "Montag, ein neuer Kollege",
  "body": "„Neuer Mitarbeiter: **Omar Haddad**, Accountant, Abteilung `Finance`, fängt morgen an. Anmeldename `o.haddad`. Er braucht, was die anderen Buchhalter haben.“\n\nDie Konten der Finanzabteilung liegen in `OU=Finance,OU=Staff,DC=harborpine,DC=example`. Wenn du nicht weißt, was „die anderen“ haben, sieh dir einen davon an.",
  "key": "Sieh dir einen Kollegen an, kopiere die Rolle und nicht den Menschen.",
  "expect": [
   [
    "Das Konto `o.haddad` existiert am richtigen Ort, ist aktiviert und hat Namen, Abteilung und Berufsbezeichnung.",
    "Das Konto fehlt, ist deaktiviert, in der falschen Einheit, oder Name, Abteilung oder Berufsbezeichnung sind nicht ausgefüllt."
   ],
   [
    "Er hat dieselbe Gruppe wie die anderen Buchhalter und keine weitere.",
    "Seine Gruppen sind nicht die, die die anderen in der Finanzabteilung haben."
   ],
   [
    "Er muss sein eigenes Kennwort wählen, wenn er sich zum ersten Mal anmeldet.",
    "Du kennst sein Kennwort, und er muss es nicht ändern."
   ]
  ],
  "direction": "Sieh dir Daniel an, der auch Buchhalter ist. Mach dann Schritt für Schritt einen wie ihn.",
  "debrief": "Im Formular steht „was die anderen haben“, und das ist die normale Qualität solcher Formulare. Einen Kollegen anzusehen ist die richtige Idee. Ihn zu **kopieren** ist es nicht immer: Daniel könnte im Lauf der Jahre Rechte gesammelt haben, die ein neuer Buchhalter nicht braucht. Hier war es nur eine Gruppe, und du hast es geprüft."
 },
 "p-namechange": {
  "from": [
   "Priya Nair, Vertrieb",
   "E-Mail mit Foto, 08:30"
  ],
  "title": "Herzlichen Glückwunsch, Frau Sharma",
  "body": "„Ich habe geheiratet! Ab heute heiße ich **Priya Sharma**. Könnten Sie das ändern, damit es im Adressbuch und in meinen E-Mails stimmt? Die neue Adresse soll `p.sharma@harborpine.example` sein.“\n\nBei Harborpine bleibt der Anmeldename `p.nair`, wie er ist. Ihn auch zu ändern würde ein neues Profil und einen langen Nachmittag bedeuten, und darauf haben sich letztes Jahr alle geeinigt.",
  "key": "Namen sind Etiketten. Ändere die Etiketten, und behalte das Konto.",
  "expect": [
   [
    "Nachname, Anzeigename und E-Mail-Adresse sind neu.",
    "Nachname, Anzeigename oder E-Mail-Adresse zeigen noch den alten Namen."
   ],
   [
    "Es ist immer noch dasselbe Konto, mit demselben Anmeldenamen und denselben Gruppen.",
    "Das alte Konto wurde ersetzt oder verändert. Sie würde ihre Dateien und Rechte verlieren."
   ],
   [
    "Ihr Kennwort funktioniert weiterhin.",
    "Ihr Kennwort wurde geändert, obwohl niemand darum gebeten hat."
   ]
  ],
  "direction": "Ein Mensch hat im Verzeichnis mehrere Namen. Sieh sie dir alle an, bevor du den ersten änderst.",
  "debrief": "Ein Konto hat einen Nachnamen, einen Anzeigenamen, eine E-Mail-Adresse, einen Namen im Baum und einen Anmeldenamen, und alle können verschieden sein. Die Rechte hängen an keinem davon, sondern an der SID dahinter. Deshalb darfst du Namen ändern, und deshalb darfst du dafür niemals ein neues Konto anlegen.\n\nIm echten Leben kommt noch etwas dazu: Die alte E-Mail-Adresse bleibt als zweite Adresse erhalten, damit keine Mail verloren geht."
 },
 "p-guest": {
  "from": [
   "Sofia Brandt, Leiterin Finanzen",
   "Genehmigter Antrag, 14:00"
  ],
  "title": "Drei Wochen und keinen Tag länger",
  "body": "„Die Prüferin Hanna Lind ist **bis zum 4. Dezember 2026** bei uns. Ihr Konto `h.lind` gibt es schon. Sie braucht die Gruppe `GG-Audit`. Und sorgen Sie bitte dafür, dass das Konto an dem Tag wirklich endet. Der letzte Prüfer war 2024 hier und konnte sich diesen Sommer immer noch anmelden.“\n\nDer 4. Dezember ist ihr letzter Arbeitstag.",
  "key": "Vorübergehende Konten bekommen ihr Enddatum an dem Tag, an dem man sie anlegt.",
  "expect": [
   [
    "Hanna ist in der Gruppe `GG-Audit` und nur dort.",
    "Ihre Gruppen stimmen nicht."
   ],
   [
    "Ihr Konto endet von selbst, nicht vor dem 4. Dezember und höchstens zwei Tage danach.",
    "Das Konto hat kein Enddatum oder das falsche."
   ],
   [
    "Bis dahin kann sie arbeiten.",
    "Das Konto ist deaktiviert."
   ]
  ],
  "direction": "Ein Konto kann ein Enddatum haben. Überleg dir, ob der Tag selbst noch mitzählt.",
  "debrief": "Das Enddatum ist der Moment, **ab dem** das Konto nicht mehr funktioniert. Mit dem 4. Dezember um Mitternacht stünde sie an ihrem letzten Tag vor verschlossener Tür. Also nimmst du den 5. Solche Kleinigkeiten machen den Unterschied zwischen einem Ticket, das geschlossen ist, und einem, das zurückkommt.\n\nMenschen vergessen, Dinge auszuschalten. Daten nicht."
 },
 "p-reminder": {
  "from": [
   "Mara Lindqvist, IT",
   "Donnerstag, 11:00"
  ],
  "title": "Vor dem Wochenende",
  "body": "„Jeden Montag haben wir dieselben drei Anrufe: Mein Kennwort ist am Wochenende abgelaufen. Seien wir diesmal schneller. Kennwörter leben hier 90 Tage. Kannst du mir eine Liste mit allen machen, deren Kennwort **älter als 80 Tage** ist? Dann schreibe ich ihnen heute.“\n\nSie will eine Datei `C:\\Reports\\expiring.csv` mit den Spalten `Name`, `EmailAddress` und `PasswordLastSet`. Keine deaktivierten Konten und keine Dienstkonten, deren Kennwort nie abläuft.",
  "key": "Das beste Ticket ist das, das niemand öffnen muss.",
  "expect": [
   [
    "Die Liste enthält Daniel, Priya und Lucia.",
    "In `C:\\Reports\\expiring.csv` fehlt jemand, dessen Kennwort bald abläuft."
   ],
   [
    "Sonst steht niemand darin: kein deaktiviertes Konto, kein Dienstkonto, niemand mit einem frischen Kennwort.",
    "Die Liste enthält Konten, die nicht hineingehören."
   ],
   [
    "Sie hat die drei Spalten, die Mara für ihre E-Mail braucht.",
    "Die Spalten sind nicht die drei, um die sie gebeten hat."
   ]
  ],
  "direction": "Active Directory gibt dir nur wenige Eigenschaften, wenn du nicht um mehr bittest. Filtere dann nach Alter, und lass weg, was keinem Menschen gehört.",
  "debrief": "Aus drei Anrufen am Montagmorgen ist eine E-Mail am Donnerstag geworden. So sieht guter Support von außen aus: Es passiert nichts.\n\nDie Zeile, die du geschrieben hast, kann man in eine geplante Aufgabe setzen. Dann arbeitet sie jeden Donnerstag, auch wenn du im Urlaub bist."
 },
 "p-warranty": {
  "from": [
   "Einkauf",
   "E-Mail, 09:45"
  ],
  "title": "Die Liste für den Lieferanten",
  "body": "„Für den neuen Garantievertrag braucht der Lieferant **Name, Modell und Seriennummer** unserer Computer. Letztes Jahr ist jemand mit einer Taschenlampe von Schreibtisch zu Schreibtisch gegangen. Geht das auch besser?“\n\nEs geht. Es betrifft `WS-021`, `WS-033`, `WS-047`, `BR2-WS03` und `BR2-WS07`. Der Einkauf will eine Tabelle, die Excel öffnen kann: `C:\\Reports\\warranty.csv` mit den Spalten `Name`, `Model` und `Serial`.",
  "key": "Eine Frage, alle Rechner, eine Tabelle.",
  "expect": [
   [
    "Die Tabelle enthält alle fünf Computer.",
    "In `C:\\Reports\\warranty.csv` fehlt ein Computer oder kommt doppelt vor."
   ],
   [
    "Modell und Seriennummer sind die echten.",
    "Mindestens ein Modell oder eine Seriennummer ist falsch oder leer."
   ],
   [
    "Sie hat nur die drei Spalten, um die gebeten wurde.",
    "Die Tabelle hat andere Spalten als die, um die der Einkauf gebeten hat."
   ]
  ],
  "direction": "Zwei Klassen wissen es: Die eine kennt den Computer, die andere das BIOS. Frag auf jedem Rechner beide, und mach aus den Antworten ein Objekt.",
  "debrief": "Zwanzig Sekunden statt eines Tages mit der Taschenlampe, und keine Tippfehler in Seriennummern, die niemand vorlesen kann.\n\nDas letzte `Select-Object` hat die zusätzlichen Spalten entfernt, die das Remoting einfügt. Gib den Leuten genau das, worum sie gebeten haben. Sie werden dich wieder bitten."
 }
};
