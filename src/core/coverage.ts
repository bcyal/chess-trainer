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

function afterMove(fen: string, uci: string): string | undefined {
  try {
    const c = new Chess(fullFen(fen));
    c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    return normFen(c.fen());
  } catch { return undefined; }
}

// Frühe Lücken sind wichtiger als späte
function reach(g: Gap) { return 1 / (1 + g.ply / 4); }
