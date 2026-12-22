import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { normFen, START_FEN } from '../src/core/fen';
import { parsePgn, parseMoveList } from '../src/core/pgn';
import { repertoireFromPgn, myPositions, oppPositions, addLine, parseComment } from '../src/core/repertoire';
import { sanToDe, sanFromDe, textToNotation, formatLine } from '../src/core/notation';
import { autoGrade, newCardState, rate, introduce, isDue, Rating, State, cardId, type CardState } from '../src/core/scheduler';
import { planReview, nextLearnLine, cardIndices, expectedMoves } from '../src/core/session';
import { pickOpponentMove, weightedIndex } from '../src/core/opponent';
import { movesFor, bucketFor, type ExplorerData } from '../src/core/explorer';
import { coverage, gameCoverage } from '../src/core/coverage';
import { STRUCTURES, detectStructure, exampleFen } from '../src/core/structures';
import { applyGrowth, chesscomToLichess } from '../src/core/rating';
import { mergeData, type ExportFile } from '../src/core/sync';
import { ruleHints, knownMistake, lossVerdict, threats } from '../src/core/analysis';
import { streak } from '../src/core/stats';

const PGN = readFileSync(new URL('../data/repertoires/kid-black.pgn', import.meta.url), 'utf8');
const rep = () => repertoireFromPgn(PGN, { id: 'kid-black' });

/** Hilfsfunktion: Zugliste → normalisierte FEN */
function fenAfter(moves: string): string {
  const c = new Chess();
  for (const m of parseMoveList(moves)) c.move(m);
  return normFen(c.fen());
}

describe('FEN', () => {
  it('entfernt Zugzähler', () => {
    expect(normFen(START_FEN)).toBe('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -');
  });
  it('behält en passant nur, wenn ein Schlag möglich ist', () => {
    expect(normFen('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1').split(' ')[3]).toBe('-');
    expect(normFen('rnbqkbnr/ppp1pppp/8/8/3pP3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 3').split(' ')[3]).toBe('e3');
  });
  it('erkennt Zugumstellungen als gleiche Stellung', () => {
    expect(fenAfter('1. c4 Nf6 2. Nc3 g6 3. e4 d6 4. d4 Bg7')).toBe(fenAfter('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6'));
  });
});

describe('PGN-Parser', () => {
  it('liest Varianten, Kommentare und NAGs', () => {
    const t = parsePgn('1. e4 {Weiß will: Zentrum} e5 (1... c5? {Fehler: x} 2. Nf3) 2. Nf3 $1 *');
    expect(t.children[0].san).toBe('e4');
    expect(t.children[0].comment).toBe('Weiß will: Zentrum');
    const replies = t.children[0].children.map((c) => c.san);
    expect(replies).toEqual(['e5', 'c5']);
    expect(t.children[0].children[1].nags).toContain(2);
    expect(t.children[0].children[0].children[0].nags).toContain(1);
  });
  it('führt mehrere Partien mit gleichem Anfang zusammen', () => {
    const t = parsePgn('[Event "a"]\n1. d4 Nf6 2. c4 *\n\n[Event "b"]\n1. d4 Nf6 2. Nf3 *');
    expect(t.children.length).toBe(1);
    expect(t.children[0].children[0].children.map((c) => c.san)).toEqual(['c4', 'Nf3']);
  });
  it('liest Kommentar-Teile: Warum, Mehr, Plan, Stichworte', () => {
    const e = parseComment('Warum: kurz. Mehr: lang. #f5Hebel #Königsangriff Plan: weiter so', 'me')!;
    expect(e).toMatchObject({ kind: 'why', short: 'kurz.', long: 'lang.', plan: 'weiter so', tags: ['f5Hebel', 'Königsangriff'] });
  });
});

