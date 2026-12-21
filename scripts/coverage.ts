/**
 * Lücken-Finder: Welche Weiß-Züge bis Zug 10 (≥ 2 % in deiner Stufe) haben im Repertoire noch keine Antwort?
 * Schreibt coverage.md. Für die wichtigsten Lücken rechnet Stockfish Antwortvorschläge und holt das Explorer-Ergebnis.
 *
 *   npm run coverage                 (Stufe 1200)
 *   npm run coverage -- --rating 1400 --top 30 --depth 18
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Chess } from 'chess.js';
import type { Repertoire } from '../src/core/repertoire';
import { oppPositions } from '../src/core/repertoire';
import { coverage, gameCoverage } from '../src/core/coverage';
import { bucketFor, type ExplorerData } from '../src/core/explorer';
import { formatLine } from '../src/core/notation';
import { fullFen, normFen } from '../src/core/fen';
import { BUCKETS, ExplorerClient } from './explorer-client';
import { NodeEngine } from './engine-node';

const arg = (k: string, d: number) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? Number(process.argv[i + 1]) : d; };
const rating = arg('rating', 1200), top = arg('top', 25), depth = arg('depth', 16);
const bucket = bucketFor(rating);
const ROOT = new URL('..', import.meta.url).pathname;
const rep: Repertoire = JSON.parse(readFileSync(join(ROOT, 'public/data/rep-kid-black.json'), 'utf8'));

// Explorer-Daten der Stufe für alle Gegner-Stellungen sicherstellen (fehlende werden nachgeladen)
const client = new ExplorerClient();
const positions: ExplorerData['positions'] = {};
const fens = oppPositions(rep).map((p) => p.fen);
const missing = fens.filter((f) => !client.has(f, bucket)).length;
if (missing) console.log(`Hole ${missing} fehlende Stellungen für Stufe ${bucket} …`);
for (const f of fens) {
  const e = await client.get(f, bucket);
  positions[f] = { [bucket]: { t: e.total, m: e.moves } };
  // Nachbarstufen, falls schon im Cache (für Stellungen mit wenigen Partien)
  for (const b of BUCKETS) if (b !== bucket && client.has(f, b)) { const x = client.cache[client.key(f, b)]; positions[f][b] = { t: x.total, m: x.moves }; }
}
client.save();
const data: ExplorerData = { fetchedAt: new Date().toISOString(), speeds: ['blitz', 'rapid'], buckets: BUCKETS, positions };
const cov = coverage(rep, data, bucket);
const game = gameCoverage(rep, data, bucket);
console.log(`Partien vorbereitet (Stufe ${bucket}): ${game.percent} %; Zug-Abdeckung ${cov.percent} % (${cov.covered}/${cov.relevant})`);

// Vorschläge für die wichtigsten Lücken
const engine = new NodeEngine('single');
const rows: string[] = [];
let n = 0;
for (const g of game.gaps) {
  n++;
  const line = formatLine([...g.path, g.san], 'en');
  const pctW = Math.round((g.white / g.games) * 100), pctD = Math.round((g.draws / g.games) * 100), pctB = 100 - pctW - pctD;
  let sug = '';
  if (n <= top) {
    const c = new Chess(fullFen(g.fen)); c.move(g.san);
    const after = normFen(c.fen());
    const [ex, sf] = await Promise.all([client.get(after, bucket), engine.evaluate(c.fen(), depth, 3)]);
    sug = sf.map((r) => {
      const san = new Chess(c.fen()).move(r.best).san;
      const m = ex.moves.find((x) => x[1] === san);
      const games = m ? m[2] + m[3] + m[4] : 0;
      const exTxt = m ? `, ${Math.round((games / Math.max(1, ex.total)) * 100)} % gespielt, Schwarz ${Math.round((m[4] / Math.max(1, games)) * 100)} %` : '';
      return `${san} (${(-r.cp / 100 >= 0 ? '+' : '') + (-r.cp / 100).toFixed(2)} für Schwarz${exTxt})`;
    }).join('; ');
    process.stdout.write(`\r  Vorschläge: ${n}/${Math.min(top, game.gaps.length)}`);
  }
  rows.push(`| ${n} | ${line} | **${g.san}** | ${(g.prob * 100).toFixed(2)} % | ${(g.share * 100).toFixed(1)} % | ${g.games} | ${pctW}/${pctD}/${pctB} | ${sug} |`);
}
client.save();
engine.quit();
console.log('');

const md = `# Lücken-Bericht (Stufe ${bucket}–${bucket + 199}, Blitz + Rapid)

Stand: ${new Date().toLocaleString('de-DE')}

**Partien vorbereitet: ${game.percent} %** (Anteil der Partien der Stufe, in denen das Repertoire bis Zug 6 oder bis zum Plan auf jeden weißen Zug antwortet; davon ${game.planPercent} % bis zum Plan).

Zug-Abdeckung (alt): ${cov.percent} % (${cov.covered} von ${cov.relevant} Weiß-Zügen bis Zug 10 mit mindestens 2 % Häufigkeit).

Lücken sortiert nach Anteil der Partien, in denen sie vorkommen.

So geht es weiter: Für jede Lücke eine Antwort wählen (Vorschlag unten: Stockfish Tiefe ${depth}, dazu wie oft und wie erfolgreich Schwarz sie in deiner Stufe spielt), mit Erklärung im Kommentarformat in \`data/repertoires/kid-black.pgn\` eintragen, dann \`npm run data\`, \`npm run explorer\` und diesen Bericht neu erzeugen.

Ergebnis = Weiß gewinnt / Remis / Schwarz gewinnt in Prozent.

| Nr | Stellung | Lücke | Anteil Partien | in der Stellung | Partien | Ergebnis W/R/S | Vorschläge für Schwarz |
|---:|---|---|---:|---:|---:|---|---|
${rows.join('\n')}
`;
writeFileSync(join(ROOT, 'coverage.md'), md);
console.log('coverage.md geschrieben.');
process.exit(0);
