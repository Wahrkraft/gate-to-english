# Gate to English · Technik seit Version 22 (GitHub Pages)

Ergänzung zur Technischen-Dokumentation.pdf (Stand Version 21). Wo sich beide widersprechen, gilt dieses Dokument.

## Aufbau

- **Quellcode:** öffentliches Repository Wahrkraft/gate-to-english. Quellen in `App/src`, Sprachpaket in `App/audio` (`lines.json` mit 645 Texten, `clips.json` mit 2.580 WebM/Opus-Clips als Base64, je Text die Stimmen Emma, George, Heart, Michael). Die Stimmen stammen aus Kokoro v1.0 (`bf_emma`, `bm_george`, `af_heart`, `am_michael`); neue Clips z. B. mit `kokoro-onnx` erzeugen, per ffmpeg nach Opus 16 kbit/s mono 48 kHz wandeln und Text samt vier Clips nur hinten anhängen, damit die Nummern bleiben.
- **Build:** `node build.cjs` in `App/` erzeugt `App/dist/`: index.html, Skripte und Styles (mit Versionsanhang `?v=…` gegen veraltete Dateien in Safari) und `speech/<pack>/<nummer>.webm`. Clip-Nummer = 4 × Textindex + Stimme. Alle Pfade sind relativ, weil die Seite im Unterordner `/gate-to-english/` liegt. Der Ordner `App/icons/` wird unverändert nach `dist/icons/` kopiert. Seit Version 29 liegt `App/src/manifest.webmanifest` bei (Icons `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, aus `app-icon.svg` erzeugt).
- **App-Icon (seit Version 23):** entspricht dem Logo im Kopf (gelbes Feld, dunkelblaues Flugzeug). Vorlage `App/icons/app-icon.svg` ohne runde Ecken, daraus `apple-touch-icon.png` (180 × 180, Home-Bildschirm iPhone/iPad, Dock auf dem Mac) und `favicon-32.png`; im Browser-Tab zusätzlich `App/src/favicon.svg`. Der Name auf dem Home-Bildschirm wird mit `apple-mobile-web-app-title` als „Gate to English“ vorgeschlagen. PNG neu erzeugen z. B. mit `cairosvg app-icon.svg -W 180 -H 180 -o apple-touch-icon.png`.
- **Veröffentlichung:** GitHub Actions (`.github/workflows/pages.yml`). Bei jedem Push auf `main` laufen alle Prüfungen mit Node 24, danach wird `App/dist` auf GitHub Pages veröffentlicht. Pull Requests werden nur geprüft.
- Entfallen sind Worker, D1-Datenbank, `drizzle/` und die ChatGPT-Anmeldung.

## Speichermethode

- **Gerät:** `localStorage`. Ohne Token wie bisher unter `gateEnglish1` (reiner Lernstand). Mit Token unter `gate-v7-github` als `{rev, dirty, data, saved, token}`. Fortsetzen unter `gate-resume-2` bzw. `gate-resume-2-github`. Der Token liegt unter `gate-github-token`, sein Ablaufdatum unter `gate-github-token-ablauf`.
- **GitHub:** private Datei `lernstand.json` im Repository Wahrkraft/gate-to-english-daten:
  `{"format":"gate-to-english-lernstand","rev":N,"saved":<ms>,"data":{…Lernstand ohne Geräteeinstellungen…}}`
  Geräteeinstellungen (Stimme, deutsche Stimme, Farben, Schriftgröße) bleiben auf dem Gerät, wie bisher.
- **Schreiben:** Die App liest zuerst den aktuellen Stand. Nur wenn dessen `rev` dem erwarteten Stand entspricht, schreibt sie über die Contents-API mit dem `sha` der gelesenen Datei. GitHub lehnt veraltete `sha` ab. Beides führt wie früher zur Konfliktauswahl. Jeder Schreibvorgang ist ein Commit mit der Nachricht „Lernstand N · …“.
- **Abgleich:** 3 Sekunden nach einer Änderung, beim Verlassen der App, beim Zurückkehren und alle 20 Sekunden bei geöffneter App. Bei Dateien über 1 MB wird der Inhalt über die Blob-API nachgeladen.
- **Zusammenführen (seit Version 29):** Liest ein Gerät mit ungesendeten Änderungen einen neueren GitHub-Stand mit gleicher Epoche, führt `mergeStates` in `cloud.js` beide zusammen (Einstellungen dieses Geräts, eigene Karten/Markierungen/Favoriten als Vereinigung, `history` je Schlüssel mit dem späteren `fs.at`, `days` je Feld das Maximum) und schreibt das Ergebnis. Die Konfliktauswahl bleibt für Geräte ohne bisherigen Abgleich (rev 0) und nach einer Wiederherstellung.
- **Epoche:** `lernstand.json` kann `"epoch":"<8 Hex-Zeichen>"` neben `rev` tragen. Eine Wiederherstellung vergibt eine neue Epoche; andere Geräte führen dann nicht zusammen. Lokal unter `gate-v7-github` als `epoch` gespeichert.
- **Fälligkeit:** `dueOf(h)` in `app.js` liefert für Stufe ≥ 1 den Termin um 6:00 Uhr des Zieltags, sonst `h.due`. Gespeichert wird weiter der minutengenaue Wert.
- **Wochenreise (seit Version 31):** `tripState()` in `flight.js` summiert je Woche (Montag bis Sonntag, `weekKey`) `total` plus alle `practice`-Zähler aus `db.days`; je 20 Aufgaben eine Etappe, höchstens 7. Vitrine und Wochenzahl werden ebenso aus `db.days` berechnet. Welche Durchsage schon gezeigt wurde, steht nur auf dem Gerät unter `gate-trip-seen` (`<Montag>:<Etappe>`). `streak()` überbrückt einen fehlenden Tag je Woche (Warteschleife). Seit Version 35 zeigt `tripRoute()` ein Flugzeug bei Aufgaben/140; `tripFly()` bewegt es nach dem Zeichnen per CSS-Übergang von der unter `gate-trip-plane` (`<Montag>:<Aufgaben>`) gemerkten Stelle zur aktuellen.
- **Sicherungen:** Commit-Historie von `lernstand.json`, die letzten 30 sind in der App wählbar. Die JSON-Sicherung („Sicherung herunterladen/laden“) ist unverändert kompatibel.

## Prüfungen

`node Tests/start.cjs` im Projektordner baut die App in einem temporären Ordner und führt aus: Build, `scripts/validate-artifact.mjs` (statische Fassung), `scripts/cloud-test.mjs` (Abgleich mit nachgebildetem GitHub, Import), `scripts/voices-test.mjs` (Stimmen, alle Clips), `pruefung.cjs`, `fortsetzen.cjs`, `inhalt.cjs` (Fingerabdruck aller Inhalte gegen `Tests/inhalt-v21.json`). Einen echten Export zusätzlich prüfen: `GATE_EXPORT=/pfad/export.json node scripts/cloud-test.mjs` im Ordner `App` nach dem Build. Echte Exporte nie ins Repository legen.

Werden Inhalte bewusst geändert, den Fingerabdruck mit `node Tests/inhalt.cjs --schreiben` neu festhalten und die Änderung in der Versionshistorie nennen.
