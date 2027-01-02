/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n6, de. The fields are explained at fill() in js/i18n.js.
export default {
 "n-dhcp": {
  "title": "Adressen für alle",
  "body": "Einen DHCP-Server hast du im zweiten Kurs betrieben. Diese Seite sammelt also nur die Wörter und fügt die zwei Dinge hinzu, die du dort nicht gebraucht hast.\n\n- **Bereich** (Scope): die Spanne, aus der der Server Adressen vergibt.\n- **Ausschluss** (Exclusion): ein Teil davon, der unberührt bleibt, zum Beispiel für Drucker mit festen Adressen.\n- **Reservierung**: Diese MAC-Adresse bekommt immer diese Adresse.\n- **Mietdauer** (Lease Time): wie lange jemand sie behalten darf. Acht Tage im Büro, zwei Stunden im Gäste-WLAN.\n- **Optionen**: was mitgeschickt wird, etwa das Gateway (3) und die DNS-Server (6).\n\n## Die Frage, die zu Hause bleibt\n\nEin neuer Computer hat keine Adresse, also ruft er allen zu: „Gibt es einen DHCP-Server?“ Das ist ein **Broadcast**, und ein Router leitet Broadcasts nie weiter. Jedes Netzwerk bräuchte also seinen eigenen DHCP-Server. Oder der Router hilft. Ein **DHCP-Relay**, bei Cisco **IP Helper** genannt, horcht auf den Ruf und trägt ihn als gewöhnlichen Brief zum Server im anderen Netzwerk. Im Brief steht, aus welchem Netzwerk der Ruf kam, und so wählt der Server den richtigen Bereich.\n\nBekommt also ein neues VLAN keine Adressen, obwohl der Bereich perfekt ist, frag: Hat der Router den Helper?\n\n## IPv6 kann es allein\n\nMit **SLAAC** (Stateless Address Autoconfiguration) gibt der Router bekannt: „Dieses Netzwerk heißt 2001:db8:30::/64.“ Das Gerät denkt sich die zweite Hälfte aus, prüft, dass niemand sonst sie hat, und ist fertig. Kein Server, keine Liste. Und auch keine Liste für dich, wenn du wissen willst, wer es war."
 },
 "n-relay": {
  "title": "Der Ruf, den niemand hört",
  "body": "Die Kameras haben jetzt ihr eigenes Netzwerk, `10.20.30.0/24`, mit dem Gateway `10.20.30.1`. Aber sie bekommen keine Adressen. Der DHCP-Server `DC01` steht in einem anderen Netzwerk und hat von diesem nie gehört.\n\nZwei Dinge fehlen. **Auf dem Server**: ein Bereich mit einer Spanne und dem Gateway als Option. Halte die ersten zehn Adressen der Spanne mit einem Ausschluss frei, weil der Installateur den Rekordern feste geben will.\n\n**Auf dem Router**: der Helper. `ip helper-address 10.20.0.10` steht auf der Schnittstelle, auf der **gerufen** wird, also auf `Gi0/0.30`, und er nennt den Server. Die Leute setzen ihn gern auf die andere Seite, und dort hilft er niemandem.",
  "task": "Erstelle auf `DC01` den Bereich `Cameras` von `10.20.30.50` bis `10.20.30.99` mit der Maske `255.255.255.0`, schließ `.50` bis `.59` aus, und setz den Router `10.20.30.1`. Setz auf `RTR-HQ` den Helper `10.20.0.10` auf `Gi0/0.30`, und speichere.",
  "key": "Der Helper steht dort, wo gerufen wird.",
  "linux": "`dhcrelay -4 -i eth0.30 10.20.0.10`",
  "anatomy": [
   "die Spanne",
   "und was frei bleibt",
   "das Gateway",
   "trag die Rufe zu diesem Server"
  ]
 },
 "n-dns-time": {
  "title": "Namen und die genaue Zeit",
  "body": "DNS kennst du aus zwei Kursen. Hier stehen die Einträge für die Prüfung an einem Ort:\n\n| Eintrag | Beantwortet die Frage | Beispiel |\n| --- | --- | --- |\n| A | Name zu IPv4-Adresse | web01 ist 10.20.0.30 |\n| AAAA | Name zu IPv6-Adresse | web01 ist 2001:db8::30 |\n| CNAME | ein anderer Name für einen Namen | portal ist web01 |\n| MX | wer nimmt die E-Mail an? | mail, Präferenz 10 |\n| TXT | freier Text, oft um etwas zu beweisen | v=spf1 mx -all |\n| NS | welche Server kennen diese Zone? | dc01, dc02 |\n| PTR | Adresse zu Name, rückwärts | 10.20.0.30 ist web01 |\n\nEine **Forward**-Zone macht aus Namen Adressen, eine **Reverse**-Zone aus Adressen Namen. Der **primäre** Server hält die Zone und darf sie ändern. Der **sekundäre** hat eine Kopie, die er nur lesen darf. Eine **autoritative** Antwort kommt von einem Server, der die Zone selbst hält. Eine **nicht autoritative** kommt von jemandem, der gefragt und es sich gemerkt hat. Und ein **rekursiver** Server nimmt deine Frage, läuft für dich durch die ganze Welt und kommt mit der Antwort zurück.\n\nDie **Hosts-Datei** ist älter als das alles. Jeder Computer liest sie noch immer zuerst, und sie erklärt etwa eines von zehn DNS-Rätseln.\n\n## DNS mit einem Siegel und DNS im Umschlag\n\nDiese drei verwechselt man leicht. **DNSSEC** ist eine *Unterschrift*: Du kannst prüfen, dass niemand die Antwort geändert hat. Lesen kann sie immer noch jeder. **DNS over HTTPS** (DoH) und **DNS over TLS** (DoT) sind ein *Umschlag*: Niemand unterwegs kann sie lesen. DoH benutzt Port 443 und sieht aus wie jede Webseite. DoT benutzt Port 853 und lässt sich erkennen und sperren.\n\n## Die Zeit\n\nGehen die Uhren auseinander, sind Protokolle wertlos, Zertifikate schlagen fehl, und in einer Domäne kann sich niemand anmelden. **NTP** hält sie zusammen, auf ein paar Millisekunden genau. Das **Stratum** sagt, wie weit jemand von der echten Uhr entfernt ist: 1 steht direkt daneben. **PTP** ist viel feiner, unter einer Millionstelsekunde, für Börsen, Stromnetze und Fernsehstudios. **NTS** gibt NTP eine Unterschrift, damit dir niemand eine falsche Zeit schicken kann. Denn wer deine Uhr zurückstellen kann, kann ein abgelaufenes Zertifikat wieder gültig machen."
 },
 "n-records": {
  "title": "Drei Fragen an das Telefonbuch",
  "body": "Ein Kunde sagt, dass eure Mails im Spam-Ordner landen. Bevor du jemanden anrufst, sieh dir an, was deine eigene Domain der Welt erzählt. `Resolve-DnsName` fragt mit `-Type` nach jeder Art von Eintrag, und `nslookup -type=txt` tut dasselbe.\n\nDer **TXT**-Eintrag mit `v=spf1` listet auf, wer für deine Domain E-Mail senden darf. Der **MX**-Eintrag sagt, wer sie empfängt. Und der **PTR**-Eintrag macht aus einer Adresse wieder einen Namen: Frag einfach nach der Adresse statt nach dem Namen. Mailserver prüfen gern, ob die beiden Richtungen zusammenpassen.",
  "task": "Schreib drei Zeilen in `C:\\Reports\\dns.txt`: `Mail: <the server that receives mail>` (der Server, der E-Mail empfängt), `Sender: <the address that may send, from the SPF text>` (die Adresse, die senden darf, aus dem SPF-Text) und `Name: <which name belongs to 10.20.0.11>` (welcher Name zu 10.20.0.11 gehört).",
  "key": "TXT beweist, MX empfängt, PTR geht rückwärts.",
  "linux": "`dig harborpine.example TXT` und `dig -x 10.20.0.11`",
  "anatomy": [
   "über unsere Domain",
   "die freien Texte",
   "rückwärts, von der Adresse zum Namen"
  ]
 },
 "n-records-match": {
  "title": "Welcher Eintrag, welches Wort?",
  "body": "DHCP, DNS und Zeit, alles durcheinander, wie in der Prüfung.",
  "key": "DNSSEC ist ein Siegel, DoH ein Umschlag.",
  "ask": "Wort",
  "rows": [
   [
    "Wohin geht die E-Mail für unsere Domain?",
    "MX"
   ],
   [
    "Welcher Name gehört zu dieser Adresse?",
    "PTR"
   ],
   [
    "Welche Adresse im neuen Protokoll hat dieser Name?",
    "AAAA"
   ],
   [
    "Niemand darf die Antwort unterwegs ändern",
    "DNSSEC"
   ],
   [
    "Niemand darf die Frage unterwegs lesen, über Port 443",
    "DoH"
   ],
   [
    "Uhren, die auf eine Millionstelsekunde übereinstimmen",
    "PTP"
   ],
   [
    "Eine Unterschrift für die Zeit",
    "NTS"
   ],
   [
    "Der DHCP-Server steht in einem anderen Netzwerk",
    "Relay"
   ],
   [
    "Dieser Drucker bekommt immer dieselbe Adresse",
    "Reservierung"
   ],
   [
    "Eine IPv6-Adresse ganz ohne Server",
    "SLAAC"
   ]
  ]
 },
 "n-access": {
  "title": "Wege ins Gebäude",
  "body": "Du sitzt zu Hause, und der Router steht in einem Schrank 200 Meilen entfernt. Wie erreichst du ihn? Und wie erreichst du ihn, wenn genau dieser Router kaputt ist?\n\n## VPN\n\n- **Site-to-Site**: zwei Büros, immer verbunden. Die Leute merken nichts, die Router machen es unter sich aus.\n- **Client-to-Site**: ein Mensch mit einem Programm auf dem Laptop.\n- **Clientless**: ein Mensch mit nichts als einem Browser. Gut für einen fremden Computer und beschränkt auf das, was eine Webseite kann.\n\nBei einem **Split Tunnel** geht nur der Verkehr für die Firma durch das VPN, und das Video geht direkt ins Internet. Schnell, aber die Firma sieht den Rest nicht. Bei einem **Full Tunnel** geht alles durch die Firma. Sicherer, langsamer, und die Leitung der Firma bezahlt das Video.\n\n## Zum Gerät\n\n- **SSH**: Text, verschlüsselt. Dein üblicher Weg.\n- **GUI**: eine Webseite, für Leute, die gern klicken, und für Firewalls mit tausend Regeln.\n- **API**: für Programme. Ein Skript klickt nicht.\n- **Konsole**: ein Kabel direkt ins Gerät. Sie funktioniert auch, wenn nichts anderes geht, weil sie kein Netzwerk braucht.\n\n## Der Torwächter\n\nEine **Jump Box** (oder ein Jump Host) ist ein gut geschützter Computer, über den jeder Administrator gehen muss. Die Geräte nehmen nur von ihm Verbindungen an. So gibt es eine Tür zu bewachen und einen Ort, an dem alles protokolliert wird. `ADM01` ist die Jump Box dieser Firma.\n\n## Der zweite Weg\n\n**In-Band**: Du verwaltest das Netzwerk durch das Netzwerk selbst. Bequem, und es endet genau dann, wenn du es am meisten brauchst. **Out-of-Band**: ein getrennter Weg, zum Beispiel ein Konsolenserver mit einem Mobilfunkmodem. Er kostet jeden Monat ein wenig. An dem Tag, an dem du dich mit einer falschen Zeile selbst ausgesperrt hast, erspart er dir eine Fahrt von 200 Meilen."
 },
 "n-access-match": {
  "title": "Welcher Weg hinein?",
  "body": "Für jede Lage passt ein Weg am besten.",
  "key": "In-Band endet genau dann, wenn du es brauchst.",
  "ask": "Weg hinein",
  "rows": [
   [
    "Filiale und Zentrale, Tag und Nacht verbunden",
    "Site-to-Site-VPN"
   ],
   [
    "Eine Beraterin mit einem fremden Laptop und nur einem Browser",
    "Clientless VPN"
   ],
   [
    "Der gesamte Verkehr des Laptops muss durch unsere Firewall",
    "Full Tunnel"
   ],
   [
    "Das Videogespräch soll nicht durch die Firma gehen",
    "Split Tunnel"
   ],
   [
    "Der Router antwortet auf keiner Adresse mehr, und du stehst daneben",
    "Konsolenkabel"
   ],
   [
    "Ein Skript fragt 300 Geräte nach ihrer Version",
    "API"
   ],
   [
    "Alle Administratoren müssen über einen bewachten Computer",
    "Jump Box"
   ],
   [
    "Ein Mobilfunkmodem für den Tag, an dem die Hauptleitung tot ist",
    "Out-of-Band-Verwaltung"
   ]
  ]
 },
 "n6-check": {
  "title": "Wissenstest: Dienste und Wege hinein",
  "q": [
   [
    "Ein neues VLAN bekommt keine Adressen. Der DHCP-Server steht in einem anderen Netzwerk, und sein Bereich stimmt. Was fehlt?",
    [
     "Ein Relay auf dem Router",
     "Eine Reservierung für den Router",
     "Ein zweiter Bereich für den Server",
     "Eine längere Mietdauer"
    ],
    "Broadcasts kommen nicht über einen Router."
   ],
   [
    "Wo konfigurierst du den IP Helper?",
    [
     "Auf der Schnittstelle zu den Clients",
     "Auf der Schnittstelle zum Server",
     "Auf dem DHCP-Server selbst",
     "Auf jedem Client im VLAN"
    ],
    "Der Helper steht dort, wo gerufen wird."
   ],
   [
    "Ein Gastnetzwerk hat 250 Adressen, und jeden Tag kommen tausend Leute vorbei. Was änderst du zuerst?",
    [
     "Die Mietdauer verkürzen",
     "Die Mietdauer verlängern",
     "Die DNS-Option löschen",
     "Für jeden eine Reservierung anlegen"
    ],
    "Wer gegangen ist, soll seine Adresse bald zurückgeben."
   ],
   [
    "Wie bekommt ein Gerät mit SLAAC eine IPv6-Adresse?",
    [
     "Der Router nennt das Netzwerk, das Gerät ergänzt den Rest",
     "Der Server wählt eine freie Adresse und schreibt sie auf",
     "Der Administrator tippt die Adresse in das Gerät",
     "Der DNS-Server leitet die Adresse aus dem Namen ab"
    ],
    "Ohne Server und ohne Liste."
   ],
   [
    "Zehn Adressen mitten in einem Bereich gehören Maschinen mit festen Adressen. Was konfigurierst du?",
    [
     "Einen Ausschluss",
     "Ein Relay",
     "Einen Superscope",
     "Einen PTR-Eintrag"
    ],
    "Der Server lässt sie in Ruhe."
   ],
   [
    "Welcher Eintrag macht aus 10.20.0.30 wieder einen Namen?",
    [
     "PTR",
     "CNAME",
     "TXT",
     "NS"
    ],
    "Er wohnt in der Reverse-Zone."
   ],
   [
    "nslookup sagt „Non-authoritative answer“. Was heißt das?",
    [
     "Die Antwort kommt aus einem Gedächtnis",
     "Die Antwort ist wahrscheinlich falsch",
     "Der Server darf nicht antworten",
     "Der Name hat überhaupt keine Adresse"
    ],
    "Jemand hat vorher gefragt, und der Server hat es sich gemerkt."
   ],
   [
    "Wovor schützt DNSSEC?",
    [
     "Vor einer geänderten Antwort",
     "Vor einem neugierigen Leser",
     "Vor einem langsamen DNS-Server",
     "Vor einer abgelaufenen Domain"
    ],
    "Es ist ein Siegel, kein Umschlag."
   ],
   [
    "Du willst verschlüsseltes DNS im Büro sperren. Warum ist DoT leichter zu sperren als DoH?",
    [
     "Es hat seinen eigenen Port, 853",
     "Es hat gar keine Verschlüsselung",
     "Es funktioniert nur mit IPv6",
     "Es braucht jedes Mal eine Anmeldung"
    ],
    "DoH sieht aus wie jede Webseite auf 443."
   ],
   [
    "Ein Stromversorger braucht Uhren, die auf weniger als eine Mikrosekunde übereinstimmen. Welches Protokoll?",
    [
     "PTP",
     "NTP",
     "NTS",
     "SNTP"
    ],
    "NTP erreicht Millisekunden."
   ],
   [
    "Mails von deiner Domain werden als Spam behandelt. Welcher Eintrag listet auf, wer senden darf?",
    [
     "TXT",
     "MX",
     "PTR",
     "AAAA"
    ],
    "Der SPF-Text. MX sagt, wer empfängt."
   ],
   [
    "Der Laptop zu Hause schickt nur den Firmenverkehr durch das VPN. Wie heißt das?",
    [
     "Split Tunnel",
     "Full Tunnel",
     "Clientless Tunnel",
     "Site-to-Site-Tunnel"
    ],
    "Der Rest geht direkt ins Internet."
   ],
   [
    "Du hast die Firewall geändert, und jetzt klappt keine Netzwerkverbindung mehr zu ihr. Was geht noch?",
    [
     "Der Konsolenport",
     "Die SSH-Sitzung",
     "Die Weboberfläche",
     "Die API"
    ],
    "Er braucht kein Netzwerk."
   ],
   [
    "Warum benutzen Firmen eine Jump Box?",
    [
     "Eine bewachte Tür und ein Ort zum Protokollieren",
     "Sie macht die Verbindungen viel schneller",
     "Sie ersetzt die Kennwörter der Geräte",
     "Sie funktioniert, wenn das Netzwerk ausgefallen ist"
    ],
    "Die Geräte nehmen niemanden sonst an."
   ],
   [
    "Was ist der Vorteil von Out-of-Band-Verwaltung?",
    [
     "Sie funktioniert, wenn das Hauptnetzwerk ausgefallen ist",
     "Sie ist billiger als der übliche Weg",
     "Sie braucht weder Anmeldung noch Kennwort",
     "Sie macht das Hauptnetzwerk schneller"
    ],
    "In-Band endet genau dann, wenn du es brauchst."
   ]
  ]
 }
};
