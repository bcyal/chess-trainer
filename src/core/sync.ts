import type { CardState } from './scheduler';

export interface ReviewLog {
  cardId: string;
  rating: number; // 1..4
  ms: number;
  at: string;
  mode: 'learn' | 'review' | 'drill' | 'sparring';
  correct: boolean;
}

export interface CustomLine { id: string; repId: string; sans: string[]; comments: Record<number, string>; addedAt: string }

export interface ExportFile {
  app: 'chess-trainer';
  version: 1;
  exportedAt: string;
  cards: CardState[];
  logs: ReviewLog[];
  customLines: CustomLine[];
  settings?: Record<string, unknown>;
}

function lastTouch(c: CardState): number {
  return Math.max(new Date(c.fsrs.last_review ?? 0).getTime(), new Date(c.updatedAt ?? 0).getTime());
}

/** Zusammenführen pro Karte: der neueste Stand gewinnt. Logs und eigene Linien werden vereinigt. */
export function mergeData(
  local: { cards: CardState[]; logs: ReviewLog[]; customLines: CustomLine[] },
  incoming: ExportFile,
): { cards: CardState[]; logs: ReviewLog[]; customLines: CustomLine[]; stats: { newer: number; added: number; logs: number } } {
  if (incoming.app !== 'chess-trainer') throw new Error('Das ist keine Export-Datei dieser App.');
  const cards = new Map(local.cards.map((c) => [c.id, c]));
  let newer = 0, added = 0;
  for (const c of incoming.cards) {
    const l = cards.get(c.id);
    if (!l) { cards.set(c.id, c); added++; }
    else if (lastTouch(c) > lastTouch(l)) { cards.set(c.id, c); newer++; }
  }
  const key = (l: ReviewLog) => `${l.cardId}|${l.at}|${l.mode}`;
  const logs = new Map(local.logs.map((l) => [key(l), l]));
  let nl = 0;
  for (const l of incoming.logs) if (!logs.has(key(l))) { logs.set(key(l), l); nl++; }
  const lines = new Map(local.customLines.map((l) => [l.id, l]));
  for (const l of incoming.customLines ?? []) if (!lines.has(l.id)) lines.set(l.id, l);
  return {
    cards: [...cards.values()],
    logs: [...logs.values()].sort((a, b) => a.at.localeCompare(b.at)),
    customLines: [...lines.values()],
    stats: { newer, added, logs: nl },
  };
}
