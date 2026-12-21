import { Chess } from 'chess.js';
import { movesFor, type ExplorerData, type MoveStat } from './explorer';
import { fullFen, normFen } from './fen';
import type { Repertoire } from './repertoire';

export type SparringMode = 'rep' | 'realistic' | 'broad' | 'weak';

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
 *  rep:       wie realistic, aber nur Züge, auf die das Repertoire eine Antwort hat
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
  /** „Nur meine Linien“: Stellung nach dem weißen Zug, deren Antwort schon gelernt ist → bevorzugen */
  learned: (fenAfter: string) => boolean = () => false,
): OpponentChoice | null {
  const pos = rep.positions[fen];
  const book = new Map((pos?.moves ?? []).map((m) => [m.uci, m]));
  const { moves } = movesFor(data, fen, bucket);
  let cands = moves.filter((m) => m.share >= 0.01);
  if (mode === 'rep') {
    const answered = (uci: string) => {
      const to = book.get(uci)?.to ?? afterMove(fen, uci);
      return !!to && !!rep.positions[to]?.moves.some((x) => x.by === 'me');
    };
    cands = cands.filter((m) => answered(m.uci));
    // Gelerntes zuerst: gibt es weiße Züge, auf die du die Antwort schon gelernt hast, nur unter diesen wählen
    const toOf = (uci: string) => book.get(uci)?.to ?? afterMove(fen, uci);
    const known = cands.filter((m) => { const t = toOf(m.uci); return !!t && learned(t); });
    if (known.length) cands = known;
    if (!cands.length) {
      let opp = (pos?.moves ?? []).filter((m) => m.by === 'opp' && answered(m.uci));
      const knownOpp = opp.filter((m) => learned(m.to));
      if (knownOpp.length) opp = knownOpp;
      if (!opp.length) return null;
      const m = opp[Math.floor(rng() * opp.length)];
      return { uci: m.uci, san: m.san, share: 0, inBook: true, source: 'repertoire', candidates: [] };
    }
  }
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

function afterMove(fen: string, uci: string): string | undefined {
  try {
    const c = new Chess(fullFen(fen));
    c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] as 'q' | undefined });
    return normFen(c.fen());
  } catch { return undefined; }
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
