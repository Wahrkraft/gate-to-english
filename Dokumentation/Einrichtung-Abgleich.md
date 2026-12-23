# Gate to English · Lernstand-Abgleich einrichten

Die App läuft unter **https://wahrkraft.github.io/gate-to-english/**. Damit der Lernstand zwischen iPhone, iPad und Mac gleich bleibt, speichert die App ihn in einem privaten Repository auf GitHub. Dafür braucht jedes Gerät einen Zugangsschlüssel (fine-grained Token). Ohne Schlüssel funktioniert die App auch, der Lernstand bleibt dann nur auf dem Gerät.

**Welcher Schlüssel auf welches Gerät?** Jede Person hat ein eigenes Repository und einen eigenen Schlüssel. Der Schlüssel bestimmt, welchen Lernstand die App benutzt.

| Gerät von | Daten-Repository | Schlüssel erzeugen |
|---|---|---|
| Jochen | `Wahrkraft/gate-to-english-daten` | Abschnitt 1 |
| Na | `Wahrkraft/gate-to-english-daten-na` | Abschnitt 4 |

Nie Jochens Schlüssel auf Nas Gerät eintragen, sonst übt sie in Jochens Lernstand.

## 1. Jochens Schlüssel erzeugen (einmalig)

1. Auf github.com anmelden und oben rechts auf das Profilbild › **Settings** gehen.
2. Links ganz unten **Developer settings** › **Personal access tokens** › **Fine-grained tokens** › **Generate new token**.
3. Ausfüllen:
   - **Token name:** `Gate to English Lernstand`
   - **Expiration:** *Custom* und ein Datum in einem Jahr wählen. Das Datum notieren.
   - **Resource owner:** Wahrkraft
   - **Repository access:** *Only select repositories* › **gate-to-english-daten**. Kein anderes Repository auswählen.
   - **Permissions** › **Repository permissions** › **Contents:** *Read and write*. Alles andere so lassen. „Metadata: Read-only“ setzt GitHub automatisch.
4. **Generate token** und den Schlüssel (beginnt mit `github_pat_`) kopieren. Er wird nur einmal angezeigt. Am besten im eigenen Passwort-Manager speichern, damit er für Jochens weitere Geräte bereitsteht.

## 2. App auf dem iPhone und iPad einrichten (gilt für beide)

1. In **Safari** https://wahrkraft.github.io/gate-to-english/ öffnen.
2. Unten auf **Teilen** (Quadrat mit Pfeil) › **Zum Home-Bildschirm** › **Hinzufügen**.
3. Die App **vom Home-Bildschirm** starten. Wichtig: Safari und die Home-Bildschirm-App haben getrennte Speicher. Den Schlüssel deshalb in der App vom Home-Bildschirm eintragen, nicht in Safari.
4. Oben rechts das **Zahnrad** › **Daten und Sicherung** öffnen.
5. Den Schlüssel dieser Person (siehe Tabelle oben) bei **Zugangsschlüssel** einfügen, bei **Gültig bis** sein Ablaufdatum eintragen und **Abgleich einrichten** tippen.
6. Die App lädt neu. Unter „Mein Lernstand“ steht danach „Synchronisiert“ oder „GitHub bereit“.

Auf dem **Mac** genauso in Safari (Ablage › Zum Dock hinzufügen) oder direkt im Browser.

## 3. Bisherigen Lernstand übernehmen

Auf einem eingerichteten Gerät: Zahnrad › Daten und Sicherung › **Sicherung laden** und die JSON-Datei (z. B. `Gate-English-2026-12-16.json`) wählen. Die App übernimmt alle Karten, Markierungen, Lerntage und Lernverläufe und gleicht sie sofort mit GitHub ab. Die anderen Geräte holen den Stand beim nächsten Öffnen.

## 4. Eigener Zugang für Na (seit Version 46)

Jeder Zugang hat ein eigenes privates Daten-Repository. Welches gilt, erkennt die App am Schlüssel. So bleiben Nas und Jochens Lernstände getrennt.

1. Auf GitHub ein neues **privates** Repository **gate-to-english-daten-na** anlegen (https://github.com/new, Owner „Wahrkraft“, „Private“, sonst nichts ankreuzen). Der Name muss genau so lauten.
2. Einen zweiten fine-grained Token erzeugen, wie in Abschnitt 1, aber mit diesen Angaben:
   - **Token name:** `Gate to English Na`
   - **Expiration:** *Custom*, ein Datum in einem Jahr. Das Datum notieren.
   - **Resource owner:** Wahrkraft
   - **Repository access:** *Only select repositories* › nur **gate-to-english-daten-na**
   - **Permissions** › **Repository permissions** › **Contents:** *Read and write*
3. Auf Nas iPhone die App wie in Abschnitt 2 neu zum Home-Bildschirm hinzufügen und dort Nas Schlüssel eintragen. War die App dort schon mit Jochens Schlüssel eingerichtet, vorher die Home-Bildschirm-App löschen, damit kein alter Lernstand mitkommt.
4. Na beginnt mit dem vollständigen eingebauten Wortschatz und null geübten Karten.
5. Eigene Karten, die Jochen angelegt oder importiert hat, holt man so nach: auf Jochens Gerät **Sicherung herunterladen**, die Datei zu Na schicken, dort Zahnrad › Daten und Sicherung › **Nur Wortschatz übernehmen**. Lernverläufe, Markierungen und Lerntage werden dabei nicht übernommen.

## 5. Gut zu wissen

- **Zwei Geräte geübt:** Seit Version 29 führt die App die Stände selbst zusammen (eigene Karten, Markierungen und Lernverläufe beider Geräte bleiben erhalten). Nur nach einer Wiederherstellung oder beim ersten Einrichten eines bereits benutzten Geräts fragt sie unter Einstellungen, welcher Stand gelten soll. Vorher lässt sich der Gerätestand als JSON sichern.
- **Ältere Stände:** Jeder Abgleich ist ein eigener Commit im Daten-Repository. Unter **Automatische Sicherungen** stehen die letzten 30 zum Zurückholen bereit. Ältere sind auf GitHub in der Historie von `lernstand.json`.
- **Ablauf:** 30 Tage vor dem Ablaufdatum zeigt die App einen Hinweis. Dann auf GitHub beim Token **Regenerate token** wählen (Einstellungen bleiben gleich), auf jedem Gerät **Zugangsschlüssel entfernen** und den neuen eintragen. Der Lernstand bleibt dabei erhalten.
- **Gerät verloren:** Auf GitHub den Token löschen (**Delete**). Er funktioniert dann sofort nirgends mehr. Danach einen neuen erzeugen und auf den übrigen Geräten eintragen.
- **Datenschutz:** Der Schlüssel wird nur im Speicher des jeweiligen Geräts abgelegt und nur an api.github.com gesendet. Er darf nie in das öffentliche Repository gelangen. Sprachaufnahmen werden nicht hochgeladen.
