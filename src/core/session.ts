import type { RepLine, Repertoire } from './repertoire';
import { cardId, type CardState } from './scheduler';

/** Karten (Kartenstellungen) entlang einer Linie: Index i in line.sans, an dem ich ziehe. */
export function cardIndices(rep: Repertoire, line: RepLine): number[] {
  const out: number[] = [];
  line.sans.forEach((_, i) => {
    const fen = line.fens[i];
    if (fen.split(' ')[1] === rep.color) out.push(i);
  });
  return out;
}

export interface PlannedLine { line: RepLine; stopAt: number /* letzter Zugindex (inklusive), der gespielt wird */ }

/**
 * Review linienweise: Wählt gierig Linien, die möglichst viele fällige Karten abdecken.
 * Jede Linie wird bis zur letzten fälligen Karte gespielt; alle Karten unterwegs werden bewertet.
 */
export function planReview(rep: Repertoire, dueIds: Set<string>, max = 1000): PlannedLine[] {
  const remaining = new Set(dueIds);
  const plans: PlannedLine[] = [];
  while (remaining.size && plans.length < max) {
    let best: PlannedLine | null = null;
    let bestCount = 0;
    for (const line of rep.lines) {
      let count = 0;
      let last = -1;
      for (const i of cardIndices(rep, line)) {
        if (remaining.has(cardId(rep.id, line.fens[i]))) { count++; last = i; }
      }
      // bei Gleichstand die kürzere Linie
      if (count > bestCount || (count === bestCount && count > 0 && best && last < best.stopAt)) {
        best = { line, stopAt: last };
        bestCount = count;
      }
    }
    if (!best) break;
    for (const i of cardIndices(rep, best.line)) if (i <= best.stopAt) remaining.delete(cardId(rep.id, best.line.fens[i]));
    plans.push(best);
  }
  return plans;
}

/**
 * Nächste Linie mit neuen Karten. Mit weight: die wichtigste zuerst (z. B. wie oft man sie in Partien
 * der eigenen Stufe erreicht); sonst in Repertoire-Reihenfolge.
 */
export function nextLearnLine(rep: Repertoire, known: Map<string, CardState>, skip: Set<string> = new Set(), weight?: (l: RepLine) => number): { line: RepLine; newIdx: number[] } | null {
  let best: { line: RepLine; newIdx: number[]; w: number } | null = null;
  for (const line of rep.lines) {
    if (skip.has(line.id)) continue;
    const newIdx = cardIndices(rep, line).filter((i) => !known.has(cardId(rep.id, line.fens[i])));
    if (!newIdx.length) continue;
    if (!weight) return { line, newIdx };
    const w = weight(line);
    if (!best || w > best.w) best = { line, newIdx, w };
  }
  return best && { line: best.line, newIdx: best.newIdx };
}

/** Wie viele Karten wurden heute neu eingeführt (für das Tageslimit)? */
export function introducedToday(states: Iterable<CardState>, now = new Date()): number {
  const d = now.toDateString();
  let n = 0;
  for (const s of states) if (new Date(s.introducedAt).toDateString() === d) n++;
  return n;
}

/** Erwartete Züge (SAN) in einer Stellung: alle Repertoire-Züge von mir. */
export function expectedMoves(rep: Repertoire, fen: string): string[] {
  return (rep.positions[fen]?.moves ?? []).filter((m) => m.by === 'me').map((m) => m.san);
}
