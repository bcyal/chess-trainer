# Schach-Eröffnungstrainer

Persönliche PWA (Vite + TypeScript, kein Backend) zum Lernen des Königsinders mit Schwarz (gegen 1.e4: Pirc, im selben Repertoire `kid-black.pgn`). Der Nutzer ist kein Programmierer: Antworten auf Deutsch, Technisches einfach erklären.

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
   - `scripts/gen-tree.ts`: spielt den Aufbau g6/Lg7/0-0/d6 gegen alle häufigen weißen Züge durch; Entscheidungen per JSON (`"Zugfolge": "Zug"`, `"Zug!"` = Linie dort beenden). Blätter `setup-done`/`decide` brauchen eine Entscheidung. Erster Aufbauzug ist ...Sf6; `ENDCASTLE=1` beendet Linien automatisch mit der Rochade. Wurzeln = Lücken aus `gameCoverage` (häufigste zuerst).
   - `scripts/emit-pgn.ts`: Blätter → PGN mit Kommentaren (`Stellung|Zug` → Text) und Plänen (je Endstellung). Ohne Kommentare listet es, was fehlt.
   - `scripts/ends.ts`: Linienenden prüfen (häufigste weiße Antworten + Stockfish-Kandidaten) → Grundlage für die Pläne.
   - Bewährt: Linie mit der Rochade beenden (`"…": "O-O!"` für jede Stellung vor der Rochade), Plan aus `ends.ts` ableiten. Erklärungen per Skript aus Regeln je Zugtyp + Sondertexten erzeugen.
3. Faustregeln aus der ersten Ausbau-Session: gegen ruhige Aufbauten (London, Colle, e3) `...Sbd7`, dann `...Te8`/`...e5`; gegen frühes `Sc3` (ohne c4) `...d5` (verhindert e4, Pirc kommt separat); gegen Englisch mit g3 `...e5`; Jobava `4.Sb5` → `...Sa6` Pflicht.
4. Erklärungen in eigenen Worten, konkrete Behauptungen mit Stockfish prüfen, Fehlervarianten nur bei ≥ 30 cp Verlust. Linienende braucht `Plan:` (gilt für die Endstellung, auch bei Zugumstellung).
5. `npm run data && npm test && npm run check:engine`, dann `npm run explorer` für neue Stellungen.
6. Commits ohne Co-Authored-By-Zeile.
7. Pirc (1.e4 d6 2.d4 Sf6 3.Sc3 g6) steht seit 2026-12 im Repertoire (Event „Pirc 2026-12“). Regeln: frühes e5 → ...dxe5, nach dxe5 Damentausch und ...Sg4; ungedecktes e4 (2.Sf3 Sf6 3.Lc4) → ...Sxe4; Lc4+Sc3+d4 → Gabeltrick ...Sxe4 nebst ...d5; Lxf6 → ...Lxf6; Österreicher 5.e5 → ...Sfd7 und ...c5.
8. Nebenlinien (Event „Nebenlinien 2026-12“): seltene erste Züge (1.e3/g3/b3/b4/d3/f4/Sc3) → Aufbau Sf6, g6, Lg7, 0-0, d6; gegen Lb2 dann ...e5. Nach 1.e4 d6 ohne frühes d4 (2.f4/2.h3/2.c4 mit Sc3) → ...c5. Lb5+ → ...c6. 2.f3 (nach 1.d4 Sf6) → ...d5. Flügelangriff mit h4 → ...c5. Linienenden per Zugumstellung bekommen den Plan „Zugumstellung: … Spiel weiter wie dort“ (Sparring blendet ihn aus).
9. Lernreihenfolge: ohne Auswahl die Linie, die in Partien der Stufe am häufigsten vorkommt (`lineFrequency`).

## Regeln
- Keine Buch- oder Kurstexte übernehmen. Zugfolgen sind frei.
- Behauptungen in Erklärungen vorher mit Stockfish prüfen (`scripts/engine-node.ts`).
- Lichess-Standardklänge sind nicht frei lizenziert; die Klänge werden in `src/ui/sound.ts` synthetisiert.
