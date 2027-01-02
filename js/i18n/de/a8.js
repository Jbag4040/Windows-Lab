/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a8, de. The fields are explained at fill() in js/i18n.js.
export default {
 "a-records": {
  "title": "Papier, das dich um drei Uhr morgens rettet",
  "body": "Ein Ticket zu schreiben hast du im Kapitel *Der Ticketschalter* gelernt. Die Prüfung fragt nach der ganzen Bibliothek darum herum. Jedes dieser Papiere beantwortet eine Frage, die jemand im schlimmstmöglichen Moment stellen wird.\n\n## Das Ticket\n\nWer (**Benutzerinformation**), an welchem Gerät (**Geräteinformation**), was (**Beschreibung**), welche Schublade (**Kategorie**), wie schlimm (**Schweregrad**), und wer ist der Nächste (**Eskalationsstufe**). Dann die **Fortschrittsnotizen** und am Ende die **Lösung**. Klar und kurz, in Worten, die der Nächste versteht.\n\n## Was besitzen wir?\n\nDie **Bestandsverwaltung** kennt jedes Gerät, von der Bestellung bis zum Müll. Jedes hat ein **Inventaretikett** mit einer Nummer, und dahinter steht in der **Inventarliste**: wer es benutzt, wo es steht, bis wann die **Garantie** läuft, welche **Lizenzen** installiert sind. Eine **CMDB**, eine Konfigurationsdatenbank, weiß auch, was wovon abhängt: Fällt dieser Server, fallen diese drei Programme auch. Und der **Beschaffungszyklus** ist der Weg eines Geräts durch die Firma: anfordern, genehmigen, kaufen, benutzen, ausmustern, entsorgen.\n\n## Welches Papier ist das?\n\n- **Vorfallsbericht**: was geschah, wann, was es gekostet hat und wie wir es verhindern. Ohne Schuld.\n- **SOP**, Standardarbeitsanweisung: Schritt für Schritt, wie *wir* es machen. Zum Beispiel, wie ein besonderes Programm installiert wird.\n- **Checkliste für den Eintritt** (Onboarding): alles, was ein neuer Mitarbeiter am ersten Tag braucht. **Checkliste für den Austritt** (Offboarding): alles, was am letzten Tag zurückgenommen werden muss. Die zweite wird öfter vergessen und ist wichtiger.\n- **SLA**, Dienstleistungsvereinbarung: das Versprechen, in Zahlen. „Antwort in einer Stunde, Lösung in acht.“ **Interne** gelten zwischen Abteilungen, **externe** mit einem **Dritten** wie dem Internetanbieter. Lies sie, *bevor* die Leitung tot ist.\n- **Wissensdatenbank**: die Artikel, die dir ersparen, dasselbe zum vierzigsten Mal zu erklären.\n\nFür jedes Dokument gibt es einen einfachen Test. Gib es einem Kollegen, der es noch nie gemacht hat, und sag nichts. Wo er stehen bleibt, hat das Dokument ein Loch."
 },
 "a-records-match": {
  "title": "Wo steht das?",
  "body": "Jemand stellt eine Frage. Nach welchem Dokument greifst du?",
  "key": "Ein Dokument ist gut, wenn ein Fremder um drei Uhr morgens damit arbeiten kann.",
  "ask": "Dokument",
  "rows": [
   [
    "Wie schnell muss der Anbieter unsere Leitung reparieren?",
    "SLA"
   ],
   [
    "Welche Programme sind betroffen, wenn dieser Server ausfällt?",
    "CMDB"
   ],
   [
    "Wie installieren wir das Etikettenprogramm, in genau welcher Reihenfolge?",
    "SOP"
   ],
   [
    "Tom geht am Freitag. Was muss er zurückgeben, und was schalten wir ab?",
    "Checkliste für den Austritt"
   ],
   [
    "Was geschah in der Nacht des Stromausfalls, und was haben wir gelernt?",
    "Vorfallsbericht"
   ],
   [
    "Wie richtet eine Benutzerin das neue Telefon selbst ein?",
    "Artikel der Wissensdatenbank"
   ],
   [
    "Wie lange hat dieser Laptop noch Garantie?",
    "Inventarliste"
   ]
  ]
 },
 "a-change": {
  "title": "Am Freitagnachmittag ändert niemand etwas",
  "body": "Die meisten Ausfälle kommen nicht vom Blitz und nicht von Hackern. Sie kommen von uns, mit einer kleinen Änderung, die „gar nichts kaputt machen konnte“. **Änderungsmanagement** ist die Gewohnheit, sieben Fragen vorher zu stellen und nicht hinterher.\n\n- **Warum?** Der **Zweck** der Änderung.\n- **Was genau?** Der **Umfang** und die **betroffenen Systeme**. Auch, was *nicht* dazugehört.\n- **Wie gefährlich?** Die **Risikoanalyse** mit einer Risikostufe: niedrig, mittel, hoch.\n- **Wer?** Die **verantwortlichen Mitarbeiter**, mit Namen.\n- **Wann?** Im **Wartungsfenster**, wenn niemand arbeitet. Und nicht während eines **Änderungsstopps**, zum Beispiel vor dem Jahresabschluss, wenn gar nichts geändert werden darf.\n- **Und wenn es schiefgeht?** Der **Rollbackplan**: Wie kommen wir zurück, und bis wann entscheiden wir? Und der **Ausweichplan**: Womit arbeiten die Leute in der Zwischenzeit?\n- **Getestet?** In einer **Sandbox**, einer getrennten Umgebung, in der nichts passieren kann.\n\nDas alles steht auf einem **Antragsformular**, und ein **Änderungsbeirat** (CAB) sagt ja oder nein. Ein Kollege liest es vorher: Das ist die **Prüfung durch Kollegen**. Nach der **Umsetzung** probieren es die Benutzer aus und bestätigen, dass es geht: die **Abnahme durch die Endbenutzer**. Und dann wird es dokumentiert, vor allem, wenn es anders lief als geplant.\n\n## Drei Arten\n\n- **Standardänderung**: klein, bekannt, ein für alle Mal genehmigt. Ein neuer Monitor, ein zurückgesetztes Kennwort.\n- **Normale Änderung**: geht den ganzen Weg, mit Formular und Beirat.\n- **Notfalländerung**: Das Haus brennt. Jetzt handeln, schnell genehmigen, und die Papiere *danach* schreiben. Aber schreib sie. Sind die Hälfte aller Änderungen Notfälle, gibt es ein anderes Problem.\n\nEs klingt nach Bürokratie. Du wirst es an dem Tag lieben, an dem jemand fragt: „Was habt ihr am Donnerstag geändert?“, und du in zehn Sekunden antworten kannst."
 },
 "a-changeplan": {
  "title": "Schreib es auf, bevor du es tust",
  "body": "Am Samstag soll der Druckserver einen neuen Treiber bekommen. Mara sagt: „Gut. Schreib mir einen Änderungsantrag, eine halbe Seite, und ich bringe ihn in den Beirat.“ Du seufzt, und dann merkst du beim Schreiben, dass du nie darüber nachgedacht hast, wie man zurückkommt.\n\nDas ist der wahre Zweck des Formulars. Es fragt nicht den Beirat. Es fragt dich.",
  "task": "Schreibe den Änderungsantrag für den neuen Druckertreiber auf `PRN01` in `C:\\Users\\{user}\\Documents\\change.txt`. Er braucht je eine Zeile für `Purpose:`, `Scope:`, `Type:` (standard, normal oder emergency), `Risk:`, `When:`, `Responsible:`, `Rollback:` und `Test:`.",
  "key": "Wenn du den Rückweg nicht aufschreiben kannst, bist du für den Hinweg nicht bereit."
 },
 "a-backup": {
  "title": "Drei Kopien, zwei Arten, eine weit weg",
  "body": "Es gibt zwei Arten von Menschen: die, die Sicherungen machen, und die, die *noch* nie etwas verloren haben. Server gesichert und wiederhergestellt hast du in Teil 2. Hier sind die Wörter, die die Prüfung dafür benutzt.\n\n## Was kopiert wird\n\n- **Vollständig**: alles, jedes Mal. Dauert lange, braucht viel Platz und ist in einem Schritt wiederhergestellt.\n- **Inkrementell**: nur, was sich seit der **letzten Sicherung egal welcher Art** geändert hat. Sehr schnell. Zum Wiederherstellen brauchst du die vollständige *und jede* inkrementelle danach, in der richtigen Reihenfolge.\n- **Differenziell**: alles, was sich seit der letzten **vollständigen** geändert hat. Wächst jeden Tag. Zum Wiederherstellen brauchst du zwei: die vollständige und die letzte differenzielle.\n- **Synthetisch vollständig**: Der Sicherungsserver baut aus der letzten vollständigen und den inkrementellen eine neue vollständige Sicherung. Der Computer selbst merkt nichts davon.\n\nEin Beispiel: eine vollständige Sicherung am Sonntag, und der Datenträger stirbt am Donnerstagmittag. Mit inkrementellen Sicherungen brauchst du Sonntag, Montag, Dienstag und Mittwoch: vier. Mit differenziellen brauchst du Sonntag und Mittwoch: zwei.\n\n## Wohin\n\n**3-2-1**: drei Kopien der Daten, auf zwei Arten von Medien, und eine davon an einem anderen Ort. Das Feuer fragt nicht, ob die Sicherung wichtig war. **Vor Ort** ist schnell, **außer Haus** überlebt das Feuer und den Dieb. Und eine Kopie sollte **offline** oder unveränderlich sein, denn Ransomware sucht zuerst nach Sicherungen.\n\n**Großvater-Vater-Sohn** (GFS) entscheidet, wie lange du sie behältst: tägliche eine Woche (Sohn), wöchentliche einen Monat (Vater), monatliche ein Jahr (Großvater). Merkt jemand im November, dass eine Datei seit Juni falsch ist, hilft der Großvater.\n\n## Wieder zurück\n\n**An Ort und Stelle** oder überschreiben: zurück an den alten Ort. Schnell, und was seitdem dort geschrieben wurde, ist weg. **Anderer Speicherort**: daneben, in einen anderen Ordner. Langsamer, und du kannst vergleichen. Bist du nicht sicher, nimm immer das Zweite.\n\nUnd **teste** sie, in festem **Rhythmus**. Eine Sicherung, die nie wiederhergestellt wurde, ist eine Hoffnung. Stell jeden Monat eine Datei wieder her und jedes Jahr einen ganzen Computer."
 },
 "a-backup-match": {
  "title": "Rückwärts zählen",
  "body": "Vollständige Sicherung am Sonntagabend, dann jeden Abend eine Sicherung. Der Datenträger stirbt am **Freitagmittag**. Was brauchst du?",
  "key": "Inkrementell: schnell am Abend, lang im Notfall. Differenziell: umgekehrt.",
  "ask": "Antwort",
  "rows": [
   [
    "Wie viele Sicherungen brauchst du, wenn die täglichen **inkrementell** sind?",
    "Fünf: Sonntag, Montag, Dienstag, Mittwoch, Donnerstag"
   ],
   [
    "Wie viele, wenn die täglichen **differenziell** sind?",
    "Zwei: Sonntag und Donnerstag"
   ],
   [
    "Wie viele, wenn es jeden Abend eine **vollständige** gab?",
    "Eine: Donnerstag"
   ],
   [
    "Welche Art ist abends am schnellsten?",
    "Inkrementell"
   ],
   [
    "Welche Art erzeugt eine neue vollständige Sicherung, ohne den Computer noch einmal zu lesen?",
    "Synthetisch vollständig"
   ],
   [
    "Welche Kopie überlebt ein Feuer im Gebäude?",
    "Die außer Haus"
   ]
  ]
 },
 "a8-check": {
  "title": "Wissenstest: Dokumente, Änderungen, Sicherungen",
  "q": [
   [
    "Welches Dokument verspricht, dass eine Störung innerhalb von acht Stunden behoben wird?",
    [
     "Ein SLA",
     "Eine SOP",
     "Eine CMDB",
     "Eine EULA"
    ],
    "Service-Level-Agreement, die Dienstleistungsvereinbarung."
   ],
   [
    "Eine Mitarbeiterin verlässt die Firma. Welches Dokument sorgt dafür, dass ihre Konten geschlossen werden und ihr Ausweis zurückkommt?",
    [
     "Die Checkliste für den Austritt",
     "Die Wissensdatenbank",
     "Der Vorfallsbericht",
     "Die Garantie"
    ],
    "Vergessene Konten sind offene Türen."
   ],
   [
    "Was weiß eine CMDB, das eine einfache Inventarliste nicht weiß?",
    [
     "Welche Dinge voneinander abhängen",
     "Wie viele Geräte die Firma hat",
     "Wer welches der Geräte gekauft hat",
     "Wann die Garantie eines Geräts endet"
    ],
    "Deshalb siehst du vor einer Änderung, was sie berühren wird."
   ],
   [
    "Was gehört in eine Fortschrittsnotiz?",
    [
     "Was getan und gefunden wurde, damit ein Kollege weitermachen kann",
     "Deine ehrliche Meinung über den Benutzer, damit andere gewarnt sind",
     "Das Kennwort des Benutzers, damit ein Kollege es testen kann",
     "Nur das Wort „arbeite daran“, damit die Notiz kurz bleibt"
    ],
    "Jederzeit muss jemand anders übernehmen können."
   ],
   [
    "Eine Änderung geht schief. Was sagt dir, wie du zum alten Zustand zurückkommst?",
    [
     "Der Rollbackplan",
     "Der Umfang",
     "Der Änderungsstopp",
     "Die Abnahme durch die Endbenutzer"
    ],
    "Er muss vor der Änderung geschrieben werden, nicht während der Panik."
   ],
   [
    "Die letzte Woche vor dem Jahresabschluss: Änderungen sind nicht erlaubt, außer in Notfällen. Wie heißt das?",
    [
     "Änderungsstopp",
     "Wartungsfenster",
     "Sandbox",
     "Prüfung durch Kollegen"
    ],
    "In dieser Woche will niemand eine Überraschung."
   ],
   [
    "Ein Angriff läuft, und eine Firewallregel muss sofort hinzugefügt werden. Was für eine Änderung ist das?",
    [
     "Eine Notfalländerung",
     "Eine Standardänderung",
     "Eine normale Änderung",
     "Gar keine Änderung"
    ],
    "Handle, und schreib die Dokumentation danach."
   ],
   [
    "Einen neuen Monitor aufzustellen wurde tausendmal gemacht und einmal für immer genehmigt. Was für eine Änderung ist das?",
    [
     "Eine Standardänderung",
     "Eine normale Änderung",
     "Eine Notfalländerung",
     "Ein Änderungsstopp"
    ],
    "Bekannt, harmlos und ohne Beirat."
   ],
   [
    "Wofür ist eine Sandbox gut?",
    [
     "Um eine Änderung dort auszuprobieren, wo nichts kaputtgehen kann",
     "Um alte Computer zu lagern, bis sie recycelt werden",
     "Um Sicherungen an einem feuersicheren Ort aufzubewahren",
     "Um Kunden einen Platz zu geben, an dem sie auf eine Reparatur warten"
    ],
    "Eine getrennte Testumgebung."
   ],
   [
    "Vollständige Sicherung am Samstag, inkrementelle an den anderen Tagen. Der Datenträger stirbt am Dienstagmittag. Was brauchst du?",
    [
     "Samstag, Sonntag und Montag",
     "Samstag und Montag",
     "Nur Montag",
     "Nur Samstag"
    ],
    "Inkrementell: die vollständige und alles danach."
   ],
   [
    "Welche Sicherung enthält alles, was sich seit der letzten vollständigen geändert hat?",
    [
     "Differenziell",
     "Inkrementell",
     "Synthetisch vollständig",
     "Vollständig"
    ],
    "Sie wächst von Tag zu Tag."
   ],
   [
    "Was bedeutet die 1 in 3-2-1?",
    [
     "Eine Kopie an einem anderen Ort",
     "Eine Kopie pro Tag",
     "Eine Person, die verantwortlich ist",
     "Eine Art von Medium"
    ],
    "Drei Kopien, zwei Arten von Medien, eine außer Haus."
   ],
   [
    "Eine Benutzerin will eine Datei von letzter Woche zurück und hat seitdem an der neuen Version gearbeitet. Wie stellst du sie wieder her?",
    [
     "An einem anderen Speicherort, sodass es beide gibt",
     "An Ort und Stelle, über die neue Version der Datei",
     "Indem du den ganzen Computer auf letzte Woche zurücksetzt",
     "Gar nicht, weil sie die Datei geändert hat"
    ],
    "Dann kann sie vergleichen, und nichts geht verloren."
   ],
   [
    "Woher weißt du, dass eine Sicherung funktioniert?",
    [
     "Du hast etwas daraus wiederhergestellt",
     "Das Protokoll sagt jeden Tag „erfolgreich“",
     "Sie ist so groß wie die Originaldaten",
     "Sie wurde von einem teuren Programm gemacht"
    ],
    "Ein Protokoll kann auch für einen leeren Ordner Erfolg melden."
   ]
  ]
 }
};
