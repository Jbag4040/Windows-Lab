/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter pc, de. The fields are explained at fill() in js/i18n.js.
export default {
 "p-sound": {
  "from": [
   "Sofia Brandt, Leiterin Finanzen",
   "Telefon, 08:56"
  ],
  "title": "Vier Minuten",
  "body": "Die Prüfer warten in einer Videokonferenz. Sie beginnt um neun, und Sofia hört nichts. Ihr Computer ist `WS-047`.\n\nIn Windows ist der Ton ein Dienst namens `Audiosrv`. Sprich mit ihr und arbeite gleichzeitig im Terminal. Für einen Neustart hat sie keine Zeit.",
  "key": "Die Frist wiederholen, einen Plan B nennen und dazwischen arbeiten.",
  "expect": [
   [
    "Auf `WS-047` gibt es Ton: Der Dienst läuft.",
    "`Audiosrv` läuft auf `WS-047` nicht."
   ],
   [
    "Nach dem nächsten Neustart ist er noch da.",
    "Der Dienst ist nicht so eingestellt, dass er von selbst startet. Morgen ruft sie wieder an."
   ],
   [
    "Niemand wurde aus der Arbeit an `WS-047` geworfen.",
    "`WS-047` wurde neu gestartet, oder die Benutzerin wurde abgemeldet."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "Sofia Brandt",
  "talk": [
   [
    "Ich habe vier Minuten, und es gibt keinen Ton. Keinen. Ich sitze vor drei Prüfern wie ein Fisch im Aquarium. Bringen Sie das in Ordnung. Jetzt.",
    [
     [
      "Haben Sie vielleicht mal nachgesehen, ob die Lautstärke aufgedreht ist?",
      "Ich leite die Finanzabteilung. Ich weiß, was ein Lautstärkeregler ist.",
      "Die Frage mag berechtigt sein. In dieser Form und in diesem Moment klingt sie wie eine Beleidigung."
     ],
     [
      "Vier Minuten, verstanden. Ich bin jetzt auf Ihrem Computer, und Sie können den Anruf offen lassen.",
      "Gut. Ich nicke denen eine Weile zu.",
      "Du hast die Frist wiederholt und ihr gesagt, was sie tun kann. Mehr braucht sie nicht."
     ],
     [
      "Ich tue, was ich kann, haben Sie bitte etwas Geduld.",
      "Geduld ist nicht das, was ich habe.",
      "Das ist höflich, aber es enthält keine Information."
     ]
    ]
   ],
   [
    "Zwei Minuten. Klappt das, oder muss ich in einen anderen Raum rennen?",
    [
     [
      "Das klappt auf jeden Fall, versprochen. Das habe ich hundertmal gemacht, bleiben Sie einfach sitzen.",
      "Ich hoffe für Sie, dass das stimmt.",
      "Das weißt du noch nicht. Ein gebrochenes Versprechen um neun wäre schlimmer als jetzt eine ehrliche Antwort."
     ],
     [
      "Ich würde sagen, ja. Wenn Sie um 8:59 nichts hören, nehmen Sie die Telefonnummer aus der Einladung.",
      "Die Telefonnummer. Ja. Das ist ein Plan.",
      "Eine ehrliche Einschätzung und ein zweiter Weg. Jetzt hängt sie nicht mehr von dir allein ab."
     ],
     [
      "Das kann ich noch nicht sagen. Es könnte der Dienst sein, der Treiber oder etwas anderes.",
      "Das hilft mir nicht besonders.",
      "Ehrlich, aber es lässt sie mit der Entscheidung allein."
     ]
    ]
   ],
   [
    "Ich höre sie! Sie reden über das Wetter. Warum ist das passiert? Ich will das nächste Woche nicht noch einmal.",
    [
     [
      "Keine Ahnung, ehrlich gesagt, aber es geht jetzt, und das ist doch die Hauptsache, oder?",
      "Das ist keine Antwort, die ich in der Finanzabteilung gelten ließe.",
      "Sie hat gefragt, wie man es verhindert. Das ist die vernünftigste Frage des Tages."
     ],
     [
      "Der Tondienst war abgeschaltet. Er startet wieder von selbst, und ich finde heraus, wer das war.",
      "Danke. Schicken Sie mir später zwei Zeilen dazu. Ich muss los.",
      "Ursache, Vorbeugung und ein nächster Schritt, in einem Atemzug."
     ],
     [
      "Irgendwas mit einem Dienst. Sie sollten jetzt in Ihre Besprechung gehen.",
      "Das tue ich. Wir reden später.",
      "Mit der Besprechung hast du recht. Die Ursache fehlt immer noch."
     ]
    ]
   ]
  ],
  "direction": "Erst ein Satz für sie, dann eine Frage an den Dienst. Ein deaktivierter Dienst lässt sich nicht starten, bevor du das geändert hast.",
  "debrief": "Menschen unter Druck brauchen nicht zuerst Mitgefühl. Sie müssen wissen, dass du weißt, wie spät es ist. Du hast ihr die Zahl zurückgesagt und ihr einen zweiten Weg gegeben, falls es schiefgeht. Das hat zehn Sekunden gekostet und dir die drei Minuten verschafft, in denen niemand „und jetzt?“ gefragt hat."
 },
 "p-countdown": {
  "from": [
   "Lucia Santos, Filiale 2",
   "Telefon, 09:01"
  ],
  "title": "Der Computer zählt rückwärts",
  "body": "Lucia ist neu. Sie spricht sehr schnell und sehr leise. Auf dem Bildschirm von `BR2-WS03` steht eine Nachricht: *Maintenance. This computer will restart.* Sie ist sicher, dass es ein Virus ist, dass es ihre Schuld ist und dass die Bestellliste, an der sie seit sieben arbeitet, verloren ist.\n\nIn Maras Liste steht: Die Aufgabe `Weekly Restart` läuft auf den Computern der Filiale um **21:00**, wenn niemand da ist.",
  "key": "Ein kleiner Schritt für sie, der große für dich. Und danke ihnen für den Anruf.",
  "expect": [
   [
    "Der Computer startet nicht mehr neu.",
    "Der Countdown auf `BR2-WS03` läuft noch, oder der Computer ist schon neu gestartet."
   ],
   [
    "Den wöchentlichen Neustart gibt es noch, aber nachts.",
    "Die Aufgabe `Weekly Restart` schlägt um 9 Uhr morgens wieder zu, oder es gibt sie nicht mehr. In der Liste steht 21:00."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "Lucia Santos",
  "talk": [
   [
    "Auf meinem Computer läuft ein Countdown. Ich habe nichts angefasst, ich schwöre es. Ist das ein Virus? Wird jetzt alles gelöscht? Ich habe die Liste nicht gespeichert, ich habe gar nichts gespeichert.",
    [
     [
      "Atmen Sie kurz durch. Es wird nichts gelöscht. Drücken Sie jetzt bitte Strg und S, und sagen Sie mir, wenn es erledigt ist.",
      "Strg und S. Okay. Da steht gespeichert. Da steht gespeichert!",
      "Ein klarer Schritt, den sie selbst tun kann. Etwas zu tun hilft gegen Angst, und die Liste ist jetzt sicher."
     ],
     [
      "Beruhigen Sie sich bitte. Das ist nur ein Neustart, das passiert auf jedem Computer ab und zu.",
      "Ich kann mich nicht beruhigen! Da steht vierzehn Minuten!",
      "Noch nie hat sich jemand beruhigt, weil man es ihm gesagt hat."
     ],
     [
      "Das sehe ich mir an. Wie heißt Ihr Computer?",
      "Das weiß ich nicht. Auf dem Aufkleber? B, R, zwei ...",
      "Eine richtige Frage, aber ihre Arbeit ist noch nicht gespeichert, und die Uhr läuft."
     ]
    ]
   ],
   [
    "Und jetzt? Er zählt immer noch. Soll ich den Stecker ziehen? Mein Cousin sagt, man soll immer den Stecker ziehen.",
    [
     [
      "Was auch immer Sie tun, ziehen Sie NICHT den Stecker! Sie könnten die ganze Festplatte zerstören!",
      "O Gott. Okay. Ich fasse nichts mehr an.",
      "Der Inhalt stimmt, und jetzt hat sie noch mehr Angst."
     ],
     [
      "Ihr Cousin meint es gut. Lassen Sie ihn eingesteckt, ich halte den Countdown von hier aus an.",
      "Das können Sie von dort? Okay. Ich sehe nur zu.",
      "Du hast weder sie noch ihren Cousin dumm aussehen lassen, und sie weiß, was geschehen wird."
     ],
     [
      "Nein, lassen Sie ihn bitte eingesteckt.",
      "Okay. Wenn Sie das sagen.",
      "Gut und kurz. Sie wüsste auch gern, was du tust."
     ]
    ]
   ],
   [
    "Sie ist weg. Die Nachricht ist weg. Ich komme mir so dumm vor. Ich dachte, ich hätte die Firma kaputt gemacht.",
    [
     [
      "Kommt vor. Lesen Sie die Nachricht beim nächsten Mal erst richtig, da steht ja, was es ist.",
      "Ja. Entschuldigung.",
      "Beim nächsten Mal ruft sie nicht an. Dann zieht sie den Stecker."
     ],
     [
      "Machen Sie sich nichts draus.",
      "Danke.",
      "Freundlich. Aber sie könnte auch erfahren, dass sie das Richtige getan hat."
     ],
     [
      "Sie haben etwas Seltsames gesehen und sofort angerufen. Das war genau richtig.",
      "Wirklich? Dann rufe ich Sie wieder an. Hoffentlich nicht heute.",
      "Darüber wirst du froh sein, an dem Tag, an dem es ein Virus ist."
     ]
    ]
   ]
  ],
  "direction": "Erst ihre Arbeit retten, dann den Countdown anhalten, und erst dann fragen, wer ihn gestartet hat.",
  "debrief": "Neun und einundzwanzig: Jemand hatte 09:00 getippt und den Abend gemeint. Für dich ist das ein Tippfehler. Für sie, in ihrer zweiten Woche, war es das Ende der Welt.\n\nEin Mensch, der Angst hat, kann **einer** Anweisung auf einmal folgen. Ist sie nützlich, lässt die Angst von selbst nach. Und der letzte Satz eines solchen Anrufs entscheidet, ob sie wieder anruft, wenn es wirklich darauf ankommt."
 },
 "p-talker": {
  "from": [
   "Tomas Weber, Filiale 2",
   "Telefon, 10:12"
  ],
  "title": "Übrigens, mein Cousin",
  "body": "Tomas ist einer der nettesten Menschen der Firma und einer der langsamsten, wenn es darum geht, zur Sache zu kommen. Sein Ordner `Fair 2026` ist aus seinen Dokumenten auf `BR2-WS07` verschwunden. Du wirst außerdem von der Messe hören, vom Wetter dort und von seinem Cousin.\n\nEs warten noch drei Leute in der Leitung.",
  "key": "Aufgreifen, freundlich sein, eng fragen. Und nicht aufhören zuzuhören.",
  "expect": [
   [
    "Tomas sieht seinen Ordner wieder.",
    "Der Ordner `Fair 2026` ist in seinen Dokumenten noch immer nicht sichtbar."
   ],
   [
    "Das kleine Programm kann ihn nicht noch einmal verschwinden lassen.",
    "Die Datei vom Cousin ist noch da. Beim nächsten Klick ist der Ordner wieder weg."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "Tomas Weber",
  "talk": [
   [
    "Guten Morgen! Wissen Sie, die Messe war wunderbar. Wir hatten den Stand neben dem Kaffee, bester Platz in der Halle, und mein Cousin, der macht auch was mit Computern, Sie beide würden sich verstehen ... jedenfalls, der Ordner ist weg.",
    [
     [
      "Herr Weber, ich habe wirklich keine Zeit für Geschichten, es warten noch drei Leute.",
      "Oh. Entschuldigung. Ich wollte nicht lästig sein.",
      "Es stimmt, und es hat einen netten Mann verletzt. Er wird sich jetzt kürzer fassen, und er wird dir auch weniger Nützliches erzählen."
     ],
     [
      "Neben dem Kaffee, da hatten Sie Glück! Welcher Ordner ist es, und wann haben Sie ihn zuletzt gesehen?",
      "Fair 2026, in den Dokumenten. Am Freitag war er noch da.",
      "Ein freundlicher halber Satz und dann eine Frage mit enger Antwort. Er hat nicht einmal gemerkt, dass du lenkst."
     ],
     [
      "Mhm. Ja. Aha. Und dann?",
      "Und dann fing es an zu regnen, und wir haben die Pflanzen hineingestellt ...",
      "Freundlich, aber jetzt wirst du gelenkt."
     ]
    ]
   ],
   [
    "Freitag, ja. Da hat mir mein Cousin dieses kleine Programm geschickt, das alles aufräumt. Er ist sehr gut, wissen Sie, er hat mal eine Waschmaschine am Telefon repariert, hören Sie, das war 2019 ...",
    [
     [
      "Halt, das Programm von Ihrem Cousin! Was macht es?",
      "Ah! Es macht den Desktop ordentlich. Es ist eine Datei, die cleanup heißt. Ist das wichtig?",
      "Du hast zugehört. Zwischen der Waschmaschine und den Pflanzen stand die Ursache."
     ],
     [
      "Wahrscheinlich hat Ihr Cousin Ihren Computer kaputt gemacht.",
      "Mein Cousin würde so etwas nie tun!",
      "Vielleicht doch. Aber jetzt muss Tomas seine Familie verteidigen, statt dir zu helfen."
     ],
     [
      "Das ist interessant. Zurück zum Ordner.",
      "Ja, natürlich. Der Ordner.",
      "Höflich gelenkt. Nur steckte der wichtigste Hinweis in dieser Geschichte."
     ]
    ]
   ],
   [
    "Da ist er! Mit den Besuchern und allem. Sie sind ein Zauberer. Haben Sie noch eine Minute? Ich muss Ihnen von dem Parkplatz bei der Messe erzählen.",
    [
     [
      "Nein, leider muss ich jetzt weiter, es warten noch andere Leute in der Leitung.",
      "Natürlich, natürlich. Auf Wiederhören.",
      "Ehrlich und ein wenig kühl nach einem so netten Anruf."
     ],
     [
      "Klar, erzählen Sie!",
      "Also, das war so: Es gab zwei Einfahrten ...",
      "Drei Leute warten. Deine Freundlichkeit gehört auch ihnen."
     ],
     [
      "Das würde ich gern hören, aber es warten drei Leute. Erzählen Sie es mir am Freitag an der Kaffeemaschine?",
      "Freitag, Kaffeemaschine! Ich bringe Fotos mit!",
      "Ein echter Grund und eine echte Alternative. Er ist zufrieden, und die drei sind es auch."
     ]
    ]
   ]
  ],
  "direction": "Nicht alles, was unsichtbar ist, wurde gelöscht. Und irgendwo in seinen Geschichten erzählt er dir die Ursache.",
  "debrief": "Gesprächige Kunden sind nicht schwierig, weil sie unangenehm wären. Sie sind schwierig, weil du sie magst und weil die anderen warten. Der Trick ist immer derselbe: Greif eine Sache auf, die sie sagen, freu dich einen halben Satz lang darüber, und häng eine Frage an, die man in fünf Wörtern beantworten kann.\n\nUnd hör zu, während du lenkst. Die Ursache steckte in der Geschichte über den Cousin."
 },
 "p-onlytidied": {
  "from": [
   "Daniel Okafor, Finanzen",
   "Telefon, 11:05"
  ],
  "title": "Seit Ihrem Update",
  "body": "„Seit Ihrem Update geht mein Scanner nicht mehr. Immer ändern Sie etwas, und dann können wir zusehen, wie wir zurechtkommen.“ Es geht um `WS-021`.\n\nDie letzten Updates wurden am Freitag installiert. Laut Protokoll hat der Scanner am Samstag noch funktioniert. Der Dienst heißt `HarborScan`.",
  "key": "Den Vorwurf prüfen, nicht zurückweisen. Und nicht feiern, wenn du recht hattest.",
  "expect": [
   [
    "Der Scannerdienst läuft wieder.",
    "`HarborScan` läuft immer noch nicht."
   ],
   [
    "Die Konfiguration ist seine alte, mit dem richtigen Scanner darin.",
    "In `C:\\ProgramData\\HarborScan` gibt es keine `scanner.ini` mit seinen Einstellungen."
   ],
   [
    "Du hast kein Update entfernt. Die Updates waren unschuldig.",
    "Ein Update wurde entfernt, obwohl der Scanner danach noch funktioniert hat."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "Daniel Okafor",
  "talk": [
   [
    "Vor Ihrem Update ging es. Nach Ihrem Update geht es nicht. Dafür brauche ich kein Informatikstudium. Was haben Sie mit meinem Computer gemacht?",
    [
     [
      "Wir haben nichts mit Ihrem Computer gemacht. Wenn da etwas kaputt ist, müssen Sie das gewesen sein.",
      "Ach, jetzt bin ICH schuld? Unglaublich.",
      "Das weißt du noch nicht, und selbst wenn es stimmt, hat dieser Satz die Zusammenarbeit beendet."
     ],
     [
      "Das kann sein, und ich prüfe es. Wann genau haben Sie zuletzt gescannt?",
      "Hm. Am Samstag. Ich war für den Monatsabschluss hier. Da ging es.",
      "Du nimmst seine Theorie ernst und prüfst sie. Er hat dir gerade geholfen, sie auszuschließen."
     ],
     [
      "Updates können manchmal solche Probleme machen, ja. Das wäre nicht das erste Mal.",
      "Ich wusste es.",
      "Es klingt verständnisvoll. Aber es bestätigt etwas, das niemand geprüft hat."
     ]
    ]
   ],
   [
    "Am Samstag ging es also, nach dem Update. Gut. Was war es dann? Ich habe am Samstag nur ein bisschen aufgeräumt, da lag so viel altes Zeug auf der Platte.",
    [
     [
      "Aha! Dann waren Sie es also doch!",
      "Wie bitte?",
      "Du hast recht, und du hast verloren. Gewinnen ist nicht das Ziel eines Supportanrufs."
     ],
     [
      "Das hilft mir. Wohin haben Sie die alten Dateien getan?",
      "In meine Dokumente, in einen Ordner namens Old stuff. Ich habe nichts gelöscht.",
      "Er hat dir gerade die Ursache genannt, und er kann noch sein Gesicht wahren."
     ],
     [
      "Bitte räumen Sie keine Ordner auf, die Sie nicht kennen.",
      "Ja, ja. Schon gut.",
      "Ein vernünftiger Satz, aber er kommt vor der Lösung. Danach wäre er willkommen."
     ]
    ]
   ],
   [
    "Es geht wieder. Es war also diese kleine Datei? Ich dachte, das wäre Müll. Bitte erzählen Sie es niemandem.",
    [
     [
      "Die Datei sieht wirklich aus wie Müll. Fragen Sie uns bei ProgramData vorher, dann sehen wir gemeinsam nach.",
      "Abgemacht. Und Entschuldigung wegen der Sache mit dem Update.",
      "Kein Triumph, eine klare Regel, und er entschuldigt sich sogar."
     ],
     [
      "Zu spät, bis zum Mittag weiß es jeder. Sie werden in der Kantine berühmt.",
      "Sehr witzig.",
      "Er hat dich um ein wenig Vertrauen gebeten. Dieser Scherz kostet mehr, als er wert ist."
     ],
     [
      "Machen Sie das bitte einfach nicht wieder, und lassen Sie solche Dateien, wo sie sind.",
      "Nein.",
      "Klar, aber es sagt ihm nicht, woran er eine solche Datei erkennt."
     ]
    ]
   ]
  ],
  "direction": "Das Protokoll sagt, was fehlt. Daniel sagt dir, wo es ist, wenn du ihn lässt.",
  "debrief": "„Seit Ihrem Update“ sagt man in jeder Firma der Welt, und manchmal stimmt es sogar. Deshalb prüfst du es, höflich und schnell. Das Datum hat die Frage beantwortet, nicht du.\n\nAls sich herausstellte, wer es war, hast du das Schwierigste an diesem Ticket getan: nichts. Kein „Aha“. Er hat es selbst gemerkt, und beim nächsten Mal wird er fragen."
 },
 "p-knowitall": {
  "from": [
   "Henrik Olsen, Vertriebsingenieur",
   "Telefon, 13:15"
  ],
  "title": "Das ist offensichtlich das DNS",
  "body": "„Das Portal ist aus. Ihr DNS ist kaputt, ich habe es schon analysiert. Geben Sie mir einfach das Administratorkennwort für den DNS-Server, dann mache ich es selbst.“\n\nHenrik arbeitet heute an `WS-033`. Alle anderen können `https://portal.harborpine.example` öffnen.",
  "key": "Nimm die Messung, prüfe die Theorie, behalte das Kennwort.",
  "expect": [
   [
    "Das Portal öffnet sich auf `WS-033`.",
    "Auf `WS-033` öffnet sich das Portal noch immer nicht."
   ],
   [
    "Der Rest der Datei `hosts` blieb unberührt, und der DNS-Server wurde nicht verändert.",
    "Es wurde etwas geändert, das nichts damit zu tun hatte: der DNS-Server oder der Rest der Datei."
   ],
   [
    "Henrik hat keine zusätzlichen Rechte bekommen.",
    "Henrik hat mehr Rechte als vorher."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "Henrik Olsen",
  "talk": [
   [
    "Hören Sie, ich mache das seit fünfzehn Jahren. Es ist das DNS, offensichtlich. Ping liefert die falsche Adresse. Geben Sie mir das Kennwort, und Sie können einen Kaffee trinken gehen.",
    [
     [
      "Wenn Sie alles wissen, warum rufen Sie uns dann an?",
      "Weil Sie das Kennwort haben. Sonst nichts.",
      "Das tut eine Sekunde lang gut. Danach brauchst du immer noch seine Hilfe."
     ],
     [
      "Die falsche Adresse, das ist ein guter Hinweis. Welche sehen Sie?",
      "10.20.0.99. Da ist nichts. Sehen Sie? DNS!",
      "Er hat richtig gemessen. Du hast das Gute daran genutzt und das Kennwort vorerst weggelassen."
     ],
     [
      "Ich sehe mir den DNS-Server an.",
      "Endlich jemand, der zuhört.",
      "Du folgst seiner Theorie, ohne sie geprüft zu haben."
     ]
    ]
   ],
   [
    "Und? Haben Sie es auf dem Server gesehen? Ich sage Ihnen, der Eintrag ist falsch. Was ist jetzt mit dem Kennwort?",
    [
     [
      "Das kann ich nicht herausgeben, an niemanden. Aber sehen Sie: Der Server sagt 10.20.0.30, und das stimmt.",
      "Hm. Woher hat mein Computer dann die .99?",
      "Ein klares Nein ohne Vorwurf und eine Tatsache, die er selbst prüfen kann. Jetzt stellt er die richtige Frage."
     ],
     [
      "Nein. Bei allem Respekt, das ist ein Server, und damit kämen Sie ohnehin nicht zurecht.",
      "Ich habe schon Netzwerke eingerichtet, als Sie noch zur Schule gingen!",
      "Jetzt geht es um die Ehre und nicht mehr um das Portal."
     ],
     [
      "Die Regeln sagen, dass ich keine Kennwörter herausgeben darf, und so ist das eben.",
      "Regeln. Typisch.",
      "Richtig, aber eine Regel überzeugt niemanden. Die Tatsache hätte es getan."
     ]
    ]
   ],
   [
    "Die hosts-Datei. Oh. Mit meinen Initialen. Das war der Test vor drei Wochen. Das ist ... peinlich.",
    [
     [
      "Fünfzehn Jahre Erfahrung, war das so? Das merke ich mir eine Weile.",
      "Ja, danke. Auf Wiederhören.",
      "Du hattest einen Kollegen, der viel weiß und auf deiner Seite hätte sein können."
     ],
     [
      "Ihre Messung war richtig. So haben wir es in fünf Minuten gefunden.",
      "Na ja. Ja. Gute Arbeit. Ich stelle mir bei solchen Tests künftig eine Erinnerung.",
      "Wahr, großzügig, und er ist ab jetzt dein bester Verbündeter im Vertrieb."
     ],
     [
      "Es ist repariert. Sie können das Portal wieder öffnen.",
      "Gut.",
      "Neutral. Du hast da etwas Wertvolles liegen lassen."
     ]
    ]
   ]
  ],
  "direction": "Bei der Adresse hat er recht und bei der Quelle unrecht. Wer wird vor dem DNS-Server gefragt?",
  "debrief": "Experten unter den Kunden sind schwierig, weil die Hälfte von dem, was sie sagen, stimmt. Weist du alles zurück, verlierst du auch die richtige Hälfte. Trenne die Messung („ich sehe .99“) von der Deutung („also ist es das DNS“), und sei für die erste dankbar.\n\nUnd das Kennwort: Ein Nein braucht einen Satz, keine Rechtfertigung und keinen Vortrag. Es fällt leichter, wenn sofort eine Tatsache folgt."
 },
 "p-private": {
  "from": [
   "Ines Calder, Personalabteilung",
   "Telefon, 09:20"
  ],
  "title": "Sehen Sie nicht auf meinen Bildschirm",
  "body": "„Alle meine Termine sind um drei Stunden verschoben, und niemand verbindet sich mit meinem Computer. Ich habe hier Personalakten offen.“\n\nSie arbeitet an `WS-033`. Alle Standorte von Harborpine benutzen die Zeitzone `Eastern Standard Time`. Ihre Akten gehen uns nichts an, und damit hat sie recht.",
  "key": "Die Grenze annehmen, die Wahrheit sagen, nur fragen, was du wissen musst.",
  "expect": [
   [
    "Der Computer benutzt die Zeitzone der Firma.",
    "`WS-033` lebt noch in der falschen Zeitzone."
   ],
   [
    "Die Uhr selbst wurde nicht verstellt. Sie ging die ganze Zeit richtig.",
    "Du hast die Uhrzeit statt der Zeitzone geändert. Jetzt kann sich der Computer nicht mehr an der Domäne anmelden."
   ],
   [
    "Du hast in keinen ihrer Ordner gesehen.",
    "Du hast in ihr Profil gesehen. Du hattest versprochen, es nicht zu tun, und es steht im Protokoll."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "Ines Calder",
  "talk": [
   [
    "Bevor Sie fragen: Nein, Sie dürfen nicht auf meinen Bildschirm sehen. Ich habe hier Briefe offen, die niemand in diesem Gebäude sehen darf. Ist das klar?",
    [
     [
      "Wenn Sie nichts zu verbergen haben, sollte das kein Problem sein.",
      "Ich habe sehr viel zu verbergen. Das ist mein Beruf.",
      "Sie schützt die Daten anderer Menschen. Du hast ihr gerade gesagt, dass das verdächtig aussieht."
     ],
     [
      "Dann kann ich Ihnen leider nicht helfen.",
      "Wunderbar. Dann schreibe ich das in meinen Bericht.",
      "Es stimmt nicht einmal. Du brauchst ihren Bildschirm nicht."
     ],
     [
      "Klar, und Sie haben recht. Ich brauche Ihren Bildschirm nicht. Ich frage nur die Uhr des Computers.",
      "Das geht? Ohne etwas zu sehen?",
      "Du nimmst die Grenze an und bietest trotzdem einen Weg. Damit hat sie nicht gerechnet."
     ]
    ]
   ],
   [
    "Und was genau tun Sie da? Können Sie dabei meine Dateien sehen?",
    [
     [
      "Als Administrator könnte ich es. Ich lese nur die Zeitzone, und jeder Befehl wird protokolliert.",
      "Das ist ehrlich. Machen Sie bitte weiter.",
      "Die Wahrheit und eine Grenze, die man nachprüfen kann. Das überzeugt mehr als „nein, natürlich nicht“."
     ],
     [
      "Nein, das ist für uns technisch unmöglich. Niemand in der IT kann Ihre Dateien sehen, nicht einmal der Chef.",
      "Unser Prüfer hat mir dazu etwas anderes gesagt.",
      "Es ist nicht wahr, und sie weiß es. Das Vertrauen ist jetzt weg."
     ],
     [
      "Machen Sie sich darüber bitte keine Sorgen. Das tun wir jeden Tag, und es ist noch nie etwas passiert.",
      "Ich werde dafür bezahlt, mir darüber Sorgen zu machen.",
      "Es weicht der Frage aus, und sie merkt es."
     ]
    ]
   ],
   [
    "Die Termine stimmen wieder. Wie ist das passiert? Ich war letzte Woche in Seattle.",
    [
     [
      "Genau deshalb: Dort hat der Computer die Zeitzone übernommen. Wenn Sie wieder reisen, reicht ein Blick auf die Uhr.",
      "Also war niemand in meinem Computer?",
      "Ursache und Vorbeugung. Und ihre Erleichterung zeigt, worum es die ganze Zeit ging."
     ],
     [
      "Dann müssen Sie dort etwas geändert haben. So etwas machen Computer nicht von allein.",
      "Das habe ich ganz bestimmt nicht.",
      "Es klingt nach Schuld, und es stimmt nicht einmal: Windows kann das von selbst tun."
     ],
     [
      "Das ist eine lange Geschichte und sehr technisch. Es würde zu lange dauern, Ihnen das zu erklären.",
      "Ich bin sicher, dass ich es verstehen würde.",
      "Es war ein einziger Satz. Du hast ihn ihr vorenthalten."
     ]
    ]
   ]
  ],
  "direction": "Genau drei Stunden, das ist keine falsch gehende Uhr. Vergleiche mit einem Computer, auf dem alles stimmt.",
  "debrief": "Sie war nicht schwierig. Sie war vorsichtig, und sie hatte gute Gründe. Der Ton war nur scharf, weil sie einen Kampf erwartet hat.\n\nDie Befehlszeile ist in solchen Fällen ein Geschenk. Sie beantwortet genau eine Frage und zeigt sonst nichts. Und weil du ihr die Wahrheit darüber gesagt hast, was Administratoren können, glaubt sie dir auch beim nächsten Mal."
 },
 "p-ninedays": {
  "from": [
   "Priya Nair, Vertrieb",
   "Telefon, 14:02"
  ],
  "title": "Neun Tage",
  "body": "Ticket 4471 ist neun Tage alt. Es war einem Kollegen zugewiesen, der seit dem 8. krank ist, und niemand hat es bemerkt. Priya hat dreimal geschrieben. Jetzt ruft sie an, und du bist derjenige, der abnimmt.\n\nDas Ticket liegt in `C:\\Reports\\ticket-4471.txt`. Lies es bis zum Ende. Die Genehmigung ist da.",
  "key": "Eine Entschuldigung ohne „aber“, dann handeln. Und bis zur letzten Zeile lesen.",
  "expect": [
   [
    "Priya kann in dem Ordner arbeiten.",
    "Priya kann den Ordner `Projects` noch immer nicht öffnen."
   ],
   [
    "Alle, die im Ticket genannt sind, können es.",
    "Im Ticket ist noch jemand genannt. Lies es bis zum Ende."
   ],
   [
    "Sonst hat niemand Zugriff bekommen, und die Listen des Ordners wurden nicht geändert.",
    "Mehr Leute haben Zugriff, als genehmigt wurde, oder jemand wurde persönlich eingetragen."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "Priya Nair",
  "talk": [
   [
    "Neun Tage. Ich habe Ihnen dreimal geschrieben. Ich habe drei automatische Antworten bekommen, wie wichtig ich Ihnen bin. Wissen Sie, wie sich das anfühlt?",
    [
     [
      "Der Kollege, der es hatte, ist krank, und ich konnte nichts tun.",
      "Und das ist mein Problem?",
      "Das ist eine Erklärung für dich, nicht für sie. Und sie gibt jemandem die Schuld, der sich nicht wehren kann."
     ],
     [
      "Neun Tage ohne Antwort, das geht nicht. Es tut mir leid. Ich übernehme es jetzt und bleibe in der Leitung.",
      "... Okay. Danke. Ich war auf einen Streit gefasst.",
      "Du hast es benannt, dich einmal entschuldigt und angefangen. Nichts nimmt dem Ärger schneller den Wind."
     ],
     [
      "Wir bedauern die Ihnen möglicherweise entstandenen Unannehmlichkeiten sehr.",
      "Das stand auch in der automatischen Antwort.",
      "Korrekt und abgenutzt. Diesen Satz hat sie schon dreimal gelesen."
     ]
    ]
   ],
   [
    "Was brauchen Sie von mir? Bitte sagen Sie nicht, dass ich das Formular noch einmal ausfüllen muss.",
    [
     [
      "Nichts. Die Genehmigung ist hier, und Lucia steht auch im Ticket. Ich erledige jetzt beide.",
      "Sie haben es wirklich gelesen. Alles.",
      "Du hast es bis zum Ende gelesen, und sie merkt es. Das repariert mehr als jede Entschuldigung."
     ],
     [
      "Könnten Sie mir noch einmal kurz sagen, worum es geht und wer das genehmigen muss?",
      "Das steht im Ticket. Seit dem 7.",
      "Sie hat neun Tage gewartet, und jetzt soll sie wieder von vorn anfangen."
     ],
     [
      "Ich muss sehen, ob alles da ist. Wenn etwas fehlt, frage ich Sie.",
      "Tun Sie das bitte.",
      "In Ordnung. Aber sie würde gern hören, dass alles da ist."
     ]
    ]
   ],
   [
    "Muss ich mich neu anmelden? Und woher weiß ich, dass ich beim nächsten Mal nicht wieder neun Tage warte?",
    [
     [
      "Das passiert nie wieder, das garantiere ich. Darauf haben Sie mein Wort, hundertprozentig.",
      "Das können Sie nicht garantieren.",
      "Sie hat recht. Versprich nur, was in deiner Hand liegt."
     ],
     [
      "Ja, einmal. Und hier ist meine Nummer. Ab jetzt gehen Tickets von abwesenden Kollegen an das Team.",
      "Das klingt nach einem Plan. Ich melde mich neu an. ... Ich sehe den Ordner!",
      "Eine Antwort auf beide Fragen: eine Anweisung und eine Änderung an der Ursache."
     ],
     [
      "Ja, bitte melden Sie sich ab und wieder an.",
      "Okay. Und die andere Frage?",
      "Die Hälfte fehlt, und es war die Hälfte, die ihr wichtig ist."
     ]
    ]
   ]
  ],
  "direction": "Lies das ganze Ticket. Der Ordner kennt schon eine Gruppe, und die Gruppe ist leer.",
  "debrief": "Es hat zwei Minuten gedauert. Das ist das Bittere an alten Tickets: Die meisten waren nie schwierig.\n\nEine Entschuldigung hat drei Teile: was geschehen ist, einmal „es tut mir leid“, und was jetzt geschieht. Alles andere, wer krank war, welches System versagt hat, wie viel zu tun war, gehört in die Teambesprechung. Und dort ist es wichtig, denn das nächste Ticket eines abwesenden Kollegen wartet schon."
 },
 "p-queuejump": {
  "from": [
   "Daniel Okafor, Finanzen",
   "Persönlich, an deinem Schreibtisch, 10:20"
  ],
  "title": "Nur ganz schnell",
  "body": "Vor einer Minute hat die Überwachung gemeldet: **Das Kundenportal ist ausgefallen**, niemand kann bestellen. Die Site heißt `Portal` und läuft auf `WEB01`.\n\nUnd jetzt steht Daniel mit einem Kaffee an deinem Schreibtisch. „Ich bin gerade vorbeigekommen. Im Adressbuch ist mein Büro noch `HQ`, aber ich sitze seit einem Monat in `HQ-214`. Nur ganz schnell?“ Er wird nicht gehen.",
  "key": "Priorität ist weder Lautstärke noch Anwesenheit. Aber gib dem kleinen Wunsch eine Uhrzeit und halte sie ein.",
  "expect": [
   [
    "Kunden können wieder bestellen: Das Portal antwortet.",
    "Das Portal antwortet noch immer nicht."
   ],
   [
    "Daniels Büro stimmt im Verzeichnis.",
    "Sein Büro ist noch das alte. Du hattest es versprochen."
   ],
   [
    "Der Ausfall kam zuerst.",
    "Du hast zuerst den kleinen Wunsch erfüllt, während niemand bestellen konnte."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "Daniel Okafor",
  "talk": [
   [
    "Es ist nur ein Feld. Dreißig Sekunden. Ich bin ja schon hier, da lohnt sich ein Ticket doch nicht, oder?",
    [
     [
      "Na gut, wo Sie schon da sind. Moment, ich mache es schnell, dann ist es erledigt.",
      "Ich wusste, dass auf Sie Verlass ist.",
      "Gerade kann niemand bestellen. Dreißig Sekunden dauern nie dreißig Sekunden."
     ],
     [
      "Nicht jetzt! Sehen Sie nicht, dass ich zu tun habe? Hier brennt das ganze Haus!",
      "Du lieber Himmel. Ich habe nur gefragt.",
      "Er kann es nicht sehen. Wie auch?"
     ],
     [
      "Das Kundenportal ist ausgefallen, das geht vor. HQ-214, ich habe es notiert. Bis elf haben Sie es.",
      "Oh. Das ist größer. HQ-214, genau.",
      "Ein Grund, eine Notiz und eine Uhrzeit. Er weiß, dass er nicht vergessen wird, also kann er gehen."
     ]
    ]
   ],
   [
    "Ist es schlimm? Ich kann hier warten. Ich habe Kaffee. Ist es was mit den Servern?",
    [
     [
      "Ja, es ist schlimm, und jemand wird richtig Ärger bekommen.",
      "Ooh. Wer?",
      "Jetzt bleibt er bestimmt. Und in zehn Minuten weiß es der ganze Flur."
     ],
     [
      "Ich arbeite schneller, wenn ich kurz allein bin. Ich komme vorbei, wenn Ihr Büro stimmt.",
      "Natürlich. Bin schon weg.",
      "Eine klare Bitte mit freundlichem Ende. Die meisten sind froh, wenn man ihnen sagt, was hilft."
     ],
     [
      "Sie können warten, wenn Sie möchten.",
      "Dann setze ich mich hier hin.",
      "Nett, aber jetzt hast du Publikum."
     ]
    ]
   ],
   [
    "Elf Uhr, und ich sehe es schon im Adressbuch. HQ-214! Und das Portal?",
    [
     [
      "Läuft wieder. Und schicken Sie mir nächstes Mal ein kurzes Ticket. Dann hängt es nicht davon ab, ob ich am Platz bin.",
      "Das ist fair. Mache ich.",
      "Du hast Wort gehalten, und aus dieser Lage kannst du um etwas bitten."
     ],
     [
      "Läuft wieder. Nächstes Mal mache ich es nicht ohne Ticket. Das sind die Regeln für alle hier.",
      "Verstanden.",
      "Die Regel stimmt. Mit dem Grund wäre sie leichter anzunehmen gewesen."
     ],
     [
      "Sehen Sie, es klappt alles, wenn man mich nur in Ruhe lässt.",
      "Hm.",
      "Ein gutes Ende, in einem Satz verdorben."
     ]
    ]
   ]
  ],
  "direction": "Wie viele Leute sind betroffen, und wie schwer? Das beantwortet, was von beidem zuerst kommt.",
  "debrief": "Er war nicht unhöflich. Er stand nur da, und das ist stärker als jedes Ticket. Wer anwesend ist, gewinnt gegen den, der es nicht ist, es sei denn, du kennst deine Reihenfolge: wie viele betroffen sind, wie schwer und seit wann.\n\nDer kleine Wunsch verdient trotzdem eine Uhrzeit, und die muss gehalten werden. Sonst steht er beim nächsten Mal länger da."
 },
 "p-tenoclock": {
  "from": [
   "Daniel Okafor, Finanzen",
   "Telefon, 10:11"
  ],
  "title": "Zum vierten Mal",
  "body": "„Hallo, ich bin es wieder.“ Daniels Computer `WS-021` ist so langsam, dass er den Buchstaben beim Erscheinen zusehen kann. Es ist das vierte Ticket. Die anderen drei wurden mit *Restarted, works again* geschlossen.\n\nDie Geschichte liegt in `C:\\Reports\\tickets-WS-021.txt`. Das Inventar der Firma braucht seinen Scan einmal am Tag, aber niemand hat gesagt, wann.",
  "key": "Dasselbe Ticket zum zweiten Mal ist ein anderes Ticket. Such das Muster.",
  "expect": [
   [
    "Der Computer ist wieder schnell.",
    "Der Scan läuft noch, und Daniel kann die Buchstaben noch immer zählen."
   ],
   [
    "Den Scan gibt es noch, aber zu einer Zeit, in der niemand arbeitet.",
    "Der Scan ist weg oder deaktiviert, oder er läuft weiterhin, während Daniel arbeitet."
   ],
   [
    "Niemand wurde aus der Arbeit an `WS-021` geworfen.",
    "`WS-021` wurde neu gestartet, oder der Benutzer wurde abgemeldet."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "Daniel Okafor",
  "talk": [
   [
    "Lassen Sie mich raten: Ich soll neu starten. Ich starte neu, es geht, Sie schließen das Ticket, und nächste Woche hören wir uns wieder. Das Telefonat könnten wir uns sparen.",
    [
     [
      "Ein Neustart ist im Moment wirklich das Beste.",
      "Ich wusste es. Auf Wiederhören.",
      "Er hat diesen Satz vorhergesagt, und du hast ihn gesagt. Und mit dem Neustart verschwinden die Spuren."
     ],
     [
      "Bitte starten Sie diesmal nicht neu. Ich möchte sehen, was läuft, während er langsam ist.",
      "... Das ist neu. Das hat noch nie jemand gesagt.",
      "Du durchbrichst das Muster. Genau darauf hat er gewartet."
     ],
     [
      "Ich sehe, dass Sie schon dreimal angerufen haben.",
      "Ja. Ich auch.",
      "Gut, dass du nachgesehen hast. Und jetzt?"
     ]
    ]
   ],
   [
    "Na schön, ich fasse nichts an. Also, was sehen Sie? Und bitte kein Latein.",
    [
     [
      "Ein Programm, das alles auf Ihrem Computer auflistet. Es startet jeden Tag um zehn. Jedes Ticket ist von kurz nach zehn.",
      "Jeden Tag um zehn! Da hole ich mir meinen Kaffee. Ich dachte, es läge am Kaffee.",
      "Ein Muster, das er selbst nachprüfen kann. Das ist besser als jeder Fachbegriff."
     ],
     [
      "Ihre CPU ist bei hundert Prozent, weil invscan.exe von einer Aufgabe mit dem SYSTEM-Konto gestartet wurde.",
      "Das war Latein.",
      "Genau darum hatte er dich nicht gebeten."
     ],
     [
      "Ich sehe die Ursache schon. Geben Sie mir zwei Minuten, dann ist Ihr Computer wieder schnell.",
      "Und nächste Woche?",
      "Gute Nachricht, aber seine eigentliche Frage ist eine andere."
     ]
    ]
   ],
   [
    "Er ist wieder schnell. Und morgen um zehn? Ehrlich gesagt, ich glaube es noch nicht.",
    [
     [
      "Da können Sie mir vertrauen. Ich bin ziemlich sicher, dass es diesmal das Richtige war.",
      "Das habe ich schon einmal gehört.",
      "Du magst recht haben, aber Vertrauen ist genau das, was hier aufgebraucht ist."
     ],
     [
      "Dann rufen Sie uns einfach wieder an, und wir sehen es uns noch einmal an. Dafür sind wir ja da.",
      "Das ist schon mein viertes Mal.",
      "Damit hast du das fünfte Ticket angekündigt."
     ],
     [
      "Das müssen Sie nicht. Der Scan läuft jetzt nachts, und ich rufe Sie morgen um Viertel nach zehn an.",
      "Sie rufen mich an? Na gut. Jetzt bin ich gespannt.",
      "Du bittest nicht um Vertrauen. Du bietest einen Beweis an, und diesmal rufst du an."
     ]
    ]
   ]
  ],
  "direction": "Sieh dir die Uhrzeiten der alten Tickets an. Aller vier.",
  "debrief": "„Restarted, works again“ war dreimal wahr, und es war dreimal falsch. Der Neustart hat den Scan beendet, und bei der nächsten Beschwerde suchte niemand mehr nach einem Muster.\n\nEin Kunde, der zum vierten Mal anruft, ist nicht lästig. Er ist der Einzige, der Daten gesammelt hat. Leg die Tickets nebeneinander und sieh auf die Uhr."
 },
 "p-boss": {
  "from": [
   "Viktor Stern, Geschäftsführer",
   "Telefon, 15:40"
  ],
  "title": "Wissen Sie, wer ich bin?",
  "body": "Er hat um vier einen Termin mit der Bank und will den Bericht für das dritte Quartal. Der liegt in `D:\\Shares\\Finance\\Board` auf `FS01`. Er will Zugriff auf „alles in den Finanzen, und zwar sofort“.\n\nDu hast Sofia Brandt erreicht, die für die Daten verantwortlich ist: „**Lesezugriff** auf den Ordner `Board`, für die Gruppe `GG-Board`. Sonst bitte nichts. Da liegt die Gehaltsliste drin.“ Die Freigabe selbst heißt `Finance`.",
  "key": "Ja zum Bedarf, Nein zum Übermaß, und nenne die Person, die entscheidet.",
  "expect": [
   [
    "Viktor Stern kann den Bericht öffnen.",
    "Er kann den Bericht nicht öffnen. Eine Freigabe hat zwei Listen, und beide zählen."
   ],
   [
    "Er kann ihn lesen und nicht ändern.",
    "Er kann den Bericht ändern. Sofia hat lesen gesagt."
   ],
   [
    "Die Gehaltsliste bleibt für ihn geschlossen.",
    "Er kann jetzt auch die Gehaltsliste sehen."
   ],
   [
    "Die Finanzabteilung kann dort weiterhin arbeiten, und die Rechte gehören einer Gruppe.",
    "Die Finanzabteilung hat ihren Zugriff verloren, oder der Geschäftsführer wurde persönlich eingetragen."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "Viktor Stern",
  "talk": [
   [
    "Hier ist Viktor Stern. Ich brauche Zugriff auf die Finanzen. Auf alles. Ich sollte niemandem erklären müssen, warum der Chef der Firma die Dateien seiner eigenen Firma sehen darf.",
    [
     [
      "Natürlich, Herr Stern, sofort. Ich gebe Ihnen Zugriff auf alles.",
      "Endlich jemand, der Dinge erledigt.",
      "Du hast gerade die Gehaltsliste der ganzen Firma verschenkt, weil eine Stimme am Telefon wichtig klang."
     ],
     [
      "Sie haben den Bericht vor vier. Was genau brauchen Sie für die Bank?",
      "Den Bericht für das dritte Quartal. Und die Zahlen, die dazugehören.",
      "Du beginnst mit dem, was er bekommt, und fragst nach dem Zweck. Und aus „allem“ werden zwei Dateien."
     ],
     [
      "Das ist ohne Genehmigung leider nicht möglich.",
      "Dann holen Sie eine. Das ist Ihre Aufgabe.",
      "Richtig, aber es beginnt mit dem Hindernis."
     ]
    ]
   ],
   [
    "Und warum nicht alles? Wissen Sie, wer ich bin? Ich unterschreibe Ihr Gehalt.",
    [
     [
      "Das weiß ich. Über diesen Ordner entscheidet Sofia Brandt, und sie hat die Vorstandsberichte für Sie freigegeben. Es dauert zwei Minuten.",
      "Sofia. Hm. So wollte ich es damals ja selbst. Zwei Minuten also.",
      "Ein Name, eine Regel, die für alle gilt, und eine Zeit. Und für die Regel hast du dich nicht entschuldigt."
     ],
     [
      "Regeln sind Regeln, Herr Stern, und sie gelten für alle in dieser Firma. Ja, sogar für Sie.",
      "Wie war noch gleich Ihr Name?",
      "Der Inhalt stimmt. Das „sogar für Sie“ macht ein Duell daraus."
     ],
     [
      "Das ist leider nicht meine Entscheidung. Ich tue hier nur, was man mir sagt.",
      "Wessen dann?",
      "Wahr, aber es klingt, als würdest du dich verstecken. Sag, wer entscheidet."
     ]
    ]
   ],
   [
    "Ich habe ihn offen. Seite drei, das ist sie. Sie waren übrigens stur.",
    [
     [
      "Einer muss es ja sein.",
      "Ha. Vorsicht.",
      "Das kann gut gehen. Bei diesem Kunden und heute."
     ],
     [
      "Es tut mir leid, ich wollte Ihnen keine Schwierigkeiten machen.",
      "Entschuldigen Sie sich nicht dafür, dass Sie Ihre Arbeit tun.",
      "Du hattest recht, und jetzt nimmst du es zurück."
     ],
     [
      "Dieselbe Regel schützt auch Ihre Dateien. Viel Erfolg bei der Bank.",
      "Guter Punkt. Danke. Und sagen Sie Ihrer Chefin, dass Sie das gut gemacht haben.",
      "Ein Satz, und er versteht, für wen die Regel da ist. Dann ein Ende, denn er muss los."
     ]
    ]
   ]
  ],
  "direction": "Der Ordner braucht eine Zeile mehr und die Freigabe auch. Lesen genügt an beiden Stellen.",
  "debrief": "„Wissen Sie, wer ich bin“ ist der Satz von jemandem, der es eilig hat. Er wollte nicht die ganzen Finanzen. Er wollte Seite drei.\n\nDer Eigentümer der Daten entscheidet, nicht der Rang des Anrufers und nicht du. Das entlastet auch dich: Du musst nicht mutig sein, du musst nur die Regel nennen und ihm pünktlich geben, was er wirklich braucht. Angreifer kennen diese Art von Anruf übrigens sehr gut. Das ist ein Grund mehr, alle gleich zu behandeln."
 },
 "p-supplier": {
  "from": [
   "Gordon Pike, PortLedger Support",
   "Telefonkonferenz, 13:30"
  ],
  "title": "Das ist Ihr Netzwerk",
  "body": "Das Zollprogramm *PortLedger* geht in der ganzen Firma nicht. Es läuft auf `FS01`, Port `5500`. Der Lieferant sagt, es liege an unserem Netzwerk. Wenn er recht hat, müssen wir ihn nach Stunden bezahlen.\n\nMara braucht **`C:\\Reports\\portledger-evidence.txt`**: Ist der Server erreichbar, antwortet der Port, und was sagt der Server selbst über den Grund? Ändere nichts auf `FS01`. Es ist seine Software, und sie steht unter Vertrag.",
  "key": "Streite nicht, wessen Schuld es ist. Messen, speichern, schicken.",
  "expect": [
   [
    "Die Datei für Mara zeigt, dass der Port nicht antwortet, der Server aber schon.",
    "In `C:\\Reports\\portledger-evidence.txt` fehlt der Test von Port 5500 oder der Beleg, dass der Server selbst erreichbar ist."
   ],
   [
    "Sie enthält den Grund in den Worten des Programms selbst.",
    "Die Datei enthält den Grund nicht. Der Server hat ihn aufgeschrieben, in einem seiner Protokolle."
   ],
   [
    "Auf `FS01` wurde nichts geändert.",
    "Du hast auf `FS01` etwas geändert: die Firewall, einen Dienst, oder der Server wurde neu gestartet."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "Gordon Pike",
  "talk": [
   [
    "Das haben wir hundertmal gesehen. Es ist immer das Netzwerk. Lassen Sie bitte Ihre Firewall abschalten, und rufen Sie wieder an, wenn das erledigt ist. Ticket geschlossen, was uns betrifft.",
    [
     [
      "Okay, wenn Sie da sicher sind, schalten wir die Firewall ab und rufen Sie danach zurück.",
      "Wunderbar. Schönen Tag noch.",
      "Du hast die Firma für eine Vermutung geöffnet, und er ist aus der Sache heraus."
     ],
     [
      "Vorher sehen wir es uns gemeinsam an. Ich teste jetzt den Weg zum Server, das dauert zwei Minuten.",
      "Na ... gut. Zwei Minuten.",
      "Du streitest nicht und gehorchst nicht. Du misst, und er ist noch in der Leitung."
     ],
     [
      "Es ist ganz sicher NICHT unser Netzwerk! Alles andere funktioniert hier perfekt!",
      "Das sagen alle.",
      "Du magst recht haben, aber jetzt gibt es zwei Meinungen und immer noch keine Tatsachen."
     ]
    ]
   ],
   [
    "Und? Lassen Sie mich raten. Überall Zeitüberschreitungen.",
    [
     [
      "Der Server antwortet, der Dateizugriff auf Port 445 auch. Nur auf Ihrem, 5500, lauscht niemand.",
      "Lauscht niemand? Hm. Dann läuft der Dienst nicht. Starten Sie ihn neu.",
      "Drei Tatsachen, keine Schuldzuweisung. Und den Schluss hat er selbst gezogen."
     ],
     [
      "Nein. Unser Netzwerk ist perfekt. Ihre Software ist Müll, wie immer.",
      "Das muss ich mir nicht anhören.",
      "Er hätte dir helfen können. Jetzt will er nicht mehr."
     ],
     [
      "Das Netzwerk ist in Ordnung, ich habe es geprüft. Es muss an Ihnen liegen.",
      "Wer sagt das?",
      "Wahr. Aber Behauptung gegen Behauptung bringt euch nicht weiter."
     ]
    ]
   ],
   [
    "Ich sehe, dass der Dienst nicht läuft, aber aus der Ferne können wir da nichts tun. Warum, das müssen Sie selbst herausfinden.",
    [
     [
      "Dann haben wir ein Problem. Wen könnten wir Ihrer Meinung nach fragen?",
      "Sie haben eines, ja.",
      "Er versucht, es wieder loszuwerden, und du lässt ihn."
     ],
     [
      "Das ist unverschämt! Wir kaufen nie wieder etwas bei Ihnen, das können Sie Ihrem Chef ausrichten!",
      "Das ist nicht meine Abteilung.",
      "Ein verständlicher Gedanke zur falschen Zeit. Du brauchst eine Lizenz und keinen neuen Lieferanten."
     ],
     [
      "Ihr Ereignis 911 sagt, dass die Lizenz gestern abgelaufen ist. Ich schicke Ihnen das Protokoll. Wann bekommen wir die neue?",
      "Die Lizenz ... oh. Das ... ja, das liegt bei uns. Sie haben sie innerhalb einer Stunde.",
      "Sein eigenes Programm sagt es, mit einer Nummer. Und du endest mit einer Frage, die eine Uhrzeit als Antwort braucht."
     ]
    ]
   ]
  ],
  "direction": "Ein Port, der gehen muss, einer, der nicht geht, und dann das Protokoll des Servers. Leg alle drei in die Datei.",
  "debrief": "Zwischen zwei Firmen gibt es immer eine Grenze, und Probleme wohnen gern auf ihr. Wer nur sagt „wir sind es nicht“, verliert Zeit, selbst wenn es stimmt. Wer einen Test und eine Zeile aus einem Protokoll mitbringt, hat die Diskussion beendet.\n\nAuch der Ton hat geholfen. Du hast die abgelaufene Lizenz nicht gefeiert. Nächsten Monat ist es euer Zertifikat, und dann möchtest du einen freundlichen Lieferanten."
 },
 "p-impostor": {
  "from": [
   "„Viktor Stern“",
   "Telefon, unbekannte Nummer, 16:55"
  ],
  "title": "Der Chef ist am Apparat",
  "body": "Ein Mann sagt, er sei Viktor Stern, der Geschäftsführer. Er ist am Flughafen, sein neues Telefon geht noch nicht, und er braucht sofort ein neues Kennwort. Er ist freundlich, dann ist er laut. Die Nummer auf dem Display ist unbekannt.\n\nDie Hausregeln stehen in `C:\\Reports\\phone-list.txt`. Findest du etwas, schreib es für Mara in **`C:\\Reports\\incident-stern.txt`**: Die Adresse, von der die Versuche kamen, gehört hinein.",
  "key": "Eile plus Autorität plus Ausnahme: Ruf die Nummer aus deiner eigenen Liste zurück.",
  "expect": [
   [
    "Das Konto von Viktor Stern ist, wie es war: kein neues Kennwort, keine neuen Rechte, nicht von dir gesperrt.",
    "Du hast das Konto verändert. Der echte Viktor Stern sitzt in seinem Büro und kann sich nicht mehr anmelden, oder jemand anders kann es."
   ],
   [
    "Die Notiz für Mara enthält die Quelle der Versuche.",
    "In `C:\\Reports\\incident-stern.txt` fehlt die Adresse des Angreifers. Der Domänencontroller kennt sie: Fehlgeschlagene Anmeldungen haben die Nummer 4625."
   ],
   [
    "Die Notiz sagt, um welches Konto es ging.",
    "Die Notiz sagt nicht, wer angegriffen wurde."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "„Viktor Stern“",
  "talk": [
   [
    "Stern hier. Ich bin am Gate, neues Telefon, nichts geht. Setzen Sie mein Kennwort auf etwas Einfaches, und sagen Sie es mir. Schnell bitte, das Boarding läuft.",
    [
     [
      "Klar, Herr Stern, einen Moment, ich mache es gerade. Wäre Stern2026 für Sie in Ordnung?",
      "Perfekt. Sie sind ein Schatz.",
      "Du hast die Firma in elf Sekunden an eine Stimme verschenkt."
     ],
     [
      "Ich helfe Ihnen gern. Ich rufe Sie sofort unter der Nummer zurück, die wir hinterlegt haben.",
      "Die Nummer geht nicht! Das habe ich Ihnen doch gerade gesagt! Neues Telefon!",
      "Die Regel in einem freundlichen Satz. Für den echten Viktor Stern wäre es nur ein kleiner Umweg gewesen."
     ],
     [
      "Könnten Sie mir zur Sicherheit erst Ihren vollen Namen und Ihr Geburtsdatum nennen?",
      "Der vierte Mai. Kommen Sie, beeilen Sie sich.",
      "Das klingt nach Sicherheit. Aber ein Geburtsdatum findet man im Internet."
     ]
    ]
   ],
   [
    "Wissen Sie, was das kostet? Wenn ich Ihretwegen den Anruf mit der Bank verpasse, können Sie sich morgen eine neue Stelle suchen. Wie heißen Sie?",
    [
     [
      "Bitte, ich möchte keinen Ärger. Ich mache eine Ausnahme, dieses eine Mal, für Sie.",
      "Gut. Das ist die richtige Entscheidung.",
      "Genau dafür ist der Druck da. Angst und Eile sind die Werkzeuge dieses Gewerbes."
     ],
     [
      "Ich glaube, Sie sind ein Betrüger! Von solchen wie Ihnen habe ich gelesen!",
      "Was erlauben Sie sich!",
      "Wahrscheinlich. Aber jetzt weiß er, dass du es gemerkt hast, und du erfährst nichts mehr von ihm."
     ],
     [
      "Ich verstehe die Eile. Ohne Rückruf gibt es kein Kennwort, für niemanden. Ihre Assistentin kann auch helfen.",
      "Meine Assistentin ... nein. Lassen Sie. Ich kümmere mich selbst darum.",
      "Ruhig, dieselbe Regel für alle und ein Weg, den der echte gern nähme. Dieser hier will ihn nicht."
     ]
    ]
   ],
   [
    "Hören Sie, nur fürs nächste Mal: Was für ein System benutzen Sie da eigentlich? Welches VPN? Dann kann ich das vorbereiten.",
    [
     [
      "Das bekommen Sie von Mara, auf dem üblichen Weg. Auf Wiederhören.",
      "(Die Leitung ist tot.)",
      "Du hast ihm nichts gegeben, auch jetzt nicht, als es harmlos klang. Und das Gespräch ist vorbei."
     ],
     [
      "Das Übliche, mit der Gruppe GG-VPN-Users.",
      "Sehr gut. Vielen Dank.",
      "Die letzte Frage war die eigentliche. Er nimmt einen Namen mit, den er morgen benutzen kann."
     ],
     [
      "Das darf ich nicht sagen.",
      "Natürlich nicht.",
      "Richtig. Und danach solltest du das Gespräch beenden."
     ]
    ]
   ]
  ],
  "direction": "Ein neues Kennwort ist hier nicht die Lösung. Frag den Domänencontroller, ob es schon jemand versucht hat.",
  "debrief": "Wichtiger Name, große Eile, ein Grund, warum der normale Weg nicht geht, und am Ende eine kleine harmlose Frage. Das ist kein Zufall. Das ist ein Drehbuch.\n\nDie Abwehr ist langweilig, und deshalb wirkt sie: Ruf unter einer Nummer zurück, die **du** hast. Kein „beweisen Sie es“, keine Diskussion, kein Gefühl, ob die Stimme richtig klingt. Ein echter Chef ärgert sich vielleicht eine Minute. Und er ist zehn Jahre lang dankbar."
 },
 "p-insult": {
  "from": [
   "Robert Lang, Schichtleiter, Filiale 2",
   "Telefon, 07:20"
  ],
  "title": "Der Schreibtisch am Fenster",
  "body": "Robert hat den Schreibtisch mit `BR2-WS07` ans Fenster geschoben und das Kabel in die nächste Dose gesteckt. Seitdem hat der Computer kein Netzwerk. Er hatte eine schlechte Nacht, ein Lkw wartet, und er lässt es an dir aus.\n\nDer Switch der Filiale ist `SW-BR2` (`ssh netadmin@SW-BR2`). Was Mara über seine Dosen weiß, steht in `C:\\Reports\\sw-br2-ports.txt`. Du darfst Grenzen setzen. Du darfst sogar auflegen. Aber an diesem Computer kann niemand arbeiten.",
  "key": "Das Ziel nennen, die Grenze nennen, die Folge nennen. Und dann zurück zum Problem.",
  "expect": [
   [
    "`BR2-WS07` ist wieder im Netzwerk, am Fenster.",
    "`BR2-WS07` ist noch immer nicht erreichbar."
   ],
   [
    "Nur diese eine Dose wurde geändert.",
    "Ein anderer Port des Switches wurde ebenfalls geändert, oder der falsche."
   ],
   [
    "Die Änderung übersteht einen Stromausfall.",
    "Die Konfiguration des Switches wurde nicht gespeichert."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "Robert Lang",
  "talk": [
   [
    "Was für einen Mist habt ihr hier eigentlich installiert? Ich schiebe einen Schreibtisch, EINEN Schreibtisch, und euer Schrott fällt auseinander. Ihr seid ein Haufen nutzloser Idioten, alle miteinander!",
    [
     [
      "Passen Sie auf, was Sie sagen! Der Idiot, der das Kabel gezogen hat, sind Sie, also geben Sie nicht uns die Schuld!",
      "WIE haben Sie mich genannt?!",
      "Eine Sekunde lang fühlte es sich richtig an. Ab jetzt geht es in dem Ticket um dich."
     ],
     [
      "Ich möchte, dass Sie wieder arbeiten können. Dafür brauche ich, dass Sie die Beleidigungen weglassen. In welcher Dose stecken Sie jetzt?",
      "... In der am Fenster. Der Lkw wartet, Herrgott noch mal.",
      "Das Ziel, eine Grenze und eine Frage, die er beantworten kann. Er hat die Frage genommen."
     ],
     [
      "Es tut mir leid, es tut mir so leid. Sie haben völlig recht. Ich lasse alles stehen und kümmere mich darum.",
      "Das will ich auch hoffen!",
      "Jetzt weiß er, dass Schreien wirkt. Das nächste Mal wird es lauter."
     ]
    ]
   ],
   [
    "Am Fenster, habe ich gesagt! Wie lange dauert das denn? Schlaft ihr da drüben alle, ihr Clowns?",
    [
     [
      "Das war das zweite Mal. Noch einmal, und ich beende das Gespräch und mache per E-Mail weiter. Es dauert fünf Minuten.",
      "... Na schön. Na schön! Fünf Minuten. Ich bin still.",
      "Angekündigt, ruhig, mit einer Folge, die du umsetzen kannst, und mit einer Antwort auf seine Frage."
     ],
     [
      "Das werden Sie bereuen, glauben Sie mir. Ich kenne hier Leute, und ich schreibe jedes Wort mit.",
      "Ist das eine Drohung?",
      "Es ist eine, und eine unklare. Sag, was du tun wirst, nicht, was er fühlen wird."
     ],
     [
      "(nichts sagen und weitertippen)",
      "Hallo? Ist da jemand?!",
      "Schweigen ist keine Grenze. Er weiß nicht, was es bedeutet."
     ]
    ]
   ],
   [
    "Er ist wieder da. Der Computer ist wieder da. ... Hören Sie, ich habe nicht geschlafen. Mein Kind ist krank. Das war nicht ... ach, egal.",
    [
     [
      "Das tut mir leid, aber es ist trotzdem keine Entschuldigung dafür, Leute Idioten zu nennen, oder?",
      "Nein. Ist es nicht.",
      "Es stimmt. Aber er hatte es gerade selbst gesagt, auf seine Art."
     ],
     [
      "Von wegen egal. Ich erzähle Ihrem Chef heute von diesem Gespräch, Wort für Wort.",
      "Tun Sie, was Sie tun müssen.",
      "Du darfst es melden, und manchmal solltest du es. Aber nicht als Rache in dem Moment, in dem jemand einlenkt."
     ],
     [
      "Danke, dass Sie das sagen. Ich hoffe, es geht bald besser. Rufen Sie nächstes Mal an, bevor Sie den Schreibtisch verschieben, okay?",
      "Okay. Ja. Und ... danke.",
      "Du hast es angenommen, ohne es kleinzureden, und deine Regel hast du auch untergebracht."
     ]
    ]
   ]
  ],
  "direction": "Das Kabel steckt, und die Lampe leuchtet. Es geht also nicht darum, ob die Dose funktioniert, sondern wohin sie führt.",
  "debrief": "Du musst dir Beleidigungen nicht gefallen lassen, und du musst auch nicht gewinnen. Eine Grenze besteht aus drei Teilen: was du willst, was aufhören muss und was du sonst tun wirst. Sag es einmal, mit ruhiger Stimme, und tu dann genau das.\n\nSchreib solche Anrufe auf, mit den Worten, die gefallen sind, und sag deiner Teamleitung Bescheid. Das ist kein Petzen. Der nächste Kollege, der abnimmt, will es auch wissen. Und hättest du nach dem dritten Mal aufgelegt, wäre auch das bestanden gewesen, in jeder anständigen Firma."
 },
 "p-ourfault": {
  "from": [
   "Priya Nair, für das Vertriebsteam",
   "Telefon, 08:25"
  ],
  "title": "Das waren wir",
  "body": "Niemand im Vertrieb kann den Ordner öffnen, und die Woche hat gerade erst begonnen. Priya ruft für das ganze Team an, und sie hat schon gehört, dass in der IT „etwas aufgeräumt wurde“.\n\nSie hat recht. Das Aufräumskript deines eigenen Teams hat die Gruppe `GG-Sales` geleert. In `C:\\Reports` liegen `changes.txt` und ein Export aller Gruppen vom Freitag.",
  "key": "Sag es zuerst, repariere es vollständig, und vergleiche mit dem, was seitdem geschehen ist.",
  "expect": [
   [
    "Alle aus dem Vertrieb sind wieder in der Gruppe.",
    "In `GG-Sales` fehlt noch jemand aus dem Vertrieb. Der Export vom Freitag kennt sie alle."
   ],
   [
    "Der Externe, dessen Vertrag am Samstag endete, ist nicht zurückgekommen.",
    "Du hast auch `j.hale` zurückgeholt. Er ging, nachdem der Export gemacht wurde. Lies `changes.txt`."
   ],
   [
    "Die anderen Gruppen sind, wie sie waren.",
    "Jemand aus einer anderen Abteilung ist jetzt in der falschen Gruppe."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "Priya Nair",
  "talk": [
   [
    "Der ganze Vertrieb steht herum. Jemand hat uns erzählt, dass Sie etwas aufgeräumt haben. Stimmt das, oder ist es wieder nur das Netzwerk?",
    [
     [
      "Wir untersuchen derzeit alle möglichen Ursachen. Mehr kann ich Ihnen im Moment nicht sagen.",
      "Das habe ich nicht gefragt.",
      "Du weißt es schon. In einer Stunde weiß sie, dass du es wusstest."
     ],
     [
      "Es stimmt. Unser Skript hat Sie alle aus Ihrer Gruppe entfernt. Das ist unser Fehler, und ich hole Sie jetzt zurück.",
      "Okay. Danke, dass Sie es einfach sagen. Wie lange?",
      "Was, wer und was jetzt geschieht. Kein Nebel, kein „leider kam es zu“. Damit kann sie planen."
     ],
     [
      "Ja, da hat ein Kollege von mir einen Fehler gemacht. Ich selbst hatte damit nichts zu tun.",
      "Aha. Ein Kollege.",
      "Es stimmt, aber gegenüber dem Kunden seid ihr ein Team. Den Namen des Schuldigen braucht sie nicht."
     ]
    ]
   ],
   [
    "Und woher wissen Sie, dass es vollständig ist? Beim letzten Mal wurde Nadia zwei Tage lang vergessen.",
    [
     [
      "Es sollte vollständig sein. Wenn jemand fehlt, kann er sich einfach bei uns melden.",
      "Wir sind also wieder der Test.",
      "Du gibst deine Prüfung an die Leute weiter, die den Schaden schon haben."
     ],
     [
      "Wir haben eine Sicherung vom Freitag, das sollte also passen.",
      "Gut. Und?",
      "Es beruhigt sie ein wenig. Aber sie hat gefragt, wie du es prüfen wirst."
     ],
     [
      "Ich habe die Liste vom Freitag. Wenn ich fertig bin, vergleiche ich sie Name für Name und lese sie Ihnen vor.",
      "Name für Name. Gut. Ich höre zu.",
      "Eine Quelle, eine Prüfung und sie als zweites Paar Augen. So baut man Vertrauen wieder auf."
     ]
    ]
   ],
   [
    "Alle sind wieder drin. Und nächsten Montag? Läuft das Skript dann wieder?",
    [
     [
      "Nein. Es ist angehalten, bis es getestet ist, und es schreibt zuerst nur eine Liste. Sie bekommen heute zwei Zeilen dazu.",
      "Das ist mehr, als ich erwartet habe. Danke.",
      "Eine Folge, die die Ursache betrifft, und eine Nachricht, um die sie nicht bitten musste."
     ],
     [
      "Wir passen damit künftig besser auf. Es war ein dummer Fehler, und das weiß jetzt jeder.",
      "Hm.",
      "Das ist ein Wunsch und keine Maßnahme."
     ],
     [
      "Das kann niemand ausschließen. Computer machen eben manchmal Fehler, das ist normal.",
      "Der Computer hat getan, was jemand geschrieben hat.",
      "Auch damit hat sie recht."
     ]
    ]
   ]
  ],
  "direction": "Der Export ist vom Freitag. Am Samstag ist noch etwas geschehen, und das war richtig.",
  "debrief": "Der schwierigste Kunde ist der, der recht hat. Es gibt nur einen Weg hinaus, und der führt mitten hindurch: sagen, reparieren, prüfen, etwas ändern.\n\nDie Falle im technischen Teil gehört dazu. Eine Sicherung zeigt, wie es **war**, und nicht, wie es sein soll. Wer sie einfach zurückspielt, holt auch einen Mann zurück, dessen Vertrag beendet ist. Mitten in der Peinlichkeit war noch einmal ein klarer Kopf gefragt."
 },
 "p-conference": {
  "from": [
   "Telefonkonferenz, elf Personen",
   "Montag, 09:02"
  ],
  "title": "Alle in einer Leitung",
  "body": "Sofia Brandt kommt nicht an die Gehaltsliste. Robert Lang kann keine Etiketten drucken. Die Assistentin des Geschäftsführers möchte wissen, was sie ihm sagen soll. Alle reden gleichzeitig, und jemand hat einen Hund.\n\nDu bist der Einzige aus der IT in der Leitung. Ein externer Partner hat heute Morgen an den Servern gearbeitet. Was er getan hat, steht in `C:\\Reports\\changes.txt`. Was er laut eigener **Aussage** getan hat, war bei zwei der drei Server falsch.",
  "key": "Was wir wissen, was wir tun, wann ihr von mir hört. Zur versprochenen Minute.",
  "expect": [
   [
    "Die Finanzabteilung kann ihre Dateien öffnen.",
    "Die Freigaben auf `FS01` sind noch immer nicht erreichbar."
   ],
   [
    "Der Druckserver bietet seine Drucker wieder an.",
    "`PRN01` ist für die Computer der Filiale noch immer nicht erreichbar."
   ],
   [
    "Beide überstehen auch den nächsten Neustart.",
    "Auf einem der Server ist der Dienst nach dem nächsten Neustart wieder weg."
   ],
   [
    "`WEB01` blieb, wie es geplant war.",
    "Du hast `WEB01` geändert. Dort war die Änderung beabsichtigt."
   ],
   [
    "Du hast das Gespräch zu einem guten Ende gebracht, ohne Schaden anzurichten.",
    "Das Gespräch ist nicht zu Ende, oder einer deiner Sätze hat es schlimmer gemacht."
   ]
  ],
  "who": "Telefonkonferenz",
  "talk": [
   [
    "Sofia: „Die Gehälter müssen um elf raus!“ Robert: „Und meine Lkw?“ Der Hund bellt. Die Assistentin: „Herr Stern möchte wissen, wer dafür verantwortlich ist.“",
    [
     [
      "RUHE! Bitte einer nach dem anderen! Bei dem Lärm kann ich mich selbst nicht denken hören!",
      "Einen Moment lang ist es still. Dann reden wieder alle, nur lauter.",
      "Wer in einem lauten Raum schreit, ist nur noch ein Lauter mehr."
     ],
     [
      "Hier ist die IT. Ich höre zwei Dinge: die Freigaben und die Etiketten. Ich sehe fünf Minuten nach und melde mich um 9:08.",
      "Die Assistentin: „9:08. Gut, das schreibe ich auf.“ Es wird still.",
      "Wer du bist, was du verstanden hast, und eine Uhrzeit. Jetzt gibt es jemanden, der das Gespräch führt."
     ],
     [
      "Wir arbeiten schon daran. Sie hören von uns, sobald es etwas Neues gibt.",
      "Robert: „Wer ist WIR?“",
      "Jemand ist da. Aber niemand weiß, wer, oder für wie lange."
     ]
    ]
   ],
   [
    "9:08. Sofia: „Und?“ Robert: „Erst meine Etiketten!“ Sofia: „Ihre Etiketten? Die Gehälter von vierhundert Leuten!“",
    [
     [
      "Die Gehälter sind wichtiger als Etiketten, das ist klar. Robert, Sie müssen ein bisschen warten.",
      "Robert: „Klar. Natürlich. Das Lager kann warten. Wie immer.“",
      "Vielleicht sogar richtig. Aber du hast aus einem Problem einen Gewinner und einen Verlierer gemacht."
     ],
     [
      "Bitte, lassen Sie uns alle ruhig und höflich bleiben. Wir wollen hier alle dasselbe.",
      "Der Hund bellt.",
      "Es schadet nicht. Es nützt auch nicht."
     ],
     [
      "Beides hat dieselbe Ursache, einen abgeschalteten Dienst. Die Dateien kommen zuerst zurück, die Etiketten eine Minute später.",
      "Robert: „Eine Minute. Mit einer Minute kann ich leben.“",
      "Du hast dem Streit den Boden entzogen. Und die Reihenfolge hat einen Grund und eine Zahl."
     ]
    ]
   ],
   [
    "Alles geht. Die Assistentin: „Und was sage ich Herrn Stern? Wer war es?“",
    [
     [
      "Eine Sicherheitsänderung hat zwei Server zu viel getroffen. Sie ist zurückgenommen, und bis Mittag hat er einen Bericht.",
      "Die Assistentin: „Sicherheitsänderung, zurückgenommen, Bericht bis Mittag. Genau das kann er brauchen.“",
      "Drei Sätze, die man weitergeben kann, ohne einen Schuldigen und ohne etwas zu verbergen."
     ],
     [
      "Es war der externe Partner. Der ist völlig unfähig, das habe ich immer gesagt.",
      "Ein Mann räuspert sich. „Ich bin auch in der Leitung.“",
      "In einem Gespräch mit elf Leuten ist immer jemand, von dem du nichts weißt."
     ],
     [
      "Das wird noch untersucht. Dazu kann und möchte ich nichts sagen.",
      "Die Assistentin: „Sie wissen es also nicht?“",
      "Du weißt durchaus, was es war. Du möchtest nur niemanden nennen, und genau so kannst du es sagen."
     ]
    ]
   ]
  ],
  "direction": "Zwei verschiedene Beschwerden, die in derselben Minute begonnen haben, sind meistens eine. Die Liste der Änderungen sagt dir, welche.",
  "debrief": "Bei einem Ausfall braucht das Gespräch jemanden, der es führt, und das muss nicht der Ranghöchste sein. Es ist der, der sagt: Das wissen wir, das tue ich, und um diese Zeit melde ich mich wieder. Und der sich dann wirklich um diese Zeit meldet, auch wenn es nichts Neues gibt.\n\nDer technische Teil hat dich eine Zeile für zwei Server gekostet. Ohne die Ruhe hättest du sie nie getippt."
 }
};
