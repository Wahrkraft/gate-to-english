# Gate to English · Versionshistorie

Seit Version 22 läuft die App auf GitHub Pages: https://wahrkraft.github.io/gate-to-english/ (Quellcode: Wahrkraft/gate-to-english). Bis Version 21 lief sie als ChatGPT Site mit der Projekt-ID appgprj_6b1de77dcc488191b09c2af17b16d8dd.

Stand 23.12.2026. Ab Version 22 stammen die Commits aus GitHub, bis Version 21 aus Sites. Die Kurzbeschreibungen sind aus den Änderungen und dem Entwicklungsverlauf zusammengefasst. Im Archiv bleibt jede Ausgangsfassung erhalten.

## Version 49 · Tagesplan und Fortsetzen korrigiert · 23.12.2026

- **„Hören und sprechen“ erst nach beiden Aufgaben abgehakt:** Bisher genügte eine Bewertung, auch aus einer anderen Übung. Nach der ersten Aufgabe steht im Tagesplan „1 von 2 erledigt · noch eine Durchsage ansagen“ (oder „hören“). Antippen setzt die angefangene Runde fort, sonst startet nur der offene Teil. Freie Zusatzrunden gibt es erst danach.
- **Nach Pausen eine bekannte Ansage sprechen:** Angesagt wird die letzte Tagesansage derselben Gruppe (Kurzansagen oder München), die wirklich gehört wurde. Bei täglichem Üben bleibt die Reihenfolge gleich.
- **Neue Durchsage erst vorstellen:** Wurde eine Ansage noch nie gehört, etwa an den ersten Übungstagen, erscheint vor dem Sprechen die Karte „Neue Durchsage“ mit Ton, Text und Übersetzung.
- **Ergebnis nach dem Fortsetzen vollständig:** „gewusst“, „schwer“ und „nochmal“ zählen auch die Aufgaben vor der Pause. Bei Runden aus älteren Versionen entfällt die Aufteilung mit einem Hinweis. Eine Bewertung während einer laufenden Aufnahme zählt nicht mehr mit.
- Von Jochen beauftragt (F01, F02 und F05 der Fehleranalyse zu Version 48). Zurückgestellt: F03 (Lernzeit beim Abgleich zweier Geräte) und F04 (Schwieriges bleibt im Sprechtraining vorn, bewusst so seit Version 48).
- Inhalte, Kartenkennungen, Wiederholungstermine und Sicherungen unverändert. Neu ist das optionale Feld `before` im Verlauf gehörter Durchsagen.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden, neue Tests für Tagespaar, Tagesgrenze 5:00 Uhr, 60 Tage ohne Pause, Pausen, Zähler und ältere Runden) und im Browser (Chrome) in 320, 375, 402, 820 und 1366 Pixeln Breite mit Kurzansagen und München: Ablauf mit Neuladen, KI-Clips werden geladen, kein waagerechtes Scrollen, keine Skriptfehler. Offen bleibt ein echtes iPhone.

### Dokumentation zu Version 49 · 23.12.2026

- Bedienungsanleitung neu geschrieben: zwölf Seiten mit Bildschirmfotos aus Version 49. Quelle ist Dokumentation/Anleitung/bedienungsanleitung.html.
- Technische Dokumentation in Technik-GitHub.md zusammengeführt. Die PDFs von Version 21 liegen in Dokumentation/Archiv.
- Einrichtung nach Personen getrennt, iPhone-Test, Ideenliste, Entwicklungsauftrag, README und Projektregeln aktualisiert. Die App selbst ist unverändert.
- Von Jochen beauftragt. Bezeichnungen und Abläufe mit der App im Browser (Chrome) abgeglichen.

## Version 48 · Gezielter nachsprechen · 21.12.2026

- **Nur ganze Sätze:** „Aufnehmen und vergleichen“ und „Shadowing“ üben keine einzelnen Wörter mehr. Eigene Karten zählen als Satz, wenn sie mit einem Satzzeichen enden (ab zwei Wörtern) oder mindestens vier Wörter haben.
- **Schwieriges zuerst:** Sätze, deren letzte Bewertung in einer Richtung „Nochmal“ war, stehen am Anfang der Runde, danach kommen die mit „Schwer“. Den Rest füllen zufällige Sätze auf, insgesamt zehn. Vorher war die Auswahl ganz zufällig.
- Der gewählte Bereich gilt weiter. Aufnehmen und Shadowing ändern Bewertungen und Wiederholungstermine nicht, ein schwieriger Satz bleibt also vorn, bis er in einer anderen Übung besser bewertet wird.
- „Einmal“ (Kurz nachsprechen) ist unverändert. Inhalte, Kartenkennungen, Lernstand und Sicherungen unverändert.
- Von Jochen beauftragt (Vorschlag 6 aus der Analyse von Version 46).
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden, neuer Test für Auswahl und Reihenfolge) und im Browser (Chrome) in 320, 375, 402, 820 und 1366 Pixeln Breite: Startknopf sichtbar, Aufnahme mit simuliertem Mikrofon, kein waagerechtes Scrollen, keine Skriptfehler. Offen bleibt ein echtes iPhone.

## Version 47 · Tagesplan mit Sätzen und Münchner Durchsagen · 21.12.2026

- **Stimmenmix als Standard:** Neue Geräte starten mit den vier KI-Stimmen statt der Systemstimme. Geräte, auf denen noch der alte Standard „System · Automatisch“ steht, wechseln einmalig. Wer danach die Systemstimme wählt, behält sie (Gerät: `gate-voice-default`).
- **„Neues lernen“ statt „Neue Wörter“:** Der zweite Tagesschritt bringt bei fünf neuen Karten pro Tag drei Wörter und zwei Sätze. Wörter und Sätze teilen sich das Tageslimit, auch im Tagestraining. Bisher kamen die 144 Sätze im Tagesplan nie vor.
- **Münchner Durchsagen im Tagesplan:** „Hören und sprechen“ wechselt täglich zwischen Kurzansagen und den 25 Münchner Durchsagen ohne Notfälle. Angesagt wird weiter die Durchsage, die beim letzten Mal zu hören war.
- **Erst zeigen, dann abfragen:** Neue Wörter und Sätze werden mit Ton und Übersetzung vorgestellt und nachgesprochen. Danach fragt die App sie in derselben Runde ab. Gilt für Tagesplan, Tagestraining und „Wörter lernen“.
- **Höraufgaben:** Was beim Sprechen sitzt (Abstand ab 7 Tagen), kommt auch als Höraufgabe dazu, höchstens eine pro Tag.
- **Tagestraining:** Ist wenig fällig, füllen bereits geübte Karten die Runde auf, die am ehesten vergessenen zuerst.
- **Lange Ansagen Satz für Satz:** Münchner Ansagen beginnen mit „Satz für Satz“. Nach zwei guten Bewertungen folgen „Stichwörter“, dann „Frei sprechen“, nach „Nochmal“ geht es eine Stufe zurück. Ansagen aus einem Satz beginnen mit Stichwörtern. Die Stufe lässt sich weiter von Hand wählen. Die deutsche Vorlage ist nach dem Aufdecken eingeklappt. „Meine Schicht“ und „Wechselnde Flugdaten“ bleiben unverändert.
- **Hauptknopf über dem Tagesplan:** Er steht direkt unter dem Tagesziel und ist auch mit Willkommensbotschaft ohne Scrollen sichtbar. Auf niedrigen Bildschirmen sind Botschaft und Tagesziel etwas kompakter.
- Von Jochen nach der Analyse von Version 46 beauftragt. Inhalte und Kartenkennungen unverändert. Lernstand und Sicherungen bleiben kompatibel; neu sind die optionalen Felder `newPhrases` und `newListen` je Lerntag sowie `step` und `wins` bei langen Ansagen.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden; neue Tests für Vorstellung, gemeinsames Limit, Wechsel der Durchsagen, Stufen und Stimmenstandard; bestehende Tests an den neuen Ablauf angepasst). Browserprüfung (Chrome) in 320, 375, 402, 820 und 1366 Pixeln Breite, hell und dunkel: kein waagerechtes Scrollen, keine Skriptfehler, KI-Clips werden geladen. Der Hauptknopf war in je 150 zufälligen Botschaften ab 375 × 667 Pixeln immer frei sichtbar, bei 320 × 568 nicht immer.
- Simulation mit täglichem Üben: Nach 60 Tagen sind alle 64 Wörter, 144 Sätze und 41 Durchsagen eingeführt, im Schnitt etwa 45 Aufgaben pro Tag.
- Offen bleiben Bedienung und Ton auf einem echten iPhone.

