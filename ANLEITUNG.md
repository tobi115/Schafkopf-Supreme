# Schafkopf Trainer als App: Einrichtung

Das Paket enthält eine **installierbare Web-App (PWA)**. Sie läuft auf iPhone, iPad und Android, und du brauchst keinen App Store dafür.

- **Offline:** Üben, Analyse, Revue, Profil und Lernstand funktionieren ganz ohne Internet.
- **Online-Stammtisch:** Dafür braucht es Internet und den einmal eingerichteten Firebase-Server (Schritt 2).
- **Updates:** Du lädst eine neue Version hoch, und alle Spieler bekommen beim nächsten Öffnen den Hinweis „Neue Version verfügbar → Jetzt aktualisieren“.

## Inhalt des Ordners

| Datei | Wozu |
|---|---|
| `index.html` | die komplette App (Spiel, Analysator, Profil, Stammtisch) |
| `sw.js` | macht die App offline-fähig und verteilt Updates (enthält die Versionsnummer) |
| `manifest.webmanifest`, `icons/` | App-Name und App-Symbol für den Home-Bildschirm |
| `firebase-config.js` | **hier trägst du deine Firebase-Zugangsdaten ein** |
| `firestore.rules` | Sicherheitsregeln für die Datenbank (einmal in Firebase einfügen) |
| `version.txt` | aktuelle Versionsnummer |

---

## Schritt 1: Website anlegen (GitHub Pages, kostenlos)

1. Lege auf <https://github.com> ein kostenloses Konto an.
2. Klicke oben rechts auf **+ → New repository**.
   - Name: `schafkopf`
   - Sichtbarkeit: **Public**. Kostenloses GitHub Pages geht nur mit öffentlichen Repositories.
   - Klicke auf **Create repository**.
3. Klicke auf **uploading an existing file** und ziehe **alle Dateien und den Ordner `icons`** aus diesem Paket hinein. Dann **Commit changes**.
4. Gehe zu **Settings → Pages**.
   - Bei „Source“ wählst du **Deploy from a branch**, dann **main**, Ordner **/(root)**, und klickst **Save**.
5. Nach ein bis zwei Minuten läuft die App unter `https://DEIN-NAME.github.io/schafkopf/`.

> Am einfachsten: Verbinde GitHub mit Claude, dann lade ich neue Versionen selbst hoch. Das geht in claude.ai unter **Einstellungen → Konnektoren → GitHub**.

## Schritt 2: Server für den Online-Stammtisch (Firebase, kostenlos)

1. Öffne <https://console.firebase.google.com>, melde dich mit einem Google-Konto an und klicke auf **Projekt hinzufügen**.
   - Name z. B. `schafkopf-stammtisch`.
   - Google Analytics brauchst du nicht.
2. Anmeldung einschalten:
   - Gehe zu **Build → Authentication → Jetzt starten**.
   - Unter „Anmeldemethoden“ wählst du **Anonym**, schaltest es ein und klickst **Speichern**.
   - So meldet sich jedes Gerät automatisch an, ohne E-Mail und Passwort.
3. Datenbank anlegen:
   - Gehe zu **Build → Firestore Database → Datenbank erstellen**.
   - Speicherort **eur3 (Europa)**, dann **im Produktionsmodus starten**.
4. Regeln eintragen:
   - Öffne in Firestore den Reiter **Regeln**.
   - Ersetze den Inhalt durch den Text aus `firestore.rules` und klicke **Veröffentlichen**.
5. Web-App registrieren:
   - Klicke auf das Zahnrad → **Projekteinstellungen**, dann unten auf das Web-Symbol `</>`.
   - Name `Schafkopf`, Hosting **nicht** anhaken, dann **App registrieren**.
6. Firebase zeigt jetzt einen Block `const firebaseConfig = { apiKey: …, authDomain: …, projectId: …, appId: … }`.
   - Kopiere ihn in `firebase-config.js`, als `window.SK_FIREBASE = { … };`. Das Beispiel steht in der Datei.
   - Oder schick ihn mir, dann baue ich ihn ein.
7. Unter **Authentication → Einstellungen → Autorisierte Domains** trägst du `DEIN-NAME.github.io` ein.

Der kostenlose Firebase-Tarif reicht für einen Freundeskreis bei Weitem.

## Schritt 3: App aufs Handy holen

