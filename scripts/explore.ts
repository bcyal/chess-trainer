// Stellungen untersuchen: Weiß am Zug → häufige Züge der Stufe; Schwarz am Zug → Stockfish-Kandidaten + Lichess-Statistik.
// [BUCKET=1200] [DEPTH=16] npx tsx scripts/explore.ts "1.d4 Nf6 2.Bf4" "1.c4 Nf6 2.Nc3 g6 3.g3"   (oder Zeilen über stdin)
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { NodeEngine } from './engine-node';
import { ExplorerClient } from './explorer-client';
import { parseMoveList } from '../src/core/pgn';
import { normFen } from '../src/core/fen';
import { repertoireFromPgn } from '../src/core/repertoire';

const BUCKET = Number(process.env.BUCKET || 1200);
const rep = repertoireFromPgn(readFileSync(new URL('../data/repertoires/kid-black.pgn', import.meta.url), 'utf8'), { id: 'kid-black' });
const hasAnswer = (fen: string) => rep.positions[normFen(fen)]?.moves.some((m) => m.by === 'me');
const ex = new ExplorerClient();
const eng = new NodeEngine('single');
const depth = Number(process.env.DEPTH || 16);

let inputs = process.argv.slice(2);
if (!inputs.length) inputs = readFileSync(0, 'utf8').split('\n').map((s) => s.trim()).filter((s) => s && !s.startsWith('#'));

for (const pre of inputs) {
  const c = new Chess();
  for (const s of parseMoveList(pre)) c.move(s);
  const fen = c.fen();
  const e = await ex.get(normFen(fen), BUCKET);
  const tot = e.total || 1;
  console.log(`\n== ${pre}  (${e.total} Partien, ${c.turn() === 'w' ? 'Weiß' : 'Schwarz'} am Zug${hasAnswer(fen) ? ', IM REPERTOIRE' : ''})`);
  if (c.turn() === 'w') {
    for (const [, san, w, d, b] of e.moves) {
      const g = w + d + b, sh = g / tot;
      if (sh < 0.02) continue;
      const c2 = new Chess(fen); c2.move(san);
      console.log(`  W ${san.padEnd(6)} ${(sh * 100).toFixed(1).padStart(5)} %  ${String(g).padStart(7)}  S gewinnt ${Math.round((b / g) * 100)} %${hasAnswer(c2.fen()) ? '  ✓ gedeckt' : ''}`);
    }
  } else {
    const lines = await eng.evaluate(fen, depth, 4);
    for (const l of lines) {
      const c2 = new Chess(fen);
      const pv: string[] = [];
      for (const u of l.pv.slice(0, 6)) { try { pv.push(c2.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] as any }).san); } catch { break; } }
      const st = e.moves.find((m) => m[0] === l.best || m[1] === pv[0]);
      const g = st ? st[2] + st[3] + st[4] : 0;
      console.log(`  SF ${pv[0].padEnd(6)} ${(l.cp / 100).toFixed(2).padStart(6)}  ${st ? `${((g / tot) * 100).toFixed(0)} % gespielt, S gewinnt ${Math.round((st[4] / g) * 100)} %` : '—'}   ${pv.join(' ')}`);
    }
    const top = e.moves.slice(0, 5).map(([, san, w, d, b]) => `${san} ${Math.round(((w + d + b) / tot) * 100)}%/${Math.round((b / (w + d + b)) * 100)}`);
    console.log(`  Lichess: ${top.join('  ')}`);
  }
}
ex.save();
eng.quit();
process.exit(0);
