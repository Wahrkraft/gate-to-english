# Gate to English · Projektanweisungen

Englisch-Lern-App für Flughafenpersonal. Die App läuft seit Version 22 auf **GitHub Pages**: https://wahrkraft.github.io/gate-to-english/

- Quellcode: öffentliches Repository `Wahrkraft/gate-to-english` (Pages-Quelle „GitHub Actions“, Workflow `.github/workflows/pages.yml`).
- Lernstand: je Zugang ein privates Repository (`Wahrkraft/gate-to-english-daten` für Jochen, `Wahrkraft/gate-to-english-daten-na` für Na), Datei `lernstand.json`, Zugriff per fine-grained Token, der nur auf den Geräten liegt und das Repository bestimmt.
- Bis Version 21 lief die App als ChatGPT Site (Projekt-ID `appgprj_6b1de77dcc488191b09c2af17b16d8dd`). Diese Site wird nicht mehr weiterentwickelt.

## Lernauftrag

Die Lernende arbeitet im Bodenservice. A2 bis B1, Schwerpunkt spontanes Sprechen und Hörverständnis, fast immer iPhone, gelegentlich Mac und iPad. Bedienung und Übersetzungen auf Deutsch. Der Tutor spricht ausschließlich einfaches langsames Englisch und korrigiert gesammelt am Ende. Die Selbstkontrolle funktioniert ohne Tippen. Verwende fiktive Flugdaten und keine internen Dienstvorgaben.

Bewahre die acht Arbeitsbereiche, Durchsagen, Home, den Zurückpfeil zum aufrufenden Menü, Fortsetzen und beide Stimmenauswahlen. Bewahre die vier KI-Stimmen, den Stimmenmix, das zentrale Tempo und die Zuordnung in `App/audio/`. Erhalte Kartenkennungen und die Kompatibilität der JSON-Sicherungen. Schütze lokale Stände und die Historie im Daten-Repository.

## Entwickeln und prüfen

- Bearbeite `App/src/` und bei Bedarf `App/build.cjs`. `App/dist/` wird beim Build erzeugt und nicht eingecheckt.
- Prüfe jede Änderung im Projektordner mit `node Tests/start.cjs` (Node 24). Das umfasst Build, statische Fassung, Abgleich, Stimmen, Übungen, Fortsetzen und die Inhaltsprüfung.
- Prüfe vor jeder Veröffentlichung die Bedienung im Browser in iPhone-, iPad- und PC-Größe: alle Eingabefelder und Knöpfe sichtbar, erreichbar und anklickbar, kein waagerechtes Scrollen, Ton.
- Inhalte (Wörter, Phrasen, Durchsagen, Dialoge) dürfen nicht verloren gehen. Bewusste Inhaltsänderungen mit `node Tests/inhalt.cjs --schreiben` festhalten und in der Versionshistorie nennen.

## Veröffentlichen

Änderungen auf einem Branch entwickeln. Nach bestandenen Tests darf Claude selbst in `main` mergen. Jeder Push auf `main` prüft und veröffentlicht automatisch. Danach die Live-URL prüfen (Version unter Einstellungen › Über die App) und die Versionshistorie mit Datum, Änderung, Testumfang und offenen Punkten ergänzen. Erledigte Ideen in `Dokumentation/Ideen.md` abhaken.

## Projektpflege

Kommunikation auf Deutsch. Bei Änderungen der Bedienung `Dokumentation/Einrichtung-Abgleich.md` bzw. die Bedienungsanleitung, bei technischen Änderungen `Dokumentation/Technik-GitHub.md` aktualisieren. Die Bedienungsanleitung entsteht aus `Dokumentation/Anleitung/bedienungsanleitung.html` (Bilder in `bilder/`, nur erfundene Lerndaten): Text und Versionsangabe dort ändern, dann als `Dokumentation/Bedienungsanleitung.pdf` drucken (Befehl in Technik-GitHub.md). `Dokumentation/Archiv/` enthält die überholten PDFs von Version 21. Keine Zugangsdaten, Tokens, echten Lerndaten, JSON-Exporte oder persönlichen Aufnahmen ins Repository übernehmen. Das Repository ist öffentlich.
