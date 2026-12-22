import { notationHelp } from '../help';
import { app } from '../../app';
import { pickOpponentMove, type SparringMode } from '../../core/opponent';
import { fullFen, normFen } from '../../core/fen';
import { cardId } from '../../core/scheduler';
import { material } from '../../core/material';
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
import { Chess, type PieceSymbol } from 'chess.js';

const MODES: { id: SparringMode; name: string; text: string }[] = [
  { id: 'rep', name: 'Nur meine Linien', text: 'Empfohlen. Weiß bleibt in deinen Linien, zuerst in denen, die du schon gelernt hast. Neue Stellungen probierst du erst selbst.' },
  { id: 'realistic', name: 'Realistisch', text: 'Weiß zieht wie echte Spieler deiner Stufe, auch seltene Züge, für die du noch keine Linie hast.' },
  { id: 'broad', name: 'Breit', text: 'Jeder Zug, den mindestens 1 % spielen, kommt gleich oft. Auch Seltenes.' },
  { id: 'weak', name: 'Schwächen', text: 'Weiß steuert die Stellungen an, in denen du oft danebenliegst.' },
];

/** Figuren in der Leiste: CSS-Klasse der Brettfiguren, Einzahl, Mehrzahl */
const PIECES: Record<PieceSymbol, [string, string, string]> = {
  q: ['queen', 'Dame', 'Damen'], r: ['rook', 'Turm', 'Türme'], b: ['bishop', 'Läufer', 'Läufer'],
  n: ['knight', 'Springer', 'Springer'], p: ['pawn', 'Bauer', 'Bauern'], k: ['king', 'König', 'Könige'],
};

/** Bewertung in Worten aus deiner Sicht; cp aus Sicht von Weiß. */
function evalSentence(cpWhite: number): string {
  const mate = Math.abs(cpWhite) >= 50000;
  const num = (Math.abs(cpWhite) / 100).toFixed(1).replace('.', ',');
  const mineCp = app.rep.color === 'w' ? cpWhite : -cpWhite;
  const who = mineCp >= 0 ? 'Du stehst' : 'Weiß steht';
  const a = Math.abs(mineCp);
  return mate ? (mineCp > 0 ? 'Du kannst mattsetzen.' : 'Weiß kann mattsetzen.')
    : a < 50 ? 'Die Stellung ist ausgeglichen.' : a < 150 ? `${who} etwas besser (${num}).` : a < 400 ? `${who} klar besser (${num}).` : `${who} auf Gewinn (${num}).`;
}

const LENGTHS: { id: 'opening' | 'full'; name: string; text: string }[] = [
  { id: 'opening', name: 'Nur Eröffnung', text: 'Empfohlen. Endet 5 Züge nach deinem Repertoire, dann siehst du, wo du gut standst und wo es gekippt ist.' },
  { id: 'full', name: 'Ganze Partie', text: 'Spiel bis zum Matt oder Remis. Beenden kannst du jederzeit.' },
];

/** Wie viele Halbzüge nach dem Repertoire „Nur Eröffnung“ noch weiterspielt */
const OPENING_EXTRA_PLIES = 10;

export function bandText(r: number) { const b = app.bucket; return `${b}–${b + 199}`; }