## Version 46 · Eigener Zugang für Na · 20.12.2026

- **Getrennte Lernstände:** Jeder Zugang speichert in einem eigenen privaten Daten-Repository. Ein Token für `gate-to-english-daten-na` richtet Nas Zugang ein, Jochens bisheriger Token bleibt bei `gate-to-english-daten`. Die App erkennt das Repository am Token, Na startet mit dem ganzen eingebauten Wortschatz und null geübten Karten. Wunsch von Jochen.
- **Nur Wortschatz übernehmen:** Unter Daten und Sicherung übernimmt ein neuer Knopf aus einer JSON-Sicherung nur die eigenen Karten, ohne Verläufe, Markierungen und Lerntage.
- Bestehende Geräte, Sicherungsformat, Inhalte und Kartenkennungen unverändert.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden, neuer Abgleichtest für zwei Zugänge und den Wortschatz-Import) und im Browser in iPhone-SE- und PC-Größe: Knopf sichtbar, kein waagerechtes Scrollen, keine Skriptfehler.
- Offen: Das Repository `gate-to-english-daten-na` und Nas Token legt Jochen an (siehe Einrichtung-Abgleich.md, Abschnitt 4).

## Version 45 · Da bai zhu als Cartoon-Schweinchen · 20.12.2026

- **Sprechblasen vom weißen Schweinchen:** Die Willkommensbotschaft erscheint als Sprechblase eines gezeichneten weißen Schweinchens (Da bai zhu), das leicht hin und her wippt. Die Unterschrift steht ohne Emoji darunter. Jochens Wunsch.
- Die Kapitänsdurchsagen der Wochenreise und die Upgrades zeigen Da bai zhu mit Kapitänsmütze, die Upgrades ebenfalls als Sprechblase.
- Das Emoji 🐷 wird in Botschaften, Durchsagen und Upgrades durch ein kleines gezeichnetes Schweinchen ersetzt. Vorgelesen wird weiterhin ohne Emoji.
- Die Zeichnung ist ein eingebettetes SVG, ohne zusätzliche Dateien. Bei „Bewegung reduzieren“ wippt nichts.
- Lernstand, Sicherungsformat, Inhalte und Kartenkennungen unverändert.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden) und im Browser in iPhone-SE-, iPhone-13- und PC-Größe: kein waagerechtes Scrollen, keine Skriptfehler.

## Version 44 · Englische Stimmen sprechen „I“ wieder · 20.12.2026

- **Verschluckte Wörter behoben:** Alle 2.580 Clips der vier KI-Stimmen wurden per Spracherkennung (Parakeet TDT 0.6B) mit ihrem Text verglichen. In 60 Clips fehlte das kurze „I“, meist am Satzanfang („I can offer you …“, „I understand …“, „When would I arrive?“), vor allem bei George, Heart und Michael. Dazu kamen einzelne Aussetzer: „At“ und „a“ in Zeitangaben (Michael), der erste Satz der Umsteigerdurchsage nach Warschau (Heart) und die stumme Uhrzeit „Nine fifteen a.m.“ (Heart). Hinweis von Jochen.
- **65 Clips neu eingesprochen** mit Kokoro v1.0 (kokoro-onnx, dieselben Stimmen, WebM/Opus 16 kbit/s mono 48 kHz, ähnliche Lautheit). Jeder neue Clip wurde nach der Umwandlung erneut per Spracherkennung geprüft und gibt den Text vollständig wieder. Die Clips ersetzen die alten an derselben Stelle; Texte, Nummern und Reihenfolge des Sprachpakets bleiben gleich.
- Nicht ersetzt: „How much time do you have between flights?“ (George, „do“ klingt verschliffen, neu erzeugt nicht besser) und das Buchstabieren „R, E, E, D“ (Heart, beide E gehen ineinander über).
- Lernstand, Sicherungsformat, Inhalte und Kartenkennungen unverändert. Neues Sprachpaket, daher lädt der Offline-Modus die Stimmen einmal neu (etwa 13 MB).
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden, darunter Abruf und Bytevergleich aller 2.580 Clips).
- Offen bleibt der Hörtest auf dem iPhone.

## Version 43 · Abwechslung bei Hören und sprechen · 20.12.2026

- **Zwei verschiedene Durchsagen:** Der Tagesschritt „Hören und sprechen“ brachte bisher dieselbe Kurzansage zweimal (erst Zuhören, dann Ansagen) und nach „Nochmal“ noch ein drittes Mal. Jetzt hört Na eine Durchsage und sagt eine andere selbst an: die, die sie am Vortag gehört hat. So kommt jede der 16 Kurzansagen reihum zum Hören und zum Ansagen dran. Hinweis von Jochen.
- **Weitere Runden mit neuen Ansagen:** Wer den erledigten Schritt noch einmal antippt, bekommt zwei zufällige andere Kurzansagen statt derselben Runde.
- **„Nochmal“ je Übung:** Die Wiederholung am Rundenende gilt jetzt für die jeweilige Übung (Hören oder Ansagen). Bisher wurde nach „Nochmal“ beim Hören ein „Nochmal“ beim Ansagen derselben Karte nicht mehr wiederholt.
- Lernstand, Sicherungsformat, Inhalte und Kartenkennungen unverändert.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden; Tagesplan-Test erweitert). Browserprüfung (Chrome) in iPhone-, iPad- und PC-Größe: Tagesschritt, beide Ansagen, erneuter Start, kein waagerechtes Scrollen, keine Skriptfehler.

## Version 42 · Neue Reisebilanz unter der Vitrine · 20.12.2026

- Unter der Souvenir-Vitrine steht statt „2 Wochen unterwegs · 0× in Changchun angekommen“ jetzt eine Bilanz mit dem weitesten bisher erreichten Ziel und dem nächsten Halt, zum Beispiel „Zwei Wochen unterwegs, schon dreimal in Bangkok angekommen. Ob du es diese Woche bis Tokio schaffst?“. Wer schon in Changchun war, liest „Schaffst du es diese Woche wieder bis Changchun?“. Zahlen bis zwölf als Wort. Wunsch von Jochen.
- Lernstand, Sicherungsformat, Inhalte und Kartenkennungen unverändert.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden; neuer Test für die Bilanzsätze). Browserprüfung (Chrome) in iPhone-SE-, iPhone-13-, iPad- und PC-Größe, hell und dunkel: kein waagerechtes Scrollen, keine Skriptfehler.

## Version 41 · Offline-Modus · 20.12.2026

- **App ohne Internet:** Ein Service Worker (`App/src/sw.js`) speichert beim ersten Öffnen mit Internet alle App-Dateien auf dem Gerät. Danach startet die App auch im Flugmodus oder im Funkloch, vom Home-Bildschirm wie im Browser. Wunsch von Jochen.
- **Stimmen ohne Internet:** `App/src/offline.js` lädt im Hintergrund alle 2.580 Clips der vier KI-Stimmen (etwa 13 MB) in den Gerätespeicher, beim ersten Mal einige Sekunden bis wenige Minuten. Bricht das Laden ab, geht es beim nächsten Start oder sobald wieder Internet da ist weiter. Safari fragt Audio in Teilstücken an; der Service Worker beantwortet das auch aus dem Speicher.
- **Abgleich holt nach:** Ohne Internet bleibt jede Änderung wie bisher im Gerätespeicher, auch wenn die App geschlossen wird. Sobald wieder Internet da ist, sendet die App sie an GitHub (beim Öffnen, beim Zurückkehren, alle 20 Sekunden und bei Netzrückkehr). Hat ein anderes Gerät inzwischen geübt, führt die bekannte Zusammenführung (Version 29) beide Stände zusammen. Der Status heißt dann „Offline · Abgleich folgt automatisch“ und steht nur in den Einstellungen, nicht auf der Startseite.
- **Neue Versionen kommen trotzdem an:** Mit Internet lädt die App ihre Startseite immer zuerst aus dem Netz (höchstens 4 Sekunden, sonst die gespeicherte Fassung). Jede Veröffentlichung bringt einen neuen Service Worker mit eigener Build-Kennung; er ersetzt die alten Dateien sofort. Läuft die App gerade im Hintergrund, lädt sie die neue Version, sobald Na wieder auf Home oder in den Einstellungen ist, nie mitten in einer Übung. Der Browser-Zwischenspeicher wird beim Speichern umgangen, damit nie alte und neue Dateien gemischt werden.
- **Neu unter Einstellungen › App › Offline-Modus:** Stand der gespeicherten Stimmen („Bereit · auch ohne Internet“ oder Prozent) und bei Bedarf „Stimmen jetzt speichern“.
- Lernstand, Sicherungsformat, Inhalte und Kartenkennungen unverändert.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden; neuer Test: offline üben, App offline neu starten, Änderungen kommen nach Netzrückkehr auf GitHub an). Chrome mit nachgebildetem GitHub Pages (`max-age=600`): Stimmen in 8 Sekunden gespeichert, ohne Netz neu geladen, KI-Clip ohne Netz abgespielt, neue Version im laufenden Betrieb angekommen und danach auch ohne Netz aktiv. Einstellungen in 320, 390, 820 und 1366 Pixeln Breite, hell und dunkel: kein waagerechtes Scrollen, keine Skriptfehler.
- Offen bleibt der Test auf dem iPhone (siehe Test-iPhone.md, Punkt 11).

