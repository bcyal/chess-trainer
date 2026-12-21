import { notationHelp } from '../help';
import { app } from '../../app';
import { pickOpponentMove, type SparringMode } from '../../core/opponent';
import { normFen } from '../../core/fen';
import { cardId } from '../../core/scheduler';
import { knownMistake, ruleHints, threats } from '../../core/analysis';
import { detectStructure, GENERAL_RULE } from '../../core/structures';
import { weaknessMap } from '../../core/stats';
import { movesFor } from '../../core/explorer';
import { shortName } from '../../core/openings';
import { engine } from '../../engine/engine';
import { Board, uciToArrow } from '../board';
import { esc, sheet, sleep, toast } from '../dom';
import { icon } from '../icons';
import { sound, buzz } from '../sound';
import * as C from '../coach';
import { Chess } from 'chess.js';

const MODES: { id: SparringMode; name: string; text: string }[] = [
  { id: 'rep', name: 'Repertoire', text: 'Weiß bleibt in deinen Linien und wählt so oft wie echte Spieler. Zum Üben des Gelernten.' },
  { id: 'realistic', name: 'Realistisch', text: 'Weiß zieht wie echte Spieler deiner Stufe, auch Züge, für die du noch keine Linie hast (z. B. 1.e4).' },
  { id: 'broad', name: 'Breit', text: 'Jeder Zug, den mindestens 1 % spielen, kommt gleich oft. Auch Seltenes.' },
  { id: 'weak', name: 'Schwächen', text: 'Weiß steuert die Stellungen an, in denen du oft danebenliegst.' },
];

export function bandText(r: number) { const b = app.bucket; return `${b}–${b + 199}`; }