- **iPhone / iPad (Safari):** Link öffnen → Teilen-Symbol □↑ → **Zum Home-Bildschirm** → Hinzufügen.
- **Android (Chrome):** Link öffnen → Menü ⋮ → **App installieren** (oder „Zum Startbildschirm hinzufügen“).

Danach startet „Schafkopf“ wie jede andere App, im Vollbild und auch offline.

## Updates verteilen (für dich als Entwickler)

1. Ich baue die neue Version mit einer neuen Versionsnummer.
   - Das Skript heißt `build_app.sh 2.0.1`.
   - Die Versionsnummer steht in `sw.js` und `version.txt`.
2. Die neuen Dateien kommen nach GitHub, entweder von mir, wenn GitHub verbunden ist, oder du lädst sie hoch und ersetzt die alten.
3. Sobald die Spieler die App mit Internet öffnen, erkennt die App die neue Version und zeigt **„🎉 Neue Version verfügbar – Jetzt aktualisieren“**.
   - Außerdem prüft sie alle 30 Minuten.
   - Unter **Menü → Profil → Nach Update suchen** geht es auch von Hand.
   - Ein laufendes Online-Spiel wird erst nach einer Rückfrage unterbrochen.

## Wie der Online-Stammtisch funktioniert

- **Profil:** Beim ersten Start gibt jeder einen **Spielernamen** ein. Den gibt es nur einmal, doppelte lehnt der Server ab.
  - Im Reiter **Profil** stehen Spieler-ID (6 Zeichen), Profilbild, Statistik, Lernstand und Erfolge.
- **Freunde:** Im Reiter **Online** gibst du die Spieler-ID eines Freundes ein und schickst eine Anfrage. Er nimmt sie im Reiter **Online** an.
- **Stammtisch gründen:** Du wählst für links, gegenüber und rechts je einen Freund oder „Computer“ und lädst ein.
  - Du bist dann der **Spielmanager**. Es gelten deine Regeln aus den Reitern Spiel, Regeln und Tarif, die Computer spielen in deiner Schwierigkeit.
  - Tipps und Analyse sind am Stammtisch aus.
- **Start:** Wer nicht rechtzeitig beitritt, wird durch den Computer ersetzt. Das gilt auch, wenn jemand den Tisch verlässt.
- **Ablauf:** Jedes Gerät rechnet dasselbe Spiel. Übertragen werden nur die Entscheidungen, also Karte, Ansage, Klopfen, Kontra und Re. Das spart Daten und läuft flüssig.
- **Wiedereinstieg:** Wer die App kurz schließt, öffnet Menü → Online → den Stammtisch. Das Spiel wird bis zum aktuellen Stand nachgespielt.

### Schutz vor Missbrauch (eingebaut)
- Spielernamen eindeutig, 3–16 Zeichen, einfacher Schimpfwort-Filter; Namensänderung höchstens 1× pro Minute.
- Freundschaftsanfragen höchstens alle 20 Sekunden, nur eine pro Spieler, max. 10 offene; Spieler **blockieren** möglich – Blockierte können dir nichts mehr schicken.
- Profile, Statistik und „zuletzt online“ sehen nur Freunde; Profilbilder nur Freunde (max. 40 KB, nur JPEG).
- Stammtische nur mit eigenen Freunden, höchstens alle 30 Sekunden ein neuer; im Spiel darf jeder nur für seinen eigenen Platz ziehen (der Spielmanager zusätzlich für die Computer).
- Alles wird **auf dem Server** durch die Regeln in `firestore.rules` geprüft – ein manipuliertes Gerät kommt nicht daran vorbei.
- „Profil löschen“ (Reiter Profil) entfernt alle eigenen Daten vom Server.

### Gut zu wissen
- **Ein Profil je Gerät.** Mit Menü → Profil → **Daten sichern** bzw. **Daten laden** ziehst du Profil, Lernstand, Kasse und Einstellungen auf ein neues Gerät um.
- **Kein Schutz gegen Schummeln.** Damit jedes Gerät das Spiel selbst rechnen kann, kennt es alle Karten der Runde. Für Freundesrunden ist das in Ordnung. Wer technisch tief einsteigt, könnte fremde Karten auslesen.
- **Stammtisch-Kasse:** Online-Gewinne werden je Stammtisch getrennt von der Trainings-Kasse gezählt.
- **Echte Store-Apps** (App Store / Google Play) sind später möglich, die Web-App wird dafür nur verpackt.
  - Es fallen Gebühren an: Apple 99 € pro Jahr, Google einmalig 25 €.
  - Für iOS braucht es einen Mac mit Xcode.
