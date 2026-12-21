import { app } from '../app';
import { formatLine, moveWords, showSan } from '../core/notation';
import { Board } from './board';
import { esc, sheet, sleep, toast } from './dom';
import { sound, soundCheck } from './sound';

const EXAMPLE = ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6', 'Nf3', 'O-O', 'Be2', 'e5'];

/** Erklärt die Schachnotation in einfachen Worten, mit Beispielbrett (6...e5 im Hauptsystem). */
export function notationHelp() {
  const de = app.settings.notation === 'de';
  const p = (en: string) => showSan(en, app.settings.notation);
  const row = (sym: string, text: string) => `<tr><td><b>${esc(sym)}</b></td><td>${text}</td></tr>`;
  let board: Board | null = null;
  const close = sheet(`
    <h2>Wie lese ich Züge?</h2>
    <p class="muted">Ein Zug besteht aus <b>Zugnummer</b>, <b>Figur</b> und <b>Zielfeld</b>. Beispiel aus deinem Repertoire:</p>
    <div class="nh-ex">
      <div class="nh-big"><span class="a">6</span><span class="b">...</span><span class="c">e5</span></div>
      <div class="nh-parts">
        <div><span class="dot a"></span><b>6</b> = der 6. Zug der Partie</div>
        <div><span class="dot b"></span><b>...</b> = Schwarz zieht (ohne Punkte, also <b>6.${esc(p('Be2'))}</b>, wäre es Weiß)</div>
        <div><span class="dot c"></span><b>e5</b> = kein Figurenbuchstabe, also ein <b>Bauer</b>; er zieht auf das Feld <b>e5</b></div>
      </div>
      <p>Zusammen: <b>Im 6. Zug zieht Schwarz einen Bauern nach e5.</b></p>
    </div>
    <div class="mini nh-board board-frame"><div class="board" id="nh-board"></div></div>
    <p class="muted small">Die ganze Zugfolge: ${esc(formatLine(EXAMPLE, app.settings.notation))}</p>

    <h3>Feldnamen</h3>
    <p>Jedes Feld hat einen Namen aus <b>Spalte</b> (Buchstabe a bis h) und <b>Reihe</b> (Zahl 1 bis 8), z. B. <b>e5</b>. Die Reihe 1 ist die Grundreihe von Weiß. Weil du Schwarz spielst, steht das Brett bei dir umgedreht: Die 8 ist unten, die Spalte h links.</p>

    <h3>Figurenbuchstaben</h3>
    <table class="nh-table">
      ${row(p('K'), 'König')}${row(p('Q'), 'Dame')}${row(p('R'), 'Turm')}${row(p('B'), 'Läufer')}${row(p('N'), 'Springer')}
      ${row('–', 'Bauer (hat keinen Buchstaben)')}
    </table>
    <p class="muted small">${de ? 'Die App zeigt deutsche Buchstaben. In englischen Büchern und Videos steht N statt S (Springer), B statt L, R statt T und Q statt D.' : 'Die App zeigt englische Buchstaben. Deutsch: S Springer, L Läufer, T Turm, D Dame.'}</p>

    <h3>Zeichen</h3>
    <table class="nh-table">
      ${row('x', `schlägt: <b>${esc(p('Nxe4'))}</b> = ${esc(moveWords('Nxe4'))}`)}
      ${row('+', 'Schach')}
      ${row('#', 'Schachmatt')}
      ${row(p('O-O'), 'kurze Rochade: König zwei Felder Richtung Turm (g-Spalte), der Turm springt daneben')}
      ${row(p('O-O-O'), 'lange Rochade: zur Damenseite')}
      ${row('?  !', '? = schlechter Zug, ! = guter Zug')}
    </table>
    <p class="muted small">Unter jedem Zug in der App steht er zusätzlich in Worten. Das kannst du in den Einstellungen abschalten, sobald du die Notation sicher liest.</p>
    <button class="btn primary xl" id="close">Verstanden</button>
  `, async (el, close) => {
    (el.querySelector('#close') as HTMLElement).onclick = close;
    await sleep(60);
    board = new Board(el.querySelector('#nh-board') as HTMLElement, { viewOnly: true, orientation: 'black', coords: 'all' });
    const c = board.chess;
    for (const m of EXAMPLE.slice(0, -1)) c.move(m);
    board.set(c.fen());
    await sleep(500);
    board.play('e5');
    board.arrows([{ from: 'e7', to: 'e5', brush: 'good' }]);
  });
  return close;
}

/** Ton testen: drei Klänge abspielen und sagen, ob der Browser Ton erlaubt. */
export async function testSound() {
  const st = await soundCheck();
  if (st === 'off') return toast('Der Holzklang ist ausgeschaltet. Schalte ihn oben ein.', 'bad');
  if (st === 'unsupported') return toast('Dieser Browser kann keinen Ton erzeugen.', 'bad');
  if (st === 'blocked') return toast('Der Browser blockiert den Ton. Tippe einmal aufs Brett und versuche es erneut.', 'bad');
  sound.move();
  await sleep(450); sound.capture();
  await sleep(450); sound.good();
  toast('Die App spielt jetzt drei Klänge. Hörst du nichts, liegt es an der Lautstärke oder am Gerät, nicht an der App.', 'good');
}
