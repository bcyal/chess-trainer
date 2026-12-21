import { readFileSync, existsSync } from 'node:fs';
/** Liest das Lichess-Token aus .env (LICHESS_TOKEN oder LIP_TOKEN), ohne es auszugeben. */
export function lichessToken(): string {
  const env: Record<string, string> = {};
  const p = new URL('../.env', import.meta.url).pathname;
  if (existsSync(p)) {
    for (const line of readFileSync(p, 'utf8').split('\n')) {
      const m = line.match(/^\s*([A-Z_]+)\s*=\s*"?([^"\n]*)"?\s*$/);
      if (m) env[m[1]] = m[2].trim();
    }
  }
  const t = process.env.LICHESS_TOKEN || process.env.LIP_TOKEN || env.LICHESS_TOKEN || env.LIP_TOKEN;
  if (!t) {
    console.error('Kein Lichess-Token gefunden. Trage in der Datei .env eine Zeile LICHESS_TOKEN=lip_... ein.');
    process.exit(1);
  }
  return t;
}
