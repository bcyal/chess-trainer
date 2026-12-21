import { movesFor, type ExplorerData, type MoveStat } from './explorer';
import type { Repertoire } from './repertoire';

export type SparringMode = 'realistic' | 'broad' | 'weak';

export interface OpponentChoice {
  uci: string;
  san: string;
  share: number; // Anteil in der Stufe (0..1), 0 wenn keine Daten
  inBook: boolean;
  source: 'explorer' | 'repertoire';
  candidates: MoveStat[];
}

/**
 * Gegnerzug wählen.
 *  realistic: Wahrscheinlichkeit = Partien des Zugs / alle Partien der Stellung (Züge < 1 % fallen weg)
 *  broad:     jeder Zug ab 1 % gleich oft
 *  weak:      wie realistic, aber Züge in Stellungen mit meinen Fehlern deutlich bevorzugt
 * weakness(fen) liefert 0..1 (Fehlerquote der Karte nach dem Zug).
 */
export function pickOpponentMove(
  fen: string,
  rep: Repertoire,
  data: ExplorerData | undefined,
  bucket: number,
  mode: SparringMode,
  weakness: (fenAfter: string) => number = () => 0,
  rng: () => number = Math.random,
): OpponentChoice | null {
  const pos = rep.positions[fen];
  const book = new Map((pos?.moves ?? []).map((m) => [m.uci, m]));
  const { moves } = movesFor(data, fen, bucket);
  const cands = moves.filter((m) => m.share >= 0.01);
  if (cands.length) {
    const weights = cands.map((m) => {
      if (mode === 'broad') return 1;
      if (mode === 'weak') {
        const bm = book.get(m.uci);
        const w = bm ? weakness(bm.to) : 0;
        return m.games * (0.2 + 4 * w) + (bm ? 0 : m.games * 0.05);
      }
      return m.games;
    });
    const c = cands[weightedIndex(weights, rng)];
    return { uci: c.uci, san: c.san, share: c.share, inBook: book.has(c.uci), source: 'explorer', candidates: cands };
  }
  // Keine Statistik: zufällig unter den Repertoire-Zügen des Gegners
  const opp = (pos?.moves ?? []).filter((m) => m.by === 'opp');
  if (!opp.length) return null;
  const m = opp[Math.floor(rng() * opp.length)];
  return { uci: m.uci, san: m.san, share: 0, inBook: true, source: 'repertoire', candidates: [] };
}

export function weightedIndex(weights: number[], rng: () => number = Math.random): number {
  const sum = weights.reduce((a, b) => a + b, 0);
  if (sum <= 0) return Math.floor(rng() * weights.length);
  let r = rng() * sum;
  for (let i = 0; i < weights.length; i++) {
    r -= weights[i];
    if (r < 0) return i;
  }
  return weights.length - 1;
}
