import type { Repertoire } from './repertoire';
import { cardId, isDue, isMastered, type CardState } from './scheduler';
import type { ReviewLog } from './sync';
import { myPositions } from './repertoire';

function dayKey(d: Date) { return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`; }

/** Tage in Folge (bis heute oder gestern) mit mindestens einer Übung. */
export function streak(logs: ReviewLog[], now = new Date()): number {
  const days = new Set(logs.map((l) => dayKey(new Date(l.at))));
  const d = new Date(now);
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export function accuracy(logs: ReviewLog[], days = 7, now = new Date()): { pct: number; n: number } {
  const since = now.getTime() - days * 86400000;
  const r = logs.filter((l) => new Date(l.at).getTime() >= since && l.mode !== 'learn');
  if (!r.length) return { pct: 0, n: 0 };
  return { pct: Math.round((r.filter((l) => l.correct).length / r.length) * 100), n: r.length };
}

export interface RepStats { total: number; learned: number; mastered: number; due: number; newLeft: number }

export function repStats(rep: Repertoire, states: Map<string, CardState>, now = new Date()): RepStats {
  const ids = myPositions(rep).map((p) => cardId(rep.id, p.fen));
  let learned = 0, mastered = 0, due = 0;
  for (const id of ids) {
    const s = states.get(id);
    if (!s) continue;
    learned++;
    if (isMastered(s)) mastered++;
    if (isDue(s, now)) due++;
  }
  return { total: ids.length, learned, mastered, due, newLeft: ids.length - learned };
}

/** Plan-Stichworte: wie viele Karten mit diesem Stichwort sind schon sicher? */
export function tagMastery(rep: Repertoire, states: Map<string, CardState>): { tag: string; total: number; learned: number; mastered: number }[] {
  const acc = new Map<string, { tag: string; total: number; learned: number; mastered: number }>();
  for (const p of myPositions(rep)) {
    const tags = new Set(p.moves.filter((m) => m.by === 'me').flatMap((m) => m.expl?.tags ?? []));
    const s = states.get(cardId(rep.id, p.fen));
    for (const t of tags) {
      const e = acc.get(t) ?? { tag: t, total: 0, learned: 0, mastered: 0 };
      e.total++;
      if (s) e.learned++;
      if (s && isMastered(s)) e.mastered++;
      acc.set(t, e);
    }
  }
  return [...acc.values()].sort((a, b) => b.total - a.total);
}

/** Fehlerquote einer Karte aus den Logs (für den "Schwachstellen"-Gegner). */
export function weaknessMap(logs: ReviewLog[]): Map<string, number> {
  const agg = new Map<string, { n: number; bad: number }>();
  for (const l of logs.slice(-2000)) {
    const a = agg.get(l.cardId) ?? { n: 0, bad: 0 };
    a.n++; if (!l.correct) a.bad++;
    agg.set(l.cardId, a);
  }
  const out = new Map<string, number>();
  for (const [k, v] of agg) out.set(k, (v.bad + 0.5) / (v.n + 2));
  return out;
}