## Version 40 · Lockerere Willkommenssätze · 20.12.2026

- Vier Sätze der Willkommensbotschaft (Version 30) humorvoller gefasst, von Jochen freigegeben: „Hallo {Name}! Kaffee gibt's leider nur virtuell, Vokabeln dafür in echt. ☕“, „Hey {Name}! Die Vokabeln haben gewettet, dass du heute nicht kommst. Sie haben verloren. 😏“, „Your English is now officially better than the food in Business Class.“ und „{Zahl} Wörter gelernt. Da bai zhu muss langsam Nachhilfe bei dir nehmen. 🐷“.
- Die Tests für Willkommensbotschaft und Warteschleife rechnen mit dem Lerntag ab 5:00 Uhr (Version 37). Sie schlugen vorher zwischen Mitternacht und 5:00 Uhr fehl; die App selbst war nicht betroffen.
- Lernstand, Sicherungsformat, Inhalte und Kartenkennungen unverändert.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden, auch nach Mitternacht) und im Browser in iPhone-Größe.

## Version 39 · Shadowing fast im Normaltempo · 20.12.2026

- **Neues Tempo beim Shadowing:** Nur die allererste Wiedergabe einer Runde (Phase 1 „Zuhören“ der ersten Karte) läuft mit 90 %. Danach laufen alle Phasen, alle weiteren Karten und „Anhören“ mit 100 %, bis die Übung beendet ist. Bisher begann jede Karte mit 50 %, dann 75 %, und alles war zusätzlich auf das allgemeine Sprechtempo (Standard 83 %) begrenzt. Wunsch von Jochen, als Variante „Einmal 90 %, dann 100 %“ ausgewählt.
- Shadowing richtet sich damit nicht mehr nach der allgemeinen Tempo-Einstellung. Die übrigen Übungen und der Knopf „Langsam“ bleiben unverändert. Wird die erste Wiedergabe vor ihrem Ende angehalten, beginnt sie beim Fortsetzen wieder mit 90 %.
- Bewusste Inhaltsänderung: Die Tempowerte in `shadowPhases` stehen jetzt auf 100 % (Fingerabdruck in `Tests/inhalt-v21.json` neu festgehalten). Lernstand, Sicherungsformat, Karten und Zählung unverändert.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden; Tempo-Test für 90 %/100 % ergänzt) und Chrome (headless) in 320, 390, 820 und 1366 Pixeln Breite: Anzeige „1 / 5 · Zuhören · 90 %“, kein waagerechtes Scrollen.
- Offen bleibt der Hörtest auf dem iPhone.

## Version 38 · Aufgeräumtes „Aufnehmen und vergleichen“ · 20.12.2026

- **Aufbau wie die Abfragekarte:** Oben Zurück, Fortschritt „1/10“, ⋯ und Home, darunter der Übungsname. Die Karte zeigt nur den englischen Satz, die Übersetzung sowie Anhören und Langsam als runde Knöpfe.
- **Großer roter Mikrofonknopf** unter der Karte („Tippen und den Satz nachsprechen“). Während der Aufnahme wird er zum Stopp-Knopf mit Restzeit.
- **Nach der Aufnahme drei Kacheln:** Meine Aufnahme, Vergleichen (hervorgehoben) und Neu aufnehmen. „Löschen“ entfällt, eine neue Aufnahme ersetzt die alte.
- Merken und der Hinweis zur Aufnahme liegen hinter ⋯. Die Zahl „abgeschlossen“ steht nur noch am Rundenende.
- Lernstand, Sicherungsformat, Inhalte und Zählung der Übung unverändert. Von Jochen als Variante A ausgewählt.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden) und Chrome mit simuliertem Mikrofon in 320, 390, 820 und 1366 Pixeln Breite, hell und dunkel: vor, während und nach der Aufnahme kein waagerechtes Scrollen, keine Skriptfehler.
- Offen bleibt der Test mit echtem Mikrofon auf dem iPhone.

## Version 37 · Lerntag beginnt um 5:00 Uhr · 19.12.2026

- **Tageswechsel um 5:00 Uhr statt 6:00 Uhr:** Der alte Tag dauert bis 4:59 Uhr. Um 5:00 Uhr beginnt der neue Lerntag mit allen an diesem Tag fälligen Wiederholungen und dem neuen Kontingent an Vokabeln. Wunsch von Jochen.
- Gilt überall gleich: Fälligkeit (`dueOf`), FSRS-Lerntage, Tageslimit für neue Wörter, Tagesstatistik, Serie und Warteschleife, Wochenreise, „Dein Stapel“ und die Wochenübersicht unter Fortschritt. Wer z. B. um 3 Uhr nachts übt, übt noch für den Vortag.
- Gespeicherte Termine bleiben unverändert; die Regel gilt beim Lesen. Lernstand, Sicherungsformat, Inhalte und Kartenkennungen unverändert.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden; Tests für 4:59/5:00 Uhr ergänzt). Kurze Browserprüfung (Chrome, headless) in iPhone- und PC-Größe für Startseite mit Stapel und Bewertung: kein waagerechtes Scrollen, keine Skriptfehler.
- Offen bleibt der Blick auf einem echten iPhone.

## Version 36 · Reisedurchsagen mit KI-Stimmen · 19.12.2026

- **Geprüft:** Alle bisherigen Durchsagen, Karten, Dialoge und Flugdaten der App hatten bereits Clips in den vier KI-Stimmen. Nur die englischen Durchsagen der Wochenreise (seit Version 31) liefen über die Systemstimme.
- **Neu eingesprochen:** 24 Texte mit Emma, George, Heart und Michael (96 Clips, Kokoro v1.0 wie die vorhandenen Stimmen, WebM/Opus 16 kbit/s): 16 Abflug- und Ankunftsdurchsagen, die Warteschleife und 7 Rückblicke auf die Vorwoche. Namen wie Xiao houzi, Da bai zhu, Changchun, Tanghulu und Xiaolongbao mit angepasster Aussprache. Das Sprachpaket hat jetzt 645 Texte und 2.580 Clips; die bisherigen Clips und ihre Nummern sind unverändert.
- „Anhören“ spielt die gewählte KI-Stimme (auch im Stimmenmix und mit dem eingestellten Tempo). Die Montagsdurchsage spielt Rückblick und Abflug nacheinander. Die Warteschleife hat jetzt auch einen Anhören-Knopf.
- Die Begrüßung und die Upgrades werden nur gelesen, nicht vorgelesen.
- Inhaltsfingerabdruck neu festgehalten (621 → 645 Sprachtexte, Karten unverändert). Lernstand, Sicherungsformat und Kartenkennungen unverändert.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden; neuer Test, dass alle Reisedurchsagen im Sprachpaket liegen und Anhören die richtigen Clips spielt). Wiedergabe in Chrome geprüft.
- Offen bleibt das Anhören auf einem echten iPhone.

## Version 35 · Flugzeug auf der Wochenreise · 19.12.2026

