/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n7, de. The fields are explained at fill() in js/i18n.js.
export default {
 "n-secure": {
  "title": "Was genau schützen wir?",
  "body": "Sicherheit beginnt mit drei Wörtern, und sie passen in die Abkürzung **CIA**. **Vertraulichkeit** (Confidentiality): Nur die richtigen Leute können es lesen. **Integrität** (Integrity): Niemand hat es verändert. **Verfügbarkeit** (Availability): Es ist da, wenn du es brauchst. Jeder Angriff verletzt mindestens eines der drei, und jeder Schutz hilft mindestens einem.\n\nVier weitere Wörter, die dauernd verwechselt werden. Eine **Schwachstelle** ist das offene Fenster. Eine **Bedrohung** ist jemand, der gern hineinklettern würde. Ein **Exploit** ist die Leiter, die genau an dieses Fenster passt. Und das **Risiko** ist, wie wahrscheinlich es ist, mal wie weh es täte. Ein Fenster im 30. Stock ist eine Schwachstelle mit wenig Risiko.\n\n## Daten unterwegs und in Ruhe\n\nDaten **bei der Übertragung** (in transit) schützen TLS und IPsec, Daten **in Ruhe** (at rest) die Verschlüsselung von Festplatten und Datenbanken. Beides braucht Schlüssel, und jemand muss für sie bürgen: Ein **Zertifikat** sagt „Dieser Schlüssel gehört zu diesem Namen“, und die **PKI** ist das ganze System von Zertifizierungsstellen dahinter. Ein **selbstsigniertes** Zertifikat bürgt für sich selbst. In einem Test ist das in Ordnung. Auf einer Webseite für Kunden bringt es den Leuten bei, Warnungen wegzuklicken.\n\n## Wer bist du, und was darfst du?\n\n**IAM**, Identitäts- und Zugriffsverwaltung, ist das Dach über all dem. **Authentifizierung** beweist, wer du bist, wenn möglich mit zwei Dingen (**MFA**). **Autorisierung** entscheidet, was du darfst. **SSO** heißt, sich einmal für alles anzumelden.\n\n- **RADIUS**: ein zentraler Ort für Anmeldungen am Netzwerk, etwa WLAN und VPN. Es verschlüsselt nur das Kennwort.\n- **TACACS+**: dasselbe für die Administratoren von Netzwerkgeräten. Es verschlüsselt alles und kann jeden einzelnen Befehl erlauben oder verbieten.\n- **LDAP**: die Sprache, in der du ein Verzeichnis wie Active Directory fragst.\n- **SAML**: trägt die Anmeldung von deiner Firma zu einer Webseite.\n- **Zeitbasierte** Authentifizierung: die sechs Ziffern, die sich alle 30 Sekunden ändern.\n- **Rollenbasierte Zugriffssteuerung** (RBAC): Rechte gehören zur Stelle, nicht zur Person.\n- **Geofencing**: aus diesem Land oder aus diesem Gebäude, und von nirgends sonst.\n\nUnd über allem **geringste Rechte**: so viel wie nötig und nicht länger als nötig.\n\n## Türen und eine Falle\n\n**Kameras** sehen, was geschah, **Schlösser** verhindern es. Du brauchst beides. Ein **Honeypot** ist ein Computer, der verlockend aussieht und keinen anderen Zweck hat. Niemand hat einen Grund, ihn anzufassen, also ist jeder verdächtig, der es tut. Ein ganzes Netzwerk davon ist ein **Honeynet**.\n\n## Das Gesetz\n\n**PCI DSS**: für jeden, der Kreditkarten annimmt. **DSGVO** (GDPR): für jeden, der personenbezogene Daten von Menschen in der Europäischen Union hat, egal wo die Firma sitzt. **Datenlokalität**: Manche Daten dürfen das Land nicht verlassen, und eine Cloud fragt dich nicht von selbst.\n\n## Zimmer statt eines Saals\n\nDie stärkste einzelne Maßnahme ist **Segmentierung**: Trenne, was nicht zusammengehört. Dinge im Internet (**IoT**), etwa die Kaffeemaschine, und ihre Verwandten in der Industrie (**IIoT**). Maschinen und Anlagen (**OT**), mit ihren Steuerungen (**ICS**) und dem Programm, das sie beobachtet (**SCADA**). Manche davon sind 25 Jahre alt und dürfen nicht gepatcht werden, weil sonst die Anlage stillstünde. Also bekommen sie ein eigenes Zimmer mit einer bewachten Tür. Und auch **Gäste** und private Telefone (**BYOD**) haben im Servernetzwerk nichts verloren."
 },
 "n-secure-match": {
  "title": "Das richtige Wort dafür",
  "body": "Sicherheitsleute sind streng mit Wörtern. Sei strenger.",
  "key": "Das Fenster, der Dieb, die Leiter.",
  "ask": "Wort",
  "rows": [
   [
    "Ein offenes Fenster",
    "Schwachstelle"
   ],
   [
    "Jemand, der hineinklettern will",
    "Bedrohung"
   ],
   [
    "Die Leiter, die genau passt",
    "Exploit"
   ],
   [
    "Wie wahrscheinlich, mal wie schlimm",
    "Risiko"
   ],
   [
    "Ein einsamer Computer, der nur angegriffen werden will",
    "Honeypot"
   ],
   [
    "Jeder einzelne Befehl eines Administrators wird geprüft",
    "TACACS+"
   ],
   [
    "Anmeldungen am WLAN werden an einem Ort geprüft",
    "RADIUS"
   ],
   [
    "Das Programm, das die Maschinen einer Anlage beobachtet",
    "SCADA"
   ],
   [
    "Wer Kreditkarten annimmt, muss sich daran halten",
    "PCI DSS"
   ],
   [
    "Niemand hat die Daten verändert",
    "Integrität"
   ]
  ]
 },
 "n-attacks": {
  "title": "Wie sie hereinkommen",
  "body": "Du musst niemanden angreifen, um diese Seite zu verstehen. Aber du musst einen Moment lang denken wie jemand, der es will. Fast alle Angriffe in einem Netzwerk nutzen dieselbe Schwäche: **Die alten Protokolle glauben jedem.**\n\n## Im Switch\n\n- **MAC Flooding**: Der Angreifer erfindet Tausende MAC-Adressen, bis die Tabelle des Switches voll ist. Dann schickt der alles an alle, und er hört zu.\n- **ARP Spoofing**: „Ich bin das Gateway“, sagt ein Computer, und niemand verlangt einen Beweis. Der falsche Eintrag in den Tabellen der anderen ist **ARP Poisoning**. Von nun an läuft alles durch ihn. Er ist **On-Path**, in der Mitte.\n- **VLAN Hopping**: Mit einem Trick springt ein Frame in ein VLAN, in das er nicht gehört. Entweder gibt sich der Computer als Switch aus und bekommt einen Trunk, oder er klebt **zwei** Etiketten auf den Frame. Der zweite Trick funktioniert nur wegen des nativen VLANs.\n\n## In den Diensten\n\n- **Rogue DHCP**: Ein fremder Server antwortet schneller als deiner und gibt allen ein falsches Gateway. In den Tickets hast du einen gejagt.\n- **DNS Spoofing** und **DNS Poisoning**: eine falsche Antwort, und im schlimmsten Fall bleibt sie im Gedächtnis des Servers und geht an alle hinaus.\n- **DoS** und **DDoS**: zu viele Anfragen, von einem oder von hunderttausend Computern.\n\n## In der Luft\n\n- **Rogue Access Point**: ein fremdes Gerät in *deinem* Netzwerk. Oft war es ein freundlicher Kollege, der besseren Empfang wollte.\n- **Evil Twin** (böser Zwilling): ein fremdes Gerät mit *deinem Namen*, außerhalb deines Netzwerks. Die Telefone kennen den Namen und verbinden sich von selbst.\n\n## Durch Menschen\n\n**Phishing** kommt per Mail. **Dumpster Diving** durchsucht den Müll. **Shoulder Surfing** sieht dir im Zug auf die Tastatur. **Tailgating** ist der freundliche Mensch mit den zwei Schachteln Donuts, dem du die Tür aufhältst. Und hinter vielen davon wartet **Schadsoftware**.\n\nMerkst du, wie höflich das meiste davon ist? Niemand bricht eine Tür auf. Jemand fragt nett, und das Netzwerk sagt Ja."
 },
 "n-attacks-match": {
  "title": "Was geht hier vor?",
  "body": "Du hast Dienst, und es kommen mehrere Meldungen herein. Nenn den Angriff.",
  "key": "Rogue ist in deinem Netzwerk, der Zwilling ist draußen.",
  "ask": "Angriff",
  "rows": [
   [
    "Die MAC-Tabelle eines Switches enthält plötzlich 16.000 Einträge auf einem Port",
    "MAC Flooding"
   ],
   [
    "Zwei Adressen in der ARP-Tabelle haben dieselbe MAC, und eine ist das Gateway",
    "ARP Spoofing"
   ],
   [
    "Neue Computer bekommen ein Gateway, das niemand kennt",
    "Rogue-DHCP-Server"
   ],
   [
    "Auf dem Parkplatz gibt es ein WLAN mit unserem Namen, das nicht unseres ist",
    "Evil Twin"
   ],
   [
    "Unter einem Schreibtisch steckt ein privater Router in unserer Dose",
    "Rogue Access Point"
   ],
   [
    "Ein Frame kommt mit zwei VLAN-Etiketten an",
    "VLAN Hopping"
   ],
   [
    "Der DNS-Server merkt sich eine falsche Adresse für unsere Bank",
    "DNS Poisoning"
   ],
   [
    "Hunderttausend Computer fragen nach derselben Seite",
    "DDoS"
   ]
  ]
 },
 "n-t-donuts": {
  "title": "Donuts",
  "body": "Du stehst mit deinem Ausweis am Seiteneingang. Hinter dir steht ein Mann in einer blauen Jacke, mit zwei Schachteln Donuts und einem freundlichen Gesicht. Du hast ihn noch nie gesehen.",
  "key": "Sei freundlich, und lass den Empfang die Tür öffnen.",
  "who": "Der Mann mit den Schachteln",
  "talk": [
   [
    "Ah, perfekt, Sie kommen genau richtig! Könnten Sie mir die Tür aufhalten? Ich habe die Hände voll.",
    [
     [
      "Natürlich! Die sehen gut aus. In welche Abteilung bringen Sie die denn?",
      "Ähm. In alle! Jemand hat Geburtstag.",
      "Du hast eine gute Frage gestellt, während die Tür schon offen stand."
     ],
     [
      "Ich trage Ihnen gern eine Schachtel. Gehen wir zusammen zum Empfang, dort druckt man Ihnen einen Ausweis.",
      "Oh. Das dauert zu lange, die Donuts sind warm.",
      "Du bist hilfsbereit, und die Tür bleibt zu. Ein ehrlicher Besucher freut sich darüber."
     ],
     [
      "Sie dürfen hier nicht rein! Wer sind Sie, und wer hat Sie zu diesem Eingang geschickt?",
      "He, ganz ruhig! Was ist das denn für eine Firma?",
      "Vielleicht ist er wirklich von der Bäckerei. Man kann streng sein, ohne zu schreien."
     ]
    ]
   ],
   [
    "Hören Sie, ich bin von der Netzwerkfirma, ich war am Montag schon hier. Mara kennt mich. Ich muss nur fünf Minuten nach dem Switch sehen.",
    [
     [
      "Wenn Mara Sie kennt, ist das für mich in Ordnung. Der Schrank ist links, und machen Sie ihn danach bitte zu.",
      "Sie sind ein Schatz!",
      "Ihren Namen findet man in zehn Sekunden auf der Webseite. Und jetzt steht er vor dem Switch."
     ],
     [
      "Gut, dann geht es schnell. Ich rufe Mara jetzt an, und sie holt Sie am Empfang ab.",
      "Nein, nein, stören Sie sie nicht. Ich komme morgen wieder.",
      "Du prüfst es bei der Person selbst, über eine Nummer, die DU kennst. Und siehe da, jetzt hat er keine Zeit mehr."
     ],
     [
      "Haben Sie einen Arbeitsauftrag dabei? Wenn unser Logo darauf ist, kann ich Sie für fünf Minuten hineinlassen.",
      "Den habe ich im Auto gelassen. Aber hier, meine Visitenkarte!",
      "Der Gedanke ist richtig. Aber Papier ist geduldig, und ein Logo ist schnell kopiert."
     ]
    ]
   ],
   [
    "Vergessen Sie es, ich gehe. Nette Firma.",
    [
     [
      "Na, das war knapp! Das erzähle ich beim Mittagessen, und niemand wird es mir glauben.",
      "...",
      "Bis zum Mittagessen hat er die anderen zwei Türen probiert."
     ],
     [
      "Schönen Tag noch! (Du zuckst mit den Schultern und gehst an deinen Schreibtisch. Er ist weg, also ist die Sache erledigt.)",
      "...",
      "Sie ist nicht erledigt. Er kannte den richtigen Vornamen, also hat er sich vorbereitet."
     ],
     [
      "Schönen Tag noch. (Du notierst die Uhrzeit, sein Aussehen und seine Worte und meldest es sofort.)",
      "...",
      "Jetzt wissen es der Empfang und die anderen Eingänge. So scheitert er auch an der nächsten Tür."
     ]
    ]
   ]
  ],
  "after": "Das war **Tailgating**, mit einer guten Portion Social Engineering. Technisch ist es der einfachste Angriff in diesem Kurs. Gegen eine Schachtel Donuts hilft keine Firewall der Welt. Du schon."
 },
 "n-defend": {
  "title": "Die Fenster schließen",
  "body": "Für jeden Trick von der letzten Seite gibt es eine Einstellung. Die meisten kosten nichts als die Stunde, in der jemand es tut.\n\n## Das Gerät selbst\n\n- **Schalte unbenutzte Ports ab**, und leg sie in ein VLAN, das nirgendwohin führt. **Schalte auch unbenutzte Dienste ab**: kein Telnet, keine Webseite auf dem Switch, wenn niemand sie benutzt.\n- **Ändere Standardkennwörter** an dem Tag, an dem du ein Gerät auspackst. Die Liste aller Werkskennwörter steht im Internet.\n- **Schlüsselverwaltung**: Wer hat welchen Schlüssel, wann läuft er ab, und was geschieht, wenn jemand geht?\n\n## Wer darf sich einstecken?\n\n**NAC**, Network Access Control, fragt, bevor es ein Gerät hereinlässt. Es gibt drei Stufen:\n\n- **Port Security**: Dieser Port nimmt nur diese eine MAC-Adresse an, oder höchstens zwei. Hilft gegen MAC Flooding.\n- **MAC-Filterung**: eine Gästeliste mit Adressen. Schwach, weil sich eine MAC-Adresse in einer Minute kopieren lässt.\n- **802.1X**: Das Gerät muss sich wirklich anmelden, mit einem Zertifikat oder einem Konto, und ein RADIUS-Server entscheidet. Das ist das Richtige.\n\n## Wer darf wohin?\n\nEine **Zugriffssteuerungsliste** (ACL) wird **von oben nach unten** gelesen, und die **erste** Regel, die passt, entscheidet. Am Ende jeder Liste steht ein unsichtbarer Satz: *Alles andere ist verboten*. Die zwei häufigsten Fehler kommen davon: Eine allgemeine Regel steht über einer besonderen, und dann wird die besondere nie gelesen. Oder jemand schreibt nur Verbote, und die unsichtbare letzte Zeile verbietet auch noch alles andere.\n\nEin **URL-Filter** sperrt Adressen, ein **Inhaltsfilter** sieht sich an, was auf der Seite steht.\n\n## Zonen\n\nEine Firewall denkt in Zonen. Innen ist **vertrauenswürdig** (trusted), das Internet ist **nicht vertrauenswürdig** (untrusted). Und was beide erreichen müssen, etwa dein Webserver, steht dazwischen im **Screened Subnet**, das ältere Leute DMZ nennen. Fällt er, steht der Angreifer im Vorgarten und nicht im Wohnzimmer."
 },
 "n-portsec": {
  "title": "Ein Port, zwei Adressen und keine mehr",
  "body": "Port `Gi1/0/5` führt zu einem Schreibtisch in einem Großraumbüro, an dem viele Leute vorbeigehen. Wer das Kabel herauszieht und ein eigenes kleines Gerät einsteckt, ist in deinem Netzwerk. **Port Security** macht das schwerer.\n\nVier Zeilen auf dem Port. `maximum 2` erlaubt zwei MAC-Adressen, für das Telefon und den Computer. `mac-address sticky` merkt sich die, die es zuerst sieht. `violation restrict` sagt, was mit einer dritten geschieht: Ihre Frames werden verworfen, und sie wird gezählt. Die Werkseinstellung wäre `shutdown`, das den ganzen Port abschaltet.\n\nUnd dann die Zeile, die in der Hälfte aller Fälle vergessen wird: `switchport port-security`, ohne etwas dahinter. Sie **schaltet das Ganze ein**. Ohne sie hast du schöne Regeln aufgeschrieben, die niemand anwendet.",
  "task": "Schütze auf `SW-CORE` den Port `Gi1/0/5`: höchstens 2 Adressen, sticky, violation `restrict`, und eingeschaltet. `show port-security interface Gi1/0/5` muss `Enabled` sagen. Speichere.",
  "key": "Die letzte Zeile ist der Schalter.",
  "linux": "`hostapd` mit 802.1X ist auch dort der bessere Weg.",
  "anatomy": [
   "zwei Adressen",
   "merk dir die ersten",
   "verwirf und zähl die anderen",
   "und jetzt: an"
  ]
 },
 "n-dark-ports": {
  "title": "Hier wohnt niemand",
  "body": "Ein neuer Switch kommt aus seiner Schachtel wie ein Haus mit lauter offenen Türen. Port `Gi1/0/20` führt zu einer Dose im Flur, die niemand benutzt. Und auf dem Switch läuft eine kleine Webseite, die nie jemand geöffnet hat, außer vielleicht jemand, den du nicht kennst.\n\nDu schließt drei Dinge. Den unbenutzten Port: `shutdown`, und VLAN 999 als Sackgasse, falls ihn jemand wieder einschaltet. Den unbenutzten Dienst: `no ip http server`. Und das **native VLAN** des Trunks zu `SW-OLD`: Der Trick mit den zwei Etiketten funktioniert nur, wenn das native VLAN eines ist, in dem Computer wohnen. Also bekommt es eine Nummer, die niemand benutzt.\n\nAn einem echten Trunk änderst du das native VLAN auf **beiden** Seiten. Der Kollege auf der anderen Seite hat es schon getan.",
  "task": "Erstelle auf `SW-CORE` VLAN 999 (`PARKING`) und VLAN 998 (`NATIVE`). Leg `Gi1/0/20` in VLAN 999, und schalte ihn ab. Entferne den Dienst `ip http server`. Setz das native VLAN der Trunks `Gi1/0/23` und `Gi1/0/24` auf 998. Speichere.",
  "key": "Was niemand benutzt, vermisst niemand. Außer einem.",
  "linux": "`systemctl disable --now` für alles, was niemand braucht.",
  "anatomy": [
   "der Port ist aus",
   "und würde nirgendwohin führen",
   "die Webseite ist weg",
   "der Trick läuft ins Leere"
  ]
 },
 "n-acl": {
  "title": "Die erste Regel, die passt",
  "body": "Die Kameras brauchen zwei Dinge aus dem Servernetzwerk: die Zeit und die Namen von `DC01` und einen Platz für ihre Aufnahmen auf `FS01`. Alles andere in der Firma geht sie nichts an. Das schreibst du in eine Zugriffsliste auf `RTR-HQ`.\n\nEine **erweiterte** Liste hat eine Nummer ab 100 und sieht auf das Protokoll, die Quelle, das Ziel und den Port: `access-list 130 permit udp 10.20.30.0 0.0.0.255 host 10.20.0.10 eq 53`. `host` heißt genau eine Adresse.\n\nDie Reihenfolge entscheidet. Zuerst die zwei Erlaubnisse, dann das Verbot für das ganze Firmennetzwerk, `10.0.0.0 0.255.255.255`, und am Ende `permit ip any any`, damit die Updates aus dem Internet noch hereinkommen. Vergisst du diese letzte Zeile, verbietet die unsichtbare alles.\n\nEine Liste allein tut nichts. `ip access-group 130 in` hängt sie an die Schnittstelle. `in` heißt: wenn etwas aus diesem Netzwerk **in den Router hinein** kommt.",
  "task": "Erstelle auf `RTR-HQ` die Liste 130 für das Netzwerk `10.20.30.0/24`: Erlaube DNS (UDP 53) zu `10.20.0.10`, erlaube SMB (TCP 445) zu `10.20.0.20`, verbiete alles andere zu `10.0.0.0/8`, und erlaube den Rest. Häng sie an `Gi0/0.30`, eingehend. Prüfe mit `show access-lists`, und speichere.",
  "key": "Von oben nach unten. Am Ende steht ein stilles Nein.",
  "linux": "`nft` arbeitet genauso: von oben nach unten, und die erste, die passt.",
  "anatomy": [
   "Namen von DC01",
   "Dateien auf FS01",
   "sonst nichts in der Firma",
   "aber das Internet",
   "häng sie an die Tür"
  ]
 },
 "n7-check": {
  "title": "Wissenstest: Sicherheit im Netzwerk",
  "q": [
   [
    "Jemand hat die Beträge in einer Zahlungsliste geändert. Welcher Teil der CIA-Triade ist verletzt?",
    [
     "Integrität",
     "Vertraulichkeit",
     "Verfügbarkeit",
     "Autorisierung"
    ],
    "Die Daten sind noch da und noch geheim. Aber sie sind falsch."
   ],
   [
    "In einem Switch gibt es eine bekannte Lücke, aber niemand kann den Switch von irgendwo erreichen. Was stimmt?",
    [
     "Es gibt eine Schwachstelle mit wenig Risiko",
     "Es gibt einen Exploit mit großem Risiko",
     "Es gibt eine Bedrohung, aber keine Schwachstelle",
     "Es gibt ein Risiko, aber keine Schwachstelle"
    ],
    "Risiko ist Wahrscheinlichkeit mal Schaden."
   ],
   [
    "Du willst steuern, welche Befehle jeder Netzwerkadministrator eintippen darf. Welches Protokoll?",
    [
     "TACACS+",
     "RADIUS",
     "SAML",
     "LDAP"
    ],
    "Es trennt Authentifizierung und Autorisierung, bis zum einzelnen Befehl."
   ],
   [
    "Eine Webseite für Kunden benutzt ein selbstsigniertes Zertifikat. Warum ist das ein Problem?",
    [
     "Niemand Unabhängiges bürgt dafür",
     "Die Verbindung ist nicht verschlüsselt",
     "Es lässt sich nicht länger als einen Tag benutzen",
     "Es funktioniert nur mit einem Browser"
    ],
    "Es verschlüsselt. Aber niemand weiß, mit wem man spricht."
   ],
   [
    "Wozu dient ein Honeypot?",
    [
     "Angreifer bemerken und studieren",
     "Kennwörter an einem sicheren Ort speichern",
     "Mails mit schlechten Links filtern",
     "Den Webserver beschleunigen"
    ],
    "Niemand hat einen Grund, ihn anzufassen, außer einem."
   ],
   [
    "Die Steuerung einer Anlage ist 20 Jahre alt und darf nicht gepatcht werden. Was ist der BESTE Schutz?",
    [
     "Sie in ein eigenes Segment setzen",
     "Die Updates nachts installieren",
     "Ihr eine öffentliche Adresse geben",
     "Sie mit dem Büro-VLAN teilen"
    ],
    "Kannst du das Fenster nicht reparieren, bewach das Zimmer."
   ],
   [
    "Dein Laden nimmt Kreditkarten an. Welche Regeln gelten auf jeden Fall?",
    [
     "PCI DSS",
     "DSGVO (GDPR)",
     "SCADA",
     "RBAC"
    ],
    "Bei der DSGVO geht es um personenbezogene Daten von Menschen in der Europäischen Union."
   ],
   [
    "Rechte werden der Stelle „Buchhalter“ gegeben und nicht jeder Person. Wie heißt das?",
    [
     "Rollenbasierte Zugriffssteuerung",
     "Zeitbasierte Authentifizierung",
     "Geofencing nach Abteilung",
     "Single Sign-On für Konten"
    ],
    "Wer die Stelle bekommt, bekommt die Rechte."
   ],
   [
    "Die ARP-Tabelle zeigt für das Gateway und für einen Laptop dieselbe MAC-Adresse. Was vermutest du?",
    [
     "ARP Spoofing",
     "MAC Flooding",
     "VLAN Hopping",
     "DNS Poisoning"
    ],
    "Der Laptop behauptet, das Gateway zu sein, und sitzt in der Mitte."
   ],
   [
    "Was ist das Ziel von MAC Flooding?",
    [
     "Der Switch schickt alle Frames an alle Ports",
     "Der Switch startet mit Werkseinstellungen neu",
     "Der Switch gibt dem Angreifer eine Adresse",
     "Der Switch schaltet sein Spanning Tree ab"
    ],
    "Ist die Tabelle voll, muss er rufen."
   ],
   [
    "Eine Kollegin hat einen privaten WLAN-Router in eine Wanddose gesteckt. Was ist das?",
    [
     "Ein Rogue Access Point",
     "Ein Evil Twin",
     "Ein Captive Portal",
     "Ein Honeypot"
    ],
    "In deinem Netzwerk und ohne Erlaubnis."
   ],
   [
    "Was macht einen Evil Twin so wirksam?",
    [
     "Geräte verbinden sich von selbst mit bekannten Namen",
     "Er bricht die Verschlüsselung von WPA3 in Sekunden",
     "Er benutzt einen Kanal, den kein Telefon verlassen kann",
     "Er schaltet die echten Access Points ab"
    ],
    "Der Name ist bekannt, also vertraut ihm das Telefon."
   ],
   [
    "Double Tagging, eine Form von VLAN Hopping, nutzt welche Einstellung?",
    [
     "Das native VLAN eines Trunks",
     "Das Voice-VLAN eines Ports",
     "Das VLAN des DHCP-Relays",
     "Die Geschwindigkeit des Uplinks"
    ],
    "Deshalb sollte das native VLAN eine unbenutzte Nummer sein."
   ],
   [
    "Jemand durchsucht den Müll der Firma nach ausgedruckten Netzwerkplänen. Wie heißt das?",
    [
     "Dumpster Diving",
     "Shoulder Surfing",
     "Tailgating",
     "Phishing"
    ],
    "Ein Aktenvernichter ist ein Sicherheitsgerät."
   ],
   [
    "Ein Fremder mit vollen Händen bittet dich, die Tür aufzuhalten. Was ist die BESTE Reaktion?",
    [
     "Mit ihm zum Empfang gehen",
     "Die Tür aufhalten und nach seinem Namen fragen",
     "Die Tür wortlos schließen",
     "Ihn hereinlassen und seine Jacke beobachten"
    ],
    "Freundlich, und die Tür bleibt zu."
   ],
   [
    "Port Security ist konfiguriert, aber show port-security sagt „Disabled“. Was fehlt?",
    [
     "Die Zeile, die sie einschaltet",
     "Die Liste aller MAC-Adressen",
     "Ein Neustart des ganzen Switches",
     "Ein RADIUS-Server im Netzwerk"
    ],
    "switchport port-security, ohne etwas dahinter."
   ],
   [
    "Welche Methode lässt ein Gerät erst nach einer echten Anmeldung ins Netzwerk?",
    [
     "802.1X",
     "MAC-Filterung",
     "Port Security",
     "URL-Filterung"
    ],
    "MAC-Adressen lassen sich kopieren. Ein Zertifikat nicht, jedenfalls nicht so leicht."
   ],
   [
    "Eine Zugriffsliste hat eine Zeile: deny tcp any any eq 23. Sie ist auf einem Port aktiv. Was geschieht dort mit Webverkehr?",
    [
     "Er wird auch gesperrt",
     "Er kommt durch, nur Telnet ist gesperrt",
     "Er kommt durch, aber nur langsam",
     "Er wird an einen anderen Port geschickt"
    ],
    "Am Ende steht das unsichtbare „Verbiete alles“."
   ],
   [
    "Regel 10 erlaubt das ganze Netzwerk, Regel 20 verbietet einen Computer darin. Was ist die Wirkung?",
    [
     "Der Computer ist weiterhin erlaubt",
     "Der Computer wird sofort gesperrt",
     "Das ganze Netzwerk ist jetzt gesperrt",
     "Die Liste wird als fehlerhaft abgelehnt"
    ],
    "Die erste Regel, die passt, entscheidet. Regel 20 wird nie gelesen."
   ],
   [
    "Dein Webserver muss aus dem Internet und von innen erreichbar sein. Wohin gehört er?",
    [
     "In das Screened Subnet",
     "In die vertrauenswürdige Zone",
     "In das Voice-VLAN",
     "In das Verwaltungs-VLAN"
    ],
    "In den Vorgarten, nicht ins Wohnzimmer."
   ],
   [
    "Was tust du ZUERST mit einem neuen Switch?",
    [
     "Das Standardkennwort ändern",
     "Den Namen jedes Ports setzen",
     "Den Strom messen, den er braucht",
     "Alle VLANs für Gäste erstellen"
    ],
    "Die Liste der Werkskennwörter ist öffentlich."
   ],
   [
    "Wie geht man am BESTEN mit einer Wanddose um, die niemand benutzt?",
    [
     "Ihren Port auf dem Switch abschalten",
     "Einen Aufkleber über die Dose kleben",
     "Sie in das Gastnetzwerk legen",
     "Ihre Geschwindigkeit auf 10 Mbit senken"
    ],
    "Und ihn in ein VLAN legen, das nirgendwohin führt."
   ],
   [
    "Was ist der Unterschied zwischen einem URL-Filter und einem Inhaltsfilter?",
    [
     "Der eine prüft die Adresse, der andere die Seite",
     "Der eine arbeitet zu Hause, der andere im Büro",
     "Der eine sperrt Viren, der andere sperrt Benutzer",
     "Der eine ist für E-Mail, der andere für das Web"
    ],
    "Die Adresse kann harmlos aussehen, während die Seite es nicht ist."
   ],
   [
    "Welche Daten schützt die Verschlüsselung der Festplatte eines Servers?",
    [
     "Daten in Ruhe (at rest)",
     "Daten bei der Übertragung (in transit)",
     "Daten im Kabel",
     "Daten in einem Tunnel"
    ],
    "Für den Weg brauchst du TLS oder IPsec."
   ]
  ]
 }
};
