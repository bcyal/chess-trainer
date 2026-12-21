// Königsinder-Aufbau (g6, Lg7, 0-0, d6) gegen häufige weiße Züge durchspielen, jeder Zug von Stockfish geprüft.
// [BUCKET=1200] [MINGAMES=300] [ENDCASTLE=1] [OVR=entscheidungen.json] [OUT=datei.jsonl] npx tsx scripts/gen-tree.ts <minShare> <maxPly> "1.d4 Nf6 2.Bf4 g6" ...
// Ausgabe: JSON-Zeilen mit Zugfolgen; Blätter: covered | setup-done | decide | rare
import { readFileSync, writeFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { NodeEngine } from './engine-node';
import { ExplorerClient } from './explorer-client';
import { parseMoveList } from '../src/core/pgn';
import { normFen } from '../src/core/fen';
import { repertoireFromPgn } from '../src/core/repertoire';

const BUCKET = Number(process.env.BUCKET || 1200);
const [minShareArg, maxPlyArg, ...roots] = process.argv.slice(2);
const minShare = Number(minShareArg), maxPly = Number(maxPlyArg);
const minGames = Number(process.env.MINGAMES || 300);
const rep = repertoireFromPgn(readFileSync(new URL('../data/repertoires/kid-black.pgn', import.meta.url), 'utf8'), { id: 'kid-black' });
const answered = (fen: string) => rep.positions[normFen(fen)]?.moves.find((m) => m.by === 'me')?.san;
const ex = new ExplorerClient();
const eng = new NodeEngine('single');
// Entscheidungen: { "1.d4 Nf6 2.Bf4 g6 3.Nc3": "d5", ... } — Schlüssel = Zugfolge, gilt für die Stellung (auch per Zugumstellung).
// Wert mit "!" am Ende: spielen und Linie hier beenden. "STOP": nicht weiter.
const overrides: Record<string, string> = {};
if (process.env.OVR) {
  const raw: Record<string, string> = JSON.parse(readFileSync(process.env.OVR, 'utf8'));
  for (const [k, v] of Object.entries(raw)) {
    const c = new Chess();
    for (const s of parseMoveList(k)) c.move(s);
    overrides[normFen(c.fen())] = v;
  }
}

type Leaf = { sans: string[]; kind: string; info?: string };
const out: Leaf[] = [];
const decided = new Map<string, string>(); // fen → schwarzer Zug (für Zugumstellungen innerhalb des Laufs)

async function evalBlack(fen: string, san: string): Promise<number> {
  const c = new Chess(fen); c.move(san);
  const [r] = await eng.evaluate(c.fen(), 14, 1);
  return -r.cp; // aus Sicht von Schwarz
}

function setupMoves(c: Chess): string[] {
  const b = (sq: string) => c.get(sq as any);
  const list: string[] = [];
  if (b('g8')?.type === 'n' && b('f6') === undefined) list.push('Nf6');
  if (b('g7')?.type === 'p' && b('g6') === undefined) list.push('g6');
  if (b('f8')?.type === 'b' && b('g6')?.type === 'p' && b('g7') === undefined) list.push('Bg7');
  if (b('e8')?.type === 'k' && b('g7')?.type === 'b' && c.getCastlingRights('b').k) list.push('O-O');
  if (b('d7')?.type === 'p') list.push('d6');
  const legal = new Set(c.moves());
  return list.filter((m) => legal.has(m));
}

async function black(c: Chess, sans: string[]) {
  const fen = c.fen();
  const have = answered(fen);
  if (have) { out.push({ sans, kind: 'covered', info: have }); return; }
  const key = normFen(fen);
  const ovr = overrides[key];
  let mv = ovr ?? decided.get(key);
  if (!mv) {
    const cands = setupMoves(c);
    if (!cands.length) { out.push({ sans, kind: 'setup-done' }); return; }
    const [best] = await eng.evaluate(fen, 14, 1);
    for (const m of cands) {
      const v = await evalBlack(fen, m);
      if (best.cp - v <= 35) { mv = m; break; }
    }
    if (!mv) {
      const top = await eng.evaluate(fen, 14, 3);
      const t = top.map((l) => { const x = new Chess(fen).move({ from: l.best.slice(0, 2), to: l.best.slice(2, 4) }); return `${x.san}(${(l.cp / 100).toFixed(2)})`; }).join(' ');
      out.push({ sans, kind: 'decide', info: `Aufbauzüge ${cands.join('/')} zu schwach; SF: ${t}` });
      return;
    }
  }
  // ENDCASTLE=1: Linie mit der Rochade beenden (Plan gilt ab dort)
  if (process.env.ENDCASTLE && mv === 'O-O') mv = 'O-O!';
  if (mv === 'STOP') { out.push({ sans, kind: 'stop' }); return; }
  if (mv.endsWith('!')) { out.push({ sans: [...sans, mv.slice(0, -1)], kind: 'end' }); decided.set(key, mv); return; }
  decided.set(key, mv);
  c.move(mv);
  const known = rep.positions[normFen(c.fen())]?.moves.length || seenWhite.has(normFen(c.fen()));
  if (known) out.push({ sans: [...sans, mv], kind: 'transposed' });
  else await white(c, [...sans, mv]);
  c.undo();
}

const seenWhite = new Set<string>();
async function white(c: Chess, sans: string[]) {
  seenWhite.add(normFen(c.fen()));
  if (sans.length >= maxPly) { out.push({ sans, kind: 'maxply' }); return; }
  const e = await ex.get(normFen(c.fen()), BUCKET);
  const tot = e.total || 1;
  let any = false;
  for (const [, san, w, d, b] of e.moves) {
    const g = w + d + b;
    if (g / tot < minShare || g < minGames) continue;
    any = true;
    c.move(san);
    await black(c, [...sans, san]);
    c.undo();
  }
  if (!any) out.push({ sans, kind: 'rare', info: `${e.total} Partien` });
}

for (const r of roots) {
  const c = new Chess();
  const sans = parseMoveList(r);
  for (const s of sans) c.move(s);
  if (c.turn() === 'w') await white(c, sans); else await black(c, sans);
}
ex.save();
writeFileSync(process.env.OUT || '/dev/stdout', out.map((l) => JSON.stringify(l)).join('\n') + '\n');
eng.quit();
process.exit(0);
