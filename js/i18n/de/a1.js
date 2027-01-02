/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a1, de. The fields are explained at fill() in js/i18n.js.
export default {
 "a-os": {
  "title": "Ein Zoo mit sieben Tieren",
  "body": "Deine Firma arbeitet mit Windows. Dann ruft die Designerin von ihrem Rechner mit **macOS** an, das Lager hat Scanner mit **Android**, der Direktor liest seine E-Mails auf einem iPad, und der Webserver spricht **Linux**. Niemand wird dich fragen, welche davon du gelernt hast. Hier ist also der Zoo, und wer darin wohnt.\n\n- **Windows**: das Büro. Die meisten Geschäftsprogramme gibt es zuerst dafür, und eine Domäne kann es bis zur letzten Einstellung verwalten.\n- **macOS**: nur auf Computern von Apple. Stark bei Bild, Ton und Film.\n- **Linux**: kostenlos, in Hunderten von Geschmacksrichtungen, den Distributionen. Server, Entwickler und alte Computer, die ein zweites Leben verdienen.\n- **Chrome OS**: ein Browser mit einem Laptop drum herum. Billig, schnell ersetzt, beliebt in Schulen. Ohne ein Konto bei Google ist es ein Tablett.\n- **iOS** auf dem iPhone und **iPadOS** auf dem iPad: geschlossene Systeme. Apps kommen aus einem einzigen Laden, und jede App lebt in ihrer eigenen Zelle.\n- **Android**: Telefone, Tablets und Scanner von vielen Herstellern. Offener, und jeder Hersteller entscheidet selbst, wie lange es Updates gibt.\n\n## Der Boden, auf dem sie wachsen\n\nEin **Dateisystem** ist die Ordnung, in der ein Laufwerk seine Dateien hält. Die Prüfung liebt sie, und in der Praxis entscheiden sie, ob ein Stick in beiden Computern funktioniert.\n\n- **NTFS**: Windows. Berechtigungen, Verschlüsselung, Komprimierung, ein Journal. Dein Laufwerk C:.\n- **ReFS**: Windows-Server mit vielen Daten. Es bemerkt beschädigte Dateien und heilt sie, wenn es eine zweite Kopie gibt. Nicht gedacht für das Laufwerk, von dem der Computer startet.\n- **FAT32**: sehr alt und für alles lesbar, vom Autoradio bis zur Kamera. Aber keine einzelne Datei darf größer als 4 GB sein, und es kennt keine Berechtigungen.\n- **exFAT**: FAT32 ohne die Grenze von 4 GB. Die richtige Wahl für einen Stick, der zwischen Windows und einem Mac reist.\n- **ext4**: das übliche für Linux. **XFS**: ebenfalls Linux, gemacht für sehr große Dateien und Server.\n- **APFS**: alles Neue von Apple.\n\nWindows kann ext4 und APFS ohne zusätzliche Software nicht lesen. Wenn Windows anbietet, ein solches Laufwerk zu formatieren, weil es „nicht lesbar“ sei, dann heißt das: nicht lesbar *für mich*. Viele Menschen haben ihre Bilder durch einen höflichen Klick auf Ja verloren.\n\n## Alles endet\n\nJedes System hat einen letzten Tag. Nach dem **End of Life** (EOL) gibt es keine Updates mehr, und jede neue Lücke bleibt für immer offen. Windows 10 hat diesen Punkt am 14. Oktober 2025 erreicht, danach ging es nur mit bezahlten oder besonderen verlängerten Updates weiter. Ein Programm von 2009 kann sich auch weigern, auf einem neuen System zu laufen: Das ist die **Kompatibilität**, und sie ist der Grund, warum in einer Ecke immer ein alter Computer steht, den niemand ausschalten darf. Finde heraus, welcher es ist, bevor er dich findet."
 },
 "a-os-match": {
  "title": "Welcher Boden für welche Pflanze?",
  "body": "Sechs Leute stehen vor dir, jeder mit einem Laufwerk in der Hand. Gib jedem das richtige Dateisystem.",
  "key": "FAT32 passt überall und hört bei 4 GB auf. exFAT hört nicht auf.",
  "ask": "Dateisystem",
  "rows": [
   [
    "Ein Stick, der Videos von 12 GB zwischen einem Windows-Computer und einem Mac trägt",
    "exFAT"
   ],
   [
    "Das Laufwerk C: eines Bürocomputers mit Berechtigungen und Verschlüsselung",
    "NTFS"
   ],
   [
    "Ein kleiner Stick für ein Autoradio von 2011, das nur Musik spielt",
    "FAT32"
   ],
   [
    "Das interne Laufwerk eines neuen MacBooks",
    "APFS"
   ],
   [
    "Das Systemlaufwerk eines gewöhnlichen Linux-Laptops",
    "ext4"
   ],
   [
    "Ein Windows-Dateiserver, dessen Daten sich selbst heilen sollen",
    "ReFS"
   ]
  ],
  "after": "Am echten Objekt prüfst du das auf jedem Windows-Computer: `Get-Volume` zeigt das Dateisystem jedes Laufwerks."
 },
 "a-stick": {
  "title": "Ein Stick für zwei Welten",
  "body": "Priya hat das neue Lager gefilmt. Ein Film hat 9 GB, und sie will ihn auf einem Stick von ihrem Windows-Laptop zum Mac der Agentur bringen. „Da steht, die Datei ist zu groß. Aber es sind doch 56 GB frei!“ Beide Sätze stimmen. Der Stick ist mit FAT32 formatiert, und FAT32 nimmt keine Datei über 4 GB an, egal wie viel Platz da ist.\n\nDer Befehl `format` schreibt ein neues Dateisystem. `/fs:` sagt, welches, `/v:` gibt dem Laufwerk einen Namen, und `/q` macht daraus eine **Schnellformatierung**: Nur das Inhaltsverzeichnis wird neu geschrieben. Ohne `/q` prüft Windows auch jede einzelne Stelle des Laufwerks, und das dauert bei einem großen Stunden. Geht es um die Frage, ob ein Laufwerk gesund ist, nimm dir die Zeit. Für einen Stick, der gestern noch lief, reicht `/q`.\n\nFormatieren leert das Laufwerk. Sieh also zuerst nach, was darauf ist, jedes Mal, auch wenn dir jemand sagt, es sei leer.",
  "task": "Sieh nach, was auf Laufwerk `E:` ist. Formatiere es dann mit **exFAT** und dem Namen `FILM`.",
  "key": "FAT32 hört bei 4 GB pro Datei auf. Für einen Stick zwischen zwei Welten nimm exFAT.",
  "linux": "`mkfs.exfat -n FILM /dev/sdb1` tut dasselbe.",
  "anatomy": [
   "dieses Laufwerk, und lies den Buchstaben bitte zweimal",
   "das Dateisystem, das Windows und der Mac beide schreiben können",
   "sein Name",
   "schnell: ein neues Inhaltsverzeichnis"
  ]
 },
 "a-install": {
  "title": "Wie Windows auf einen Computer kommt",
  "body": "Es gibt drei Fragen, und die Antworten klingen wie eine Speisekarte: **Von wo** startet der Computer, **was für eine** Installation ist es, und **wie** wird das Laufwerk aufgeteilt?\n\n## Von wo\n\n- Von einem **USB-Stick**, das ist der übliche Weg, oder von einem anderen **Solid-State-Laufwerk** oder **externen, im Betrieb wechselbaren Laufwerk**: einem, das man anstecken darf, während der Computer läuft.\n- Aus dem **Netzwerk**: Der Computer ruft nach einem Server, bevor er ein System hat. Das heißt **PXE**, und so installiert man sechzig Computer an einem Nachmittag.\n- **Über das Internet**: Die Wiederherstellung lädt ein frisches Windows aus dem Internet. Macs können das auch.\n- Von einer **internen Partition**: Der Hersteller hat eine **Wiederherstellungspartition** auf dem Laufwerk versteckt, mit allem für ein Zurücksetzen.\n- **Multiboot**: zwei Systeme auf einem Computer, und ein Menü fragt beim Start, welches du willst.\n\n## Was für eine\n\n- **Neuinstallation**: Das Laufwerk wird geleert. Das beste Ergebnis, und danach die meiste Arbeit.\n- **Upgrade**: eine neue Version über die alte. Programme, Dateien und Einstellungen bleiben, und einige der alten Probleme auch.\n- **Abbildbereitstellung**: Ein Computer wird perfekt vorbereitet, fotografiert, und das Foto wird auf alle anderen kopiert.\n- **Installation über das Netzwerk aus der Ferne**: dasselbe, gestartet von deinem Stuhl aus.\n- **Zero-Touch-Bereitstellung**: Der Laptop geht vom Hersteller direkt zur Mitarbeiterin. Sie meldet sich an, und alles andere kommt von selbst. Bei Microsoft heißt das Autopilot.\n- **Reparaturinstallation**: Windows wird über sich selbst installiert. Die Systemdateien sind neu, und alles andere bleibt.\n\nManchmal sieht das Setup gar kein Laufwerk. Das ist selten ein totes Laufwerk. Meistens fehlt ein **Treiber eines Drittherstellers** für den Speichercontroller: Lade ihn herunter, kopiere ihn auf den Stick und wähle *Treiber laden*.\n\n## Wie das Laufwerk aufgeteilt wird\n\n**MBR** ist die alte Art: höchstens vier primäre Partitionen und höchstens 2 TB. **GPT** ist die neue: bis zu 128 Partitionen in Windows, riesige Laufwerke und eine zweite Kopie der Tabelle am Ende des Datenträgers. Windows 11 startet mit UEFI, und UEFI will GPT.\n\n## Bevor du anfängst\n\n- **Sichere die Dateien und die Einstellungen** des Benutzers. Öffne dann die Sicherung und sieh nach, ob wirklich etwas darin ist.\n- Prüfe die **Hardwarekompatibilität**, die Treiber, und ob die wichtigen Programme auf dem neuen System laufen. Die **Abwärtskompatibilität** ist bei Windows gut, und vollständig war sie nie.\n- Kenne den **Produktlebenszyklus**. Windows bekommt ein großes **Featureupdate** im Jahr. Jede Version wird begrenzte Zeit unterstützt: 24 Monate bei Home und Pro, 36 Monate bei Enterprise."
 },
 "a-diskpart": {
  "title": "Ein neues Laufwerk, per Skript aufgeteilt",
  "body": "`diskpart` ist das älteste und schärfste Messer in Windows. Du findest es in jeder Wiederherstellungsumgebung, auch dort, wo es keine PowerShell und kein Fenster gibt. Es arbeitet als Gespräch: Du wählst einen Datenträger, und jeder Befehl danach gilt **diesem** Datenträger. Die Frage, ob du sicher bist, gibt es nicht.\n\nDeshalb schreibt man die Befehle in eine Datei, liest sie noch einmal durch und führt sie dann aus: `diskpart /s file.txt`. `clean` entfernt alle Partitionen. `convert gpt` wählt die moderne Tabelle. Dann wird eine Partition erstellt, formatiert und bekommt ihren Buchstaben.\n\nDer Satz, der in der Geschichte unseres Berufs die meisten Daten gerettet hat, heißt `list disk`. Vergleiche die Größen. Das neue Laufwerk hat 931 GB. Das mit 476 GB ist der Computer selbst.",
  "task": "Schreibe ein Skript `C:\\Users\\{user}\\Documents\\new-drive.txt`, das aus **Datenträger 1** einen **GPT**-Datenträger mit einer **NTFS**-Partition, der Bezeichnung `Projects` und dem Buchstaben `P` macht. Führe es mit `diskpart /s` aus. Datenträger 0 muss bleiben, wie er ist.",
  "key": "Zuerst list disk, und die Größen vergleichen. diskpart fragt nie, ob du sicher bist.",
  "linux": "`parted` und `mkfs` tun das, und sie fragen genauso wenig.",
  "anatomy": [
   "ab jetzt geschieht alles mit diesem Datenträger",
   "alle Partitionen sind weg, ohne Frage",
   "die moderne Partitionstabelle",
   "eine Partition mit dem ganzen Platz",
   "das Dateisystem und der Name",
   "der Laufwerksbuchstabe"
  ]
 },
 "a-editions": {
  "title": "Dasselbe Windows, und ein anderer Preis",
  "body": "Jemand kauft zwanzig Laptops im Supermarkt, weil sie billig waren. Am Montag sollst du sie in die Domäne aufnehmen, und es geht nicht. Es gibt keinen Fehler. Es gibt einfach keinen Knopf. Sie haben **Windows Home**.\n\n- **Home**: für den Küchentisch. Es kann keiner Domäne beitreten, es hat keinen Gruppenrichtlinien-Editor (`gpedit.msc`), und niemand kann sich per Remotedesktop *mit ihm* verbinden. Es nutzt höchstens 128 GB RAM. Statt des vollen BitLocker gibt es nur die einfache Geräteverschlüsselung.\n- **Pro**: für eine Firma. Domäne, Gruppenrichtlinie, BitLocker, Remotedesktop, bis zu 2 TB RAM.\n- **Pro for Workstations**: für den Computer, der Brücken berechnet. Bis zu 6 TB RAM und vier Prozessoren, und es kann ReFS-Laufwerke anlegen.\n- **Enterprise**: für eine große Firma mit Vertrag. Alles aus Pro, bis zu 6 TB RAM und mehr Werkzeuge für Sicherheit und Kontrolle. Im Laden kann man es nicht kaufen.\n\nDann gibt es noch die **N-Versionen**. Sie wurden für Europa gemacht und enthalten keinen Medienplayer und keine Medienfunktionen. Wenn auf einem neuen Computer keine Videos laufen oder eine Videobesprechung kein Bild hat, such nach einem kleinen N hinter dem Namen. Das **Media Feature Pack** bringt die Funktionen zurück.\n\n## Arbeitsgruppe oder Domäne\n\nIn einer **Arbeitsgruppe** hat jeder Computer seine eigenen Konten, und zehn Computer haben zehn Listen. Für eine Familie oder ein kleines Büro ist das in Ordnung. In einer **Domäne** kennt ein Server alle Konten, und wer geht, wird einmal abgeschaltet. Home kennt nur die Arbeitsgruppe.\n\n## Von einer zur anderen\n\nVon Home zu Pro ist es ein **direktes Upgrade**: Du gibst einen Schlüssel ein, startest neu, und alle Dateien sind noch da. Von Pro hinunter zu Home gibt es diesen Weg nicht, nur eine **Neuinstallation**. Und von einer Version zur nächsten, zum Beispiel von Windows 10 zu Windows 11, startest du das Setup im laufenden Windows.\n\nWindows 11 ist auch beim Computer wählerisch: ein unterstützter 64-Bit-Prozessor mit zwei Kernen, 4 GB RAM, 64 GB Platz, **UEFI** mit Secure Boot und ein **TPM** der Version 2.0. Das TPM ist ein kleiner Chip, der Schlüssel aufbewahrt, zum Beispiel den von BitLocker. Sehr oft ist er da und nur in der Firmware ausgeschaltet. Sieh also dort nach, bevor du neue Computer bestellst.\n\nUnd der Unterschied, den Benutzer zuerst bemerken, die **Benutzeroberfläche**: Das Startmenü von Windows 11 steht in der Mitte. Unter *Einstellungen, Personalisierung, Taskleiste* rückt es wieder nach links, und für manche ist das das Beste, was du dieses Jahr für sie tust."
 },
 "a-ready": {
  "title": "Darf dieser Computer Windows 11 haben?",
  "body": "Der Einkauf fragt: „Brauchen wir neue Computer, oder läuft Windows 11 auf den alten?“ Du könntest raten. Oder du fragst den Computer, und es dauert eine Minute.\n\n`winver` öffnet das kleine Fenster, das am Telefon jeder findet: „Drücken Sie die Windows-Taste und R, tippen Sie winver, und lesen Sie es mir vor.“ Es nennt die Version und den Build. `Get-Tpm` sagt dir, ob der Sicherheitschip da und bereit ist, `Confirm-SecureBootUEFI` antwortet mit True, wenn der Computer mit UEFI und Secure Boot startet, und `Get-Disk` zeigt in `PartitionStyle`, ob der Datenträger GPT hat.",
  "task": "Untersuche diesen Computer und schreibe das Ergebnis in `C:\\Users\\{user}\\Documents\\ready.txt`, je eine Zeile: `TPM: yes` oder `no`, `Secure Boot: yes` oder `no`, `Disk:` mit dem Partitionsstil und `Edition:`.",
  "key": "TPM 2.0, UEFI mit Secure Boot und GPT. Frag den Computer, bevor du einen neuen bestellst.",
  "anatomy": [
   "Version und Build in einem kleinen Fenster",
   "TpmPresent und TpmReady müssen True sein",
   "True: moderne Firmware, und Secure Boot ist an",
   "PartitionStyle: GPT oder MBR"
  ]
 },
 "a-apps": {
  "title": "Läuft es, und sollte es?",
  "body": "„Kannst du mir das schnell installieren?“ ist eine Frage mit zwei Hälften. Die erste Hälfte ist technisch, und die zweite ist der Grund, warum Firmen Regeln haben.\n\n## Läuft es?\n\n- **32 Bit oder 64 Bit.** Ein 64-Bit-Windows führt beide Arten aus und legt die alten nach `C:\\Program Files (x86)`. Ein 32-Bit-Windows führt nur 32-Bit-Programme aus und nutzt höchstens 4 GB Speicher. Windows 11 gibt es nur in 64 Bit. Treiber sind streng: Sie müssen genau zum System passen.\n- **Grafik.** Ein **integrierter** Grafikprozessor sitzt in der CPU und leiht sich seinen Speicher vom Computer. Gut genug fürs Büro. Eine **dedizierte** Karte hat eigenen Speicher, den **VRAM**. Programme für Konstruktion, Film und 3D verlangen danach, und sie nennen eine Zahl.\n- **CPU, RAM, Speicherplatz.** „Minimum“ auf der Packung heißt: Es startet. „Empfohlen“ heißt: Man kann damit arbeiten. Kauf das Zweite.\n- **Hardwaretoken.** Manche teuren Programme starten nur, wenn ein kleiner USB-Schlüssel steckt. Er ist so viel wert wie die Lizenz. Lass ihn nicht durch die Waschmaschine gehen.\n- **Betriebssystem.** Ein Programm für macOS läuft nicht unter Windows, und nicht jedes Programm für Windows 7 läuft unter Windows 11.\n\n## Wie kommt es an?\n\nAuf einem **physischen Datenträger** wie einer Disc oder einem Stick. Als **ISO-Datei**, eine genaue Kopie einer Disc in einer Datei: Doppelklick, und Windows **bindet** sie ein, als läge die Disc im Laufwerk. Als **Paket zum Herunterladen** vom Hersteller. Oder als Teil eines **Abbilds**, das schon alle Programme enthält.\n\n## Sollte es?\n\nJedes neue Programm hat **Auswirkungen**, und es ist deine Aufgabe, vor der Installation zu fragen, welche.\n\n- Das **Gerät**: Wird es langsamer? Bringt es einen Dienst mit, der immer läuft, oder eine Lücke, die niemand schließt?\n- Das **Netzwerk**: Lädt es jeden Morgen um neun zehn Gigabyte, auf sechzig Computern?\n- Der **Betrieb**: Wer hilft den Benutzern damit? Wer aktualisiert es?\n- Das **Geschäft**: Wer bezahlt die Lizenz? Wohin gehen die Daten? Was passiert, wenn der Hersteller verschwindet?\n\nSchreib die Antworten auf, auch wenn das Programm kostenlos ist. Kostenlose Programme sind nur an dem Tag kostenlos, an dem du sie installierst."
 },
 "a1-check": {
  "title": "Wissenstest: Systeme und Installationen",
  "q": [
   [
    "Ein Video von 6 GB lässt sich nicht auf einen USB-Stick mit 40 GB freiem Platz kopieren. Was ist der wahrscheinlichste Grund?",
    [
     "Der Stick ist mit FAT32 formatiert",
     "Der Stick ist mit exFAT formatiert",
     "Der Stick hat eine GPT-Partitionstabelle",
     "Das Video gehört einem anderen Benutzer"
    ],
    "FAT32 erlaubt höchstens 4 GB pro Datei, egal wie viel Platz frei ist."
   ],
   [
    "Welches Dateisystem passt am besten für ein externes Laufwerk, das unter Windows und macOS mit sehr großen Dateien benutzt wird?",
    [
     "exFAT",
     "NTFS",
     "APFS",
     "ext4"
    ],
    "Beide Systeme können exFAT lesen und schreiben, und es hat keine Grenze von 4 GB. macOS kann NTFS lesen, aber nicht darauf schreiben."
   ],
   [
    "Welches Dateisystem ist das übliche für das Systemlaufwerk eines modernen Mac?",
    [
     "APFS",
     "ReFS",
     "XFS",
     "exFAT"
    ],
    "Das Apple File System hat das ältere HFS+ abgelöst."
   ],
   [
    "Ein Hersteller sagt, ein Betriebssystem habe das Ende seines Lebens erreicht. Was heißt das für dich?",
    [
     "Neue Sicherheitslücken werden nicht mehr geschlossen",
     "Die Computer hören an diesem Tag auf zu arbeiten",
     "Alle Lizenzen werden kostenlos",
     "Nur die Farbe der Oberfläche ändert sich"
    ],
    "Das System läuft weiter, und genau das ist gefährlich. Es sieht gesund aus und ist nicht mehr geschützt."
   ],
   [
    "Sechzig neue Computer sollen von einem Server aus installiert werden, ohne Stick. Was müssen sie zuerst tun?",
    [
     "Mit PXE aus dem Netzwerk starten",
     "Von der Wiederherstellungspartition starten",
     "Im abgesicherten Modus starten",
     "Der Domäne beitreten"
    ],
    "Mit PXE bittet ein Computer ohne System das Netzwerk um eines."
   ],
   [
    "Das Setup von Windows findet auf einer neuen Workstation kein Laufwerk. In der Firmware ist das Laufwerk sichtbar. Was tust du zuerst?",
    [
     "Während des Setups den Treiber des Speichercontrollers laden",
     "Das Laufwerk ersetzen, weil es wohl defekt ist",
     "Das Laufwerk in der Firmware von GPT nach MBR umwandeln",
     "Stattdessen die 32-Bit-Version von Windows installieren"
    ],
    "Treiber von Drittherstellern für Speichercontroller sind der klassische Grund."
   ],
   [
    "Laptops gehen direkt vom Hersteller zu den Mitarbeitern. Sie melden sich an, und alle Programme und Einstellungen kommen von selbst. Wie heißt das?",
    [
     "Zero-Touch-Bereitstellung",
     "Reparaturinstallation",
     "Multiboot",
     "Sandbox-Test"
    ],
    "Niemand aus der IT fasst das Gerät an. Bei Microsoft heißt der Dienst Autopilot."
   ],
   [
    "Windows ist beschädigt, und der Benutzer hat viele Programme, die niemand noch einmal installieren will. Welche Installation versuchst du?",
    [
     "Eine Reparaturinstallation (an Ort und Stelle)",
     "Eine Neuinstallation",
     "Eine Abbildbereitstellung",
     "Eine Installation über das Netzwerk aus der Ferne"
    ],
    "Sie ersetzt die Systemdateien und behält Programme, Dateien und Einstellungen."
   ],
   [
    "Ein Datenlaufwerk hat 8 TB. Welche Partitionstabelle braucht es, damit alles nutzbar ist?",
    [
     "GPT",
     "MBR",
     "FAT32",
     "Eine von beiden, egal welche"
    ],
    "MBR endet bei 2 TB."
   ],
   [
    "Zehn neue Laptops mit Windows 11 Home sollen der Domäne beitreten. Was ist der billigste richtige Weg?",
    [
     "Ein direktes Upgrade auf Pro mit einem Lizenzschlüssel",
     "Eine Neuinstallation von Windows Server auf jedem Laptop",
     "Nichts, denn Home kann auch einer Domäne beitreten",
     "Ein Wechsel zur N-Version von Windows 11 Home"
    ],
    "Home kann keiner Domäne beitreten. Das Upgrade auf Pro behält alle Dateien."
   ],
   [
    "Wie viel Arbeitsspeicher kann Windows 11 Home höchstens nutzen?",
    [
     "128 GB",
     "16 GB",
     "2 TB",
     "6 TB"
    ],
    "Home 128 GB, Pro 2 TB, Pro for Workstations und Enterprise 6 TB."
   ],
   [
    "Ein neuer Computer von einem europäischen Lieferanten spielt keine Videos ab, und die Kamera zeigt in Besprechungen kein Bild. Alles andere funktioniert. Was vermutest du?",
    [
     "Er hat eine N-Version ohne Medienfunktionen",
     "Er hat Windows Enterprise ohne Lizenz",
     "BitLocker blockiert den Grafiktreiber",
     "Er ist in einer Arbeitsgruppe statt in einer Domäne"
    ],
    "Das Media Feature Pack bringt die Funktionen zurück."
   ],
   [
    "Das Upgrade auf Windows 11 wird wegen des TPM abgelehnt. Der Computer ist zwei Jahre alt. Was prüfst du zuerst?",
    [
     "Ob das TPM in der Firmware ausgeschaltet ist",
     "Ob die Festplatte groß genug ist",
     "Ob der Benutzer Administrator ist",
     "Ob es einen neueren Grafiktreiber gibt"
    ],
    "Sehr oft ist der Chip da und nur ausgeschaltet."
   ],
   [
    "Ein Programm ist in `C:\\Program Files (x86)` installiert. Was sagt dir das?",
    [
     "Es ist ein 32-Bit-Programm auf einem 64-Bit-Windows",
     "Es ist ein 64-Bit-Programm",
     "Es wurde ohne Administratorrechte installiert",
     "Es ist Schadsoftware"
    ],
    "Windows trennt die beiden Arten, damit sie nicht die falschen Bibliotheken nehmen."
   ],
   [
    "Ein Programm für 3D-Konstruktion verlangt 8 GB VRAM. Was braucht der Computer?",
    [
     "Eine dedizierte Grafikkarte",
     "8 GB mehr normalen RAM",
     "Eine schnellere Festplatte",
     "Ein Hardwaretoken"
    ],
    "VRAM ist der eigene Speicher einer Grafikkarte."
   ],
   [
    "Der Hersteller schickt die Installation als eine Datei, die auf `.iso` endet. Was ist in Windows 11 der einfachste Weg, sie zu benutzen?",
    [
     "Doppelklick, und Windows bindet sie als Laufwerk ein",
     "In .exe umbenennen und als Administrator ausführen",
     "Mit Notepad öffnen und die Anleitung lesen",
     "Auf eine Disc brennen, denn etwas anderes geht nicht"
    ],
    "Eine ISO-Datei ist die genaue Kopie einer Disc."
   ]
  ]
 }
};
