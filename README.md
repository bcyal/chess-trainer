# Schach-Eröffnungstrainer (Königsindisch mit Schwarz)

Eine eigene Lern-App für Schach-Eröffnungen, ähnlich wie Chessable oder Chessreps, aber ohne Abo und ohne Konto.
Läuft im Browser auf dem Laptop und als App auf dem iPhone, auch offline.

## Was die App kann

- **Lernen**: Neue Linie Zug für Zug. Ein grüner Pfeil zeigt deinen Zug, die Erklärung sagt warum. Danach spielst du die Linie aus dem Gedächtnis. Nach deinem Zug bleibt die Erklärung stehen, bis du auf „Weiter“ oder aufs Brett tippst (abschaltbar in den Einstellungen, auch beim Wiederholen und im Sparring).
- **Wiederholen**: Spaced Repetition mit FSRS (wie Anki). Eine Karte ist eine Stellung, nicht eine ganze Linie. Die Bewertung läuft automatisch: falsch → nochmal, langsam → schwer, schnell → leicht.
- **Drill**: Eine Variante oder einen ganzen Ast ohne Zeitplan so oft spielen, bis er sitzt.
- **Sparring**: Partie ab Zug 1. Weiß zieht so, wie Spieler deiner Stufe auf Lichess wirklich ziehen (realistisch, breit oder gezielt auf deine Schwachstellen). Verlässt Weiß dein Repertoire, sagt die App es dir, nennt die Variante und zeigt den Plan für die Bauernstruktur. Danach spielst du gegen Stockfish auf deiner Stufe weiter. Hinterher kannst du die neue Linie mit einem Stockfish-Vorschlag aufnehmen.
- **Erklärungen**: Zu jedem Zug „Warum“ (deine Züge) und „Weiß will“ (Gegnerzüge). Bei Fehlern zeigt die App typische Fehler mit Widerlegung, sonst rechnet Stockfish und prüft einfache Regeln (Figur hängt, Zentrum aufgegeben, König geschwächt).
- **Lücken-Finder**: Zeigt, auf welche häufigen Weiß-Züge (≥ 2 % in deiner Stufe, bis Zug 10) du noch keine Antwort hast.
- **Pläne**: Sechs typische Bauernstrukturen mit Plan-Karten.
- **Laptop ↔ iPhone**: Fortschritt als Datei exportieren und auf dem anderen Gerät importieren.

## Starten (am Laptop)

```bash
npm install
npm run dev
```

Dann im Browser http://localhost:5173 öffnen.

## Auf das iPhone bringen

1. Auf github.com ein neues Repository `chess-trainer` anlegen (privat oder öffentlich).
2. Im Projektordner:
   ```bash
   git remote add origin https://github.com/DEIN-NAME/chess-trainer.git
   git push -u origin main
   ```
3. Auf GitHub im Repository: **Settings → Pages → Source: GitHub Actions** wählen.
4. Nach ein bis zwei Minuten ist die App unter `https://DEIN-NAME.github.io/chess-trainer/` erreichbar.
   (Für private Repositories brauchst du für GitHub Pages ein bezahltes GitHub-Konto. Mit einem öffentlichen Repository ist es kostenlos.)
5. Auf dem iPhone die Adresse in **Safari** öffnen → **Teilen** → **Zum Home-Bildschirm**.
   Die App startet dann im Vollbild mit eigenem Icon und funktioniert offline.

Tipp: iOS kann Daten von Websites löschen, die lange nicht geöffnet wurden. Exportiere deinen Fortschritt deshalb ab und zu unter **Mehr → Einstellungen → Exportieren**.

## Lichess-Token

Die Statistik „Was spielen Gegner auf meinem Niveau?“ kommt aus dem Lichess Opening Explorer, der seit 2026 ein Token verlangt.
Das Token steht in der Datei `.env` (`LIP_TOKEN=lip_...` oder `LICHESS_TOKEN=lip_...`). Diese Datei wird nie veröffentlicht (`.gitignore`).
Die App selbst braucht kein Token: Die Statistik wird einmal geholt und als `public/data/explorer.json` mitgeliefert.

## Befehle

| Befehl | Was er macht |
|---|---|
| `npm run dev` | App lokal starten |
| `npm test` | Tests der Kern-Logik |
| `npm run data` | PGN und Eröffnungsnamen in JSON für die App umwandeln (prüft jeden Zug auf Legalität) |
| `npm run explorer` | Lichess-Statistik für alle Repertoire-Stellungen holen, einzeln für die Stufen 1000 bis 2200 (fortsetzbar, nur neue Stellungen) |
| `npm run coverage` | Lücken-Bericht `coverage.md` mit Stockfish-Vorschlägen schreiben (`-- --rating 1400` für eine andere Stufe) |
| `npm run check:engine` | Alle Repertoire-Züge und Fehlervarianten gegen Stockfish prüfen (`data/engine-check.md`) |
| `npm run build` | Fertige App nach `dist/` bauen |

## Repertoire erweitern

Das Repertoire steht in `data/repertoires/kid-black.pgn`. Kommentarformat:

- bei deinen Zügen: `{Warum: kurze Erklärung. Mehr: lange Fassung. #Stichwort}`
- bei Gegnerzügen: `{Weiß will: ...}`
- typische Fehler als Variante mit `?` und `{Fehler: ...}`, danach die Widerlegung
- am Ende einer Linie optional `Plan: ...`

Eine neue Eröffnung ist einfach eine neue PGN-Datei im selben Ordner (z. B. `pirc-black.pgn`).

## Lizenzen und Quellen

Eröffnungsnamen: lichess-org/chess-openings (CC0). Zugstatistik: Lichess Opening Explorer.
Brett: chessground (GPL-3.0), Regeln: chess.js (BSD-2), Wiederholung: ts-fsrs (MIT), Engine: Stockfish 19 / stockfish.js (GPL-3.0), Figuren: cburnett (GPL).
Wegen der GPL-Bausteine gilt: Wer die App veröffentlicht, gibt den Quellcode ebenfalls unter GPL frei.
Die Erklärungen im Repertoire sind eigene Texte, keine Buch- oder Kursinhalte.
