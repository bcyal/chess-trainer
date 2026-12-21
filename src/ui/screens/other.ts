import { app, DEFAULTS, type CoordMode } from '../../app';
import { notationHelp, testSound } from '../help';
import { STRUCTURES, exampleFen } from '../../core/structures';
import { coverage } from '../../core/coverage';
import { formatLine } from '../../core/notation';
import { fetchLichessRating, fetchChesscomRating } from '../../core/rating';
import type { ExportFile } from '../../core/sync';
import { Board } from '../board';
import { esc, sheet, toast } from '../dom';
import { icon } from '../icons';
import * as C from '../coach';
import { bandText } from './sparring';

export function plansScreen(root: HTMLElement) {
  root.innerHTML = `
    <div class="page">
      <header class="hero small"><div><h1>Pläne</h1><p>Wenn deine Theorie endet, sagt dir die Bauernstruktur, was zu tun ist. Sechs Strukturen decken fast alles im Königsinder ab.</p></div></header>
      <div class="plans">${STRUCTURES.map((s, i) => `
        <article class="card plan-card">
          <div class="mini board-frame"><div class="board" id="pb-${i}"></div></div>
          <div class="plan-t">
            <h2>${esc(s.name)}</h2>
            <p class="rule">${C.txt(s.rule)}</p>
            <ul>${s.points.map((p) => `<li>${C.txt(p)}</li>`).join('')}</ul>
            <span class="tag">${esc(C.tagName(s.tag))}</span>
          </div>
        </article>`).join('')}</div>
    </div>`;
  STRUCTURES.forEach((s, i) => {
    const b = new Board(root.querySelector(`#pb-${i}`) as HTMLElement, { viewOnly: true, coords: 'off', orientation: 'black' });
    b.set(exampleFen(s));
  });
}

export function coverageScreen(root: HTMLElement) {
  const rep = app.rep;
  if (!app.explorer) {
    root.innerHTML = `<div class="page"><header class="hero small"><div><h1>Lücken-Finder</h1><p>Noch keine Lichess-Statistik vorhanden. Am Laptop im Projektordner <code>npm run explorer</code> ausführen und die App neu bauen.</p></div></header></div>`;
    return;
  }
  const cov = coverage(rep, app.explorer, app.bucket);
  const fetched = app.explorer.fetchedAt ? new Date(app.explorer.fetchedAt).toLocaleDateString('de-DE') : '';
  root.innerHTML = `
    <div class="page">
      <header class="hero small"><div><h1>Lücken-Finder</h1><p>Welche Weiß-Züge bis Zug 10 kommen in deiner Stufe (${esc(bandText(app.settings.rating))}) in mindestens 2 % der Partien vor, ohne dass du eine geübte Antwort hast?</p></div></header>
      <section class="card big-stat"><b>${cov.percent} %</b><div><p>abgedeckt: ${cov.covered} von ${cov.relevant} häufigen Weiß-Zügen</p><div class="meter"><i style="width:${cov.percent}%"></i></div><p class="muted">Lichess Blitz + Rapid, Stand ${esc(fetched)}. Claude schließt diese Lücken Session für Session (<code>npm run coverage</code> schreibt coverage.md).</p></div></section>
      <ol class="gaps">${cov.gaps.slice(0, 60).map((g) => {
        const total = g.white + g.draws + g.black || 1;
        return `<li class="gap">
          <div class="gap-h"><span class="gap-path">${esc(formatLine([...g.path, g.san], C.n()))}</span><b>${Math.round(g.share * 100)} %</b></div>
          <div class="wdl" title="Weiß / Remis / Schwarz"><i class="w" style="width:${(g.white / total) * 100}%"></i><i class="d" style="width:${(g.draws / total) * 100}%"></i><i class="b" style="width:${(g.black / total) * 100}%"></i></div>
          <p class="muted">${g.games.toLocaleString('de-DE')} Partien · Schwarz gewinnt ${Math.round((g.black / total) * 100)} %</p>
        </li>`;
      }).join('')}</ol>
    </div>`;
}

