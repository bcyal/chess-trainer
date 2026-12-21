import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { lichessToken } from './env';
import { fullFen } from '../src/core/fen';

// fetch sichern: das Stockfish-WASM-Modul ersetzt in Node später globalThis.fetch
const nativeFetch: typeof fetch = globalThis.fetch.bind(globalThis);

export const BUCKETS = [1000, 1200, 1400, 1600, 1800, 2000, 2200];
export const SPEEDS = 'blitz,rapid';
/** [uci, san, weiß, remis, schwarz] */
export type ExMove = [string, string, number, number, number];
export interface ExEntry { total: number; moves: ExMove[]; at: string }

const CACHE = new URL('../data/explorer/cache.json', import.meta.url).pathname;

export class ExplorerClient {
  cache: Record<string, ExEntry> = {};
  private token = lichessToken();
  private last = 0;
  requests = 0;
  constructor() {
    mkdirSync(new URL('../data/explorer/', import.meta.url).pathname, { recursive: true });
    if (existsSync(CACHE)) this.cache = JSON.parse(readFileSync(CACHE, 'utf8'));
  }
  key(fen: string, bucket: number) { return `${fen}|${bucket}`; }
  has(fen: string, bucket: number) { return !!this.cache[this.key(fen, bucket)]; }
  save() { writeFileSync(CACHE, JSON.stringify(this.cache)); }

  async get(fen: string, bucket: number): Promise<ExEntry> {
    const k = this.key(fen, bucket);
    if (this.cache[k]) return this.cache[k];
    for (let attempt = 0; ; attempt++) {
      const wait = this.last + 1100 - Date.now(); // höchstens ~1 Anfrage pro Sekunde
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));
      this.last = Date.now();
      const url = `https://explorer.lichess.org/lichess?variant=standard&speeds=${SPEEDS}&ratings=${bucket}&moves=15&topGames=0&recentGames=0&fen=${encodeURIComponent(fullFen(fen))}`;
      let res: Response;
      try {
        res = await nativeFetch(url, { headers: { Authorization: `Bearer ${this.token}`, Accept: 'application/json' } });
      } catch (e) {
        if (attempt > 4) throw e;
        await new Promise((r) => setTimeout(r, 5000));
        continue;
      }
      this.requests++;
      if (res.status === 429) {
        console.log('  Lichess bittet um eine Pause (429), warte 60 s …');
        await new Promise((r) => setTimeout(r, 60_000));
        continue;
      }
      if (res.status === 401) throw new Error('Lichess lehnt das Token ab (401). Ist es in .env richtig eingetragen?');
      if (!res.ok) {
        if (attempt > 4) throw new Error(`Explorer-Fehler ${res.status}`);
        await new Promise((r) => setTimeout(r, 3000 * (attempt + 1)));
        continue;
      }
      const j: any = await res.json();
      const entry: ExEntry = {
        total: (j.white ?? 0) + (j.draws ?? 0) + (j.black ?? 0),
        moves: (j.moves ?? []).map((m: any) => [m.uci, m.san, m.white, m.draws, m.black] as ExMove),
        at: new Date().toISOString().slice(0, 10),
      };
      this.cache[k] = entry;
      if (this.requests % 10 === 0) this.save();
      return entry;
    }
  }
}
