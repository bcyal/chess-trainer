import { notationHelp } from './help';
import { app } from '../app';
import type { RepLine } from '../core/repertoire';
import { cardIndices } from '../core/session';
import { cardId, nextDueText, Rating } from '../core/scheduler';
import { knownMistake, ruleHints } from '../core/analysis';
import { shortName } from '../core/openings';
import { Board, uciToArrow } from './board';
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
      <div class="train">
        <header class="t-top">
          <button class="icon-btn" id="t-back" aria-label="Zurück">${icon('back')}</button>
          <div class="t-title"><b id="t-name">…</b><span id="t-sub"></span></div>
          <span class="t-count" id="t-count"></span>
          <button class="icon-btn" id="t-help" aria-label="Wie lese ich Züge?" title="Wie lese ich Züge?">${icon('help')}</button>
        </header>
        <div class="t-progress"><i id="t-bar"></i></div>
        <div class="t-main">
          <div class="board-frame"><div class="board cg-wrap-host" id="t-board"></div></div>
          <aside class="t-side">
            <div class="moves scroll" id="t-moves"></div>
            <div class="coach" id="t-coach" aria-live="polite"></div>
            <div class="t-actions">
              <button class="btn ghost" id="t-hint">${icon('bulb')}<span>Tipp</span></button>
              <button class="btn primary hidden" id="t-next">Weiter${icon('chev')}</button>
            </div>
          </aside>
        </div>
      </div>`;
    this.board = new Board(this.root.querySelector('#t-board') as HTMLElement, { orientation: app.rep.color === 'b' ? 'black' : 'white', coords: app.settings.coords });
    this.$('#t-back').onclick = () => { this.destroy(); this.onExit(); };
    this.$('#t-help').onclick = () => notationHelp();
    this.$('#t-hint').onclick = () => this.hint?.();
  }

  private $(s: string) { return this.root.querySelector(s) as HTMLElement; }
  private hint: (() => void) | null = null;

  private setHeader(item: Item) {
    const name = item.line.name ? C.txt(shortName(item.line.name)) : 'Repertoire';
    this.$('#t-name').innerHTML = `${item.line.eco ? `<span class="eco">${esc(item.line.eco)}</span>` : ''}${name}`;
    this.$('#t-sub').textContent = MODE_LABEL[item.phase];
    const total = this.items.length;
    this.$('#t-count').textContent = total > 1 ? `${Math.min(this.idx + 1, total)}/${total}` : '';
    (this.$('#t-bar') as HTMLElement).style.width = `${(this.idx / Math.max(1, total)) * 100}%`;
  }

  private renderMoves(line: RepLine, upto: number, stopAt: number, mark?: { i: number; cls: string }) {
    const chips = line.sans.slice(0, stopAt + 1).map((s, i) => {
      const hidden = i > upto;
      const cls = ['chip', i === upto ? 'cur' : '', hidden ? 'future' : '', mark?.i === i ? mark.cls : '', line.fens[i].split(' ')[1] === app.rep.color ? 'mine' : ''].join(' ');
      return `<span class="${cls}">${hidden ? '·' : esc(C.moveLabel(i, s))}</span>`;
    });
    const el = this.$('#t-moves');
    el.innerHTML = chips.join('');
    el.querySelector('.cur')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }

  private coach(htmlStr: string) { this.$('#t-coach').innerHTML = htmlStr; }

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
    this.board.set(line.fens[0]);
    this.coach(C.promptCard(phase === 'show' ? 'Neue Linie' : 'Los geht’s', phase === 'show' ? 'Grüne Pfeile zeigen deinen Zug. Lies die Erklärung und spiele ihn nach.' : 'Finde deine Züge. Weiß zieht automatisch.'));
    let errors = 0;
    await sleep(phase === 'show' ? 650 : 350);
    let oppHtml = '';

    for (let i = 0; i <= stopAt && this.alive; i++) {
      const fen = line.fens[i];
      const s = line.sans[i];
      const pos = rep.positions[fen];
      const repMove = pos.moves.find((m) => m.san === s)!;
      this.renderMoves(line, i, stopAt);

      if (!mine.has(i)) {
        // Gegnerzug
        await sleep(i === 0 ? 150 : app.settings.autoplayMs);
        if (!this.alive) return { errors };
        this.board.play(s);
        oppHtml = C.oppCard(i, s, repMove.expl);
        this.coach(oppHtml + (i < stopAt ? C.promptCard('Dein Zug') : ''));
        continue;
      }

      // Mein Zug
      const card = app.card(fen);
      const isNew = !card;
      const showArrow = phase === 'show';
      const expected = pos.moves.filter((m) => m.by === 'me');
      if (showArrow) {
        this.board.arrows([uciToArrow(repMove.uci, 'good')]);
        this.coach(oppHtml + C.learnCard(i, s, repMove.expl));
      } else {
        this.coach(oppHtml + C.promptCard('Dein Zug', phase === 'review' && card ? `Fällig: ${esc(nextDueText(card))}` : ''));
      }

      let firstTry = true;
      this.hintUsed = false;
      const t0 = performance.now();
      this.hint = () => {
        this.hintUsed = true;
        this.board.arrows([uciToArrow(repMove.uci, 'hint')]);
        this.coach(oppHtml + C.learnCard(i, s, repMove.expl));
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
          this.board.flash('good');
          sound.good();
          buzz(15);
          let note = ok ? (ms < 2000 ? 'Schnell!' : 'Richtig') : 'Jetzt sitzt er';
          if (hit.uci !== repMove.uci) {
            note = 'Auch richtig';
          }
          this.coach(oppHtml + C.goodCard(i, hit.san, hit.expl ?? repMove.expl, note));
          this.results.push({ cardFen: fen, ok, ms });
          await this.record(phase, fen, ok, ms, isNew);
          // Alternative richtige Züge: zurück auf die Linie
          if (hit.uci !== repMove.uci) { await sleep(700); this.board.undo(); this.board.play(s); }
          await sleep(phase === 'show' ? 900 : 550);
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
        const verdict = C.engineVerdict(fen, uci, repMove.uci, () => this.root.querySelector('#eng'));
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
    const head = errors
      ? `<div class="cc done warn"><div class="cc-ic">${icon('repeat')}</div><div class="cc-b"><div class="cc-h"><b>${errors === 1 ? '1 Fehler' : `${errors} Fehler`}</b></div><p>${item.phase === 'review' || item.phase === 'quiz' ? 'Die Linie kommt gleich noch einmal, damit sie sitzt.' : 'Weiter üben, gleich klappt es.'}</p></div></div>`
      : `<div class="cc done ok pop"><div class="cc-ic">${icon('trophy')}</div><div class="cc-b"><div class="cc-h"><b>${item.phase === 'show' ? 'Linie gesehen' : 'Fehlerfrei!'}</b>${item.phase === 'drill' && this.drillClean > 1 ? `<span class="badge good">${this.drillClean}× in Folge</span>` : ''}</div><p>${item.phase === 'show' ? 'Jetzt spielst du sie aus dem Gedächtnis.' : 'Stark. Die Wiederholung ist eingeplant.'}</p></div></div>`;
    if (!errors) { sound.done(); this.board.flash('good'); }
    this.coach(head + C.planCard(plan));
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
      <div class="sum"><div><b>${total ? Math.round((ok / total) * 100) : 100} %</b><span>Treffer</span></div><div><b>${total}</b><span>Stellungen</span></div><div><b>${min}</b><span>Minuten</span></div></div>
      <p>${due ? `Noch ${due} Karten fällig.` : this.mode === 'learn' ? 'Morgen früh kommen die neuen Stellungen zur ersten Wiederholung.' : 'Alles erledigt für jetzt.'}</p>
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
