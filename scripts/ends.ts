// Linienenden prüfen: häufigste weiße Antworten (Stufe 1600) + Stockfish-Kandidaten für Schwarz. Eingabe: Zugfolgen über stdin.
// npx tsx scripts/ends.ts < enden.txt
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { NodeEngine } from './engine-node';
import { ExplorerClient } from './explorer-client';
import { normFen } from '../src/core/fen';
const ex = new ExplorerClient();
const eng = new NodeEngine('single');
const labels = readFileSync(0, 'utf8').split('\n').filter(Boolean);
for (const label of labels) {
  const c = new Chess();
  for (const t of label.split(' ')) { const s = t.replace(/^\d+\./, ''); if (s) c.move(s); }
  if (c.turn() === 'b') { console.log(`${label}\n   (Schwarz am Zug)`); continue; }
  const e = await ex.get(normFen(c.fen()), 1600);
  const tot = e.total || 1;
  const rows: string[] = [];
  for (const [, san, w, d, b] of e.moves.slice(0, 3)) {
    const g = w + d + b;
    c.move(san);
    const top = await eng.evaluate(c.fen(), 16, 4);
    const t = top.map((l) => { const x = new Chess(c.fen()).move({ from: l.best.slice(0, 2), to: l.best.slice(2, 4), promotion: 'q' }); return `${x.san}(${(l.cp / 100).toFixed(2)})`; }).join(' ');
    rows.push(`   ${san} ${Math.round((g / tot) * 100)}% → ${t}`);
    c.undo();
  }
  console.log(`${label}\n${rows.join('\n')}`);
}
ex.save();
eng.quit();
process.exit(0);
