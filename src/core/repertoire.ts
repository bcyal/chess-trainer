import { Chess } from 'chess.js';
import { normFen, START_FEN } from './fen';
import { parsePgn, type PgnMove, type PgnTree } from './pgn';

export type Side = 'w' | 'b';

/** Erklärung zu einem Zug, aus dem PGN-Kommentar gelesen. */
export interface Explanation {
  kind: 'why' | 'threat' | 'mistake' | 'note';
  short: string;
  long?: string;
  tags: string[];
  plan?: string;
}

export interface RepMove {
  san: string;
  uci: string;
  by: 'me' | 'opp';
  to: string; // normalisierte FEN nach dem Zug
  expl?: Explanation;
}

export interface Mistake {
  san: string;
  uci: string;
  expl?: Explanation;
  /** Widerlegung: Züge nach dem Fehler, mit Kommentaren */
  refutation: { san: string; comment?: string }[];
}

export interface RepPosition {
  fen: string;
  ply: number; // kürzester Abstand zur Startstellung in Halbzügen
  moves: RepMove[];
  mistakes: Mistake[];
  plan?: string;
}

export interface RepLine {
  id: string;
  sans: string[];
  fens: string[]; // fens[i] = Stellung VOR sans[i]; fens[sans.length] = Endstellung
  name?: string;
  eco?: string;
}

export interface Repertoire {
  id: string;
  name: string;
  color: Side;
  rootFen: string;
  positions: Record<string, RepPosition>;
  lines: RepLine[];
}

export function parseComment(raw: string | undefined, by: 'me' | 'opp'): Explanation | undefined {
  if (!raw) return undefined;
  let text = raw.replace(/\[%[^\]]*\]/g, '').replace(/\s+/g, ' ').trim();
  if (!text) return undefined;
  const tags: string[] = [];
  text = text.replace(/#([\p{L}\d_-]+)/gu, (_, t) => { tags.push(t); return ''; }).replace(/\s+/g, ' ').trim();
  let plan: string | undefined;
  const pm = text.match(/\bPlan:\s*(.*)$/s);
  if (pm) { plan = pm[1].trim(); text = text.slice(0, pm.index).trim(); }
  let long: string | undefined;
  const lm = text.match(/\bMehr:\s*(.*)$/s);
  if (lm) { long = lm[1].trim(); text = text.slice(0, lm.index).trim(); }
  let kind: Explanation['kind'] = by === 'me' ? 'why' : 'threat';
  const km = text.match(/^(Warum|Weiß will|Weiss will|Fehler|Hinweis):\s*/i);
  if (km) {
    const k = km[1].toLowerCase();
    kind = k === 'warum' ? 'why' : k.startsWith('wei') ? 'threat' : k === 'fehler' ? 'mistake' : 'note';
    text = text.slice(km[0].length);
  }
  return { kind, short: text.trim(), long, tags, plan };
}

function isMistakeNode(n: PgnMove): boolean {
  return n.nags.some((x) => x === 2 || x === 4 || x === 6) || /^\s*Fehler:/i.test(n.comment);
}

export interface BuildOptions {
  id: string;
  name?: string;
  color?: Side;
}

