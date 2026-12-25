import { Chessground } from '@lichess-org/chessground';
import type { Api } from '@lichess-org/chessground/api';
import type { Key } from '@lichess-org/chessground/types';
import type { DrawShape } from '@lichess-org/chessground/draw';
import { Chess, type Move } from 'chess.js';
import { fullFen } from '../core/fen';
import { sound } from './sound';

export type Arrow = { from: string; to: string; brush: 'good' | 'bad' | 'hint' | 'info' | 'white' };

/** Brett: chessground (Anzeige, Ziehen, Tippen-Tippen) + chess.js (Regeln). */
export class Board {
  cg: Api;
  chess = new Chess();
  private onUserMove: ((m: Move) => void) | null = null;
  /** Bricht das Warten auf „Weiter“ ab */
  private cancelTap: (() => void) | null = null;
  private wrap: HTMLElement;
  /** Früheren Zug ansehen: gespeicherter Zustand der echten Stellung */
  private peekSaved: { shapes: DrawShape[]; lastMove?: Key[] } | null = null;
  private peekBtn: HTMLButtonElement | null = null;
  /** Wird aufgerufen, wenn das Ansehen endet (z. B. um die Zugleiste zu aktualisieren). */
  onUnpeek: (() => void) | null = null;
  /** Wird mit der angesehenen Stellung aufgerufen (z. B. für den Bewertungsbalken). */
  onPeek: ((fen: string) => void) | null = null;
  /** Wird nach jeder Änderung der echten Stellung aufgerufen (Zug, Zurücknehmen, neue Stellung). */
  onChange: (() => void) | null = null;

  constructor(el: HTMLElement, opts: { orientation?: 'white' | 'black'; viewOnly?: boolean; coords?: 'all' | 'edge' | 'off' } = {}) {
    this.wrap = el;
    const orientation = opts.orientation ?? 'black';
    const coords = opts.coords ?? 'edge';
    // „Auf jedem Feld“: Feldnamen als Hintergrundbild unter den Figuren, skaliert mit dem Brett
    el.classList.toggle('labels-all', coords === 'all');
    if (coords === 'all') el.style.setProperty('--sq-labels', squareLabels(orientation));
    this.cg = Chessground(el, {
      orientation,
      viewOnly: opts.viewOnly ?? false,
      coordinates: coords === 'edge',
      animation: { enabled: true, duration: 220 },
      highlight: { lastMove: true, check: true },
      movable: { free: false, showDests: true, color: undefined, events: { after: (o, d) => this.afterUser(o, d) } },
      premovable: { enabled: false },
      draggable: { enabled: true, showGhost: true },
      selectable: { enabled: true },
      drawable: {
        enabled: false,
        visible: true,
        brushes: {
          good: { key: 'g', color: '#3ddc97', opacity: 0.92, lineWidth: 12 },
          bad: { key: 'r', color: '#ff6b57', opacity: 0.85, lineWidth: 12 },
          hint: { key: 'h', color: '#ffd166', opacity: 0.9, lineWidth: 12 },
          info: { key: 'i', color: '#7cc4ff', opacity: 0.8, lineWidth: 10 },
          white: { key: 'w', color: '#f5efe6', opacity: 0.55, lineWidth: 9 },
          green: { key: 'G', color: '#3ddc97', opacity: 1, lineWidth: 10 },
          red: { key: 'R', color: '#ff6b57', opacity: 1, lineWidth: 10 },
          blue: { key: 'B', color: '#7cc4ff', opacity: 1, lineWidth: 10 },
          yellow: { key: 'Y', color: '#ffd166', opacity: 1, lineWidth: 10 },
        } as any,
      },
    });
    // Tippen aufs Brett beim Ansehen eines früheren Zugs: zurück zur Partie
    el.addEventListener('pointerdown', (e) => {
      if (!this.peekSaved) return;
      e.preventDefault(); e.stopPropagation();
      this.unpeek();
    }, { capture: true });
  }

  get fen() { return this.chess.fen(); }
  get peeking() { return !!this.peekSaved; }

  /** Eine frühere Stellung zeigen, ohne die Partie zu ändern. */
  peek(fen: string, lastMove?: [string, string]) {
    const c = new Chess(fullFen(fen));
    if (!this.peekSaved) {
      this.peekSaved = { shapes: [...this.cg.state.drawable.autoShapes], lastMove: this.cg.state.lastMove };
      const frame = (this.wrap.closest('.board-frame') ?? this.wrap.parentElement) as HTMLElement;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'peek-back';
      b.textContent = 'Zur Partie';
      b.onclick = () => this.unpeek();
      frame.appendChild(b);
      frame.classList.add('peeking');
      this.peekBtn = b;
    }
    this.cg.selectSquare(null);
    this.cg.set({
      fen: c.fen().split(' ')[0],
      turnColor: c.turn() === 'w' ? 'white' : 'black',
      lastMove: lastMove as Key[] | undefined,
      check: c.inCheck(),
      movable: { color: undefined, dests: new Map() },
    });
    this.cg.setAutoShapes([]);
    this.onPeek?.(c.fen());
  }

