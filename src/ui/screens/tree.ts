import { formatLine } from '../../core/notation';
import { app } from '../../app';
import type { RepLine } from '../../core/repertoire';
import { cardIndices } from '../../core/session';
import { cardId, isMastered } from '../../core/scheduler';
import { esc, sheet } from '../dom';
import { icon } from '../icons';
import * as C from '../coach';
import { lineFrequency } from '../../core/explorer';

interface TNode { san: string; ply: number; fenAfter: string; children: TNode[]; lines: RepLine[] }

function buildTrie(lines: RepLine[]): TNode {
  const root: TNode = { san: '', ply: -1, fenAfter: '', children: [], lines: [] };
  for (const l of lines) {
    let n = root;
    n.lines.push(l);
    l.sans.forEach((s, i) => {
      let k = n.children.find((c) => c.san === s);
      if (!k) { k = { san: s, ply: i, fenAfter: l.fens[i + 1], children: [], lines: [] }; n.children.push(k); }
      k.lines.push(l);
      n = k;
    });
  }
  // Häufigste Züge zuerst (nach Partien deiner Stufe)
  const freq = new Map<RepLine, number>();
  const f = (l: RepLine) => { let v = freq.get(l); if (v === undefined) { v = lineFrequency(l.sans, l.fens, app.explorer, app.bucket, app.rep.color); freq.set(l, v); } return v; };
  const sortRec = (n: TNode) => {
    const w = new Map(n.children.map((c) => [c, c.lines.reduce((a, l) => a + f(l), 0)] as const));
    n.children.sort((a, b) => w.get(b)! - w.get(a)!);
    n.children.forEach(sortRec);
  };
  if (app.explorer) sortRec(root);
  return root;
}

function progressOf(lines: RepLine[]) {
  const rep = app.rep;
  const ids = new Set<string>();
  for (const l of lines) for (const i of cardIndices(rep, l)) ids.add(cardId(rep.id, l.fens[i]));
  let learned = 0, mastered = 0;
  for (const id of ids) { const s = app.cards.get(id); if (s) { learned++; if (isMastered(s)) mastered++; } }
  return { total: ids.size, learned, mastered };
}

function renderNode(n: TNode, depth: number): string {
  // Ketten ohne Verzweigung zu einer Zeile zusammenfassen
  const chain: TNode[] = [n];
  let cur = n;
  while (cur.children.length === 1) { cur = cur.children[0]; chain.push(cur); }
  const name = app.nameOf(cur.lines[0].fens.slice(0, cur.ply + 2));
  const p = progressOf(cur.lines);
  const id = encodeURIComponent(cur.lines[0].sans.slice(0, cur.ply + 1).join('.'));
  const movesTxt = chain.map((c, i) => (i === 0 || c.ply % 2 === 0 ? C.moveLabel(c.ply, c.san) : C.san(c.san))).join(' ');
  const row = `<button class="tn-row" data-id="${id}">
      <span class="tn-moves">${esc(movesTxt)}</span>
      ${name ? `<span class="tn-name">${C.txt(name.name)}</span>` : ''}
      <span class="tn-count ${p.learned === p.total ? 'full' : ''}" title="${p.learned} von ${p.total} Zügen gelernt">${p.learned}/${p.total}</span>
    </button>`;
  if (!cur.children.length) return `<li class="tn leaf">${row}</li>`;
  return `<li class="tn"><details ${depth < 1 ? 'open' : ''}><summary>${row}</summary><ul>${cur.children.map((c) => renderNode(c, depth + 1)).join('')}</ul></details></li>`;
}

export function treeScreen(root: HTMLElement, go: (to: string) => void, drillMode = false) {
  const rep = app.rep;
  const trie = buildTrie(rep.lines);
  const all = progressOf(rep.lines);
  root.innerHTML = `
    <div class="page">
      <header class="hero small"><div>
        <h1>${drillMode ? 'Drill' : 'Alle Linien'}</h1>
        <p>${drillMode ? 'Wähle einen gelernten Zweig. Du spielst ihn am Stück, so oft du willst.' : `${rep.lines.length} Linien, ${all.learned} von ${all.total} Zügen gelernt. Häufigste Züge stehen oben.`}</p>
      </div></header>
      <ul class="tree">${trie.children.map((c) => renderNode(c, 0)).join('')}</ul>
    </div>`;
  root.querySelectorAll<HTMLElement>('.tn-row').forEach((b) => {
    b.onclick = (e) => {
      // Klick auf <summary> soll nicht nur auf-/zuklappen, wenn auf die Zeile getippt wird
      e.preventDefault();
      const lines = linesByPrefix(b.dataset.id!);
      const plen = decodeURIComponent(b.dataset.id!).split('.').filter(Boolean).length;
      const name = app.nameOf(lines.length === 1 ? lines[0].fens : lines[0].fens.slice(0, plen + 1));
      const p = progressOf(lines);
      // Nur Zeilen mit Unterzweigen können auf-/zuklappen (sonst träfe es den Elternzweig)
      const details = b.parentElement?.tagName === 'SUMMARY' ? b.closest('details') : null;
      const unlearned = p.learned < p.total;
      sheet(`
        <h2>${name ? C.txt(name.name) : 'Variante'}</h2>
        <p class="muted">${esc(formatLine(lines.length === 1 ? lines[0].sans : lines[0].sans.slice(0, plen), C.n()))}${lines.length > 1 ? ` · ${lines.length} Linien in diesem Zweig` : ''}</p>
        <p>${p.learned} von ${p.total} Zügen gelernt, ${p.mastered} sitzen sicher (seit 7 Tagen und länger richtig).</p>
        <div class="stack-btns">
          ${unlearned
            ? `<button class="btn primary" id="a-learn">${icon('learn')}<span>Lernen</span></button>
               <button class="btn" id="a-drill">${icon('repeat')}<span>Drill${p.learned ? ' (nur Gelerntes)' : ''}</span></button>`
            : `<button class="btn primary" id="a-drill">${icon('repeat')}<span>Drill</span></button>
               <button class="btn" id="a-learn">${icon('learn')}<span>Noch einmal zeigen</span></button>`}
          ${details ? `<button class="btn ghost" id="a-toggle">${icon('down')}<span>${details.open ? 'Unterzweige ausblenden' : 'Unterzweige zeigen'}</span></button>` : ''}
        </div>`, (el, close) => {
        (el.querySelector('#a-drill') as HTMLElement).onclick = () => { close(); go(`#/drill/${b.dataset.id}`); };
        (el.querySelector('#a-learn') as HTMLElement).onclick = () => { close(); go(`#/learn/${b.dataset.id}`); };
        const t = el.querySelector('#a-toggle') as HTMLElement | null;
        if (t && details) t.onclick = () => { details.open = !details.open; close(); };
      });
    };
  });
}

/** Alle Linien, die mit dem Zug-Präfix beginnen (Präfix: SAN-Züge mit "." verbunden, URL-kodiert). */
export function linesByPrefix(id: string): RepLine[] {
  const prefix = decodeURIComponent(id).split('.').filter(Boolean);
  return app.rep.lines.filter((l) => prefix.every((s, i) => l.sans[i] === s));
}