describe('KID-Repertoire', () => {
  const r = rep();
  it('ist Schwarz und hat alle 18 Startlinien (+ Zugumstellung)', () => {
    expect(r.color).toBe('b');
    expect(r.lines.length).toBeGreaterThanOrEqual(18);
    const ids = r.lines.map((l) => l.id);
    expect(ids.some((id) => id.endsWith('Bf2 g5'))).toBe(true);
    expect(ids.some((id) => id.startsWith('Nf3 Nf6 g3'))).toBe(true);
  });
  it('jeder Zug (meiner und der von Weiß) hat eine Erklärung', () => {
    const missing: string[] = [];
    for (const p of Object.values(r.positions)) for (const m of p.moves) if (!m.expl?.short) missing.push(`${p.fen} ${m.san}`);
    expect(missing).toEqual([]);
  });
  it('meine Züge haben "Warum" mit Plan-Stichwort, Gegnerzüge "Weiß will"', () => {
    for (const p of Object.values(r.positions)) for (const m of p.moves) {
      if (m.by === 'me') { expect(m.expl!.kind).toBe('why'); expect(m.expl!.tags.length).toBeGreaterThan(0); }
      else expect(m.expl!.kind).toBe('threat');
    }
  });
  it('hat Fehlervarianten mit Widerlegung, die nicht als Repertoire-Züge zählen', () => {
    const mistakes = Object.values(r.positions).flatMap((p) => p.mistakes);
    expect(mistakes.length).toBeGreaterThanOrEqual(15);
    for (const m of mistakes) { expect(m.expl?.short).toBeTruthy(); expect(m.refutation.length).toBeGreaterThan(0); }
    const pos = r.positions[fenAfter('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4')];
    expect(pos.moves.map((m) => m.san)).toEqual(['d6']);
    expect(knownMistake(pos, 'f6e4')?.san).toBe('Nxe4');
  });
  it('jede Linie endet mit einer Plan-Notiz', () => {
    for (const l of r.lines) {
      const end = l.fens[l.fens.length - 1];
      const prevFen = l.fens[l.fens.length - 2];
      const lastMove = r.positions[prevFen].moves.find((m) => m.san === l.sans[l.sans.length - 1]);
      expect(r.positions[end].plan ?? lastMove?.expl?.plan, l.id).toBeTruthy();
    }
  });
  it('Zugumstellungen: Englisch landet im Hauptsystem (eine Karte)', () => {
    const f = fenAfter('1. c4 Nf6 2. Nc3 g6 3. e4 d6 4. d4 Bg7');
    expect(r.positions[f].moves.length).toBeGreaterThanOrEqual(5); // 5.Nf3, 5.f3, 5.f4, 5.Be2, 5.h3
    const cards = myPositions(r).map((p) => p.fen);
    expect(new Set(cards).size).toBe(cards.length);
  });
  it('Karten = Stellungen mit Schwarz am Zug', () => {
    for (const p of myPositions(r)) expect(p.fen.split(' ')[1]).toBe('b');
    for (const p of oppPositions(r)) expect(p.fen.split(' ')[1]).toBe('w');
  });
  it('addLine erweitert das Repertoire', () => {
    const r2 = rep();
    const before = r2.lines.length;
    addLine(r2, parseMoveList('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Bd3 O-O'), { 9: 'Warum: Test #Test' });
    expect(r2.lines.length).toBe(before + 1);
    expect(expectedMoves(r2, fenAfter('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Bd3'))).toEqual(['O-O']);
  });
});

describe('Notation', () => {
  it('übersetzt SAN nach Deutsch und zurück', () => {
    expect(sanToDe('Nf3')).toBe('Sf3');
    expect(sanToDe('Bxf6')).toBe('Lxf6');
    expect(sanToDe('Qxd8+')).toBe('Dxd8+');
    expect(sanToDe('Rb8')).toBe('Tb8');
    expect(sanToDe('e8=Q')).toBe('e8=D');
    expect(sanToDe('O-O')).toBe('0-0');
    expect(sanFromDe('Sf3')).toBe('Nf3');
  });
  it('übersetzt Züge im Fließtext', () => {
    expect(textToNotation('Nach 9.Bxh5 gxh5 10.Qxh5 und ...Nc6', 'de')).toBe('Nach 9.Lxh5 gxh5 10.Dxh5 und ...Sc6');
    expect(textToNotation('KID und Königsflügel', 'de')).toBe('KID und Königsflügel');
  });
  it('formatiert Zuglisten', () => {
    expect(formatLine(['d4', 'Nf6', 'c4'], 'de')).toBe('1.d4 Sf6 2.c4');
    expect(formatLine(['Nf6'], 'en', 1)).toBe('1...Nf6');
  });
});