- **Das Flugzeug fliegt:** Auf der Route der Wochenreise (Startseite und „Deine Wochenreise“) steht jetzt ein kleines Flugzeug über einem Himmel mit Wolken. Es steht anteilig zwischen zwei Flughäfen, so sieht Na schon nach wenigen Aufgaben, dass es vorangeht. Beim Öffnen fliegt es mit einem kleinen Hüpfer von der zuletzt gezeigten Stelle zur aktuellen, die geflogene Strecke wächst mit. Danach schwebt es leicht. Bei „Bewegung reduzieren“ auf dem iPhone bleibt es ruhig stehen.
- Die zuletzt gezeigte Stelle liegt nur auf dem Gerät (`gate-trip-plane`). Lernstand, Sicherungsformat, Inhalte und Kartenkennungen unverändert.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden; neuer Test für Position und Startpunkt des Flugzeugs). Browserprüfung (Chrome) in iPhone-SE-, iPhone-13-, iPad- und PC-Größe, hell und dunkel: kein waagerechtes Scrollen, keine Skriptfehler, Flug als Bildfolge kontrolliert.
- Offen bleibt der Blick auf einem echten iPhone.

## Version 34 · Antwort bei Durchsagen hervorgehoben · 19.12.2026

- **Durchsagen verstehen:** Nach dem Aufdecken steht die Antwort auf die Frage groß und farbig in einem eigenen Feld („Antwort“). Der gesprochene Durchsagetext folgt kleiner in normaler Schrift, die deutsche Übersetzung darunter noch etwas kleiner. Wunsch von Jochen nach dem ersten Blick auf dem iPhone.
- Steht über der Karte zweimal dasselbe (z. B. „Durchsagen / Durchsagen“), wird das Thema nicht mehr wiederholt.
- Lernstand, Inhalte und Planung unverändert.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden) und Chrome in iPhone-Größe hell und dunkel.

## Version 33 · Genauere Wiederholplanung · 19.12.2026

- **Lerntage statt 24-Stunden-Blöcke:** FSRS zählt die vergangene Zeit jetzt in Lerntagen mit Tageswechsel um 6:00 Uhr (wie Anki). Abends bewertet und am übernächsten Morgen wiederholt sind 2 Tage, nicht mehr 1. Passt zur Regel aus Version 29, dass Karten ab 6:00 Uhr des Zieltags fällig sind.
- **Gefährdetste Karten zuerst:** Sind mehr fällige Karten da, als in eine Runde passen (10), kommen die mit der geringsten geschätzten Erinnerungswahrscheinlichkeit zuerst statt einer zufälligen Auswahl. Neue Karten bleiben zufällig gemischt.
- **Klarerer Hinweis zu „Schwer“:** „Schwer“ heißt richtig, aber nur mit Mühe. Wer Hilfe brauchte oder falsch lag, nimmt „Nochmal“.
- Bewusst unverändert (Entscheidung von Jochen): FSRS-6 mit Standardwerten und Ziel 90 % Behalten, kein Höchstabstand, 10 Aufgaben pro Runde, neue Vokabeln pro Tag weiter in den Einstellungen wählbar.
- Lernstand, Sicherungsformat, Inhalte und Kartenkennungen unverändert.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden; neue Tests für Lerntage und Reihenfolge nach Erinnerungswahrscheinlichkeit). Kurze Browserprüfung (Chrome, headless) in iPhone-SE-, iPhone-13-, iPad- und PC-Größe für die Bewertungsleiste mit Hinweis: kein waagerechtes Scrollen, keine Skriptfehler.
- Offen bleibt der Blick auf einem echten iPhone.

## Version 32 · Aufgeräumte Abfragekarte · 19.12.2026

- **Abfragekarte nach dem Vorbild von Mànmàn lái:** Oben nur Zurück, Fortschrittsbalken mit „3/10“, ⋯ und Home. Darunter Übungsname und Thema. Die Karte zeigt mit viel Luft nur die Aufgabe (kleine Überschrift wie „Wie sagst du das auf Englisch?“), den Text und nach dem Aufdecken die Lösung. Anhören, Langsam und im Audiomodus Pause/Fortsetzen sind runde Knöpfe.
- **Bewertung unter der Karte:** „Wie gut wusstest du es?“ mit den vier Knöpfen in einer Reihe (ab iPhone-Breite, auf sehr schmalen Geräten unter 356 Pixeln 2 × 2). Zeiten kurz: „10 Min.“, „1 Tag“, „2 Tage“. Die Erklärung zu „Schwer“ und „Nochmal“ öffnet sich über das kleine i.
- **Neue Farbsystematik:** Nochmal rot, Schwer gelb, Gewusst blau, Leicht grün (hell und dunkel). Von Jochen so gewünscht.
- **Werkzeuge hinter ⋯:** Merken, Aufnehmen und Stimme wechseln öffnen sich über den ⋯-Knopf oben und erscheinen unter der Bewertung.
- Lernstand, Sicherungsformat, Inhalte, Kartenkennungen und FSRS-Planung unverändert. „Am Stück sprechen“ und die Rollenspiele behalten ihren Aufbau, bekommen aber die neue Bewertungsreihe.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden; Bewertungstests prüfen jetzt die Leiste unter der Karte). Browserprüfung (Chrome) in iPhone-SE-1-, iPhone-13-, iPad- und PC-Größe, hell und dunkel, Sprechen, Audiomodus, Gespräch und Durchsagen: kein waagerechtes Scrollen, keine Skriptfehler, alle Knöpfe im Bild.
- Offen bleibt der Blick auf einem echten iPhone.

## Version 31 · Wochenreise nach Changchun · 19.12.2026

- **Wochenreise statt alter Flugroute:** Jeden Montag startet der Flieger in München. Alle 20 geübten Aufgaben einer Woche (Montag bis Sonntag) fliegt er einen Flughafen weiter: München, Frankfurt, Lissabon, Bangkok, Tokio, Shanghai, Peking, Changchun (140 Aufgaben). Er fliegt nie zurück. Gezählt werden wie im Flugbuch alle bewerteten Aufgaben und Sprechübungen des Tages. Auf der Startseite steht die Reise als Karte unter dem Hauptknopf, ein Tippen öffnet „Deine Wochenreise“. Unter Fortschritt ersetzt sie die alte Flugroute (Frankfurt, London, New York, Tokio).
- **Durchsagen von Kapitän Da bai zhu 🐷:** Beim Abflug am Montag (mit Rückblick auf die Vorwoche) und bei jeder Ankunft erscheint eine von zwei englischen Durchsagen pro Stadt, mit deutscher Übersetzung zum Aufklappen und „Anhören“. Sie kommt am Ende einer Runde oder auf der Startseite und wird pro Gerät nur einmal gezeigt. Die Frankfurt-Durchsage nennt Frankfurter Würstchen statt Apfelwein, passend zum Souvenir. Texte von Jochen freigegeben.
- **Souvenir-Vitrine:** Brezel, Frankfurter Würstchen, Pastel de nata, Tuk-Tuk, Sushi, Xiaolongbao, Peking-Ente, Tanghulu und Spießchen (Emojis). Jede Woche, die eine Stadt erreicht, zählt ein Souvenir dazu (×N). Noch fehlende sind blass zu sehen.
- **Zufälliges Upgrade:** Am Ende einer Runde erscheint mit etwa 20 Prozent Wahrscheinlichkeit eine kleine Überraschung (Business Class, Lounge-Pass, Fensterplatz, Cockpit-Besuch, Extra-Snack, Priority Boarding), sofern keine Durchsage ansteht.
- **Warteschleife:** Ein fehlender Tag pro Woche (Montag bis Sonntag) unterbricht die Serie nicht mehr. Ist gestern und heute noch nichts geübt, zeigt die Startseite „Warteschleife: Wenn du heute übst, hält deine Serie.“ Die Auszeichnung „Vielfliegerin“ zählt weiter nur lückenlose Tage.
- Bewusst nicht umgesetzt: Gutscheine, Rückenwind, Wörter in der Landessprache.
- Lernstand, Sicherungsformat, Inhalte und Kartenkennungen unverändert. Alles wird aus den Lerntagen berechnet; nur „Durchsage schon gezeigt“ liegt auf dem Gerät (`gate-trip-seen`).
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden; neuer Test für Wochenbeginn, Etappen, Durchsagen, Vitrine, Upgrade-Texte und Warteschleife). Browserprüfung (Chrome) in iPhone-SE-, iPhone-13-, iPad- und PC-Größe, hell und dunkel, für Startseite, Wochenreise, Fortschritt und Ergebnis: kein waagerechtes Scrollen, keine Skriptfehler.
- Offen bleibt der Blick auf einem echten iPhone.

## Version 30 · Willkommensbotschaft von Jojo · 19.12.2026