export function sparringSetup(root: HTMLElement, go: (to: string) => void) {
  const s = app.settings;
  const hasData = !!app.explorer;
  root.innerHTML = `
    <div class="page">
      <header class="hero small"><div><h1>Sparring</h1><p>Teste dein Gelerntes in einer Partie ab Zug 1. Nach deinem Repertoire übernimmt der Computer.</p></div></header>
      <section class="card">
        <h2>Gegner</h2>
        <div class="seg grid2" role="radiogroup" id="sp-mode">${MODES.map((m) => `<button role="radio" aria-checked="${m.id === s.sparringMode}" data-m="${m.id}">${m.name}</button>`).join('')}</div>
        <p class="muted" id="sp-mtext">${esc(MODES.find((m) => m.id === s.sparringMode)!.text)}</p>
      </section>
      <section class="card">
        <h2>Länge</h2>
        <div class="seg" role="radiogroup" id="sp-len">${LENGTHS.map((l) => `<button role="radio" aria-checked="${l.id === s.sparringLength}" data-l="${l.id}">${l.name}</button>`).join('')}</div>
        <p class="muted" id="sp-ltext">${esc(LENGTHS.find((l) => l.id === s.sparringLength)!.text)}</p>
      </section>
      <button class="btn primary xl" id="sp-go">${icon('play')}<span>Partie starten</span></button>
      <section class="card row-card">
        <div><h2>Deine Stufe</h2><p class="big-num">${esc(bandText(s.rating))}</p><p class="muted">${esc(s.ratingNote || 'Passt sich nach Sparring-Partien selbst an.')}</p></div>
        <button class="btn ghost" id="sp-set">Ändern</button>
      </section>
      ${hasData ? '' : `<section class="card warn"><p><b>Noch keine Lichess-Statistik.</b> Weiß spielt dann nur Züge aus deinem Repertoire.</p></section>`}
    </div>`;
  root.querySelectorAll<HTMLButtonElement>('#sp-mode button').forEach((b) => (b.onclick = async () => {
    await app.saveSettings({ sparringMode: b.dataset.m as SparringMode });
    root.querySelectorAll('#sp-mode button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
    root.querySelector('#sp-mtext')!.textContent = MODES.find((m) => m.id === b.dataset.m)!.text;
  }));
  root.querySelectorAll<HTMLButtonElement>('#sp-len button').forEach((b) => (b.onclick = async () => {
    await app.saveSettings({ sparringLength: b.dataset.l as 'opening' | 'full' });
    root.querySelectorAll('#sp-len button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
    root.querySelector('#sp-ltext')!.textContent = LENGTHS.find((l) => l.id === b.dataset.l)!.text;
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
  /** Repertoire-Züge, die neu waren und nur gezeigt wurden (zählen nicht) */
  private shown = 0;
  /** Neue Stellungen, deren Zug du selbst gefunden hast (jetzt gelernt) */
  private found = 0;

  /** In wie vielen anderen gelernten Stellungen du denselben Zug spielst (z. B. O-O) */
  private knownElsewhere(san: string, fen: string): number {
    let n = 0;
    for (const c of app.cards.values()) {
      if (c.repId !== app.rep.id || c.fen === fen) continue;
      if (app.rep.positions[c.fen]?.moves.some((m) => m.by === 'me' && m.san === san)) n++;
    }
    return n;
  }
  private tries = 0;
  private deviation: Deviation | null = null;
  private suggestion: Promise<string | undefined> | null = null;
  private weak = weaknessMap(app.logs);
  private levelMsg = '';
  private finished = false;
  /** Hinweis „Ab hier freies Spiel“: bleibt bis zu meinem nächsten Zug stehen. */
  private bookNote = '';
  /** Bewertungen nach dem Buch */
  private after = { inacc: 0, mistake: 0, blunder: 0, good: 0 };

  constructor(private root: HTMLElement, private onExit: () => void) {
    this.render();
    this.loop();
  }

  destroy() { this.alive = false; this.board?.stopWaiting(); this.board?.destroy(); }
  private $(s: string) { return this.root.querySelector(s) as HTMLElement; }

  private render() {
    const m = MODES.find((x) => x.id === app.settings.sparringMode)!;
    this.root.innerHTML = `
      <div class="train with-caps">
        <header class="t-top">
          <button class="icon-btn" id="s-back" aria-label="Zurück">${icon('back')}</button>
          <div class="t-title"><b id="s-name">Sparring</b><span>Stufe ${esc(bandText(app.settings.rating))} · ${esc(m.name)}</span></div>
          <span class="t-count" id="s-score"></span>
          <button class="icon-btn" id="s-help" aria-label="Wie lese ich Züge?" title="Wie lese ich Züge?">${icon('help')}</button>
        </header>
        <div class="t-progress book"><i id="s-bar"></i></div>
        <div class="t-main">
          <div class="board-col">
          <div class="caps cg-wrap" id="s-caps-opp" role="img"></div>
          <div class="board-frame${app.settings.evalBar ? ' has-eval' : ''}">${app.settings.evalBar
            ? `<button class="evalbar${app.rep.color === 'w' ? ' flip' : ''}" id="s-eval" type="button" aria-label="Bewertung"><i style="height:50%"></i><span></span></button>` : ''}<div class="board" id="s-board"></div></div>
          <div class="caps cg-wrap" id="s-caps-me" role="img"></div>
          </div>
          <aside class="t-side">
            <div class="moves scroll" id="s-moves"></div>
            <div class="coach" id="s-coach" aria-live="polite"></div>
            <div class="t-actions">
              <button class="btn ghost" id="s-end">${icon('flag')}<span>Partie beenden</span></button>
              <button class="btn primary hidden" id="s-undo">${icon('back')}<span>Zurücknehmen</span></button>
              <button class="btn ghost hidden" id="s-on">Trotzdem weiter</button>
            </div>
          </aside>
        </div>
      </div>`;
    this.board = new Board(this.$('#s-board'), { orientation: app.rep.color === 'b' ? 'black' : 'white', coords: app.settings.coords });
    this.$('#s-back').onclick = () => { this.destroy(); this.onExit(); };
    this.$('#s-help').onclick = () => notationHelp();
    this.$('#s-end').onclick = () => this.finish('Partie beendet');
    const ev = this.root.querySelector<HTMLElement>('#s-eval');
    if (ev) ev.onclick = () => toast(`Computer: ${this.evalWords}`, 'info', 3500);
    this.board.onChange = () => this.renderCaps(this.board.fen);
    this.board.set(app.rep.rootFen);
    this.fens = [normFen(this.board.fen)];
    C.bindPeek(this.$('#s-moves'), this.board, () => app.rep.rootFen);
    // Balken und geschlagene Figuren zeigen beim Ansehen die angesehene Stellung, danach wieder die aktuelle
    const clearChips = this.board.onUnpeek;
    this.board.onUnpeek = () => { clearChips?.(); this.renderCaps(this.board.fen); this.root.querySelector('#s-eval')?.classList.remove('busy'); if (this.liveCp !== null) this.renderBar(this.liveCp); };
    this.board.onPeek = (fen) => { this.renderCaps(fen); this.peekEval(fen); };
  }

  /** Leisten am Brett: was jede Seite bis zu dieser Stellung geschlagen hat und wer nach Punkten vorne liegt. */
  private renderCaps(fen: string) {
    const mat = material(this.board.chess.history({ verbose: true }), fen);
    const me = app.rep.color;
    for (const side of ['w', 'b'] as const) {
      const el = this.$(side === me ? '#s-caps-me' : '#s-caps-opp');
      const lead = side === 'w' ? mat.lead : -mat.lead;
      const groups = [...new Set(mat[side])].map((t) => ({ t, n: mat[side].filter((x) => x === t).length }));
      const taken = side === 'w' ? 'black' : 'white';
      el.innerHTML = (groups.length ? `<span class="caps-p">${groups.map((g) => `<i>${`<piece class="${PIECES[g.t][0]} ${taken}"></piece>`.repeat(g.n)}</i>`).join('')}</span>` : '')
        + (lead > 0 ? `<b>+${lead}</b>` : '');
      const name = side === 'w' ? 'Weiß' : 'Schwarz';
      const list = groups.map((g) => `${g.n} ${PIECES[g.t][g.n === 1 ? 1 : 2]}`).join(', ') || 'noch nichts';
      el.setAttribute('aria-label', `${side === me ? 'Du hast' : `${name} hat`} geschlagen: ${list}.`
        + (lead > 0 ? ` ${side === me ? 'Du liegst' : `${name} liegt`} ${lead} ${lead === 1 ? 'Punkt' : 'Punkte'} vorne.` : ''));
    }
  }

  private coach(h: string) { const c = this.$('#s-coach'); c.innerHTML = h; c.scrollTop = 0; }
  private score() {
    this.$('#s-score').textContent = this.tries ? `Buch ${this.hits}/${this.tries}` : '';
    this.$('#s-score').title = 'Repertoire-Züge auf Anhieb richtig';
    const name = app.nameOf(this.fens);
    if (name) this.$('#s-name').innerHTML = C.txt(shortName(name.name));
  }
  private moves() {
    const el = this.$('#s-moves');
    this.evalNow();
    el.innerHTML = this.sans.map((s, i) => `<span class="chip ${i === this.sans.length - 1 ? 'cur' : ''} ${this.bookUntil !== null && i >= this.bookUntil ? 'off' : ''}" data-i="${i}" role="button">${esc(C.moveLabel(i, s))}</span>`).join('');
    C.centerChip(el);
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
    let lastOppSlim = '';
    await sleep(400);
    while (this.alive) {
      const chess = this.board.chess;
      if (chess.isGameOver()) {
        const res = chess.isCheckmate() ? (chess.turn() === my ? 'Matt, Weiß gewinnt.' : 'Matt! Du gewinnst.') : 'Remis.';
        this.finish(res);
        return;
      }
      if (!this.inBook && app.settings.sparringLength === 'opening' && this.bookUntil !== null
        && this.sans.length - this.bookUntil >= OPENING_EXTRA_PLIES && chess.turn() !== my) {
        this.finish('Eröffnung geschafft');
        return;
      }
      const fen = normFen(chess.fen());
      const ply = this.sans.length;

      if (chess.turn() !== my) {
        // ---- Weiß am Zug ----
        await sleep(app.settings.autoplayMs + 150);
        if (!this.alive) return;
        if (this.inBook) {
          const choice = pickOpponentMove(fen, rep, app.explorer, app.bucket, app.settings.sparringMode, (f) => this.weak.get(cardId(rep.id, f)) ?? 0, Math.random, (f) => !!app.card(f));
          if (!choice) { this.leaveBook('end'); continue; }
          this.push(choice.san);
          this.score();
          const shown = choice.candidates.slice(0, 4);
          if (!shown.some((c) => c.uci === choice.uci)) { const ch = choice.candidates.find((c) => c.uci === choice.uci); if (ch) shown.push(ch); }
          const stats = shown.map((c) => `<span class="${c.uci === choice.uci ? 'on' : ''}">${esc(C.san(c.san))} ${Math.round(c.share * 100)} %</span>`).join('');
          const repMove = rep.positions[fen]?.moves.find((m) => m.uci === choice.uci);
          oppHtml = C.oppCard(ply, choice.san, repMove?.expl, choice.share ? `<span class="badge share">${Math.round(choice.share * 100)} % deiner Stufe</span>` : '')
            + (stats ? `<div class="freq">${stats}</div>` : '');
          const oppSlim = C.oppLine(ply, choice.san, repMove?.expl);
          const after = normFen(this.board.fen);
          const hasAnswer = rep.positions[after]?.moves.some((m) => m.by === 'me');
          // Zugumstellung: anderer Weg, aber bekannte Stellung → weiter im Buch
          if (!choice.inBook && hasAnswer) {
            oppHtml += `<div class="cc book"><div class="cc-ic">${icon('repeat')}</div><div class="cc-b"><div class="cc-h"><b>Zugumstellung</b></div><p>Andere Zugfolge, aber diese Stellung kennst du. Weiter wie im Repertoire.</p></div></div>`;
          }
          if (!hasAnswer) {
            this.deviation = { path: this.sans.slice(0, -1), fen, san: choice.san, share: choice.share, reason: choice.inBook ? 'end' : 'white' };
            this.leaveBook(choice.inBook ? 'end' : 'white', oppSlim);
            continue;
          }
          lastOppSlim = oppSlim;
          const fresh = !app.card(after);
          this.coach(fresh ? oppHtml : C.promptCard('Dein Zug') + oppHtml);
        } else {
          this.coach(this.bookNote + this.lastVerdict + `<p class="thinking shimmer">Der Computer denkt …</p>`);
          const uci = await engine.play(chess.fen(), app.settings.rating).catch(() => '');
          if (!this.alive) return;
          const legal = chess.moves({ verbose: true });
          const m = legal.find((x) => x.from + x.to + (x.promotion ?? '') === uci) ?? legal[Math.floor(Math.random() * legal.length)];
          this.push(m.san);
          const warn = threats(this.board.fen);
          this.coach(this.bookNote + this.lastSlim + C.oppLine(ply, m.san)
            + (warn.length ? C.slimLine('bad', 'zap', `<b>Achtung:</b> ${warn.map(esc).join(' ')}`) : '')
            + `<p class="your-move">${icon('target')}Dein Zug</p>`
            + (this.bookNote ? this.planFull() : this.planDetails()));
        }
        continue;
      }

      // ---- Ich bin am Zug ----
      const pos = rep.positions[fen];
      const expected = this.inBook ? (pos?.moves.filter((m) => m.by === 'me') ?? []) : [];
      if (this.inBook && !expected.length) { this.leaveBook('end'); continue; }
      // Noch nie gelernt: erst selbst probieren lassen, Zug nur auf Wunsch oder nach Fehlversuch zeigen
      const fresh = this.inBook && !app.card(fen);
      let revealed = false;
      const reveal = (note = '') => {
        revealed = true;
        this.board.arrows([uciToArrow(expected[0].uci, 'good')]);
        this.coach(lastOppSlim + note + C.learnCard(ply, expected[0].san, expected[0].expl, 'Neu für dich'));
      };
      if (fresh) {
        const known = this.knownElsewhere(expected[0].san, fen);
        this.coach(lastOppSlim + `<div class="cc soft"><div class="cc-ic">${icon('bulb')}</div><div class="cc-b">
          <div class="cc-h"><b>Neue Stellung: versuch's selbst</b></div>
          <p>${known ? `Den passenden Zug hast du schon in ${known === 1 ? 'einer anderen Stellung' : `${known} anderen Stellungen`} gelernt. ` : ''}Findest du ihn, gilt er als gelernt.</p>
          <button class="hint-btn try-hint" id="s-hint" type="button">${icon('bulb')}<span>Zug zeigen</span></button></div></div>`);
        const hb = this.root.querySelector<HTMLElement>('#s-hint');
        if (hb) hb.onclick = () => reveal();
      }
      const t0 = performance.now();
      let first = true;
      const fullBefore = chess.fen();
      for (;;) {
        const mv = await this.board.waitForMove();
        if (!this.alive) return;
        if (!this.inBook) {
          this.sans.push(mv.san); this.fens.push(normFen(this.board.fen)); this.moves();
          this.bookNote = '';
          const again = await this.judge(fullBefore, mv.from + mv.to + (mv.promotion ?? ''), ply, mv.san);
          if (!this.alive) return;
          if (again) { this.board.undo(); this.sans.pop(); this.fens.pop(); this.moves(); this.evalNow(); this.coach(`<p class="your-move">${icon('target')}Dein Zug: Versuch einen besseren.</p>` + this.planDetails()); continue; }
          break;
        }
        const uci = mv.from + mv.to + (mv.promotion ?? '');
        const hit = expected.find((m) => m.uci === uci);
        if (hit) {
          const ms = performance.now() - t0;
          this.sans.push(mv.san); this.fens.push(normFen(this.board.fen)); this.moves();
          this.board.arrows([]);
          const selfFound = fresh && first && !revealed;
          if (selfFound) {
            this.found++;
            this.board.flash('good'); sound.good(); buzz(15);
            await app.introduce(fen, true, ms);
          } else if (fresh) this.shown++;
          if (first && !fresh) {
            this.hits++; this.tries++;
            this.board.flash('good'); sound.good(); buzz(15);
            await app.grade(fen, true, ms, 'sparring');
            await this.growth(true);
          }
          this.coach(C.goodCard(ply, mv.san, hit.expl, selfFound ? 'Selbst gefunden' : fresh ? 'Neu für dich' : first ? 'Richtig' : 'Jetzt richtig') + lastOppSlim);
          this.score();
          break;
        }
        if (first && !fresh) {
          this.tries++;
          await app.grade(fen, false, performance.now() - t0, 'sparring');
          await this.growth(false);
          this.score();
        }
        first = false;
        if (fresh) {
          // Neue Stellung, falsch geraten: nicht bewerten, sondern zeigen
          this.board.flash('bad'); sound.bad();
          await sleep(700);
          if (!this.alive) return;
          this.board.undo();
          reveal(C.slimLine('opp', 'bulb', `<b>${esc(C.moveLabel(ply, mv.san))}</b> ist nicht dein Repertoire-Zug. So geht's:`));
          continue;
        }
        this.board.flash('bad'); sound.bad(); buzz([30, 40, 30]);
        const mistake = knownMistake(pos, uci);
        this.coach(C.badCard(ply, mv.san, expected.map((m) => m.san), mistake, mistake ? [] : ruleHints(fen, uci)));
        C.engineVerdict(fen, uci, expected[0].uci, () => this.root.querySelector('#eng'), ply);
        await sleep(1400);
        if (!this.alive) return;
        this.board.undo();
        this.board.arrows([uciToArrow(expected[0].uci, 'good')]);
      }
      this.bar();
    }
  }

  private lastVerdict = '';
  /** Bewertete eigene Züge nach dem Buch (für die Auswertung am Ende) */
  private freeLog: { ply: number; san: string; uci: string; b: string; best: string; bestUci: string }[] = [];
  private evalGen = 0;
  private evalWords = 'Die Stellung ist ausgeglichen.';

  /** Stellung kurz bewerten (Balken). Nach eigenem Zug im freien Spiel macht das judge() mit. */
  private evalNow() {
    if (!app.settings.evalBar || !this.board) return;
    const c = this.board.chess;
    if (!this.inBook && c.turn() !== app.rep.color) return;
    const gen = ++this.evalGen, fen = this.board.fen, turn = c.turn();
    engine.analyse(fen, { movetime: 300 }).then((r) => {
      if (!this.alive || gen !== this.evalGen || !r.lines[0]) return;
      this.showEval(turn === 'w' ? r.lines[0].cp : -r.lines[0].cp);
    }).catch(() => undefined);
  }

  /** Bewertungen je Stellung (aus Sicht von Weiß), damit Ansehen früherer Züge nicht neu rechnen muss */
  private evalCache = new Map<string, number>();
  private liveCp: number | null = null;
  private peekKey = '';

  /** Bewertung der aktuellen Partiestellung; cp aus Sicht von Weiß. */
  private showEval(cpWhite: number) {
    this.evalGen++;
    this.liveCp = cpWhite;
    this.evalCache.set(normFen(this.board.fen), cpWhite);
    if (!this.board.peeking) this.renderBar(cpWhite);
  }

  /** Eine frühere Stellung wird angesehen: deren Bewertung zeigen (aus dem Speicher oder kurz rechnen). */
  private peekEval(fen: string) {
    if (!app.settings.evalBar) return;
    const key = normFen(fen);
    this.peekKey = key;
    const hit = this.evalCache.get(key);
    if (hit !== undefined) { this.renderBar(hit); return; }
    this.root.querySelector('#s-eval')?.classList.add('busy');
    const turn = fen.split(' ')[1];
    engine.analyse(fen, { movetime: 300 }).then((r) => {
      if (!this.alive || !r.lines[0]) return;
      const cp = turn === 'w' ? r.lines[0].cp : -r.lines[0].cp;
      this.evalCache.set(key, cp);
      if (this.board.peeking && this.peekKey === key) this.renderBar(cp);
    }).catch(() => undefined);
  }

  /** Balken zeichnen; cp aus Sicht von Weiß. */
  private renderBar(cpWhite: number) {
    const bar = this.root.querySelector<HTMLElement>('#s-eval');
    if (!bar) return;
    bar.classList.remove('busy');
    const w = 1 / (1 + Math.exp(-0.00368208 * cpWhite));
    (bar.firstElementChild as HTMLElement).style.height = `${Math.round(Math.max(0.04, Math.min(0.96, w)) * 1000) / 10}%`;
    const mate = Math.abs(cpWhite) >= 50000;
    const num = mate ? 'M' : (Math.abs(cpWhite) / 100).toFixed(1).replace('.', ',');
    const lab = bar.querySelector('span') as HTMLElement;
    lab.textContent = num;
    lab.className = cpWhite >= 0 ? 'w' : 'b';
    this.evalWords = evalSentence(cpWhite);
    bar.title = this.evalWords;
  }
  /** Dasselbe als eine Zeile, sobald Weiß geantwortet hat. */
  private lastSlim = '';

  private planFull(): string {
    const p = this.plan();
    return C.planCard(p.text, p.title);
  }

  /** Plan zum Aufklappen, damit „Dein Zug“ und der Zug von Weiß ohne Scrollen sichtbar bleiben. */
  private planDetails(): string {
    const p = this.plan();
    return `<details class="more plan-more"><summary>${esc(p.title)}</summary>${C.planList(p.text)}</details>`;
  }

  /**
   * Plan der zuletzt erreichten Repertoire-Stellung, aber nur in den ersten Zügen nach dem Buch
   * (danach passt er oft nicht mehr zur Stellung); sonst Bauernstruktur; sonst allgemeine Regel.
   */
  private plan(): { title: string; text: string } {
    const until = this.bookUntil ?? this.fens.length - 1;
    if (this.sans.length - until <= 10) {
      for (let i = Math.min(until, this.fens.length - 1); i >= 0; i--) {
        const p = app.rep.positions[this.fens[i]]?.plan;
        if (p && !p.startsWith('Zugumstellung')) return { title: 'Dein Plan aus der Eröffnung', text: p };
      }
    }
    const st = detectStructure(normFen(this.board.fen));
    return st ? { title: `Plan: ${st.name}`, text: st.rule } : { title: 'Faustregel', text: GENERAL_RULE };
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
    if (!best || mine === null) { this.lastVerdict = ''; this.lastSlim = ''; return false; }
    this.showEval(app.rep.color === 'b' ? -mine : mine);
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
    this.lastSlim = C.slimLine(lvl.cls, lvl.ic, `<b>${esc(C.moveLabel(ply, san))}</b> · ${lvl.b}${better ? ` · besser ${esc(C.moveLabel(ply, bestSan))}` : ''}`);
    this.lastVerdict = `<div class="cc ${lvl.cls}"><div class="cc-ic">${icon(lvl.ic)}</div><div class="cc-b">${head(`<span class="badge ${lvl.bad ? 'bad' : lvl.cls === 'good' ? 'good' : ''}">${lvl.b}</span>`)}${better}${why}<p class="muted">${stand}</p></div></div>`;
    const showBest = best.uci !== uci && loss >= 40 && !!bestSan;
    this.freeLog.push({ ply, san, uci, b: lvl.b, best: showBest ? bestSan : '', bestUci: showBest ? best.uci : '' });
    if (lvl.bad) { this.board.flash('bad'); sound.bad(); }
    if (!lvl.bad) {
      if (lvl.b === 'Ungenau') this.after.inacc++; else this.after.good++;
      this.coach(this.lastVerdict); return false;
    }
    if (lvl.b === 'Fehler') this.after.mistake++; else this.after.blunder++;
    return new Promise((res) => {
      this.coach(this.lastVerdict);
      const undo = this.$('#s-undo'), on = this.$('#s-on'), end = this.$('#s-end');
      const done = (v: boolean) => { undo.classList.add('hidden'); on.classList.add('hidden'); end.classList.remove('hidden'); res(v); };
      end.classList.add('hidden'); undo.classList.remove('hidden'); on.classList.remove('hidden');
      undo.onclick = () => {
        this.lastVerdict = ''; this.lastSlim = '';
        if (lvl.b === 'Fehler') this.after.mistake--; else this.after.blunder--;
        this.freeLog.pop();
        done(true);
      };
      on.onclick = () => done(false);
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
    const head = reason === 'white' ? 'Neuer Zug von Weiß: ab hier freies Spiel' : 'Ab hier: freies Spiel';
    this.bookNote = C.slimLine('book', 'compass', reason === 'white'
      ? '<b>Neuer Zug von Weiß:</b> freies Spiel, der Computer bewertet.'
      : '<b>Repertoire zu Ende:</b> freies Spiel, der Computer bewertet.');
    const mine = this.board.chess.turn() === app.rep.color;
    this.coach(this.bookNote + oppHtml + (mine ? `<p class="your-move">${icon('target')}Dein Zug</p>` : '') + this.planFull());
    toast(head, 'info', 2500);
    sound.check();
    if (reason === 'white' && this.board.chess.turn() === app.rep.color) {
      const f = this.board.fen;
      this.suggestion = engine.analyse(f, { depth: 16 }).then((r) => r.best).catch(() => undefined);
    }
  }

  /** Was nach dem Buch nicht gut war, mit besserem Zug */
  private badMoves() { return this.freeLog.filter((x) => x.b !== 'Bester Zug' && x.b !== 'Guter Zug').slice(0, 6); }

  private reviewList(tappable = false): string {
    const bad = this.badMoves();
    if (!bad.length) return this.freeLog.length ? '<p>Nach dem Repertoire hast du keinen Fehler gemacht.</p>' : '';
    const item = (x: (typeof bad)[number]) => `<b>${esc(C.moveLabel(x.ply, x.san))}</b>: ${esc(x.b)}${x.best ? `, besser <b>${esc(C.moveLabel(x.ply, x.best))}</b>` : ''}`;
    if (tappable) {
      return `<div class="rv-list">${bad.map((x, i) => `<button class="rv-item" type="button" data-k="${i}">${item(x)}</button>`).join('')}</div>`;
    }
    return `<p>Hier ist es gekippt:</p><ul class="plan-list">${bad.map((x) => `<li>${item(x)}</li>`).join('')}</ul>`;
  }

  /** Stellung vor einem Fehler zeigen: rot = gespielt, grün = besser. */
  private showMistake(k: number) {
    const x = this.badMoves()[k];
    if (!x) return;
    const hist = this.board.chess.history({ verbose: true });
    const c = new Chess(fullFen(app.rep.rootFen));
    for (const m of hist.slice(0, x.ply)) c.move(m.san);
    const last = hist[x.ply - 1];
    this.board.peek(c.fen(), last ? [last.from, last.to] : undefined);
    this.board.cg.setAutoShapes([
      { orig: x.uci.slice(0, 2) as never, dest: x.uci.slice(2, 4) as never, brush: 'bad' },
      ...(x.bestUci ? [{ orig: x.bestUci.slice(0, 2) as never, dest: x.bestUci.slice(2, 4) as never, brush: 'good' }] : []),
    ]);
    const chips = this.$('#s-moves');
    chips.querySelectorAll('.chip.peek').forEach((e) => e.classList.remove('peek'));
    const chip = chips.querySelector<HTMLElement>(`.chip[data-i="${x.ply - 1}"]`);
    chip?.classList.add('peek');
    if (chip) C.centerChip(chips, '.chip.peek');
    this.root.querySelectorAll('.rv-item').forEach((e, i) => e.classList.toggle('on', i === k));
  }

  /** Nach dem Ende: Brett bleibt, Züge antippen zum Nachspielen. */
  private reviewMode(done: () => void) {
    const hasBad = this.badMoves().length > 0;
    this.coach(C.slimLine('book', 'compass', hasBad
      ? '<b>Partie ansehen:</b> Tippe auf einen Fehler. Rot = dein Zug, grün = besser. Oder tippe auf einen Zug in der Leiste.'
      : '<b>Partie ansehen:</b> Tippe auf einen Zug in der Leiste. Der Balken zeigt, wie die Stellung da war.') + this.reviewList(true));
    this.root.querySelectorAll<HTMLElement>('.rv-item').forEach((b) => (b.onclick = () => this.showMistake(Number(b.dataset.k))));
    const prevUnpeek = this.board.onUnpeek;
    this.board.onUnpeek = () => { prevUnpeek?.(); this.root.querySelectorAll('.rv-item.on').forEach((e) => e.classList.remove('on')); };
    const end = this.$('#s-end');
    end.classList.remove('hidden');
    end.innerHTML = `${icon('check')}<span>Fertig</span>`;
    end.onclick = done;
  }

  private openingSummary(): string {
    const until = `Repertoire bis Zug ${Math.max(1, Math.ceil((this.bookUntil ?? this.sans.length) / 2))}.`;
    const neu = this.shown === 1 ? '1 Zug war neu für dich' : `${this.shown} Züge waren neu für dich`;
    const self = this.found ? ` <b>${this.found} neue ${this.found === 1 ? 'Stellung' : 'Stellungen'} selbst gelöst</b>, jetzt gelernt.` : '';
    if (this.tries) {
      return `Eröffnung: <b>${this.hits} von ${this.tries}</b> gelernten Zügen auf Anhieb richtig${this.shown ? `, ${neu} (gezeigt)` : ''}.${self} ${until}`;
    }
    if (this.shown) return `Eröffnung: ${neu} und ${this.shown === 1 ? 'wurde' : 'wurden'} gezeigt. Lerne die Linie, dann zählt sie hier.${self} ${until}`;
    if (this.found) return `Eröffnung:${self} ${until}`;
    return `Eröffnung: Weiß hat dein Repertoire früh verlassen. ${until}`;
  }

  private finish(result: string) {
    if (!this.alive || this.finished) return;
    this.finished = true;
    this.board.stopWaiting();
    const dev = this.deviation && this.deviation.reason === 'white' ? this.deviation : null;
    const devPly = dev ? dev.path.length : 0;
    sheet(`
      <h2>${esc(result)}</h2>
      <p>${this.openingSummary()}</p>
      ${this.bookUntil !== null ? `<p>Danach: ${[this.after.good ? `${this.after.good}× gut` : '', this.after.inacc ? `${this.after.inacc}× ungenau` : '', this.after.mistake ? `${this.after.mistake}× Fehler` : '', this.after.blunder ? `${this.after.blunder}× grober Fehler` : ''].filter(Boolean).join(', ') || 'keine Züge bewertet'}.</p>` : ''}
      ${this.liveCp !== null && this.bookUntil !== null ? `<p>Stellung am Ende: <b>${esc(evalSentence(this.liveCp))}</b></p>` : ''}
      ${this.reviewList()}
      ${this.levelMsg ? `<p class="note good">${esc(this.levelMsg)}</p>` : ''}
      ${dev ? `<div class="card inset" id="dev">
        <p>Weiß spielte <b>${esc(C.moveLabel(devPly, dev.san))}</b>${dev.share ? ` (${Math.round(dev.share * 100)} % deiner Stufe)` : ''}. Darauf hast du noch keine Antwort.</p>
        <p id="sug"><span class="shimmer">Der Computer sucht die beste Antwort …</span></p>
      </div>` : ''}
      <div class="row wrap"><button class="btn primary" id="again">${icon('repeat')}<span>Neue Partie</span></button><button class="btn ghost" id="look">Partie ansehen</button><button class="btn ghost" id="close">Fertig</button></div>
    `, (el, close) => {
      const done = () => { close(); this.destroy(); this.onExit(); };
      (el.querySelector('#close') as HTMLElement).onclick = done;
      (el.querySelector('#look') as HTMLElement).onclick = () => { close(); this.reviewMode(done); };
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