describe('Spaced Repetition', () => {
  it('bewertet automatisch nach Zeit und Korrektheit', () => {
    expect(autoGrade(false, 500, 5)).toBe(Rating.Again);
    expect(autoGrade(true, 9000, 0)).toBe(Rating.Hard);
    expect(autoGrade(true, 4000, 0)).toBe(Rating.Good);
    expect(autoGrade(true, 1500, 1)).toBe(Rating.Good);
    expect(autoGrade(true, 1500, 2)).toBe(Rating.Easy);
  });
  it('nach dem Lernen: Wiederholung am nächsten Morgen; Again bald wieder', () => {
    const now = new Date('2026-12-21T10:00:00');
    let s = introduce(newCardState('r', 'fen', now), true, now);
    expect(isDue(s, now)).toBe(false);
    expect(isDue(s, new Date('2026-12-22T03:59:00'))).toBe(false);
    expect(isDue(s, new Date('2026-12-22T04:00:00'))).toBe(true);
    const next = new Date('2026-12-22T08:00:00');
    s = rate(s, Rating.Good, next);
    expect(s.fsrs.state).toBe(State.Review);
    expect(new Date(s.fsrs.due).getTime() - next.getTime()).toBeGreaterThan(20 * 3600000);
    const s2 = rate(s, Rating.Again, next);
    expect(s2.fsrs.lapses).toBe(1);
    expect(s2.okStreak).toBe(0);
    expect(new Date(s2.fsrs.due).getTime() - next.getTime()).toBeLessThanOrEqual(10 * 60000);
    const wrong = introduce(newCardState('r', 'f2', now), false, now);
    expect(new Date(wrong.fsrs.due).getTime() - now.getTime()).toBeLessThanOrEqual(10 * 60000);
  });
});

describe('Sessions', () => {
  const r = rep();
  it('Lernen: erste Linie mit neuen Karten', () => {
    const n = nextLearnLine(r, new Map())!;
    expect(n.line.sans[0]).toBe('d4');
    expect(n.newIdx[0]).toBe(1);
  });
  it('Lernen: mit Gewichtung zuerst die häufigste Linie', () => {
    const n = nextLearnLine(r, new Map(), new Set(), (l) => (l.sans[0] === 'e4' ? 2 : 1))!;
    expect(n.line.sans[0]).toBe('e4');
  });
  it('Review: deckt alle fälligen Karten mit wenigen Linien ab', () => {
    const due = new Set(myPositions(r).map((p) => cardId(r.id, p.fen)));
    const plan = planReview(r, due);
    const covered = new Set<string>();
    for (const p of plan) for (const i of cardIndices(r, p.line)) if (i <= p.stopAt) covered.add(cardId(r.id, p.line.fens[i]));
    for (const id of due) expect(covered.has(id)).toBe(true);
    expect(plan.length).toBeLessThanOrEqual(r.lines.length);
  });
  it('Review: einzelne fällige Karte → Linie stoppt dort', () => {
    const f = fenAfter('1. d4 Nf6 2. Bg5');
    const plan = planReview(r, new Set([cardId(r.id, f)]));
    expect(plan.length).toBe(1);
    expect(plan[0].line.fens[plan[0].stopAt]).toBe(f);
  });
});

