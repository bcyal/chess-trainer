/** Explorer-Daten, wie sie scripts/fetch-explorer.ts in public/data/explorer.json schreibt. */
export type ExMove = [uci: string, san: string, white: number, draws: number, black: number];
export interface ExBucket { t: number; m: ExMove[] }
export interface ExplorerData {
  fetchedAt: string | null;
  speeds: string[];
  buckets: number[];
  positions: Record<string, Record<string, ExBucket>>;
}

export const BUCKETS = [1000, 1200, 1400, 1600, 1800, 2000, 2200];

/** Ratingstufe des Explorers zu einer Wertungszahl (1200 → Stufe 1200 = 1200–1399). */
export function bucketFor(rating: number): number {
  let b = BUCKETS[0];
  for (const x of BUCKETS) if (rating >= x) b = x;
  return b;
}

export interface MoveStat { uci: string; san: string; games: number; share: number; white: number; draws: number; black: number }

/**
 * Zugstatistik einer Stellung für eine Stufe. Unter `minGames` Partien werden die Nachbarstufen dazugenommen.
 * share = Partien des Zugs / alle Partien der Stellung.
 */
/** Wie oft erreicht man das Ende einer Linie in Partien der Stufe? Produkt der Anteile der Gegnerzüge. */
export function lineFrequency(sans: string[], fens: string[], data: ExplorerData | undefined, bucket: number, myColor: 'w' | 'b'): number {
  let p = 1;
  for (let i = 0; i < sans.length; i++) {
    if (fens[i].split(' ')[1] === myColor) continue;
    const { moves, total } = movesFor(data, fens[i], bucket);
    const m = moves.find((x) => x.san === sans[i]);
    p *= m ? m.share : total ? 0.005 : 0.05;
  }
  return p;
}

export function movesFor(data: ExplorerData | undefined, fen: string, bucket: number, minGames = 50): { total: number; moves: MoveStat[]; buckets: number[] } {
  const pos = data?.positions[fen];
  if (!pos) return { total: 0, moves: [], buckets: [] };
  const idx = BUCKETS.indexOf(bucket);
  const order = [bucket, BUCKETS[idx - 1], BUCKETS[idx + 1], BUCKETS[idx - 2], BUCKETS[idx + 2]].filter((b) => b !== undefined);
  const used: number[] = [];
  const acc = new Map<string, MoveStat>();
  let total = 0;
  for (let i = 0; i < order.length; i++) {
    const b = order[i];
    const e = pos[b];
    if (e) {
      used.push(b);
      total += e.t;
      for (const [rawUci, san, w, d, bl] of e.m) {
        const uci = castlingUci(rawUci, san);
        const m = acc.get(uci) ?? { uci, san, games: 0, share: 0, white: 0, draws: 0, black: 0 };
        m.games += w + d + bl; m.white += w; m.draws += d; m.black += bl;
        acc.set(uci, m);
      }
    }
    // erst die eigene Stufe, dann beide Nachbarn gemeinsam, dann weiter außen
    if ((i === 0 || i === 2 || i === 4) && total >= minGames) break;
  }
  const moves = [...acc.values()].map((m) => ({ ...m, share: total ? m.games / total : 0 })).sort((a, b) => b.games - a.games);
  return { total, moves, buckets: used };
}

/** Lichess schreibt Rochaden als „König schlägt Turm" (e1h1), chess.js und das Repertoire als e1g1. */
export function castlingUci(uci: string, san: string): string {
  if (!san.startsWith('O-O')) return uci;
  const long = san.startsWith('O-O-O');
  const from = uci.slice(0, 2);
  if (from !== 'e1' && from !== 'e8') return uci;
  return from + (long ? 'c' : 'g') + from[1];
}