  /** Zurück zur echten Stellung der Partie. */
  unpeek(restore = true) {
    const s = this.peekSaved;
    if (!s) return;
    this.peekSaved = null;
    this.peekBtn?.parentElement?.classList.remove('peeking');
    this.peekBtn?.remove();
    this.peekBtn = null;
    if (restore) {
      this.cg.set({
        fen: this.chess.fen().split(' ')[0],
        turnColor: this.chess.turn() === 'w' ? 'white' : 'black',
        lastMove: s.lastMove,
        check: this.chess.inCheck(),
      });
      this.cg.setAutoShapes(s.shapes);
      if (this.onUserMove) this.enableMoves();
    }
    this.onUnpeek?.();
  }

  private enableMoves() {
    const color = this.chess.turn() === 'w' ? 'white' : 'black';
    const dests = new Map<Key, Key[]>();
    for (const m of this.chess.moves({ verbose: true })) {
      const k = m.from as Key;
      dests.set(k, [...(dests.get(k) ?? []), m.to as Key]);
    }
    this.cg.set({ turnColor: color, movable: { color, dests } });
  }

  /** Stellung setzen (ohne Animation, ohne Ton). */
  set(fen: string, lastMove?: [string, string]) {
    this.unpeek(false);
    this.chess.load(fullFen(fen));
    this.cg.set({
      fen: this.chess.fen().split(' ')[0],
      turnColor: this.chess.turn() === 'w' ? 'white' : 'black',
      lastMove: lastMove as Key[] | undefined,
      check: this.chess.inCheck(),
      movable: { dests: new Map(), color: undefined },
    });
    this.arrows([]);
    this.onChange?.();
  }

  /** Zug auf dem Brett ausführen (Gegner oder vorgespielt), mit Animation und Holzklang. */
  play(san: string): Move {
    this.unpeek();
    const m = this.chess.move(san);
    this.cg.move(m.from as Key, m.to as Key);
    this.syncAfter(m);
    this.sfx(m);
    return m;
  }

  /** Den Menschen ziehen lassen. Gibt den Zug zurück, sobald er gemacht wurde. */
  waitForMove(): Promise<Move> {
    if (!this.peekSaved) this.enableMoves();
    this.wrap.dataset.waiting = '1'; // für Tests: das Brett wartet auf einen Zug
    return new Promise((res) => { this.onUserMove = res; });
  }

  /**
   * Warten, bis der Nutzer weitertippt: Knopf oder Brett (Enter und Leertaste drücken den Knopf, siehe main.ts).
   * Gibt false zurück, wenn das Warten abgebrochen wurde (`stopWaiting`, `destroy`).
   */
  waitForTap(btn: HTMLElement): Promise<boolean> {
    this.cancelTap?.();
    const el = this.wrap, since = performance.now();
    return new Promise((res) => {
      const stop = new AbortController(), on = { signal: stop.signal };
      const done = (go: boolean) => {
        stop.abort();
        this.cancelTap = null;
        btn.classList.add('hidden');
        if (go) swallowClicks(btn.closest<HTMLElement>('.t-side'));
        res(go);
      };
      this.cancelTap = () => done(false);
      btn.addEventListener('click', () => done(true), on);
      // Aufs Brett zählt nur ein ganzer neuer Tipp (Drücken und Loslassen): nicht das Loslassen des eigenen Zugs,
      // nicht der zweite Tipp eines Doppeltipps, nicht Wischen. Beim Ansehen früherer Züge kommt pointerdown hier nicht an.
      let down: PointerEvent | null = null;
      el.addEventListener('pointerdown', (e) => { down = e.isPrimary && e.button === 0 && performance.now() - since > 350 ? e : null; }, on);
      el.addEventListener('pointercancel', () => { down = null; }, on);
      el.addEventListener('pointerup', (e) => {
        if (down?.pointerId === e.pointerId && Math.hypot(e.clientX - down.clientX, e.clientY - down.clientY) < 15) done(true);
        down = null;
      }, on);
      btn.classList.remove('hidden');
    });
  }

  stopWaiting() {
    this.cancelTap?.();
    this.onUserMove = null;
    delete this.wrap.dataset.waiting;
    this.cg.set({ movable: { color: undefined, dests: new Map() } });
    this.cg.selectSquare(null);
  }

