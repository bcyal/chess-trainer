import { notationHelp } from './help';
import { app } from '../app';
import type { RepLine } from '../core/repertoire';
import { cardIndices } from '../core/session';
import { cardId, Rating } from '../core/scheduler';
import { knownMistake, ruleHints } from '../core/analysis';
import { shortName } from '../core/openings';
import { Board, uciToArrow } from './board';
import { bindCaps, withCaps } from './caps';
import { esc, sleep } from './dom';
import { icon } from './icons';
import { sound, buzz } from './sound';
import * as C from './coach';
import type { Move } from 'chess.js';

export type Phase = 'show' | 'quiz' | 'review' | 'drill' | 'repeat';
export interface Item { line: RepLine; stopAt: number; phase: Phase }
export type Mode = 'learn' | 'review' | 'drill';

interface Result { cardFen: string; ok: boolean; ms: number }

const MODE_LABEL: Record<Phase, string> = {
  show: 'Neue Linie: zuschauen und nachspielen',
  quiz: 'Jetzt aus dem Gedächtnis',
  review: 'Wiederholen',
  drill: 'Drill',
  repeat: 'Noch einmal zum Festigen',
};

/**
 * Trainer-Bildschirm. Spielt Linien Zug für Zug: Gegnerzüge automatisch mit Erklärung,
 * eigene Züge findet der Spieler selbst. Bewertung automatisch (FSRS).
 */
export class Trainer {
  private board!: Board;
  private items: Item[];
  private idx = 0;
  private alive = true;
  private results: Result[] = [];
  private hintUsed = false;
  private startedAt = Date.now();
  private drillClean = 0;

  constructor(private root: HTMLElement, private mode: Mode, items: Item[], private onExit: () => void, private onMore?: () => Item[] | null) {
    this.items = items;
    this.render();
    this.loop();
  }

  destroy() { this.alive = false; this.board?.stopWaiting(); this.board?.destroy(); }

  private render() {
    this.root.innerHTML = `
      <div class="train with-caps text-first">
        <header class="t-top">
          <button class="icon-btn" id="t-back" aria-label="Zurück">${icon('back')}</button>
          <div class="t-title"><b id="t-name">…</b><span id="t-sub"></span></div>
          <span class="t-count" id="t-count"></span>
          <button class="icon-btn" id="t-help" aria-label="Wie lese ich Züge?" title="Wie lese ich Züge?">${icon('help')}</button>
        </header>
        <div class="t-progress"><i id="t-bar"></i></div>
        <div class="t-main">
          ${withCaps('<div class="board-frame"><div class="board cg-wrap-host" id="t-board"></div></div>')}
          <aside class="t-side">
            <div class="t-row">
              <div class="moves scroll" id="t-moves"></div>
              <button class="hint-btn" id="t-hint" aria-label="Tipp: Zug zeigen" title="Tipp: Zug zeigen">${icon('bulb')}<span>Tipp</span></button>
              <button class="btn primary go-btn hidden" id="t-go">Weiter${icon('chev')}</button>
            </div>
            <div class="coach" id="t-coach" aria-live="polite"></div>
            <div class="t-actions">
              <button class="btn primary hidden" id="t-next">Weiter${icon('chev')}</button>
            </div>
          </aside>
        </div>
      </div>`;
    this.board = new Board(this.root.querySelector('#t-board') as HTMLElement, { orientation: app.rep.color === 'b' ? 'black' : 'white', coords: app.settings.coords });
    this.$('#t-back').onclick = () => { this.destroy(); this.onExit(); };
    this.$('#t-help').onclick = () => notationHelp();
    this.$('#t-hint').onclick = () => this.hint?.();
    C.bindPeek(this.$('#t-moves'), this.board, () => this.lineStart);
    bindCaps(this.root, this.board);
  }
  private lineStart = '';

  private $(s: string) { return this.root.querySelector(s) as HTMLElement; }
  private hint: (() => void) | null = null;

  private setHeader(item: Item) {
    const name = item.line.name ? C.txt(shortName(item.line.name)) : 'Repertoire';
    this.$('#t-name').innerHTML = name;
    this.$('#t-sub').textContent = MODE_LABEL[item.phase];
    const total = this.items.length;
    this.$('#t-count').textContent = this.mode === 'review' && total > 1 ? `Linie ${Math.min(this.idx + 1, total)} von ${total}` : '';
    (this.$('#t-bar') as HTMLElement).style.width = `${(this.idx / Math.max(1, total)) * 100}%`;
  }

