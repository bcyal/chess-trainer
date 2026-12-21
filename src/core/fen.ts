import { Chess } from 'chess.js';

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

/**
 * Normalisierte Stellung: Brett, Zugrecht, Rochaderechte, en passant.
 * Ohne Halbzug- und Zugzähler, damit Zugumstellungen dieselbe Stellung ergeben.
 * Das en-passant-Feld bleibt nur, wenn ein en-passant-Schlag wirklich möglich ist
 * (so macht es auch Lichess bei EPDs).
 */
export function normFen(fen: string): string {
  const parts = fen.trim().split(/\s+/);
  let [board, turn, castling, ep] = parts;
  castling = castling || '-';
  ep = ep || '-';
  if (ep !== '-') {
    const c = new Chess(`${board} ${turn} ${castling} ${ep} 0 1`);
    const canEp = c.moves({ verbose: true }).some((m) => m.isEnPassant());
    if (!canEp) ep = '-';
  }
  return `${board} ${turn} ${castling} ${ep}`;
}

/** Aus normalisierter FEN wieder eine vollständige FEN machen (für chess.js). */
export function fullFen(nfen: string, moveNo = 1): string {
  const p = nfen.split(' ');
  if (p.length >= 6) return nfen;
  return `${p[0]} ${p[1]} ${p[2]} ${p[3] ?? '-'} 0 ${moveNo}`;
}

export function turnOf(fen: string): 'w' | 'b' {
  return fen.split(' ')[1] === 'b' ? 'b' : 'w';
}
