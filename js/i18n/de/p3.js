/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter p3, de. The fields are explained at fill() in js/i18n.js.
export default {
 "p-expired": {
  "from": [
   "Alle",
   "Seit 08:00"
  ],
  "title": "Gültig bis gestern",
  "body": "Kunden, das Lager und der Chef melden alle dasselbe: Das Portal zeigt eine rote Seite, „Ihre Verbindung ist nicht privat“. Einige klicken sie weg. Einige tippen auf der roten Seite ihr Kennwort ein. Niemand hat etwas geändert, und genau das ist das Problem.\n\nDas Portal läuft auf `WEB01`. Die Firma hat eine eigene Zertifizierungsstelle, und die Vorlage für Webserver heißt `WebServer`.",
  "key": "Erneuert heißt nicht in Gebrauch. Und das Datum gehört in die Überwachung.",
  "expect": [
   [
    "Das Portal öffnet sich auf den Computern der Benutzer ohne Warnung.",
    "Die Browser lehnen die Verbindung zum Portal noch immer ab."
   ],
   [
    "Das benutzte Zertifikat gehört zum Portal und ist Monate lang gültig.",
    "Die Site benutzt kein Zertifikat für `portal.harborpine.example`, das noch einige Monate gültig ist."
   ],
   [
    "Es stammt von der Stelle, der die Computer vertrauen.",
    "Der Server hat das Zertifikat selbst unterschrieben. Für die Browser der Kunden ist das nur eine weitere Warnung."
   ]
  ],
  "direction": "Es sind zwei Schritte: ein neues Zertifikat holen und der Website sagen, dass sie es benutzen soll.",
  "debrief": "Ein Zertifikat kündigt sein Ende ein Jahr vorher an, auf die Sekunde genau, und überrascht trotzdem alle. Administratoren erzählen sich solche Geschichten dutzendweise, und die Handlung ist immer dieselbe: Die Erneuerung war niemandes Aufgabe.\n\nDie Reparatur sind zwei Zeilen. Die eigentliche Arbeit ist die dritte: eine Prüfung an jedem Morgen, die alles meldet, was weniger als 30 Tage hat."
 },
 "p-twoaddresses": {
  "from": [
   "Daniel Okafor, Finanzen",
   "Telefon, 10:05"
  ],
  "title": "Jedes zweite Mal",
  "body": "„Das gemeinsame Laufwerk geht, und dann geht es nicht, und dann geht es wieder. Sofia hat das auch, aber nie gleichzeitig mit mir. Wenn ich lange genug warte, kommt es zurück.“\n\nDer Server `FS01` ist gesund und läuft seit drei Tagen. Im Frühjahr ist er auf neue Hardware umgezogen. Seitdem ist seine einzige Adresse `10.20.0.20`. Daniel sitzt an `WS-021` und erreicht ihn im Moment nicht.",
  "key": "„Manchmal“ ist eine Liste mit einem falschen Eintrag.",
  "expect": [
   [
    "Der Name `FS01` führt nur zu der Maschine, die es gibt.",
    "DNS gibt für `FS01` noch immer eine falsche Antwort oder gar keine."
   ],
   [
    "Daniels Computer erreicht den Server **jetzt**.",
    "`WS-021` erinnert sich noch an die falsche Adresse."
   ],
   [
    "Die anderen Namen des Servers gehen noch.",
    "Der Alias `files` führt nicht mehr zum Server."
   ]
  ],
  "direction": "Ein Problem, das kommt und geht, hat oft zwei Antworten auf eine Frage. Frag das DNS.",
  "debrief": "Zwei Einträge für einen Namen sind kein Fehler. DNS gibt sie absichtlich abwechselnd heraus, und das ist nützlich, wenn beide Adressen funktionieren. Hier gehörte eine zu einer Netzwerkkarte, die seit Mai im Recycling liegt. Die Hälfte der Fragen bekam eine falsche Antwort, und jeder Computer merkte sich seine Antwort zwanzig Minuten lang. So entsteht „manchmal“."
 },
 "p-forwarder": {
  "from": [
   "Alle in der Zentrale und in der Filiale",
   "Seit 07:30"
  ],
  "title": "Die Welt ist weg",
  "body": "„Das Internet ist ausgefallen.“ Das Portal geht, die Laufwerke gehen, Drucken geht. Keine Webseite außerhalb der Firma öffnet sich. Der Provider sagt, die Leitung sei einwandfrei. Etwas später erwähnt er noch, dass er „gestern Nacht ein paar alte Systeme abgeschaltet hat, dazu gab es im August eine E-Mail“.\n\nEin Kollege schlägt vor, auf allen Computern `8.8.8.8` einzutragen. Diesen Satz hast du schon einmal gehört.",
  "key": "Zahlen gehen und Namen nicht: Frag die Weiterleitung.",
  "expect": [
   [
    "Die Computer an beiden Standorten können Namen im Internet auflösen.",
    "Namen im Internet werden noch immer nicht aufgelöst."
   ],
   [
    "Die Reparatur sitzt an einer Stelle. Die Computer wurden nicht geändert.",
    "Mindestens ein Computer fragt jetzt einen fremden DNS-Server."
   ],
   [
    "Fällt einer der Server draußen aus, gibt es einen zweiten.",
    "Es gibt nur eine funktionierende Weiterleitung. Bis zum nächsten Ausfall fehlt nur ein Brief im August."
   ],
   [
    "Interne Namen gehen noch.",
    "Interne Namen gehen nicht mehr."
   ]
  ],
  "direction": "Ist es die Leitung, oder sind es die Namen? Erreiche etwas draußen über seine Zahl, dann weißt du es. Frag danach, wer für die Namen antwortet, die unsere eigenen Server nicht kennen.",
  "debrief": "Die internen DNS-Server kennen die Firma und geben alles andere an eine **Weiterleitung** ab. Der Provider hatte genau diese eine Maschine abgeschaltet. Für die Benutzer ist das dasselbe wie „das Internet ist ausgefallen“.\n\nEin öffentlicher Server auf jedem Computer hätte die Webseiten zurückgebracht und die Domäne zerstört. Die richtige Stelle war eine Zeile auf dem DNS-Server."
 },
 "p-rogue": {
  "from": [
   "Tomas Weber, Filiale 2",
   "Telefon, 07:40"
  ],
  "title": "Jemand hat ein Geschenk mitgebracht",
  "body": "„Hier geht nichts. Kein Portal, keine Etiketten, keine Laufwerke. Zwei von uns können Webseiten öffnen, und das ist alles.“ Du bittest ihn, dir `ipconfig /all` vorzulesen: Adresse `192.168.1.127`, Gateway `192.168.1.1`, DHCP-Server `192.168.1.1`. Euer Netz in der Filiale ist `10.22.10.0`.\n\nDu fragst, ob jemand etwas eingesteckt hat. Eine Pause. „Lucias Sohn hat uns einen alten WLAN-Router geschenkt. Für die Telefone. Er ist **irgendwo** unter den Schreibtischen.“ Der Switch in der Filiale ist `SW-BR2`, und du meldest dich dort als `netadmin` an.",
  "key": "Falscher Adressbereich: Frag, wer sie vergeben hat, und frag dann den Switch, wo er wohnt.",
  "expect": [
   [
    "Der fremde Router ist vom Netzwerk getrennt.",
    "Der fremde Router hängt noch am Netz der Computer."
   ],
   [
    "Beide Computer in der Filiale haben wieder eine Adresse der Firma.",
    "Mindestens ein Computer hat noch eine Adresse vom falschen Server."
   ],
   [
    "Alles andere am Switch ist noch verbunden.",
    "Du hast auch einen Port abgeschaltet, den die Filiale braucht."
   ],
   [
    "Die Änderung übersteht einen Stromausfall.",
    "Die Konfiguration des Switches wurde nicht gespeichert."
   ]
  ],
  "direction": "Du kannst nicht unter die Schreibtische sehen, aber der Switch kann es. Welcher Port ist in Gebrauch und hat keinen Namen?",
  "debrief": "Ein Heimrouter tut, wofür er gebaut ist: Er verteilt Adressen an alle, die fragen, und er antwortet schneller als euer Server, der zwei Stunden entfernt steht. Administratoren erzählen diese Geschichte, seit es billige Router gibt.\n\nDie Adresse des falschen Servers verrät ihn, und der Switch kennt den Port. Bessere Switches können es verhindern: Mit **DHCP-Snooping** darf nur der Port des echten Servers antworten."
 },
 "p-iislogs": {
  "from": [
   "Überwachung",
   "Alarm, 06:45"
  ],
  "title": "Zwei Jahre Besucher",
  "body": "„`WEB01`: Laufwerk C: hat noch 1,1 GB von 126 GB.“ Das Portal antwortet noch. Bei der jetzigen Geschwindigkeit tut es das noch ungefähr einen Tag.\n\nDen Ordner findest du schnell: `C:\\inetpub\\logs\\LogFiles`, wo der Webserver jeden Besucher aufschreibt und wo nie jemand aufgeräumt hat. Der Datenschutzbeauftragte hat dafür eine Regel: Besucherprotokolle werden **30 Tage** aufbewahrt, weder kürzer noch länger.",
  "key": "Einmal aufräumen ist eine Reparatur. Von selbst aufräumen ist eine Lösung.",
  "expect": [
   [
    "Es ist wieder Platz: Auf `WEB01` sind mindestens 40 GB frei.",
    "Laufwerk C: von `WEB01` ist noch fast voll."
   ],
   [
    "Die Protokolle der letzten 30 Tage sind vollständig.",
    "Es fehlen Protokolle aus den letzten 30 Tagen. Die Regel sagt, dass sie aufbewahrt werden müssen."
   ],
   [
    "Ältere Protokolle sind weg.",
    "Es gibt noch Protokolle, die älter als 30 Tage sind."
   ],
   [
    "Es passiert nicht wieder: Ab jetzt erledigt das eine geplante Aufgabe auf dem Server.",
    "Auf `WEB01` kümmert sich keine geplante Aufgabe um die Protokolle. In zwei Jahren macht das wieder jemand von Hand."
   ],
   [
    "Das Portal wurde nicht unterbrochen.",
    "Das Portal antwortet nicht, oder der Server wurde neu gestartet."
   ]
  ],
  "direction": "Filtere nach dem Datum und sieh mit `-WhatIf` nach, bevor du löschst. Dieselbe Zeile ist dann der Inhalt der geplanten Aufgabe.",
  "debrief": "IIS schreibt eine Datei pro Tag und löscht nie eine. Microsofts eigene Seite dazu warnt, dass die Protokolle ein ganzes Laufwerk füllen können, und schlägt genau das vor, was du getan hast: ein Skript, gestartet von einer geplanten Aufgabe.\n\nZwei Dinge haben es professionell gemacht. Die Regel mit den 30 Tagen kam zuerst, und `-WhatIf` kam vor dem Löschen."
 },
 "p-svcpass": {
  "from": [
   "Lager",
   "Telefon, 08:15"
  ],
  "title": "Neues Kennwort, alter Dienst",
  "body": "„Das Portal zeigt die Sendungen von gestern. Seit Mitternacht ist nichts Neues gekommen.“ Die Daten transportiert der Dienst `ShipSync` auf `FS01`. Er lief, bis der Server in dieser Nacht für die Updates neu gestartet wurde.\n\nIm Änderungskalender findest du eine Zeile von gestern Abend: „21:10, Kennwort von `svc-shipsync` planmäßig gewechselt. Neu: `Mooring-Static-7192!` (im Tresor).“ Es gibt keine Zeile, die sagt, wer es dem Dienst mitteilt.",
  "key": "Fehler 1069: Der Dienst erinnert sich an ein altes Kennwort.",
  "expect": [
   [
    "`ShipSync` läuft.",
    "Der Dienst läuft nicht."
   ],
   [
    "Er läuft weiterhin mit seinem eigenen Konto.",
    "Der Dienst läuft jetzt mit einem anderen Konto und mit Rechten, die niemand genehmigt hat."
   ],
   [
    "Das Kennwort in Active Directory ist das aus dem Tresor.",
    "Du hast das Kennwort des Kontos zurückgesetzt. Jetzt stimmt auch der Tresor nicht mehr."
   ],
   [
    "Er startet nach dem nächsten Neustart von selbst.",
    "Der Dienst startet nicht von selbst."
   ]
  ],
  "direction": "Das Ereignisprotokoll sagt, was dem Dienst fehlte. Ein Dienst behält eine eigene Kopie des Kennworts.",
  "debrief": "Ein Dienst speichert das Kennwort seines Kontos. Ändert sich das Kennwort in Active Directory, merkt der laufende Dienst nichts, denn er ist schon angemeldet. Dann kommt ein harmloser Neustart, manchmal Wochen später, und alle geben dem Update die Schuld.\n\nDie verlockende Reparatur ist `LocalSystem`. Sie wirkt sofort und gibt einem kleinen Programm volle Macht über den Server. Die dauerhafte Antwort ist ein **gruppenverwaltetes Dienstkonto**, dessen Kennwort Windows selbst ändert, überall zugleich."
 },
 "p-backup": {
  "from": [
   "Du selbst",
   "Ruhiger Montag, 09:30"
  ],
  "title": "Dreiundzwanzig Nächte",
  "body": "Niemand hat sich beschwert. Es ist ein ruhiger Morgen, also siehst du dir die Sicherung von `FS01` an, weil du dir versprochen hast, das einmal im Monat zu tun. Laufwerk `D:` wird jede Nacht um 22:00 von einer geplanten Aufgabe nach `E:` gesichert.\n\nDie neueste Sicherung ist mehr als drei Wochen alt. Du liest das Datum zweimal. Die Firma behält **mindestens die fünf neuesten** Versionen und darf ältere löschen.",
  "key": "Eine Sicherung ist nur so gut wie das letzte Mal, als jemand sie geprüft hat.",
  "expect": [
   [
    "Es gibt eine Sicherung von Laufwerk `D:` von heute.",
    "Es gibt keine neue Sicherung von Laufwerk `D:`."
   ],
   [
    "Mindestens fünf ältere Versionen sind noch da.",
    "Du hast mehr Versionen gelöscht, als die Regel erlaubt."
   ],
   [
    "Für die kommenden Nächte ist Platz.",
    "Auf `E:` ist nicht einmal Platz für zwei weitere Nächte."
   ],
   [
    "Die Daten selbst wurden nicht angefasst.",
    "Mit den Dateien auf `D:` ist etwas passiert, oder der Server wurde neu gestartet."
   ]
  ],
  "direction": "Warum ist sie fehlgeschlagen? Die geplante Aufgabe hat ein letztes Ergebnis, das Ereignisprotokoll hat einen Grund, und das Ziel hat eine Größe.",
  "debrief": "Die Aufgabe lief jede Nacht, pünktlich, 23 Nächte lang. Sie schlug auch jede Nacht fehl und schrieb es dorthin, wo niemand hinsieht. Wäre der Server am Sonntag gestorben, hätte die Firma es am Montag erfahren.\n\nEine Sicherung braucht jemanden, der sie prüft, oder besser: eine Nachricht, wenn sie **nicht** gelungen ist. Und ab und zu eine Wiederherstellung, denn eine Sicherung, die nie wiederhergestellt wurde, ist eine Hoffnung."
 },
 "p-public": {
  "from": [
   "Überwachung",
   "Alarm, 02:10"
  ],
  "title": "Ein Fremder im eigenen Haus",
  "body": "„`DC02` antwortet nicht.“ Er wurde um zwei Uhr für die Updates neu gestartet. Und doch lebt er: Die Domäne arbeitet, und Computer bekommen Namen von ihm. Er antwortet nicht auf einen Ping, die Freigabe `SYSVOL` ist unerreichbar, und PowerShell-Remoting endet mit einer Zeitüberschreitung.\n\n`DC02` ist eine virtuelle Maschine auf `HV01`. PowerShell kommt vom Host direkt in eine Maschine, ganz ohne Netzwerk: `Invoke-Command -VMName`.",
  "key": "Halb lebendig nach einem Neustart: Sieh dir die Netzwerkkategorie an. Hinein geht es über den Host.",
  "expect": [
   [
    "`DC02` weiß wieder, dass er in der Domäne ist.",
    "Das Netzwerk von `DC02` hat noch die falsche Kategorie."
   ],
   [
    "Er ist aus dem Netzwerk erreichbar: Remoting und Dateifreigaben.",
    "`DC02` ist noch immer nicht ganz erreichbar."
   ],
   [
    "Seine Firewall ist an, in allen drei Profilen.",
    "Die Firewall eines Domänencontrollers ist abgeschaltet."
   ],
   [
    "Es wurden keine Regeln für öffentliche Netzwerke geöffnet.",
    "Eine Firewallregel wurde weiter geöffnet als vorher. Das Problem war die falsche Kategorie und nicht die Regel."
   ]
  ],
  "direction": "Einige Ports antworten, andere schweigen. Eine Firewall hat drei Sätze von Regeln, und welcher gilt, hängt davon ab, was die Maschine von ihrem Netzwerk hält.",
  "debrief": "Beim Start fragt Windows, welches Netzwerk das ist. Antwortet die Domäne nicht rechtzeitig, entscheidet es sich für `Public`, das Profil für Flughäfen, und schließt fast alles. Domänencontroller tun sich das selbst an, weil sie auf eine Domäne warten, die sie erst bereitstellen müssen. Administratoren berichten seit Jahren davon, mit genau dieser Reparatur: den Netzwerkadapter neu starten, dann sieht Windows noch einmal hin.\n\nSpannend war der Weg hinein. Wenn das Netzwerk das Problem ist, brauchst du eine Tür, die es nicht benutzt: die Konsole, die Verwaltungskarte oder PowerShell Direct vom Host."
 },
 "p-diskoffline": {
  "from": [
   "Finanzen, Vertrieb und das Lager",
   "Seit 07:00"
  ],
  "title": "Laufwerk D: gibt es nicht",
  "body": "„Alle unsere Ordner sind weg.“ Der Speicher ist in der Nacht in einen neuen Schrank umgezogen, und danach wurde `FS01` neu gestartet. Der Kollege vom Speicherteam sagt, auf seiner Seite sei alles grün. Auf dem Server gibt es kein Laufwerk `D:`.\n\nAuf diesem Datenträger liegen zehn Jahre Arbeit. Ein Auszubildender hat eine Anleitung mit dem Titel „Einen neuen Datenträger initialisieren und formatieren“ geöffnet. Du bittest ihn freundlich, sie zu schließen.",
  "key": "Laufwerk fehlt: Sieh zuerst den Datenträger an. Offline ist nicht leer.",
  "expect": [
   [
    "Laufwerk `D:` ist zurück, mit allem darauf.",
    "Laufwerk `D:` fehlt, oder es ist leer."
   ],
   [
    "Die Benutzer können ihre Ordner wieder öffnen.",
    "Die Freigaben sind von den Computern aus nicht erreichbar."
   ]
  ],
  "direction": "Sieh dir die Datenträger an und nicht nur die Laufwerke. Eine Spalte sagt, was nicht stimmt. Ändere das und sonst nichts.",
  "debrief": "Nach dem Umzug sah Windows einen gemeinsam nutzbaren Datenträger, den es nicht erkannte, und ließ ihn absichtlich **offline**, damit nicht zwei Server auf denselben Datenträger schreiben. Die Daten waren nie in Gefahr. Mit dem nächsten Klick auf *Initialisieren* wären sie es gewesen.\n\n`Get-Disk` zeigt, was da ist, und `Get-Volume` nur, was einen Buchstaben hat. Fehlt ein Laufwerk, fang ein Stockwerk tiefer an."
 },
 "p-checkpoints": {
  "from": [
   "Überwachung",
   "Alarm, 08:05"
  ],
  "title": "Lesezeichen vom letzten Frühjahr",
  "body": "„`HV01`: Laufwerk D: hat noch 35 GB von 4 TB.“ Auf diesem Laufwerk leben alle virtuellen Maschinen. Ist es voll, hält Hyper-V sie an, alle. Die virtuellen Festplatten selbst sind kaum gewachsen.\n\nMara ruft aus dem Zug an: „Bitte lass den Prüfpunkt von letzter Nacht in Ruhe. Vielleicht müssen wir noch zurück zu Portal 5.1. Die anderen? Von anderen weiß ich nichts.“",
  "key": "Entfernen führt zusammen, Wiederherstellen vergisst. Und ein Prüfpunkt bekommt ein Datum im Kalender.",
  "expect": [
   [
    "Es ist wieder Platz: mindestens 1 TB.",
    "Laufwerk D: von `HV01` ist noch fast voll."
   ],
   [
    "Den Prüfpunkt von letzter Nacht gibt es noch.",
    "Der Weg zurück zu Portal 5.1 ist weg."
   ],
   [
    "Keine Maschine wurde in die Vergangenheit geschickt.",
    "Ein Prüfpunkt wurde wiederhergestellt. Die Maschine hat jetzt Monate von Arbeit vergessen."
   ],
   [
    "Alle produktiven Maschinen laufen.",
    "Mindestens eine virtuelle Maschine ist aus."
   ]
  ],
  "direction": "Liste die Prüfpunkte aller Maschinen mit ihren Daten auf. Entfernen und wiederherstellen sind hier zwei sehr verschiedene Wörter.",
  "debrief": "Ein Prüfpunkt friert die Festplatte einer Maschine ein, und von da an geht jede Änderung in eine zweite Datei. Nach acht Monaten ist diese Datei größer als das Original. Einen Prüfpunkt zu **entfernen** verliert nichts: Hyper-V führt die Änderungen in die Festplatte zusammen. Ihn **wiederherzustellen** wirft alles weg, was seitdem geschah. Die beiden Befehle stehen in jedem Menü nebeneinander.\n\nLösch die `.avhdx`-Dateien nie von Hand. Sie sind keine Reste, sie sind die Maschine."
 },
 "p-gpo": {
  "from": [
   "Die ganze Firma",
   "Ab 08:30, jede Minute mehr"
  ],
  "title": "Eine Ebene zu hoch",
  "body": "„Mein Desktop ist weg. Ich sehe nur das Portal, und ich kann es nicht schließen.“ Erst zwei Anrufe, dann zehn. Es breitet sich im Gebäude aus wie eine Erkältung.\n\nUm 08:20 hat dein Kollege eine neue Richtlinie namens *Kiosk Mode* in Betrieb genommen. Sie ist für die zwei Terminals in der Eingangshalle gedacht, deren Computer in der Einheit `OU=Kiosks,OU=Workstations,DC=harborpine,DC=example` stehen werden. Er sagt: „Ich habe sie verknüpft. Sie funktioniert richtig gut!“",
  "key": "Die Verknüpfung entfernen, nicht die Richtlinie. Dann die Aktualisierung anstoßen.",
  "expect": [
   [
    "Die Richtlinie gilt nicht mehr für die ganze Firma.",
    "Die Richtlinie ist noch an einer Stelle verknüpft, an der gewöhnliche Computer stehen."
   ],
   [
    "Sie ist dort verknüpft, wo sie hingehört, und existiert noch.",
    "Die Terminals in der Eingangshalle bekommen ihre Richtlinie nicht, oder sie wurde gelöscht."
   ],
   [
    "Die anderen Richtlinien sind, wie sie waren.",
    "Du hast auch eine Richtlinie geändert, die nichts damit zu tun hat."
   ],
   [
    "`WS-021`, `WS-033` und `WS-047` haben ihren Desktop **jetzt** zurück und nicht in zwei Stunden.",
    "Auf mindestens einem Computer in der Zentrale gilt noch der alte Zustand."
   ]
  ],
  "direction": "Die Richtlinie ist richtig, und ihr Platz ist falsch. Warte danach nicht, bis die Computer es merken.",
  "debrief": "Er hatte sie an der Wurzel der Domäne verknüpft, eine Ebene über allem. Eine Richtlinie fließt nach unten wie Wasser. Die Verknüpfung ist ein eigenes Objekt, also kannst du sie entfernen, ohne die Richtlinie zu verlieren.\n\nDie zweite Hälfte war Tempo: Computer fragen etwa alle 90 Minuten nach Änderungen. Für einen Fehler, der jeden Bildschirm der Firma bedeckt, ist das zu lange. Und beim nächsten Mal: erst ein Testcomputer, dann der Rest."
 },
 "p-taskpath": {
  "from": [
   "Der IT-Leiter",
   "E-Mail, 08:20"
  ],
  "title": "Der Bericht, der nicht mehr kam",
  "body": "„Ich bekam früher jeden Morgen eine Tabelle mit dem freien Platz unserer Server. Seit Donnerstag kommt nichts. Ist alles in Ordnung, oder ist das Ding kaputt, das mir sagt, ob alles in Ordnung ist?“\n\nDer Auftrag läuft auf `ADM01` als geplante Aufgabe `Daily Server Report` und schreibt `C:\\Reports\\server-report.csv`. Am Donnerstag hat Mara den Ordner mit den Skripten aufgeräumt.",
  "key": "Prüfe die Aufgabe, nicht das Skript. Null ist die einzige gute Zahl.",
  "expect": [
   [
    "Die Aufgabe startet das Skript dort, wo es jetzt liegt.",
    "Die geplante Aufgabe zeigt noch auf eine Datei, die es nicht gibt."
   ],
   [
    "Der Bericht von heute ist da, mit allen drei Servern.",
    "Es gibt keinen Bericht für heute, oder ein Server fehlt darin."
   ],
   [
    "Die Aufgabe selbst ist einmal erfolgreich gelaufen, nicht nur das Skript.",
    "Du hast die Aufgabe nicht laufen sehen. Morgen um sechs ist niemand da, der nachsieht."
   ],
   [
    "Sie läuft weiterhin täglich um sechs.",
    "Der Zeitplan der Aufgabe hat sich geändert."
   ]
  ],
  "direction": "Frag die Aufgabe nach ihrem letzten Ergebnis und danach, was sie startet. Vergleiche das dann mit dem Ordner.",
  "debrief": "Das Skript war gesund, die Aufgabe war gesund, und der Pfad zwischen ihnen war es nicht. Geplante Aufgaben beschweren sich nicht. Sie schreiben eine Zahl in ein Feld namens `LastTaskResult`, und alles außer 0 ist ein Hilferuf mit sehr leiser Stimme.\n\nEs genügt nicht, das Skript von Hand zu starten. Du bist als du selbst angemeldet, und die Aufgabe läuft als jemand anders, ohne Fenster, aus einem anderen Ordner. Starte die **Aufgabe** und sieh dir das Ergebnis an."
 },
 "p-doublelock": {
  "from": [
   "Die Vertriebsleitung",
   "Genehmigte Anfrage, 11:00"
  ],
  "title": "Das neue Regal",
  "body": "„Wir brauchen einen gemeinsamen Ordner, so wie die Finanzabteilung einen hat. Wir alle sollten dort Dateien ändern können. Die Finanzabteilung darf unsere Preisliste **lesen**, aber nicht ändern. Sonst soll sie niemand sehen. Und Emil Voss hat heute angefangen, er gehört zu uns.“\n\nDen Ordner `D:\\Shares\\Sales` gibt es auf `FS01` schon, mit den ersten Dateien darin. Die Freigabe soll `Sales` heißen. Bei Harborpine bekommen Gruppen Rechte und nie einzelne Personen.",
  "key": "Zwei Schlösser, nur Gruppen und ein Test mit jemandem, der nicht hinein darf.",
  "expect": [
   [
    "Alle im Vertrieb können Dateien ändern, Emil auch.",
    "Priya oder Emil kann in `\\\\FS01\\Sales` keine Dateien ändern."
   ],
   [
    "Die Finanzabteilung kann lesen und nur lesen.",
    "Die Finanzabteilung darf in der neuen Freigabe zu viel oder zu wenig."
   ],
   [
    "Sonst kommt niemand hinein.",
    "Leute aus anderen Abteilungen können die Preisliste lesen."
   ],
   [
    "Die Rechte gehören Gruppen.",
    "Eine einzelne Person wurde eingetragen. Wenn sie geht, erinnert sich niemand mehr daran."
   ]
  ],
  "direction": "Jede Freigabe hat zwei Schlösser, eines an der Freigabe und eines am Ordner. Das strengere gewinnt. Und Emil ist noch in keiner Gruppe.",
  "debrief": "Wer über das Netzwerk kommt, muss an beiden Schlössern vorbei: an den Berechtigungen der Freigabe und an denen des Ordners. Sagt eines von beiden nein, ist die Antwort nein. Oft ist man an der Freigabe großzügig und am Ordner genau. Du kannst auch an beiden genau sein, wie hier, aber dann muss jede Änderung zweimal gemacht werden.\n\nDen Rest hat die Gruppe erledigt. Wenn die nächste Verkäuferin anfängt, muss niemand den Server anfassen."
 },
 "p-scopefull": {
  "from": [
   "Sofia Brandt, Leiterin Finanzen",
   "Von ihrem Telefon, 08:10"
  ],
  "title": "Sechzig neue Telefone",
  "body": "„Mein Computer sagt *kein Internet*. Der meiner Kollegin geht. Wir sitzen nebeneinander, mit dem gleichen Kabel.“ Am Telefon liest sie dir ihre Adresse vor: `169.254.71.20`. Der Computer ist `WS-047`.\n\nAm Freitag wurden in der Zentrale sechzig neue Tischtelefone angeschlossen. Die Adressen dort kommen vom DHCP-Server `DC01`. Der Plan des Netzwerks liegt in `C:\\Reports\\ip-plan.txt`.",
  "key": "169.254: Sieh auf den Server und seinen Vorrat und nicht auf das Kabel.",
  "expect": [
   [
    "Sofia hat eine Adresse der Firma und kann arbeiten.",
    "`WS-047` hat noch keine Adresse vom DHCP-Server."
   ],
   [
    "Auch für die nächsten Wochen ist Platz: mindestens 50 freie Adressen.",
    "Der Bereich ist noch so klein, dass das nächste Gerät keine Adresse bekommt."
   ],
   [
    "Die festen Adressen werden nicht vergeben.",
    "Der Bereich reicht jetzt in die festen Adressen hinein. In ein paar Tagen haben eine Tür und ein Computer dieselbe."
   ]
  ],
  "direction": "Eine Adresse, die mit 169.254 beginnt, bedeutet: Ich habe gefragt, und niemand hat mir etwas gegeben. Frag den Server, wie viele er noch hat.",
  "debrief": "`169.254` ist die Adresse, die Windows sich selbst gibt, wenn es sonst niemand tut. Die Kollegin neben ihr hatte noch eine alte, und deshalb sah es aus wie das Problem eines einzigen Computers.\n\nDer Plan erlaubte Adressen bis .200, und jemand hatte vor langer Zeit nur einen Teil davon eingerichtet. Du hast benutzt, was geplant war, und nicht einfach alles, was frei war."
 },
 "p-twosites": {
  "from": [
   "Überwachung",
   "Alarm, 07:05"
  ],
  "title": "Wer steht da in der Tür?",
  "body": "„`https://portal.harborpine.example` zeigt nicht das Portal.“ Um drei Uhr morgens wurde `WEB01` nach den Updates neu gestartet. Seitdem sehen Besucher eine blaue Seite mit dem Wort *IIS* darauf.\n\nAuf demselben Server läuft die `Default Web Site` auf Port 80. Die Laderampe benutzt sie als Statusseite, also muss sie bleiben. Letzte Woche hat ein Kollege darauf „etwas mit HTTPS“ getestet.",
  "key": "Zwei Sites, ein Port: Entferne den Anspruch, nicht nur die Site.",
  "expect": [
   [
    "Kunden sehen wieder das Portal.",
    "Die Site `Portal` läuft nicht, oder sie antwortet nicht."
   ],
   [
    "Die Statusseite der Laderampe geht noch.",
    "Die Seite auf Port 80 antwortet nicht mehr."
   ],
   [
    "Nach dem nächsten Neustart gibt es kein Rennen um die Tür.",
    "Die `Default Web Site` beansprucht noch Port 443. Nach dem nächsten Neustart gewinnt, wer schneller ist."
   ]
  ],
  "direction": "Versuch, die Site zu starten, und lies die Antwort. Sieh dann nach, welche Site welche Tür hat.",
  "debrief": "Der Test war von letzter Woche, und er schadete nicht, weil das Portal schon in der Tür stand. Erst der Neustart gab beiden dieselbe Chance, und die falsche war schneller.\n\nViele Fehler sind schon tagelang da, wenn sie sich zeigen. Frag nach einem Neustart nicht nur, was das Update geändert hat, sondern auch, was jemand **vorher** geändert hatte."
 },
 "p-biggerdisk": {
  "from": [
   "Mara Lindqvist, IT",
   "Chat, 09:30"
  ],
  "title": "Der Datenträger wuchs, das Laufwerk nicht",
  "body": "„Laufwerk D: auf `FS01` ist wieder voll. Das Virtualisierungsteam hat die virtuelle Festplatte letzte Nacht verdoppelt und das Ticket geschlossen. Aber Windows zeigt immer noch 1 TB, und die Leute können nicht speichern. Kannst du es fertig machen? **Bitte unterbrich niemanden**, sie arbeiten alle darauf.“",
  "key": "Drei Schichten: Datenträger, Partition, Volume. Sieh nach, welche nicht gewachsen ist.",
  "expect": [
   [
    "Laufwerk D: hat die neue Größe, etwa 2 TB.",
    "Laufwerk D: ist noch so klein wie vorher."
   ],
   [
    "Es ist ein Laufwerk und nicht ein zweites daneben.",
    "Jetzt gibt es ein zweites Laufwerk. Die Benutzer speichern weiterhin auf dem vollen."
   ],
   [
    "Niemand wurde unterbrochen, und nichts fehlt.",
    "Der Server wurde neu gestartet, oder es fehlen Daten."
   ]
  ],
  "direction": "Datenträger, Partition, Volume: drei Schichten. Die erste ist schon gewachsen.",
  "debrief": "Der Datenträger ist das Grundstück, die Partition ist der Zaun, und das Volume ist der Garten darin. Das andere Team hatte Land dazugekauft. Niemand hatte den Zaun versetzt.\n\nVergrößern geht, während Leute arbeiten. Verkleinern ist eine andere Geschichte und braucht eine Sicherung und einen Abend. Und „Ticket geschlossen“ stimmt nur, wenn der, der gefragt hat, das Ergebnis sehen kann."
 },
 "p-nightfall": {
  "from": [
   "Nachtschicht, Filiale 2",
   "E-Mail, 06:10"
  ],
  "title": "Er fällt jede Nacht um",
  "body": "„Die Aufträge der Nacht fehlen wieder. Seit Donnerstag ist es jede Nacht dasselbe: Gegen halb drei bleibt es stehen, und um sechs muss jemand die IT anrufen.“\n\nDer Dienst `HarborGate` läuft auf `WEB01`. Der Lieferant kennt den Fehler: Im Januar kommt eine Korrektur. Bis dahin möchte niemand um halb drei aufstehen. Windows kann dabei helfen.",
  "key": "Automatisch neu starten und weiter nach der Ursache suchen.",
  "expect": [
   [
    "Der Dienst läuft jetzt.",
    "`HarborGate` läuft auf `WEB01` nicht."
   ],
   [
    "Fällt er um, startet Windows ihn von selbst wieder.",
    "Heute Nacht bleibt er wieder liegen. Ein Dienst kann Wiederherstellungsaktionen haben."
   ],
   [
    "Der Starttyp stimmt, und der Server wurde nicht neu gestartet.",
    "Der Dienst startet nicht von selbst, oder du hast den ganzen Server neu gestartet."
   ]
  ],
  "direction": "Sieh dir zuerst die Uhrzeiten im Protokoll an. Frag dann, was der Dienst heute tut, wenn er scheitert.",
  "debrief": "Das ist ein Verband und keine Heilung, und du kennst den Unterschied: Der Lieferant hat das Ticket, die Korrektur hat ein Datum, und bis dahin fehlt eine Minute statt vier Stunden.\n\nOhne das Ticket beim Lieferanten wäre das eine Falle. Dienste, die jede Nacht still neu starten, werden vergessen, bis der Neustart eines Tages nicht mehr hilft. Deshalb bleibt der Eintrag im Protokoll, und jemand liest ihn."
 },
 "p-sameaddress": {
  "from": [
   "Priya Nair, Vertrieb",
   "Chat, 10:40"
  ],
  "title": "Die Tür und der Computer",
  "body": "„Meine Verbindung bricht ab, dann kommt sie wieder. Alle paar Minuten. Und der Pförtner sagt, dass das Lagertor manchmal nicht aufgeht. Das hat nichts miteinander zu tun, oder?“\n\nIhr Computer ist `WS-033`. Die Liste der Geräte mit festen Adressen ist `C:\\Reports\\fixed-devices.txt`. Der DHCP-Server ist `DC01`.",
  "key": "Adresskonflikt: erst ausschließen, danach erneuern, und feste Geräte in den Plan eintragen.",
  "expect": [
   [
    "Priyas Computer hat eine andere Adresse, eine aus dem Bereich der Firma.",
    "`WS-033` hat noch die Adresse der Tür."
   ],
   [
    "Der DHCP-Server vergibt die Adresse der Tür nicht mehr.",
    "Der nächste Computer bekommt vielleicht wieder `10.20.10.33`."
   ],
   [
    "Sie bekommt ihre Adresse weiterhin automatisch.",
    "Du hast ihr eine feste Adresse gegeben. Genau so hat dieses Problem angefangen."
   ]
  ],
  "direction": "Ihr Computer hat aufgeschrieben, wer der andere ist. Schließ zuerst die Lücke auf dem Server und erneuere dann die Adresse.",
  "debrief": "Die Frage, ob zwei seltsame Dinge zusammengehören, ist die beste, die ein Benutzer stellen kann. Zwei Geräte mit derselben Adresse wechseln sich ab. Manchmal gewinnt der Computer, manchmal das Tor.\n\nDie Reihenfolge war wichtig. Erneuerst du zuerst, gibt der Server vielleicht dieselbe Adresse noch einmal heraus. Und den eigentlichen Fehler hat ein freundlicher Schlosser gemacht, der eine Adresse nahm, die frei aussah."
 },
 "p-rdpworld": {
  "from": [
   "Der Prüfer",
   "Feststellung 7, mittel"
  ],
  "title": "Remotedesktop für alle",
  "body": "„Die Server `FS01`, `WEB01` und `PRN01` nehmen Remotedesktop (Port 3389) von jedem Computer der Firma an. Ein einziges gestohlenes Kennwort im Lager genügt, um vor ihnen zu stehen.“\n\nRemotedesktop soll bleiben, aber nur für das Verwaltungsnetz `10.20.0.0/24`. Du arbeitest darin.",
  "key": "Erlauben genügt nicht. Wem erlauben? Teste von innen und von außen.",
  "expect": [
   [
    "Die Administratoren können sich weiterhin mit allen dreien verbinden.",
    "Du hast auch die Administratoren ausgesperrt: Von `ADM01` aus antwortet Port 3389 auf mindestens einem Server nicht mehr."
   ],
   [
    "Die Computer der Benutzer können es nicht, weder hier noch in der Filiale.",
    "Mindestens ein Server nimmt Remotedesktop noch von den Computern der Benutzer an."
   ],
   [
    "Dateien, Drucken und das Portal waren nicht betroffen.",
    "Etwas, das die Benutzer brauchen, ist jetzt blockiert, oder eine Firewall ist aus."
   ]
  ],
  "direction": "Die Regel gibt es schon. Sie sagt nur nicht, wer kommen darf.",
  "debrief": "Du brauchtest keine neue Regel und keine Sperrregel. Die vorhandene bekam nur eine zweite Bedingung: von wo. Das ist das am meisten unterschätzte Feld der Windows-Firewall.\n\nDu hast in beide Richtungen getestet: dass du noch hineinkommst und dass die anderen es nicht können. Ein Test, der nur eine der beiden ansieht, beweist nichts."
 },
 "p-logforgets": {
  "from": [
   "Der Vorfallbericht vom letzten Monat",
   "Empfehlung 3 von 9"
  ],
  "title": "Das Protokoll, das nur gestern kennt",
  "body": "„Als wir die Server fragten, wer sich am Dienstag angemeldet hatte, erinnerten sie sich nur an Donnerstag. Das Protokoll `Security` ist auf 20 MB begrenzt, und die ältesten Einträge werden überschrieben. Auf jedem Server sollte es **1 GB** sein.“\n\nEs geht um `DC01`, `DC02`, `FS01`, `WEB01` und `PRN01`. Was jetzt in den Protokollen steht, wird für die Untersuchung noch gebraucht.",
  "key": "Protokolle sind für den Tag, an dem du sie brauchst. Leg ihre Größe vor diesem Tag fest.",
  "expect": [
   [
    "Auf allen fünf Servern darf das Protokoll `Security` auf mindestens 1 GB wachsen.",
    "Auf mindestens einem Server ist das Protokoll `Security` noch klein."
   ],
   [
    "Die Grenze ist vernünftig. Ein Protokoll darf nicht den Datenträger füllen.",
    "Du hast dem Protokoll mehr als 8 GB erlaubt. Eines Tages nimmt es sie sich."
   ],
   [
    "Die vorhandenen Einträge wurden nicht gelöscht.",
    "Ein Protokoll wurde geleert. Die Untersuchung brauchte es."
   ]
  ],
  "direction": "Es gibt ein altes Werkzeug für Protokolle, das eine Einstellung lesen und setzen kann. Es zählt in Bytes.",
  "debrief": "Zwanzig Megabyte sind auf einem beschäftigten Domänencontroller in Stunden weg. Der Angriff geschah am Dienstag, jemand bemerkte ihn am Freitag, und das Gedächtnis des Servers begann am Donnerstag.\n\nEin Gigabyte pro Server kostet weniger als eine Minute des Beraters, der später danach fragt. In größeren Firmen werden die Protokolle außerdem an eine zentrale Stelle geschickt, denn ein Eindringling mit genügend Rechten kann sie vor Ort löschen."
 },
 "p-autostart": {
  "from": [
   "Lucia Santos, Filiale 2",
   "Telefon, 07:15"
  ],
  "title": "Einer ist nicht aufgewacht",
  "body": "„Kein Drucker geht, in der ganzen Filiale. Auf dem Flur meiner Cousine in der Zentrale auch nicht.“ In der Nacht gab es einen kurzen Stromausfall. Der Host `HV01` kam von selbst zurück und die meisten virtuellen Maschinen mit ihm.\n\n`TEST01` soll aus sein.",
  "key": "Repariere zweimal: einmal für heute und einmal für das nächste Mal.",
  "expect": [
   [
    "Der Druckserver läuft und ist erreichbar.",
    "`PRN01` ist nicht erreichbar."
   ],
   [
    "Nach dem nächsten Stromausfall kommt er von selbst zurück.",
    "Nach dem nächsten Stromausfall bleibt `PRN01` wieder aus."
   ],
   [
    "Die anderen Maschinen wurden in Ruhe gelassen.",
    "Du hast eine Maschine neu gestartet oder geändert, die nichts damit zu tun hatte, oder `TEST01` läuft jetzt."
   ]
  ],
  "direction": "Ein Server, der nicht auf einen Ping antwortet, hat einen Host, und der Host weiß mehr.",
  "debrief": "Ihn zu starten war eine Zeile. Die wertvollere war die andere. Irgendwann hatte jemand `Nothing` eingestellt, wahrscheinlich bei einem Umzug, und es war nie wichtig gewesen, weil der Host nie ohne Strom war.\n\nDas ist das Muster aller guten Reparaturen: Erst können die Leute wieder arbeiten, und dann fragst du, warum es überhaupt geschehen konnte, und schließt auch das."
 },
 "p-certlist": {
  "from": [
   "Mara Lindqvist, IT",
   "Nach einem unangenehmen Sonntag"
  ],
  "title": "Nie wieder an einem Sonntag",
  "body": "„Ein Zertifikat, das auf einer Liste stand, hat uns noch nie überrascht. Also machen wir die Liste. Welche Zertifikate auf unseren Servern laufen **in den nächsten 60 Tagen** ab?“\n\nDie Server sind `DC01`, `DC02`, `FS01`, `WEB01` und `PRN01`. Die Zertifikate eines Computers liegen im Laufwerk `Cert:\\LocalMachine\\My`. Bitte schreib `C:\\Reports\\certificates.csv` mit den Spalten `Server`, `Subject` und `NotAfter`, das dringendste zuerst.",
  "key": "Daten gehören in eine Liste, und die Liste gehört in einen Zeitplan.",
  "expect": [
   [
    "Die Liste enthält genau die drei Zertifikate, die in den nächsten 60 Tagen ablaufen.",
    "`C:\\Reports\\certificates.csv` enthält nicht genau die Zertifikate, die in den nächsten 60 Tagen ablaufen."
   ],
   [
    "Jede Zeile sagt, auf welchem Server das Zertifikat liegt.",
    "Die Spalte `Server` fehlt oder ist falsch."
   ],
   [
    "Das dringendste steht oben.",
    "Die Liste ist nicht nach Datum sortiert."
   ]
  ],
  "direction": "Zertifikate sehen aus wie Dateien in einem Laufwerk, und sie haben eine Eigenschaft mit dem Datum. Der Name des Servers kommt mit der Antwort.",
  "debrief": "Niemand vergisst ein Zertifikat aus Faulheit. Ein Datum in zwölf Monaten ruft einfach niemanden. Eine Liste tut es, wenn sie jeden Montag von selbst kommt.\n\nZwei von den dreien wären vergessen worden: An das Portal denken alle, an den Druckserver nicht."
 },
 "p-newname": {
  "from": [
   "Personalabteilung",
   "Anfrage, von der IT genehmigt"
  ],
  "title": "Eine neue Adresse im Web",
  "body": "„Das neue Mitarbeiterhandbuch soll ab morgen unter `http://handbook.harborpine.example` zu finden sein, für alle in der Firma.“\n\nDie Dateien liegen schon auf `WEB01` in `C:\\inetpub\\handbook`. Die Seite darf Port 80 benutzen, so wie die Statusseite, die bleiben muss. Einen Namen in der Firma legt man am besten als Alias (CNAME) an, der auf `WEB01` zeigt, wie die anderen auch.",
  "key": "DNS führt zum Haus, und der Hostname führt zur richtigen Tür.",
  "expect": [
   [
    "Alle können das Handbuch über seinen Namen öffnen, auch aus der Filiale.",
    "`http://handbook.harborpine.example` zeigt das Handbuch nicht."
   ],
   [
    "Der Name ist ein Alias, er übersteht also eine Änderung der Adresse.",
    "Im DNS ist `handbook` kein Alias für `WEB01`."
   ],
   [
    "Das Portal und die Statusseite gehen noch.",
    "Eine der vorhandenen Seiten geht nicht mehr."
   ]
  ],
  "direction": "Zwei Dinge: Der Name muss zum Server führen, und der Server muss wissen, was er unter diesem Namen zeigen soll.",
  "debrief": "Zwei Sites am selben Port sind kein Konflikt, solange man sie am Namen unterscheiden kann. Der Browser sagt, welche er will, in der Zeile `Host` seiner Anfrage. So trägt ein Server Hunderte von Websites.\n\nUnd ein Alias statt einer Adresse: Zieht `WEB01` eines Tages um, änderst du einen Eintrag, und alle Namen ziehen mit."
 },
 "p-patchlist": {
  "from": [
   "Der nationale Warndienst",
   "Rot, 12:00"
  ],
  "title": "Wem fehlt es?",
  "body": "„Eine Schwachstelle in Windows wird aktiv ausgenutzt. Das Update `KB5070011` schließt sie.“ Jede Nachrichtenseite schreibt darüber, und die Geschäftsleitung fragt: Sind wir sicher?\n\nDie ehrliche Antwort braucht eine Liste. Prüfe `DC01`, `DC02`, `FS01`, `WEB01`, `PRN01` und `HV01` und schreib die Namen der Server, auf denen das Update **fehlt**, in `C:\\Reports\\missing.txt`. Ein Name pro Zeile, sonst nichts. Aktualisiert werden die Server heute Nacht, nicht jetzt.",
  "key": "Antworte auf Alarm mit einer Liste: welche, wie viele, bis wann.",
  "expect": [
   [
    "Die Liste nennt genau die Server, auf denen das Update fehlt.",
    "`C:\\Reports\\missing.txt` enthält nicht genau die Server ohne `KB5070011`."
   ],
   [
    "Du hast alle sechs gefragt und nicht geraten.",
    "Deine Befehle zeigen nicht, dass du die Server nach ihren Updates gefragt hast."
   ],
   [
    "Kein Server wurde mitten am Tag neu gestartet.",
    "Ein Server wurde während der Arbeitszeit neu gestartet."
   ]
  ],
  "direction": "Ist das Update nicht da, antwortet der Befehl mit einem Fehler oder mit nichts. Mach daraus einen Filter.",
  "debrief": "„Sind wir sicher?“ ist eine Ja-oder-Nein-Frage, und die einzige gute Antwort ist eine Liste mit einer Uhrzeit. *Zwei von sechs fehlt es, sie bekommen es heute Abend um zehn.* Mit diesem Satz kann eine Geschäftsleitung leben.\n\nAchte auf die dritte Möglichkeit: einen Server, der nicht antwortet. Er ist weder sicher noch unsicher, er ist unbekannt, und er gehört auch auf die Liste."
 },
 "p-ghostjobs": {
  "from": [
   "Mara Lindqvist, IT",
   "Freitag, sein letzter Tag"
  ],
  "title": "Der Mann, der nachts noch arbeitet",
  "body": "„Jordan Hale geht heute, und ich muss sein Konto `j.hale` schließen. Als das letzte Mal jemand ging, kamen eine Woche lang keine Preislisten, weil ein Auftrag unter seinem Namen lief.“\n\nSieh dir zuerst `FS01`, `WEB01` und `PRN01` an: **geplante Aufgaben** und **Dienste**. Was in seinem Namen läuft, soll ab jetzt als `SYSTEM` laufen (Dienste: `LocalSystem`). Schließ danach das Konto.",
  "key": "Bevor ein Konto geht, frag, was in seinem Namen noch läuft.",
  "expect": [
   [
    "Keine geplante Aufgabe läuft mehr in seinem Namen, und keine fehlt.",
    "Eine Aufgabe läuft noch als `j.hale`, oder es gibt sie nicht mehr."
   ],
   [
    "Kein Dienst läuft mehr in seinem Namen, und der Dienst arbeitet.",
    "Auf `PRN01` läuft ein Dienst noch als `j.hale`, oder er wurde angehalten."
   ],
   [
    "Sein Konto ist geschlossen.",
    "Das Konto `j.hale` ist noch offen."
   ],
   [
    "Du hast zuerst nachgesehen und das Konto danach geschlossen.",
    "Du hast das Konto geschlossen, während die Aufträge noch in seinem Namen liefen."
   ]
  ],
  "direction": "Aufgaben und Dienste wissen beide, in wessen Namen sie laufen. Frag alle drei Server nach beidem.",
  "debrief": "Jordan hat nichts falsch gemacht. Er hat etwas Nützliches gebaut, schnell und mit dem Konto, das er hatte. In jeder Firma gibt es Aufträge, die stehen bleiben, wenn jemand geht, und meistens merkt es niemand vor dem Monatsende.\n\n`SYSTEM` ist die einfache Antwort. Die bessere ist ein eigenes Konto für jeden Auftrag, nur mit den Rechten, die er braucht, oder ein **gruppenverwaltetes Dienstkonto**, dessen Kennwort niemand kennt, weil Windows es selbst ändert."
 }
};
