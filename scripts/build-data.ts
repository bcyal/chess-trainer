/**
 * Baut die Daten der App:
 *  - data/openings/*.tsv  → public/data/openings.json   (EPD → [ECO, Name])
 *  - data/repertoires/*.pgn → public/data/rep-<id>.json + public/data/repertoires.json
 *  - kopiert Stockfish (lite, single-threaded) nach public/engine/
 * Bricht mit Fehlermeldung ab, wenn ein Zug im PGN illegal ist.
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { Chess } from 'chess.js';
import { normFen } from '../src/core/fen';
import { parseMoveList } from '../src/core/pgn';
import { repertoireFromPgn, myPositions } from '../src/core/repertoire';
import { nameLines, type OpeningMap } from '../src/core/openings';

const ROOT = new URL('..', import.meta.url).pathname;
const OUT = join(ROOT, 'public/data');
mkdirSync(OUT, { recursive: true });

// 1) Eröffnungsnamen
const openings: OpeningMap = {};
const odir = join(ROOT, 'data/openings');
for (const f of readdirSync(odir).filter((f) => f.endsWith('.tsv')).sort()) {
  const rows = readFileSync(join(odir, f), 'utf8').trim().split('\n').slice(1);
  for (const row of rows) {
    const [eco, name, pgn] = row.split('\t');
    const c = new Chess();
    try { for (const s of parseMoveList(pgn)) c.move(s); } catch { console.warn('Übersprungen:', name, pgn); continue; }
    openings[normFen(c.fen())] = [eco, name];
  }
}
writeFileSync(join(OUT, 'openings.json'), JSON.stringify(openings));
console.log(`Eröffnungsnamen: ${Object.keys(openings).length}`);

// 2) Repertoires
const rdir = join(ROOT, 'data/repertoires');
const index: { id: string; name: string; color: string; file: string; positions: number; cards: number; lines: number }[] = [];
for (const f of readdirSync(rdir).filter((f) => f.endsWith('.pgn')).sort()) {
  const id = basename(f, '.pgn');
  const rep = repertoireFromPgn(readFileSync(join(rdir, f), 'utf8'), { id });
  nameLines(rep, openings);
  const file = `rep-${id}.json`;
  writeFileSync(join(OUT, file), JSON.stringify(rep));
  const cards = myPositions(rep).length;
  index.push({ id, name: rep.name, color: rep.color, file, positions: Object.keys(rep.positions).length, cards, lines: rep.lines.length });
  console.log(`Repertoire ${id}: ${rep.lines.length} Linien, ${Object.keys(rep.positions).length} Stellungen, ${cards} Karten`);
}
writeFileSync(join(OUT, 'repertoires.json'), JSON.stringify(index, null, 1));

// 3) Explorer-Daten: leere Datei anlegen, falls noch nicht abgerufen
if (!existsSync(join(OUT, 'explorer.json'))) {
  writeFileSync(join(OUT, 'explorer.json'), JSON.stringify({ fetchedAt: null, speeds: [], buckets: [], positions: {} }));
  console.log('Hinweis: public/data/explorer.json ist leer. Mit "npm run explorer" die Lichess-Statistik holen.');
}

// 4) Stockfish für den Browser
const eng = join(ROOT, 'public/engine');
mkdirSync(eng, { recursive: true });
for (const f of ['stockfish-19-lite-single.js', 'stockfish-19-lite-single.wasm']) {
  copyFileSync(join(ROOT, 'node_modules/stockfish/bin', f), join(eng, f));
}
console.log('Stockfish (lite, single) nach public/engine kopiert.');
