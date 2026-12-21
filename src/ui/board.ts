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
  private wrap: HTMLElement;

  constructor(el: HTMLElement, opts: { orientation?: 'white' | 'black'; viewOnly?: boolean; coordinates?: boolean } = {}) {
    this.wrap = el;
    this.cg = Chessground(el, {
      orientation: opts.orientation ?? 'black',
      viewOnly: opts.viewOnly ?? false,
      coordinates: opts.coordinates ?? true,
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
  }

  get fen() { return this.chess.fen(); }

  /** Stellung setzen (ohne Animation, ohne Ton). */
  set(fen: string, lastMove?: [string, string]) {
    this.chess.load(fullFen(fen));
    this.cg.set({
      fen: this.chess.fen().split(' ')[0],
      turnColor: this.chess.turn() === 'w' ? 'white' : 'black',
      lastMove: lastMove as Key[] | undefined,
      check: this.chess.inCheck(),
      movable: { dests: new Map(), color: undefined },
    });
    this.arrows([]);
  }

  /** Zug auf dem Brett ausführen (Gegner oder vorgespielt), mit Animation und Holzklang. */
  play(san: string): Move {
    const m = this.chess.move(san);
    this.cg.move(m.from as Key, m.to as Key);
    this.syncAfter(m);
    this.sfx(m);
    return m;
  }

  /** Den Menschen ziehen lassen. Gibt den Zug zurück, sobald er gemacht wurde. */
  waitForMove(): Promise<Move> {
    const color = this.chess.turn() === 'w' ? 'white' : 'black';
    const dests = new Map<Key, Key[]>();
    for (const m of this.chess.moves({ verbose: true })) {
      const k = m.from as Key;
      dests.set(k, [...(dests.get(k) ?? []), m.to as Key]);
    }
    this.cg.set({ turnColor: color, movable: { color, dests } });
    this.wrap.dataset.waiting = '1'; // für Tests: das Brett wartet auf einen Zug
    return new Promise((res) => { this.onUserMove = res; });
  }

  stopWaiting() {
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
  }

  private sfx(m: Move) {
    if (this.chess.inCheck()) sound.check();
    else if (m.captured) sound.capture();
    else sound.move();
  }

  /** Letzten Zug zurücknehmen (z. B. falscher Zug wird zurückgenommen). */
  undo() {
    const m = this.chess.undo();
    if (!m) return;
    this.cg.set({ fen: this.chess.fen().split(' ')[0], turnColor: this.chess.turn() === 'w' ? 'white' : 'black', check: this.chess.inCheck() });
    const hist = this.chess.history({ verbose: true });
    const last = hist[hist.length - 1];
    this.cg.set({ lastMove: last ? [last.from as Key, last.to as Key] : undefined });
  }

  arrows(a: Arrow[], marks: { sq: string; brush: Arrow['brush'] }[] = []) {
    const shapes: DrawShape[] = [
      ...a.map((x) => ({ orig: x.from as Key, dest: x.to as Key, brush: x.brush })),
      ...marks.map((m) => ({ orig: m.sq as Key, brush: m.brush })),
    ];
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

export function uciToArrow(uci: string, brush: Arrow['brush']): Arrow {
  return { from: uci.slice(0, 2), to: uci.slice(2, 4), brush };
}