  private renderMoves(line: RepLine, upto: number, stopAt: number, mark?: { i: number; cls: string }, askCur = false) {
    const chips = line.sans.slice(0, stopAt + 1).map((s, i) => {
      if (askCur && i === upto) return `<span class="chip cur mine ask pulse" title="Dein Zug">?</span>`;
      const hidden = i > upto;
      const cls = ['chip', i === upto ? 'cur' : '', hidden ? 'future' : '', mark?.i === i ? mark.cls : '', line.fens[i].split(' ')[1] === app.rep.color ? 'mine' : ''].join(' ');
      return `<span class="${cls}"${hidden ? '' : ` data-i="${i}" role="button"`}>${hidden ? '·' : esc(C.moveLabel(i, s))}</span>`;
    });
    const el = this.$('#t-moves');
    el.innerHTML = chips.join('');
    C.centerChip(el);
  }

  private coach(htmlStr: string) { const el = this.$('#t-coach'); el.innerHTML = htmlStr; el.scrollTop = 0; }

  private async loop() {
    while (this.alive && this.idx < this.items.length) {
      const item = this.items[this.idx];
      this.setHeader(item);
      const res = await this.runItem(item);
      if (!this.alive) return;
      // Fehler im Review → Linie gleich noch einmal
      if (res.errors && (item.phase === 'review' || item.phase === 'quiz')) {
        this.items.splice(this.idx + 1, 0, { line: item.line, stopAt: item.stopAt, phase: 'repeat' });
      }
      if (item.phase === 'drill') {
        this.drillClean = res.errors ? 0 : this.drillClean + 1;
        this.items.push({ ...item });
      }
      await this.lineDone(item, res.errors);
      if (!this.alive) return;
      this.idx++;
      if (this.idx >= this.items.length && this.onMore) {
        const more = this.onMore();
        if (more?.length) this.items.push(...more);
      }
    }
    if (this.alive) this.summary();
  }

