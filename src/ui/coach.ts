import { app } from '../app';
import { showSan, textToNotation, formatLine, moveWords, moveWho } from '../core/notation';
import type { Explanation, Mistake } from '../core/repertoire';
import { esc } from './dom';
import { icon } from './icons';
import { evalText, lossVerdict } from '../core/analysis';
import { engine } from '../engine/engine';
import { Chess } from 'chess.js';
import { fullFen } from '../core/fen';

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

export function promptCard(text: string, sub = ''): string {
  return `<div class="cc prompt"><div class="cc-ic pulse">${icon('target')}</div><div class="cc-b"><div class="cc-h"><b>${esc(text)}</b></div>${sub ? `<p>${sub}</p>` : ''}</div></div>`;
}

export function learnCard(ply: number, s: string, e?: Explanation): string {
  return `<div class="cc learn"><div class="cc-ic">${icon('bulb')}</div><div class="cc-b">
    <div class="cc-h"><span class="lbl">Spiele</span><b class="big">${esc(moveLabel(ply, s))}</b></div>${words(ply, s)}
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
    <div class="cc-h"><b>${esc(moveLabel(ply, wrongSan))}</b><span class="badge bad">${mistake ? 'Typischer Fehler' : 'Nicht im Repertoire'}</span></div>${words(ply, wrongSan)}
    ${why}${ref}
    <div id="eng" class="eng"><span class="shimmer">Stockfish prüft den Zug …</span></div>
    <div class="right">Richtig ist <b>${rightSans.map((s) => esc(moveLabel(ply, s))).join(' oder ')}</b>${app.settings.moveWords ? ` (${esc(rightSans.map(moveWords).join(' oder '))})` : ''}. Spiele den grünen Pfeil.</div>
  </div></div>`;
}

/** Engine-Urteil für einen falschen Zug (aus Sicht des Spielers). */
export async function engineVerdict(fenBefore: string, wrongUci: string, rightUci: string, el: () => HTMLElement | null) {
  try {
    const me = new Chess(fullFen(fenBefore)).turn();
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
    const ply = (new Chess(fullFen(fenBefore)).moveNumber() - 1) * 2 + (me === 'b' ? 1 : 0);
    const target = el();
    if (!target) return;
    target.innerHTML = `<div class="evals">
        <span>Repertoire-Zug <b class="ev ${myR >= 0 ? 'pos' : 'neg'}">${esc(evalText(myR, rl.mate !== undefined ? -rl.mate : undefined))}</b></span>
        <span>Dein Zug <b class="ev ${myW >= 0 ? 'pos' : 'neg'}">${esc(evalText(myW, wl.mate !== undefined ? -wl.mate : undefined))}</b></span>
      </div>
      <p class="verdict ${v.level}">${esc(v.text)}</p>
      ${reply ? `<p class="reply">Beste Antwort von Weiß: <b>${esc(moveLabel(ply + 1, reply))}</b></p>` : ''}`;
    return { reply: wl.pv[0], loss };
  } catch {
    const target = el();
    if (target) target.innerHTML = '<span class="muted">Stockfish ist gerade nicht verfügbar.</span>';
    return undefined;
  }
}

export function planCard(plan?: string, title = 'Plan ab hier'): string {
  if (!plan) return '';
  return `<div class="cc plan"><div class="cc-ic">${icon('flag')}</div><div class="cc-b"><div class="cc-h"><b>${esc(title)}</b></div><p>${txt(plan)}</p></div></div>`;
}
