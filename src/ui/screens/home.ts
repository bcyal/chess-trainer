import { app } from '../../app';
import { repStats, streak, accuracy, tagMastery } from '../../core/stats';
import { coverage } from '../../core/coverage';
import { introducedToday } from '../../core/session';
import { esc, pct } from '../dom';
import { icon } from '../icons';
import { tagName } from '../coach';
import { bandText } from './sparring';

function ring(p: number, label: string, sub: string) {
  const r = 52, c = 2 * Math.PI * r;
  return `<div class="ring" role="img" aria-label="${esc(label)} ${esc(sub)}">
    <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="${r}" class="ring-bg"/><circle cx="60" cy="60" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - Math.min(1, p))}"/></svg>
    <div class="ring-t"><b>${esc(label)}</b><span>${esc(sub)}</span></div></div>`;
}

export function home(root: HTMLElement, go: (to: string) => void) {
  const rep = app.rep;
  const st = repStats(rep, app.cards);
  const due = app.dueIds().size;
  const today = introducedToday([...app.cards.values()].filter((c) => c.repId === rep.id));
  const newToday = Math.max(0, Math.min(app.settings.dailyNewLimit - today, st.newLeft));
  const sk = streak(app.logs);
  const acc = accuracy(app.logs);
  const cov = app.explorer ? coverage(rep, app.explorer, app.bucket) : null;
  const tags = tagMastery(rep, app.cards).slice(0, 8);
  const hour = new Date().getHours();
  const greet = hour < 11 ? 'Guten Morgen' : hour < 18 ? 'Hallo' : 'Guten Abend';

  const primary = due
    ? { to: '#/review', label: `${due} ${due === 1 ? 'Stellung' : 'Stellungen'} wiederholen`, ic: 'review' }
    : newToday
      ? { to: '#/learn', label: `${newToday} neue Stellungen lernen`, ic: 'learn' }
      : { to: '#/sparring', label: 'Sparring-Partie spielen', ic: 'sword' };

  root.innerHTML = `
  <div class="page home">
    <header class="hero">
      <div class="hero-t">
        <p class="eyebrow">${esc(greet)}</p>
        <h1>${esc(rep.name)}</h1>
        <p class="muted">Stufe ${esc(bandText(app.settings.rating))} · ${st.learned} von ${st.total} Stellungen gelernt</p>
      </div>
      ${ring(st.total ? st.learned / st.total : 0, `${pct(st.learned, st.total)} %`, 'gelernt')}
    </header>

    <button class="btn primary xl cta" id="cta">${icon(primary.ic)}<span>${esc(primary.label)}</span>${icon('chev')}</button>

    <div class="tiles">
      <a class="tile ${due ? 'hot' : ''}" href="#/review"><span class="ic-wrap">${icon('review')}</span><b>${due}</b><span>fällig</span></a>
      <a class="tile" href="#/learn"><span class="ic-wrap">${icon('learn')}</span><b>${newToday}</b><span>neu heute</span></a>
      <div class="tile"><span class="ic-wrap flame">${icon('flame')}</span><b>${sk}</b><span>${sk === 1 ? 'Tag' : 'Tage'} Serie</span></div>
      <div class="tile"><span class="ic-wrap">${icon('target')}</span><b>${acc.n ? acc.pct + ' %' : '–'}</b><span>Treffer (7 Tage)</span></div>
    </div>

    <section class="card">
      <div class="card-h"><h2>Auf alles gefasst</h2><a href="#/coverage" class="link">Lücken ansehen${icon('chev')}</a></div>
      ${cov ? `<div class="meter"><i style="width:${cov.percent}%"></i></div>
        <p class="muted"><b class="accent">${cov.percent} %</b> der Weiß-Züge bis Zug 10, die in deiner Stufe mindestens 2 % der Partien ausmachen, haben eine geübte Antwort. ${cov.gaps.length ? `${cov.gaps.length} Lücken offen.` : 'Keine Lücken.'}</p>`
      : `<p class="muted">Die Abdeckung erscheint, sobald die Lichess-Statistik geholt ist (<code>npm run explorer</code>).</p>`}
    </section>

    <section class="card">
      <div class="card-h"><h2>Deine Ideen</h2><a href="#/plans" class="link">Pläne${icon('chev')}</a></div>
      <div class="bars">${tags.map((t) => `<div class="bar-row"><span>${esc(tagName(t.tag))}</span><div class="bar"><i class="l" style="width:${pct(t.learned, t.total)}%"></i><i class="m" style="width:${pct(t.mastered, t.total)}%"></i></div><em>${t.mastered}/${t.total}</em></div>`).join('')}</div>
      <p class="legend"><i class="m"></i>sicher (≥ 7 Tage) <i class="l"></i>gelernt</p>
    </section>

    <div class="quick">
      <a class="qa" href="#/drill">${icon('repeat')}<b>Drill</b><span>Eine Variante, bis sie sitzt</span></a>
      <a class="qa" href="#/sparring">${icon('sword')}<b>Sparring</b><span>Gegner wie auf Lichess</span></a>
      <a class="qa" href="#/tree">${icon('tree')}<b>Repertoire</b><span>${rep.lines.length} Linien als Baum</span></a>
      <a class="qa" href="#/plans">${icon('compass')}<b>Pläne</b><span>6 Bauernstrukturen</span></a>
    </div>
  </div>`;
  (root.querySelector('#cta') as HTMLElement).onclick = () => go(primary.to);
}
