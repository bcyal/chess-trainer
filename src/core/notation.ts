export type Notation = 'de' | 'en';

const EN_TO_DE: Record<string, string> = { N: 'S', B: 'L', R: 'T', Q: 'D', K: 'K' };
const DE_TO_EN: Record<string, string> = { S: 'N', L: 'B', T: 'R', D: 'Q', K: 'K' };

/** SAN in deutsche Notation (K D T L S) umwandeln. Rochade bleibt 0-0. */
export function sanToDe(san: string): string {
  return san
    .replace(/^[NBRQK]/, (p) => EN_TO_DE[p])
    .replace(/=([NBRQ])/, (_, p) => '=' + EN_TO_DE[p])
    .replace(/O-O-O/, '0-0-0')
    .replace(/O-O/, '0-0');
}

export function sanFromDe(san: string): string {
  return san
    .replace(/^[SLTDK]/, (p) => DE_TO_EN[p])
    .replace(/=([SLTD])/, (_, p) => '=' + DE_TO_EN[p])
    .replace(/0-0-0/, 'O-O-O')
    .replace(/0-0/, 'O-O');
}

export function showSan(san: string, n: Notation): string {
  return n === 'de' ? sanToDe(san) : san;
}

/** Figurenbuchstaben in Fließtext ersetzen, z. B. "...Nc6" → "...Sc6". */
export function textToNotation(text: string, n: Notation): string {
  if (n === 'en') return text;
  return text.replace(/(^|[\s(.\-–/,;:„"'])([NBRQK])(x?[a-h]?[1-8]?x?[a-h][1-8])/g, (_, pre, p, rest) => pre + EN_TO_DE[p] + rest)
    .replace(/\bO-O-O\b/g, '0-0-0')
    .replace(/\bO-O\b/g, '0-0');
}

/** Zugliste "1. d4 Nf6 2. c4" für die Anzeige. */
export function formatLine(sans: string[], n: Notation, startPly = 0): string {
  const out: string[] = [];
  sans.forEach((s, i) => {
    const ply = startPly + i;
    const no = Math.floor(ply / 2) + 1;
    if (ply % 2 === 0) out.push(`${no}.${showSan(s, n)}`);
    else out.push(i === 0 ? `${no}...${showSan(s, n)}` : showSan(s, n));
  });
  return out.join(' ');
}
