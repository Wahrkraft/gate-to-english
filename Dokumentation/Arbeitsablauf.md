# Gate to English · Arbeitsablauf (seit Version 22)

1. **Stand abgleichen.** AGENTS.md, Versionshistorie und den aktuellen Stand von `main` lesen.
2. **Entwickeln.** Auf einem eigenen Branch in `App/src` arbeiten. Nur fiktive Testdaten verwenden.
3. **Prüfen.** Im Projektordner `node Tests/start.cjs` (Node 24). Danach die geänderten Abläufe im Browser in iPhone-, iPad- und PC-Größe prüfen: Felder und Knöpfe sichtbar und anklickbar, Ton, Eingaben, Lernfortschritt und Sicherungen. Offene Geräteprüfungen festhalten.
4. **Veröffentlichen.** Branch per Pull Request in `main` mergen. GitHub Actions prüft erneut und veröffentlicht `App/dist` auf GitHub Pages. Danach Live-URL, Versionsnummer und geänderte Funktionen prüfen.
5. **Dokumentieren.** Versionshistorie und Ideen ergänzen, bei geänderter Bedienung auch die Bedienungsanleitung, Einrichtung-Abgleich.md und Test-iPhone.md, bei technischen Änderungen Technik-GitHub.md.
6. **Wiederherstellen.** Bei Fehlern den letzten funktionierenden Commit auf `main` wiederherstellen (Revert), das veröffentlicht automatisch den alten Stand. Eine Rückkehr zum alten Code setzt den Lernstand im Daten-Repository nicht zurück. Lernstände lassen sich über „Automatische Sicherungen“ oder die Historie von `lernstand.json` zurückholen.

Für das Sprachpaket müssen die Reihenfolge der Texte in `lines.json` und die vier Clips pro Eintrag in `clips.json` übereinstimmen.