  private afterUser(orig: Key, dest: Key) {
    const cand = this.chess.moves({ verbose: true }).filter((m) => m.from === orig && m.to === dest);
    if (!cand.length) return;
    const pick = cand.find((m) => m.promotion === 'q') ?? cand[0];
    const m = this.chess.move(pick);
    this.syncAfter(m);
    this.sfx(m);
    this.cg.set({ movable: { color: undefined, dests: new Map() } });
    this.cg.selectSquare(null);
    delete this.wrap.dataset.waiting;
    const cb = this.onUserMove;
    this.onUserMove = null;
    cb?.(m);
  }

  private syncAfter(m: Move) {
    // Sonderzüge (Rochade, en passant, Umwandlung) sauber nachziehen
    if (m.isEnPassant() || m.promotion || m.isKingsideCastle() || m.isQueensideCastle()) {
      this.cg.set({ fen: this.chess.fen().split(' ')[0] });
    }
    this.cg.set({
      turnColor: this.chess.turn() === 'w' ? 'white' : 'black',
      check: this.chess.inCheck(),
      lastMove: [m.from as Key, m.to as Key],
    });
    this.onChange?.();
  }

  private sfx(m: Move) {
    if (this.chess.inCheck()) sound.check();
    else if (m.captured) sound.capture();
    else sound.move();
  }

  /** Letzten Zug zurücknehmen (z. B. falscher Zug wird zurückgenommen). */
  undo() {
    this.unpeek();
    const m = this.chess.undo();
    if (!m) return;
    this.cg.set({ fen: this.chess.fen().split(' ')[0], turnColor: this.chess.turn() === 'w' ? 'white' : 'black', check: this.chess.inCheck() });
    const hist = this.chess.history({ verbose: true });
    const last = hist[hist.length - 1];
    this.cg.set({ lastMove: last ? [last.from as Key, last.to as Key] : undefined });
    this.onChange?.();
  }

  arrows(a: Arrow[], marks: { sq: string; brush: Arrow['brush'] }[] = []) {
    const shapes: DrawShape[] = [
      ...a.map((x) => ({ orig: x.from as Key, dest: x.to as Key, brush: x.brush })),
      ...marks.map((m) => ({ orig: m.sq as Key, brush: m.brush })),
    ];
    if (this.peekSaved) { this.peekSaved.shapes = shapes; return; }
    this.cg.setAutoShapes(shapes);
  }

  /** Farbiger Rahmen um das Brett: grün = richtig, rot = falsch. */
  flash(kind: 'good' | 'bad') {
    const host = this.wrap.closest('.board-frame') ?? this.wrap;
    host.classList.remove('flash-good', 'flash-bad');
    void (host as HTMLElement).offsetWidth;
    host.classList.add(kind === 'good' ? 'flash-good' : 'flash-bad');
  }

  /** Quadrat markieren (z. B. Zielfeld eines falschen Zugs). */
  markSquares(map: Record<string, string>) {
    this.cg.set({ highlight: { custom: new Map(Object.entries(map)) as any } });
  }

  destroy() { this.cg.destroy(); }
}

/** Nach „Weiter“ kurz keine Klicks annehmen: Ein Doppeltipp soll nicht den Knopf treffen, der danach dort steht. */
function swallowClicks(el: HTMLElement | null) {
  const stop = (e: Event) => { e.stopPropagation(); e.preventDefault(); };
  el?.addEventListener('click', stop, { capture: true });
  setTimeout(() => el?.removeEventListener('click', stop, { capture: true }), 500);
}

export function uciToArrow(uci: string, brush: Arrow['brush']): Arrow {
  return { from: uci.slice(0, 2), to: uci.slice(2, 4), brush };
}

/** SVG mit dem Namen jedes Feldes (oben links im Feld, dort verdecken die Figuren am wenigsten), in der Farbe des Gegenfeldes wie auf einem Holzbrett. */
const labelCache = new Map<string, string>();
export function squareLabels(orientation: 'white' | 'black'): string {
  const hit = labelCache.get(orientation);
  if (hit) return hit;
  let t = '';
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const f = orientation === 'white' ? c : 7 - c;
    const rank = orientation === 'white' ? 8 - r : r + 1;
    const dark = (f + rank - 1) % 2 === 0;
    t += `<text x='${c * 100 + 5}' y='${r * 100 + 22}' fill='${dark ? '%23f6e7cf' : '%237d5233'}'>${'abcdefgh'[f]}${rank}</text>`;
  }
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 800'><g font-family='system-ui,-apple-system,Segoe UI,Roboto,sans-serif' font-weight='700' font-size='21' opacity='0.9'>${t}</g></svg>`;
  const url = `url("data:image/svg+xml,${svg.replace(/</g, '%3C').replace(/>/g, '%3E').replace(/"/g, "'")}")`;
  labelCache.set(orientation, url);
  return url;
}
