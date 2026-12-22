import type { Move, PieceSymbol } from 'chess.js';
import { VALUE } from './analysis';
import { normFen } from './fen';

export interface Material {
  /** Figuren, die Weiß bzw. Schwarz geschlagen hat, wertvollste zuerst */
  w: PieceSymbol[];
  b: PieceSymbol[];
  /** Vorsprung in Punkten laut Brett: positiv = Weiß liegt vorne */
  lead: number;
}

const ORDER: PieceSymbol[] = ['q', 'r', 'b', 'n', 'p'];

/**
 * Geschlagene Figuren und Vorsprung in der Stellung `fen` einer Partie.
 * `moves` ist die ganze Partie; gezählt wird bis zu dieser Stellung (so stimmt es auch beim Ansehen früherer Züge).
 * Die Züge braucht es wegen der Umwandlung: Am Brett allein sähe ein umgewandelter Bauer wie ein geschlagener aus.
 * Kommt eine Stellung mehrmals vor, wurde dazwischen nichts geschlagen, der erste Treffer genügt also.
 */
export function material(moves: Pick<Move, 'color' | 'captured' | 'after'>[], fen: string): Material {
  const key = normFen(fen);
  const until = moves.findIndex((m) => normFen(m.after) === key) + 1;
  const res: Material = { w: [], b: [], lead: 0 };
  for (const m of moves.slice(0, until)) if (m.captured) res[m.color].push(m.captured);
  for (const side of [res.w, res.b]) side.sort((x, y) => ORDER.indexOf(x) - ORDER.indexOf(y));
  for (const ch of key.split(' ')[0]) {
    const v = VALUE[ch.toLowerCase()];
    if (v) res.lead += ch === ch.toLowerCase() ? -v : v;
  }
  return res;
}