/** Baut aus dem PGN-Baum das Repertoire: Stellungen (Graph über FEN) + Linien (Pfade im Baum). */
export function buildRepertoire(tree: PgnTree, opts: BuildOptions): Repertoire {
  const color: Side = opts.color ?? (tree.headers.Color?.toLowerCase().startsWith('w') ? 'w' : 'b');
  const name = opts.name ?? tree.headers.Repertoire ?? tree.headers.Event ?? opts.id;
  const rootFen = tree.headers.FEN ? normFen(tree.headers.FEN) : normFen(START_FEN);
  const positions: Record<string, RepPosition> = {};
  const lines: RepLine[] = [];

  const getPos = (fen: string, ply: number): RepPosition => {
    let p = positions[fen];
    if (!p) positions[fen] = p = { fen, ply, moves: [], mistakes: [] };
    else if (ply < p.ply) p.ply = ply;
    return p;
  };

  getPos(rootFen, 0);
  if (tree.comment) {
    const e = parseComment(tree.comment, 'opp');
    if (e?.plan) positions[rootFen].plan = e.plan;
  }

  function walk(chess: Chess, children: PgnMove[], ply: number, path: string[], fens: string[], pathLabel: string) {
    const fen = normFen(chess.fen());
    const pos = getPos(fen, ply);
    const turn = chess.turn();
    const by: 'me' | 'opp' = turn === color ? 'me' : 'opp';
    let continued = false;
    for (const child of children) {
      let mv;
      try {
        mv = chess.move(child.san);
      } catch {
        throw new Error(`Illegaler Zug „${child.san}“ nach: ${pathLabel || '(Start)'}`);
      }
      const label = `${pathLabel} ${ply % 2 === 0 ? Math.floor(ply / 2) + 1 + '.' : ''}${mv.san}`.trim();
      const uci = mv.from + mv.to + (mv.promotion ?? '');
      const expl = parseComment(child.comment, by);
      if (by === 'me' && isMistakeNode(child)) {
        // Fehlervariante: nicht trainieren, aber als Widerlegung speichern
        const refutation: Mistake['refutation'] = [];
        let n: PgnMove | undefined = child.children[0];
        const c2 = new Chess(chess.fen());
        while (n) {
          let m2;
          try { m2 = c2.move(n.san); } catch { throw new Error(`Illegaler Zug „${n.san}“ in Fehlervariante nach ${label}`); }
          refutation.push({ san: m2.san, comment: n.comment ? n.comment.replace(/\[%[^\]]*\]/g, '').trim() : undefined });
          n = n.children[0];
        }
        if (!pos.mistakes.some((m) => m.uci === uci)) {
          pos.mistakes.push({ san: mv.san, uci, expl: expl ? { ...expl, kind: 'mistake' } : undefined, refutation });
        }
        chess.undo();
        continue;
      }
      const to = normFen(chess.fen());
      const existing = pos.moves.find((m) => m.uci === uci);
      if (!existing) pos.moves.push({ san: mv.san, uci, by, to, expl });
      // Eine reine Plan-Notiz (ohne Erklärung) darf eine spätere echte Erklärung nicht verdecken
      else if (!existing.expl?.short && expl?.short) existing.expl = expl;
      if (expl?.plan) getPos(to, ply + 1).plan ??= expl.plan;
      continued = true;
      walk(chess, child.children, ply + 1, [...path, mv.san], [...fens, fen], label);
      chess.undo();
    }
    if (!continued && path.length > 0) {
      lines.push({ id: path.join(' '), sans: path, fens: [...fens, fen] });
    }
  }

  const chess = new Chess(tree.headers.FEN ?? START_FEN);
  walk(chess, tree.children, 0, [], [], '');
  return { id: opts.id, name, color, rootFen, positions, lines };
}

export function repertoireFromPgn(pgn: string, opts: BuildOptions): Repertoire {
  return buildRepertoire(parsePgn(pgn), opts);
}

/** Eine neue Linie (SAN-Züge ab Start) mit Kommentaren ins Repertoire einfügen. */
export function addLine(rep: Repertoire, sans: string[], comments: Record<number, string> = {}): Repertoire {
  const chess = new Chess(rep.rootFen.split(' ').length === 4 ? rep.rootFen + ' 0 1' : rep.rootFen);
  const fens: string[] = [];
  for (let i = 0; i < sans.length; i++) {
    const fen = normFen(chess.fen());
    fens.push(fen);
    const by: 'me' | 'opp' = chess.turn() === rep.color ? 'me' : 'opp';
    const mv = chess.move(sans[i]);
    const uci = mv.from + mv.to + (mv.promotion ?? '');
    const to = normFen(chess.fen());
    const pos = (rep.positions[fen] ??= { fen, ply: i, moves: [], mistakes: [] });
    if (!pos.moves.some((m) => m.uci === uci)) {
      pos.moves.push({ san: mv.san, uci, by, to, expl: parseComment(comments[i], by) });
    }
    rep.positions[to] ??= { fen: to, ply: i + 1, moves: [], mistakes: [] };
  }
  fens.push(normFen(chess.fen()));
  const id = sans.join(' ');
  // Linien, die jetzt nur noch ein Präfix sind, ersetzen
  rep.lines = rep.lines.filter((l) => !(id.startsWith(l.id + ' ')));
  if (!rep.lines.some((l) => l.id === id || l.id.startsWith(id + ' '))) rep.lines.push({ id, sans: [...sans], fens });
  return rep;
}

/** Stellungen, in denen ich am Zug bin und das Repertoire eine Antwort hat → Karten. */
export function myPositions(rep: Repertoire): RepPosition[] {
  return Object.values(rep.positions).filter((p) => p.fen.split(' ')[1] === rep.color && p.moves.some((m) => m.by === 'me'));
}

/** Stellungen, in denen der Gegner am Zug ist (für Explorer und Lücken-Finder). */
export function oppPositions(rep: Repertoire): RepPosition[] {
  return Object.values(rep.positions).filter((p) => p.fen.split(' ')[1] !== rep.color);
}
