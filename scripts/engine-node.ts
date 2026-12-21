// Stockfish (WASM) in Node für Build-Skripte: Bewertung und Prüfung der Erklärungen.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

export interface EvalResult { cp: number; mate?: number; best: string; pv: string[]; depth: number }

export class NodeEngine {
  private eng: any;
  private listeners: ((l: string) => void)[] = [];
  private queue: Promise<unknown> = Promise.resolve();
  ready: Promise<void>;
  constructor(flavor = 'single') {
    const init = require('stockfish');
    this.eng = init(flavor, (line: string) => this.listeners.forEach((f) => f(line)));
    this.ready = this.waitFor('uciok', 'uci').then(() => this.waitFor('readyok', 'isready')).then(() => {});
  }
  private waitFor(token: string, cmd: string, collect?: (l: string) => void): Promise<string> {
    return new Promise((res) => {
      const f = (l: string) => {
        collect?.(l);
        if (l.startsWith(token)) { this.listeners = this.listeners.filter((x) => x !== f); res(l); }
      };
      this.listeners.push(f);
      this.eng.processCommand(cmd);
    });
  }
  send(cmd: string) { this.eng.processCommand(cmd); }
  /** Bewertung aus Sicht der Seite am Zug. multipv > 1 liefert mehrere Linien. */
  evaluate(fen: string, depth = 18, multipv = 1, moves: string[] = []): Promise<EvalResult[]> {
    const run = async () => {
      await this.ready;
      this.send(`setoption name MultiPV value ${multipv}`);
      this.send(`position fen ${fen}${moves.length ? ' moves ' + moves.join(' ') : ''}`);
      const lines: Record<number, EvalResult> = {};
      await this.waitFor('bestmove', `go depth ${depth}`, (l) => {
        const m = l.match(/^info .*?depth (\d+) .*?multipv (\d+) score (cp|mate) (-?\d+).*? pv (.+)$/);
        if (m) {
          const v = Number(m[4]);
          lines[Number(m[2])] = {
            depth: Number(m[1]),
            cp: m[3] === 'cp' ? v : (v > 0 ? 100000 - v : -100000 - v),
            mate: m[3] === 'mate' ? v : undefined,
            best: m[5].split(' ')[0],
            pv: m[5].split(' '),
          };
        }
      });
      return Object.keys(lines).sort((a, b) => +a - +b).map((k) => lines[+k]);
    };
    const p = this.queue.then(run);
    this.queue = p.catch(() => {});
    return p;
  }
  quit() { try { this.eng.terminate?.(); } catch {} }
}
