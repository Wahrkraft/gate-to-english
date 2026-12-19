# Gate to English · Lernstand-Abgleich einrichten

Die App läuft unter **https://wahrkraft.github.io/gate-to-english/**. Damit der Lernstand zwischen iPhone, iPad und Mac gleich bleibt, speichert die App ihn im privaten Repository **Wahrkraft/gate-to-english-daten**. Dafür braucht jedes Gerät einen Zugangsschlüssel (fine-grained Token). Ohne Schlüssel funktioniert die App auch, der Lernstand bleibt dann nur auf dem Gerät.

## 1. Token auf GitHub erzeugen (einmalig, Jochen)

1. Auf github.com anmelden und oben rechts auf das Profilbild › **Settings** gehen.
2. Links ganz unten **Developer settings** › **Personal access tokens** › **Fine-grained tokens** › **Generate new token**.
3. Ausfüllen:
   - **Token name:** `Gate to English Lernstand`
   - **Expiration:** *Custom* und ein Datum in einem Jahr wählen. Das Datum notieren.
   - **Resource owner:** Wahrkraft
   - **Repository access:** *Only select repositories* › **gate-to-english-daten**. Kein anderes Repository auswählen.
   - **Permissions** › **Repository permissions** › **Contents:** *Read and write*. Alles andere so lassen. „Metadata: Read-only“ setzt GitHub automatisch.
4. **Generate token** und den Schlüssel (beginnt mit `github_pat_`) kopieren. Er wird nur einmal angezeigt. Am besten im Passwort-Manager (z. B. iCloud-Schlüsselbund) speichern, damit er auf Nas Geräten bereitsteht.

## 2. App auf dem iPhone und iPad einrichten

1. In **Safari** https://wahrkraft.github.io/gate-to-english/ öffnen.
2. Unten auf **Teilen** (Quadrat mit Pfeil) › **Zum Home-Bildschirm** › **Hinzufügen**.
3. Die App **vom Home-Bildschirm** starten. Wichtig: Safari und die Home-Bildschirm-App haben getrennte Speicher. Den Schlüssel deshalb in der App eintragen, die Na später benutzt.
4. Oben rechts das **Zahnrad** › **Daten und Sicherung** öffnen.
5. Den Schlüssel bei **Zugangsschlüssel** einfügen, bei **Gültig bis** das Ablaufdatum aus Schritt 1 eintragen und **Abgleich einrichten** tippen.
6. Die App lädt neu. Unter „Mein Lernstand“ steht danach „Synchronisiert“ oder „GitHub bereit“.

Auf dem **Mac** genauso in Safari (Ablage › Zum Dock hinzufügen) oder direkt im Browser.

## 3. Bisherigen Lernstand übernehmen

Auf einem eingerichteten Gerät: Zahnrad › Daten und Sicherung › **Sicherung laden** und die JSON-Datei (z. B. `Gate-English-2026-12-16.json`) wählen. Die App übernimmt alle Karten, Markierungen, Lerntage und Lernverläufe und gleicht sie sofort mit GitHub ab. Die anderen Geräte holen den Stand beim nächsten Öffnen.

## 4. Gut zu wissen

- **Zwei Geräte geübt:** Seit Version 29 führt die App die Stände selbst zusammen (eigene Karten, Markierungen und Lernverläufe beider Geräte bleiben erhalten). Nur nach einer Wiederherstellung oder beim ersten Einrichten eines bereits benutzten Geräts fragt sie unter Einstellungen, welcher Stand gelten soll. Vorher lässt sich der Gerätestand als JSON sichern.
- **Ältere Stände:** Jeder Abgleich ist ein eigener Commit im Daten-Repository. Unter **Automatische Sicherungen** stehen die letzten 30 zum Zurückholen bereit. Ältere sind auf GitHub in der Historie von `lernstand.json`.
- **Ablauf:** 30 Tage vor dem Ablaufdatum zeigt die App einen Hinweis. Dann auf GitHub beim Token **Regenerate token** wählen (Einstellungen bleiben gleich), auf jedem Gerät **Zugangsschlüssel entfernen** und den neuen eintragen. Der Lernstand bleibt dabei erhalten.
- **Gerät verloren:** Auf GitHub den Token löschen (**Delete**). Er funktioniert dann sofort nirgends mehr. Danach einen neuen erzeugen und auf den übrigen Geräten eintragen.
- **Datenschutz:** Der Schlüssel wird nur im Speicher des jeweiligen Geräts abgelegt und nur an api.github.com gesendet. Er darf nie in das öffentliche Repository gelangen. Sprachaufnahmen werden nicht hochgeladen.
