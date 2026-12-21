# Schach-Eröffnungstrainer

Persönliche PWA (Vite + TypeScript, kein Backend) zum Lernen des Königsinders mit Schwarz. Der Nutzer ist kein Programmierer: Antworten auf Deutsch, Technisches einfach erklären.

## Aufbau
- `data/repertoires/*.pgn`: Repertoire mit Erklärungen (Format siehe README). Eine Datei = ein Repertoire.
- `scripts/build-data.ts` → `public/data/*.json` (PGN wird validiert; illegaler Zug = Abbruch).
- `scripts/fetch-explorer.ts`: Lichess Explorer pro Stufe 1000–2200, Cache `data/explorer/cache.json`, Ergebnis `public/data/explorer.json` (eingecheckt, weil CI kein Token hat).
- `src/core/`: reine Logik mit Tests in `tests/core.test.ts` (PGN, Repertoire-Graph über normalisierte FEN, FSRS, Gegnerwahl, Abdeckung, Strukturen, Sync).
- `src/ui/`: Oberfläche ohne Framework; `trainer.ts` (Lernen/Wiederholen/Drill), `screens/sparring.ts`.
- Token: `.env` mit `LIP_TOKEN` (oder `LICHESS_TOKEN`). Nie ausgeben, nie committen.

## Arbeitsweise pro Session (Lücken schließen)
1. `npm run coverage` → `coverage.md` lesen.
2. Für Lücken Antworten wählen (Stockfish + Explorer-Ergebnis im Bericht), Erklärungen in eigenen Worten schreiben, Fehlervarianten nur, wenn Stockfish ≥ 30 cp Verlust bestätigt.
3. `npm run data && npm test && npm run check:engine`, dann `npm run explorer` für neue Stellungen.
4. Nach Bedarf als Nächstes: Pirc (`pirc-black.pgn`) gegen 1.e4.

## Regeln
- Keine Buch- oder Kurstexte übernehmen. Zugfolgen sind frei.
- Behauptungen in Erklärungen vorher mit Stockfish prüfen (`scripts/engine-node.ts`).
- Lichess-Standardklänge sind nicht frei lizenziert; die Klänge werden in `src/ui/sound.ts` synthetisiert.
