import { fsrs, generatorParameters, createEmptyCard, Rating, State, type Card as FsrsCard } from 'ts-fsrs';

export { Rating, State };
export type { Grade } from 'ts-fsrs';
import type { Grade } from 'ts-fsrs';

/** Gespeicherter Lernstand einer Karte (eine Stellung, in der ich am Zug bin). */
export interface CardState {
  id: string; // `${repId}|${fen}`
  repId: string;
  fen: string;
  fsrs: StoredFsrs;
  introducedAt: string;
  okStreak: number; // wie oft in Folge richtig (für "Easy")
  updatedAt: string;
}

/** ts-fsrs-Karte mit Datum als ISO-Text (für IndexedDB und Export). */
export interface StoredFsrs {
  due: string;
  stability: number;
  difficulty: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: State;
  last_review?: string;
}

const scheduler = fsrs(
  generatorParameters({
    enable_fuzz: true,
    learning_steps: ['10m'],
    relearning_steps: ['10m'],
    maximum_interval: 365,
  }),
);

export function cardId(repId: string, fen: string): string {
  return `${repId}|${fen}`;
}

function toFsrs(s: StoredFsrs): FsrsCard {
  return {
    ...s,
    due: new Date(s.due),
    last_review: s.last_review ? new Date(s.last_review) : undefined,
    elapsed_days: 0,
  } as unknown as FsrsCard;
}

function fromFsrs(c: FsrsCard): StoredFsrs {
  return {
    due: c.due.toISOString(),
    stability: c.stability,
    difficulty: c.difficulty,
    scheduled_days: c.scheduled_days,
    learning_steps: c.learning_steps,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    last_review: c.last_review ? new Date(c.last_review).toISOString() : undefined,
  };
}

export function newCardState(repId: string, fen: string, now = new Date()): CardState {
  return {
    id: cardId(repId, fen),
    repId,
    fen,
    fsrs: fromFsrs(createEmptyCard(now)),
    introducedAt: now.toISOString(),
    okStreak: 0,
    updatedAt: now.toISOString(),
  };
}

export function rate(state: CardState, grade: Grade, now = new Date()): CardState {
  const r = scheduler.next(toFsrs(state.fsrs), now, grade);
  return {
    ...state,
    fsrs: fromFsrs(r.card),
    okStreak: grade === Rating.Again ? 0 : state.okStreak + 1,
    updatedAt: now.toISOString(),
  };
}

/**
 * Neue Karte nach dem Lernen einführen: richtig → Good, falsch → Again.
 * Die erste Wiederholung kommt spätestens am nächsten Morgen (4 Uhr), damit das Gelernte am Folgetag sitzt.
 */
export function introduce(state: CardState, correct: boolean, now = new Date()): CardState {
  const s = rate(state, correct ? Rating.Good : Rating.Again, now);
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(4, 0, 0, 0);
  if (new Date(s.fsrs.due) > tomorrow) s.fsrs = { ...s.fsrs, due: tomorrow.toISOString(), scheduled_days: 1 };
  return s;
}

export function isDue(state: CardState, now = new Date()): boolean {
  return new Date(state.fsrs.due).getTime() <= now.getTime();
}

/**
 * Automatische Bewertung ohne Knopfdruck:
 * falsch → Again; richtig, aber über 8 s → Hard; richtig unter 2 s und schon 2× sicher → Easy; sonst Good.
 */
export function autoGrade(correct: boolean, ms: number, okStreak: number): Grade {
  if (!correct) return Rating.Again;
  if (ms > 8000) return Rating.Hard;
  if (ms < 2000 && okStreak >= 2) return Rating.Easy;
  return Rating.Good;
}

export function nextDueText(state: CardState, now = new Date()): string {
  const ms = new Date(state.fsrs.due).getTime() - now.getTime();
  if (ms <= 0) return 'jetzt';
  const min = Math.round(ms / 60000);
  if (min < 60) return `in ${min} min`;
  const h = Math.round(min / 60);
  if (h < 24) return `in ${h} h`;
  const d = Math.round(h / 24);
  return d === 1 ? 'morgen' : `in ${d} Tagen`;
}

/** Eine Karte gilt als "sicher", wenn sie im Review-Zustand ist und mindestens 7 Tage Stabilität hat. */
export function isMastered(s: CardState): boolean {
  return s.fsrs.state === State.Review && s.fsrs.stability >= 7;
}
