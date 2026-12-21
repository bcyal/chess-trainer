/** Stockfish 19 (lite, single-threaded, WASM) im Web Worker. Braucht keine COOP/COEP-Header. */
export interface EngineLine { cp: number; mate?: number; pv: string[]; depth: number }

type Job = { cmd: string[]; done: (lines: string[]) => void; until: RegExp };

class Engine {
  private w: Worker | null = null;
  private queue: Job[] = [];
  private cur: Job | null = null;
  private buf: string[] = [];
  private ready: Promise<void> | null = null;

  private boot(): Promise<void> {
    if (this.ready) return this.ready;
    this.ready = new Promise((res, rej) => {
      try {
        this.w = new Worker(`${import.meta.env.BASE_URL}engine/stockfish-19-lite-single.js`);
      } catch (e) { rej(e); return; }
      this.w.onmessage = (e) => this.onLine(String(e.data));
      this.w.onerror = (e) => rej(e);
      this.run({ cmd: ['uci'], until: /^uciok/, done: () => {} });
      this.run({ cmd: ['isready'], until: /^readyok/, done: () => res() });
    });
    return this.ready;
  }

  private onLine(l: string) {
    if (!this.cur) return;
    this.buf.push(l);
    if (this.cur.until.test(l)) {
      const j = this.cur;
      const out = this.buf;
      this.cur = null; this.buf = [];
      j.done(out);
      this.next();
    }
  }
  private next() {
    if (this.cur || !this.queue.length || !this.w) return;
    this.cur = this.queue.shift()!;
    for (const c of this.cur.cmd) this.w.postMessage(c);
  }
  private run(j: Job) { this.queue.push(j); this.next(); }

  async analyse(fen: string, opts: { depth?: number; movetime?: number; multipv?: number } = {}): Promise<{ best: string; lines: EngineLine[] }> {
    await this.boot();
    return new Promise((res) => {
      const go = opts.movetime ? `go movetime ${opts.movetime}` : `go depth ${opts.depth ?? 14}`;
      this.run({
        cmd: ['setoption name UCI_LimitStrength value false', 'setoption name Skill Level value 20', `setoption name MultiPV value ${opts.multipv ?? 1}`, `position fen ${fen}`, go],
        until: /^bestmove/,
        done: (out) => res(parse(out)),
      });
    });
  }

  /** Abgeschwächter Gegner: unter 1320 über Skill Level, darüber über UCI_Elo. */
  async play(fen: string, rating: number): Promise<string> {
    await this.boot();
    const cmds = rating >= 1320
      ? ['setoption name Skill Level value 20', 'setoption name UCI_LimitStrength value true', `setoption name UCI_Elo value ${Math.min(3190, Math.round(rating))}`]
      : ['setoption name UCI_LimitStrength value false', `setoption name Skill Level value ${Math.max(0, Math.round((rating - 800) / 130))}`];
    return new Promise((res) => {
      this.run({
        cmd: [...cmds, 'setoption name MultiPV value 1', `position fen ${fen}`, `go movetime ${rating < 1400 ? 300 : 600}`],
        until: /^bestmove/,
        done: (out) => res(parse(out).best),
      });
    });
  }
}

function parse(out: string[]): { best: string; lines: EngineLine[] } {
  const lines: Record<number, EngineLine> = {};
  let best = '';
  for (const l of out) {
    const m = l.match(/^info .*?depth (\d+) .*?(?:multipv (\d+) )?.*?score (cp|mate) (-?\d+).*? pv (.+)$/);
    if (m) {
      const v = Number(m[4]);
      lines[Number(m[2] ?? 1)] = {
        depth: Number(m[1]),
        cp: m[3] === 'cp' ? v : v > 0 ? 100000 - v : -100000 - v,
        mate: m[3] === 'mate' ? v : undefined,
        pv: m[5].trim().split(' '),
      };
    }
    const b = l.match(/^bestmove (\S+)/);
    if (b) best = b[1];
  }
  return { best, lines: Object.keys(lines).sort((a, b) => +a - +b).map((k) => lines[+k]) };
}

export const engine = new Engine();
