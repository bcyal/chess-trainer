# Schach-Eröffnungstrainer

Persönliche PWA (Vite + TypeScript, kein Backend) zum Lernen des Königsinders mit Schwarz. Der Nutzer ist kein Programmierer: Antworten auf Deutsch, Technisches einfach erklären.

## Aufbau
- `data/repertoires/*.pgn`: Repertoire mit Erklärungen (Format siehe README). Eine Datei = ein Repertoire.
- `scripts/build-data.ts` → `public/data/*.json` (PGN wird validiert; illegaler Zug = Abbruch).
- `scripts/fetch-explorer.ts`: Lichess Explorer pro Stufe 1000–2200, Cache `data/explorer/cache.json`, Ergebnis `public/data/explorer.json` (eingecheckt, weil CI kein Token hat).
- `src/core/`: reine Logik mit Tests in `tests/core.test.ts` (PGN, Repertoire-Graph über normalisierte FEN, FSRS, Gegnerwahl, Abdeckung, Strukturen, Sync).
- `src/ui/`: Oberfläche ohne Framework; `trainer.ts` (Lernen/Wiederholen/Drill), `screens/sparring.ts`.
- Token: `.env` mit `LIP_TOKEN` (oder `LICHESS_TOKEN`). Nie ausgeben, nie committen.

## Ziel des Nutzers
Immer Königsinder mit Schwarz, Ziel ca. 2000 Elo (kein GM-Niveau). Breit statt tief: gegen alles, was Weiß bis ~2000 häufig spielt, eine solide Antwort mit einfachen, wiederkehrenden Regeln. Lücken deshalb auch für Stufen 1600–2000 prüfen (`--rating`).

## Arbeitsweise pro Session (Lücken schließen)
1. `npm run coverage` (bzw. `npx tsx scripts/coverage.ts --rating 1600 --top 0`) → `coverage.md` lesen.
2. Neue Linien mit den Werkzeugen bauen (alle nutzen den Explorer-Cache, nie zwei gleichzeitig laufen lassen):
   - `scripts/explore.ts`: Stellung untersuchen (häufige weiße Züge bzw. Stockfish-Kandidaten mit Lichess-Statistik).
   - `scripts/cands.ts`: Kandidaten vergleichen („Zugfolge | Zug Zug“ → Verlust in cp).
   - `scripts/gen-tree.ts`: spielt den Aufbau g6/Lg7/0-0/d6 gegen alle häufigen weißen Züge durch; Entscheidungen per JSON (`"Zugfolge": "Zug"`, `"Zug!"` = Linie dort beenden). Blätter `setup-done`/`decide` brauchen eine Entscheidung.
   - `scripts/emit-pgn.ts`: Blätter → PGN mit Kommentaren (`Stellung|Zug` → Text) und Plänen (je Endstellung). Ohne Kommentare listet es, was fehlt.
3. Faustregeln aus der ersten Ausbau-Session: gegen ruhige Aufbauten (London, Colle, e3) `...Sbd7`, dann `...Te8`/`...e5`; gegen frühes `Sc3` (ohne c4) `...d5` (verhindert e4, Pirc kommt separat); gegen Englisch mit g3 `...e5`; Jobava `4.Sb5` → `...Sa6` Pflicht.
4. Erklärungen in eigenen Worten, konkrete Behauptungen mit Stockfish prüfen, Fehlervarianten nur bei ≥ 30 cp Verlust. Linienende braucht `Plan:` (gilt für die Endstellung, auch bei Zugumstellung).
5. `npm run data && npm test && npm run check:engine`, dann `npm run explorer` für neue Stellungen.
6. Commits ohne Co-Authored-By-Zeile.
7. Nach Bedarf als Nächstes: Pirc (`pirc-black.pgn`) gegen 1.e4; dazu passt `2.Sc3 g6 3.e4 d6`.

## Regeln
- Keine Buch- oder Kurstexte übernehmen. Zugfolgen sind frei.
- Behauptungen in Erklärungen vorher mit Stockfish prüfen (`scripts/engine-node.ts`).
- Lichess-Standardklänge sind nicht frei lizenziert; die Klänge werden in `src/ui/sound.ts` synthetisiert.
