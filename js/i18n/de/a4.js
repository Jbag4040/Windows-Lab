/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a4, de. The fields are explained at fill() in js/i18n.js.
export default {
 "a-locks": {
  "title": "Fünf Türen vor der Tastatur",
  "body": "Das beste Kennwort der Welt hilft nicht, wenn jemand den Server unter dem Arm aus dem Gebäude trägt. Sicherheit beginnt auf dem Parkplatz und geht von dort nach innen. Gehen wir mit.\n\n## Um das Gebäude herum\n\n**Poller** sind die kurzen Pfosten, die ein Auto aufhalten. **Zäune**, **Beleuchtung**, **Videoüberwachung**, **Bewegungsmelder** und **Alarmanlagen** sorgen dafür, dass niemand ungesehen ankommt. **Wachleute** können, was kein Sensor kann: etwas seltsam finden.\n\n## In das Gebäude hinein\n\nEin **Ausweisleser** öffnet die Tür, und die Tür schreibt auf, wer es war. Eine **Personenschleuse** ist ein kleiner Raum mit zwei Türen. Die zweite öffnet sich erst, wenn die erste zu ist, und nur für eine Person. Sie ist die Antwort auf den freundlichen Mann mit zwei Kaffees in den Händen, der dir hineinfolgt. **Magnetometer** finden Metall. **Türschlösser** schützen Räume, und **Geräteschlösser** binden den Laptop an den Schreibtisch.\n\nWas du *hast*, öffnet Türen: **Schlüssel**, **Schlüsselanhänger**, **Smartcards** und der **mobile digitale Schlüssel** auf deinem Telefon. Was du *bist*, öffnet sie auch: **Biometrie**, mit einem **Fingerabdruckleser**, einem **Handflächenscanner**, einem **Netzhautscanner**, **Gesichtserkennung** (FRT) oder **Stimmerkennung**. Ein gestohlenes Kennwort lässt sich ändern. Ein gestohlener Fingerabdruck nicht, und deshalb ist Biometrie ein guter erster Schlüssel und ein schlechter einziger.\n\n## In das System hinein\n\n- **Geringste Rechte**: Jeder bekommt, was die Arbeit braucht, und nichts aus Bequemlichkeit.\n- **Zero Trust**: Im Gebäude oder im Netzwerk zu sein beweist nichts. Jeder Zugriff wird geprüft, jedes Mal.\n- **Zugriffssteuerungsliste** (ACL): die Gästeliste einer Datei, einer Freigabe oder eines Routers. Wer nicht darauf steht, bleibt draußen.\n- **MFA**, mehrstufige Authentifizierung: zwei *verschiedene* Arten von Beweis. Kennwort plus PIN ist kein MFA, weil beides etwas ist, das du weißt.\n- **SSO**, einmaliges Anmelden: einmal anmelden, und alle Türen gehen auf. **SAML** ist eine Sprache, in der eine Firma der anderen sagt: „Ich kenne diese Person, lass sie herein.“\n- **Just-in-Time-Zugriff** und **PAM**, die Verwaltung privilegierter Zugriffe: Administratorrechte für zwei Stunden, mit einem Grund, und dann sind sie weg.\n- **IAM**, Identitäts- und Zugriffsverwaltung: die Ordnung hinter allen Konten, vom ersten Tag bis zum letzten. **Verzeichnisdienste** wie Active Directory sind ihr Adressbuch.\n- **MDM** verwaltet Telefone und Laptops aus der Ferne. **DLP**, der Schutz vor Datenverlust, hält die E-Mail mit vierhundert Kreditkartennummern an, bevor sie die Firma verlässt.\n\n## Der zweite Faktor, von gut nach schwach\n\nEin **Hardwaretoken** oder ein Passkey auf einem Sicherheitsschlüssel: das Beste, weil er auf einer falschen Webseite gar nicht erst funktioniert. Dann eine **Authenticator-App** mit einem **TOTP**, einem zeitbasierten Einmalkennwort, das alle 30 Sekunden wechselt. Dann das **Einmalkennwort** (OTP) per **SMS** oder **Anruf**: besser als nichts, aber Telefonnummern kann man stehlen. Und zuletzt ein Code per **E-Mail**, der wenig hilft, wenn genau das Postfach gestohlen wurde."
 },
 "a-factor-match": {
  "title": "Was für ein Beweis ist das?",
  "body": "MFA braucht zwei verschiedene Arten. Also musst du sie auseinanderhalten können, und zwar schnell.",
  "key": "Zwei Kennwörter sind ein Faktor. Der zweite Beweis muss von anderer Art sein.",
  "ask": "Art",
  "rows": [
   [
    "Ein Kennwort",
    "Etwas, das du weißt"
   ],
   [
    "Ein Fingerabdruck",
    "Etwas, das du bist"
   ],
   [
    "Eine Smartcard",
    "Etwas, das du hast"
   ],
   [
    "Eine PIN",
    "Etwas, das du weißt"
   ],
   [
    "Der Code aus einer Authenticator-App",
    "Etwas, das du hast"
   ],
   [
    "Ein Scan der Netzhaut",
    "Etwas, das du bist"
   ],
   [
    "Ein USB-Sicherheitsschlüssel",
    "Etwas, das du hast"
   ],
   [
    "Der Name deines ersten Hundes",
    "Etwas, das du weißt"
   ]
  ],
  "after": "Der Code aus der App zählt als etwas, das du *hast*, weil er beweist, dass du das Telefon in der Hand hältst. Und den Namen deines ersten Hundes kennt jeder, der dein Profil liest."
 },
 "a-winsec": {
  "title": "Windows, und wer darin was darf",
  "body": "Teil 1 und Teil 2 dieses Labors haben dir Berechtigungen, Gruppen, BitLocker, Defender und Active Directory mit Befehlen beigebracht. Die Prüfung fragt nach denselben Dingen in der Sprache der Fenster. Hier sind die Stücke, die noch fehlen.\n\n## Konten\n\n- Ein **lokales Konto** gibt es auf einem Computer. Ein **Microsoft-Konto** verbindet mehrere und bringt OneDrive, den Store und einen Wiederherstellungsschlüssel mit.\n- **Standardbenutzer**: arbeitet und ändert nur, was ihm gehört. **Administrator**: darf alles ändern. **Gast**: ausgeschaltet, und so soll es bleiben. **Hauptbenutzer**: eine Gruppe aus der Zeit von Windows XP, die heute kaum mehr Rechte hat als ein Standardbenutzer.\n- Du arbeitest als Standardbenutzer, und wenn etwas mehr braucht, fragt die **Benutzerkontensteuerung** (UAC). **Als Administrator ausführen** stellt dieselbe Frage mit Absicht.\n\n## Anmelden\n\n**Windows Hello** meldet dich mit einer **PIN**, einem **Fingerabdruck** oder deinem **Gesicht** an. Viele finden die PIN seltsam: kürzer als ein Kennwort, und sicherer? Ja. Sie funktioniert nur auf diesem einen Gerät und öffnet einen Schlüssel im TPM. Wer deine PIN sieht, braucht immer noch deinen Laptop. Das ist der Gedanke hinter **kennwortlos**: Was nie gesendet wird, kann unterwegs nicht gestohlen werden. Mit **SSO** öffnet diese eine Anmeldung auch die E-Mails und die Freigaben.\n\n## Rechte an Dateien\n\n**NTFS-Berechtigungen** gelten immer. **Freigabeberechtigungen** gelten nur für die, die durchs Netzwerk kommen. Stehen beide im Weg, gewinnt die strengere. **Vererbung** heißt, dass ein Ordner seine Rechte an alles darin weitergibt. **Attribute** wie *schreibgeschützt* und *versteckt* sind keine Sicherheit. Sie sind ein Zettel, auf dem „bitte nicht“ steht.\n\n## Verschlüsselung\n\n**BitLocker** verschlüsselt ein ganzes Laufwerk, und **BitLocker To Go** tut dasselbe für einen USB-Stick. **EFS**, das verschlüsselnde Dateisystem, verschlüsselt einzelne Dateien und Ordner für einen Benutzer. Bei EFS gehört der Schlüssel zum *Konto*. Setzt jemand das Kennwort eines lokalen Kontos mit Gewalt zurück oder löscht das Konto, sind die Dateien endgültig weg. Exportiere vorher das Zertifikat.\n\n## Active Directory in sechs Sätzen\n\nEin Computer **tritt der Domäne bei** und bekommt von dort seine Regeln. Konten wohnen in **Organisationseinheiten** (OUs), und für diese gilt die **Gruppenrichtlinie**. Du **verschiebst** ein Konto in eine andere OU, und andere Regeln gelten. Rechte gibt man **Sicherheitsgruppen**, nie einzelnen Personen. Ein **Anmeldeskript** läuft bei jeder Anmeldung, und ein **Basisordner** ist ein privater Ordner auf dem Server mit eigenem Buchstaben. Die **Ordnerumleitung** verlegt *Dokumente* und *Desktop* auf den Server, damit ein kaputter Laptop nur ein kaputter Laptop ist.\n\n## Defender und die Firewall\n\nDefender braucht aktuelle **Definitionen**, und wenn ein anderes Antivirenprogramm installiert ist, tritt er von selbst zur Seite. Die Firewall wird für jedes Profil ein- und ausgeschaltet, und dazwischen liegt die richtige Antwort: eine Regel für **einen Port** oder **eine Anwendung**."
 },
 "a-homefolder": {
  "title": "Ein Schreibtisch, eine Schublade und ein Skript",
  "body": "Lucia Santos wechselt vom Lager in den Vertrieb. In Active Directory sind das drei Dinge, und zwei davon werden gern vergessen. Das Konto zieht in die **Organisationseinheit** ihrer neuen Abteilung, denn dort hängen die Gruppenrichtlinien. Sie wird Mitglied der **Sicherheitsgruppe** des Vertriebs, denn dort hängen die Ordner. Und sie bekommt ihren **Basisordner** und das **Anmeldeskript** der Abteilung.\n\n`Move-ADObject` verschiebt ein Objekt und will seinen genauen Ort wissen, deshalb leitest du den Benutzer über die Pipe hinein. `Set-ADUser` setzt den Basisordner (`-HomeDirectory`), dessen Buchstaben (`-HomeDrive`) und das Skript (`-ScriptPath`). Vom Skript gibst du nur den Namen an, denn Windows sucht es im Ordner *NETLOGON* der Domänencontroller.\n\nUnd dann der Schritt, den alle vergessen: die alte Gruppe. Wer in zehn Jahren viermal die Abteilung gewechselt und alles behalten hat, kann die halbe Firma lesen.",
  "task": "Verschiebe `l.santos` in die OU `Sales`. Gib ihr den Basisordner `\\\\FS01\\Home\\l.santos` mit dem Buchstaben `H:` und das Skript `sales.bat`. Nimm sie in `GG-Sales` auf und aus `GG-Warehouse` heraus.",
  "key": "Ein Wechsel hat vier Teile: OU, neue Gruppe, Basisordner und Skript, und die alte Gruppe.",
  "anatomy": [
   "in die neue OU, mit deren Richtlinien",
   "der private Ordner mit einem Buchstaben",
   "das Anmeldeskript",
   "die neue Gruppe, und die alte"
  ]
 },
 "a-efs": {
  "title": "Ein Ordner, den nur du lesen kannst",
  "body": "Mara bewahrt die Bewerbungen für eine neue Stelle in einem Ordner auf einem Computer auf, den zwei Leute benutzen. Berechtigungen helfen gegen die neugierige Kollegin. Gegen jemanden, der den Datenträger ausbaut und in einen anderen Computer steckt, helfen sie nicht. Verschlüsselung schon.\n\n**EFS** verschlüsselt einen Ordner für ein Konto. Alles, was darin gespeichert wird, ist von da an verschlüsselt, und Mara merkt nichts davon. `cipher /e` schaltet es ein, und `cipher` allein zeigt vor jedem Namen ein **E** (verschlüsselt) oder ein **U** (unverschlüsselt).\n\nDer Schlüssel hängt am Konto. Exportiere das Zertifikat (`certmgr.msc`) und leg es an einen sicheren Ort. Ein verschlüsselter Ordner ohne Schlüssel ist eine sehr ordentliche Art, Daten zu verlieren.",
  "task": "Geh nach `C:\\Users\\{user}\\Documents\\` und verschlüssele den Ordner `Applications`. Prüfe dann mit `cipher`, ob er ein **E** zeigt.",
  "key": "BitLocker schützt das Laufwerk, EFS einen Ordner einer Person. Beide sind nur so sicher wie die Kopie ihres Schlüssels.",
  "anatomy": [
   "diesen Ordner verschlüsseln, und alles, was noch hineinkommt",
   "E für verschlüsselt, U für unverschlüsselt",
   "wieder zurück"
  ]
 },
 "a-wifi": {
  "title": "Das Schloss an der Luft",
  "body": "Ein Kabel endet an der Wand. WLAN endet beim Nachbarn, im Café gegenüber und in dem Auto, das seit einer Stunde dort steht. Das Schloss ist also wichtig.\n\n- **WEP**: von 1997. In Minuten geknackt. Findest du es, ersetze das Gerät.\n- **WPA** mit **TKIP**: ein Verband für alte WEP-Geräte. Veraltet und langsam.\n- **WPA2** mit **AES**: viele Jahre lang der Standard, und mit einem langen Kennwort noch annehmbar.\n- **WPA3**: die Wahl von heute. Selbst wenn jemand die Verbindung aufzeichnet, kann er die Aufnahme nicht mit nach Hause nehmen und dort eine Million Kennwörter probieren.\n\n**TKIP** und **AES** sind die Arten der Verschlüsselung. Bietet ein Router *WPA2 (TKIP/AES)* an, nimm nur AES. In Windows wird AES als **CCMP** angezeigt. Kann ein Router beide Generationen, hält *WPA2/WPA3 transitional* die alten Geräte am Leben.\n\n## Personal oder Enterprise\n\n**Personal** heißt: ein Kennwort für alle. Es steht auf einem Zettel in der Küche, und der Praktikant vom letzten Sommer hat es immer noch. **Enterprise** heißt: Jeder meldet sich mit dem eigenen Konto an. Geht jemand, wird ein Konto abgeschaltet, und sonst merkt niemand etwas.\n\nFür Enterprise muss der Access Point jemanden fragen. Dafür gibt es diese hier:\n\n- **RADIUS**: der Türsteher für Netzwerke. WLAN und VPN fragen ihn, ob jemand hineindarf. Er verschlüsselt unterwegs nur das Kennwort, und er benutzt UDP.\n- **TACACS+**: von Cisco, meist für Administratoren, die sich an Switches und Routern anmelden. Es verschlüsselt alles, benutzt TCP und kann einzelne Befehle erlauben oder verbieten.\n- **Kerberos**: die Tickets von Active Directory. Du beweist einmal, wer du bist, und zeigst von da an ein Ticket und nie wieder dein Kennwort.\n- **Mehrstufig**: lässt sich mit allen kombinieren.\n\nEine Prüfungsfrage, die in vielen Formen auftaucht: „Eine kleine Firma ohne Server will die beste Sicherheit.“ Die Antwort ist **WPA3 Personal** mit einem langen Kennwort. „Eine Firma mit zweihundert Leuten“: **WPA3 Enterprise** mit RADIUS."
 },
 "a-airlock": {
  "title": "Welchem davon würdest du beitreten?",
  "body": "Alex' Laptop steht im Büro und ist mit dem Café gegenüber verbunden. Er war einmal dort, das Netzwerk hat kein Kennwort, das Signal ist stark, und Windows ist gern behilflich. Jedes Wort reist jetzt unverschlüsselt durch die Luft.\n\n`netsh wlan show networks mode=bssid` zeigt, was zu sehen ist, mit **Authentication** (dem Schloss) und **Encryption** (der Art). `netsh wlan show interfaces` zeigt, womit du in diesem Moment verbunden bist. `netsh wlan delete profile` lässt Windows ein Netzwerk vergessen, sodass es ihm nie wieder von selbst beitritt.",
  "task": "Sieh dir die Netzwerke an. Lass den Laptop das Café vergessen und verbinde ihn mit dem Netzwerk, das das **beste** Schloss hat.",
  "key": "Stark ist nicht sicher. Sieh auf das Schloss, und lass den Computer offene Netzwerke vergessen.",
  "anatomy": [
   "alle Netzwerke in Reichweite, mit Schloss und Signal",
   "womit bin ich verbunden?",
   "vergiss es",
   "geh zum richtigen"
  ]
 },
 "a-harden": {
  "title": "Ein Computer, der schwer auszurauben ist",
  "body": "Härten heißt: alles wegnehmen, was einem Angreifer hilft und sonst niemandem. Das meiste kostet nichts und ist in zehn Minuten getan, einmal.\n\n- **Ruhende Daten** sind verschlüsselt: BitLocker auf dem Laptop, FileVault auf dem Mac. „Ruhend“ meint die Daten, die auf einem Datenträger liegen, im Gegensatz zu Daten unterwegs.\n- **Ein Kennwort für BIOS oder UEFI**: Sonst startet jemand den Computer von einem Stick und geht um dein Windows herum.\n- **Ändere jedes Standardkennwort** und den Namen oder das Kennwort des Standardadministrators. Die Kennwörter aller Router und Kameras der Welt stehen auf einer öffentlichen Liste.\n- **Schalte AutoRun und AutoPlay ab**: Ein Stick vom Parkplatz darf nichts von selbst starten.\n- **Schalte unbenutzte Dienste ab.** Was nicht läuft, kann man nicht angreifen.\n- **Schalte das Gastkonto ab.**\n\n## Kennwörter\n\nDie Prüfung kennt fünf Eigenschaften: **Länge**, **Zeichenarten**, **Einmaligkeit**, **Komplexität** und **Ablauf**. Länge schlägt alles andere. Vier zufällige Wörter sind besser als `P@ssw0rd!`, das jedes Angriffsprogramm in der ersten Sekunde probiert.\n\nHier sind die Prüfung und der neueste Rat nicht ganz dasselbe. Viele Firmen lassen Kennwörter immer noch alle 60 oder 90 Tage ablaufen, und die Prüfung auch. Das amerikanische Normungsinstitut NIST rät seit 2017 zum Gegenteil, und seine Regeln von 2025 sind klar: mindestens 15 Zeichen, wenn das Kennwort allein steht, keine erzwungene Zeichenmischung, und ein Wechsel nur, wenn es einen Grund gibt. Wer alle 90 Tage wechseln muss, wählt `Summer2026!` und dann `Autumn2026!`. Kenne beide Antworten, und wisse, wer fragt.\n\n## Konten\n\nBegrenze die **Berechtigungen**. Begrenze die **Anmeldezeiten**: Warum sollte sich das Lagerkonto am Sonntag um drei Uhr morgens anmelden? Sperre ein Konto nach mehreren **Fehlversuchen**. Lass die Konten von Praktikanten und Externen an ihrem letzten Tag **ablaufen**, denn niemand wird rechtzeitig daran denken. Und sperre den Bildschirm nach ein paar Minuten.\n\n## Menschen\n\nSperre den Bildschirm, wenn du aufstehst (`Windows + L`). Melde dich an geteilten Computern ab. Lass den Laptop nie auf dem Rücksitz. Halte Namen, Adressen und Nummern von Kunden (**PII**, personenbezogene Daten) außer Sicht. Und benutze einen **Kennwort-Manager**: ein starker Satz zum Merken, und für jede Webseite ein anderes Ungeheuer."
 },
 "a-hours": {
  "title": "Ein Konto mit Öffnungszeiten",
  "body": "Tomas Weber arbeitet von Montag bis Freitag im Lager. Eine Scannerfirma hilft dort bis Ende Januar und benutzt seinen Schichtcomputer. Mara sagt: „Nachts braucht dieses Konto niemand. Und das des Externen muss von selbst enden, denn am 31. Januar bin ich auf einem Berg.“\n\n`net user` kann beides, und es ist eine der seltenen Sachen, für die der alte Befehl kürzer ist als PowerShell. `/times:` legt die Stunden fest, in denen sich ein Konto anmelden darf, und `/expires:` seinen letzten Tag. Mit `/domain` geschieht die Änderung in Active Directory.",
  "task": "Erlaube `t.weber`, sich nur von Montag bis Freitag zwischen 06:00 und 18:00 Uhr anzumelden. Lass das Konto `j.hale` am 31. Januar 2027 ablaufen.",
  "key": "Zeiten und ein Enddatum schützen dich vor Dingen, an die niemand denken wird.",
  "anatomy": [
   "dieses Konto",
   "von Montag bis Freitag, sechs bis sechs",
   "und das ist der letzte Tag, Monat zuerst",
   "in Active Directory, nicht auf diesem Computer"
  ]
 },
 "a-sc-harden": {
  "title": "Der Laptop für die Messe",
  "body": "Morgen steht dieser Laptop drei Tage lang auf einer Messe. Hunderte Menschen werden daran vorbeigehen, einige werden ihn anfassen, und einer wird „nur ganz kurz“ einen Stick einstecken wollen.\n\nJemand hat ihn vorbereitet. Er funktioniert, er ist schnell, und er ist offen wie ein Scheunentor.",
  "key": "Härten heißt nicht, etwas hinzuzufügen. Es heißt wegzunehmen, was nur dem Falschen hilft.",
  "hint": "Vier kleine Türen, vier kleine Befehle. Sieh dir jede zuerst an: Get-LocalUser, reg query, Get-Service, Get-NetConnectionProfile.",
  "goals": [
   "Das Gastkonto ist ausgeschaltet.",
   "AutoRun ist für alle Arten von Laufwerken abgeschaltet: Der Wert `NoDriveTypeAutoRun` in `HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer` ist 255.",
   "Der Dienst `RemoteRegistry`, den hier niemand braucht, ist beendet und deaktiviert.",
   "Windows behandelt das Netzwerk als öffentlich."
  ]
 },
 "a4-check": {
  "title": "Wissenstest: Schlösser und Konten",
  "q": [
   [
    "Oft gehen Leute hinter einem Kollegen in den Serverraum, ohne den eigenen Ausweis zu zeigen. Welche Maßnahme verhindert genau das?",
    [
     "Eine Personenschleuse",
     "Poller am Eingang",
     "Videoüberwachung",
     "Ein längeres Kennwort"
    ],
    "Der kleine Raum mit zwei Türen lässt immer nur eine Person hinein. Eine Kamera zeigt erst hinterher, wer es war."
   ],
   [
    "Was davon ist echte mehrstufige Authentifizierung?",
    [
     "Eine Smartcard und eine PIN",
     "Ein Kennwort und eine PIN",
     "Ein Fingerabdruck und ein Gesicht",
     "Zwei verschiedene Kennwörter"
    ],
    "Etwas, das du hast, und etwas, das du weißt. Die anderen sind zweimal dieselbe Art."
   ],
   [
    "Welcher zweite Faktor schützt am besten gegen eine falsche Anmeldeseite?",
    [
     "Ein Hardware-Sicherheitsschlüssel",
     "Ein Code, der per SMS kommt",
     "Ein Code, der per E-Mail kommt",
     "Ein Anruf mit einem Code"
    ],
    "Der Schlüssel prüft selbst die Adresse der Webseite und funktioniert auf der falschen nicht."
   ],
   [
    "Eine Administratorin bekommt ihre hohen Rechte nur für zwei Stunden, nachdem sie einen Grund genannt hat. Wie heißt das?",
    [
     "Just-in-Time-Zugriff",
     "Einmaliges Anmelden",
     "Vererbung",
     "Gastzugriff"
    ],
    "Es gehört zur Verwaltung privilegierter Zugriffe (PAM)."
   ],
   [
    "Eine E-Mail mit einer Liste von Kreditkartennummern wird automatisch angehalten, bevor sie die Firma verlässt. Welches System war das?",
    [
     "DLP",
     "MDM",
     "SSO",
     "TACACS+"
    ],
    "Data Loss Prevention, der Schutz vor Datenverlust."
   ],
   [
    "Was ist der Gedanke von Zero Trust?",
    [
     "Jeder Zugriff wird geprüft, auch von innerhalb des Netzwerks",
     "Der Zugriff ist frei für alle, die im Gebäude sind",
     "Nur Administratoren dürfen mit einem Kennwort arbeiten",
     "Die Firewall blockiert alles, was von außen kommt"
    ],
    "Der Ort, von dem jemand kommt, beweist nichts."
   ],
   [
    "Eine Benutzerin hat Change auf der Freigabe und Read in den NTFS-Berechtigungen. Was kann sie über das Netzwerk tun?",
    [
     "Nur lesen",
     "Dateien ändern",
     "Nichts",
     "Vollzugriff"
    ],
    "Die strengere der beiden gewinnt."
   ],
   [
    "Warum ist eine PIN für Windows Hello sicherer, als sie aussieht?",
    [
     "Sie funktioniert nur auf diesem Gerät und öffnet einen Schlüssel im TPM",
     "Sie wird bei jeder Anmeldung von Microsoft in der Cloud geprüft",
     "Windows ändert sie automatisch alle dreißig Tage",
     "Sie ist länger als die meisten Kennwörter, die Leute benutzen"
    ],
    "Wer sie kennt, braucht immer noch den Laptop."
   ],
   [
    "Ein USB-Stick mit Kundendaten soll verschlüsselt und auf jedem Windows-Computer mit einem Kennwort lesbar sein. Was benutzt du?",
    [
     "BitLocker To Go",
     "EFS",
     "Das Attribut versteckt",
     "Eine Freigabeberechtigung"
    ],
    "EFS ist an ein Konto gebunden, und der Stick reist."
   ],
   [
    "Die Dateien eines Benutzers sind mit EFS verschlüsselt. Sein lokales Konto wird gelöscht. Was geschieht mit den Dateien?",
    [
     "Ohne exportiertes Zertifikat kann sie niemand mehr lesen",
     "Sie werden beim Löschen des Kontos automatisch entschlüsselt",
     "Jedes Mitglied der Gruppe Administratoren kann sie noch lesen",
     "Sie kommen in den Papierkorb und bleiben dort 30 Tage"
    ],
    "Der Schlüssel gehört zum Konto."
   ],
   [
    "Die Dokumente und der Desktop aller Benutzer sollen auf dem Server liegen, ohne dass die Benutzer es merken. Welche Funktion tut das?",
    [
     "Ordnerumleitung",
     "Ein Basisordner",
     "Ein Anmeldeskript",
     "Dateiattribute"
    ],
    "Sie wird per Gruppenrichtlinie eingestellt."
   ],
   [
    "Ein kleiner Laden mit fünf Leuten und ohne Server will das sicherste WLAN. Was richtest du ein?",
    [
     "WPA3 Personal mit einem langen Kennwort",
     "WPA2 mit TKIP und versteckter SSID",
     "WPA3 Enterprise mit einem RADIUS-Server",
     "Ein offenes Netzwerk mit MAC-Filter"
    ],
    "Enterprise bräuchte einen Server, der die Konten kennt."
   ],
   [
    "Administratoren melden sich an Switches an, und bei jedem Befehl soll geprüft werden, ob sie ihn benutzen dürfen. Welches Protokoll passt?",
    [
     "TACACS+",
     "RADIUS",
     "TKIP",
     "Kerberos"
    ],
    "Es kann einzelne Befehle erlauben, benutzt TCP und verschlüsselt das ganze Gespräch."
   ],
   [
    "Ein Router bietet „WPA2 TKIP“ und „WPA2 AES“ an. Was nimmst du?",
    [
     "WPA2 AES",
     "WPA2 TKIP",
     "Beides, es macht keinen Unterschied",
     "Keines, lieber ein offenes Netzwerk"
    ],
    "TKIP ist veraltet und bremst das Netzwerk."
   ],
   [
    "Ein Praktikant bleibt bis zum 31. August. Was verhindert, dass das Konto vergessen wird?",
    [
     "Ein Ablaufdatum für das Konto",
     "Ein längeres Kennwort",
     "Eine Sperre nach fünf Versuchen",
     "Eine Bildschirmsperre"
    ],
    "Setz es am ersten Tag, und der Kalender erledigt den Rest."
   ],
   [
    "Warum schaltest du AutoRun ab?",
    [
     "Damit ein Stick nicht von selbst ein Programm startet",
     "Damit der Computer weniger Zeit zum Starten braucht",
     "Damit Updates nicht während der Arbeit installiert werden",
     "Damit niemand Dateien auf einen Stick kopieren kann"
    ],
    "Ein verlorener Stick auf dem Parkplatz ist ein alter und erfolgreicher Trick."
   ],
   [
    "Jemand startet einen Laptop von einem USB-Stick und liest den Datenträger. Welche ZWEI Maßnahmen zusammen verhindern das am besten?",
    [
     "Ein UEFI-Kennwort und Laufwerksverschlüsselung",
     "Ein Bildschirmschoner und ein Gastkonto",
     "Ein Antivirenprogramm und ein Proxy",
     "Eine versteckte SSID und ein VPN"
    ],
    "Das erste erschwert den Start vom Stick, und das zweite macht den Datenträger unlesbar."
   ],
   [
    "Was ist die wichtigste Eigenschaft eines guten Kennworts?",
    [
     "Seine Länge",
     "Ein Sonderzeichen am Ende",
     "Dass es einen Großbuchstaben enthält",
     "Dass es jede Woche wechselt"
    ],
    "Jedes zusätzliche Zeichen vervielfacht die Arbeit des Angreifers."
   ]
  ]
 }
};
