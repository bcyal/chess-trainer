// Generator-Blätter (gen-tree.ts) → PGN-Partien mit Kommentaren und Plänen.
// LEAVES=a.jsonl,b.jsonl COMMENTS=c.json PLANS=p.json [SKIP="präfix;präfix"] npx tsx scripts/emit-pgn.ts > out.pgn
// Ohne Kommentar-Datei: listet alle neuen Kanten (Stellung + Zug), die einen Kommentar brauchen.
import { readFileSync, existsSync } from 'node:fs';
import { Chess } from 'chess.js';
import { normFen } from '../src/core/fen';
import { repertoireFromPgn } from '../src/core/repertoire';
import { parseMoveList } from '../src/core/pgn';

const rep = repertoireFromPgn(readFileSync(new URL('../data/repertoires/kid-black.pgn', import.meta.url), 'utf8'), { id: 'kid-black' });
const leaves = (process.env.LEAVES ?? '').split(',').flatMap((f) => readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)));
const skip = new Set((process.env.SKIP ?? '').split(';').map((s) => s.trim()).filter(Boolean));
const comments: Record<string, string> = process.env.COMMENTS && existsSync(process.env.COMMENTS) ? JSON.parse(readFileSync(process.env.COMMENTS, 'utf8')) : {};
const plans: Record<string, string> = process.env.PLANS && existsSync(process.env.PLANS) ? JSON.parse(readFileSync(process.env.PLANS, 'utf8')) : {};

// Pläne auch über die Endstellung finden (Zugumstellungen)
for (const [k, v] of Object.entries({ ...plans })) {
  if (!/^1\./.test(k)) continue;
  const c = new Chess();
  for (const s of parseMoveList(k)) c.move(s);
  plans[normFen(c.fen())] ??= v;
}
const lines: string[][] = [];
for (const l of leaves) {
  if (!['end', 'transposed', 'covered', 'rare'].includes(l.kind)) continue;
  const j = l.sans.join(' ');
  if ([...skip].some((s) => j.startsWith(s))) continue;
  lines.push(l.kind === 'covered' ? [...l.sans, l.info] : l.sans);
}
// Präfixe entfernen (eine Linie, die Anfang einer anderen ist)
const uniq = lines.filter((a, i) => !lines.some((b, k) => k !== i && b.length > a.length && a.every((m, x) => b[x] === m)) && lines.findIndex((b) => b.join() === a.join()) === i);

const missing = new Map<string, string>();
const missingPlans = new Map<string, string>();
const done = new Set<string>();
const games: string[] = [];
for (const sans of uniq) {
  const c = new Chess();
  const parts: string[] = [];
  sans.forEach((san, i) => {
    const before = normFen(c.fen());
    const m = c.move(san);
    const key = `${before}|${m.san}`;
    const exists = rep.positions[before]?.moves.some((x) => x.san === m.san);
    const no = i % 2 === 0 ? `${i / 2 + 1}. ` : (i === 0 || parts.at(-1)?.endsWith('}') ? `${Math.floor(i / 2) + 1}... ` : '');
    let txt = '';
    const label = sans.slice(0, i + 1).map((s, k) => (k % 2 === 0 ? `${k / 2 + 1}.${s}` : s)).join(' ');
    if (!exists && !done.has(key)) {
      done.add(key);
      txt = comments[key] ?? comments[label] ?? '';
      if (!txt) missing.set(key, label);
    }
    if (i === sans.length - 1) {
      const end = normFen(c.fen());
      const p = plans[end] ?? plans[label];
      if (!rep.positions[end]?.plan) {
        if (p) txt = `${txt}${txt ? ' ' : ''}Plan: ${p}`;
        else missingPlans.set(end, label);
      }
    }
    parts.push(`${no}${m.san}${txt ? ` {${txt}}` : ''}`);
  });
  games.push(`[Event "${process.env.EVENT ?? 'Lücken'}"]\n${parts.join(' ')} *\n`);
}
if (!Object.keys(comments).length) {
  for (const [k, label] of missing) console.log(`${label}\t${k}`);
  console.error(`${missing.size} neue Kanten, ${missingPlans.size} Linienenden ohne Plan, ${uniq.length} Linien`);
} else {
  if (missing.size || missingPlans.size) {
    for (const [, l] of missing) console.error('fehlt Kommentar: ' + l);
    for (const [, l] of missingPlans) console.error('fehlt Plan: ' + l);
    process.exit(1);
  }
  console.log(games.join('\n'));
}