const fakeExplorer = (fen: string, b: Record<number, [string, string, number][]>): ExplorerData => ({
  fetchedAt: 'x', speeds: [], buckets: [],
  positions: { [fen]: Object.fromEntries(Object.entries(b).map(([k, ms]) => [k, { t: ms.reduce((a, m) => a + m[2], 0), m: ms.map(([u, s, g]) => [u, s, g, 0, 0]) }])) },
});

describe('Gegner nach Rating', () => {
  const r = rep();
  const root = r.rootFen;
  const ex = fakeExplorer(root, { 1200: [['e2e4', 'e4', 600], ['d2d4', 'd4', 250], ['g1f3', 'Nf3', 145], ['a2a3', 'a3', 5]] });
  it('Stufe aus Wertungszahl', () => {
    expect(bucketFor(1200)).toBe(1200);
    expect(bucketFor(1399)).toBe(1200);
    expect(bucketFor(800)).toBe(1000);
    expect(bucketFor(2600)).toBe(2200);
  });
  it('realistisch: wählt ungefähr nach Häufigkeit, Züge < 1 % fallen weg', () => {
    const counts: Record<string, number> = {};
    let seed = 1;
    const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 4000; i++) {
      const c = pickOpponentMove(root, r, ex, 1200, 'realistic', undefined, rng)!;
      counts[c.san] = (counts[c.san] ?? 0) + 1;
    }
    expect(counts.a3).toBeUndefined();
    expect(counts.e4 / 4000).toBeGreaterThan(0.55);
    expect(counts.e4 / 4000).toBeLessThan(0.65);
    expect(counts.Nf3 / 4000).toBeGreaterThan(0.11);
  });
  it('breit: alle Züge ab 1 % gleich oft', () => {
    const counts: Record<string, number> = {};
    for (let i = 0; i < 3000; i++) { const c = pickOpponentMove(root, r, ex, 1200, 'broad')!; counts[c.san] = (counts[c.san] ?? 0) + 1; }
    expect(counts.Nf3 / 3000).toBeGreaterThan(0.28);
  });
  it('Schwachstellen: bevorzugt Stellungen mit Fehlern', () => {
    const fD4 = fenAfter('1. d4');
    const counts: Record<string, number> = {};
    for (let i = 0; i < 3000; i++) {
      const c = pickOpponentMove(root, r, ex, 1200, 'weak', (f) => (f === fD4 ? 0.9 : 0))!;
      counts[c.san] = (counts[c.san] ?? 0) + 1;
    }
    expect(counts.d4).toBeGreaterThan(counts.e4);
  });
  it('wenige Partien: Nachbarstufen werden dazugenommen', () => {
    const e2 = fakeExplorer(root, { 1200: [['d2d4', 'd4', 10]], 1000: [['e2e4', 'e4', 30]], 1400: [['c2c4', 'c4', 30]] });
    const m = movesFor(e2, root, 1200);
    expect(m.total).toBe(70);
    expect(m.buckets.sort()).toEqual([1000, 1200, 1400]);
  });
  it('Repertoire-Modus: nur Züge mit Antwort im Repertoire', () => {
    for (let i = 0; i < 300; i++) {
      const c = pickOpponentMove(root, r, ex, 1200, 'rep')!;
      const c2 = new Chess(); c2.move(c.san);
      expect(r.positions[normFen(c2.fen())]?.moves.some((m) => m.by === 'me')).toBe(true);
    }
  });
  it('Repertoire-Modus: gelernte Linien zuerst', () => {
    const fD4 = fenAfter('1. d4');
    for (let i = 0; i < 200; i++) {
      const c = pickOpponentMove(root, r, ex, 1200, 'rep', undefined, Math.random, (f) => f === fD4)!;
      expect(c.san).toBe('d4');
    }
  });
  it('ohne Daten: Repertoire-Züge', () => {
    const c = pickOpponentMove(root, r, undefined, 1200, 'realistic')!;
    expect(r.positions[root].moves.filter((m) => m.by === 'opp').map((m) => m.san)).toContain(c.san);
    expect(c.source).toBe('repertoire');
  });
  it('weightedIndex respektiert Gewichte', () => {
    expect(weightedIndex([0, 1, 0], () => 0.5)).toBe(1);
  });
});