export function sparringSetup(root: HTMLElement, go: (to: string) => void) {
  const s = app.settings;
  const hasData = !!app.explorer;
  root.innerHTML = `
    <div class="page">
      <header class="hero small"><div><h1>Sparring</h1><p>Eine ganze Partie ab Zug 1. Weiß zieht wie Lichess-Spieler deiner Stufe. Wenn dein Repertoire endet, übernimmt der Computer (Stockfish).</p></div></header>
      <section class="card">
        <h2>Gegner</h2>
        <div class="seg grid2" role="radiogroup" id="sp-mode">${MODES.map((m) => `<button role="radio" aria-checked="${m.id === s.sparringMode}" data-m="${m.id}">${m.name}</button>`).join('')}</div>
        <p class="muted" id="sp-mtext">${esc(MODES.find((m) => m.id === s.sparringMode)!.text)}</p>
      </section>
      <section class="card row-card">
        <div><h2>Deine Stufe</h2><p class="big-num">${esc(bandText(s.rating))}</p><p class="muted">${esc(s.ratingNote || 'Passt sich nach Sparring-Partien selbst an.')}</p></div>
        <button class="btn ghost" id="sp-set">Ändern</button>
      </section>
      ${hasData ? '' : `<section class="card warn"><p><b>Noch keine Lichess-Statistik.</b> Weiß spielt dann nur Züge aus deinem Repertoire.</p></section>`}
      <button class="btn primary xl" id="sp-go">${icon('play')}<span>Partie starten</span></button>
    </div>`;
  root.querySelectorAll<HTMLButtonElement>('#sp-mode button').forEach((b) => (b.onclick = async () => {
    await app.saveSettings({ sparringMode: b.dataset.m as SparringMode });
    root.querySelectorAll('#sp-mode button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
    root.querySelector('#sp-mtext')!.textContent = MODES.find((m) => m.id === b.dataset.m)!.text;
  }));
  (root.querySelector('#sp-set') as HTMLElement).onclick = () => go('#/settings');
  (root.querySelector('#sp-go') as HTMLElement).onclick = () => go('#/sparring/play');
}

interface Deviation { path: string[]; fen: string; san: string; share: number; reason: 'white' | 'end' }

export class Sparring {
  private board!: Board;
  private alive = true;
  private inBook = true;
  private sans: string[] = [];
  private fens: string[] = [];
  private hits = 0;
  private tries = 0;
  private deviation: Deviation | null = null;
  private suggestion: Promise<string | undefined> | null = null;
  private weak = weaknessMap(app.logs);
  private levelMsg = '';
  private finished = false;

  constructor(private root: HTMLElement, private onExit: () => void) {
    this.render();
    this.loop();
  }

  destroy() { this.alive = false; this.board?.stopWaiting(); this.board?.destroy(); }
  private $(s: string) { return this.root.querySelector(s) as HTMLElement; }

  private render() {
    const m = MODES.find((x) => x.id === app.settings.sparringMode)!;
    this.root.innerHTML = `
      <div class="train">
        <header class="t-top">
          <button class="icon-btn" id="s-back" aria-label="Zurück">${icon('back')}</button>
          <div class="t-title"><b id="s-name">Sparring</b><span>Stufe ${esc(bandText(app.settings.rating))} · ${esc(m.name)}</span></div>
          <span class="t-count" id="s-score"></span>
          <button class="icon-btn" id="s-help" aria-label="Wie lese ich Züge?" title="Wie lese ich Züge?">${icon('help')}</button>
        </header>
        <div class="t-progress book"><i id="s-bar"></i></div>
        <div class="t-main">
          <div class="board-frame"><div class="board" id="s-board"></div></div>
          <aside class="t-side">
            <div class="moves scroll" id="s-moves"></div>
            <div class="coach" id="s-coach" aria-live="polite"></div>
            <div class="t-actions">
              <button class="btn ghost" id="s-end">${icon('flag')}<span>Partie beenden</span></button>
            </div>
          </aside>
        </div>
      </div>`;
    this.board = new Board(this.$('#s-board'), { orientation: app.rep.color === 'b' ? 'black' : 'white', coords: app.settings.coords });
    this.$('#s-back').onclick = () => { this.destroy(); this.onExit(); };
    this.$('#s-help').onclick = () => notationHelp();
    this.$('#s-end').onclick = () => this.finish('Partie beendet');
    this.board.set(app.rep.rootFen);
    this.fens = [normFen(this.board.fen)];
  }

  private coach(h: string) { this.$('#s-coach').innerHTML = h; }
  private score() {
    this.$('#s-score').textContent = this.tries ? `${this.hits}/${this.tries} ✓` : '';
    this.$('#s-score').title = 'Richtige Repertoire-Züge';
    const name = app.nameOf(this.fens);
    if (name) this.$('#s-name').innerHTML = C.txt(shortName(name.name));
  }
  private moves() {
    const el = this.$('#s-moves');
    el.innerHTML = this.sans.map((s, i) => `<span class="chip ${i === this.sans.length - 1 ? 'cur' : ''} ${this.bookUntil !== null && i >= this.bookUntil ? 'off' : ''}">${esc(C.moveLabel(i, s))}</span>`).join('');
    el.querySelector('.cur')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }
  private bookUntil: number | null = null;

  private push(san: string) {
    const m = this.board.play(san);
    this.sans.push(m.san);
    this.fens.push(normFen(this.board.fen));
    this.moves();
    return m;
  }

  private async loop() {
    const rep = app.rep;
    const my = rep.color;
    let oppHtml = '';
    await sleep(400);
    while (this.alive) {
      const chess = this.board.chess;
      if (chess.isGameOver()) {
        const res = chess.isCheckmate() ? (chess.turn() === my ? 'Matt, Weiß gewinnt.' : 'Matt! Du gewinnst.') : 'Remis.';
        this.finish(res);
        return;
      }
      const fen = normFen(chess.fen());
      const ply = this.sans.length;

      if (chess.turn() !== my) {
        // ---- Weiß am Zug ----
        await sleep(app.settings.autoplayMs + 150);
        if (!this.alive) return;
        if (this.inBook) {
          const choice = pickOpponentMove(fen, rep, app.explorer, app.bucket, app.settings.sparringMode, (f) => this.weak.get(cardId(rep.id, f)) ?? 0);
          if (!choice) { this.leaveBook('end'); continue; }
          this.push(choice.san);
          this.score();
          const shown = choice.candidates.slice(0, 4);
          if (!shown.some((c) => c.uci === choice.uci)) { const ch = choice.candidates.find((c) => c.uci === choice.uci); if (ch) shown.push(ch); }
          const stats = shown.map((c) => `<span class="${c.uci === choice.uci ? 'on' : ''}">${esc(C.san(c.san))} ${Math.round(c.share * 100)} %</span>`).join('');
          const repMove = rep.positions[fen]?.moves.find((m) => m.uci === choice.uci);
          oppHtml = C.oppCard(ply, choice.san, repMove?.expl, choice.share ? `<span class="badge">${Math.round(choice.share * 100)} % deiner Stufe</span>` : '')
            + (stats ? `<div class="freq">${stats}</div>` : '');
          const after = normFen(this.board.fen);
          const hasAnswer = rep.positions[after]?.moves.some((m) => m.by === 'me');
          // Zugumstellung: anderer Weg, aber bekannte Stellung → weiter im Buch
          if (!choice.inBook && hasAnswer) {
            oppHtml += `<div class="cc book"><div class="cc-ic">${icon('repeat')}</div><div class="cc-b"><div class="cc-h"><b>Zugumstellung</b></div><p>Andere Zugfolge, aber diese Stellung kennst du. Weiter wie im Repertoire.</p></div></div>`;
          }
          if (!hasAnswer) {
            this.deviation = { path: this.sans.slice(0, -1), fen, san: choice.san, share: choice.share, reason: choice.inBook ? 'end' : 'white' };
            this.leaveBook(choice.inBook ? 'end' : 'white', oppHtml);
            continue;
          }
          this.coach(oppHtml + C.promptCard('Dein Zug'));
        } else {
          this.coach(`<div class="cc opp"><div class="cc-ic">${icon('zap')}</div><div class="cc-b"><div class="cc-h"><b>Stockfish denkt …</b></div></div></div>`);
          const uci = await engine.play(chess.fen(), app.settings.rating).catch(() => '');
          if (!this.alive) return;
          const legal = chess.moves({ verbose: true });
          const m = legal.find((x) => x.from + x.to + (x.promotion ?? '') === uci) ?? legal[Math.floor(Math.random() * legal.length)];
          this.push(m.san);
          const warn = threats(this.board.fen);
          this.coach(this.lastVerdict + C.oppCard(ply, m.san)
            + (warn.length ? `<div class="cc bad"><div class="cc-ic">${icon('zap')}</div><div class="cc-b"><div class="cc-h"><b>Achtung</b></div><p>${warn.map(esc).join(' ')}</p></div></div>` : '')
            + C.promptCard('Dein Zug', this.planLine()));
        }
        continue;
      }

      // ---- Ich bin am Zug ----
      const pos = rep.positions[fen];
      const expected = this.inBook ? (pos?.moves.filter((m) => m.by === 'me') ?? []) : [];
      if (this.inBook && !expected.length) { this.leaveBook('end'); continue; }
      const t0 = performance.now();
      let first = true;
      const fullBefore = chess.fen();
      for (;;) {
        const mv = await this.board.waitForMove();
        if (!this.alive) return;
        if (!this.inBook) {
          this.sans.push(mv.san); this.fens.push(normFen(this.board.fen)); this.moves();
          const again = await this.judge(fullBefore, mv.from + mv.to + (mv.promotion ?? ''), ply, mv.san);
          if (!this.alive) return;
          if (again) { this.board.undo(); this.sans.pop(); this.fens.pop(); this.moves(); this.coach(C.promptCard('Dein Zug', 'Versuch einen besseren Zug.')); continue; }
          break;
        }
        const uci = mv.from + mv.to + (mv.promotion ?? '');
        const hit = expected.find((m) => m.uci === uci);
        if (hit) {
          const ms = performance.now() - t0;
          this.sans.push(mv.san); this.fens.push(normFen(this.board.fen)); this.moves();
          this.board.arrows([]);
          if (first) {
            this.hits++; this.tries++;
            this.board.flash('good'); sound.good(); buzz(15);
            await app.grade(fen, true, ms, 'sparring');
            await this.growth(true);
          }
          this.coach(oppHtml + C.goodCard(ply, mv.san, hit.expl, first ? 'Richtig' : 'Jetzt richtig'));
          this.score();
          break;
        }
        if (first) {
          this.tries++;
          await app.grade(fen, false, performance.now() - t0, 'sparring');
          await this.growth(false);
          this.score();
        }
        first = false;
        this.board.flash('bad'); sound.bad(); buzz([30, 40, 30]);
        const mistake = knownMistake(pos, uci);
        this.coach(C.badCard(ply, mv.san, expected.map((m) => m.san), mistake, mistake ? [] : ruleHints(fen, uci)));
        C.engineVerdict(fen, uci, expected[0].uci, () => this.root.querySelector('#eng'));
        await sleep(1400);
        if (!this.alive) return;
        this.board.undo();
        this.board.arrows([uciToArrow(expected[0].uci, 'good')]);
      }
      this.bar();
    }
  }

  private lastVerdict = '';

  /** Aktueller Plan als kurze Zeile (Struktur kann sich während der Partie ändern). */
  private planLine(): string {
    const p = this.plan();
    return `<b>Plan${p.name ? ` (${esc(p.name)})` : ''}:</b> ${C.txt(p.text)}`;
  }

  /** Plan der zuletzt erreichten Repertoire-Stellung; sonst Bauernstruktur; sonst allgemeine Regel. */
  private plan(): { name: string; text: string } {
    const until = this.bookUntil ?? this.fens.length - 1;
    for (let i = Math.min(until, this.fens.length - 1); i >= 0; i--) {
      const p = app.rep.positions[this.fens[i]]?.plan;
      if (p) return { name: '', text: p };
    }
    const st = detectStructure(normFen(this.board.fen));
    return st ? { name: st.name, text: st.rule } : { name: '', text: GENERAL_RULE };
  }

  /**
   * Meinen Zug nach dem Repertoire mit dem Computer bewerten.
   * Gibt true zurück, wenn ich den Zug zurücknehmen will.
   */
  private async judge(fullBefore: string, uci: string, ply: number, san: string): Promise<boolean> {
    const head = (badge: string) => `<div class="cc-h"><b>${esc(C.moveLabel(ply, san))}</b>${badge}</div>`;
    this.coach(`<div class="cc opp"><div class="cc-ic">${icon('zap')}</div><div class="cc-b">${head('')}<p class="shimmer">Der Computer prüft deinen Zug …</p></div></div>`);
    let best: { uci: string; cp: number } | null = null, mine: number | null = null;
    try {
      const b = await engine.analyse(fullBefore, { movetime: 500 });
      if (b.lines[0]) best = { uci: b.best, cp: b.lines[0].cp };
      if (best && best.uci === uci) mine = best.cp;
      else {
        const a = await engine.analyse(this.board.fen, { movetime: 500 });
        if (a.lines[0]) mine = -a.lines[0].cp;
      }
    } catch { /* Computer nicht verfügbar */ }
    if (!this.alive) return false;
    if (!best || mine === null) { this.lastVerdict = ''; return false; }
    const loss = Math.max(0, Math.min(1000, best.cp - mine));
    let bestSan = '';
    try { bestSan = new Chess(fullBefore).move({ from: best.uci.slice(0, 2), to: best.uci.slice(2, 4), promotion: (best.uci[4] as 'q') ?? 'q' }).san; } catch { /* egal */ }
    const stand = mine > 150 ? 'Du stehst besser.' : mine < -150 ? 'Weiß steht besser.' : 'Die Stellung ist ausgeglichen.';
    const lvl = best.uci === uci ? { cls: 'good', ic: 'check', b: 'Bester Zug', bad: false }
      : loss < 40 ? { cls: 'good', ic: 'check', b: 'Guter Zug', bad: false }
      : loss < 100 ? { cls: 'opp', ic: 'bulb', b: 'Ungenau', bad: false }
      : loss < 250 ? { cls: 'bad', ic: 'x', b: 'Fehler', bad: true }
      : { cls: 'bad', ic: 'x', b: 'Grober Fehler', bad: true };
    const better = best.uci !== uci && loss >= 40 && bestSan ? `<p>Besser war <b>${esc(C.moveLabel(ply, bestSan))}</b>.</p>` : '';
    const why = lvl.bad ? ruleHints(fullBefore, uci).slice(0, 1).map((h) => `<p>${esc(h)}</p>`).join('') : '';
    this.lastVerdict = `<div class="cc ${lvl.cls}"><div class="cc-ic">${icon(lvl.ic)}</div><div class="cc-b">${head(`<span class="badge ${lvl.bad ? 'bad' : lvl.cls === 'good' ? 'good' : ''}">${lvl.b}</span>`)}${better}${why}<p class="muted">${stand}</p></div></div>`;
    if (lvl.bad) { this.board.flash('bad'); sound.bad(); }
    if (!lvl.bad) { this.coach(this.lastVerdict); return false; }
    return new Promise((res) => {
      this.coach(this.lastVerdict + `<div class="row"><button class="btn primary" id="s-undo">${icon('back')}<span>Zurücknehmen</span></button><button class="btn ghost" id="s-on">Weiterspielen</button></div>`);
      (this.$('#s-undo')).onclick = () => { this.lastVerdict = ''; res(true); };
      (this.$('#s-on')).onclick = () => res(false);
    });
  }

  private bar() {
    const bookPlies = this.bookUntil ?? this.sans.length;
    (this.$('#s-bar') as HTMLElement).style.width = `${Math.min(100, (bookPlies / 24) * 100)}%`;
  }

  private async growth(ok: boolean) {
    const ch = await app.sparringResult(ok);
    if (ch) {
      this.levelMsg = ch > 0 ? `Stark! Deine Stufe steigt auf ${bandText(app.settings.rating)}.` : `Deine Stufe sinkt auf ${bandText(app.settings.rating)}, damit die Gegner besser passen.`;
      toast(this.levelMsg, ch > 0 ? 'good' : 'info', 4000);
      if (ch > 0) sound.levelUp();
    }
  }

  /** Ab hier keine Theorie mehr: sagen, benennen, Plan zeigen, Vorschlag rechnen. */
  private leaveBook(reason: 'white' | 'end', oppHtml = '') {
    this.inBook = false;
    this.bookUntil = this.sans.length - (reason === 'white' ? 1 : 0);
    this.moves();
    this.bar();
    const name = app.nameOf(this.fens);
    const head = reason === 'white'
      ? `<b>Weiß spielt etwas, das dein Repertoire noch nicht kennt</b>`
      : `<b>Hier endet dein Repertoire</b>`;
    this.coach(`<div class="cc book"><div class="cc-ic">${icon('compass')}</div><div class="cc-b">
      <div class="cc-h">${head}</div>
      ${name ? `<p class="muted">${C.txt(name.name)}</p>` : ''}
      <p>${this.planLine()}</p>
      <p class="muted">Ab jetzt spielt der Computer (Stockfish) auf deiner Stufe. Er bewertet jeden deiner Züge.</p>
    </div></div>` + oppHtml);
    sound.check();
    if (reason === 'white' && this.board.chess.turn() === app.rep.color) {
      const f = this.board.fen;
      this.suggestion = engine.analyse(f, { depth: 16 }).then((r) => r.best).catch(() => undefined);
    }
  }

  private finish(result: string) {
    if (!this.alive || this.finished) return;
    this.finished = true;
    this.board.stopWaiting();
    const dev = this.deviation && this.deviation.reason === 'white' ? this.deviation : null;
    const devPly = dev ? dev.path.length : 0;
    sheet(`
      <h2>${esc(result)}</h2>
      <div class="sum"><div><b>${this.tries ? Math.round((this.hits / this.tries) * 100) : 0} %</b><span>richtig</span></div><div><b>${this.hits}/${this.tries}</b><span>deine Züge</span></div><div><b>${Math.ceil((this.bookUntil ?? this.sans.length) / 2)}</b><span>Repertoire bis Zug</span></div></div>
      ${this.levelMsg ? `<p class="note good">${esc(this.levelMsg)}</p>` : ''}
      ${dev ? `<div class="card inset" id="dev">
        <p>Weiß spielte <b>${esc(C.moveLabel(devPly, dev.san))}</b>${dev.share ? ` (${Math.round(dev.share * 100)} % deiner Stufe)` : ''}. Darauf hast du noch keine Antwort.</p>
        <p id="sug"><span class="shimmer">Der Computer sucht die beste Antwort …</span></p>
      </div>` : ''}
      <div class="row"><button class="btn primary" id="again">${icon('repeat')}<span>Neue Partie</span></button><button class="btn ghost" id="close">Fertig</button></div>
    `, (el, close) => {
      const done = () => { close(); this.destroy(); this.onExit(); };
      (el.querySelector('#close') as HTMLElement).onclick = done;
      (el.querySelector('#again') as HTMLElement).onclick = () => { close(); this.destroy(); this.root.innerHTML = ''; new Sparring(this.root, this.onExit); };
      if (dev) this.fillSuggestion(el, dev, devPly);
    });
  }

  private async fillSuggestion(el: HTMLElement, dev: Deviation, devPly: number) {
    const c = new Chess();
    for (const s of [...dev.path, dev.san]) c.move(s);
    const sug = await (this.suggestion ?? engine.analyse(c.fen(), { depth: 14 }).then((r) => r.best)).catch(() => undefined);
    const box = el.querySelector('#dev');
    if (!box) return;
    let sugSan = '';
    try { if (sug) sugSan = new Chess(c.fen()).move({ from: sug.slice(0, 2), to: sug.slice(2, 4), promotion: 'q' }).san; } catch { /* egal */ }
    if (!sugSan) { box.querySelector('#sug')!.textContent = 'Der Computer ist gerade nicht verfügbar.'; return; }
    const ex = movesFor(app.explorer, normFen(c.fen()), app.bucket).moves.find((m) => m.san === sugSan);
    const exText = ex ? ` In deiner Stufe gespielt: ${Math.round(ex.share * 100)} %, Schwarz gewinnt ${Math.round((ex.black / ex.games) * 100)} %.` : '';
    box.querySelector('#sug')!.innerHTML = `Der Computer schlägt <b>${esc(C.moveLabel(devPly + 1, sugSan))}</b> vor.${esc(exText)}</p>
      <p class="q">Diesen Zug als neue Linie aufnehmen?</p>
      <div class="row"><button class="btn primary" id="add">Aufnehmen</button><button class="btn ghost" id="skip">Nein danke</button></div>`;
    (box.querySelector('#add') as HTMLElement).onclick = async () => {
      const i = dev.path.length;
      await app.addCustomLine([...dev.path, dev.san, sugSan], {
        [i]: `Weiß will: eine Nebenvariante, die du im Sparring getroffen hast${dev.share ? ` (${Math.round(dev.share * 100)} % deiner Stufe)` : ''}.`,
        [i + 1]: `Warum: Vorschlag des Computers (Stockfish), noch ohne eigene Erklärung. #Neu`,
      });
      toast('Neue Linie aufgenommen. Sie erscheint beim Lernen.', 'good');
      box.innerHTML = '<p class="note good">Aufgenommen. Du findest sie unter „Lernen“.</p>';
    };
    (box.querySelector('#skip') as HTMLElement).onclick = () => box.remove();
  }
}
