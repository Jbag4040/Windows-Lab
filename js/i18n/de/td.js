/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter td, de. The fields are explained at fill() in js/i18n.js.
export default {
 "td-anatomy": {
  "title": "Was ist ein Ticket eigentlich?",
  "body": "An deinem ersten Tag zeigt dir jemand eine Liste. Sie hat vierzig Zeilen, jede Zeile ist ein Mensch, der wartet, und die Liste hat einen Namen: ServiceNow, Jira Service Management, Freshservice oder etwas, das ein früherer Kollege 2011 gebaut hat und das niemand anzufassen wagt. Sie sehen verschieden aus, und sie stellen alle dieselben Fragen. Lerne die Fragen, und du kannst bis zum Mittagessen mit jeder davon arbeiten.\n\n**Wer** braucht etwas, und wie erreichst du diese Person? **Was** stimmt nicht, in einer Zeile, die ein Fremder versteht? „Drucker“ ist keine solche Zeile. „BR2-WS03 kann seit 7:30 Uhr keine Etiketten drucken“ ist eine. **Wie dringend** ist es, und wer sagt das? **Wer** arbeitet daran? Und am Ende: **Was war es**, und was hast du getan?\n\nEs gibt zwei Arten, und sie zu verwechseln kostet Zeit. Eine **Störung** (incident) ist etwas, das gestern noch funktioniert hat. Das Ziel ist, es wieder zum Laufen zu bringen, und der Grund kann bis morgen warten. Eine **Serviceanfrage** (service request) ist etwas Neues: ein Konto, ein Monitor, eine Berechtigung. Niemand steht still, aber jemand muss es genehmigen. Kommt dieselbe Störung zum vierten Mal wieder, verdient sie eine dritte Art: ein **Problem**, und das ist die Suche nach der Ursache.\n\nEin Ticket ist kein Formular für den Chef. Es ist eine Nachricht an jemanden, der noch nichts weiß: an die Kollegin, die übernimmt, wenn du krank bist, oder an dich, in sechs Monaten, um zwei Uhr morgens, mit demselben Fehler auf dem Bildschirm und dem vagen Gefühl, schon einmal hier gewesen zu sein."
 },
 "td-priority": {
  "title": "Laut ist nicht dasselbe wie dringend",
  "body": "Jeder hält sein Problem für das wichtigste. Das ist nicht unhöflich, es ist menschlich. Die Reihenfolge kann also nicht von der Lautstärke kommen. Sie kommt von zwei Fragen, und beide kannst du beantworten, ohne die Person zu kennen.\n\n**Auswirkung:** Wie viele Menschen können nicht arbeiten? Einer, ein Team oder alle? **Dringlichkeit:** Wie lange kann es warten, bevor etwas wirklich Schlimmes passiert? Bis nächste Woche, bis heute Abend oder gar nicht?\n\n- **Priorität 1**: viele Menschen, und jetzt sofort. Das Lager kann nicht versenden. Alles andere wird hingelegt.\n- **Priorität 2**: ein Team jetzt, oder bald alle. Oder eine Person, wenn um vier Uhr die Gehälter bezahlt sein müssen.\n- **Priorität 3**: eine Person, die nicht richtig arbeiten kann oder die einen Umweg hat.\n- **Priorität 4**: niemand wird aufgehalten. Eine Frage, ein Wunsch, ein Monitor.\n\nZwei Korrekturen an dieser Tabelle lernt man erst in der Praxis. **Sicherheit kommt zuerst, auch wenn niemand aufgehalten wird.** Eine einzige Person, die „auf etwas geklickt hat“, ist eine Priorität 1, obwohl diese Person wunderbar arbeiten kann. Und **der Titel eines Anrufers ist keine Priorität**. Die Finanzchefin mit der langsamen Maus ist eine 4. Aber sag es freundlich und nenn eine Zeit, denn eine 4 mit Zeit ist leichter zu ertragen als eine 3 ohne.\n\nUnd dann sag den Leuten, was du entschieden hast. „Ihr Ticket ist Nummer 3 auf meiner Liste. Ich rufe Sie vor elf an“ war noch nie der Anfang einer Beschwerde."
 },
 "td-sort": {
  "title": "Die Warteschlange am Montag um 8:05 Uhr",
  "body": "Seit Freitagabend sind fünf Tickets gekommen. Mara hat ans Whiteboard geschrieben: „**1** dafür bleibt alles stehen, **2** heute, bald, **3** heute, **4** diese Woche“. Entscheide, und lass dich von niemandem anschreien.",
  "q": [
   [
    "Ticket A: „Im Lager kann niemand scannen. Der Lastwagen nach Salem fährt um 8:30 Uhr.“",
    [
     "Priorität 1",
     "Priorität 2",
     "Priorität 3",
     "Priorität 4"
    ],
    "Ein ganzes Team, und die Uhr läuft. Alles andere wartet."
   ],
   [
    "Ticket B, von der Finanzchefin: „Mein zweiter Bildschirm flackert ab und zu. Bitte schicken Sie SOFORT jemanden.“",
    [
     "Priorität 4",
     "Priorität 1",
     "Priorität 2",
     "Dafür braucht es kein Ticket"
    ],
    "Niemand wird aufgehalten. Der Titel und die Großbuchstaben ändern daran nichts. Nenn ihr eine Zeit, und sie ist zufrieden."
   ],
   [
    "Ticket C: „Ich habe den Anhang geöffnet, und für eine Sekunde ging ein schwarzes Fenster auf. Es funktioniert aber alles.“",
    [
     "Priorität 1",
     "Priorität 3",
     "Priorität 4",
     "Schließen, weil alles funktioniert"
    ],
    "Sicherheit zuerst. Diese eine Person kann arbeiten, und genau das macht es gefährlich."
   ],
   [
    "Ticket D: „Die Gehälter müssen bis 16:00 Uhr zur Bank, und Sofia kann das Programm nicht öffnen.“ Es ist 8:05 Uhr.",
    [
     "Priorität 2",
     "Priorität 4",
     "Priorität 3",
     "Priorität 1, noch vor dem Lager"
    ],
    "Eine Person, aber zweihundert Menschen warten auf das Ergebnis. Bis zum Nachmittag ist Zeit, also kommen das Lager und der Anhang zuerst."
   ],
   [
    "Ticket E: „Könnte ich irgendwann einen zweiten Monitor haben?“ Was für ein Ticket ist das?",
    [
     "Eine Serviceanfrage mit Priorität 4",
     "Eine Störung mit Priorität 3",
     "Ein Problem",
     "Eine Störung mit Priorität 1"
    ],
    "Nichts ist kaputt. Jemand hätte gern etwas Neues, und jemand anderes muss es genehmigen."
   ],
   [
    "Du kannst nur mit einem Ticket anfangen. In welcher Reihenfolge nimmst du A bis E?",
    [
     "A und C sofort (eines davon geht an eine Kollegin), dann D, B, E",
     "B wegen der Finanzchefin, dann A, C, D, E",
     "In der Reihenfolge, in der sie ankamen",
     "E zuerst, weil es schnell geht, dann die anderen"
    ],
    "Zwei Dinge brennen. Niemand sagt, dass du beide allein löschen musst."
   ]
  ]
 },
 "td-note": {
  "title": "Die Notiz, die dir eine Stunde spart",
  "body": "Hier ist eine Notiz aus einer wirklichen Welt, die du bald wiedererkennen wirst: „*Behoben.*“ Ein guter Techniker hat sie an einem schlechten Tag geschrieben. Im März kommt derselbe Fehler wieder. Niemand erinnert sich, was behoben wurde, oder wie, oder ob es ein anderer Computer war. Die Suche fängt bei null an.\n\nEine gute Notiz beantwortet vier Fragen und passt in vier Zeilen:\n\n- **Symptom:** Was hat die Person gesehen? Mit dem genauen Text der Meldung.\n- **Ursache:** Was war es wirklich? Wenn du es nicht weißt, schreib „nicht gefunden“. Das ist ehrlich, und es ist nützlich.\n- **Lösung:** Was hast du geändert, und auf welchem Rechner? Mit dem Befehl.\n- **Beweis:** Woher weißt du, dass es geht? Wer hat es bestätigt?\n\nZwei Dinge gehören niemals in ein Ticket: **Kennwörter**, nicht einmal vorläufige, denn Tickets werden von vielen gelesen und jahrelang aufbewahrt. Und **deine Meinung über den Anrufer**. Schreib so, als könnte die Person es lesen. In vielen Systemen kann sie es.\n\nAußerdem gibt es zwei Texte, und sie haben verschiedene Leser. Die **interne Notiz** ist für Kollegen und darf `Restart-Service Spooler` sagen. Die **Antwort an den Kunden** sagt: „Sie können wieder drucken. Der Druckdienst war stehen geblieben. Wenn es noch einmal passiert, rufen Sie uns bitte am selben Tag an.“ Was war es, ist es vorbei, und was jetzt? Niemand hat sich je beschwert, dass das zu kurz war."
 },
 "td-write": {
  "title": "Welche Notiz würdest du gern finden?",
  "q": [
   [
    "Der Etikettendrucker in der Filiale 2 war stehen geblieben. Welche interne Notiz ist die beste?",
    [
     "Symptom: BR2-Labels seit 7:30 Uhr offline. Ursache: Dienst Spooler auf PRN01 gestoppt. Lösung: Restart-Service Spooler. Beweis: Lucia hat um 8:12 Uhr ein Etikett gedruckt.",
     "Druckerproblem gelöst. Benutzer zufrieden.",
     "Habe auf dem Druckserver ein paar Dienste neu gestartet, dann ging es wieder. Wahrscheinlich Windows.",
     "Der Drucker war wieder kaputt, weil sich in der Filiale 2 niemand darum kümmert."
    ],
    "Symptom, Ursache, Lösung, Beweis. Mit dem Namen des Rechners, dem Befehl und der Uhrzeit."
   ],
   [
    "Du konntest die Ursache nicht finden. Nach einem Neustart geht der Computer wieder. Was schreibst du?",
    [
     "Ursache nicht gefunden. Läuft seit dem Neustart um 9:40 Uhr. Falls es wiederkommt, zuerst das Ereignisprotokoll sichern.",
     "Ursache: Windows-Update.",
     "Ursache: Benutzerfehler.",
     "Nichts. Ein Ticket ohne Ursache sieht schlecht aus."
    ],
    "Eine erfundene Ursache schickt die nächste Person in die falsche Richtung. „Nicht gefunden“, mit einer Idee für das nächste Mal, hilft."
   ],
   [
    "Du hast Priya ein vorläufiges Kennwort gegeben. Was gehört ins Ticket?",
    [
     "Kennwort um 8:20 Uhr zurückgesetzt, Identität durch Rückruf geprüft, Änderung bei der nächsten Anmeldung verlangt.",
     "Neues Kennwort: Tidal-Crane-4417!",
     "Kennwort zurückgesetzt. Sie hatte es wieder auf einen Zettel geschrieben.",
     "Erledigt."
    ],
    "Wie du geprüft hast, wer sie ist, zählt später. Das Kennwort selbst nie."
   ],
   [
    "Welche Antwort schickst du dem Kunden?",
    [
     "Sie können wieder drucken. Der Druckdienst war stehen geblieben, und wir haben ihn gestartet. Wenn es wieder passiert, rufen Sie uns bitte am selben Tag an.",
     "Spooler auf PRN01 war im Status Stopped, neu gestartet mittels SCM, Ereignis 7031.",
     "Ticket geschlossen.",
     "Es war nichts Ernstes. Prüfen Sie nächstes Mal bitte zuerst das Kabel."
    ],
    "Was war es, ist es vorbei, und was jetzt. In Worten, die die Person kennt."
   ],
   [
    "„Mein Excel ist langsam.“ Welche Frage stellst du zuerst?",
    [
     "Seit wann, und ist es jede Datei oder nur eine?",
     "Haben Sie versucht, es neu zu starten?",
     "Welche Version von Excel ist es?",
     "Könnten Sie mir Ihren Computer schicken?"
    ],
    "„Seit wann“ findet die Änderung, und „jede Datei oder eine“ schneidet das Problem in zwei Hälften."
   ]
  ]
 },
 "td-handover": {
  "title": "Ein Ticket abgeben, ohne es wegzuwerfen",
  "body": "Du wirst nicht jedes Ticket lösen, und das sollst du auch nicht. Jemand anderes hat die Rechte, jemand anderes hat die Erfahrung, oder es ist zehn nach sechs. **Eskalieren** heißt nicht versagen. Ein Ticket zwei Tage lang zu behalten, weil du nicht fragen willst: Das ist versagen.\n\nEine einfache Regel: Setz dir eine Grenze, bevor du anfängst. Dreißig Minuten für eine Priorität 3, zehn für eine Priorität 1. Wenn du keine neue Idee hast und die Zeit um ist, fragst du. Nicht weil du dumm bist, sondern weil jemand wartet.\n\nEntscheidend ist, wie du übergibst. „Geht nicht, bitte mal anschauen“ lässt die nächste Person von vorn anfangen. Schreib, was du **weißt**, was du **versucht** hast und was dabei herauskam, und was du **vermutest**. Drei Zeilen, und die nächste Person beginnt dort, wo du aufgehört hast. Und dann **sag dem Kunden**, wer es jetzt hat. Nichts ist schlimmer, als dreimal anzurufen und die Geschichte dreimal von vorn zu erzählen.\n\nNoch etwas, das in den Lehrbüchern fehlt. Wenn das Ticket gelöst ist, geh hin und frag, was es war. Das dauert eine Minute, und nach einem Jahr solcher Minuten eskalieren die anderen an dich."
 },
 "td-escalate": {
  "title": "Behalten oder abgeben?",
  "q": [
   [
    "Eine Priorität 1, und du suchst seit zehn Minuten ohne neue Idee. Was jetzt?",
    [
     "Du rufst jemanden an und suchst weiter, während du wartest",
     "Du nimmst dir noch eine Stunde, weil du nah dran bist",
     "Du stufst es auf Priorität 3 herab, damit mehr Zeit ist",
     "Du schreibst eine E-Mail und wartest auf Antwort"
    ],
    "Bei einer Priorität 1 gehört die Zeit den Menschen, die nicht arbeiten können, und nicht deinem Stolz."
   ],
   [
    "Welche Übergabe hilft deiner Kollegin am meisten?",
    [
     "WEB01 antwortet seit 9:10 Uhr mit 503. App-Pool zweimal neu gestartet, hält nach Sekunden wieder an. Ereignisprotokoll: Anmeldung als svc-portal nicht möglich. Ich vermute das Kennwort dieses Kontos.",
     "Das Portal ist weg. Ich habe alles versucht. Bitte übernehmen.",
     "Portal kaputt, siehe Screenshot.",
     "Hallo, kannst du mal nach WEB01 schauen, wenn du Zeit hast?"
    ],
    "Gewusst, versucht, vermutet. Sie kann mit dem Konto anfangen und nicht mit dem Kabel."
   ],
   [
    "Du hast das Ticket dem Netzwerkteam gegeben. Was fehlt noch?",
    [
     "Der Kunde erfährt, wer es jetzt hat und wann er mit Neuigkeiten rechnen kann",
     "Nichts, es ist nicht mehr dein Ticket",
     "Du löschst deine Notizen, damit niemand verwirrt wird",
     "Du sagst dem Kunden, er soll direkt beim Netzwerkteam anrufen"
    ],
    "Für den Kunden gibt es nur eine IT-Abteilung, und sie hat gerade nur das Zimmer gewechselt."
   ],
   [
    "Derselbe Drucker bleibt diesen Monat zum fünften Mal stehen. Jedes Mal hilft ein Neustart. Was tust du?",
    [
     "Neu starten und ein Problem-Ticket öffnen, um die Ursache zu suchen",
     "Neu starten, wie immer",
     "Einen neuen Drucker bestellen",
     "Den Benutzern sagen, wie man den Dienst neu startet"
    ],
    "Die Störung ist in einer Minute vorbei. Die fünf Störungen zusammen sind ein Problem, und es hat eine Ursache."
   ],
   [
    "Ein Anrufer will Zugriff auf den Ordner mit den Gehältern, „für einen Bericht, es ist dringend“. Was ist der richtige Schritt?",
    [
     "Du bittest den Eigentümer des Ordners um Genehmigung und sagst dem Anrufer, wer das ist",
     "Du gewährst ihn für heute, weil es dringend ist",
     "Du lehnst ab und schließt das Ticket",
     "Du kopierst die Datei, die er braucht"
    ],
    "Es ist eine Serviceanfrage, und die Entscheidung liegt nicht bei dir. Nenn die Person, die entscheidet, und der Weg ist frei."
   ]
  ]
 },
 "td-closing": {
  "title": "Ab jetzt: richtig schließen",
  "body": "Du hast in diesem Kurs schon an vielen Fällen gearbeitet. Im dritten Teil, den **Übungsszenarien**, warten hundert weitere. Nach jedem Ticket, das du dort bestehst, kannst du es **schließen wie ein Profi**: die Priorität setzen und die Notiz schreiben, mit Symptom, Ursache, Lösung und Beweis.\n\nNiemand benotet deine Sprache. Das Labor schaut auf ein paar Dinge, auf die man schauen kann: ob es eine Ursache gibt, ob ein Rechner oder ein Konto genannt ist, ob es einen Beweis gibt und ob ein Kennwort hineingerutscht ist. Und es zeigt dir, welche Priorität wir vergeben hätten und warum.\n\nDeine Notizen erscheinen in deinem **Arbeitsnachweis**. Ein Arbeitgeber sieht dort nicht nur, dass du den Fall gelöst hast, sondern wie du denkst und wie du schreibst. Einen Dienst neu starten können viele. Menschen, die hinterher erklären können, was passiert ist, sind seltener, und meistens sind sie es, die eingestellt werden."
 }
};
