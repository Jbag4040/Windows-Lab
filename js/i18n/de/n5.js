/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n5, de. The fields are explained at fill() in js/i18n.js.
export default {
 "n-paper": {
  "title": "Die Karte, die die Nacht rettet",
  "body": "Um drei Uhr morgens gibt es ein Netzwerk zweimal: einmal im Schrank und einmal auf Papier. Stimmen die beiden überein, schläfst du um vier wieder. Hier ist das Papier, nach dem dich die Prüfung fragen wird, und die Nacht.\n\n- **Physisches Diagramm**: wo die Dinge stehen und welches Kabel wohin geht. Die Sicht des Menschen mit der Leiter.\n- **Logisches Diagramm**: Netzwerke, VLANs, Adressen, Wege. Die Sicht des Pakets.\n- Nach Schichten: **Schicht 1** zeigt Kabel, **Schicht 2** Switches und VLANs, **Schicht 3** Netzwerke und Router.\n- **Rack-Diagramm**: was in welcher Einheit welches Racks steckt.\n- **Kabelplan**: Port 14 in Raum 212 endet auf Panel B, Position 37.\n- **Bestandsverzeichnis**: jedes Gerät, jede Software, jede **Lizenz**, und bis wann die **Garantie** läuft.\n- **IPAM**, IP Address Management: wer welche Adresse hat. Das schlechteste IPAM ist eine Tabelle in zwei Fassungen.\n- **SLA**: was versprochen wurde und was geschieht, wenn das Versprechen gebrochen wird.\n- **WLAN-Ausmessung** (Wireless Survey) mit einer **Heatmap**: ein Grundriss in Farben, der zeigt, wohin das WLAN reicht und wohin nicht. Gemacht, bevor die Access Points angeschraubt werden, und danach noch einmal.\n\n## Das Leben eines Geräts\n\nEin Gerät wird geboren, wird älter und hat zwei Daten auf dem Grabstein. **End of Life** (EOL): Es wird nicht mehr verkauft. **End of Support** (EOS): Es gibt keine Patches mehr und keine Hilfe. Zwischen den beiden hast du Zeit zum Planen. Nach dem zweiten bleibt jede neue Lücke offen. Bis dahin braucht es Pflege: **Patches** für das Betriebssystem und neue **Firmware** für das Gerät selbst. Und am Ende kommt die **Außerbetriebnahme**: Nimm es aus der Überwachung, aus DNS und der Adressliste, lösch seine Konfiguration mit allen Kennwörtern darin, und verkauf es erst dann.\n\n## Nichts ändert sich ohne Spur\n\n**Change Management** beginnt mit einer **Serviceanfrage**, die jemand schreibt, die jemand anderes genehmigt und die man später wiederfindet. Du kennst es aus dem Kurs über professionelles Arbeiten.\n\n**Konfigurationsmanagement** hält drei Fassungen auseinander. Die **Produktionskonfiguration** ist das, was jetzt läuft. Die **Sicherungskonfiguration** ist das, was du zurückspielst, wenn das Gerät stirbt. Die **Baseline** oder **Golden Configuration** ist, wie es aussehen *sollte*. Unterscheiden sich die erste und die dritte, hast du eine Frage zu stellen."
 },
 "n-map": {
  "title": "Frag die Geräte, wer neben ihnen steht",
  "body": "Vom neuen Teil des Netzwerks gibt es kein Diagramm. Aber die Geräte wissen, wer am anderen Ende ihrer Kabel ist. Sie sagen es einander jede Minute, mit **LLDP**, dem offenen Standard, oder **CDP**, dem von Cisco.\n\n`show cdp neighbors` (oder `show lldp neighbors`) zeigt für jeden Nachbarn: seinen Namen, **meinen** Port und **seinen** Port. Damit kannst du die Karte zeichnen, ohne einen Schrank zu öffnen. Geh zum ersten Gerät, frag, geh zum nächsten, frag wieder.\n\nAuch ein Angreifer kann das lesen. Schalte es also auf Ports, die zu Menschen führen, ab, und lass es zwischen deinen eigenen Geräten an.",
  "task": "Frag `SW-CORE` und `RTR-HQ` nach ihren Nachbarn. Schreib zwei Zeilen in `C:\\Reports\\map.txt`, jede in der Form `DEVICE PORT - DEVICE PORT`: die Leitung zwischen `SW-CORE` und `RTR-HQ`, und die Leitung zwischen `RTR-HQ` und `RTR-BR2`.",
  "key": "Das Kabel hat zwei Enden, und beide kennen einander.",
  "linux": "`lldpcli show neighbors`",
  "anatomy": [
   "der Name des Nachbarn",
   "mein Port",
   "sein Port"
  ]
 },
 "n-save": {
  "title": "Das Gerät stirbt an einem Sonntag",
  "body": "Ein Switch ist ein Stück Metall, das du wieder kaufen kannst. Seine Konfiguration sind drei Jahre Entscheidungen, und die kannst du nicht kaufen. Sie muss also auch noch woanders existieren.\n\nFür den Anfang brauchst du kein teures Programm. `ssh netadmin@SW-CORE \"show running-config\"` führt einen Befehl aus und kommt zurück, und die Ausgabe ist Text. Und was PowerShell mit Text macht, weißt du.\n\nMit einer Liste von Namen und einer Schleife sind zwei Geräte dieselbe Arbeit wie zweihundert. Steck es in eine geplante Aufgabe, behalte die letzten dreißig Dateien, und du hast etwas, das viele Firmen nicht haben. Eines ist zu bedenken: Die Datei enthält Geheimnisse. Bewahr sie dort auf, wo nur das Netzwerkteam lesen kann.",
  "task": "Speichere die laufende Konfiguration von `SW-CORE`, `RTR-HQ` und `SW-BR2` in `C:\\Reports`, als `SW-CORE.cfg`, `RTR-HQ.cfg` und `SW-BR2.cfg`.",
  "key": "Den Switch kannst du wieder kaufen. Sein Gedächtnis nicht.",
  "linux": "Dasselbe mit einer `for`-Schleife. RANCID und Oxidized sind die Werkzeuge für mehr.",
  "anatomy": [
   "für jedes Gerät",
   "hol seine Konfiguration",
   "und bewahr sie auf"
  ]
 },
 "n-watch": {
  "title": "Bevor das Telefon klingelt",
  "body": "Es gibt zwei Wege, von einem Fehler zu erfahren. Das Telefon klingelt, oder du weißt es schon. Die Überwachung ist der Unterschied, und eine kleine hast du im zweiten Kurs gebaut. Hier sind ihre Werkzeuge für das Netzwerk.\n\n## SNMP, der Fragebogen\n\nFast jedes Gerät beantwortet **SNMP**-Fragen: Wie viele Fehler auf Port 7, wie warm ist es? Die Liste aller möglichen Fragen ist die **MIB**. Der Manager fragt alle paar Minuten. Und bei dringenden Dingen ruft das Gerät von selbst: Das ist ein **Trap**.\n\nDie Version **v2c** schützt das mit einem **Community-String**, einem Kennwort, das unverschlüsselt reist, und auf viel zu vielen Geräten lautet es noch `public`. **v3** hat echte Benutzer, **Authentifizierung** und Verschlüsselung. Die Antwort in der Prüfung, und in der Firma, ist v3.\n\n## Syslog, das Tagebuch\n\nJedes Gerät schreibt Meldungen, und ein **Syslog-Collector** sammelt sie alle. Jede hat einen Schweregrad von 0 bis 7, und **eine kleine Zahl ist schlimm**: 0 ist ein Notfall, 7 ist das Geplauder der Programmierer. Ein **SIEM** geht weiter: Es legt die Tagebücher aller Geräte nebeneinander und bemerkt, dass die Fehlanmeldungen an der Firewall und die seltsame Nacht auf dem Server zusammengehören.\n\n## Flow-Daten, die Telefonrechnung\n\nWer mit wem gesprochen hat, wie lange, wie viel. Nicht, was sie gesagt haben. Ideal für die Frage „Wer füllt unsere Leitung?“\n\n## Paketmitschnitt, das Tonband\n\nJedes Wort. Du brauchst es selten, und dann hilft nichts anderes. Um auf einem Switch den Verkehr anderer zu hören, brauchst du **Port Mirroring**: Der Switch kopiert alles von einem Port auf einen anderen, an dem dein Computer lauscht. Das ist das schärfste Werkzeug, und es berührt Privates, also frag vorher.\n\n## Und was machen wir damit?\n\n- **Baseline-Metriken**: Was ist an einem Dienstag normal? Ohne das bedeutet keine Zahl etwas.\n- **Anomalie-Alarme**: Sag mir, wenn es vom Normalen abweicht.\n- **Netzwerkerkennung** (Discovery): Wer ist überhaupt da? **Geplant** jede Nacht, oder **ad hoc**, wenn du etwas suchst.\n- **Verkehrsanalyse**: Was füllt die Leitung?\n- **Leistungsüberwachung**: Wie schnell? **Verfügbarkeitsüberwachung**: Lebt es? **Konfigurationsüberwachung**: Hat jemand etwas geändert?\n- Eine **API** verbindet das alles mit deinem Ticketsystem, sodass aus einem Alarm ein Ticket wird und niemand es abschreiben muss.\n\nEin Alarm, der hundertmal am Tag kommt, ist kein Alarm. Er ist Tapete. Lösch ihn, oder behebe seine Ursache."
 },
 "n-syslog-order": {
  "title": "Wie schlimm ist es?",
  "body": "Syslog hat acht Stufen, und die kleinste Zahl ist die schlimmste. Nummer 1 in dieser Liste ist die schlimmste, die letzte ist die harmloseste.",
  "key": "Every Awesome Cisco Engineer Will Need Ice cream Daily.",
  "ask": "Stufe",
  "rows": [
   "Emergency (Notfall) | 1",
   "Alert (Alarm) | 2",
   "Critical (Kritisch) | 3",
   "Error (Fehler) | 4",
   "Warning (Warnung) | 5",
   "Notice (Hinweis) | 6",
   "Informational (Information) | 7",
   "Debug (Fehlersuche) | 8"
  ],
  "after": "In Syslog selbst beginnt die Zählung bei 0, ein Notfall ist also 0 und Debug ist 7. Stellst du ein Gerät auf Stufe 4, schickt es die Stufen 0 bis 4 und behält den Rest für sich."
 },
 "n-watch-match": {
  "title": "Welches Werkzeug gibt die Antwort?",
  "body": "Für jede dieser Fragen gibt es ein Werkzeug, das am besten passt.",
  "key": "Flow ist die Telefonrechnung, der Mitschnitt das Tonband.",
  "ask": "Werkzeug",
  "rows": [
   [
    "„Wer hat letzte Nacht unsere Internetleitung gefüllt?“",
    "Flow-Daten"
   ],
   [
    "„Was genau haben die beiden Programme zueinander gesagt?“",
    "Paketmitschnitt"
   ],
   [
    "„Wie viele Fehler hat Port 7, alle fünf Minuten?“",
    "SNMP-Abfrage"
   ],
   [
    "„Der Lüfter ist tot!“ Das Gerät meldet sich von selbst.",
    "SNMP-Trap"
   ],
   [
    "„Zeig mir die Meldungen aller Geräte an einem Ort.“",
    "Syslog-Collector"
   ],
   [
    "„Gehören diese fünf seltsamen Dinge zu einem Angriff?“",
    "SIEM"
   ],
   [
    "„Ist so viel Verkehr für einen Montag normal?“",
    "Baseline"
   ],
   [
    "„Kopiere alles von Port 3 auf meinen Computer.“",
    "Port Mirroring"
   ]
  ]
 },
 "n-drift": {
  "title": "Jemand war hier",
  "body": "Deine Kollegin hat gespeichert, wie `SW-CORE` aussehen **sollte**: die Golden Configuration, in `C:\\Reports\\SW-CORE-golden.cfg`. Ist das Gerät noch so? Diese Frage hat einen Namen, Konfigurationsüberwachung, und ihre Antwort ist eine Zeile PowerShell.\n\n`Compare-Object` legt zwei Listen nebeneinander und zeigt nur die Unterschiede. `=>` heißt: nur in der zweiten Liste, also hat es jemand **hinzugefügt**. `<=` heißt: nur in der ersten, also **fehlt** es jetzt.\n\nFindest du etwas, sei nicht böse. Jemand hatte einen Grund, meistens zu einer schlechten Stunde. Aber ein Webserver auf einem Switch und ein unbekannter Port im Servernetzwerk sind keine Dinge, die bleiben, weil niemand gefragt hat.",
  "task": "Vergleiche die Golden Configuration mit der laufenden. Es gibt zwei Änderungen: einen Dienst zu viel und einen Port, der nicht in VLAN 20 gehört. Mach beide auf `SW-CORE` rückgängig: Entferne den Dienst, nimm die Beschreibung vom Port, und leg ihn zurück in VLAN 10. Speichere. Am Ende muss der Vergleich leer sein.",
  "key": "Der Pfeil zeigt auf die Seite, die es hat.",
  "linux": "`diff golden.cfg <(ssh ...)`",
  "anatomy": [
   "was ist anders?",
   "wie es sein sollte",
   "wie es ist"
  ]
 },
 "n-disaster": {
  "title": "Wenn das Gebäude weg ist",
  "body": "Irgendwo steht genau jetzt ein Serverraum unter Wasser. Die Leute, die dafür geplant haben, haben einen schlechten Tag. Die anderen haben ein schlechtes Jahr. Das Planen beginnt mit zwei Fragen, und du musst sie **vorher** stellen.\n\n- **RPO**, Recovery *Point* Objective: Wie viel Arbeit dürfen wir verlieren? Lautet die Antwort eine Stunde, genügt eine Sicherung jede Nacht nicht.\n- **RTO**, Recovery *Time* Objective: Wie lange dürfen wir stillstehen?\n- **MTTR**, Mean Time to Repair: Wie lange dauert eine Reparatur im Durchschnitt?\n- **MTBF**, Mean Time Between Failures: Wie lange läuft ein Gerät im Durchschnitt, bevor es ausfällt?\n\nDie ersten beiden sind Wünsche der Firma. Die anderen beiden werden gemessen. Dauert die Reparatur länger, als die Firma stillstehen kann, muss jemand Geld ausgeben. Deine Aufgabe ist es, das mit diesen vier Wörtern zu sagen, vor der Flut.\n\n## Der zweite Ort\n\n- **Cold Site**: ein Raum mit Strom und Luft. Alles andere bringst du mit. Billig, und es dauert Tage oder Wochen.\n- **Warm Site**: Die Geräte sind da, die neuesten Daten nicht. Stunden bis wenige Tage.\n- **Hot Site**: Alles läuft, mit aktuellen Daten. Minuten. Sie kostet fast so viel wie der erste Ort.\n\n## Zwei statt einem\n\n**Aktiv-Aktiv**: Beide arbeiten die ganze Zeit und teilen sich die Last. Stirbt einer, trägt der andere alles, also darf keiner mehr als halb voll sein. **Aktiv-Passiv**: Einer arbeitet, der andere wartet. Einfacher, und du bezahlst jemanden, der dasitzt.\n\n## Üben, sonst zählt es nicht\n\nBei einer **Tabletop-Übung** sitzen alle mit Kaffee an einem Tisch. Jemand sagt: „Es ist Montag, 8 Uhr, und das Rechenzentrum brennt. Was tut ihr?“ Nach zehn Minuten findet ihr heraus, dass die Telefonliste auf dem Server liegt, der gerade brennt. Das ist das beste Ergebnis, das man für den Preis eines Kaffees bekommen kann. Ein **Validierungstest** geht weiter: Ihr schaltet wirklich um und seht, ob es klappt."
 },
 "n-disaster-match": {
  "title": "Vier Buchstaben, die entscheiden",
  "body": "Die Leute sagen es in normalen Worten. Du schreibst es in den Plan.",
  "key": "Point sind die Daten, Time ist die Uhr.",
  "ask": "Begriff",
  "rows": [
   [
    "„Wir können es uns leisten, eine Stunde Bestellungen zu verlieren, nicht mehr“",
    "RPO"
   ],
   [
    "„Nach vier Stunden müssen wir wieder verkaufen können“",
    "RTO"
   ],
   [
    "„Im Durchschnitt brauchen wir für so eine Reparatur 90 Minuten“",
    "MTTR"
   ],
   [
    "„Dieses Modell läuft im Durchschnitt elf Jahre“",
    "MTBF"
   ],
   [
    "„Ein leerer Raum mit Strom“",
    "Cold Site"
   ],
   [
    "„Geräte sind da, wir müssen nur die Daten bringen“",
    "Warm Site"
   ],
   [
    "„Beide arbeiten, und jeder könnte alles tragen“",
    "Aktiv-Aktiv"
   ],
   [
    "„Wir sitzen an einem Tisch und spielen es durch“",
    "Tabletop-Übung"
   ]
  ]
 },
 "n-table": {
  "title": "Der Preis einer Stunde",
  "body": "Sofia Brandt, die Leiterin der Finanzabteilung, hat zehn Minuten. Du willst von ihr wissen, mit wie viel Ausfallzeit und wie vielen verlorenen Daten die Firma leben kann. Sie will zum Mittagessen.",
  "key": "Frag nach Stunden und Lastwagen, nicht nach Abkürzungen.",
  "who": "Sofia Brandt",
  "talk": [
   [
    "Ich habe Ihre Mail gelesen. Natürlich darf nie etwas verloren gehen, und nie darf etwas stillstehen. Ist das alles?",
    [
     [
      "Das ist möglich, und es hat einen Preis. Können wir uns ansehen, was Sie eine Stunde Stillstand kostet, und dann entscheiden?",
      "Hm. Im Lager? Vierzig Lastwagen am Tag. Eine Stunde tut weh, ein halber Tag ist eine Katastrophe.",
      "Du machst aus einem Wunsch eine Zahl, ohne Nein zu sagen."
     ],
     [
      "Null gibt es in der Technik nicht. Jedes System fällt irgendwann aus, und damit werden Sie leben müssen.",
      "Das höre ich nicht gern, aber reden Sie weiter.",
      "Wahr, aber jetzt verteidigt sie sich, statt nachzudenken."
     ],
     [
      "Gut, ich schreibe null Stunden und null Daten auf und bestelle, was man dafür braucht.",
      "Schön. Moment, was kostet das? Wie viele Nullen hat diese Zahl?",
      "Du hast die teuerste Lösung geplant, die es gibt, ohne zu fragen."
     ]
    ]
   ],
   [
    "Sagen wir, das System ist ausgefallen. Was müssen Sie von mir wissen?",
    [
     [
      "Zwei Dinge: Nach wie vielen Stunden wird es wirklich schlimm, und wie viele Stunden Bestellungen könnte man von Hand nachtippen?",
      "Höchstens vier Stunden. Und eine Stunde Bestellungen, das schaffen wir mit den Papierzetteln.",
      "RTO und RPO, und sie hat keine einzige Abkürzung gehört."
     ],
     [
      "Ich brauche Ihre RTO und RPO, dann kann ich sie mit unserer MTTR und der MTBF der Geräte vergleichen.",
      "Ich brauche einen Dolmetscher. Können Sie das auf Deutsch sagen?",
      "Die richtigen Fragen, in einer Sprache, die nur du sprichst."
     ],
     [
      "Eigentlich nichts. Wir haben jede Nacht eine Sicherung, im schlimmsten Fall ist also nur ein Tag Bestellungen weg.",
      "Ein TAG? Das sind sechshundert Bestellungen!",
      "Jetzt weiß sie, dass du etwas entschieden hast, was sie zu entscheiden hatte."
     ]
    ]
   ],
   [
    "Vier Stunden und eine Stunde Daten. Schaffen wir das heute?",
    [
     [
      "Heute nicht. Die Sicherung läuft einmal pro Nacht, und wir haben es nie geübt. Ich bringe Ihnen am Freitag zwei Lösungen mit Preisen.",
      "Das ist ehrlich. Freitag, zehn Uhr. Und planen Sie diese Übung, da will ich auch dabei sein.",
      "Ein ehrliches Nein, ein Datum, und sie wird zur Verbündeten."
     ],
     [
      "Wahrscheinlich ja. Die Geräte sind ziemlich neu, und mein Kollege kennt das System sehr gut, da würde ich mir keine Sorgen machen.",
      "Wahrscheinlich. Dann sage ich den Kunden auch wahrscheinlich.",
      "Hoffnung ist kein Plan, und dieses Wort wird sie sich merken."
     ],
     [
      "Nein. Ich sage seit zwei Jahren, dass wir mehr Geld brauchen, und niemand hat auf mich gehört.",
      "Dann wird es höchste Zeit. Schreiben Sie es mir auf, ohne die letzte Hälfte des Satzes.",
      "Du hast recht, und recht zu haben hilft hier nicht."
     ]
    ]
   ]
  ],
  "after": "Die beiden Zahlen gehören der Firma, nicht dir. Du bringst den Preis für jede Antwort mit, und die Firma wählt."
 },
 "n5-check": {
  "title": "Wissenstest: am Laufen halten",
  "q": [
   [
    "Jemand muss wissen, welche Netzwerke und Router es gibt, nicht wo die Kabel liegen. Welches Diagramm?",
    [
     "Das logische",
     "Das physische",
     "Das Rack-Diagramm",
     "Der Kabelplan"
    ],
    "Logisch ist die Sicht des Pakets."
   ],
   [
    "Was bedeutet End of Support für einen Switch?",
    [
     "Keine Patches mehr, auch nicht für schwere Lücken",
     "Kein Verkauf mehr, aber Patches erscheinen noch",
     "Das Gerät schaltet sich an dem Tag selbst ab",
     "Die Garantie wird um ein Jahr verlängert"
    ],
    "End of Life kommt zuerst: Es wird nicht mehr verkauft."
   ],
   [
    "Was zeigt eine WLAN-Heatmap?",
    [
     "Wie gut das Signal das Stockwerk abdeckt",
     "Wie warm die Access Points werden",
     "Wie viele Leute in jedem Raum sitzen",
     "Wie alt die Access Points sind"
    ],
    "Ein Grundriss in Farben."
   ],
   [
    "Die laufende Konfiguration weicht von der Golden Configuration ab. Was ist der BESTE nächste Schritt?",
    [
     "Herausfinden, wer sie geändert hat und warum",
     "Sie sofort überschreiben, ohne zu fragen",
     "Die laufende zur Golden Configuration machen",
     "Das Gerät sicherheitshalber neu starten"
    ],
    "Vielleicht gab es einen guten Grund. Dann braucht die Golden Configuration eine Aktualisierung."
   ],
   [
    "Ein Switch wird verkauft. Was muss geschehen, bevor er das Gebäude verlässt?",
    [
     "Seine Konfiguration wird gelöscht",
     "Seine Firmware wird zurückgesetzt",
     "Seine Garantie wird verlängert",
     "Seine Ports bekommen neue Namen"
    ],
    "Sie enthält Kennwörter, Namen und den Plan deines Netzwerks."
   ],
   [
    "Wo schlägst du nach, welche Adresse noch frei ist?",
    [
     "Im IPAM",
     "Im SLA",
     "In der MIB",
     "Im MDF"
    ],
    "IP Address Management."
   ],
   [
    "Es gibt keine Dokumentation. Wie findest du heraus, welche Geräte mit einem Switch verbunden sind?",
    [
     "show lldp neighbors",
     "show running-config",
     "show power inline",
     "show logging"
    ],
    "Die Nachbarn stellen sich selbst vor."
   ],
   [
    "Warum solltest du SNMPv3 statt v2c benutzen?",
    [
     "Es authentifiziert und verschlüsselt",
     "Es kann mehr Werte auf einmal lesen",
     "Es funktioniert ganz ohne Manager",
     "Es braucht keine MIB mehr"
    ],
    "Bei v2c reist der Community-String im Klartext."
   ],
   [
    "Ein Gerät meldet von selbst, dass ein Netzteil ausgefallen ist. Was ist das?",
    [
     "Ein Trap",
     "Eine Abfrage",
     "Eine Baseline",
     "Ein Flow"
    ],
    "Port 162."
   ],
   [
    "Wer hat letzte Nacht die Internetleitung gefüllt? Welche Quelle beantwortet das mit dem GERINGSTEN Aufwand?",
    [
     "Flow-Daten",
     "Ein Paketmitschnitt",
     "Die MIB",
     "Ein Rack-Diagramm"
    ],
    "Du willst die Telefonrechnung, nicht die Aufnahme."
   ],
   [
    "Du willst auf einem Switch den Verkehr zwischen zwei anderen Geräten mitschneiden. Was brauchst du?",
    [
     "Port Mirroring",
     "Ein Voice-VLAN",
     "Ein zweites Gateway",
     "Jumbo Frames"
    ],
    "Sonst schickt dir der Switch nichts, was nicht für dich ist."
   ],
   [
    "Welche Syslog-Meldung ist die schwerwiegendste?",
    [
     "Schweregrad 1",
     "Schweregrad 3",
     "Schweregrad 5",
     "Schweregrad 7"
    ],
    "Eine kleine Zahl ist schlimm."
   ],
   [
    "Die Leitung ist zu 70 Prozent voll. Ist das viel?",
    [
     "Das kann dir nur eine Baseline sagen",
     "Ja, über 50 ist ein Notfall",
     "Nein, unter 90 ist immer normal",
     "Das kann dir nur das SLA sagen"
    ],
    "Ohne das Normale bedeutet keine Zahl etwas."
   ],
   [
    "Die Firma kann höchstens eine Stunde Daten verlieren. Wie heißt dieser Wert?",
    [
     "RPO",
     "RTO",
     "MTTR",
     "MTBF"
    ],
    "Der Zeitpunkt, zu dem du zurückkehren kannst."
   ],
   [
    "In einem zweiten Gebäude stehen Geräte bereit, aber die neuesten Daten müssen erst dorthin gebracht werden. Was ist das?",
    [
     "Eine Warm Site",
     "Eine Cold Site",
     "Eine Hot Site",
     "Eine Cloud Site"
    ],
    "Stunden, nicht Minuten und nicht Wochen."
   ],
   [
    "Zwei Firewalls arbeiten Aktiv-Aktiv. Worauf musst du achten?",
    [
     "Keine darf mehr als halb voll sein",
     "Beide müssen dieselbe MAC-Adresse haben",
     "Eine von ihnen muss nachts abgeschaltet werden",
     "Nur eine darf die Konfiguration haben"
    ],
    "Stirbt eine, muss die andere alles tragen."
   ],
   [
    "Das Team spricht am Tisch eine Katastrophe durch, ohne ein Gerät anzufassen. Was ist das?",
    [
     "Eine Tabletop-Übung",
     "Ein Validierungstest",
     "Eine WLAN-Ausmessung",
     "Ein Änderungsantrag"
    ],
    "Ein Validierungstest schaltet wirklich um."
   ],
   [
    "Wie kopierst du jede Nacht die Konfiguration von 50 Switches?",
    [
     "Mit einem Skript in einer geplanten Aufgabe",
     "Mit einem Foto von jedem Bildschirm",
     "Mit einem USB-Stick pro Switch",
     "Mit der Webseite jedes Switches"
    ],
    "Was ein Computer nachts tun kann, sollte kein Mensch tagsüber tun."
   ]
  ]
 }
};