- **Liebevolle Begrüßung beim Start:** Auf der Startseite erscheint bei jedem App-Start eine zufällige Botschaft: eine Begrüßung mit wechselndem Namen (Xiao houzi, Honey, Schatz, Na, 👋🏻🐒, 😘), ein bis zwei Motivationssätze und die Unterschrift (Da bai zhu 🐷, Dein Jojo 🐷 oder Love, Jojo, dein Da bai zhu 🐷). Texte von Jochen freigegeben.
- Sätze mit Bezug auf den Lernstand erscheinen nur, wenn sie passen: Serie ab zwei Tagen, ab zehn geübten Karten („Wörter und Sätze geübt“), „Gestern warst du auch schon da“ und nach mindestens drei Tagen Pause „Lange nicht gesehen“.
- Die Botschaft bleibt auf der Startseite, bis Na sie mit × schließt oder eine andere Seite öffnet. War die App über eine Stunde im Hintergrund, kommt beim Zurückkehren eine neue (wichtig für die Web-App auf dem iPhone, die oft nicht neu lädt).
- Lernstand, Sicherungsformat, Inhalte und Kartenkennungen unverändert. Die Botschaft wird nicht gespeichert.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden; neuer Test für Botschaft, Schließen, Fortschrittssätze und dass keine Wörter wie „monkey“ oder „Schwein“ vorkommen). Browserprüfung (Chrome) in iPhone-SE-, iPhone-13-, iPad- und PC-Größe, hell und dunkel: kein waagerechtes Scrollen, keine Skriptfehler, Schließen-Knopf 44 × 44 Pixel.
- Offen bleibt der Blick auf einem echten iPhone.

## Version 29 · Ideen aus Mànmàn lái · 19.12.2026

- **Fällig ab 6:00 Uhr:** Wiederholungen mit Tagesabstand sind ab 6:00 Uhr des Zieltags fällig, egal zu welcher Uhrzeit bewertet wurde. So steht morgens fest, was heute ansteht. „Nochmal“ bleibt bei 10 Minuten. Gespeicherte Termine bleiben unverändert, die Regel gilt beim Lesen (`dueOf`), auch für ältere Einträge.
- **Dein Stapel auf der Startseite:** Säulen für heute, die nächsten sechs Tage und „Später“. Dunkelgrün gefestigte Aufgaben, hellorange erste Wiederholungen frisch gelernter Aufgaben. „Heute noch N fällig“ und „Nächste 10 wiederholen“.
- **Tutor-Nachbereitung als Importliste:** Der Unterrichtsauftrag bittet am Ende um eine Zusammenfassung und eine Liste „Englisch;Deutsch“. Unter „CSV importieren“ lässt sich die ganze ChatGPT-Antwort einfügen; Text vor und nach der Liste, Aufzählungszeichen und Codeblöcke werden ignoriert. Im Auftrag stand noch „German or Chinese“, das ist korrigiert.
- **Web-App-Manifest** mit Icons 192/512 (auch maskable), damit die App auf PC und Mac als eigene App installierbar ist und vom Home-Bildschirm als eigene App startet.
- **Abgleich führt zusammen:** Haben zwei Geräte geübt, entsteht keine Auswahl „Zwei Stände“ mehr. Einstellungen wie das Tagesziel kommen vom Gerät, das zusammenführt, eigene Karten und Markierungen aus beiden Ständen, je Karte und Richtung der zuletzt geübte Verlauf, je Lerntag der höhere Wert. Nach einer Wiederherstellung (neue Epoche in `lernstand.json`) wird nicht zusammengeführt, dort bleibt die bisherige Auswahl. Gelöschte eigene Karten können durch ein Gerät mit altem Stand wieder auftauchen.
- Lernstand- und Sicherungsformat kompatibel (neues optionales Feld `epoch` außerhalb von `data`). Inhalte und Kartenkennungen unverändert.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden; neue Tests für 6:00-Regel, Stapel, Tutor-Liste, Einfügen, Zusammenführen und Epoche). Browserprüfung (Chrome) in iPhone-SE-, iPhone-13-, iPad- und PC-Größe, hell und dunkel: kein waagerechtes Scrollen, keine Skriptfehler, Einfügen und „Nächste 10 wiederholen“ funktionieren.
- Offen bleiben der Blick auf einem echten iPhone und ein Abgleichtest mit zwei echten Geräten.

## Version 28 · Deutsche Antworthilfe bei freien Antworten · 17.12.2026

- Überall, wo Na dem Fluggast frei antworten soll und bisher kein inhaltlicher Anhaltspunkt stand, zeigt die App jetzt die erwartete Antwort auf Deutsch („Sag auf Englisch …“). Die Übung wird damit zur Übersetzungsübung. Betroffen: Spontan antworten, Fluggast-Gespräche › Kurz antworten (auch im Tagestraining und bei Einzelkarten aus „Wörter“), Rollenspiele und Gespräche mit Rückfragen.
- Gespräche mit Rückfragen: Im ersten Schritt stehen beide möglichen Antworten auf Deutsch direkt in den Auswahlknöpfen.
- Unverändert: Meine Schicht (eigene Stufen: Einsteiger mit deutschem Vorschlag, Fortgeschritten mit Tipp zum Antippen, Realitätsnah ohne Hilfe), Nachfragen und absichern (hat bereits eine deutsche Aufgabe) und Sätze verändern.
- Alle 144 Fluggast-Karten, 32 Rollenspielschritte und die Gesprächsrouten hatten bereits eine deutsche Übersetzung; es fehlte keine. Inhalte, Kartenkennungen, Lernstand und Sicherungsformat unverändert.
- Dunkelmodus „Runde fortsetzen“: dunkle Schrift auf dem gelben Feld war schon mit Version 27.1 erledigt und wurde erneut geprüft. Die Versionsnummer in „Über die App“ zeigt jetzt 28.
- Geprüft über Tests/start.cjs (alle Prüfungen bestanden). Browserprüfung in iPhone-SE-, iPhone-13- und PC-Größe, hell und dunkel: Hinweis sichtbar, kein waagerechtes Scrollen, keine Skriptfehler.
- Offen bleibt der Blick auf einem echten iPhone.

## Version 27 · Einheitliche Unterseiten · 16.12.2026

- Alle Unterseiten folgen vier Vorlagen im Stil der Startseite. Schlanker Kopf: nur noch Zurückpfeil, der Seitentitel erscheint beim Scrollen klein in der Mitte. Logo und Zahnrad nur auf Home.
- Listenseiten: Zahlen und Flugdaten (Hören/Sprechen als Umschalter, drei Zeilen mit Startknopf), Durchsagen, München · Lufthansa (fünf Themen als eigene Listen statt Akkordeons), Wechselnde Flugdaten und Nachfragen als Zeilen statt Kacheln und Knopfpaaren.
- Start einer Übung: Spontan antworten, Meine Schicht, Wörter lernen, Frei sprechen mit ChatGPT und Fluggast-Gespräche wählen per Antippen statt Aufklappmenü. Erklärungen hinter „So geht’s“. Der gelbe Startknopf bleibt unten im Daumenbereich stehen.
- Übungen: gleicher Kopf mit Zurück, Titel, Zähler und Home-Symbol. Rollenspiele zeigen nur noch einen Hauptknopf; „Dialogtraining“ heißt im Kopf „Rollenspiel“.
- Ergebnis: Ring mit Häkchen, drei Zahlen (gewusst, schwer, nochmal) und als Hauptknopf der nächste Schritt des Tagesplans. Gilt für Kartenrunden, Schicht, Sprechtraining, Gespräche und Nachfragen. Das kaputte Symbol und „Meine Erfolge“ sind weg.
- Fortschritt: Ring wie auf Home, Wochenbalken, Wiederholungen als drei Zahlen, darunter Flugroute, Arbeitsplatz, Auszeichnungen und Zahlen als aufklappbare Zeilen.
- Einstellungen als gruppierte Liste (Lernen, Ton, App), jede Zeile zeigt den aktuellen Wert. „Neue Vokabeln pro Tag“ steht jetzt hier statt auf „Wörter lernen“. Darstellung per Umschalter.
- Kleinere Anpassungen: gelber Speichern-Knopf bei „Neuer Eintrag“, CSV-Beispiel aufklappbar, freundlicher leerer Zustand bei „Gezielt wiederholen“, Tagestraining mit einem Hauptknopf.
- Inhalte, Kartenkennungen, Lernstand und Sicherungsformat unverändert.
- Geprüft mit Node 24 über Tests/start.cjs (alle Prüfungen bestanden). Browserprüfung in iPhone-SE-, iPhone-13-, iPad- und PC-Größe, hell und dunkel, über 30 Seiten: keine verdeckten Knöpfe, kein waagerechtes Scrollen, keine Skriptfehler.
- Offen bleibt der Blick auf einem echten iPhone.

