export const DEFAULT_RATING = 1200;

/**
 * Früher stieg die Stufe automatisch, wenn die Eröffnungszüge im Sparring saßen (bis 2200).
 * Gelernte Züge sagen aber nichts über die Spielstärke. So entstandene Werte gehen zurück auf den Startwert;
 * selbst eingetragene oder von Lichess/Chess.com geholte bleiben.
 */
export function dropAutoRating(rating: number, note: string): { rating: number; ratingNote: string } {
  return /^Automatisch angepasst/.test(note) ? { rating: DEFAULT_RATING, ratingNote: '' } : { rating, ratingNote: note };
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
