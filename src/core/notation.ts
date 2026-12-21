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
  if (n === 'en') {
    // Erklärungen sind meist mit deutschen Buchstaben geschrieben (Sxe4, Lg5, 0-0) → englisch
    return text.replace(/(^|[\s(.\-–/,;:„"'])([SLTDK])(x?[a-h]?[1-8]?x?[a-h][1-8])/g, (_, pre, p, rest) => pre + DE_TO_EN[p] + rest)
      .replace(/(^|[^\d-])0-0-0(?![\d-])/g, '$1O-O-O')
      .replace(/(^|[^\d-])0-0(?![\d-])/g, '$1O-O');
  }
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

const PIECE_WORD: Record<string, string> = { K: 'König', Q: 'Dame', R: 'Turm', B: 'Läufer', N: 'Springer' };

/**
 * Zug in Worten für Einsteiger, z. B. "Nf3" → "Springer nach f3", "exd4" → "Bauer schlägt auf d4",
 * "O-O" → "kurze Rochade". Erwartet englische SAN (so steht sie intern überall).
 */
export function moveWords(san: string): string {
  const check = san.includes('#') ? ', Schachmatt' : san.includes('+') ? ', mit Schach' : '';
  const s = san.replace(/[+#!?]/g, '');
  if (s.startsWith('O-O-O')) return 'lange Rochade (König nach c, Turm daneben)' + check;
  if (s.startsWith('O-O')) return 'kurze Rochade (König nach g, Turm daneben)' + check;
  const m = s.match(/^([KQRBN])?([a-h]?[1-8]?)(x)?([a-h][1-8])(?:=([QRBN]))?$/);
  if (!m) return san;
  const [, p, , x, to, promo] = m;
  const who = p ? PIECE_WORD[p] : 'Bauer';
  let out = `${who} ${x ? 'schlägt auf' : 'nach'} ${to}`;
  if (promo) out += `, wird zur ${PIECE_WORD[promo]}`;
  return out + check;
}

/** Wer zieht in welchem Zug: "Schwarz, 6. Zug" */
export function moveWho(ply: number): string {
  return `${ply % 2 === 0 ? 'Weiß' : 'Schwarz'}, ${Math.floor(ply / 2) + 1}. Zug`;
}