## Version 26 · Startseite als Tagesplan · 16.12.2026

- Neue Startseite: Datum und Begrüßung, Ring mit den Minuten des Tagesziels und der Serie, darunter „Dein Plan für heute“ mit drei Schritten und Häkchen: Wiederholungen (fällige Aufgaben), Neue Wörter (im Rahmen des Tageslimits) und Hören und sprechen (Durchsage des Tages, eine von 16 Kurzansagen, wechselt täglich).
- Ein gelber Hauptknopf zeigt den nächsten Schritt: offene Runde fortsetzen, sonst den nächsten offenen Schritt, nach Abschluss das gemischte Tagestraining. Meine Schicht als dunkles Band darunter. Heller, ruhiger Kopf statt dunkelblauem Bild.
- „Tagestraining anpassen“ bleibt unter Einstellungen › Lernen › Kategorien und Durchsagen. Lernstand und Sicherungsformat unverändert.
- Geprüft mit Node 24 über Tests/start.cjs (alle Prüfungen bestanden, neuer Test für den Tagesplan). Browserprüfung in iPhone-SE-, iPhone-13-, iPad- und PC-Größe, hell und dunkel: keine verdeckten Knöpfe, kein waagerechtes Scrollen, keine Skriptfehler.
- Offen bleibt der Blick auf einem echten iPhone.

## Version 25 · Einheitliche Bewertung mit vier Stufen · 16.12.2026

- Alle Übungen bewerten jetzt mit Nochmal, Schwer, Gewusst und Leicht und zeigen, wann die Aufgabe wiederkommt. Die frühere Dreierwahl (Nochmal, Mit Hilfe, Sicher) bei Durchsagen, Gesprächen, Audiomodus, Flugdaten und Meine Schicht entfällt.
- Jede Bewertung plant die nächste Wiederholung mit FSRS-6 (90 Prozent Zielwert, „Nochmal“ nach 10 Minuten). Außerhalb der Schicht kommt „Nochmal“ zusätzlich einmal am Ende der Runde.
- Lernstand übernommen: Ältere Einträge behalten ihre Fälligkeit. „Mit Hilfe“ gilt als „Schwer“, „Sicher“ als „Gewusst“. Bei der nächsten Bewertung nutzt FSRS die bisherige Stufe als Startwert. Sicherungsformat unverändert, alte JSON-Sicherungen und gemerkte Schichten bleiben ladbar.
- „Schwer“ zählt wie bisher bei den Vokabeln als selbst gewusst und landet zusätzlich unter „Schwieriges festigen“. Schicht-Auswertung zeigt „gewusst“ und „schwer“.
- Geprüft mit Node 24 über Tests/start.cjs (alle Prüfungen bestanden, neuer Test für alte Bewertungen). Eine echte Sicherung mit 30 Lerneinträgen (17 im alten Format) durchgerechnet: alle vier Stufen liefern gültige Termine. Browserprüfung in iPhone-SE-, iPhone-13-, iPad- und PC-Größe, hell und dunkel, inklusive Durchsage, Gespräch und Schicht: keine verdeckten Knöpfe, kein waagerechtes Scrollen, keine Skriptfehler.
- Offen bleibt der Blick auf einem echten iPhone.

## Version 24 · Neue Struktur, ruhigeres Layout · 16.12.2026

- Vier Reiter statt fünf: Home, Üben, Wörter, Fortschritt. Der Reiter „Tutor“ ist jetzt „Frei sprechen mit ChatGPT“ unter Üben › Gespräche.
- Startseite gekürzt: Tagesziel, Tagestraining (mit Textlink „Tagestraining anpassen“ statt zweitem Zahnrad), Fortsetzen, fällig/neu und Meine Schicht. Die sechs Kacheln „Direkt einsteigen“ und „So lernst du“ entfallen (Text jetzt unter Einstellungen › So lernst du). Der Abgleich-Hinweis erscheint nur noch, wenn etwas zu tun ist.
- Üben als ruhige Liste in vier Gruppen (Hören, Sprechen, Gespräche, Am Flughafen) mit einer Bereich-Leiste oben. Sie ersetzt das Menü „Arbeitsplätze“ und die Themen-Auswahlfelder; die acht Arbeitsbereiche bleiben als Bereiche mit Fortschritt erhalten.
- Zusammengelegt: „Sätze verstehen“ (Hörverständnis und Audiomodus), „Nachsprechen“ (Einmal, Mit Aufnahme, Shadowing), „Fluggast-Gespräche“ (Kurz antworten, Rollenspiel, Mit Rückfragen), „Zahlen und Flugdaten“ (Flugdaten üben und Wechselnde Flugdaten). Durchsagen kürzer, Einzelansagen aufklappbar.
- Wörter: Lernen und Wortschatz auf einer Seite. Ein Stern „Merken“ statt Herz und Stern (alte Favoriten bleiben gültig), Filter als Chips, Neu anlegen und CSV hinter „+“.
- In den Übungen liegen Merken, Aufnehmen und Stimme wechseln aufklappbar unter der Hauptaktion. Fortschritt (früher Erfolge/Flugbuch) gestrafft.
- Inhalte, Stimmen, Lernstand, Sicherungsformat und Fortsetzen unverändert. Sicherung des Stands von Version 23 im Branch `sicherung-v23` und als ZIP.
- Geprüft mit Node 24 über Tests/start.cjs (alle Prüfungen bestanden; Tests an die neuen Menüs angepasst und um neue Rückwege ergänzt). Im Browser (Chrome) in iPhone-SE-, iPhone-13-, iPad- und PC-Größe, hell und dunkel: 16 Bildschirme, alle sichtbaren Knöpfe und Felder erreichbar und nicht verdeckt, kein waagerechtes Scrollen, keine Skriptfehler.
- Offen bleiben der Blick auf einem echten iPhone und die Aktualisierung der Bedienungsanleitung (PDF beschreibt Version 21).

## Version 23 · Logo als App-Icon · 16.12.2026

- Das Logo neben „Gate to English“ (gelbes Feld, dunkelblaues Flugzeug) ist jetzt das Icon auf dem Home-Bildschirm von iPhone und iPad, im Mac-Dock und im Browser-Tab. Als Name wird „Gate to English“ vorgeschlagen.
- Bedienung und Inhalte unverändert. Ein bereits angelegtes Home-Bildschirm-Symbol behält das alte Bild, bis die App einmal entfernt und über Safari › Teilen › „Zum Home-Bildschirm“ neu hinzugefügt wird. Der Lernstand bleibt dabei erhalten, solange der Abgleich mit GitHub eingerichtet ist oder vorher eine Sicherung heruntergeladen wurde.
- Geprüft mit Node 24 über Tests/start.cjs (alle Prüfungen bestanden). Im Browser (Chrome) in iPhone-, iPad- und PC-Größe: Icon-Dateien werden geladen, Startseite unverändert, kein waagerechtes Scrollen.
- Offen bleibt der Blick auf das Icon auf einem echten iPhone.

## Version 22 · Umzug auf GitHub Pages · 16.12.2026

- Inhalte, Bedienung und Übungen unverändert aus Version 21 übernommen. Ein neuer Test (Tests/inhalt.cjs) belegt, dass alle 266 Karten, 621 Sprachtexte und 22 Inhaltslisten unverändert vorhanden sind.
- Statische Fassung für GitHub Pages: Die 2.484 Sprachclips (621 Texte, je vier Stimmen) liegen als einzelne WebM/Opus-Dateien vor. Der Server-Teil (Worker, D1-Datenbank, ChatGPT-Anmeldung) entfällt.
- Lernstand-Abgleich über das private Repository Wahrkraft/gate-to-english-daten (Datei lernstand.json) mit einem fine-grained Token, der nur auf dem jeweiligen Gerät gespeichert wird. Jeder Abgleich ist ein Commit. Die letzten 30 Stände sind unter „Automatische Sicherungen“ abrufbar. Warnung 30 Tage vor Ablauf des Tokens.
- Ohne Token arbeitet die App rein lokal. Ein unbenutztes Gerät übernimmt beim Einrichten den GitHub-Stand ohne Rückfrage, sonst greift die bekannte Konfliktauswahl.
- Texte „ChatGPT-Konto“ und „Cloud“ im Abgleich durch GitHub ersetzt. Der Gesprächsauftrag für den ChatGPT-Sprachmodus bleibt.
- Geprüft mit Node 24 über Tests/start.cjs (Build, statische Fassung, Abgleich mit nachgebildetem GitHub, Import einer Beispielsicherung und des bisherigen Exports, Stimmen und alle Clips, Übungen, Fortsetzen, Inhalte). Bedienungsprüfung im Browser (Chromium) in iPhone-13-, iPhone-SE-, iPad- und PC-Größe: 21 Bildschirme, alle sichtbaren Felder und Knöpfe erreichbar und nicht verdeckt, kein waagerechtes Scrollen, Token-Eingabe per Tippen, Tonwiedergabe aus dem Pages-Unterordner.
- Offen bleiben der Test auf einem echten iPhone (Safari, Home-Bildschirm, Ton, Mikrofon) und der Abgleich zwischen echten Geräten. Die PDFs beschreiben noch Version 21; Ergänzungen stehen in Einrichtung-Abgleich.md und Technik-GitHub.md.

