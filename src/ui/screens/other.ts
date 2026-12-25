import { app, DEFAULTS, type CoordMode } from '../../app';
import { notationHelp, testSound } from '../help';
import { canIgnoreMute } from '../sound';
import { STRUCTURES, exampleFen } from '../../core/structures';
import { gameCoverage } from '../../core/coverage';
import { Chess } from 'chess.js';
import { fullFen } from '../../core/fen';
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
      <header class="hero small"><div><h1>Pläne</h1><p>Was tun, wenn die gelernten Züge zu Ende sind? Die Stellung der Bauern verrät den Plan. Diese Bilder decken fast jede Königsinder-Partie ab. Tippe auf „So spielst du“ für Details.</p></div></header>
      <div class="plans">${STRUCTURES.map((s, i) => `
        <article class="card plan-card">
          <div class="mini board-frame"><div class="board" id="pb-${i}"></div></div>
          <div class="plan-t">
            <h2>${esc(s.name)}</h2>
            <p class="rule">${C.txt(s.rule)}</p>
            <details class="more"><summary>So spielst du</summary><ul>${s.points.map((p) => `<li>${C.txt(p)}</li>`).join('')}</ul></details>
            <span class="tag">${esc(C.tagName(s.tag))}</span>
          </div>
        </article>`).join('')}</div>
    </div>`;
  STRUCTURES.forEach((s, i) => {
    const b = new Board(root.querySelector(`#pb-${i}`) as HTMLElement, { viewOnly: true, coords: 'off', orientation: 'black' });
    b.set(exampleFen(s));
  });
}

const pctText = (p: number) => (p >= 0.1 ? `${Math.round(p * 100)} %` : `${(p * 100).toFixed(1).replace('.', ',')} %`);

export function coverageScreen(root: HTMLElement) {
  const rep = app.rep;
  const head = (p: string) => `<header class="hero small"><div><h1>Lücken</h1><p>${p}</p></div></header>`;
  if (!app.explorer) {
    root.innerHTML = `<div class="page">${head('Noch keine Lichess-Statistik vorhanden.')}</div>`;
    return;
  }
  const cov = gameCoverage(rep, app.explorer, app.bucket);
  const fetched = app.explorer.fetchedAt ? new Date(app.explorer.fetchedAt).toLocaleDateString('de-DE') : '';
  const gaps = cov.gaps.slice(0, 60);
  root.innerHTML = `
    <div class="page">
      ${head(`Weiße Züge, auf die dein Repertoire noch keine Antwort hat, sortiert nach Häufigkeit in Lichess-Partien deiner Stufe (${esc(bandText(app.settings.rating))}). Deine eigenen Partien zählen hier nicht.`)}
      <section class="card cov-stat"><p><b>${Math.round(cov.percent)} %</b> der Partien: Antwort bis Zug 6 oder bis zum Plan</p><div class="meter"><i style="width:${cov.percent}%"></i></div><p class="muted small">Der Rest verteilt sich auf viele seltene Züge. Du musst hier nichts tun, neue Antworten kommen mit Updates. Quelle: Lichess Blitz + Rapid${fetched ? `, Stand ${esc(fetched)}` : ''}.</p></section>
      <ol class="gaps">${gaps.map((g, i) => {
        const before = g.path.length ? formatLine(g.path, C.n()) : '';
        const mv = formatLine([...g.path, g.san], C.n()).split(' ').pop();
        return `<li><button class="gap" data-i="${i}">
          <span class="gap-path">${before ? `Nach ${esc(before)}` : 'Erster Zug'}</span>
          <span class="gap-m">Weiß spielt <b>${esc(mv ?? g.san)}</b></span>
          <span class="gap-s"><b>${pctText(g.prob)}</b>deiner Partien</span>
        </button></li>`;
      }).join('')}</ol>
    </div>`;
  root.querySelectorAll<HTMLElement>('.gap').forEach((el) => {
    el.onclick = () => {
      const g = gaps[Number(el.dataset.i)];
      const c = new Chess(fullFen(g.fen));
      const m = c.move(g.san);
      const total = g.white + g.draws + g.black || 1;
      sheet(`
        <h2>Weiß spielt ${esc(formatLine([...g.path, g.san], C.n()).split(' ').pop() ?? g.san)}</h2>
        <p class="muted">${esc(g.path.length ? formatLine([...g.path, g.san], C.n()) : formatLine([g.san], C.n()))}</p>
        <div class="mini board-frame gap-board"><div class="board" id="gap-b"></div></div>
        <p>Kommt in etwa ${pctText(g.prob)} deiner Partien vor. Die App ergänzt solche Züge mit Updates, du musst nichts tun.</p>
        <p class="muted small">Lichess: ${Math.round(g.share * 100)} % spielen hier diesen Zug (${g.games.toLocaleString('de-DE')} Partien). Weiß gewinnt ${Math.round((g.white / total) * 100)} %, Schwarz ${Math.round((g.black / total) * 100)} %.</p>
        <button class="btn primary xl" id="close">Schließen</button>
      `, (sh, close) => {
        const b = new Board(sh.querySelector('#gap-b') as HTMLElement, { viewOnly: true, coords: app.settings.coords, orientation: 'black' });
        b.set(c.fen(), m ? [m.from, m.to] : undefined);
        (sh.querySelector('#close') as HTMLElement).onclick = close;
      });
    };
  });
}

