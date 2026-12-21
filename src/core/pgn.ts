/**
 * Kleiner PGN-Parser mit Varianten, Kommentaren und NAGs.
 * Ergebnis ist ein Zugbaum: children[0] ist die Hauptfortsetzung, weitere Kinder sind Varianten.
 * Mehrere Partien in einer Datei werden zu einem Baum zusammengeführt.
 */

export interface PgnMove {
  san: string;
  comment: string;
  nags: number[];
  children: PgnMove[];
}

export interface PgnTree {
  headers: Record<string, string>;
  comment: string;
  children: PgnMove[];
}

type Token =
  | { t: 'header'; key: string; value: string }
  | { t: 'comment'; v: string }
  | { t: 'open' }
  | { t: 'close' }
  | { t: 'nag'; v: number }
  | { t: 'move'; v: string }
  | { t: 'result' };

const SUFFIX_NAGS: Record<string, number> = { '!': 1, '?': 2, '!!': 3, '??': 4, '!?': 5, '?!': 6 };

function tokenize(pgn: string): Token[] {
  const out: Token[] = [];
  let i = 0;
  const s = pgn.replace(/\r\n?/g, '\n');
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (ch === '[') {
      const end = s.indexOf(']', i);
      const inner = s.slice(i + 1, end);
      const m = inner.match(/^\s*(\w+)\s+"(.*)"\s*$/s);
      if (m) out.push({ t: 'header', key: m[1], value: m[2] });
      i = end + 1;
      continue;
    }
    if (ch === '{') {
      const end = s.indexOf('}', i);
      if (end < 0) throw new Error('PGN: Kommentar ohne schließende Klammer }');
      out.push({ t: 'comment', v: s.slice(i + 1, end) });
      i = end + 1;
      continue;
    }
    if (ch === ';') {
      const end = s.indexOf('\n', i);
      out.push({ t: 'comment', v: s.slice(i + 1, end < 0 ? s.length : end) });
      i = end < 0 ? s.length : end + 1;
      continue;
    }
    if (ch === '(') { out.push({ t: 'open' }); i++; continue; }
    if (ch === ')') { out.push({ t: 'close' }); i++; continue; }
    if (ch === '$') {
      const m = s.slice(i).match(/^\$(\d+)/);
      if (m) { out.push({ t: 'nag', v: Number(m[1]) }); i += m[0].length; continue; }
    }
    // Wort lesen
    let j = i;
    while (j < s.length && !/[\s{}()[\];]/.test(s[j])) j++;
    let word = s.slice(i, j);
    i = j;
    if (/^(1-0|0-1|1\/2-1\/2|\*)$/.test(word)) { out.push({ t: 'result' }); continue; }
    // Zugnummern ("7." / "7..." / "7...Nc6")
    word = word.replace(/^\d+\.+/, '');
    if (!word) continue;
    const suf = word.match(/[!?]+$/);
    if (suf) word = word.slice(0, -suf[0].length);
    word = word.replace(/^0-0-0/, 'O-O-O').replace(/^0-0/, 'O-O');
    if (!word) continue;
    out.push({ t: 'move', v: word });
    if (suf && SUFFIX_NAGS[suf[0]]) out.push({ t: 'nag', v: SUFFIX_NAGS[suf[0]] });
  }
  return out;
}

interface Holder { children: PgnMove[]; comment: string }

function addChild(parent: Holder, node: PgnMove): PgnMove {
  // Gleicher Zug schon vorhanden (z. B. gemeinsamer Anfang zweier Partien) → zusammenführen
  const existing = parent.children.find((c) => c.san === node.san);
  if (existing) return existing;
  parent.children.push(node);
  return node;
}

export function parsePgn(pgn: string): PgnTree {
  const tokens = tokenize(pgn);
  const tree: PgnTree = { headers: {}, comment: '', children: [] };
  let pos = 0;

  function appendComment(h: Holder, c: string) {
    const v = c.trim();
    if (!v) return;
    if (!h.comment) h.comment = v;
    else if (!h.comment.includes(v)) h.comment += ' ' + v;
  }

  function parseSeq(parent: Holder): void {
    let cur: Holder = parent;
    let prev: Holder | null = null;
    while (pos < tokens.length) {
      const tok = tokens[pos];
      if (tok.t === 'header') {
        if (parent !== tree) throw new Error('PGN: Header innerhalb einer Variante');
        // neue Partie beginnt: wieder an der Wurzel
        if (cur !== tree) { cur = tree; prev = null; }
        tree.headers[tok.key] = tok.value;
        pos++;
        continue;
      }
      pos++;
      switch (tok.t) {
        case 'move': {
          const node: PgnMove = { san: tok.v, comment: '', nags: [], children: [] };
          prev = cur;
          cur = addChild(cur, node);
          break;
        }
        case 'comment':
          appendComment(cur, tok.v);
          break;
        case 'nag':
          if (cur !== parent && 'nags' in cur) {
            const n = (cur as PgnMove).nags;
            if (!n.includes(tok.v)) n.push(tok.v);
          }
          break;
        case 'open':
          if (!prev) throw new Error('PGN: Variante ohne vorherigen Zug');
          parseSeq(prev);
          break;
        case 'close':
          return;
        case 'result':
          if (parent === tree) { cur = tree; prev = null; }
          break;
      }
    }
  }

  parseSeq(tree);
  return tree;
}

/** Eine einfache Zugliste "1. d4 Nf6 2. c4" in SAN-Züge zerlegen. */
export function parseMoveList(s: string): string[] {
  return tokenize(s).filter((t): t is { t: 'move'; v: string } => t.t === 'move').map((t) => t.v);
}