## Version 21 · Übungen und Flugbuch · 14.12.2026

- Commit `2cfd0dbdadc3941bcb34b118c6493cb7c15e2bc2`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_9cda2c7b5c4c81919223405fd5e37c9c`
- Kompakte Karten mit eigener Übersetzungszeile, kontrastreiche Bewertungen, gefestigte Wörter und Vorschau auf Wiederholungen im Flugbuch.
- Build, Worker-, Audio-, Cloud- und Pakettests bestanden. Helle und dunkle mobile Darstellung, große Schrift, beide Lernrichtungen und Zählweise wurden geprüft.
- Offen bleiben der Hörtest auf dem iPhone, der Mikrofontest und der Abgleich zwischen echten Geräten.

## Version 20 · Startseite und Navigation · 14.12.2026

- Commit `6f8f766a1a6cf945f93d32b2334833f560d51384`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_38855154473c8191933736427474d547`
- Dunkelblauer Kopf mit persönlicher Begrüßung, sechs direkte Einstiege, gruppierte Trainings und fünf aufklappbare Einstellungsbereiche.
- Build, Worker-, Audio-, Cloud- und Pakettests bestanden. Mobil wurden Startseite, Auswahl, Rückweg und Fortsetzen geprüft.
- Offen bleiben der Hörtest auf dem iPhone, der Mikrofontest und der Abgleich zwischen echten Geräten.

## Version 19 · Tagestraining und Vokabeln · 14.12.2026

- Commit `cbe4a7cd05e04c1f308374e7e883ef6bd5093f17`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_61a3e8ca14888191924736fe4be00a86`
- Mehrfachauswahl im Tagestraining und Durchsagen aus, ganz, Satz für Satz oder zufällig. Der Hinweis zum Antworten ohne Hilfen entfällt.
- Klassische Karten mit vier Bewertungsstufen und Terminanzeige nach [FSRS-6](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py). 90 Prozent Zielwert, zehn Minuten für Nochmal. Frühere Fälligkeiten bleiben erhalten. Die bisherige Stufe liefert beim ersten Übergang eine Näherung.
- CSV-Import mit Vorschau, Dublettenprüfung und Zeitstempel. Fällige Vokabeln vor neuem Import und älterem Bestand, zufällige Reihenfolge pro Gruppe. Getrennte Lernrichtungen mit gemeinsamem Tageslimit. [CSV-Vorlage](Vokabelvorlage.csv).
- Build, Worker-, Cloud-, Audio- und Pakettests bestanden. Geprüft wurden auch die Auswahl, Intervalle, das Limit nach Unterbrechung und die JSON-Sicherung. In der mobilen Vorschau Satztraining, Bewertung und Import einer neuen Karte neben einer Dublette getestet.
- Offen bleiben der Hörtest auf dem iPhone, der Mikrofontest und der Abgleich zwischen echten Geräten.

## Version 18 · Nachfragen und absichern · 14.12.2026

- Commit `e4730e4a906be221359e7ef82ca7551093d73332`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_4e9a0b80aa688191904becd5de41becf`
- Je fünf Situationen zum höflichen Nachfragen und zum Absichern von Angaben. Musterantworten mit Übersetzungen und 24 neue Clips für die vier vorhandenen Stimmen.
- Flughafenatmosphäre für englische Hörbeispiele mit drei Lautstärken, standardmäßig aus. Lokale Einstellung je Konto und Gerät. D1, JSON, Freigabe und bisherige Sprachclips unverändert.
- Build, Worker-, Cloud-, Audio- und Pakettests bestanden. Alte Clip-Zuordnung verglichen, 24 neue Clips dekodiert. Mobile Vorschau mit Lautstärkeauswahl, Fortsetzen und Wechsel zwischen den Runden geprüft.
- Offen bleiben der Hörtest auf dem iPhone, der Mikrofontest und der Abgleich zwischen echten Geräten.

## Version 17 · Gespräche mit Rückfragen · 14.12.2026

- Commit `4d166dbc505c43128146bf1f1fc7bd6a8674e3cd`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_52be369cc01881918a5f04af99d6250e`
- Acht Situationen mit fünf Fluggasttypen und vier Gesprächsschritten. Nach der ersten Antwort bestimmt die Auswahl der Lernenden den weiteren Verlauf. Der gewählte Weg bleibt beim Fortsetzen lokal erhalten.
- Optionaler Auftrag für ein freies Rollenspiel im ChatGPT-Sprachmodus mit Feedback am Ende. Die Lernende überträgt den Auftrag selbst. Keine Änderung an D1, Sicherungsformat oder Freigabe.
- Build, Worker-, Cloud-, Audio- und Pakettests bestanden. 80 Gesprächsverläufe und 40 Aufträge geprüft. Im mobilen Browser Check-in mit Gepäck, Fortsetzen und Wechsel zum Auftrag durchgespielt.
- Offen bleiben der freie Dialog in ChatGPT, der Test auf einem echten iPhone, der Hör- und Mikrofontest und der Abgleich zwischen echten Geräten.

## Version 16 · Meine Schicht am Flughafen · 14.12.2026

- Commit `a4358799e0bb98d899a89547077f514ce6435d0b`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_f6d4d203952c8191add2badfa238f70c`
- Frühschicht mit 8, 14 oder 20 Aufgaben und drei Schwierigkeitsstufen. Fluggastgespräche, wechselnde Flugdaten und Boarding bis zum letzten Aufruf. Auf der höchsten Stufe wechseln die Stimmen und ein abschaltbarer Timer startet nach der Frage.
- Auswertung der Selbstbewertungen, gezielte Wiederholung und Abzeichen für 1, 5 und 10 Schichten. Zwischenstand lokal je Konto, Tageszähler im bestehenden Lernstand einschließlich D1 und JSON.
- Build, Worker-, Cloud-, Audio- und Pakettests bestanden. Alle neun Kombinationen, Fortsetzen, Neustart, Wiederholungen und Sicherung geprüft. Kurze Schicht in mobiler Browseransicht mit fiktiven Daten durchgespielt.
- Offen bleiben der Test auf einem echten iPhone, der Hör- und Mikrofontest und der Abgleich zwischen echten Geräten.

## Version 15 · Wechselnde Flugdaten und spontane Antworten · 13.12.2026

- Commit `dd7779bb644e2bca49bd1229186c9f4c8e3930c6`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_c979ddff95ec8191b5ab6fd1d77923ca`
- 216 Kombinationen aus Flug und Ziel, Verspätung sowie Gate und Abflugzeit. Sechs Flüge je Runde mit Satztraining und kompletter Wiedergabe. 72 neue Clips, verlustfreie Verpackung der WebM-Daten.
- Fünf spontane Fragen aus acht Arbeitsbereichen. Optionaler Timer nach der Frage. Lokale Runden merken Flugvarianten und Zeitlimit. Bewertungen wie bisher in D1 und JSON.
- Build, Worker-, Cloud-, Audio- und Pakettests bestanden. Alle 2460 Clips bytegenau verglichen und 72 neue dekodiert. Mobile Vorschau mit Countdown, Beispielantwort, Satzmodus und Fortsetzen geprüft.
- Offen bleiben der Hörtest aller Varianten, die Prüfung auf einem echten iPhone und der reale Geräteabgleich. Keine inhaltliche Freigabe für dienstliche Verwendung.

## Version 14 · Durchsagen am Stück sprechen · 13.12.2026

- Commit `21585ad0b71be2d95157e7c797218ea78989229f`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_9b3b4dd503e88191b11a4bbdae69ba0a`
- Nach der letzten Satzlösung startet „Gesamte Durchsage anhören“ die vollständige englische Ansage. Freies Sprechen mit optionalen Texten, Aufnahme und Vergleich. Die Bewertung zählt einmal pro Durchgang.
- Lokales Fortsetzen über coach = 3. Keine Aufnahmen im Lernstand. D1, Sicherungen und Sprachpaket unverändert.
- Build, Worker-, Cloud-, Audio- und Pakettests bestanden. Für alle 27 Beispiele Übergang und vollständigen Sprechtext geprüft. Mobile Browseransicht mit Fortsetzen und Rückweg getestet.
- Offen bleiben der Hörtest aller Varianten, die Prüfung auf einem echten iPhone und der reale Geräteabgleich. Keine inhaltliche Freigabe für dienstliche Verwendung.