const apPick = (ms: number) => (ms >= 650 ? 900 : ms <= 300 ? 200 : 400);

export function settingsScreen(root: HTMLElement) {
  const s = app.settings;
  root.innerHTML = `
    <div class="page">
      <header class="hero small"><div><h1>Einstellungen</h1></div></header>

      <section class="card">
        <h2>Deine Stufe</h2>
        <label class="field"><span>Deine Elo (ungefähr)</span><input id="set-rating" type="number" inputmode="numeric" min="600" max="2800" step="50" value="${s.rating}"></label>
        <p class="muted">Weiß spielt wie Lichess-Spieler mit <b id="set-band">${esc(bandText(s.rating))}</b>. <span id="set-rnote">${esc(s.ratingNote || 'Das ist nur ein Startwert.')}</span></p>
        <p class="muted">Die Stufe ändert sich nur, wenn du hier etwas einträgst oder deine Wertung holst. Gelernte Eröffnungszüge zählen nicht dazu.</p>
        <div class="row">
          <label class="field grow"><span>Lichess-Name (optional)</span><input id="set-li" autocomplete="off" value="${esc(s.lichessName)}"></label>
          <button class="btn ghost" id="get-li">Wertung holen</button>
        </div>
        <div class="row">
          <label class="field grow"><span>Chess.com-Name (optional)</span><input id="set-cc" autocomplete="off" value="${esc(s.chesscomName)}"></label>
          <button class="btn ghost" id="get-cc">Wertung holen</button>
        </div>
      </section>

      <section class="card">
        <h2>Training</h2>
        <div class="field"><span>Neue Züge pro Tag</span>
          <div class="stepper"><button class="icon-btn" id="nl-m" aria-label="weniger">−</button><b id="nl-v">${s.dailyNewLimit}</b><button class="icon-btn" id="nl-p" aria-label="mehr">+</button></div></div>
        <div class="field"><span>Wie schnell Weiß zieht</span><div class="seg" id="set-ap">${([[900, 'Langsam'], [400, 'Normal'], [200, 'Schnell']] as const).map(([v, l]) => `<button data-v="${v}" aria-checked="${apPick(s.autoplayMs) === v}">${l}</button>`).join('')}</div></div>
        <label class="switch"><input type="checkbox" id="set-wait" ${s.waitAfterMove ? 'checked' : ''}><span>Nach meinem Zug warten, bis ich weitertippe (Knopf, Brett oder Enter)</span></label>
        <div class="field"><span>Notation</span><div class="seg" id="set-not"><button data-v="de" aria-checked="${s.notation === 'de'}">Deutsch (S L T D)</button><button data-v="en" aria-checked="${s.notation === 'en'}">Englisch (N B R Q)</button></div></div>
        <div class="field"><span>Feldnamen (a1 bis h8)</span><div class="seg" id="set-coords">${([['all', 'Auf jedem Feld'], ['edge', 'Nur am Rand'], ['off', 'Aus']] as const).map(([v, l]) => `<button data-v="${v}" aria-checked="${s.coords === v}">${l}</button>`).join('')}</div></div>
        <label class="switch"><input type="checkbox" id="set-words" ${s.moveWords ? 'checked' : ''}><span>Züge in Worten erklären („Bauer nach e5“)</span></label>
        <label class="switch"><input type="checkbox" id="set-eval" ${s.evalBar ? 'checked' : ''}><span>Sparring: Balken zeigt, wie du stehst</span></label>
        <label class="switch"><input type="checkbox" id="set-snd" ${s.sound ? 'checked' : ''}><span>Holzklang beim Ziehen</span></label>
        ${canIgnoreMute ? `<label class="switch"><input type="checkbox" id="set-mute" ${s.ignoreMute ? 'checked' : ''}><span>Ton auch, wenn das iPhone lautlos ist (hält Musik im Hintergrund an)</span></label>` : ''}
        <div class="row"><button class="btn ghost" id="snd-test">${icon('volume')}<span>Ton testen</span></button><button class="btn ghost" id="notation-help">${icon('help')}<span>Wie lese ich Züge?</span></button></div>
      </section>

      <section class="card">
        <h2>Laptop ↔ iPhone</h2>
        <p class="muted">Fortschritt als Datei sichern und auf dem anderen Gerät importieren (z. B. per AirDrop). Beim Import gilt jeweils der neuere Stand.</p>
        <div class="row">
          <button class="btn" id="exp">${icon('download')}<span>Exportieren</span></button>
          <label class="btn" for="imp">${icon('upload')}<span>Importieren</span></label>
          <input id="imp" type="file" accept="application/json,.json" hidden>
        </div>
        ${app.customLines.length ? `<button class="btn ghost" id="exp-pgn">${app.customLines.length} eigene Linien als PGN-Datei</button>` : ''}
      </section>

      <section class="card">
        <h2>Über die App</h2>
        <p class="muted small">Eigene Lern-App, keine Konten, keine Kosten. Daten: Lichess Opening Explorer und lichess-org/chess-openings (CC0). Brett: chessground (GPL-3.0), Regeln: chess.js (BSD-2), Wiederholung: ts-fsrs (MIT), Engine: Stockfish 19 (GPL-3.0). Figuren: cburnett (GPL).</p>
        <p class="muted small">Version vom ${__BUILD__}</p>
        <button class="btn danger ghost" id="reset">Alles zurücksetzen</button>
      </section>
    </div>`;
  const q = (id: string) => root.querySelector('#' + id) as HTMLInputElement;
  q('set-rating').onchange = async () => {
    const v = Math.max(600, Math.min(2800, Number(q('set-rating').value) || DEFAULTS.rating));
    await app.saveSettings({ rating: v, ratingNote: 'Von dir eingetragen.' });
    q('set-band').textContent = bandText(v);
    q('set-rnote').textContent = app.settings.ratingNote;
  };
  const fetchR = async (kind: 'li' | 'cc') => {
    const name = q(kind === 'li' ? 'set-li' : 'set-cc').value.trim();
    if (!name) return toast('Bitte zuerst einen Benutzernamen eintragen.');
    try {
      const r = kind === 'li' ? await fetchLichessRating(name) : await fetchChesscomRating(name);
      if (!r) return toast('Keine Wertung gefunden.', 'bad');
      await app.saveSettings({ rating: r.rating, ratingNote: r.detail, ...(kind === 'li' ? { lichessName: name } : { chesscomName: name }) });
      q('set-rating').value = String(r.rating);
      q('set-band').textContent = bandText(r.rating);
      q('set-rnote').textContent = r.detail;
      toast(r.detail, 'good');
    } catch { toast('Keine Verbindung. Später noch einmal versuchen.', 'bad'); }
  };
  q('get-li').onclick = () => fetchR('li');
  q('get-cc').onclick = () => fetchR('cc');
  const nl = (d: number) => { const v = Math.max(1, Math.min(50, app.settings.dailyNewLimit + d)); app.saveSettings({ dailyNewLimit: v }); q('nl-v').textContent = String(v); };
  q('nl-m').onclick = () => nl(-1);
  q('nl-p').onclick = () => nl(1);
  root.querySelectorAll<HTMLButtonElement>('#set-ap button').forEach((b) => (b.onclick = async () => {
    await app.saveSettings({ autoplayMs: Number(b.dataset.v) });
    root.querySelectorAll('#set-ap button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
  }));
  root.querySelectorAll<HTMLButtonElement>('#set-not button').forEach((b) => (b.onclick = async () => {
    await app.saveSettings({ notation: b.dataset.v as 'de' | 'en' });
    root.querySelectorAll('#set-not button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
  }));
  q('set-snd').onchange = () => app.saveSettings({ sound: q('set-snd').checked });
  if (canIgnoreMute) q('set-mute').onchange = () => app.saveSettings({ ignoreMute: q('set-mute').checked });
  root.querySelectorAll<HTMLButtonElement>('#set-coords button').forEach((b) => (b.onclick = async () => {
    await app.saveSettings({ coords: b.dataset.v as CoordMode });
    root.querySelectorAll('#set-coords button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
  }));
  q('set-words').onchange = () => app.saveSettings({ moveWords: q('set-words').checked });
  q('set-wait').onchange = () => app.saveSettings({ waitAfterMove: q('set-wait').checked });
  q('set-eval').onchange = () => app.saveSettings({ evalBar: q('set-eval').checked });
  q('snd-test').onclick = () => testSound();
  q('notation-help').onclick = () => notationHelp();
  q('exp').onclick = () => download(`schach-fortschritt-${new Date().toLocaleDateString('sv')}.json`, JSON.stringify(app.exportFile()), 'application/json');
  q('imp').onchange = async () => {
    const f = q('imp').files?.[0];
    if (!f) return;
    try {
      const st = await app.importFile(JSON.parse(await f.text()) as ExportFile);
      toast(`Importiert: ${st.added} neue, ${st.newer} aktualisierte Züge.`, 'good', 4000);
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
