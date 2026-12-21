/**
 * Prüft das Repertoire gegen Stockfish 19:
 *  - jeder meiner Repertoire-Züge darf höchstens 80 cp schlechter sein als der beste Zug
 *  - jede Fehlervariante muss mindestens 30 cp schlechter sein als der Repertoire-Zug
 * Schreibt data/engine-check.md und endet mit Fehlercode, wenn etwas nicht passt.
 *   npm run check:engine -- --depth 16
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { Chess } from 'chess.js';
import { repertoireFromPgn, myPositions } from '../src/core/repertoire';
import { fullFen } from '../src/core/fen';
import { NodeEngine } from './engine-node';

const i = process.argv.indexOf('--depth');
const depth = i > 0 ? Number(process.argv[i + 1]) : 16;
const ROOT = new URL('..', import.meta.url).pathname;
const e = new NodeEngine('single');
const out: string[] = [];
let problems = 0;

for (const f of readdirSync(join(ROOT, 'data/repertoires')).filter((x) => x.endsWith('.pgn'))) {
  const rep = repertoireFromPgn(readFileSync(join(ROOT, 'data/repertoires', f), 'utf8'), { id: f });
  const pos = myPositions(rep);
  out.push(`## ${rep.name} (${f})`, '', '| Stellung (FEN) | Zug | Art | Verlust ggü. Bestem (cp) | Stockfish-Bester | Status |', '|---|---|---|---:|---|---|');
  let k = 0;
  for (const p of pos) {
    k++;
    process.stdout.write(`\r${f}: ${k}/${pos.length}`);
    const fen = fullFen(p.fen);
    const [best] = await e.evaluate(fen, depth);
    const bestSan = new Chess(fen).move(best.best).san;
    const evalAfter = async (san: string) => { const c = new Chess(fen); c.move(san); const [r] = await e.evaluate(c.fen(), depth - 1); return -r.cp; };
    let repCp = best.cp;
    for (const m of p.moves.filter((x) => x.by === 'me')) {
      const cp = await evalAfter(m.san);
      repCp = cp;
      const loss = best.cp - cp;
      const ok = loss <= 80;
      if (!ok) problems++;
      out.push(`| \`${p.fen}\` | ${m.san} | Repertoire | ${loss} | ${bestSan} | ${ok ? 'ok' : '**prüfen**'} |`);
    }
    for (const m of p.mistakes) {
      const cp = await evalAfter(m.san);
      const loss = repCp - cp;
      const ok = loss >= 30;
      if (!ok) problems++;
      out.push(`| \`${p.fen}\` | ${m.san} | Fehlervariante | ${loss} | ${bestSan} | ${ok ? 'ok' : '**kein echter Fehler**'} |`);
    }
  }
  out.push('');
  console.log('');
}
e.quit();
writeFileSync(join(ROOT, 'data/engine-check.md'), `# Stockfish-Prüfung (Tiefe ${depth})\n\nStand: ${new Date().toLocaleString('de-DE')}. Probleme: ${problems}\n\n${out.join('\n')}\n`);
console.log(problems ? `${problems} Stellen prüfen, siehe data/engine-check.md` : 'Alles in Ordnung. Bericht: data/engine-check.md');
process.exit(problems ? 1 : 0);
