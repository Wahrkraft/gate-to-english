# Gate to English

Beginne mit „01 – App-Entwicklung“. Beschreibe dort einfach die gewünschte Änderung. Die Projektanweisungen stehen in AGENTS.md. Weitere Chats erst bei Bedarf für Tests, Lerninhalte oder Dokumentation anlegen.

- [Bedienungsanleitung](Dokumentation/Bedienungsanleitung.pdf)
- [Technische Dokumentation](Dokumentation/Technische-Dokumentation.pdf)
- [Versionshistorie](Dokumentation/Versionshistorie.md)
- [CSV-Vorlage](Dokumentation/Vokabelvorlage.csv) für den Vokabelimport
- [Ideen](Dokumentation/Ideen.md)
- [Entwicklungsauftrag für neue Chats](Dokumentation/Entwicklungsauftrag.md)
- [Aktuelles Paket · v21](Archiv/Gate-to-English-v21.zip)
- [Ausgangspaket](Archiv/Gate-to-English-v7.zip)

Vor der Entwicklung den aktuellen Stand mit Sites abgleichen. Der Stand vom 13.12.2026 liegt als Ausgangssicherung im Archiv. Persönliche Lernstände werden separat in der Anwendung gesichert.

## In Codex weiterarbeiten

Öffne in der Codex-Seitenleiste „Gate to English“ und starte dort einen Chat für die gewünschte Änderung. Maßgeblich sind die Dateien in diesem Projekt. Die Dokumente im ChatGPT-Projekt sind eigenständige Kopien.

- [App](App/) enthält den vollständigen Sites-Stand v21. Der lokale Git-Tag ist sites-v21.
- [Tests](Tests/) enthält die Prüfungen mit Beispieldaten. Mit Node.js 24 im Projektordner **node Tests/start.cjs** ausführen. Der Test baut die App in einem temporären Verzeichnis neu.
- [Arbeitsablauf](Dokumentation/Arbeitsablauf.md) beschreibt Abgleich, Tests und Veröffentlichung.

Git speichert Änderungen lokal. Ein Commit veröffentlicht nichts. Das Archiv auf diesem PC schützt nicht vor einem Geräteausfall.
