# Gate to English

Englisch für den Bodenservice am Flughafen: Sprechen, Hören, Durchsagen, Gespräche und Vokabeln. Bedienung auf Deutsch, optimiert für das iPhone.

**App:** https://wahrkraft.github.io/gate-to-english/

- [Lernstand-Abgleich einrichten](Dokumentation/Einrichtung-Abgleich.md) (Token, iPhone, Import)
- [Kurztest auf dem iPhone](Dokumentation/Test-iPhone.md)
- [Technik seit Version 22](Dokumentation/Technik-GitHub.md)
- [Versionshistorie](Dokumentation/Versionshistorie.md) · [Ideen](Dokumentation/Ideen.md)
- [Bedienungsanleitung (Stand v21)](Dokumentation/Bedienungsanleitung.pdf) · [Technische Dokumentation (Stand v21)](Dokumentation/Technische-Dokumentation.pdf)
- [CSV-Vorlage](Dokumentation/Vokabelvorlage.csv) für den Vokabelimport

## Entwickeln

Quellen in `App/src`, Sprachpaket in `App/audio`. Mit Node.js 24 im Projektordner `node Tests/start.cjs` ausführen. Ein Push auf `main` prüft und veröffentlicht automatisch über GitHub Actions. Projektregeln stehen in [AGENTS.md](AGENTS.md).
