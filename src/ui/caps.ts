import { app } from '../app';
import { material } from '../core/material';
import type { Board } from './board';
import type { PieceSymbol } from 'chess.js';

/** Figuren in der Leiste: CSS-Klasse der Brettfiguren, Einzahl, Mehrzahl */
const PIECES: Record<PieceSymbol, [string, string, string]> = {
  q: ['queen', 'Dame', 'Damen'], r: ['rook', 'Turm', 'Türme'], b: ['bishop', 'Läufer', 'Läufer'],
  n: ['knight', 'Springer', 'Springer'], p: ['pawn', 'Bauer', 'Bauern'], k: ['king', 'König', 'Könige'],
};

/** Brett mit den Leisten für geschlagene Figuren darüber (Gegner) und darunter (du). Braucht `with-caps` am `.train`. */
export function withCaps(frame: string): string {
  return `<div class="board-col">
          <div class="caps cg-wrap" id="caps-opp" role="img"></div>
          ${frame}
          <div class="caps cg-wrap" id="caps-me" role="img"></div>
          </div>`;
}

/**
 * Leisten mit dem Brett verbinden: Sie folgen jedem Zug, dem Zurücknehmen und dem Ansehen früherer Züge.
 * Nach allen anderen Brett-Callbacks aufrufen (z. B. nach `bindPeek`); vorhandene laufen weiter.
 */
export function bindCaps(root: HTMLElement, board: Board) {
  const { onChange, onPeek, onUnpeek } = board;
  const live = () => renderCaps(root, board, board.fen);
  board.onChange = () => { onChange?.(); live(); };
  board.onPeek = (fen) => { onPeek?.(fen); renderCaps(root, board, fen); };
  board.onUnpeek = () => { onUnpeek?.(); live(); };
  live();
}

/** Was jede Seite bis zu dieser Stellung geschlagen hat und wer nach Punkten vorne liegt. */
function renderCaps(root: HTMLElement, board: Board, fen: string) {
  const mat = material(board.chess.history({ verbose: true }), fen);
  const me = app.rep.color;
  for (const side of ['w', 'b'] as const) {
    const el = root.querySelector(side === me ? '#caps-me' : '#caps-opp') as HTMLElement;
    const lead = side === 'w' ? mat.lead : -mat.lead;
    const groups = [...new Set(mat[side])].map((t) => ({ t, n: mat[side].filter((x) => x === t).length }));
    const taken = side === 'w' ? 'black' : 'white';
    el.innerHTML = (groups.length ? `<span class="caps-p">${groups.map((g) => `<i>${`<piece class="${PIECES[g.t][0]} ${taken}"></piece>`.repeat(g.n)}</i>`).join('')}</span>` : '')
      + (lead > 0 ? `<b>+${lead}</b>` : '');
    const name = side === 'w' ? 'Weiß' : 'Schwarz';
    const list = groups.map((g) => `${g.n} ${PIECES[g.t][g.n === 1 ? 1 : 2]}`).join(', ') || 'noch nichts';
    el.setAttribute('aria-label', `${side === me ? 'Du hast' : `${name} hat`} geschlagen: ${list}.`
      + (lead > 0 ? ` ${side === me ? 'Du liegst' : `${name} liegt`} ${lead} ${lead === 1 ? 'Punkt' : 'Punkte'} vorne.` : ''));
  }
}
