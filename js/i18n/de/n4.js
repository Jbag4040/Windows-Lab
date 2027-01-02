/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n4, de. The fields are explained at fill() in js/i18n.js.
export default {
 "n-wifi": {
  "title": "Die Luft teilen",
  "body": "Auf einem Kabel bist du allein. In der Luft hört jeder jeden, und immer nur einer darf sprechen. Dieser eine Satz erklärt die meisten Beschwerden über WLAN.\n\n## Drei Bänder\n\n**2,4 GHz** reicht weit und durch Wände, und es ist überfüllt: Nachbarn, Mikrowellen, Babyfone. Es gibt nur drei Kanäle, die sich nicht überschneiden: **1, 6 und 11**. Lern sie wie deinen Geburtstag. **5 GHz** hat viel mehr **nicht überlappende Kanäle**, ist schneller und mag keine Wände. **6 GHz** ist neu, leer und sehr schnell. Es verlangt WPA3 und Geräte, die nicht zu alt sind.\n\nDie **Kanalbreite** ist die Zahl der Spuren: 20, 40, 80, 160 MHz. Breit ist schnell, und breit braucht die Kanäle auf. In einem Büro mit vielen Access Points ist schmal für alle besser.\n\n**Band Steering** schiebt Geräte, die 5 GHz können, sanft von 2,4 weg. Und jedes Land bestimmt, welche Kanäle und wie viel Leistung erlaubt sind. Diese **regulatorische** Seite ist in der Praxis wichtig: Durch **802.11h** verlässt ein Access Point einen 5-GHz-Kanal sofort, wenn er ein Wetterradar hört. Springt dein WLAN in der Nähe eines Flughafens weg, ist das kein Geist.\n\n## Namen\n\nDie **SSID** ist der Name, den die Leute sehen. Die **BSSID** ist die MAC-Adresse des Funkteils eines einzelnen Access Points. Teilen sich mehrere Access Points einen Namen, sind alle zusammen eine **ESSID**, und du kannst von einem zum nächsten gehen.\n\n## Formen\n\nÜblich ist der **Infrastruktur**-Modus: Alle sprechen mit einem Access Point. **Ad hoc** sind zwei Geräte ohne einen. In einem **Mesh** reichen Access Points den Verkehr per Funk weiter, gut, wo kein Kabel hinkommt, und langsamer mit jedem Sprung. **Punkt zu Punkt** ist eine Funkstrecke zwischen zwei Gebäuden.\n\nEine **omnidirektionale** Antenne leuchtet wie eine Glühbirne, in alle Richtungen. Eine **Richtantenne** ist eine Taschenlampe: für den langen Flur oder das Gebäude gegenüber.\n\nEin **autonomer** Access Point hat seine eigene Konfiguration, gut für einen oder zwei. Ein **Lightweight**-Gerät bekommt alles von einem Controller und kann ohne ihn wenig.\n\n## Das Schloss\n\nMit **WPA2** oder **WPA3** gibt es zwei Wege hinein. Ein **Pre-Shared Key** (PSK) ist ein Kennwort für alle, und geht ein Mitarbeiter, müsstest du es für alle ändern. **Enterprise** fragt jeden nach seinem eigenen Konto, über 802.1X und einen RADIUS-Server. Für Besucher gibt es das **Gastnetzwerk**, von allem getrennt, oft mit einem **Captive Portal**: der Seite, auf der du die Regeln annimmst, bevor du hinauskommst."
 },
 "n-air": {
  "title": "Wer ruft auf welchem Kanal?",
  "body": "In einer Ecke des Büros ist das WLAN langsam, obwohl das Signal stark ist. Stark ist nicht die Frage. Die Frage ist: Wer spricht noch auf demselben Kanal?\n\n`netsh wlan show networks mode=bssid` listet jeden Sender um dich herum auf, mit seinem Signal und seinem Kanal. Zähle für jeden der drei Kanäle 1, 6 und 11, wer dort ist und wie laut. Der beste Kanal ist der, auf dem die anderen leise sind.\n\nNimm nicht Kanal 3, weil er frei aussieht. Er liegt zwischen 1 und 6 und stört beide. Er ist der Mensch, der in der Tür steht und mit beiden Zimmern redet.",
  "task": "Sieh dir die Netzwerke um `WS-014` an. Welcher der drei Kanäle ist der beste für einen neuen Access Point auf 2,4 GHz? Schreib nur die Zahl in `C:\\Users\\Public\\channel.txt`.",
  "key": "1, 6, 11. Und dann der leiseste.",
  "linux": "`nmcli dev wifi list` oder `iw dev wlan0 scan`.",
  "anatomy": [
   "wer ist in der Nähe",
   "jeder Sender, mit Signal und Kanal"
  ]
 },
 "n-wifi-match": {
  "title": "Wörter in der Luft",
  "body": "Welches Wort gehört zu welchem Satz?",
  "key": "B ist ein Kasten, E sind alle.",
  "ask": "Wort",
  "rows": [
   [
    "Der Name, den die Leute in der Liste sehen",
    "SSID"
   ],
   [
    "Die MAC-Adresse eines Senders",
    "BSSID"
   ],
   [
    "Alle Access Points mit demselben Namen zusammen",
    "ESSID"
   ],
   [
    "Die Seite, auf der ein Gast die Regeln annimmt",
    "Captive Portal"
   ],
   [
    "Der Access Point verlässt den Kanal wegen eines Radars",
    "802.11h"
   ],
   [
    "Das Telefon von 2,4 auf 5 GHz bringen",
    "Band Steering"
   ],
   [
    "Eine Antenne für das Gebäude gegenüber",
    "Richtantenne"
   ],
   [
    "Ein Access Point, der alles vom Controller bekommt",
    "Lightweight"
   ],
   [
    "Jeder meldet sich mit seinem eigenen Konto an",
    "WPA3 Enterprise"
   ]
  ]
 },
 "n-room": {
  "title": "Der Raum, in dem der Lärm ist",
  "body": "Jedes Netzwerk hat einen Raum, den niemand putzen will. Das Kabel deines Anbieters endet im **MDF**, dem Hauptverteiler (Main Distribution Frame). Von dort führen Leitungen zu den **IDF**s, den kleineren Schränken auf jedem Stockwerk. Merk dir: M ist der Hauptverteiler, I ist dazwischen.\n\n## Das Rack\n\nGeräte misst man in **Höheneinheiten** (Rack Units): Eine **U** sind 1,75 Zoll, und eine normale **Rackgröße** sind 42 U. Miss vor dem Bestellen auch die Tiefe. Es ist ein trauriger Augenblick, wenn die Tür nicht zugeht.\n\nAn einem **Patchpanel** enden die Kabel aus der Wand für immer. Du fasst sie nie wieder an und steckst nur kurze Kabel vom Panel zum Switch. Bei Glasfaser heißt dasselbe **Glasfaserverteiler** (Fiber Distribution Panel). Beschrifte beide Enden. Du wirst dir selbst danken, und alle nach dir auch.\n\n**Abschließbar** ist kein Detail. Wer den Schrank öffnen kann, kann ein kleines Gerät einstecken und braucht dafür kein Kennwort.\n\n## Luft\n\nEin Switch saugt auf einer Seite Luft an und bläst sie auf der anderen aus. Bei **Port-Side Intake** kommt die kalte Luft dort hinein, wo die Ports sind. Bei **Port-Side Exhaust** geht sie dort hinaus. In einem Rechenzentrum müssen alle Geräte in dieselbe Richtung blasen, mit kalter Luft vorn und heißer hinten. Eines, das verkehrt herum steht, atmet die Abluft seiner Nachbarn und stirbt früh.\n\n## Strom\n\nEine **USV** (UPS) ist die Batterie, die die ersten Minuten überbrückt. Eine **PDU** ist die Steckdosenleiste für Erwachsene, oft eine, die du über das Netzwerk messen und schalten kannst. Zähl die **Stromlast** zusammen, bevor du etwas einsteckst: Eine Sicherung diskutiert nicht. Und prüfe die **Spannung**: 120 oder 208 oder 230 Volt, je nach Gerät und Land. Geräte mit zwei Netzteilen gehören an zwei verschiedene Stromkreise. Beide in dieselbe Leiste ist Dekoration.\n\n## Das Klima\n\n**Temperatur** etwa 64 bis 81 Grad Fahrenheit (18 bis 27 Celsius). **Luftfeuchtigkeit** etwa 40 bis 60 Prozent: Zu trocken heißt statische Elektrizität, zu feucht heißt Rost. Zur **Brandbekämpfung** gibt es Gas oder eine besondere Anlage statt gewöhnlicher Sprinkler, denn Wasser rettet das Gebäude und tötet alles im Rack. Gibt eine Gaslöschanlage Alarm, verlass zuerst den Raum und denk später nach."
 },
 "n-room-match": {
  "title": "Die Führung durch den Serverraum",
  "body": "Eine neue Kollegin zeigt auf Dinge. Was antwortest du?",
  "key": "Haupt, und dazwischen.",
  "ask": "Das ist",
  "rows": [
   [
    "„Wo kommt die Leitung des Anbieters herein?“",
    "MDF"
   ],
   [
    "„Und der kleine Schrank im dritten Stock?“",
    "IDF"
   ],
   [
    "„Alle Kabel aus den Wänden enden hier?“",
    "Patchpanel"
   ],
   [
    "„Der schwere Kasten mit den Batterien?“",
    "USV (UPS)"
   ],
   [
    "„Die Steckdosenleiste mit einem Netzwerkkabel?“",
    "PDU"
   ],
   [
    "„Die kalte Luft kommt dort hinein, wo die Kabel sind?“",
    "Port-Side Intake"
   ],
   [
    "„Dasselbe wie dieses Panel, aber für Glas?“",
    "Glasfaserverteiler"
   ]
  ]
 },
 "n4-check": {
  "title": "Wissenstest: WLAN und der Raum hinter der Tür",
  "q": [
   [
    "Welche Kanäle überschneiden sich auf 2,4 GHz nicht?",
    [
     "1, 6, 11",
     "1, 5, 9",
     "2, 7, 12",
     "3, 6, 9"
    ],
    "Lern sie wie deinen Geburtstag."
   ],
   [
    "Ein Büro hat 30 Access Points nah beieinander, alle mit Kanälen von 160 MHz. Die Leute beschweren sich. Was änderst du?",
    [
     "Schmalere Kanäle benutzen",
     "Mehr Sendeleistung benutzen",
     "Einen Kanal für alle benutzen",
     "Auf jedem eine andere SSID benutzen"
    ],
    "Breite Kanäle brauchen das Spektrum auf, und die Access Points stören einander."
   ],
   [
    "In der Nähe eines Flughafens wechseln die 5-GHz-Access-Points von selbst den Kanal. Warum?",
    [
     "Durch 802.11h weichen sie einem Radar aus",
     "Band Steering schiebt sie weg",
     "Der Controller hat seine Lizenz verloren",
     "Das Captive Portal ist abgelaufen"
    ],
    "Es ist eine Regel der Behörden, kein Fehler."
   ],
   [
    "Was sagt dir eine BSSID?",
    [
     "Mit welchem Access Point du verbunden bist",
     "Welches Kennwort das Netzwerk benutzt",
     "Zu welchem VLAN die Gäste gehören",
     "Welche Kanalbreite eingestellt ist"
    ],
    "Es ist die MAC-Adresse eines Senders."
   ],
   [
    "Ein Mitarbeiter geht. Bei welcher Einrichtung musst du nur EIN Konto sperren?",
    [
     "WPA3 Enterprise",
     "WPA3 mit einem PSK",
     "WPA2 mit einem PSK",
     "Ein offenes Gastnetzwerk"
    ],
    "Bei einem gemeinsamen Schlüssel müsstest du ihn für alle ändern."
   ],
   [
    "Du musst ein Gebäude auf der anderen Straßenseite per Funk anbinden. Welche Antenne?",
    [
     "Eine Richtantenne",
     "Eine omnidirektionale",
     "Ein Mesh aus Glühbirnen",
     "Eine Lightweight-Antenne"
    ],
    "Eine Taschenlampe, keine Glühbirne."
   ],
   [
    "Du verwaltest 80 Access Points. Welche Art kaufst du?",
    [
     "Lightweight, mit einem Controller",
     "Autonom, jeder mit seinen Einstellungen",
     "Ad hoc, ganz ohne Access Point",
     "Autonom, mit einem PSK für jeden"
    ],
    "Autonom ist gut für einen oder zwei."
   ],
   [
    "Das Signal ist stark, und das WLAN ist langsam. Was siehst du dir zuerst an?",
    [
     "Wer sonst denselben Kanal benutzt",
     "Ob die SSID zu lang ist",
     "Ob die Antenne sauber ist",
     "Welche VLAN-Nummer konfiguriert ist"
    ],
    "Stark ist nicht die Frage. Wer spricht noch?"
   ],
   [
    "Wofür ist das 6-GHz-Band bekannt?",
    [
     "Wenig Störungen, und WPA3 ist nötig",
     "Die größte Reichweite durch dicke Wände",
     "Es arbeitet sofort mit allen alten Geräten",
     "Nur drei Kanäle ohne Überschneidung"
    ],
    "Neu, leer, schnell und nicht für jeden."
   ],
   [
    "Wo endet normalerweise die Leitung des Internetanbieters?",
    [
     "Im MDF",
     "Im IDF",
     "In der PDU",
     "Im SVI"
    ],
    "M für main. Von dort führen Leitungen zu den IDFs."
   ],
   [
    "Ein Server hat zwei Netzteile. Wie schließt du sie an?",
    [
     "An zwei verschiedene Stromkreise",
     "An dieselbe USV-Leiste",
     "Eines an den Strom, eines als Reserve",
     "Beide an die nächste Steckdose"
    ],
    "Sonst nimmt eine Sicherung beide mit."
   ],
   [
    "Warum müssen alle Geräte in einem Rack in dieselbe Richtung blasen?",
    [
     "Damit keines heiße Luft atmet",
     "Damit die Lüfter leiser sind",
     "Damit der Staub draußen bleibt",
     "Damit die Ports vorn sind"
    ],
    "Kalter Gang vorn, warmer Gang hinten."
   ],
   [
    "Die Luft im Serverraum ist viel zu trocken. Was ist die Gefahr?",
    [
     "Statische Elektrizität",
     "Rost an den Kontakten",
     "Eine niedrigere Spannung",
     "Schimmel im Rack"
    ],
    "Zu feucht würde Rost bedeuten."
   ],
   [
    "Warum enden die Kabel aus der Wand an einem Patchpanel und nicht im Switch?",
    [
     "Damit sie nie wieder bewegt werden",
     "Damit das Signal stärker wird",
     "Damit jedes sein eigenes VLAN bekommt",
     "Damit der Switch weniger Strom braucht"
    ],
    "Du bewegst nur die kurzen Kabel davor."
   ]
  ]
 }
};
