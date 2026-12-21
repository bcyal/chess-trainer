import { app } from '../../app';
import { repStats, streak, accuracy, tagMastery } from '../../core/stats';
import { gameCoverage } from '../../core/coverage';
import { introducedToday } from '../../core/session';
import { esc, pct, whenText } from '../dom';
import { icon } from '../icons';
import { tagName, txt } from '../coach';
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
  const cov = app.explorer ? gameCoverage(rep, app.explorer, app.bucket) : null;
  const tags = tagMastery(rep, app.cards).slice(0, 4);
  const hour = new Date().getHours();
  const greet = hour < 11 ? 'Guten Morgen' : hour < 18 ? 'Hallo' : 'Guten Abend';

  const upcoming = [...app.cards.values()].filter((c) => c.repId === rep.id && c.fsrs.due > new Date().toISOString()).sort((a, b) => a.fsrs.due.localeCompare(b.fsrs.due));
  const nextDay = upcoming[0]?.fsrs.due.slice(0, 10);
  const nextCount = upcoming.filter((c) => c.fsrs.due.slice(0, 10) === nextDay).length;
  const todayText = due
    ? `Heute dran: ${due} ${due === 1 ? 'Zug' : 'Züge'} wiederholen${newToday ? `, danach ${newToday} neue` : ''}.`
    : newToday
      ? `Heute dran: ${newToday} neue Züge lernen.`
      : `Für heute erledigt.${upcoming.length ? ` Nächste Abfrage ${whenText(upcoming[0].fsrs.due)} (${nextCount} ${nextCount === 1 ? 'Zug' : 'Züge'}).` : ''} Sparring ist freiwillig.`;

  const primary = due
    ? { to: '#/review', label: `${due} ${due === 1 ? 'Zug' : 'Züge'} wiederholen`, sub: newToday ? `danach ${newToday} neue lernen` : `ca. ${Math.max(1, Math.round(due / 4))} Min.`, ic: 'review' }
    : newToday
      ? { to: '#/learn', label: `${newToday} neue Züge lernen`, sub: `ca. ${Math.max(2, Math.round(newToday / 2))} Min.`, ic: 'learn' }
      : { to: '#/sparring', label: 'Sparring-Partie spielen', sub: 'freiwillig', ic: 'sword' };

  root.innerHTML = `
  <div class="page home">
    <header class="hero">
      <div class="hero-t">
        <p class="eyebrow">${esc(greet)}</p>
        <h1>${esc(rep.name)}</h1>
        <p class="muted">${txt('Gegen 1.d4/c4/Nf3 Königsinder, gegen 1.e4 Pirc')}</p>
        <p class="muted">Stufe ${esc(bandText(app.settings.rating))} · ${st.learned} von ${st.total} Zügen gelernt</p>
      </div>
      ${ring(st.total ? st.learned / st.total : 0, `${pct(st.learned, st.total)} %`, 'gelernt')}
    </header>

    ${due || newToday ? '' : `<p class="today done">${esc(todayText)}</p>`}

    <button class="btn primary xl cta" id="cta">${icon(primary.ic)}<span class="cta-t"><span>${esc(primary.label)}</span><small>${esc(primary.sub)}</small></span>${icon('chev')}</button>

    <div class="tiles two">
      <div class="tile"><span class="ic-wrap flame">${icon('flame')}</span><b>${sk}</b><span>${sk === 1 ? 'Tag' : 'Tage'} Serie</span></div>
      <div class="tile"><span class="ic-wrap">${icon('target')}</span><b>${acc.n ? acc.pct + ' %' : '–'}</b><span>richtig (7 Tage)</span></div>
    </div>

    <section class="card">
      <div class="card-h"><h2>Abdeckung</h2><a href="#/coverage" class="link">Details${icon('chev')}</a></div>
      ${cov ? `<div class="meter"><i style="width:${cov.percent}%"></i></div>
        <p class="muted">Dein Repertoire deckt <b class="accent">${Math.round(cov.percent)} %</b> deiner Partien ab (Stufe ${esc(bandText(app.settings.rating))}, bis Zug 6 oder bis zum Plan).</p>`
      : `<p class="muted">Noch keine Lichess-Statistik vorhanden.</p>`}
    </section>

    <section class="card">
      <div class="card-h"><h2>Gelernt nach Thema</h2><a href="#/plans" class="link">Pläne${icon('chev')}</a></div>
      <div class="bars">${tags.map((t) => `<div class="bar-row"><span>${esc(tagName(t.tag))}</span><div class="bar"><i class="l" style="width:${pct(t.learned, t.total)}%"></i><i class="m" style="width:${pct(t.mastered, t.total)}%"></i></div><em>${t.learned}/${t.total}</em></div>`).join('')}</div>
      <p class="legend"><i class="m"></i>sicher (≥ 7 Tage) <i class="l"></i>gelernt</p>
    </section>

    <div class="quick">
      <a class="qa" href="#/drill">${icon('repeat')}<b>Drill</b><span>Gelernte Linie, bis sie sitzt</span></a>
      <a class="qa" href="#/sparring">${icon('sword')}<b>Sparring</b><span>Ganze Partie gegen Weiß</span></a>
      <a class="qa" href="#/tree">${icon('tree')}<b>Alle Linien</b><span>${rep.lines.length} Linien als Baum</span></a>
      <a class="qa" href="#/plans">${icon('compass')}<b>Pläne</b><span>Was tun nach dem Repertoire</span></a>
    </div>
  </div>`;
  (root.querySelector('#cta') as HTMLElement).onclick = () => go(primary.to);
}
