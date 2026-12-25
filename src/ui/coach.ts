import { app } from '../app';
import { showSan, textToNotation, formatLine, moveWords, moveWho } from '../core/notation';
import { planItems } from '../core/plantext';
import type { Explanation, Mistake } from '../core/repertoire';
import { esc } from './dom';
import { icon } from './icons';
import { evalText, lossVerdict } from '../core/analysis';
import { engine } from '../engine/engine';
import { Chess } from 'chess.js';
import { fullFen } from '../core/fen';
import type { Board } from './board';

export const n = () => app.settings.notation;
export const san = (s: string) => showSan(s, n());
export const txt = (s: string | undefined) => esc(textToNotation(s ?? '', n()));

/** Zugnummer + Zug, z. B. "7...Sc6" */
export function moveLabel(ply: number, s: string): string {
  const no = Math.floor(ply / 2) + 1;
  return ply % 2 === 0 ? `${no}.${san(s)}` : `${no}...${san(s)}`;
}

const TAG_DE: Record<string, string> = {
  f5Hebel: '...f5-Hebel', e5Hebel: '...e5-Hebel', Königsangriff: 'Königsangriff', DruckD4: 'Druck auf d4', DruckE4: 'Druck auf e4',
  DruckB2: 'Druck auf b2', SpringerC5: 'Springer nach c5', Benoni: 'Benoni-Struktur', Endspiel: 'Endspiel', Läuferjagd: 'Läuferjagd',
  Fianchetto: 'Fianchetto', Königssicherheit: 'Königssicherheit', Zentrum: 'Zentrum', Entwicklung: 'Entwicklung', Damenflügel: 'Damenflügel',
  Läuferpaar: 'Läuferpaar', Zugumstellung: 'Zugumstellung',
};
/** Zug in Worten unter der Notation, z. B. "Schwarz, 6. Zug: Bauer nach e5" (abschaltbar). */
export function words(ply: number, s: string): string {
  if (!app.settings.moveWords) return '';
  return `<div class="mw">${esc(moveWho(ply))}: <b>${esc(moveWords(s))}</b></div>`;
}

export const tagName = (t: string) => TAG_DE[t] ?? t;

export function tags(e?: Explanation): string {
  if (!e?.tags.length) return '';
  return `<div class="tags">${e.tags.map((t) => `<span class="tag">${esc(tagName(t))}</span>`).join('')}</div>`;
}

export function more(e?: Explanation): string {
  if (!e?.long) return '';
  return `<details class="more"><summary>Mehr dazu</summary><p>${txt(e.long)}</p></details>`;
}

export function oppCard(ply: number, s: string, e?: Explanation, extra = ''): string {
  return `<div class="cc opp"><div class="cc-ic">${icon('pawnW')}</div><div class="cc-b">
    <div class="cc-h"><b>${esc(moveLabel(ply, s))}</b>${extra}</div>${words(ply, s)}
    ${e?.short ? `<p><span class="lbl">Weiß will:</span> ${txt(e.short)}</p>` : ''}</div></div>`;
}

/** Kompakte Zeile für den letzten weißen Zug (unter der eigenen Karte). */
export function oppLine(ply: number, s: string, e?: Explanation): string {
  const w = !e?.short && app.settings.moveWords ? ` · ${esc(moveWords(s))}` : '';
  return `<div class="cc opp slim"><div class="cc-ic">${icon('pawnW')}</div><div class="cc-b"><p><span class="lbl">Weiß:</span> <b>${esc(moveLabel(ply, s))}</b>${w}${e?.short ? ` · <span class="lbl">will</span> ${txt(e.short)}` : ''}</p></div></div>`;
}

/** Erklärung zu meinem letzten Zug, kompakt unter dem Zug von Weiß: bleibt bis zu meinem nächsten Zug lesbar. */
export function lastCard(ply: number, s: string, e?: Explanation): string {
  const w = !e?.short && app.settings.moveWords ? ` · ${esc(moveWords(s))}` : '';
  return `<div class="cc slim last"><div class="cc-ic">${icon('check')}</div><div class="cc-b"><p><span class="lbl">Zuletzt:</span> <b>${esc(moveLabel(ply, s))}</b>${w}${e?.short ? ` · ${txt(e.short)}` : ''}</p>${more(e)}</div></div>`;
}