describe('Lücken-Finder', () => {
  const r = rep();
  it('findet ungedeckte häufige Züge und berechnet die Abdeckung', () => {
    const ex = fakeExplorer(r.rootFen, { 1200: [['a2a3', 'a3', 600], ['d2d4', 'd4', 300], ['g1f3', 'Nf3', 100]] });
    const c = coverage(r, ex, 1200);
    expect(c.relevant).toBe(3);
    expect(c.covered).toBe(2);
    expect(c.gaps[0].san).toBe('a3');
    expect(c.percent).toBeCloseTo(66.7, 0);
  });
  it('Partien-Abdeckung: gewichtet nach Häufigkeit', () => {
    const ex = fakeExplorer(r.rootFen, { 1200: [['e2e4', 'e4', 600], ['d2d4', 'd4', 300], ['a2a3', 'a3', 100]] });
    const g = gameCoverage(r, ex, 1200);
    expect(g.percent).toBeCloseTo(90, 0);
    expect(g.gaps[0].san).toBe('a3');
    expect(g.gaps[0].prob).toBeCloseTo(0.1, 2);
  });
  it('erkennt Lichess-Rochaden (e1h1) und Zugumstellungen als gedeckt', () => {
    const reti = fenAfter('1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7');
    const ex: ExplorerData = { ...fakeExplorer(reti, { 1200: [['e1h1', 'O-O', 100]] }) };
    expect(movesFor(ex, reti, 1200).moves[0].uci).toBe('e1g1');
    const kid = fenAfter('1.d4 Nf6 2.c4 g6 3.Nf3 Bg7');
    ex.positions[kid] = fakeExplorer(kid, { 1200: [['b1c3', 'Nc3', 100]] }).positions[kid];
    const c = coverage(r, ex, 1200);
    expect(c.gaps.map((g) => g.san)).not.toContain('O-O');
    expect(c.gaps.map((g) => g.san)).not.toContain('Nc3');
  });
});

describe('Bauernstrukturen', () => {
  it('erkennt alle sechs Strukturen an ihren Beispielstellungen', () => {
    for (const s of STRUCTURES) expect(detectStructure(normFen(exampleFen(s)))?.id, s.id).toBe(s.id);
  });
});

describe('Mitwachsen der Stufe', () => {
  it('≥ 90 % über 30 Stellungen → +200', () => {
    let w: boolean[] = []; let res;
    for (let i = 0; i < 30; i++) { res = applyGrowth(1200, w, i !== 0); w = res.window; }
    expect(res!.changed).toBe(1);
    expect(res!.rating).toBe(1400);
  });
  it('< 60 % → −200', () => {
    let w: boolean[] = []; let res;
    for (let i = 0; i < 30; i++) { res = applyGrowth(1400, w, i % 2 === 0); w = res.window; }
    expect(res!.rating).toBe(1200);
  });
  it('dazwischen bleibt alles', () => {
    let w: boolean[] = []; let res;
    for (let i = 0; i < 30; i++) { res = applyGrowth(1200, w, i % 4 !== 0); w = res.window; }
    expect(res!.changed).toBe(0);
  });
  it('Chess.com-Umrechnung ist eine grobe Schätzung nach oben', () => {
    expect(chesscomToLichess(1000)).toBe(1300);
  });
});

