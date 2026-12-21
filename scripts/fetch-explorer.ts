/**
 * Holt einmalig die Lichess-Explorer-Statistik für jede Stellung des Repertoires,
 * in der der Gegner am Zug ist, einzeln für jede Ratingstufe 1000…2200 (Blitz + Rapid).
 * Fortsetzbar: bereits geholte Stellungen liegen in data/explorer/cache.json.
 * Ergebnis: public/data/explorer.json (die App braucht danach weder Internet noch Token).
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { oppPositions, type Repertoire } from '../src/core/repertoire';
import { BUCKETS, SPEEDS, ExplorerClient } from './explorer-client';

const ROOT = new URL('..', import.meta.url).pathname;
const OUT = join(ROOT, 'public/data');
const reps: Repertoire[] = readdirSync(OUT).filter((f) => /^rep-.*\.json$/.test(f)).map((f) => JSON.parse(readFileSync(join(OUT, f), 'utf8')));
if (!reps.length) { console.error('Erst "npm run data" ausführen.'); process.exit(1); }

const fens = new Set<string>();
for (const r of reps) for (const p of oppPositions(r)) fens.add(p.fen);
const client = new ExplorerClient();
const todo: [string, number][] = [];
for (const f of fens) for (const b of BUCKETS) if (!client.has(f, b)) todo.push([f, b]);

console.log(`${fens.size} Stellungen × ${BUCKETS.length} Stufen. Schon vorhanden: ${fens.size * BUCKETS.length - todo.length}, noch zu holen: ${todo.length}`);
if (todo.length) console.log(`Geschätzte Dauer: ca. ${Math.ceil(todo.length * 1.15 / 60)} Minuten. Abbrechen mit Strg+C ist ok, es geht später hier weiter.`);
const t0 = Date.now();
let done = 0;
process.on('SIGINT', () => { client.save(); console.log('\nGespeichert. Später einfach wieder starten.'); process.exit(0); });
for (const [f, b] of todo) {
  await client.get(f, b);
  done++;
  if (done % 20 === 0 || done === todo.length) {
    const rate = (Date.now() - t0) / done;
    const left = Math.round(((todo.length - done) * rate) / 60000);
    console.log(`  ${done}/${todo.length} (${Math.round((done / todo.length) * 100)} %), noch ca. ${left} min`);
  }
}
client.save();

// Kompakte Datei für die App
const positions: Record<string, Record<number, { t: number; m: [string, string, number, number, number][] }>> = {};
for (const f of fens) {
  for (const b of BUCKETS) {
    const e = client.cache[client.key(f, b)];
    if (!e) continue;
    (positions[f] ??= {})[b] = { t: e.total, m: e.moves };
  }
}
writeFileSync(join(OUT, 'explorer.json'), JSON.stringify({ fetchedAt: new Date().toISOString(), speeds: SPEEDS.split(','), buckets: BUCKETS, positions }));
console.log(`Fertig: public/data/explorer.json mit ${Object.keys(positions).length} Stellungen.`);
