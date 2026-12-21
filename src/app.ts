import { addLine, type Repertoire } from './core/repertoire';
import { deepestName, germanName, nameLines, type OpeningMap } from './core/openings';
import type { ExplorerData } from './core/explorer';
import { bucketFor } from './core/explorer';
import { introduce, newCardState, rate, autoGrade, isDue, cardId, type CardState, type Grade } from './core/scheduler';
import type { CustomLine, ReviewLog, ExportFile } from './core/sync';
import { mergeData } from './core/sync';
import { applyGrowth, DEFAULT_RATING } from './core/rating';
import type { SparringMode } from './core/opponent';
import type { Notation } from './core/notation';
import * as store from './storage/db';
import { setSound, setIgnoreMute } from './ui/sound';

export interface Settings {
  notation: Notation;
  rating: number;
  ratingNote: string;
  lichessName: string;
  chesscomName: string;
  dailyNewLimit: number;
  autoplayMs: number;
  sparringMode: SparringMode;
  /** Sparring: nur Eröffnung (endet 5 Züge nach dem Repertoire) oder ganze Partie */
  sparringLength: 'opening' | 'full';
  sound: boolean;
  repId: string;
  sparringWindow: boolean[];
  /** Feldnamen: auf jedem Feld, nur am Rand oder aus */
  coords: CoordMode;
  /** Züge zusätzlich in Worten erklären ("Bauer nach e5") */
  moveWords: boolean;
  /** iPhone: Ton auch im Lautlos-Modus */
  ignoreMute: boolean;
  /** Sparring: Balken neben dem Brett, wie du laut Computer stehst */
  evalBar: boolean;
  /** Stand der Einstellungen (für einmalige Umstellungen) */
  v: number;
}

export type CoordMode = 'all' | 'edge' | 'off';

export const DEFAULTS: Settings = {
  notation: 'en',
  rating: DEFAULT_RATING,
  ratingNote: '',
  lichessName: '',
  chesscomName: '',
  dailyNewLimit: 10,
  autoplayMs: 400,
  sparringMode: 'rep',
  sparringLength: 'opening',
  sound: true,
  repId: 'kid-black',
  sparringWindow: [],
  coords: 'all',
  moveWords: true,
  ignoreMute: true,
  evalBar: true,
  v: 3,
};

interface RepIndexEntry { id: string; name: string; color: string; file: string }

type Listener = () => void;

class App {
  settings: Settings = { ...DEFAULTS };
  reps = new Map<string, Repertoire>();
  index: RepIndexEntry[] = [];
  openings: OpeningMap = {};
  explorer: ExplorerData | undefined;
  cards = new Map<string, CardState>();
  logs: ReviewLog[] = [];
  customLines: CustomLine[] = [];
  private listeners = new Set<Listener>();

  async load(progress: (msg: string) => void) {
    const base = import.meta.env.BASE_URL;
    const get = async (f: string) => {
      const r = await fetch(`${base}data/${f}`);
      if (!r.ok) throw new Error(`${f}: ${r.status}`);
      return r.json();
    };
    progress('Repertoire laden …');
    const [index, openings, explorer] = await Promise.all([get('repertoires.json'), get('openings.json'), get('explorer.json').catch(() => undefined)]);
    this.index = index;
    this.openings = openings;
    this.explorer = explorer?.fetchedAt ? explorer : undefined;
    for (const e of this.index) this.reps.set(e.id, await get(e.file));
    progress('Fortschritt laden …');
    const stored = await store.getKv<Partial<Settings>>('settings', {});
    this.settings = { ...DEFAULTS, ...stored };
    // v2: neuer Standard-Gegner „Repertoire“ (bleibt in deinen Linien)
    if (!stored.v) { this.settings.sparringMode = 'rep'; this.settings.v = 2; }
    // v3: englische Abkürzungen (N B R Q K) als Standard, auf Wunsch des Nutzers
    if ((stored.v ?? 0) < 3) { this.settings.notation = 'en'; this.settings.v = 3; await store.setKv('settings', this.settings); }
    if (/Duolingo/.test(this.settings.ratingNote)) this.settings.ratingNote = '';
    if (!this.reps.has(this.settings.repId)) this.settings.repId = this.index[0]?.id;
    this.customLines = await store.getKv<CustomLine[]>('customLines', []);
    for (const l of this.customLines) this.applyCustom(l);
    for (const c of await store.allCards()) this.cards.set(c.id, c);
    this.logs = await store.allLogs();
    setSound(this.settings.sound);
    setIgnoreMute(this.settings.ignoreMute);
    store.persist();
  }

  get rep(): Repertoire { return this.reps.get(this.settings.repId)!; }
  get bucket(): number { return bucketFor(this.settings.rating); }

