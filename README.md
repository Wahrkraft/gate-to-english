# Gate to English

Englisch für den Bodenservice am Flughafen: Sprechen, Hören, Durchsagen, Gespräche und Vokabeln. Bedienung auf Deutsch, optimiert für das iPhone.

**App:** https://wahrkraft.github.io/gate-to-english/

- [Bedienungsanleitung](Dokumentation/Bedienungsanleitung.pdf) (PDF, Stand Version 49)
- [Lernstand-Abgleich einrichten](Dokumentation/Einrichtung-Abgleich.md) (Token, iPhone, Import)
- [Kurztest auf dem iPhone](Dokumentation/Test-iPhone.md)
- [Technische Dokumentation](Dokumentation/Technik-GitHub.md)
- [Versionshistorie](Dokumentation/Versionshistorie.md) · [Ideen](Dokumentation/Ideen.md)
- [Archiv](Dokumentation/Archiv): Bedienungsanleitung und Technische Dokumentation von Version 21 (überholt)
- [CSV-Vorlage](Dokumentation/Vokabelvorlage.csv) für den Vokabelimport

## Entwickeln

Quellen in `App/src`, Sprachpaket in `App/audio`. Mit Node.js 24 im Projektordner `node Tests/start.cjs` ausführen. Ein Push auf `main` prüft und veröffentlicht automatisch über GitHub Actions. Projektregeln stehen in [AGENTS.md](AGENTS.md).