describe('Export/Import', () => {
  it('führt pro Karte nach neuestem Review zusammen', () => {
    const a: CardState = { ...newCardState('r', 'f1', new Date('2026-12-01')), };
    const aNewer = rate(a, Rating.Good, new Date('2026-12-10'));
    const b = newCardState('r', 'f2', new Date('2026-12-02'));
    const file: ExportFile = { app: 'chess-trainer', version: 1, exportedAt: '', cards: [aNewer, b], logs: [{ cardId: 'r|f1', rating: 3, ms: 1, at: '2026-12-10T00:00:00Z', mode: 'review', correct: true }], customLines: [] };
    const m = mergeData({ cards: [a], logs: [], customLines: [] }, file);
    expect(m.cards.length).toBe(2);
    expect(m.cards.find((c) => c.id === 'r|f1')!.fsrs.reps).toBe(1);
    expect(m.stats).toEqual({ newer: 1, added: 1, logs: 1 });
    // erneuter Import ändert nichts
    const m2 = mergeData(m, file);
    expect(m2.stats).toEqual({ newer: 0, added: 0, logs: 0 });
  });
  it('lehnt fremde Dateien ab', () => {
    expect(() => mergeData({ cards: [], logs: [], customLines: [] }, { app: 'x' } as any)).toThrow();
  });
});

describe('Fehlererklärung (Regeln)', () => {
  it('erkennt eine hängende Figur', () => {
    const f = fenAfter('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4');
    expect(ruleHints(f, 'f6e4').join(' ')).toMatch(/Springer auf e4/);
  });
  it('erkennt geschwächte Königsstellung', () => {
    const f = fenAfter('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2');
    expect(ruleHints(f, 'h7h5').join(' ')).toMatch(/König/);
  });
  it('erkennt aufgegebenes Zentrum', () => {
    const f = fenAfter('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O');
    expect(ruleHints(f, 'e5d4').join(' ')).toMatch(/Zentrum/);
  });
  it('Urteil nach Bewertungsverlust', () => {
    expect(lossVerdict(10).level).toBe('ok');
    expect(lossVerdict(300).level).toBe('blunder');
  });
});

describe('Statistik', () => {
  it('Streak zählt Tage in Folge', () => {
    const now = new Date('2026-12-21T12:00:00');
    const at = (d: string) => ({ cardId: 'x', rating: 3, ms: 1, at: new Date(d).toISOString(), mode: 'review' as const, correct: true });
    expect(streak([at('2026-12-19T10:00:00'), at('2026-12-20T10:00:00'), at('2026-12-21T09:00:00')], now)).toBe(3);
    expect(streak([at('2026-12-19T10:00:00'), at('2026-12-20T10:00:00')], now)).toBe(2);
    expect(streak([at('2026-12-18T10:00:00')], now)).toBe(0);
  });
});

describe('Züge in Worten', () => {
  it('erklärt Bauern-, Figuren-, Schlag- und Rochadezüge', async () => {
    const { moveWords, moveWho } = await import('../src/core/notation');
    expect(moveWords('e5')).toBe('Bauer nach e5');
    expect(moveWords('Nf3')).toBe('Springer nach f3');
    expect(moveWords('exd4')).toBe('Bauer schlägt auf d4');
    expect(moveWords('Qxd8+')).toBe('Dame schlägt auf d8, mit Schach');
    expect(moveWords('Nbd7')).toBe('Springer nach d7');
    expect(moveWords('O-O')).toMatch(/^kurze Rochade/);
    expect(moveWords('e8=Q#')).toBe('Bauer nach e8, wird zur Dame, Schachmatt');
    expect(moveWho(11)).toBe('Schwarz, 6. Zug');
  });
});

describe('Drohungen', () => {
  it('meldet eine angegriffene, ungedeckte Figur', () => {
    // Schwarzer Springer e5 wird von Bauer d4 angegriffen (nach 1.e4 Sc6 2.Sf3 Se5 3.d4)
    expect(threats(fenAfter('1. e4 Nc6 2. Nf3 Ne5 3. d4')).join(' ')).toMatch(/Springer auf e5/);
  });
  it('keine Meldung in ruhiger Stellung', () => {
    expect(threats(fenAfter('1. d4 Nf6 2. c4 g6'))).toEqual([]);
  });
});

