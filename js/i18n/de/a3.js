/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a3, de. The fields are explained at fill() in js/i18n.js.
export default {
 "a-mac": {
  "title": "Ein Mac auf deinem Schreibtisch",
  "body": "Früher oder später stellt dir jemand einen Mac auf den Schreibtisch und sagt: „Du bist doch aus der IT, oder?“ Sag nicht, dass du davon nichts verstehst. Unter der Oberfläche steckt ein Unix, die Befehlszeile heißt **Terminal**, und fast alles hat ein Gegenstück, das du kennst.\n\n- **Finder**: der Explorer\n- **Dock**: die Taskleiste\n- **Spotlight** (`Command + Space`): die Suche, und der schnellste Weg zu jedem Programm\n- **Mission Control**: alle offenen Fenster auf einen Blick, und **mehrere Schreibtische**, genannt Spaces\n- **Schlüsselbund**: der Speicher für Kennwörter und Zertifikate\n- **Sofort beenden** (`Option + Command + Esc`): das Ende für ein Programm, das hängt\n- **Festplattendienstprogramm**: Laufwerke prüfen, formatieren und aufteilen\n- **FileVault**: BitLocker für den Mac. Und am ersten Tag dieselbe Frage: Wer hat den Wiederherstellungsschlüssel?\n- **Time Machine**: Sicherungen auf ein externes Laufwerk oder ins Netzwerk, jede Stunde, mit einem Blick zurück in die Zeit\n- **Systemeinstellungen**, auf Englisch System Settings, bis 2022 **System Preferences**: **Displays**, **Netzwerk**, **Drucker & Scanner**, **Datenschutz & Sicherheit**, **Bedienungshilfen**\n\n**Gesten** auf dem Trackpad erledigen die halbe Arbeit: Zwei Finger scrollen, drei oder vier Finger wechseln den Schreibtisch.\n\n## Programme\n\nEine `.app` ist ein Programm, obwohl sie wie eine Datei aussieht. In Wahrheit ist sie ein Ordner, der das verbirgt. Eine `.dmg` ist ein Festplattenabbild: Öffne es und zieh das Programm nach `/Applications`. Eine `.pkg` ist ein Installationsprogramm mit Fragen, wie ein Setup unter Windows. Die sauberste Quelle ist der **App Store**. **Deinstallieren** heißt: die App in den Papierkorb ziehen. Größere Programme bringen ein eigenes Deinstallationsprogramm mit, und kleine Reste bleiben in `~/Library`.\n\n## Ordner\n\n`/Applications` für Programme, `/Users` für die Heimatordner der Leute, `/Library` für die Einstellungen aller Benutzer, `/System` für macOS selbst, das niemand ändern darf. Und in jedem Heimatordner gibt es noch eine Library (`/Users/NAME/Library`), die ausgeblendet ist, weil Menschen gern aufräumen.\n\n## Apple und die Firma\n\nAlles von Apple hängt an einem Konto, der **Apple ID**, heute Apple Account genannt. Sie bringt **iCloud** mit iCloud **Drive**, **iMessage** und **FaceTime** und die **Integration** (Continuity): eine E-Mail auf dem Telefon beginnen und auf dem Mac beenden. In einer Firma fängt genau hier der Ärger an. Geht eine Kollegin, und der Mac hängt noch an *ihrem privaten* Konto, macht die **Aktivierungssperre** aus ihm einen wunderschönen Briefbeschwerer. Firmen benutzen deshalb verwaltete Konten und ein **MDM**, und sie begrenzen, was vermischt werden darf.\n\n## Pflege\n\nJa, auch Macs brauchen **Updates**, **Sicherungen** und Schutz vor Schadsoftware. macOS hat einiges eingebaut, und Firmen ergänzen ein **Antivirenprogramm**. Zwischen den großen Updates liefert Apple kleine, dringende Sicherheitspatches. Die Prüfung nennt sie **Rapid Security Response** (RSR). Seit Version 26.1 seiner Systeme nennt Apple sie *Background Security Improvements*, und sie installieren sich selbst. Lern den ersten Namen für die Prüfung und den zweiten fürs Telefon."
 },
 "a-mac-match": {
  "title": "Und wie heißt das auf einem Mac?",
  "body": "Du kennst die Sache von Windows. Wie nennt sie der Mensch mit dem Mac?",
  "key": "Du weißt mehr über einen Mac, als du denkst. Du kennst es nur unter anderen Namen.",
  "ask": "Auf dem Mac",
  "rows": [
   [
    "BitLocker",
    "FileVault"
   ],
   [
    "Explorer",
    "Finder"
   ],
   [
    "Task-Manager, um ein hängendes Programm zu beenden",
    "Sofort beenden"
   ],
   [
    "Der Speicher für gespeicherte Kennwörter",
    "Schlüsselbund"
   ],
   [
    "Dateiversionsverlauf und Wiederherstellen",
    "Time Machine"
   ],
   [
    "Die Taskleiste",
    "Dock"
   ],
   [
    "Die Suche im Startmenü",
    "Spotlight"
   ],
   [
    "Datenträgerverwaltung",
    "Festplattendienstprogramm"
   ]
  ],
  "after": "Und `ls`, `cd`, `ping`, `ssh` und `traceroute` funktionieren im Terminal genau wie unter Linux."
 },
 "a-linux": {
  "title": "Linux für Leute, die Windows verwalten",
  "body": "Die Prüfung erwartet, dass du ohne Panik vor einem Linux-Computer stehen kannst. Du musst ihn nicht verwalten. Du musst diese Befehle erkennen und wissen, was sie tun würden. Willst du mehr: Die Schwester dieses Labors heißt **Linux Lab**, und alles hier unten kann man dort eintippen.\n\n## Dateien\n\n`ls` auflisten, `pwd` wo bin ich, `mv` verschieben oder umbenennen, `cp` kopieren, `rm` entfernen (einen Papierkorb gibt es nicht), `grep` in Text suchen, `find` nach Dateien suchen. `chmod` ändert die Rechte und `chown` den Eigentümer.\n\nRechte sind drei Ziffern: Eigentümer, Gruppe, alle anderen. Lesen ist 4, Schreiben ist 2, Ausführen ist 1. `chmod 754 report.sh` gibt also dem Eigentümer alles (4+2+1), der Gruppe Lesen und Ausführen (4+1) und dem Rest nur Lesen.\n\n## Datenträger\n\n`fsck` prüft ein Dateisystem, und nur eines, das nicht benutzt wird. `mount` verbindet ein Laufwerk mit einem Ordner, denn Linux hat keine Laufwerksbuchstaben. `df` zeigt, wie voll die Laufwerke sind, `du` zeigt, welcher Ordner schuld ist.\n\n## Macht\n\nDer Administrator heißt **root** und darf alles, auch Schreckliches. Niemand arbeitet als root. `sudo COMMAND` leiht sich die Macht für einen Befehl und schreibt es in ein Protokoll. `su` wechselt den Benutzer ganz.\n\n## Programme\n\n`apt` in Debian und Ubuntu, `dnf` in Fedora, Red Hat und Rocky. `sudo apt update` frischt die Liste auf, `sudo apt upgrade` installiert, was neu ist.\n\n## Netzwerk und Auskunft\n\n`ip` (Adressen, wie ipconfig), `ping`, `curl` (eine Webseite holen), `dig` (DNS fragen), `traceroute` (der Weg). `man ls` öffnet das Handbuch von `ls`, `cat` zeigt eine Datei, `top` die laufenden Prozesse live, `ps` ein Foto von ihnen. `nano` ist ein Texteditor, der unten seine Tasten anzeigt, und dafür verdient er Liebe.\n\n## Dateien, deren Namen du kennen solltest\n\n- `/etc/passwd`: die Konten. Trotz des Namens keine Kennwörter\n- `/etc/shadow`: die verschlüsselten Kennwörter, nur für root lesbar\n- `/etc/hosts`: Namen und Adressen, bevor jemand DNS fragt\n- `/etc/fstab`: welche Laufwerke beim Start eingebunden werden\n- `/etc/resolv.conf`: welcher DNS-Server gefragt wird\n\n## Was wann startet\n\nDer **Bootloader** (meistens GRUB) lädt den **Kernel**, das Herz des Systems, das mit der Hardware spricht. Der Kernel startet **systemd**, und systemd startet alle Dienste. In dieser Reihenfolge suchst du auch den Fehler."
 },
 "a-linux-match": {
  "title": "Ein Befehl, zwei Dialekte",
  "body": "Links steht die Aufgabe. Welcher Linux-Befehl erledigt sie?",
  "key": "Die Fragen sind dieselben. Nur die Wörter sind kürzer.",
  "ask": "Linux",
  "rows": [
   [
    "ipconfig",
    "ip"
   ],
   [
    "findstr, in Dateien nach Text suchen",
    "grep"
   ],
   [
    "dir",
    "ls"
   ],
   [
    "tasklist, live und nach Last sortiert",
    "top"
   ],
   [
    "nslookup, mit vielen Einzelheiten",
    "dig"
   ],
   [
    "Einen Befehl als Administrator ausführen",
    "sudo"
   ],
   [
    "chkdsk",
    "fsck"
   ],
   [
    "Ändern, wem eine Datei gehört",
    "chown"
   ],
   [
    "Wie voll sind die Laufwerke?",
    "df"
   ]
  ],
  "after": "Das Handbuch dieses Labors hat eine Tabelle mit mehr als hundert Aufgaben in allen drei Sprachen."
 },
 "a-cloud": {
  "title": "Das Büro in der Cloud",
  "body": "Vor zehn Jahren stand der Mailserver im Keller und war warm. Heute liegen E-Mails, Dateien und Besprechungen der meisten Firmen in der Cloud, bei Microsoft 365 oder Google Workspace. Deine Arbeit ist nicht verschwunden. Sie ist umgezogen.\n\n- **E-Mail**: Das Postfach wohnt beim Anbieter. Du brauchst die richtigen Einträge im DNS, damit E-Mails ankommen (MX) und geglaubt werden (SPF, DKIM, DMARC), und dann verbindest du Outlook oder das Telefon.\n- **Speicher**: OneDrive, SharePoint, Google Drive, iCloud Drive. Das wichtigste Wort ist **Synchronisieren**. Ein Ordner auf dem Computer und ein Ordner in der Cloud werden gleich gehalten, und „gleich“ heißt auch: Was hier gelöscht wird, wird dort gelöscht. Wähle aus, welche Ordner synchronisiert werden, sonst versucht ein Laptop mit 256 GB, die ganze Firma zu verschlucken.\n- **Tabellen, Textverarbeitung, Präsentationen**: Mehrere Leute arbeiten gleichzeitig an derselben Datei. Der Versionsverlauf ersetzt `report_final_2_really_final.docx`.\n- **Sofortnachrichten und Videokonferenzen**: Teams, Slack, Zoom, Google Meet. Tickets dazu handeln fast immer von Mikrofon, Kamera, Berechtigungen oder dem Netzwerk, in dieser Reihenfolge.\n\n## Wer bist du?\n\nNiemand will ein zweites Kennwort für die Cloud. Die **Identitätssynchronisierung** kopiert die Konten aus Active Directory in die Cloud, damit eine Anmeldung für beides reicht. Das hat eine Folge, die du dir merken solltest: Ändere Menschen dort, wo sie *herkommen*. Korrigierst du einen Namen in der Cloud, und das Konto kommt aus dem lokalen Verzeichnis, ist deine Korrektur nach dem nächsten Durchlauf weg.\n\n## Wer bezahlt?\n\nEin Konto ohne **Lizenz** kann sich anmelden und nichts tun. Die **Zuweisung** der Lizenz ist das Erste, was du prüfst, wenn jemand Neues „kein Outlook hat“. Am besten geht das über Gruppen: Wer in der Gruppe Sales ist, bekommt die Lizenz von Sales. Und wenn jemand geht, nimm die Lizenz zurück. Sie kostet jeden Monat Geld, für einen Menschen, der längst an einem anderen Strand surft.\n\nAll das kannst du üben: Das Kapitel **Microsoft 365** in Teil 2 hat einen vollständigen simulierten Mandanten."
 },
 "a3-check": {
  "title": "Wissenstest: Mac, Linux und die Cloud",
  "q": [
   [
    "Ein Programm auf einem Mac reagiert nicht mehr. Was drückt der Benutzer?",
    [
     "Option + Command + Esc",
     "Ctrl + Alt + Delete",
     "Command + Leertaste",
     "Windows-Taste + R"
    ],
    "Das öffnet „Sofort beenden“."
   ],
   [
    "Auf einem Mac wurde eine Datei namens `Tool.dmg` heruntergeladen. Was ist das?",
    [
     "Ein Festplattenabbild, das das Programm enthält",
     "Ein Programm, das direkt aus Downloads läuft",
     "Eine Sicherung, die Time Machine gemacht hat",
     "Ein Zertifikat, das in den Schlüsselbund gehört"
    ],
    "Öffne das Abbild und zieh die App nach Applications."
   ],
   [
    "Welche Funktion verschlüsselt das ganze Laufwerk eines Mac?",
    [
     "FileVault",
     "Schlüsselbund",
     "Festplattendienstprogramm",
     "Mission Control"
    ],
    "Und jemand muss wissen, wo der Wiederherstellungsschlüssel ist."
   ],
   [
    "Eine frühere Mitarbeiterin gibt ihren Mac zurück. Er fragt nach ihrem privaten Apple-Konto und ist nicht zu benutzen. Was hätte das verhindert?",
    [
     "Das Gerät mit einem MDM und Firmenkonten zu verwalten",
     "Ein längeres Kennwort für ihr privates Apple-Konto",
     "Eine Time-Machine-Sicherung in der Woche, bevor sie ging",
     "Das Laufwerk des Mac mit FileVault zu verschlüsseln"
    ],
    "Die Aktivierungssperre bindet ein Gerät an ein Konto. Ein verwaltetes Gerät kann die Firma freigeben."
   ],
   [
    "Was ist ein Rapid Security Response?",
    [
     "Ein kleiner, dringender Sicherheitspatch von Apple zwischen den großen Updates",
     "Ein Telefondienst von Apple für Firmen nach einem Angriff",
     "Ein schneller Scan des Antivirenprogramms nach jedem Start eines Mac",
     "Eine Meldung, die erscheint, wenn sich jemand mit deinem Konto anmeldet"
    ],
    "Der neuere Name ist Background Security Improvements."
   ],
   [
    "Wo bewahrt macOS die Einstellungen eines einzelnen Benutzers auf?",
    [
     "/Users/NAME/Library",
     "/System/Users/Settings",
     "/Applications/Settings",
     "/Library/Users/NAME"
    ],
    "Im Finder ist der Ordner ausgeblendet."
   ],
   [
    "Was bedeutet `chmod 640 plan.txt` für „alle anderen“?",
    [
     "Gar kein Zugriff",
     "Nur lesen",
     "Lesen und schreiben",
     "Nur ausführen"
    ],
    "Die letzte Ziffer ist 0. Der Eigentümer darf lesen und schreiben (6), die Gruppe darf lesen (4)."
   ],
   [
    "Welche Datei enthält die verschlüsselten Kennwörter eines Linux-Systems?",
    [
     "/etc/shadow",
     "/etc/passwd",
     "/etc/hosts",
     "/etc/fstab"
    ],
    "/etc/passwd enthält die Konten und ist für alle lesbar."
   ],
   [
    "Ein Linux-Server sagt „No space left on device“. Welcher Befehl zeigt, welches Laufwerk voll ist?",
    [
     "df",
     "ps",
     "dig",
     "pwd"
    ],
    "df für die Laufwerke, du für die Ordner."
   ],
   [
    "Welcher Befehl installiert Updates unter Rocky Linux oder Fedora?",
    [
     "dnf",
     "apt",
     "nano",
     "su"
    ],
    "apt gehört zu Debian und Ubuntu."
   ],
   [
    "Warum benutzen Administratoren `sudo`, statt als root zu arbeiten?",
    [
     "Jeder Befehl ist eine Entscheidung und wird in ein Protokoll geschrieben",
     "Befehle laufen schneller, weil weniger Rechte geprüft werden",
     "Das Konto root darf das Netzwerk nicht benutzen",
     "Mit sudo muss nie jemand ein Kennwort eintippen"
    ],
    "Geringste Rechte, ein Befehl nach dem anderen."
   ],
   [
    "In welcher Reihenfolge startet ein Linux-Computer?",
    [
     "Bootloader, Kernel, systemd",
     "systemd, Kernel, Bootloader",
     "Kernel, Bootloader, systemd",
     "Bootloader, systemd, Kernel"
    ],
    "Der Bootloader lädt den Kernel, und der Kernel startet systemd."
   ],
   [
    "Eine neue Mitarbeiterin kann sich bei Microsoft 365 anmelden, hat aber kein Postfach und kein Word. Was prüfst du zuerst?",
    [
     "Ob eine Lizenz zugewiesen ist",
     "Ob die Firewall an ist",
     "Ob der Computer ein TPM hat",
     "Ob FileVault aktiv ist"
    ],
    "Ein Konto ohne Lizenz kann sich anmelden und nichts tun."
   ],
   [
    "Du korrigierst den Nachnamen einer Benutzerin in der Cloud. Am nächsten Morgen ist der alte Name wieder da. Warum?",
    [
     "Das Konto wird aus dem lokalen Verzeichnis synchronisiert",
     "Die Cloud erlaubt nur eine Namensänderung am Tag",
     "Die Lizenz der Benutzerin ist in der Nacht abgelaufen",
     "Die Benutzerin hat es in ihrem eigenen Profil zurückgeändert"
    ],
    "Ändere Menschen dort, wo sie herkommen."
   ],
   [
    "Eine Benutzerin löscht auf ihrem Laptop einen großen Ordner, „um Platz zu schaffen“. Ihre Kollegen finden ihn nicht mehr. Was ist passiert?",
    [
     "Der Ordner wurde synchronisiert, und das Löschen auch",
     "Der Dateiserver hatte im selben Moment einen Ausfall",
     "Die Kollegen haben ihre Lizenz für den Speicher verloren",
     "Schadsoftware auf dem Laptop hat den Ordner verschlüsselt"
    ],
    "Synchronisieren ist keine Sicherung. Der Papierkorb in der Cloud hilft ein paar Wochen lang."
   ]
  ]
 }
};
