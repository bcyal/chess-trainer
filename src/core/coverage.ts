import { Chess } from 'chess.js';
import { movesFor, type ExplorerData } from './explorer';
import { fullFen, normFen } from './fen';
import type { Repertoire } from './repertoire';

export interface Gap {
  fen: string;
  ply: number;
  path: string[]; // kürzester Weg (SAN) zur Stellung
  uci: string;
  san: string;
  share: number;
  games: number;
  white: number; draws: number; black: number;
}

export interface CoverageResult { relevant: number; covered: number; percent: number; gaps: Gap[]; noData: number }

/** Kürzester Zugweg zu jeder Stellung (Breitensuche über den Stellungsgraphen). */
export function shortestPaths(rep: Repertoire): Map<string, string[]> {
  const paths = new Map<string, string[]>([[rep.rootFen, []]]);
  const queue = [rep.rootFen];
  while (queue.length) {
    const f = queue.shift()!;
    for (const m of rep.positions[f]?.moves ?? []) {
      if (!paths.has(m.to)) { paths.set(m.to, [...paths.get(f)!, m.san]); queue.push(m.to); }
    }
  }
  return paths;
}

/**
 * Lücken-Finder: Alle Gegnerzüge mit ≥ minShare in der Stufe bis maxMove (Zugnummer), auf die das Repertoire keine Antwort hat.
 * Ein Gegnerzug gilt als gedeckt, wenn er im Repertoire steht und danach eine Antwort von mir folgt.
 */
export function coverage(rep: Repertoire, data: ExplorerData | undefined, bucket: number, minShare = 0.02, maxMove = 10): CoverageResult {
  const paths = shortestPaths(rep);
  const gaps: Gap[] = [];
  let relevant = 0, covered = 0, noData = 0;
  for (const [fen, path] of paths) {
    const pos = rep.positions[fen];
    if (!pos || fen.split(' ')[1] === rep.color) continue;
    const ply = path.length;
    if (Math.floor(ply / 2) + 1 > maxMove) continue;
    const { total, moves } = movesFor(data, fen, bucket);
    if (!total) { noData++; continue; }
    for (const m of moves) {
      if (m.share < minShare) continue;
      relevant++;
      // Zielstellung zählt, nicht der Weg: Zugumstellungen in bekannte Stellungen sind gedeckt.
      const to = pos.moves.find((x) => x.uci === m.uci)?.to ?? afterMove(fen, m.uci);
      const answered = to && (rep.positions[to]?.moves.some((x) => x.by === 'me') || Math.floor((ply + 1) / 2) + 1 > maxMove);
      if (answered) covered++;
      else gaps.push({ fen, ply, path, uci: m.uci, san: m.san, share: m.share, games: m.games, white: m.white, draws: m.draws, black: m.black });
    }
  }
  gaps.sort((a, b) => b.share * reach(b) - a.share * reach(a));
  return { relevant, covered, percent: relevant ? Math.round((covered / relevant) * 1000) / 10 : 0, gaps, noData };
}

export interface GameGap extends Gap { prob: number }
export interface GameCoverage {
  /** Anteil der Partien (0–100), in denen du bis maxPly oder bis zum Linienende (Plan) eine Antwort hast */
  percent: number;
  /** davon: Linienende mit Plan erreicht */
  planPercent: number;
  /** Lücken, sortiert nach Anteil der Partien, in denen sie vorkommen */
  gaps: GameGap[];
}

/**
 * Wie oft weißt du in echten Partien deiner Stufe, was zu tun ist?
 * Weiß zieht mit den Lichess-Häufigkeiten, du mit deinem Repertoire. Eine Partie gilt als vorbereitet,
 * wenn sie das Ende einer Linie (dort steht ein Plan) oder Halbzug maxPly erreicht, ohne dass Weiß
 * vorher einen Zug spielt, auf den du keine Antwort hast. Zugumstellungen zählen.
 */
export function gameCoverage(rep: Repertoire, data: ExplorerData | undefined, bucket: number, maxPly = 12): GameCoverage {
  let ok = 0, plan = 0;
  const gaps = new Map<string, GameGap>();
  const myTurn = (fen: string, path: string[], p: number) => {
    const mine = rep.positions[fen]?.moves.find((x) => x.by === 'me');
    if (!mine) return; // sollte nicht vorkommen: Aufrufer prüft
    oppTurn(mine.to, [...path, mine.san], p);
  };
  const oppTurn = (fen: string, path: string[], p: number) => {
    const pos = rep.positions[fen];
    if (!pos?.moves.length) { ok += p; plan += p; return; } // Linienende: Plan
    if (path.length >= maxPly) { ok += p; return; }
    const { moves } = movesFor(data, fen, bucket);
    if (!moves.length) { ok += p; return; } // keine Statistik: zählt als bekannt
    for (const m of moves) {
      const q = p * m.share;
      if (q < 1e-6) continue;
      const to = pos.moves.find((x) => x.uci === m.uci)?.to ?? afterMove(fen, m.uci);
      if (to && rep.positions[to]?.moves.some((x) => x.by === 'me')) { myTurn(to, [...path, m.san], q); continue; }
      const k = `${fen}|${m.uci}`;
      const g = gaps.get(k);
      if (g) g.prob += q;
      else gaps.set(k, { fen, ply: path.length, path, uci: m.uci, san: m.san, share: m.share, games: m.games, white: m.white, draws: m.draws, black: m.black, prob: q });
    }
  };
  if (rep.rootFen.split(' ')[1] === rep.color) myTurn(rep.rootFen, [], 1);
  else oppTurn(rep.rootFen, [], 1);
  const r = (x: number) => Math.round(x * 1000) / 10;
  return { percent: r(ok), planPercent: r(plan), gaps: [...gaps.values()].sort((a, b) => b.prob - a.prob) };
}

function afterMove(fen: string, uci: string): string | undefined {
  try {
    const c = new Chess(fullFen(fen));
    c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    return normFen(c.fen());
  } catch { return undefined; }
}

// Frühe Lücken sind wichtiger als späte
function reach(g: Gap) { return 1 / (1 + g.ply / 4); }