export function promptCard(text: string, sub = ''): string {
  return `<div class="cc prompt"><div class="cc-ic pulse">${icon('target')}</div><div class="cc-b"><div class="cc-h"><b>${esc(text)}</b></div>${sub ? `<p>${sub}</p>` : ''}</div></div>`;
}

export function learnCard(ply: number, s: string, e?: Explanation, badge = ''): string {
  return `<div class="cc learn"><div class="cc-ic">${icon('bulb')}</div><div class="cc-b">
    <div class="cc-h"><span class="lbl">Spiele</span><b class="big">${esc(moveLabel(ply, s))}</b>${badge ? `<span class="badge good">${esc(badge)}</span>` : ''}</div>${words(ply, s)}
    <p>${txt(e?.short)}</p>${more(e)}${tags(e)}</div></div>`;
}

export function goodCard(ply: number, s: string, e?: Explanation, note = ''): string {
  return `<div class="cc good pop"><div class="cc-ic">${icon('check')}</div><div class="cc-b">
    <div class="cc-h"><b>${esc(moveLabel(ply, s))}</b><span class="badge good">${esc(note || 'Richtig')}</span></div>${words(ply, s)}
    <p>${txt(e?.short)}</p>${more(e)}${tags(e)}</div></div>`;
}

/** Karte für einen falschen Zug; der Engine-Teil wird nachgeladen (id="eng"). */
export function badCard(ply: number, wrongSan: string, rightSans: string[], mistake?: Mistake, rules: string[] = []): string {
  const ref = mistake?.refutation.length
    ? `<div class="refute"><span class="lbl">So bestraft Weiß das:</span> ${esc(formatLine(mistake.refutation.map((r) => r.san), n(), ply + 1))}</div>`
    : '';
  const why = mistake?.expl?.short
    ? `<p>${txt(mistake.expl.short)}</p>`
    : rules.length ? `<ul class="rules">${rules.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>` : '';
  return `<div class="cc bad shake"><div class="cc-ic">${icon('x')}</div><div class="cc-b">
    <div class="cc-h"><b>${esc(moveLabel(ply, wrongSan))}</b><span class="badge bad">${mistake ? 'Typischer Fehler' : 'Nicht dein Zug'}</span></div>${words(ply, wrongSan)}
    ${why}${ref}
    <div id="eng" class="eng"><span class="shimmer">Der Computer prüft den Zug …</span></div>
    <div class="right">Richtig ist <b>${rightSans.map((s) => esc(moveLabel(ply, s))).join(' oder ')}</b>${app.settings.moveWords ? ` (${esc(rightSans.map(moveWords).join(' oder '))})` : ''}. Spiele den grünen Pfeil.</div>
  </div></div>`;
}

