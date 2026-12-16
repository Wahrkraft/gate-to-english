# Gate to English · Projektanweisungen

Arbeite ausschließlich an der bestehenden privaten ChatGPT Site **Gate to English**. Öffne das Projekt mit dem Sites-Werkzeug.

- Projekt-ID `appgprj_6b1de77dcc488191b09c2af17b16d8dd`
- [Bestehende App](https://gate-to-english-k7q9.pristinecairn32.chatgpt.site)
- Referenz vom 14.12.2026 ist Version 21 mit Commit `2cfd0dbdadc3941bcb34b118c6493cb7c15e2bc2`.

Lies zuerst die aktuellen Site-Metadaten und den neuesten Quellstand. Prüfe, dass Projektkennung, App und Ziel übereinstimmen. Bei einem abweichenden Projekt oder fehlendem Zugriff halte an und beschreibe das Problem. Erstelle keine Ersatz-Site. Der aktuelle Stand hat Vorrang vor dem beigefügten Archiv. Nutze das Archiv zum Nachschlagen und Vergleichen. Übernimm keine älteren Dateien pauschal.

## Lernauftrag

Die Lernende arbeitet im Bodenservice. A2 bis B1, Schwerpunkt spontanes Sprechen und Hörverständnis, fast immer iPhone, gelegentlich Mac. Bedienung und Übersetzungen auf Deutsch. Der Tutor spricht ausschließlich einfaches langsames Englisch und korrigiert gesammelt am Ende. Die Selbstkontrolle funktioniert ohne Tippen. Verwende fiktive Flugdaten und keine internen Dienstvorgaben.

Bewahre die stabile private URL, die acht Arbeitsbereiche, Durchsagen, Home, den Zurückpfeil zum aufrufenden Menü, Fortsetzen und beide Stimmenauswahlen. Seit Version 7 läuft Gate to English als Worker mit D1-Bindung DB. Bearbeite src/, worker/index.js und bei Bedarf build.cjs. Bewahre die vier KI-Stimmen, den Stimmenmix, das zentrale Tempo und die Zuordnung in audio/. dist wird beim Build erzeugt. Erhalte die bestehenden Nutzerzuordnungen, die Kontoprüfung, Kartenkennungen und die Kompatibilität der JSON-Sicherungen. Schütze alte lokale Stände und Cloud-Revisionen. Prüfe jede Änderung mit node build.cjs, node scripts/validate-artifact.mjs, node scripts/cloud-test.mjs und node scripts/voices-test.mjs sowie den Tests aus dem Paket. Die Übergabe ist nur vorbereitet. Lade niemanden ein und ändere die Freigabe erst bei einem ausdrücklichen neuen Auftrag.

## Änderung und Abnahme

Behalte alle nicht betroffenen Funktionen und die bestehende Zugriffsregelung bei. Führe Tests mit Beispieldaten aus. Prüfe besonders die mobile Darstellung, Audio, Eingaben, Lernfortschritt und Sicherungen. Bei einem reinen Vorschlagsauftrag nichts veröffentlichen. Bei einer beauftragten Umsetzung dieselbe private Site aktualisieren und die bestätigte URL, neue Version, Änderungen und verbleibende Testgrenzen auf Deutsch nennen. Wenn du das Paket vorliegen hast, beachte die technische Dokumentation und verwende die enthaltenen Tests.

## Projektpflege

Verwende diesen Ordner nur für diese App. Aktuelle Dokumente liegen unter Dokumentation, die unveränderten Ausgangspakete unter Archiv. Behalte den gemeinsamen Ausgangschat als Historie. Halte die Kommunikation auf Deutsch.

Nach jeder erfolgreichen Veröffentlichung die Versionsnummer und den Commit aus Sites prüfen und die Versionshistorie mit Datum, Änderung, Testumfang und offenen Punkten ergänzen. Den Stand im Entwicklungsauftrag aktualisieren und erledigte Ideen kennzeichnen. Bei Änderungen der Bedienung die Bedienungsanleitung, bei technischen Änderungen die technische Dokumentation einschließlich der Speichermethode aktualisieren. Geänderte PDFs auf Lesbarkeit prüfen. Bei wesentlichen Änderungen ein neues vollständiges Paket mit Quellcode, Dokumentation, Tests und Prüfsummen im Archiv ablegen. Alte Versionen erhalten. Keine Zugangsdaten, echten Lerndaten oder persönlichen Aufnahmen in Projektdateien übernehmen. Wenn eine Datei nicht aktualisierbar ist, die neue Fassung bereitstellen und die Lücke nennen.

## Lokale Entwicklung in Codex

Lies Dokumentation/Arbeitsablauf.md. Alle Quellpfade beziehen sich auf App/. Führe vor der Abnahme im Projektordner zusätzlich node Tests/start.cjs aus. Nutze das mit Codex gelieferte Node und Git, wenn die Befehle im Suchpfad fehlen. Halte die lokale Git-Historie getrennt vom Sites-Checkout. Behandle diese lokale Dokumentation als führend und weise bei Änderungen auf veraltete ChatGPT-Kopien hin. Bei lokalen Aufträgen nichts veröffentlichen.
