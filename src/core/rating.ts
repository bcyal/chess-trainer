import { bucketFor } from './explorer';

export const DEFAULT_RATING = 1200;
export const WINDOW = 30;

export interface GrowthResult { rating: number; window: boolean[]; changed: 0 | 1 | -1; accuracy: number }

/**
 * Mitwachsen: Trefferquote im Sparring über die letzten 30 Stellungen.
 * ≥ 90 % → Stufe +200, < 60 % → Stufe −200. Danach beginnt das Fenster neu.
 */
export function applyGrowth(rating: number, window: boolean[], correct: boolean): GrowthResult {
  const w = [...window, correct].slice(-WINDOW);
  const acc = w.filter(Boolean).length / w.length;
  if (w.length >= WINDOW) {
    if (acc >= 0.9 && rating < 2200) return { rating: Math.min(2200, bucketFor(rating) + 200), window: [], changed: 1, accuracy: acc };
    if (acc < 0.6 && rating > 1000) return { rating: Math.max(1000, bucketFor(rating) - 200), window: [], changed: -1, accuracy: acc };
  }
  return { rating, window: w, changed: 0, accuracy: acc };
}

/** Chess.com-Zahl grob auf Lichess-Niveau umrechnen (Schätzung; Lichess liegt meist höher). */
export function chesscomToLichess(r: number): number {
  if (r < 1500) return Math.round(r + 300);
  if (r < 2000) return Math.round(r + 200);
  return Math.round(r + 100);
}

export async function fetchLichessRating(name: string): Promise<{ rating: number; detail: string } | null> {
  const res = await fetch(`https://lichess.org/api/user/${encodeURIComponent(name)}`, { headers: { Accept: 'application/json' } });
  if (!res.ok) return null;
  const j = await res.json();
  const rapid = j.perfs?.rapid, blitz = j.perfs?.blitz;
  const pick = rapid?.games >= (blitz?.games ?? 0) ? rapid : blitz;
  if (!pick?.rating) return null;
  return { rating: pick.rating, detail: `Lichess ${pick === rapid ? 'Rapid' : 'Blitz'} ${pick.rating}` };
}

export async function fetchChesscomRating(name: string): Promise<{ rating: number; detail: string } | null> {
  const res = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(name.toLowerCase())}/stats`);
  if (!res.ok) return null;
  const j = await res.json();
  const r = j.chess_rapid?.last?.rating ?? j.chess_blitz?.last?.rating;
  if (!r) return null;
  const est = chesscomToLichess(r);
  return { rating: est, detail: `Chess.com ${j.chess_rapid ? 'Rapid' : 'Blitz'} ${r} ≈ Lichess ${est} (Schätzung)` };
}