/** Engine-Urteil für einen falschen Zug (aus Sicht des Spielers). ply = Halbzug-Index des falschen Zugs. */
export async function engineVerdict(fenBefore: string, wrongUci: string, rightUci: string, el: () => HTMLElement | null, ply: number) {
  try {
    const after = (uci: string) => { const c = new Chess(fullFen(fenBefore)); c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: (uci[4] as any) ?? 'q' }); return c; };
    const cw = after(wrongUci), cr = after(rightUci);
    const [w, r] = [await engine.analyse(cw.fen(), { depth: 13 }), await engine.analyse(cr.fen(), { depth: 13 })];
    const wl = w.lines[0], rl = r.lines[0];
    if (!wl || !rl) throw new Error('keine Bewertung');
    // Bewertung ist aus Sicht der Seite am Zug (Gegner) → für mich umdrehen
    const myW = -wl.cp, myR = -rl.cp;
    const loss = Math.max(0, myR - myW);
    const v = lossVerdict(loss);
    let reply = '';
    try { reply = new Chess(cw.fen()).move({ from: wl.pv[0].slice(0, 2), to: wl.pv[0].slice(2, 4), promotion: 'q' }).san; } catch { /* egal */ }
    const target = el();
    if (!target) return;
    // Spielbarer Zug: Karte entschärfen (nicht rot, kein Widerspruch zwischen „falsch“ und „gut“)
    if (v.level === 'ok') {
      const card = target.closest('.cc');
      card?.classList.replace('bad', 'soft');
      card?.classList.remove('shake');
      const badge = card?.querySelector('.badge.bad');
      if (badge) { badge.className = 'badge'; badge.textContent = 'Spielbar'; }
      const ic = card?.querySelector('.cc-ic');
      if (ic) ic.innerHTML = icon('bulb');
    }
    target.innerHTML = `<p class="verdict ${v.level}">${esc(v.text)}</p>
      ${reply && v.level !== 'ok' ? `<p class="reply">Weiß antwortet am besten mit <b>${esc(moveLabel(ply + 1, reply))}</b>.</p>` : ''}
      <details class="more evd"><summary>Bewertung</summary><div class="evals">
        <span>Repertoire-Zug <b class="ev">${esc(evalText(myR, rl.mate !== undefined ? -rl.mate : undefined))}</b></span>
        <span>Dein Zug <b class="ev">${esc(evalText(myW, wl.mate !== undefined ? -wl.mate : undefined))}</b></span>
      </div><p class="muted">Plus = gut für dich, Minus = gut für Weiß. 1.0 entspricht etwa einem Bauern.</p></details>`;
    return { reply: wl.pv[0], loss };
  } catch {
    const target = el();
    if (target) target.innerHTML = '<span class="muted">Der Computer ist gerade nicht verfügbar.</span>';
    return undefined;
  }
}

export function planList(plan: string): string {
  const items = planItems(plan);
  if (items.length < 2) return `<p>${txt(plan)}</p>`;
  return `<ul class="plan-list">${items.map((i) => `<li>${txt(i)}</li>`).join('')}</ul>`;
}

export function planCard(plan?: string, title = 'Plan ab hier'): string {
  if (!plan) return '';
  return `<div class="cc plan"><div class="cc-ic">${icon('flag')}</div><div class="cc-b"><div class="cc-h"><b>${esc(title)}</b></div>${planList(plan)}</div></div>`;
}

/** Einzeilige Statuszeile (z. B. Bewertung des letzten eigenen Zugs). */
export function slimLine(cls: string, ic: string, html: string): string {
  return `<div class="cc slim ${cls}"><div class="cc-ic">${icon(ic)}</div><div class="cc-b"><p>${html}</p></div></div>`;
}

/**
 * Zugleiste waagrecht so scrollen, dass der aktuelle Zug in der Mitte steht.
 * Bewusst ohne scrollIntoView: das scrollt in Safari auch die ganze Seite mit.
 */
export function centerChip(el: HTMLElement, sel = '.cur') {
  const cur = el.querySelector<HTMLElement>(sel);
  if (!cur) return;
  const a = el.getBoundingClientRect(), b = cur.getBoundingClientRect();
  const left = el.scrollLeft + (b.left - a.left) - (el.clientWidth - b.width) / 2;
  el.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
}

/**
 * Zugleiste: Tippen auf einen gespielten Zug zeigt die Stellung danach.
 * Tippen auf den letzten Zug, aufs Brett oder „Zurück zur Partie“ zeigt wieder die echte Stellung.
 */
export function bindPeek(el: HTMLElement, board: Board, startFen: () => string) {
  const clear = () => el.querySelectorAll('.chip.peek').forEach((c) => c.classList.remove('peek'));
  el.onclick = (e) => {
    const chip = (e.target as HTMLElement).closest<HTMLElement>('.chip[data-i]');
    if (!chip) return;
    const i = Number(chip.dataset.i);
    const hist = board.chess.history({ verbose: true });
    if (i >= hist.length - 1) { board.unpeek(); return; }
    const c = new Chess(fullFen(startFen()));
    for (const m of hist.slice(0, i + 1)) c.move(m.san);
    const last = hist[i];
    board.peek(c.fen(), [last.from, last.to]);
    clear();
    chip.classList.add('peek');
  };
  board.onUnpeek = clear;
}