export function settingsScreen(root: HTMLElement) {
  const s = app.settings;
  root.innerHTML = `
    <div class="page">
      <header class="hero small"><div><h1>Einstellungen</h1></div></header>

      <section class="card">
        <h2>Dein Niveau</h2>
        <label class="field"><span>Wertungszahl</span><input id="set-rating" type="number" inputmode="numeric" min="600" max="2800" step="50" value="${s.rating}"></label>
        <p class="muted">Stufe für Gegnerzüge: <b id="set-band">${esc(bandText(s.rating))}</b>. ${esc(s.ratingNote)}</p>
        <p class="muted">Liegt deine Trefferquote im Sparring über 30 Stellungen bei mindestens 90 %, steigt die Stufe um 200; unter 60 % sinkt sie.</p>
        <div class="row">
          <label class="field grow"><span>Lichess-Name (optional)</span><input id="set-li" autocomplete="off" value="${esc(s.lichessName)}"></label>
          <button class="btn ghost" id="get-li">Holen</button>
        </div>
        <div class="row">
          <label class="field grow"><span>Chess.com-Name (optional)</span><input id="set-cc" autocomplete="off" value="${esc(s.chesscomName)}"></label>
          <button class="btn ghost" id="get-cc">Holen</button>
        </div>
      </section>

      <section class="card">
        <h2>Training</h2>
        <div class="field"><span>Neue Stellungen pro Tag</span>
          <div class="stepper"><button class="icon-btn" id="nl-m" aria-label="weniger">−</button><b id="nl-v">${s.dailyNewLimit}</b><button class="icon-btn" id="nl-p" aria-label="mehr">+</button></div></div>
        <label class="field"><span>Tempo der Gegnerzüge: <b id="ap-v">${s.autoplayMs} ms</b></span><input id="set-ap" type="range" min="150" max="1500" step="50" value="${s.autoplayMs}"></label>
        <div class="field"><span>Notation</span><div class="seg" id="set-not"><button data-v="de" aria-checked="${s.notation === 'de'}">Deutsch (S L T D)</button><button data-v="en" aria-checked="${s.notation === 'en'}">Englisch (N B R Q)</button></div></div>
        <div class="field"><span>Feldnamen (a1 bis h8)</span><div class="seg" id="set-coords">${([['all', 'Auf jedem Feld'], ['edge', 'Nur am Rand'], ['off', 'Aus']] as const).map(([v, l]) => `<button data-v="${v}" aria-checked="${s.coords === v}">${l}</button>`).join('')}</div></div>
        <label class="switch"><input type="checkbox" id="set-words" ${s.moveWords ? 'checked' : ''}><span>Züge in Worten erklären („Bauer nach e5“)</span></label>
        <label class="switch"><input type="checkbox" id="set-snd" ${s.sound ? 'checked' : ''}><span>Holzklang beim Ziehen</span></label>
        <div class="row"><button class="btn ghost" id="snd-test">${icon('volume')}<span>Ton testen</span></button><button class="btn ghost" id="notation-help">${icon('help')}<span>Wie lese ich Züge?</span></button></div>
      </section>

      <section class="card">
        <h2>Laptop ↔ iPhone</h2>
        <p class="muted">Fortschritt als Datei sichern und auf dem anderen Gerät importieren (z. B. per AirDrop). Beim Import gewinnt pro Stellung der neueste Stand.</p>
        <div class="row">
          <button class="btn" id="exp">${icon('download')}<span>Exportieren</span></button>
          <label class="btn" for="imp">${icon('upload')}<span>Importieren</span></label>
          <input id="imp" type="file" accept="application/json,.json" hidden>
        </div>
        ${app.customLines.length ? `<button class="btn ghost" id="exp-pgn">${app.customLines.length} eigene Linien als PGN (für Claude)</button>` : ''}
      </section>

      <section class="card">
        <h2>Über die App</h2>
        <p class="muted">Eigene Lern-App, keine Konten, keine Kosten. Daten: Lichess Opening Explorer und lichess-org/chess-openings (CC0). Brett: chessground (GPL-3.0), Regeln: chess.js (BSD-2), Wiederholung: ts-fsrs (MIT), Engine: Stockfish 19 (GPL-3.0). Figuren: cburnett (GPL).</p>
        <button class="btn danger ghost" id="reset">Alles zurücksetzen</button>
      </section>
    </div>`;
  const q = (id: string) => root.querySelector('#' + id) as HTMLInputElement;
  q('set-rating').onchange = async () => {
    const v = Math.max(600, Math.min(2800, Number(q('set-rating').value) || DEFAULTS.rating));
    await app.saveSettings({ rating: v, ratingNote: 'Von dir eingetragen.', sparringWindow: [] });
    q('set-band').textContent = bandText(v);
  };
  const fetchR = async (kind: 'li' | 'cc') => {
    const name = q(kind === 'li' ? 'set-li' : 'set-cc').value.trim();
    if (!name) return toast('Bitte zuerst einen Benutzernamen eintragen.');
    try {
      const r = kind === 'li' ? await fetchLichessRating(name) : await fetchChesscomRating(name);
      if (!r) return toast('Keine Wertung gefunden.', 'bad');
      await app.saveSettings({ rating: r.rating, ratingNote: r.detail, sparringWindow: [], ...(kind === 'li' ? { lichessName: name } : { chesscomName: name }) });
      q('set-rating').value = String(r.rating);
      q('set-band').textContent = bandText(r.rating);
      toast(r.detail, 'good');
    } catch { toast('Keine Verbindung. Später noch einmal versuchen.', 'bad'); }
  };
  q('get-li').onclick = () => fetchR('li');
  q('get-cc').onclick = () => fetchR('cc');
  const nl = (d: number) => { const v = Math.max(1, Math.min(50, app.settings.dailyNewLimit + d)); app.saveSettings({ dailyNewLimit: v }); q('nl-v').textContent = String(v); };
  q('nl-m').onclick = () => nl(-1);
  q('nl-p').onclick = () => nl(1);
  q('set-ap').oninput = () => { q('ap-v').textContent = `${q('set-ap').value} ms`; };
  q('set-ap').onchange = () => app.saveSettings({ autoplayMs: Number(q('set-ap').value) });
  root.querySelectorAll<HTMLButtonElement>('#set-not button').forEach((b) => (b.onclick = async () => {
    await app.saveSettings({ notation: b.dataset.v as 'de' | 'en' });
    root.querySelectorAll('#set-not button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
  }));
  q('set-snd').onchange = () => app.saveSettings({ sound: q('set-snd').checked });
  root.querySelectorAll<HTMLButtonElement>('#set-coords button').forEach((b) => (b.onclick = async () => {
    await app.saveSettings({ coords: b.dataset.v as CoordMode });
    root.querySelectorAll('#set-coords button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
  }));
  q('set-words').onchange = () => app.saveSettings({ moveWords: q('set-words').checked });
  q('snd-test').onclick = () => testSound();
  q('notation-help').onclick = () => notationHelp();
  q('exp').onclick = () => download(`schach-fortschritt-${new Date().toLocaleDateString('sv')}.json`, JSON.stringify(app.exportFile()), 'application/json');
  q('imp').onchange = async () => {
    const f = q('imp').files?.[0];
    if (!f) return;
    try {
      const st = await app.importFile(JSON.parse(await f.text()) as ExportFile);
      toast(`Importiert: ${st.added} neue, ${st.newer} aktualisierte Stellungen.`, 'good', 4000);
    } catch (e) { toast(`Import fehlgeschlagen: ${(e as Error).message}`, 'bad', 4000); }
    q('imp').value = '';
  };
  const pgnBtn = root.querySelector('#exp-pgn') as HTMLElement | null;
  if (pgnBtn) pgnBtn.onclick = () => download('eigene-linien.pgn', app.customLines.map((l) => `[Event "Aus Sparring ${l.addedAt.slice(0, 10)}"]\n${formatLine(l.sans, 'en').replace(/(\d+)\./g, '$1. ')} *\n`).join('\n'), 'application/x-chess-pgn');
  q('reset').onclick = () => sheet(`<h2>Alles zurücksetzen?</h2><p>Lernstand, Einstellungen und eigene Linien auf diesem Gerät werden gelöscht. Exportiere vorher, wenn du sie behalten willst.</p><div class="row"><button class="btn danger" id="yes">Löschen</button><button class="btn ghost" id="no">Abbrechen</button></div>`, (el, close) => {
    (el.querySelector('#yes') as HTMLElement).onclick = () => app.reset();
    (el.querySelector('#no') as HTMLElement).onclick = close;
  });
}

function download(name: string, data: string, type: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
