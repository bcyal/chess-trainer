import { Chess } from 'chess.js';
import { fullFen } from './fen';
import { parseMoveList } from './pgn';

export interface Structure {
  id: string;
  name: string;
  rule: string; // ein Satz: was ist jetzt zu tun?
  points: string[];
  exampleLine: string; // Beispiel-Zugfolge aus dem Repertoire
  tag: string;
}

/** Sechs typische Bauernstrukturen im Königsinder mit Plan-Karten. */
export const STRUCTURES: Structure[] = [
  {
    id: 'closed', name: 'Geschlossenes Zentrum (d5 gegen e5)', tag: 'f5Hebel',
    rule: 'Angriff am Königsflügel mit ...f5, ...f4 und ...g5-g4. Weiß greift am Damenflügel an, wer schneller ist, gewinnt.',
    points: [
      'Der Springer geht nach e7 und g6 (oder d7 und f6), damit der f-Bauer frei ist.',
      'Nach ...f5 und ...f4 folgt der Bauernsturm ...g5, ...h5 und ...g4 gegen den weißen König.',
      'Den Damenflügel nur bremsen (...a5, ...c6), nicht verteidigen bis zum letzten Bauern.',
      'Der Läufer g7 wirkt jetzt wenig. Er wird nach ...f4 und ...g5 manchmal über h6 aktiv.',
    ],
    exampleLine: '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. Ne1 Nd7 10. Be3 f5 11. f3 f4 12. Bf2 g5',
  },
  {
    id: 'benoni', name: 'Benoni-Struktur (c5 gegen d5)', tag: 'Benoni',
    rule: 'Druck auf e4 über die e-Linie, Gegenspiel am Damenflügel mit ...a6 und ...b5; immer auf e4-e5 achten.',
    points: [
      'Der Turm gehört nach e8 und drückt auf e4.',
      '...a6 und ...b5 bringen den Damenflügel-Mehrbauern in Bewegung.',
      'Ein Springer auf e5 oder c5 ist stark, weil ihn dort kein weißer Bauer vertreiben kann.',
      'Der Läufer g7 ist hier dein bester Spieler: nicht tauschen.',
    ],
    exampleLine: '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f4 O-O 6. Nf3 c5 7. d5 e6 8. Be2 exd5 9. cxd5 Re8',
  },
  {
    id: 'openD', name: 'Offene d-Linie nach Damentausch', tag: 'Endspiel',
    rule: 'Ruhig spielen: Das Feld d4 ist das Ziel für deinen Springer, die d-Linie wird mit Türmen geteilt.',
    points: [
      'Der Turm geht von d8 weg (meist nach e8), damit Läuferfesselungen ins Leere gehen.',
      'Springer über a6-c5 oder c6-d4; auf d4 steht er perfekt.',
      'Der König ist im Endspiel eine starke Figur: ...Kf8-e7 ist oft gut.',
      'Mit ...f6 oder ...h6 und ...Bf8 wird der Läufer wieder aktiv.',
    ],
    exampleLine: '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. dxe5 dxe5 8. Qxd8 Rxd8 9. Bg5 Re8',
  },
  {
    id: 'saemisch', name: 'Sämisch (f3 und lange Rochade)', tag: 'Damenflügel',
    rule: 'Wenn Weiß lang rochiert: sofort Gegenangriff am Damenflügel mit ...a6, ...Rb8 und ...b5.',
    points: [
      'Weiß will Bh6, den Läufertausch und den Angriff mit h4-h5. Jedes Tempo zählt.',
      '...b5 öffnet die b-Linie gegen den weißen König.',
      'Gegen den Läufertausch hilft manchmal ...e5 und ...exd4, dann fehlt Weiß die Diagonale.',
      'Nicht passiv werden; ein langsamer Plan verliert gegen h4-h5.',
    ],
    exampleLine: '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f3 O-O 6. Be3 Nc6 7. Nge2 a6 8. Qd2 Rb8',
  },
  {
    id: 'fianchetto', name: 'Fianchetto-Zentrum (Bg2 gegen Bg7)', tag: 'Zentrum',
    rule: 'Erst ...Nbd7, dann ...e5; später ...exd4 und Druck auf e4 mit ...Re8.',
    points: [
      'Der Läufer g2 macht Angriffe am Damenflügel schwer, daher sind ...c6 und ...a5 nützlich.',
      'Nach ...exd4 Nxd4 drücken Re8 und Nc5 auf e4.',
      'Ein frühes ...e5 ohne Deckung kostet nach dxe5 dxe5 Nxe5 einen Bauern.',
      'Geduld: Die Stellung ist ruhiger als der klassische Königsinder.',
    ],
    exampleLine: '1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. g3 O-O 5. Bg2 d6 6. O-O Nbd7 7. Nc3 e5 8. e4 c6',
  },
  {
    id: 'london', name: 'London-Aufbau (Bf4, e3, c3)', tag: 'DruckB2',
    rule: 'Mit ...c5 und ...Qb6 den Bauern b2 angreifen. Der Läufer f4 fehlt am Damenflügel.',
    points: [
      '...c5 greift d4 an; ...Qb6 zielt auf b2.',
      '...Nc6 und ...Bf5 oder ...Be6 entwickeln schnell.',
      'Gegen h3 und Bh2 hilft ...Nh5 nicht mehr. Spiele lieber im Zentrum.',
      'Nach ...cxd4 exd4 ist die c-Linie halboffen und gehört dir.',
    ],
    exampleLine: '1. d4 Nf6 2. Nf3 g6 3. Bf4 Bg7 4. e3 d6 5. h3 O-O 6. Be2 c5 7. c3 Qb6',
  },
];

export const GENERAL_RULE = 'Allgemeine Königsinder-Regel: erst entwickeln und rochieren, dann ...e5 oder ...c5 gegen das Zentrum.';

/** Bauernstruktur der Stellung erkennen (für Hinweise außerhalb der Theorie). */
export function detectStructure(fen: string): Structure | undefined {
  const c = new Chess(fullFen(fen));
  const at = (sq: string) => c.get(sq as any);
  const is = (sq: string, color: 'w' | 'b', type: string) => { const p = at(sq); return !!p && p.color === color && p.type === type; };
  const board = c.board().flat().filter(Boolean) as { type: string; color: string; square: string }[];
  const queens = board.filter((p) => p.type === 'q').length;
  const dPawns = board.filter((p) => p.type === 'p' && p.square[0] === 'd').length;
  const by = (id: string) => STRUCTURES.find((s) => s.id === id);

  if (queens === 0 && dPawns === 0) return by('openD');
  if (is('d5', 'w', 'p') && is('c5', 'b', 'p') && !is('e5', 'b', 'p')) return by('benoni');
  if (is('d5', 'w', 'p') && is('e5', 'b', 'p')) return by('closed');
  if (is('f3', 'w', 'p') && is('e4', 'w', 'p')) return by('saemisch');
  if (is('f4', 'w', 'b') && is('e3', 'w', 'p') && !is('e4', 'w', 'p')) return by('london');
  if (is('g3', 'w', 'p') && is('g2', 'w', 'b')) return by('fianchetto');
  return undefined;
}

export function exampleFen(s: Structure): string {
  const c = new Chess();
  for (const m of parseMoveList(s.exampleLine)) c.move(m);
  return c.fen();
}