## Version 13 · Satzweise Selbstkontrolle · 13.12.2026

- Commit `e28beb89d6b174491c8084963f253567491403b7`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_5f55685488e481919313196cdcf63c6c`
- Bei „Satz für Satz“ erscheint zunächst nur der deutsche Satz. Erst „Lösung anzeigen“ zeigt und spricht den englischen Satz. „Nächster Satz“ wechselt zur nächsten deutschen Vorgabe. Selbstbewertung nach dem letzten Satz.
- Fortsetzen speichert weiterhin die Satzposition, die Lösung bleibt verdeckt. Speicherformat, D1 und Sprachpaket unverändert.
- Build, Worker-, Cloud-, Audio- und Pakettests bestanden. Für alle 27 Ansagen deutschen Einstieg und Sprachausgabe nach Freigabe geprüft. Mobile Browseransicht mit vier Sätzen einschließlich Fortsetzen getestet.
- Offen bleiben der Hörtest aller Varianten, die Prüfung auf einem echten iPhone und der reale Geräteabgleich. Keine inhaltliche Freigabe für dienstliche Verwendung.

## Version 12 · Satztraining und Flugdaten · 13.12.2026

- Commit `20806c3af587bfb31b2cecc6e353c4966a1e5ba5`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_cf7eb51651a48191830bae543d2db33b`
- Satztraining, Stichwörter und freie Wiedergabe für die 27 Münchner Ansagen. Pausen, Vergleich und 120 Sekunden Aufnahmezeit mit Restzeit. 15 Flugdatenkarten mit 60 Clips.
- Schwächentraining nach letzter Bewertung, eigene Wiederholung der Durchsagen, Rückmeldung und bis zu fünf Runden lokal pro Konto. Bestehende Karten-IDs und D1 bleiben erhalten.
- Build, Worker-, Cloud-, Audio- und Pakettests bestanden. Alle neuen Clips dekodiert. Mobile Browseransicht mit Beispieldaten, Satzwechsel, Pause, Fortsetzen und Schwächenliste geprüft.
- Offen bleiben der Hörtest aller Varianten, die Prüfung auf einem echten iPhone und der reale Geräteabgleich. Keine inhaltliche Freigabe für dienstliche Verwendung.

## Version 11 · München und Lufthansa · 13.12.2026

- Commit `a8938fabd4e7aa1036b6028be63de0fcc944b6bc`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_f3cb112b7dd881918a7188c38b49accb`
- 27 zweisprachige Übungsansagen aus flughafen_durchsagen_muc_lufthansa.csv, mit fiktiven Daten und je einer Hörfrage und Beispielantwort. Bei Auswahlvarianten wird jeweils ein Beispiel verwendet. Fünf Themen, zwei Rundenarten und Einzelauswahl. Notfalltexte nur auf ausdrückliche Auswahl. Die 16 Kurzansagen behalten ihre Kennungen.
- 320 zusätzliche Audioclips für die vier englischen Stimmen. Keine Änderung an Konten, Sicherungsformat oder D1.
- Build, Worker-, Cloud-, Audio- und Pakettests bestanden. Alle neuen Clips dekodiert. Beide Übungsarten für alle 27 Karten, Rückweg, Lernfortschritt und Sicherungen geprüft. Mobile Browseransicht mit Beispieldaten geprüft.
- Offen bleiben der Hörtest aller Varianten, die Prüfung auf einem echten iPhone und der reale Geräteabgleich. Keine inhaltliche Freigabe für dienstliche Verwendung.

## Version 10 · Zurückpfeil in Menüs und Übungen · 13.12.2026

- Commit `9542a991378985bcc9a5b6a024c8a5af00b916c7`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_b606e14268e081919b406d1cacb4dceb`
- Der Pfeil führt zum aufrufenden Menü. Home bleibt ein direkter Ausstieg. Karten und Sprechtraining verwenden die bestehende Fortsetzung. Der Menüpfad bleibt im Tab.
- Geprüft mit Build, Artefakt-, Cloud-, Audio- und Pakettests. Neue Tests für verzweigte Rückwege, Fortsetzen, Abschlüsse, Formulare und Filter. Im Browser bei 390 Pixeln die Ansageübung, Fortsetzen und den Rückweg über Boarding geprüft.
- Offen bleiben der Test auf einem echten iPhone und der reale Geräteabgleich. Freigabe und Datenformate unverändert.

## Version 9 · Zahnrad für Einstellungen · 13.12.2026

- Commit `c721259c6909d717960b7a22404d8e57f17b0e80`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_98eb67a8943c8191a0f0fa8bc7a0729d`
- Das Zahnrad oben rechts ersetzt die Schieberegler. Position, Beschriftung und Funktion bleiben gleich.
- Build, Worker-, Cloud-, Audio- und Pakettests bestanden. Öffnen der Einstellungen in 390 Pixel breiter Browseransicht geprüft. Kein Test auf einem echten iPhone.

## Version 8 · Vier englische KI-Stimmen und zentrales Sprechtempo · 13.12.2026

- Commit `6d72a79fb492ea11e328a9fceb48edc6e04e26d0`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_cf0b6ff6d2008191b83881b11ff35fca`
- Emma, George, Heart und Michael sowie zyklischer Mix. 502 englische Texte mit 2.008 vorproduzierten WebM/Opus-Clips. Tempo 65, 83 und 100 Prozent mit Hörprobe. Langsamere Shadowing-Phasen bleiben erhalten.
- Die Auswahl bleibt gerätebezogen. Das Tempo gehört weiter zum synchronisierten Lernstand. Deutsche Stimmen, D1-Bindung, Datenformat und private Freigabe bleiben erhalten.
- Geprüft mit Node 24, Build, Worker-Validierung, Cloud-Simulation, Übungs- und Fortsetzungstests, Audiozugriff mit Teilanfragen, Dekodierung aller Clips und lokaler Mobilansicht.
- Offen bleiben der Hörtest auf dem iPhone, der Abgleich zwischen echten Geräten und die vollständige sprachliche Kontrolle. Keine Einladung.

## Version 7 · Kontogebundener Abgleich, Konfliktauswahl und automatische Sicherungen

- Commit `cca97125f78773641eb36b4a72e5e609c8e6e356`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_1f93fcb225c081919f2110759ae8fcf9`

## Version 6 · Home und Neustart von Runden

- Commit `16c0a1499320d88977e7cd27d7b9d13bdacec0b4`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_e16311d966088191988f11adbd519422`

## Version 5 · Banner und deutsche Stimmenauswahl

- Commit `29390fd7ceb0d99924c5789f7e9d1e690e7d8238`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_3359205db32081918a7f83b0ec4a3fc9`

## Version 4 · Fokusmodus, Arbeitsplätze, Flugbuch und Fortsetzen

- Commit `16796a962feee95bdcd8dd65462acd9da2302b65`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_212607102b6c8191857ced31c350cfa6`

## Version 3 · Sprechtraining und Dialoge

- Commit `e0713ced9ed8f5b6d3e251e3bbbcf47704e8c4a7`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_bb0ad6af396c819197e13107961a82b5`

## Version 2 · Englische Stimmenauswahl

- Commit `1c605dbf4c4bec842cf3f291889dd0ca1577a7e0`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_9d12bbda24d08191858cc736f31afe64`

## Version 1 · Erste Fassung mit Flughafenwortschatz und Durchsagen

- Commit `1d3b69eef78315db0c4ad2ac9180b348f91cb08c`
- Sites-Version `appgprj_6b1de77dcc488191b09c2af17b16d8dd~appgver_2f1d17b6ea74819188d503b2e6728e91`