import { planItems } from '../src/core/plantext';
describe('Plantext', () => {
  it('zerlegt in Punkte und formuliert „Auf X“ um', () => {
    expect(planItems('Auf d5 spielst du ...a5 und ...Sa6. Auf dxe5 schlägst du ...dxe5. Gegen e3 ...c5.')).toEqual([
      'Spielt Weiß d5, spielst du ...a5 und ...Sa6.', 'Spielt Weiß dxe5, schlägst du ...dxe5.', 'Gegen e3: ...c5.']);
    expect(planItems('...c5 und ...Sc6. Auf La4 oder Lc4 greift ...b5 den Läufer an.')).toEqual([
      'Spiel ...c5 und ...Sc6.', 'Spielt Weiß La4 oder Lc4, greift ...b5 den Läufer an.']);
    expect(planItems('Druck auf e4, z. B. mit ...Te8.')).toHaveLength(1);
  });
});

import { material } from '../src/core/material';
describe('Geschlagene Figuren', () => {
  /** Partie spielen und die Leiste für die Endstellung (oder nach `ply` Halbzügen) berechnen */
  const after = (moves: string, ply?: number, start = START_FEN) => {
    const c = new Chess(start);
    for (const m of moves.split(' ').filter(Boolean)) c.move(m);
    const hist = c.history({ verbose: true });
    return material(hist, ply === undefined ? c.fen() : ply ? hist[ply - 1].after : start);
  };
  it('Grundstellung: nichts geschlagen, kein Vorsprung', () => {
    expect(after('')).toEqual({ w: [], b: [], lead: 0 });
  });
  it('gleicher Tausch: beide haben etwas, kein Vorsprung', () => {
    expect(after('e4 d5 exd5 Qxd5')).toEqual({ w: ['p'], b: ['p'], lead: 0 });
  });
  it('ungleicher Tausch: Vorsprung für die richtige Seite, wertvollste Figur zuerst', () => {
    // Weiß gibt den Läufer für zwei Bauern
    expect(after('e4 e5 Bc4 Nf6 Bxf7+ Kxf7 Nf3 h6 Nxe5+')).toEqual({ w: ['p', 'p'], b: ['b'], lead: -1 });
    // Schwarz verliert Bauer und Dame
    expect(after('e4 d5 exd5 Qxd5 Nc3 a6 Nxd5')).toEqual({ w: ['q', 'p'], b: ['p'], lead: 9 });
  });
  it('en passant zählt als geschlagener Bauer', () => {
    expect(after('e4 a6 e5 d5 exd6')).toEqual({ w: ['p'], b: [], lead: 1 });
  });
  it('Umwandlung ohne Schlagen: kein „geschlagener Bauer“, aber Vorsprung', () => {
    const start = '4k3/P7/8/8/8/8/7p/4K3 w - - 0 1';
    expect(after('a8=Q+', undefined, start)).toEqual({ w: [], b: [], lead: 8 });
  });
  it('Umwandlung mit Schlagen, dann wird die neue Dame geschlagen', () => {
    const start = '1n2k3/P2r4/8/8/8/8/8/4K3 w - - 0 1';
    expect(after('axb8=Q+', undefined, start)).toEqual({ w: ['n'], b: [], lead: 4 });
    expect(after('axb8=Q+ Rd8 Kf2 Rxb8', undefined, start)).toEqual({ w: ['n'], b: ['q'], lead: -5 });
  });
  it('Zurücknehmen und frühere Stellung', () => {
    const c = new Chess();
    for (const m of ['e4', 'd5', 'exd5', 'Qxd5']) c.move(m);
    c.undo();
    expect(material(c.history({ verbose: true }), c.fen())).toEqual({ w: ['p'], b: [], lead: 1 });
    expect(after('e4 d5 exd5 Qxd5', 3)).toEqual({ w: ['p'], b: [], lead: 1 });
    expect(after('e4 d5 exd5 Qxd5', 2)).toEqual({ w: [], b: [], lead: 0 });
    expect(after('e4 d5 exd5 Qxd5', 0)).toEqual({ w: [], b: [], lead: 0 });
  });
});
