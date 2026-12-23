# Gate to English · Technische Dokumentation

Stand Version 49. Dieses Dokument ersetzt die frühere Technische-Dokumentation.pdf (Version 21, Betrieb als ChatGPT Site). Das alte PDF liegt nur noch zum Nachlesen im Ordner [Archiv](Archiv).

## Aufbau

- **Quellcode:** öffentliches Repository Wahrkraft/gate-to-english. Quellen in `App/src`, Sprachpaket in `App/audio` (`lines.json` mit 645 Texten, `clips.json` mit 2.580 WebM/Opus-Clips als Base64, je Text die Stimmen Emma, George, Heart, Michael). Die Stimmen stammen aus Kokoro v1.0 (`bf_emma`, `bm_george`, `af_heart`, `am_michael`); neue Clips z. B. mit `kokoro-onnx` erzeugen, per ffmpeg nach Opus 16 kbit/s mono 48 kHz wandeln und Text samt vier Clips nur hinten anhängen, damit die Nummern bleiben. Seit Version 44: Kokoro verschluckt gelegentlich kurze Wörter, besonders „I“ am Satzanfang. Neue oder ersetzte Clips deshalb nach der Umwandlung per Spracherkennung (z. B. sherpa-onnx mit Parakeet TDT) gegen den Text prüfen. Ein fehlerhafter Clip darf an derselben Stelle ersetzt werden.
- **Build:** `node build.cjs` in `App/` erzeugt `App/dist/`: index.html, Skripte und Styles (mit Versionsanhang `?v=…` gegen veraltete Dateien in Safari) und `speech/<pack>/<nummer>.webm`. Clip-Nummer = 4 × Textindex + Stimme. Alle Pfade sind relativ, weil die Seite im Unterordner `/gate-to-english/` liegt. Der Ordner `App/icons/` wird unverändert nach `dist/icons/` kopiert. Seit Version 29 liegt `App/src/manifest.webmanifest` bei (Icons `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, aus `app-icon.svg` erzeugt).
- **App-Icon (seit Version 23):** entspricht dem Logo im Kopf (gelbes Feld, dunkelblaues Flugzeug). Vorlage `App/icons/app-icon.svg` ohne runde Ecken, daraus `apple-touch-icon.png` (180 × 180, Home-Bildschirm iPhone/iPad, Dock auf dem Mac) und `favicon-32.png`; im Browser-Tab zusätzlich `App/src/favicon.svg`. Der Name auf dem Home-Bildschirm wird mit `apple-mobile-web-app-title` als „Gate to English“ vorgeschlagen. PNG neu erzeugen z. B. mit `cairosvg app-icon.svg -W 180 -H 180 -o apple-touch-icon.png`.
- **Veröffentlichung:** GitHub Actions (`.github/workflows/pages.yml`). Bei jedem Push auf `main` laufen alle Prüfungen mit Node 24, danach wird `App/dist` auf GitHub Pages veröffentlicht. Pull Requests werden nur geprüft.
- **Offline-Modus (seit Version 41):** `App/src/sw.js` ist ein Service Worker, `App/src/offline.js` registriert ihn. `build.cjs` setzt in `sw.js` Build-Kennung, Sprachpaket und die Liste aller App-Dateien (index.html, Skripte und Styles mit `?v=…`, Manifest, SVGs, Icons) ein und in `offline.js` die Build-Kennung. Speicher: `gate-app-<build>` (App-Dateien, beim Installieren mit `cache:'reload'` geladen) und `gate-voice-<pack>` (Clips). Beim Aktivieren löscht der Service Worker alle anderen `gate-`-Speicher. Regeln: Seitenaufruf zuerst aus dem Netz (`no-store`, 4 s), sonst die gespeicherte index.html dieses Builds; Dateien mit `?v=` und Clips aus dem Speicher; Clips mit Range-Anfrage als 206-Antwort; Manifest und Icons Netz zuerst; `api.github.com` wird nicht abgefangen. `offline.js` lädt fehlende Clips mit sechs parallelen Abrufen in `gate-voice-<pack>` und bittet um dauerhaften Speicher (`navigator.storage.persist`). Updates: Registrierung mit `updateViaCache:'none'`, `update()` beim Zurückkehren in die App, bei Netzrückkehr und alle 30 Minuten; neuer Service Worker mit `skipWaiting`/`clients.claim`; meldet er eine andere Build-Kennung als die laufende Seite, lädt die Seite neu, sobald `stillCurrent()` (Home oder Einstellungen) gilt. Ohne Netz zeigt `syncCloud` „Offline · Abgleich folgt automatisch“ (`offlineError` in `cloud.js`); ungesendete Änderungen bleiben mit `dirty` unter `gate-v7-github`.
- Seit Version 22 entfallen sind Worker, D1-Datenbank, `drizzle/` und die ChatGPT-Anmeldung.
- **Versionsnummer:** `releaseNumber` in `app.js`, sichtbar unter Einstellungen › So lernst du · Über die App.

## Quelldateien

`index.html` lädt die Skripte in dieser Reihenfolge. Sie teilen sich einen globalen Namensraum, die Reihenfolge deshalb beibehalten.

| Datei | Aufgabe |
|---|---|
| `cards.js` | 144 Sätze in den acht Arbeitsbereichen, „Zahlen & Namen“ und „Alltag“ |
| `library.js` | 64 Fachwörter, 16 Kurzansagen, 27 Münchner Durchsagen, 15 Flugdatenkarten, 216 Flugvarianten |
| `app.js` | Kartenrunden, Bewertung und Wiederholplanung, Sprachausgabe, Aufnahme, Schicht, Tagestraining, CSV-Import, Einstellungen, ChatGPT-Auftrag |
| `scenarios.js` | Texte der Rollenspiele und Satzvarianten |
| `studio.js` | Aufnehmen und vergleichen, Shadowing, Sätze verändern, Rollenspiele, Gespräche mit Rückfragen, Nachfragen und absichern |
| `cloud.js` | Speichern, Abgleich, Zusammenführen und Sicherungen |
| `flight.js` | Startseite mit Tagesplan, Übungsmenüs, Fortsetzen, Wörter, Fortschritt, Wochenreise, Willkommensbotschaft |
| `offline.js`, `sw.js` | Offline-Modus |

Styles: `style.css` und `flight.css` (Grundlage), `calm.css` (Layout seit Version 24, überschreibt die beiden anderen).

## Inhalte

- **Karten:** 266 fest eingebaute Karten: 144 Sätze, 64 Wörter, 43 Durchsagen (16 Kurzansagen, 27 München) und 15 Flugdatenkarten. Kartenkennungen nie ändern, an ihnen hängt der Lernstand.
- **Wechselnde Flugdaten:** `var000` bis `var555`. Die drei Ziffern (0 bis 5) wählen Flug und Ziel, Verspätung sowie Abflug, zusammen 216 Kombinationen.
- **Notfallansagen:** Zwei Münchner Beispiele sind aus allen gemischten Runden ausgeschlossen (`emergency()`).
- **Eigene Karten:** Kennung `u<Zeitstempel>`, gespeichert in `own`. Importierte Karten tragen mit `imported` einen gemeinsamen Zeitstempel je Import. Eigene Texte haben keine KI-Clips und nutzen eine Systemstimme.


## Speichermethode

- **Gerät:** `localStorage`. Ohne Token wie bisher unter `gateEnglish1` (reiner Lernstand). Mit Token unter `gate-v7-github` als `{rev, dirty, data, saved, token}`. Fortsetzen unter `gate-resume-2` bzw. `gate-resume-2-github`. Der Token liegt unter `gate-github-token`, sein Ablaufdatum unter `gate-github-token-ablauf`.
- **Zugänge (seit Version 46):** Jeder Zugang hat ein eigenes privates Daten-Repository, `gate-to-english-daten` (Jochen, Vorgabe) und `gate-to-english-daten-na` (Na), Liste `cloudRepos` in `cloud.js`. Beim Einrichten probiert die App die Repositories der Reihe nach und nimmt das erste, das der Token sieht. Der Name liegt im Gerät unter `gate-github-token-repo`, der lokale Stand für Na unter `gate-v7-github-gate-to-english-daten-na`. „Nur Wortschatz übernehmen“ (`restoreWords`) fügt aus einer JSON-Sicherung nur fehlende eigene Karten hinzu.
- **GitHub:** private Datei `lernstand.json` im jeweiligen Daten-Repository, ursprünglich Wahrkraft/gate-to-english-daten:
  `{"format":"gate-to-english-lernstand","rev":N,"saved":<ms>,"data":{…Lernstand ohne Geräteeinstellungen…}}`
  Geräteeinstellungen (Stimme, deutsche Stimme, Farben, Schriftgröße) bleiben auf dem Gerät, wie bisher.
- **Schreiben:** Die App liest zuerst den aktuellen Stand. Nur wenn dessen `rev` dem erwarteten Stand entspricht, schreibt sie über die Contents-API mit dem `sha` der gelesenen Datei. GitHub lehnt veraltete `sha` ab. Beides führt wie früher zur Konfliktauswahl. Jeder Schreibvorgang ist ein Commit mit der Nachricht „Lernstand N · …“.
- **Abgleich:** 3 Sekunden nach einer Änderung, beim Verlassen der App, beim Zurückkehren und alle 20 Sekunden bei geöffneter App. Bei Dateien über 1 MB wird der Inhalt über die Blob-API nachgeladen.
- **Zusammenführen (seit Version 29):** Liest ein Gerät mit ungesendeten Änderungen einen neueren GitHub-Stand mit gleicher Epoche, führt `mergeStates` in `cloud.js` beide zusammen (Einstellungen dieses Geräts, eigene Karten/Markierungen/Favoriten als Vereinigung, `history` je Schlüssel mit dem späteren `fs.at`, `days` je Feld das Maximum) und schreibt das Ergebnis. Die Konfliktauswahl bleibt für Geräte ohne bisherigen Abgleich (rev 0) und nach einer Wiederherstellung.
- **Epoche:** `lernstand.json` kann `"epoch":"<8 Hex-Zeichen>"` neben `rev` tragen. Eine Wiederherstellung vergibt eine neue Epoche; andere Geräte führen dann nicht zusammen. Lokal unter `gate-v7-github` als `epoch` gespeichert.
- **Fälligkeit:** `dueOf(h)` in `app.js` liefert für Stufe ≥ 1 den Termin um 5:00 Uhr des Zieltags (`dayStartHour`, seit Version 37, vorher 6:00 Uhr), sonst `h.due`. Gespeichert wird weiter der minutengenaue Wert.
- **Tagesplan (seit Version 47):** `freshItems()` in `flight.js` wählt neue Wörter und Sätze im gemeinsamen Limit (`newToday()` = `newWords` + `newPhrases` des Lerntags). `begin()` stellt über `withIntro()` jeder neuen Karte eine Vorstellung (`intro`) voran, in gemerkten Runden Kennzahl 3. `listenNext()` ergänzt Höraufgaben (`newListen`). `mucDay()` wechselt nach Kalendertag zwischen Kurzansagen und München. Bei langen Ansagen speichert der Verlauf `step` (0 Satz für Satz, 1 Stichwörter, 2 frei) und `wins`. `gate-voice-default` merkt je Gerät, dass der Stimmenstandard umgestellt wurde.
- **Hören und sprechen (seit Version 49):** `callPair()` in `flight.js` bestimmt das Tagespaar allein aus dem Verlauf. Dafür hält `rate()` bei Höraufgaben (`<Karte>:pa`) in `before` den Zeitpunkt der letzten Bewertung vor dem heutigen Lerntag fest, so ändert heutiges Üben das Paar nicht. `openCalls()` liefert die heute noch offenen Aufgaben, `withHearing()` stellt nie gehörte Ansagen vor (`intro`). Gemerkte Runden enthalten die Bewertungszähler `tally`; `savedTally()` prüft sie gegen `round`.
- **Wochenreise (seit Version 31):** `tripState()` in `flight.js` summiert je Woche (Montag bis Sonntag, `weekKey`) `total` plus alle `practice`-Zähler aus `db.days`; je 20 Aufgaben eine Etappe, höchstens 7. Vitrine und Wochenzahl werden ebenso aus `db.days` berechnet. Welche Durchsage schon gezeigt wurde, steht nur auf dem Gerät unter `gate-trip-seen` (`<Montag>:<Etappe>`). `streak()` überbrückt einen fehlenden Tag je Woche (Warteschleife). Seit Version 35 zeigt `tripRoute()` ein Flugzeug bei Aufgaben/140; `tripFly()` bewegt es nach dem Zeichnen per CSS-Übergang von der unter `gate-trip-plane` (`<Montag>:<Aufgaben>`) gemerkten Stelle zur aktuellen.
- **Sicherungen:** Commit-Historie von `lernstand.json`, die letzten 30 sind in der App wählbar. Die JSON-Sicherung („Sicherung herunterladen/laden“) ist unverändert kompatibel.

## Lernlogik und Übungen

- **Wiederholung:** `fsNext()` in `app.js` nutzt FSRS-6 mit Standardgewichten und 90 Prozent Zielwert. Alle Kartenübungen und Schichten haben vier Stufen. `rate()` erhält dafür 0 (Nochmal), 1 (Schwer), 2 (Gewusst) oder 4 (Leicht); 3 bedeutet „nur gehört“ und ändert keinen Termin. „Nochmal“ macht die Karte nach zehn Minuten fällig und hängt sie außerhalb der Schicht an das Rundenende. `history` hält je `<Karte>:<Modus>` Fälligkeit `due`, Stufe `level`, letzte Bewertung `last` (0 bis 3 für Nochmal bis Leicht) und unter `fs` Stabilität, Schwierigkeit und Zeitpunkt.
- **Ältere Lernstände:** Fehlt `fs`, bleibt der bisherige Termin gültig. Die alte Stufe liefert beim Bewerten einen Startwert.
- **Tageslimit:** `newLimit` (5, 10, 15 oder 0 für unbegrenzt) gilt gemeinsam für neue Wörter und Sätze. Beide Übersetzungsrichtungen eines Worts zählen einmal.
- **Tagestraining:** `dailyPlan` speichert Kategorien (`topics`) und Durchsagenmodus (`calls`).
- **Fortsetzen:** Bis zu fünf Runden je Gerät, die aktuelle unter dem Schlüssel für Fortsetzen, vier weitere mit dem Zusatz `-more`. In gemerkten Karten steht die Kennzahl 1 für Satz für Satz, 2 für geplante Karten und 3 für eine Vorstellung.
- **Meine Schicht:** `startShift()` in `app.js` stellt 8, 14 oder 20 Aufgaben aus vorhandenen Karten zusammen. `shift` hält `minutes`, `level`, `surprise`, `timed` und `ratings`. Die letzte Bewertung erhöht `days[Datum].shifts`.
- **Gespräche mit Rückfragen:** Acht Situationen und fünf Fluggasttypen in `studio.js`. Die erste Auswahl legt den Weg für die folgenden Fragen fest. Der Zwischenstand steht unter `story` (`area`, `person`, `path`). Es gibt keine Spracherkennung.
- **Nachfragen und absichern:** Zwei weitere Gruppen (8 und 9) in `allDialogs` mit je fünf Aufgaben.
- **Aufnehmen und Shadowing:** `studioPick()` wählt zehn ganze Sätze, zuletzt mit „Nochmal“ oder „Schwer“ bewertete zuerst. Aufnahmen bleiben im Arbeitsspeicher und werden beim Kartenwechsel verworfen.
- **Flughafenatmosphäre:** Mit Web Audio erzeugte Geräuschschleife, die nur englische Beispiele begleitet. Die Lautstärke (0 bis 3) liegt je Gerät unter dem Speicherschlüssel mit dem Zusatz `-hall`.
- **CSV-Import:** `parseCsv()` erkennt Komma, Semikolon und Tabulator. Gleiche Sprachpaare werden übersprungen. Derselbe Weg übernimmt die Liste aus dem ChatGPT-Unterricht.

## Bedienungsanleitung erzeugen

Quelle ist `Dokumentation/Anleitung/bedienungsanleitung.html`. Im Projektordner drucken mit:

```
google-chrome --headless --no-pdf-header-footer --print-to-pdf=Dokumentation/Bedienungsanleitung.pdf "file://$PWD/Dokumentation/Anleitung/bedienungsanleitung.html"
```

Danach jede Seite ansehen, denn zu lange Texte werden am Seitenende abgeschnitten. Bildschirmfotos nur mit erfundenen Lerndaten aufnehmen (390 × 844 Pixel). Jede Seite ist für die Schrift Inter gestaltet, ohne sie nimmt der Browser eine Ersatzschrift.

## Prüfungen

`node Tests/start.cjs` im Projektordner baut die App in einem temporären Ordner und führt aus: Build, `scripts/validate-artifact.mjs` (statische Fassung), `scripts/cloud-test.mjs` (Abgleich mit nachgebildetem GitHub, Import), `scripts/voices-test.mjs` (Stimmen, alle Clips), `pruefung.cjs`, `fortsetzen.cjs`, `inhalt.cjs` (Fingerabdruck aller Inhalte gegen `Tests/inhalt-v21.json`). Einen echten Export zusätzlich prüfen: `GATE_EXPORT=/pfad/export.json node scripts/cloud-test.mjs` im Ordner `App` nach dem Build. Echte Exporte nie ins Repository legen.

Werden Inhalte bewusst geändert, den Fingerabdruck mit `node Tests/inhalt.cjs --schreiben` neu festhalten und die Änderung in der Versionshistorie nennen.
