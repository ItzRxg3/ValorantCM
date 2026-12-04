# ValorantCM: Anleitung

[Hauptseite](../README.md) · Deutsch

ValorantCM speichert deine VALORANT-Einstellungen als Konfigs. Du sicherst die Einstellungen eines Kontos einmal und wendest sie später auf dasselbe Konto an, überträgst sie auf deine anderen Konten oder teilst sie als Code oder Datei mit Freunden.

## Inhalt

- [Herunterladen](#herunterladen)
- [Bevor du loslegst](#bevor-du-loslegst)
- [Einstellungen speichern](#einstellungen-speichern)
- [Konfig ansehen und bearbeiten](#konfig-ansehen-und-bearbeiten)
- [Konfig anwenden](#konfig-anwenden)
- [Mehrere Konten](#mehrere-konten)
- [Teilen und importieren](#teilen-und-importieren)
- [Sicherungen](#sicherungen)
- [App-Einstellungen](#app-einstellungen)
- [Was eine Konfig enthält](#was-eine-konfig-enthält)
- [Sicherheit](#sicherheit)
- [Häufige Probleme](#häufige-probleme)
- [Haftungsausschluss](#haftungsausschluss)

## Herunterladen

1. Öffne das [neueste Release](https://github.com/ItzRxg3/ValorantCM/releases/latest) und lade `ValorantCM.exe` herunter.
2. Starte die Datei. Es gibt keinen Installer: Die App ist eine einzelne Datei, die du in einem beliebigen Ordner aufbewahren kannst.

Sie läuft unter Windows 10 und 11 (64 Bit). Sie braucht die WebView2 Runtime, die Windows 11 und ein aktuelles Windows 10 bereits mitbringen.

Um sicherzugehen, dass die Datei die offizielle ist, vergleiche ihren SHA-256-Hash mit dem Hash in den Release-Notes und in `SHA256SUMS.txt`:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

Die App kann dieselbe Prüfung auch selbst durchführen: **Info** → **Mit dem GitHub-Release abgleichen**.

## Bevor du loslegst

- Der **Riot Client** muss laufen und angemeldet sein. Die Karte oben in der Seitenleiste zeigt das angemeldete Konto und ob der Riot Client verbunden ist.
- **VALORANT** muss geschlossen sein, solange Einstellungen geändert werden: Das Spiel schreibt seine eigenen Einstellungen beim Beenden zurück. Der Riot Client darf geöffnet bleiben.
- Ein Konto erscheint in der App, nachdem es mindestens einmal VALORANT auf diesem PC gestartet hat.

## Einstellungen speichern

![Einstellungen als Konfig speichern](screenshots/de/save.webp)

1. Öffne **Konfigs** und klicke auf **Aktuelle Einstellungen speichern**.
2. Gib der Konfig einen Namen oder lass das Feld leer, dann wird sie nach dem Konto und dem Datum benannt.
3. Entferne unter **Was gespeichert wird** die Häkchen bei den Kategorien, die nicht in der Konfig landen sollen.
4. Klicke auf **Konfig speichern**.

Du kannst auch die Einstellungen jedes anderen Kontos auf diesem PC speichern: **Konten** → **Als Konfig speichern**. Beim angemeldeten Konto stammt der Schnappschuss aus der Riot-Cloud, bei den anderen aus der Kopie ihrer Einstellungen auf diesem PC (Stand ihrer letzten Sitzung hier).

## Konfig ansehen und bearbeiten

![Eine Konfig auf dem Tab „Fadenkreuz“](screenshots/de/config.webp)

Eine Konfig öffnet sich in denselben Tabs wie die Spieleinstellungen: **Allgemein**, **Steuerung**, **Fadenkreuz**, **Video** und **Audio**, mit lesbaren Werten statt roher Zahlen. Neben einem Wert, der vom Spielstandard abweicht, steht ein Zurücksetzen-Symbol: **Zurück zum Spielstandard**.

- Die Chips neben **In dieser Konfig:** zeigen, welche Kategorien die Konfig enthält. Entferne ein Häkchen, damit diese Einstellungen beim Anwenden unberührt bleiben.
- Ändere einen beliebigen Wert, und die Konfig wechselt in den Bearbeitungsmodus. Klicke unten auf **Änderungen speichern**, **Als Kopie speichern** oder **Verwerfen**.
- **Fadenkreuz**: jedes Fadenkreuzprofil mit Live-Vorschau. **Duplizieren** kopiert ein Profil, **Profil löschen** entfernt es, **Als ausgewähltes Fadenkreuz festlegen** bestimmt, welches das Spiel anzeigt. **Erweiterte Optionen verwenden** öffnet die Fadenkreuze für das Zielen über Kimme und Korn und für Scharfschützengewehre, wie im Spiel.

![Der Tab „Steuerung“](screenshots/de/controls.webp)

- **Steuerung**: Empfindlichkeit und jede Tastenbelegung, auch die Belegungen einzelner Agenten. Klicke auf eine Taste und drücke die neue (eine Maustaste oder ein Rad-Schritt funktioniert ebenfalls). Rechtsklick auf eine Taste hebt die Belegung auf, mit Esc brichst du ab.

## Konfig anwenden

![Der Dialog zum Anwenden](screenshots/de/apply.webp)

1. Öffne die Konfig und klicke auf **Anwenden**.
2. Der Dialog listet die Kategorien mit der Anzahl der Werte auf, die jede ändern würde. **bereits identisch** bedeutet, dass nichts zu ändern ist.
3. Klicke auf die Zahl neben einer Kategorie, um jeden Wert als „jetzt → danach“ zu sehen, und entferne das Häkchen bei den Werten, die so bleiben sollen, wie sie sind.
4. Bei Fadenkreuzen kannst du **Meine Fadenkreuze ersetzen** wählen oder sie zu deinen hinzufügen (**Zu meinen hinzufügen**, dann die Profile zum Hinzufügen ankreuzen).
5. Klicke auf **Anwenden**.

Deine aktuellen Einstellungen werden zuerst gesichert. Wenn dir das Ergebnis nicht gefällt, klicke in der eingeblendeten Meldung auf **Rückgängig** oder stelle die Sicherung auf dem Tab **Sicherungen** wieder her. Die Änderungen siehst du beim nächsten Start von VALORANT.

Gut zu wissen:

- **Anzeige** (Auflösung und Fenstermodus) hängt vom Monitor ab und ist deshalb zunächst nicht angekreuzt, wenn die Konfig von einem anderen Konto stammt.
- **Grafik** und **Anzeige** werden auf diesem PC gespeichert, nicht in der Riot-Cloud. Wenn dieser PC noch keine Dateien für das Konto hat, starte VALORANT einmal damit.
- **Stummgeschaltete Wörter** sind persönlich. Sie stehen unter **Oberfläche & Spiel** und werden nur übertragen, wenn du sie ankreuzt.

## Mehrere Konten

![Konten auf diesem PC](screenshots/de/accounts.webp)

Unter **Konten** stehen alle Konten, die auf diesem PC VALORANT gespielt haben, mit ihrem Fadenkreuz und ihrer Empfindlichkeit.

Riot erlaubt nur beim im Riot Client angemeldeten Konto, die Cloud-Einstellungen zu ändern. Um eine Konfig auf mehrere Konten gleichzeitig zu übertragen, öffne sie und klicke auf **Auf Konten…**, wähle die Konten und aus, was übertragen werden soll, und klicke auf **Synchronisieren**:

- Das angemeldete Konto bekommt sofort alles.
- Die anderen Konten bekommen Grafik und Anzeige sofort, der Rest wartet in einer Warteschlange. Sobald du dich im Riot Client bei so einem Konto anmeldest, wendet die App (sie muss laufen) die Konfig selbstständig an.

Eine neue Synchronisierung für ein Konto ersetzt die, die auf es wartet. Eine wartende Synchronisierung lässt sich auf der Seite **Konten** abbrechen.

Das Papierkorb-Symbol neben einem Konto entfernt es von diesem PC: Die App sichert seine Einstellungsdateien und löscht seinen VALORANT-Einstellungsordner. Die bei Riot gespeicherten Einstellungen (Fadenkreuz, Tastenbelegung, Empfindlichkeit und die meisten Spieleinstellungen) bleiben unverändert.

## Teilen und importieren

**Teilen** auf der Seite einer Konfig erstellt eine Kopie für andere:

- Wähle die Kategorien, die enthalten sein sollen.
- **Code kopieren** legt einen `VCM1-…`-Code in die Zwischenablage, **Datei speichern…** speichert eine `.vcm`-Datei.

Persönliche Daten gelangen nie hinein: Audiogeräte, akzeptierte Vereinbarungen, Monitor-IDs und deine Riot-ID. Stummgeschaltete Wörter sind nur dabei, wenn du sie ankreuzt.

Um die Konfig von jemand anderem hinzuzufügen, klicke auf der Seite **Konfigs** auf **Importieren** und füge den Code ein oder wähle die `.vcm`-Datei (du kannst die Datei auch ins Fenster ziehen). Eine importierte Konfig landet in deiner Bibliothek, und nichts ändert sich, bis du sie anwendest. Die App behält daraus nur die bekannten Einstellungen, jede in ihrer eigenen Kategorie.

## Sicherungen

Die App legt vor jedem Anwenden, Synchronisieren und Wiederherstellen eine Sicherung an und behält die letzten 50 pro Konto. Eine Sicherung enthält die Cloud-Einstellungen des Kontos und seine Grafikdateien.

**Wiederherstellen** setzt die Einstellungen des Kontos auf den Stand der Sicherung zurück. Dafür muss das Konto im Riot Client angemeldet und VALORANT geschlossen sein. Vorher wird der aktuelle Stand gesichert, sodass sich auch eine Wiederherstellung rückgängig machen lässt. **Ordner öffnen** zeigt die Sicherungsdateien.

## App-Einstellungen

![Einstellungen](screenshots/de/settings.webp)

- **Sprache**: 26 Sprachen oder die Windows-Sprache.
- **Design**: acht Designs oder **Systemstandard**, das dem hellen oder dunklen Modus von Windows folgt.
- **Animationen**: voll oder reduziert. Reduziert wird automatisch genutzt, wenn in Windows „Animationen anzeigen“ ausgeschaltet ist.
- **Datenordner öffnen**: Konfigs und Sicherungen liegen in `%APPDATA%\ValorantCM`.

**Info** zeigt die Version und den SHA-256 der laufenden Datei und gleicht ihn mit dem GitHub-Release ab.

## Was eine Konfig enthält

| Kategorie | Was sie umfasst | Gespeichert |
| --- | --- | --- |
| Fadenkreuze | jedes Fadenkreuzprofil und das ausgewählte | Riot-Cloud |
| Maus | Empfindlichkeit | Riot-Cloud |
| Tastenbelegung | Tasten, auch Belegungen einzelner Agenten | Riot-Cloud |
| Audio | Lautstärke, Sprachchat, Mikrofon | Riot-Cloud |
| Oberfläche & Spiel | Minimap, Leistungsanzeigen, weitere Einstellungen | Riot-Cloud |
| Grafik | Qualität, FPS-Limits, Reflex | dieser PC |
| Anzeige | Auflösung und Fenstermodus | dieser PC |

Nie übertragen werden: Audiogeräte, akzeptierte Vereinbarungen, die Monitorauswahl und deine Riot-ID. Einige Optionen gehören zu deinem Riot-Konto statt zu den Spieleinstellungen (zum Beispiel das Ausblenden deiner Riot-ID), deshalb sind sie ebenfalls nicht Teil einer Konfig.

## Sicherheit

- ValorantCM berührt nie den Spielprozess oder Riot Vanguard: keine Prozess-Handles, kein Lesen des Arbeitsspeichers, keine Injektion, keine Treiber, keine simulierten Eingaben. Um zu sehen, ob das Spiel läuft, liest es nur die Liste der Prozessnamen.
- Einstellungen werden so gelesen und geschrieben, wie es das Spiel selbst tut: über die lokale Verbindung des Riot Clients und den Einstellungsdienst von Riot sowie über die Konfigurationsdateien des Spiels in `%LOCALAPPDATA%\VALORANT\Saved\Config`.
- Nichts wird irgendwohin gesendet außer an die eigenen Dienste von Riot.
- Der Einstellungsdienst ist keine offizielle öffentliche API. Riot kann ihn jederzeit ändern, und du nutzt die App auf eigenes Risiko.

## Häufige Probleme

- **„Riot Client muss laufen und angemeldet sein“**: Starte den Riot Client und melde dich an.
- **„Schließe VALORANT, um anzuwenden“**: Beende das Spiel. Der Riot Client darf geöffnet bleiben.
- **„keine Dateien auf diesem PC“** neben Grafik oder Anzeige: Dieses Konto hat auf diesem PC noch nicht gespielt. Starte VALORANT einmal damit.
- **Das Konto steht nicht in der Liste**: Starte VALORANT einmal damit und klicke dann auf der Seite **Konten** auf **Aktualisieren**.
- **Nach dem Anwenden ist etwas schiefgelaufen**: Klicke auf **Rückgängig** oder stelle die Sicherung auf dem Tab **Sicherungen** wieder her.

## Haftungsausschluss

ValorantCM ist ein kostenloses, inoffizielles Tool, das „wie besehen“ und ohne jegliche Gewährleistung bereitgestellt wird. Du nutzt es auf eigenes Risiko.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
