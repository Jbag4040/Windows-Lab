/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a5, de. The fields are explained at fill() in js/i18n.js.
export default {
 "a-malware": {
  "title": "Wer im Keller wohnt",
  "body": "„Ich habe einen Virus“ sagt jeder, der anruft. Meistens ist es etwas anderes, und es lohnt sich zu wissen, was, denn jedes dieser Tiere will etwas anderes.\n\n- **Virus**: hängt an einer Datei und verbreitet sich, wenn jemand sie öffnet.\n- **Trojaner**: sieht aus wie ein Geschenk. Ein kostenloses Spiel, ein PDF-Konverter, und darin sitzt jemand anders.\n- **Ransomware**: verschlüsselt alles und verlangt Geld. Wirklich hilft nur eine Sicherung, die sie nicht erreichen konnte.\n- **Spyware** beobachtet, **Keylogger** zeichnen jede Taste auf, und **Stalkerware** ist Spyware, die jemand auf einem Telefon installiert hat, um den Partner zu kontrollieren.\n- **Rootkit**: versteckt sich so tief im System, dass Windows selbst dich darüber belügt. Neu installieren.\n- **Bootsektorvirus**: startet, bevor Windows es tut. Dagegen wurde Secure Boot erfunden.\n- **Kryptominer**: will nichts von dir außer Strom. Der Lüfter ist laut und der Computer langsam, Tag und Nacht.\n- **Dateilos**: lebt nur im Arbeitsspeicher und benutzt Werkzeuge wie PowerShell. Es gibt keine Datei zu finden, und deshalb sind die Protokolle so wichtig.\n- **Adware** und **PUPs**, möglicherweise unerwünschte Programme: die Symbolleiste, die jemand mit *Weiter, Weiter, Weiter* angenommen hat.\n\nWenn dir eine Kollegin erzählt, dass sie auf ihrem Telefon eine Ortungs-App gefunden hat und Angst vor dem Menschen hat, der sie installiert hat, lösch sie nicht einfach. Sie kann ein Beweis sein, und das Löschen kann diesen Menschen warnen. Frag, was sie will, und hilf ihr, eine professionelle Beratungsstelle zu finden. Anrufen sollte sie dort von einem anderen Telefon aus.\n\n## Wer hilft\n\n- **Antivirus** und **Anti-Malware**: kennen das Bekannte.\n- **EDR**, Erkennung und Reaktion am Endgerät: beobachtet das *Verhalten* eines Computers, schlägt Alarm und kann ihn isolieren. **XDR** verbindet das mit E-Mail, Netzwerk und Cloud. **MDR** ist EDR mit Menschen: Ein Team von außen sieht nachts nach den Alarmen, während du schläfst.\n- **E-Mail-Sicherheitsgateway**: sortiert E-Mails aus, bevor sie ankommen.\n- **Software-Firewall**: blockiert, worum niemand gebeten hat.\n- **Wiederherstellungsumgebung**, in der Prüfung auch *Recovery Console*: repariert von außen, während das kranke Windows schläft.\n- **Benutzerschulung**, mit **Anti-Phishing-Training**: der billigste Schutz von allen. Nicht mit Strafe. Wer für einen Klick bestraft wird, verschweigt den nächsten.\n- **Das System neu installieren**: klingt nach Niederlage und ist oft der schnellste und einzig sichere Weg."
 },
 "a-tricks": {
  "title": "Die Kunst, hereingelassen zu werden",
  "body": "Warum sollte jemand ein Schloss aufbrechen, wenn er nach dem Schlüssel fragen kann? **Social Engineering** greift Menschen an und nicht Computer. Es arbeitet mit vier Gefühlen: Eile, Angst, Hilfsbereitschaft und Respekt vor dem Chef.\n\n- **Phishing**: eine E-Mail an Tausende. **Spear-Phishing**: eine E-Mail nur an dich, mit deinem Namen und deinem Projekt. **Whaling**: dasselbe, aber das Ziel ist die Geschäftsleitung.\n- **Vishing**: mit der Stimme, am Telefon. **Smishing**: per SMS. **QR-Code-Phishing**: ein Aufkleber mit falschem Code auf der Parkuhr.\n- **Kompromittierte Geschäfts-E-Mail** (BEC): Die E-Mail kommt wirklich aus dem Postfach des Chefs, weil es übernommen wurde. „Bitte bezahlen Sie diese Rechnung heute, ich bin in einer Besprechung.“ Die Antwort ist immer ein Anruf bei einer Nummer, die du schon hast.\n- **Sich als jemand ausgeben**: „Ich bin von der Aufzugsfirma.“ **Tailgating**: hinter jemandem hineingehen. **Shoulder Surfing**: über die Schulter mitlesen. **Dumpster Diving**: im Müll lesen, also schreddere Papier.\n\n## Angriffe auf die Maschine\n\n- **DoS** und **DDoS**: so viele Anfragen, dass ein Server zusammenbricht. Das zweite D heißt, dass sie von Tausenden Computern kommen.\n- **Böser Zwilling** (Evil Twin): ein WLAN mit demselben Namen wie das echte und einem stärkeren Signal. **On-Path-Angriff**: Jemand sitzt in der Mitte und liest mit.\n- **Spoofing**: ein falscher Absender, eine falsche Adresse, eine falsche Nummer auf dem Display.\n- **Brute Force** probiert alle Kombinationen, und ein **Wörterbuchangriff** probiert die beliebten zuerst. Gegen beide: Länge, Sperre, MFA.\n- **SQL-Injection**: Befehle für die Datenbank, in ein Suchfeld getippt. **Cross-Site-Scripting** (XSS): ein fremdes Skript in einer Seite, der du vertraust.\n- **Zero-Day**: eine Lücke, für die es noch kein Update gibt. **Lieferkettenangriff**: Der Angreifer kommt nicht zu dir, sondern in ein Programm, dem du vertraust, und trifft mit dessen nächstem Update ein.\n- **Innentäter**: jemand mit einem echten Konto. Es kann Wut sein, und viel öfter ist es Unachtsamkeit.\n\n## Offene Fenster\n\nSysteme ohne Updates (**ungepatcht**), ohne Antivirus oder Firewall (**ungeschützt**), nach ihrem Lebensende (**EOL**) und solche, die sich nicht an die Regeln der Firma halten (**nicht konform**). Und **BYOD**, bring your own device: private Telefone mit Firmen-E-Mail und mit den Spielen der Kinder."
 },
 "a-tricks-match": {
  "title": "Was war das?",
  "body": "Zehn Meldungen aus einer Woche am Helpdesk. Gib jeder ihren Namen. In einem Ticket entscheidet der richtige Name, wer geweckt wird.",
  "key": "Eile, Angst, Hilfsbereitschaft, Respekt. Benutzt eine Nachricht eines davon, werde langsamer.",
  "ask": "Angriff",
  "rows": [
   [
    "„Ihr Paket konnte nicht zugestellt werden“, als SMS mit einem Link",
    "Smishing"
   ],
   [
    "Jemand von „Microsoft“ ruft an und will sich mit dem Computer verbinden",
    "Vishing"
   ],
   [
    "Die E-Mail geht nur an die Finanzchefin und erwähnt die Vorstandssitzung von gestern",
    "Whaling"
   ],
   [
    "Ein Mann mit zwei Kartons: „Könnten Sie mir die Tür aufhalten?“",
    "Tailgating"
   ],
   [
    "Im Café gibt es zwei Netzwerke mit demselben Namen",
    "Böser Zwilling"
   ],
   [
    "Der Webserver bekommt 900.000 Anfragen pro Minute aus 60 Ländern",
    "DDoS"
   ],
   [
    "Im Suchfeld des Shops: `' OR 1=1 --`",
    "SQL-Injection"
   ],
   [
    "4.000 fehlgeschlagene Anmeldungen für ein Konto, mit Wörtern aus einer Liste",
    "Wörterbuchangriff"
   ],
   [
    "Das signierte Update eines vertrauten Programms enthält Schadsoftware",
    "Lieferkettenangriff"
   ],
   [
    "Das echte Postfach des Direktors bittet um eine schnelle Zahlung auf ein neues Konto",
    "Kompromittierte Geschäfts-E-Mail"
   ]
  ],
  "after": "Ein Angriff mit dem richtigen Namen bekommt die richtige Hilfe. „Etwas Seltsames“ bekommt einen Platz am Ende der Schlange."
 },
 "a-tensteps": {
  "title": "Zehn Schritte, und die Reihenfolge zählt",
  "body": "Das ist das Lernziel mit der größten Aussicht auf eine Frage, in der du etwas in die richtige Reihenfolge bringen musst. Lies es einmal als Geschichte, und du musst es nie auswendig lernen.\n\nDer Computer der Nachbarin zeigt auf jeder Seite Gutscheine.\n\n- **1. Die Symptome untersuchen und bestätigen.** Ist es überhaupt Schadsoftware? Sieh hin, bevor du handelst, und schreib auf, was du siehst.\n- **2. Das System unter Quarantäne stellen.** Zieh das Netzwerkkabel, schalte das WLAN aus. Was dort sitzt, darf nicht nach Hause telefonieren und die anderen Computer nicht besuchen.\n- **3. Die Systemwiederherstellung abschalten**, in Windows Home. Sonst schläft die Schadsoftware in einem Wiederherstellungspunkt und kommt im Frühling zurück.\n- **4. Das infizierte System bereinigen.** Jetzt beginnt das Putzen: Schritte 5 und 6.\n- **5. Die Anti-Malware-Software aktualisieren.** Eine alte Liste kennt den neuen Dieb nicht. Nimm ein Gastnetz, das nur ins Internet führt, oder trag die Definitionen auf einem Stick hinüber.\n- **6. Scannen und entfernen**, im **abgesicherten Modus** oder aus einer **Vorinstallationsumgebung**, wenn sie sich wehrt.\n- **7. Neu aufspielen oder neu installieren**, wenn sie sich nicht entfernen lässt oder du nicht sicher sein kannst.\n- **8. Scans planen und Updates ausführen**, damit es nicht wieder passiert.\n- **9. Die Systemwiederherstellung einschalten und einen Wiederherstellungspunkt erstellen**, diesmal einen sauberen.\n- **10. Den Endbenutzer aufklären.** Freundlich, in zwei Sätzen. „Das Gutscheinprogramm war das Geschenk mit dem Dieb darin. Rufen Sie mich nächstes Mal an, bevor Sie auf Weiter klicken.“\n\nDie zwei beliebtesten Fehler: mit dem Scan zu beginnen, während der Computer noch mit allen anderen verbunden ist. Und Schritt 3 zu vergessen und sich dann über Schritt 9 zu wundern. Einen sauberen Wiederherstellungspunkt gibt es nicht, solange die schmutzigen noch da sind."
 },
 "a-ten-order": {
  "title": "Bring die zehn Schritte in Ordnung",
  "body": "Genau das kann in der Prüfung als Liste zum Sortieren erscheinen. Gib jedem Schritt seine Nummer.",
  "key": "Hinsehen, isolieren, kein Zurück, putzen, schützen, erklären.",
  "ask": "Schritt",
  "rows": [
   "Die Symptome untersuchen und bestätigen | 1",
   "Das infizierte System unter Quarantäne stellen | 2",
   "Die Systemwiederherstellung abschalten | 3",
   "Mit der Bereinigung des infizierten Systems beginnen | 4",
   "Die Anti-Malware-Software aktualisieren | 5",
   "Scannen und Gefundenes entfernen, wenn nötig im abgesicherten Modus | 6",
   "Neu aufspielen oder neu installieren, wenn es sich nicht entfernen lässt | 7",
   "Scans planen und Updates ausführen | 8",
   "Die Systemwiederherstellung einschalten und einen Wiederherstellungspunkt erstellen | 9",
   "Den Endbenutzer aufklären | 10"
  ],
  "after": "Wenn du die Nummern vergisst, erzähl dir die Geschichte der Nachbarin. Die Reihenfolge erklärt sich selbst."
 },
 "a-sc-coupons": {
  "title": "Gutscheine für alle",
  "body": "Ein kleines Buchhaltungsbüro um die Ecke, drei Leute, keine IT. Mrs. Abernathy hat dir ihren Computer gebracht. „Er ist so langsam, und überall sind Gutscheine. Mein Neffe hat etwas installiert, um Geld zu sparen.“\n\nMach es in der Reihenfolge der zehn Schritte. Für das Update brauchst du kurz das Internet: Das Kabel hier führt in ein Gastnetz, das mit nichts anderem verbunden ist. Nimm den Computer also zuerst vom Netz und verbinde ihn später für das Update wieder.",
  "key": "Isoliere, bevor du putzt, und schließ den Rückweg, bevor du feierst. Schritt zehn ist ein freundlicher Satz an den Neffen.",
  "hint": "Zuerst hinsehen: Get-MpThreatDetection, Get-Process und der Run-Schlüssel in der Registrierung. Dann die zehn Schritte, einer nach dem anderen.",
  "goals": [
   "Der Netzwerkadapter wurde abgeschaltet, bevor etwas bereinigt wurde, und funktioniert am Ende wieder.",
   "Die alten Wiederherstellungspunkte sind weg: Die Systemwiederherstellung wurde abgeschaltet.",
   "Die Definitionen von Defender sind aktuell, und danach ist ein Scan gelaufen.",
   "Die Schadsoftware läuft nicht, ihre Datei ist weg, und sie startet nicht wieder mit Windows.",
   "Defender scannt jede Woche an einem festen Tag.",
   "Die Systemwiederherstellung ist wieder an, mit einem neuen und sauberen Wiederherstellungspunkt."
  ]
 },
 "a5-check": {
  "title": "Wissenstest: Schadsoftware und Angriffe",
  "q": [
   [
    "Ein Computer ist Tag und Nacht langsam, der Lüfter ist laut, und nichts wurde gestohlen oder verschlüsselt. Was vermutest du?",
    [
     "Einen Kryptominer",
     "Ransomware",
     "Einen Keylogger",
     "Einen Bootsektorvirus"
    ],
    "Er will nur Rechenzeit."
   ],
   [
    "Das Antivirenprogramm findet keine Datei, aber die Protokolle zeigen seltsame PowerShell-Befehle, die aus dem Arbeitsspeicher gestartet wurden. Was ist das?",
    [
     "Dateilose Schadsoftware",
     "Adware",
     "Ein Bootsektorvirus",
     "Ein PUP"
    ],
    "Sie benutzt, was Windows schon hat. Deshalb ist Protokollierung so wichtig."
   ],
   [
    "Eine Firma mit zwei Leuten in der IT will, dass auch nachts jemand auf Alarme reagiert. Was passt?",
    [
     "MDR",
     "Eine Software-Firewall",
     "Antivirus auf jedem Computer",
     "Ein E-Mail-Gateway"
    ],
    "Managed Detection and Response: die Technik von EDR, mit einem Team von außen."
   ],
   [
    "Alle Dateien haben eine neue Erweiterung, und ein Text verlangt Geld. Wie bekommt man die Daten am besten zurück?",
    [
     "Aus einer Sicherung, die nicht verbunden war",
     "Mit der Systemwiederherstellung",
     "Durch Bezahlen, denn das ist garantiert",
     "Mit der Datenträgerbereinigung"
    ],
    "Nach einer Zahlung garantiert niemand etwas. Und Ransomware sucht auch nach verbundenen Sicherungen."
   ],
   [
    "Auf einem Computer wird ein Rootkit gefunden. Was ist der sicherste Weg?",
    [
     "Das System neu installieren",
     "Ein schneller Scan",
     "Die Browserdaten löschen",
     "Das Hintergrundbild und das Kennwort ändern"
    ],
    "Es belügt das System über sich selbst. Du kannst nicht sicher sein, dass es weg ist."
   ],
   [
    "Eine E-Mail aus dem echten Postfach des Direktors bittet die Buchhalterin um eine dringende Überweisung. Was sollte sie tun?",
    [
     "Den Direktor unter einer Nummer anrufen, die sie schon hat",
     "Auf die E-Mail antworten und fragen, ob sie echt ist",
     "Bezahlen, denn der Absender ist echt",
     "Sie an alle Kollegen weiterleiten"
    ],
    "Wurde das Postfach übernommen, beantwortet der Angreifer auch die E-Mail."
   ],
   [
    "Gäste eines Hotels treten einem Netzwerk namens „Hotel-WiFi“ bei. Es gehört zu einem Laptop in der Lobby. Was ist das?",
    [
     "Ein böser Zwilling",
     "Ein Zero-Day-Angriff",
     "Smishing",
     "Ein Wörterbuchangriff"
    ],
    "Derselbe Name und ein stärkeres Signal. Ein VPN hilft."
   ],
   [
    "Was ist ein Zero-Day-Angriff?",
    [
     "Ein Angriff durch eine Lücke, für die es noch kein Update gibt",
     "Ein Angriff, der am Tag nach einem neuen Update beginnt",
     "Ein Angriff, der in weniger als vierundzwanzig Stunden vorbei ist",
     "Ein Angriff auf einen Computer, der noch im Karton liegt"
    ],
    "Der Hersteller hatte null Tage Zeit, sie zu schließen."
   ],
   [
    "Welche Maßnahme hilft am besten gegen Brute-Force-Angriffe auf Konten?",
    [
     "Eine Sperre nach Fehlversuchen, zusammen mit MFA",
     "Eine versteckte SSID, zusammen mit einem starken WLAN-Signal",
     "Ein Benutzername, der länger ist als das Kennwort",
     "Ein Bildschirmschoner, der nach fünf Minuten startet"
    ],
    "Nach fünf Versuchen ist Schluss, und ein erratenes Kennwort allein reicht nicht."
   ],
   [
    "Jemand findet im Müll hinter dem Gebäude ausgedruckte Kundenlisten. Welcher Angriff war das, und was hilft?",
    [
     "Dumpster Diving, und ein Schredder",
     "Tailgating, und eine Schleuse",
     "Spoofing, und eine Firewall",
     "Vishing, und Schulung"
    ],
    "Auch Papier ist Daten."
   ],
   [
    "Du hast bestätigt, dass ein Computer infiziert ist. Was ist der nächste Schritt?",
    [
     "Ihn unter Quarantäne stellen",
     "Die Anti-Malware-Software aktualisieren",
     "Ihn scannen",
     "Den Benutzer aufklären"
    ],
    "Zuerst darf er niemand anderem schaden."
   ],
   [
    "Warum wird die Systemwiederherstellung vor der Bereinigung abgeschaltet?",
    [
     "Damit die Schadsoftware nicht in einem Wiederherstellungspunkt überlebt",
     "Damit der Scan mehr freien Platz auf dem Datenträger hat",
     "Damit der Benutzer die Arbeit des Technikers nicht rückgängig macht",
     "Damit Windows seine Updates wieder herunterladen kann"
    ],
    "Beim Abschalten werden die alten Punkte gelöscht."
   ],
   [
    "Die Schadsoftware verhindert den Scan, solange Windows normal läuft. Was versuchst du?",
    [
     "Im abgesicherten Modus oder aus einer Vorinstallationsumgebung scannen",
     "Den Scan wiederholen, bis er eines Tages bis zum Ende läuft",
     "Das Antivirenprogramm deinstallieren und ein anderes installieren",
     "Den Computer in eine Domäne aufnehmen und von dort scannen"
    ],
    "Wenn Windows schläft, schläft die Schadsoftware auch."
   ],
   [
    "Was ist der letzte der zehn Schritte?",
    [
     "Den Endbenutzer aufklären",
     "Einen Wiederherstellungspunkt erstellen",
     "Scans planen",
     "Das Ticket schließen"
    ],
    "Sonst seht ihr euch nächsten Monat wieder."
   ],
   [
    "Nach der Bereinigung willst du einen Wiederherstellungspunkt erstellen. Welcher Schritt kommt direkt davor?",
    [
     "Die Systemwiederherstellung wieder einschalten",
     "Den Computer unter Quarantäne stellen",
     "Die Anti-Malware-Software aktualisieren",
     "Windows neu installieren"
    ],
    "Du hast sie in Schritt 3 abgeschaltet."
   ]
  ]
 }
};