  /** Eine Linie spielen. */
  private async runItem(item: Item): Promise<{ errors: number }> {
    const rep = app.rep;
    const { line, stopAt, phase } = item;
    const mine = new Set(cardIndices(rep, line));
    this.lineStart = line.fens[0];
    this.board.set(line.fens[0]);
    this.coach(C.promptCard(phase === 'show' ? 'Neue Linie' : 'Los geht’s', phase === 'show' ? 'Der grüne Pfeil zeigt deinen Zug. Lies, warum, und spiel ihn nach.' : 'Jetzt ohne Pfeil: Spiel deine Züge aus dem Kopf. Weiß zieht von selbst.'));
    let errors = 0;
    await sleep(phase === 'show' ? 650 : 350);
    let oppHtml = '';
    let oppSlim = '';
    // Nach meinem Zug weitergetippt: Weiß zieht ohne weitere Pause
    let tapped = false;

    for (let i = 0; i <= stopAt && this.alive; i++) {
      const fen = line.fens[i];
      const s = line.sans[i];
      const pos = rep.positions[fen];
      const repMove = pos.moves.find((m) => m.san === s)!;
      this.renderMoves(line, i, stopAt, undefined, mine.has(i) && phase !== 'show');

      if (!mine.has(i)) {
        // Gegnerzug
        await sleep(i === 0 || tapped ? 150 : app.settings.autoplayMs);
        tapped = false;
        if (!this.alive) return { errors };
        this.board.play(s);
        oppHtml = C.oppCard(i, s, repMove.expl);
        oppSlim = C.oppLine(i, s, repMove.expl);
        this.coach(oppHtml);
        continue;
      }

      // Mein Zug
      const card = app.card(fen);
      const isNew = !card;
      const showArrow = phase === 'show';
      const expected = pos.moves.filter((m) => m.by === 'me');
      if (showArrow) {
        this.board.arrows([uciToArrow(repMove.uci, 'good')]);
        this.coach(oppSlim + C.learnCard(i, s, repMove.expl));
      } else {
        this.coach(oppHtml + `<p class="your-move">${icon('target')}<span>Dein Zug: Was spielst du?</span></p>`);
      }

      let firstTry = true;
      this.hintUsed = false;
      const t0 = performance.now();
      // Tipp in zwei Stufen: erst die Figur, dann Pfeil und Erklärung
      let hintStage = 0;
      this.hint = () => {
        this.hintUsed = true;
        hintStage++;
        if (hintStage === 1) {
          this.board.arrows([], [{ sq: repMove.uci.slice(0, 2), brush: 'hint' }]);
          this.coach(oppSlim + `<div class="cc soft"><div class="cc-ic">${icon('bulb')}</div><div class="cc-b"><div class="cc-h"><b>Welche Figur?</b></div><p>${esc(pieceHint(s))} Noch ein Tipp zeigt den ganzen Zug.</p></div></div>`);
          return;
        }
        this.board.arrows([uciToArrow(repMove.uci, 'hint')]);
        this.coach(oppSlim + C.learnCard(i, s, repMove.expl));
      };
      this.$('#t-hint').classList.toggle('hidden', showArrow);

      // so lange warten, bis der richtige Zug gespielt wurde
      for (;;) {
        const mv: Move = await this.board.waitForMove();
        if (!this.alive) return { errors };
        const uci = mv.from + mv.to + (mv.promotion ?? '');
        const hit = expected.find((m) => m.uci === uci);
        if (hit) {
          const ms = performance.now() - t0;
          const ok = firstTry && !this.hintUsed;
          this.board.arrows([]);
          this.renderMoves(line, i, stopAt);
          this.board.flash('good');
          sound.good();
          buzz(15);
          let note = ok ? (ms < 2000 ? 'Schnell!' : 'Richtig') : 'Jetzt sitzt er';
          if (hit.uci !== repMove.uci) {
            note = 'Auch richtig';
          }
          this.coach(C.goodCard(i, hit.san, hit.expl ?? repMove.expl, note) + oppSlim);
          if (phase !== 'show') this.results.push({ cardFen: fen, ok, ms });
          await this.record(phase, fen, ok, ms, isNew);
          if (!this.alive) return { errors };
          // Erklärung stehen lassen, bis weitergetippt wird
          const wait = app.settings.waitAfterMove && phase !== 'drill';
          if (wait) {
            this.$('#t-hint').classList.add('hidden');
            const go = this.board.waitForTap(this.$('#t-go'));
            C.centerChip(this.$('#t-moves')); // der Knopf macht die Zugleiste schmaler
            if (!(await go)) return { errors };
            this.$('#t-hint').classList.toggle('hidden', showArrow);
          }
          // Alternative richtige Züge: zurück auf die Linie
          const alt = hit.uci !== repMove.uci;
          if (alt) { if (!wait) await sleep(700); if (!this.alive) return { errors }; this.board.undo(); this.board.play(s); }
          tapped = wait && !alt;
          if (!wait) await sleep(phase === 'show' ? 900 : 550);
          break;
        }
        // Falscher Zug
        if (firstTry) errors++;
        firstTry = false;
        this.board.flash('bad');
        sound.bad();
        buzz([30, 40, 30]);
        const mistake = knownMistake(pos, uci);
        const rules = mistake ? [] : ruleHints(fen, uci);
        this.coach(C.badCard(i, mv.san, expected.map((m) => m.san), mistake, rules));
        // Widerlegung kurz zeigen, dann zurücknehmen und den richtigen Zug als Pfeil
        const refUci = mistake?.refutation[0] ? sanToUci(this.board, mistake.refutation[0].san) : undefined;
        if (refUci) this.board.arrows([uciToArrow(refUci, 'bad')]);
        let wrongOnBoard = true;
        const verdict = C.engineVerdict(fen, uci, repMove.uci, () => this.root.querySelector('#eng'), i);
        verdict.then((v) => { if (!refUci && v?.reply && wrongOnBoard) this.board.arrows([uciToArrow(v.reply, 'bad')]); });
        await sleep(1400);
        if (!this.alive) return { errors };
        wrongOnBoard = false;
        this.board.undo();
        this.board.arrows([uciToArrow(repMove.uci, 'good')]);
      }
    }
    return { errors };
  }

