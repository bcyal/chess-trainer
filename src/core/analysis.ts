import { Chess, type Square } from 'chess.js';
import { fullFen } from './fen';
import type { Mistake, RepPosition } from './repertoire';

export const VALUE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const NAMES: Record<string, string> = { p: 'Bauer', n: 'Springer', b: 'Läufer', r: 'Turm', q: 'Dame', k: 'König' };

/** Bekannte Fehlervariante aus dem PGN? */
export function knownMistake(pos: RepPosition | undefined, uci: string): Mistake | undefined {
  return pos?.mistakes.find((m) => m.uci === uci);
}

/**
 * Einfache Regelprüfung nach meinem Zug (ohne Engine):
 *  - Figur hängt (angegriffen und nicht gedeckt, oder von einer schwächeren Figur angegriffen)
 *  - Zentrum aufgegeben (Bauer aus dem Zentrum tauscht ab / Spannung gelöst)
 *  - Königsstellung geschwächt (Bauernzug vor dem rochierten König, König zieht ohne Rochade, Läufer g7 verlässt die Diagonale)
 */
export function ruleHints(fenBefore: string, uci: string): string[] {
  const c = new Chess(fullFen(fenBefore));
  const me = c.turn();
  const opp = me === 'w' ? 'b' : 'w';
  const mv = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] as any });
  const hints: string[] = [];

  // 1) Hängende Figuren
  for (const row of c.board()) for (const p of row) {
    if (!p || p.color !== me || p.type === 'k') continue;
    const att = c.attackers(p.square as Square, opp);
    if (!att.length) continue;
    const def = c.attackers(p.square as Square, me);
    const minAtt = Math.min(...att.map((s) => VALUE[c.get(s)!.type]));
    if (!def.length || minAtt < VALUE[p.type]) {
      hints.push(`Dein ${NAMES[p.type]} auf ${p.square} ist nicht ausreichend gedeckt.`);
    }
  }
  // 2) Zentrum
  const centerFrom = ['e5', 'd6', 'c5', 'e4', 'd5', 'd4', 'e6', 'f5'];
  if (mv.piece === 'p' && mv.captured && centerFrom.includes(mv.from)) {
    hints.push('Du löst die Spannung im Zentrum: Weiß schlägt zurück und bekommt oft freies Spiel.');
  }
  // 3) Königsstellung
  const king = c.board().flat().find((p) => p && p.type === 'k' && p.color === me);
  const castledShort = king && (me === 'b' ? ['g8', 'h8'] : ['g1', 'h1']).includes(king.square);
  if (castledShort && mv.piece === 'p' && ['g', 'h'].includes(mv.from[0])) {
    hints.push('Der Bauernzug vor deinem rochierten König schwächt die Felder um ihn herum.');
  }
  if (mv.piece === 'k' && !mv.isKingsideCastle() && !mv.isQueensideCastle()) {
    hints.push('Der König zieht und du verlierst das Rochaderecht.');
  }
  if (mv.piece === 'b' && mv.from === (me === 'b' ? 'g7' : 'g2')) {
    hints.push('Dein Fianchetto-Läufer verlässt die lange Diagonale, der König wird verwundbarer.');
  }
  return [...new Set(hints)].slice(0, 3);
}

/** Eigene Figuren (Seite am Zug), die gerade angegriffen und nicht ausreichend gedeckt sind. */
export function threats(fen: string): string[] {
  const c = new Chess(fullFen(fen));
  const me = c.turn();
  const opp = me === 'w' ? 'b' : 'w';
  const out: string[] = [];
  for (const row of c.board()) for (const p of row) {
    if (!p || p.color !== me || p.type === 'k') continue;
    const att = c.attackers(p.square as Square, opp);
    if (!att.length) continue;
    const def = c.attackers(p.square as Square, me);
    const minAtt = Math.min(...att.map((s) => VALUE[c.get(s)!.type]));
    if (!def.length || minAtt < VALUE[p.type]) out.push(`Dein ${NAMES[p.type]} auf ${p.square} ist angegriffen.`);
  }
  if (c.inCheck()) out.unshift('Du stehst im Schach.');
  return out.slice(0, 2);
}

/** Bewertungstext in Bauern aus Sicht von Schwarz/Weiß. */
export function evalText(cp: number, mate?: number): string {
  if (mate !== undefined) return mate > 0 ? `Matt in ${mate}` : `wird matt in ${-mate}`;
  const v = Math.abs(cp) < 5 ? 0 : cp / 100;
  return (v > 0 ? '+' : '') + v.toFixed(1);
}

/** Bewertung (aus meiner Sicht) als Satz. */
export function lossVerdict(lossCp: number): { level: 'ok' | 'inaccuracy' | 'mistake' | 'blunder'; text: string } {
  if (lossCp < 30) return { level: 'ok', text: 'Laut Computer ist dein Zug fast gleich gut. Merk dir trotzdem den Repertoire-Zug, damit deine Pläne passen.' };
  if (lossCp < 80) return { level: 'inaccuracy', text: 'Eine Ungenauigkeit: Dein Zug ist etwas schlechter als der Repertoire-Zug.' };
  if (lossCp < 200) return { level: 'mistake', text: 'Ein Fehler: Weiß bekommt einen deutlichen Vorteil.' };
  return { level: 'blunder', text: 'Ein grober Fehler: Das kostet Material oder die Partie.' };
}
