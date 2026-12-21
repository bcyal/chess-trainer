// Kandidaten vergleichen. Eingabe (stdin), je Zeile: "1.d4 Nf6 2.Bf4 | g6 d5" → Bewertung und Verlust zum besten Zug.
// [DEPTH=18] npx tsx scripts/cands.ts < datei
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { NodeEngine } from './engine-node';
import { parseMoveList } from '../src/core/pgn';
const e = new NodeEngine('single');
const depth = Number(process.env.DEPTH || 18);
for (const line of readFileSync(0, 'utf8').split('\n').filter((l) => l.includes('|'))) {
  const [pre, cs] = line.split('|').map((s) => s.trim());
  const c = new Chess();
  for (const s of parseMoveList(pre)) c.move(s);
  const fen = c.fen();
  const [best] = await e.evaluate(fen, depth);
  const bestSan = new Chess(fen).move(best.best).san;
  const out: string[] = [];
  for (const s of cs.split(/\s+/)) {
    const c2 = new Chess(fen); c2.move(s);
    const [r] = await e.evaluate(c2.fen(), depth - 1);
    let reply = ''; try { reply = new Chess(c2.fen()).move(r.best).san; } catch {}
    out.push(`${s}: ${(-r.cp / 100).toFixed(2)} (Verlust ${best.cp + r.cp}) → ${reply}`);
  }
  console.log(`${pre}\n   bester ${bestSan} ${(best.cp / 100).toFixed(2)} | ${out.join(' | ')}`);
}
e.quit(); process.exit(0);