  on(f: Listener) { this.listeners.add(f); return () => this.listeners.delete(f); }
  emit() { this.listeners.forEach((f) => f()); }

  async saveSettings(p: Partial<Settings>) {
    this.settings = { ...this.settings, ...p };
    setSound(this.settings.sound);
    setIgnoreMute(this.settings.ignoreMute);
    await store.setKv('settings', this.settings);
    this.emit();
  }

  /** Eröffnungsname der Stellung (tiefster bekannter Name entlang des Weges), auf Deutsch. */
  nameOf(fens: string[]): { eco: string; name: string } | undefined {
    const n = deepestName(fens, this.openings);
    return n ? { eco: n.eco, name: germanName(n.name) } : undefined;
  }

  card(fen: string): CardState | undefined { return this.cards.get(cardId(this.rep.id, fen)); }

  /** Antwort in Review/Sparring bewerten (FSRS). */
  async grade(fen: string, correct: boolean, ms: number, mode: ReviewLog['mode'], override?: Grade): Promise<{ grade: Grade; state: CardState }> {
    const now = new Date();
    const id = cardId(this.rep.id, fen);
    const prev = this.cards.get(id);
    const g = override ?? autoGrade(correct, ms, prev?.okStreak ?? 0);
    // Noch nie gelernt (z. B. im Sparring getroffen): als neue Karte einführen
    const s = prev ? rate(prev, g, now) : introduce(newCardState(this.rep.id, fen, now), correct && g !== 1, now);
    this.cards.set(id, s);
    await store.putCard(s);
    await this.log({ cardId: id, rating: g, ms, at: now.toISOString(), mode, correct });
    return { grade: g, state: s };
  }

  /** Neue Karte nach dem Lernen einführen. */
  async introduce(fen: string, correct: boolean, ms: number) {
    const now = new Date();
    const id = cardId(this.rep.id, fen);
    const s = introduce(this.cards.get(id) ?? newCardState(this.rep.id, fen, now), correct, now);
    this.cards.set(id, s);
    await store.putCard(s);
    await this.log({ cardId: id, rating: correct ? 3 : 1, ms, at: now.toISOString(), mode: 'learn', correct });
  }

  async log(l: ReviewLog) {
    this.logs.push(l);
    await store.addLog(l);
  }

  /** Sparring-Treffer zählen und Stufe mitwachsen lassen. */
  async sparringResult(correct: boolean): Promise<0 | 1 | -1> {
    const r = applyGrowth(this.settings.rating, this.settings.sparringWindow, correct);
    await this.saveSettings({
      rating: r.rating,
      sparringWindow: r.window,
      ratingNote: r.changed ? `Automatisch angepasst nach Sparring (${Math.round(r.accuracy * 100)} % Treffer).` : this.settings.ratingNote,
    });
    return r.changed;
  }

  dueIds(now = new Date()): Set<string> {
    const out = new Set<string>();
    for (const s of this.cards.values()) if (s.repId === this.rep.id && isDue(s, now) && this.rep.positions[s.fen]) out.add(s.id);
    return out;
  }

  /** Eigene Linie (z. B. aus dem Sparring) dauerhaft ins Repertoire aufnehmen. */
  async addCustomLine(sans: string[], comments: Record<number, string>) {
    const l: CustomLine = { id: sans.join(' '), repId: this.rep.id, sans, comments, addedAt: new Date().toISOString() };
    if (this.customLines.some((x) => x.id === l.id)) return;
    this.customLines.push(l);
    this.applyCustom(l);
    await store.setKv('customLines', this.customLines);
    this.emit();
  }

  private applyCustom(l: CustomLine) {
    const rep = this.reps.get(l.repId);
    if (!rep) return;
    try {
      addLine(rep, l.sans, l.comments);
      nameLines(rep, this.openings);
    } catch (e) { console.warn('Eigene Linie ungültig', l, e); }
  }

  exportFile(): ExportFile {
    return {
      app: 'chess-trainer', version: 1, exportedAt: new Date().toISOString(),
      cards: [...this.cards.values()], logs: this.logs, customLines: this.customLines,
      settings: { ...this.settings },
    };
  }

  async importFile(f: ExportFile) {
    const m = mergeData({ cards: [...this.cards.values()], logs: this.logs, customLines: this.customLines }, f);
    await store.putCards(m.cards);
    await store.replaceLogs(m.logs);
    const before = new Set(this.customLines.map((l) => l.id));
    this.customLines = m.customLines;
    for (const l of m.customLines) if (!before.has(l.id)) this.applyCustom(l);
    await store.setKv('customLines', this.customLines);
    this.cards = new Map(m.cards.map((c) => [c.id, c]));
    this.logs = m.logs;
    this.emit();
    return m.stats;
  }

  async reset() {
    await store.resetAll();
    location.reload();
  }
}

export const app = new App();