  private async record(phase: Phase, fen: string, ok: boolean, ms: number, isNew: boolean) {
    if (phase === 'quiz' && isNew) await app.introduce(fen, ok, ms);
    else if (phase === 'quiz' && !ok) await app.grade(fen, false, ms, 'review', Rating.Again);
    else if (phase === 'review') await app.grade(fen, ok, ms, 'review');
    else if (phase === 'drill') await app.log({ cardId: cardId(app.rep.id, fen), rating: ok ? 3 : 1, ms, at: new Date().toISOString(), mode: 'drill', correct: ok });
  }

  /** Ende einer Linie: Plan zeigen, kurz feiern, weiter. */
  private async lineDone(item: Item, errors: number) {
    const { line, stopAt } = item;
    const reachedEnd = stopAt >= line.sans.length - 1;
    const endFen = line.fens[stopAt + 1];
    const lastMove = app.rep.positions[line.fens[stopAt]]?.moves.find((m) => m.san === line.sans[stopAt]);
    const plan = reachedEnd ? (app.rep.positions[endFen]?.plan ?? lastMove?.expl?.plan) : undefined;
    this.$('#t-hint').classList.add('hidden');
    this.renderMoves(line, stopAt, stopAt);
    const status = errors
      ? `<p class="done-line warn">${icon('repeat')}<span><b>${errors === 1 ? '1 Fehler' : `${errors} Fehler`}.</b> ${item.phase === 'review' || item.phase === 'quiz' ? 'Die Linie kommt gleich noch einmal.' : 'Gleich noch mal.'}</span></p>`
      : `<p class="done-line ok pop">${icon('check')}<span><b>${item.phase === 'show' ? 'Linie gesehen.' : 'Fehlerfrei!'}</b> ${item.phase === 'show' ? 'Gleich spielst du sie aus dem Gedächtnis.' : item.phase === 'drill' && this.drillClean > 1 ? `${this.drillClean}× in Folge.` : 'Wiederholung ist eingeplant.'}</span></p>`;
    if (!errors) { sound.done(); this.board.flash('good'); }
    this.coach(status + C.planCard(plan));
    const next = this.$('#t-next');
    next.classList.remove('hidden');
    await new Promise<void>((res) => {
      next.onclick = () => res();
      // nach einer Phase ohne Plan geht es automatisch weiter
      if (!plan && !errors && item.phase !== 'drill') setTimeout(res, 1100);
    });
    next.classList.add('hidden');
    next.onclick = null;
  }

  private summary() {
    const ok = this.results.filter((r) => r.ok).length;
    const total = this.results.length;
    const min = Math.max(1, Math.round((Date.now() - this.startedAt) / 60000));
    const due = app.dueIds().size;
    this.board.stopWaiting();
    this.coach(`<div class="cc done ok pop"><div class="cc-ic">${icon('trophy')}</div><div class="cc-b">
      <div class="cc-h"><b>Geschafft</b></div>
      <p>${due ? `Noch ${due} Züge zum Wiederholen.` : this.mode === 'learn' ? 'Morgen fragt dich die App die neuen Züge zum ersten Mal ab.' : 'Alles erledigt für jetzt.'}</p>
      <p class="muted">${total ? `${total} Züge geübt, ${ok} auf Anhieb richtig` : 'Linien angesehen'} · ${min} Min.</p>
    </div></div>`);
    (this.$('#t-bar') as HTMLElement).style.width = '100%';
    const next = this.$('#t-next');
    next.innerHTML = `Fertig${icon('check')}`;
    next.classList.remove('hidden');
    next.onclick = () => { this.destroy(); this.onExit(); };
  }
}

function sanToUci(board: Board, san: string): string | undefined {
  try {
    const c = new (board.chess.constructor as any)(board.chess.fen());
    const m = c.move(san);
    return m.from + m.to;
  } catch { return undefined; }
}

const PIECE: Record<string, string> = { N: 'Der Springer.', B: 'Der Läufer.', R: 'Der Turm.', Q: 'Die Dame.', K: 'Der König.' };
/** Tipp Stufe 1: nur sagen, welche Figur zieht. */
function pieceHint(san: string): string {
  if (san.startsWith('O-O')) return 'Der König: Es ist eine Rochade.';
  return PIECE[san[0]] ?? 'Ein Bauer.';
}
