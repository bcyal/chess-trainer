/** Zug in Plantexten (deutsche oder englische Figurenbuchstaben). */
const MV = String.raw`(?:[KDTLSNBRQ]?[a-h]?[1-8]?x?[a-h][1-8](?:=[DTLSQRBN])?[+#]?|0-0(?:-0)?|O-O(?:-O)?)`;
const AUF = new RegExp(String.raw`\bAuf (${MV}(?:,? oder ${MV})*) `, 'g');
const GEGEN = new RegExp(String.raw`\bGegen (${MV}(?:,? oder ${MV})*) (?=\.\.\.)`, 'g');

/**
 * Plan in einzelne, leicht lesbare Punkte zerlegen.
 * „Auf d5 spielst du …“ → „Spielt Weiß d5, spielst du …“; „Gegen e3 ...c5“ → „Gegen e3: ...c5“.
 */
export function planItems(plan: string): string[] {
  const p = plan
    .replace(/z\. B\./g, 'z.\u00a0B.').replace(/d\. h\./g, 'd.\u00a0h.')
    .replace(AUF, 'Spielt Weiß $1, ')
    .replace(GEGEN, 'Gegen $1: ');
  return p.split(/(?<=[^.\s][.!)])[ \n]+(?=[A-ZÄÖÜ]|\.\.\.)/).map((x) => x.trim()).filter(Boolean)
    .map((x) => x.replace(/^\((.*)\)$/, '$1'))
    // nur Züge ohne Verb („...c5 und ...Sc6.“) → „Spiel ...c5 und ...Sc6.“
    .map((x) => (/^\.\.\.[^\s.:]+(?:(?:,| und| oder| dann| nebst)\s+\.\.\.[^\s.:]+)*[.:]/.test(x) ? `Spiel ${x}` : x));
}
