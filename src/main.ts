import '@lichess-org/chessground/assets/chessground.base.css';
import '@lichess-org/chessground/assets/chessground.cburnett.css';
import './styles.css';
import { registerSW } from 'virtual:pwa-register';
import { app } from './app';
import { planReview, nextLearnLine, introducedToday } from './core/session';
import { lineFrequency } from './core/explorer';
import type { RepLine } from './core/repertoire';
import { Trainer, type Item } from './ui/trainer';
import { Sparring, sparringSetup } from './ui/screens/sparring';
import { home } from './ui/screens/home';
import { treeScreen, linesByPrefix } from './ui/screens/tree';
import { plansScreen, coverageScreen, settingsScreen } from './ui/screens/other';
import { icon } from './ui/icons';
import { esc, sheet, toast, whenText, closeAllSheets, sleep } from './ui/dom';
import { unlockAudio } from './ui/sound';
import { notationHelp } from './ui/help';

const NAV = [
  { to: '#/', name: 'Start', ic: 'home' },
  { to: '#/learn', name: 'Lernen', ic: 'learn' },
  { to: '#/review', name: 'Wiederholen', ic: 'review' },
  { to: '#/sparring', name: 'Sparring', ic: 'sword' },
  { to: '#/more', name: 'Mehr', ic: 'dots' },
];

const view = document.getElementById('view')!;
const nav = document.getElementById('nav')!;
let active: { destroy(): void } | null = null;

function go(to: string) { if (location.hash === to) route(); else location.hash = to; }

function setNav(hash: string) {
  const due = app.dueIds().size;
  const base = '#/' + (hash.split('/')[1] ?? '');
  const cur = ['#/tree', '#/plans', '#/coverage', '#/settings', '#/drill', '#/help'].includes(base) ? '#/more' : base === '#/' ? '#/' : base;
  nav.innerHTML = NAV.map((n) => `<a href="${n.to}" class="${n.to === cur ? 'on' : ''}" ${n.to === cur ? 'aria-current="page"' : ''}>
    ${icon(n.ic)}<span>${n.name}</span>${n.to === '#/review' && due ? `<em>${due > 99 ? '99+' : due}</em>` : ''}</a>`).join('');
}

function fullscreen(on: boolean) { document.body.classList.toggle('focus', on); }

function emptyState(title: string, text: string, actions: { to: string; label: string; ic: string; primary?: boolean }[], ic = 'check') {
  view.innerHTML = `<div class="page empty"><div class="empty-ic">${icon(ic)}</div><h1>${esc(title)}</h1><p>${text}</p>
    <div class="stack-btns">${actions.map((a) => `<a class="btn ${a.primary ? 'primary' : ''}" href="${a.to}">${icon(a.ic)}<span>${esc(a.label)}</span></a>`).join('')}</div></div>`;
}

/** „heute um 18:30“, „morgen ab 4 Uhr“ oder „in 3 Tagen“ */
function learnItems(skip: Set<string>, prefix?: string): Item[] | null {
  const rep = app.rep;
  const repLines = prefix ? linesByPrefix(prefix) : rep.lines;
  const sub = { ...rep, lines: repLines };
  // Ohne Auswahl: die Linie zuerst, die in Partien deiner Stufe am häufigsten vorkommt
  const weight = prefix ? undefined : (l: RepLine) => lineFrequency(l.sans, l.fens, app.explorer, app.bucket, rep.color);
  const n = nextLearnLine(sub, app.cards, skip, weight);
  if (!n) return null;
  skip.add(n.line.id);
  const stopAt = n.line.sans.length - 1;
  return [{ line: n.line, stopAt, phase: 'show' }, { line: n.line, stopAt, phase: 'quiz' }];
}

let lastHash = '';
/** Unterseiten (Mehr → …) bekommen oben einen Zurück-Knopf: zurück dorthin, woher man kam. */
function addBack(from: string) {
  const page = view.querySelector('.page');
  if (!page || view.querySelector('.crumb')) return;
  const names: [RegExp, string][] = [[/^#\/$/, 'Start'], [/^#\/sparring$/, 'Sparring'], [/^#\/tree/, 'Alle Linien'], [/^#\/drill$/, 'Drill']];
  const hit = from !== location.hash ? names.find(([re]) => re.test(from)) : undefined;
  const target = hit ? from : '#/more';
  const name = hit ? hit[1] : 'Mehr';
  page.insertAdjacentHTML('afterbegin', `<button class="crumb" type="button">${icon('back')}<span>${name}</span></button>`);
  (page.querySelector('.crumb') as HTMLElement).onclick = () => go(target);
}

/** Wartende neue Version (wird beim nächsten ruhigen Seitenwechsel geladen). */
let pendingUpdate: (() => void) | null = null;

/**
 * Notbremse für hängende Updates: Ist auf dem Server eine andere Version als hier,
 * und hat der Service Worker nach 20 s noch nicht neu geladen, Offline-Speicher leeren und neu laden.
 * Der Lernfortschritt liegt in IndexedDB und bleibt erhalten.
 */
let versionChecking = false;
async function versionCheck() {
  if (versionChecking || import.meta.env.DEV) return;
  versionChecking = true;
  try {
    const r = await fetch(`${import.meta.env.BASE_URL}version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!r.ok) return;
    const { build } = await r.json() as { build: string };
    if (!build || build === __BUILD__) return;
    // pro Server-Version nur ein Versuch (sonst Endlosschleife, falls Safari noch eine alte Seite zwischenspeichert)
    if (localStorage.getItem('hardReset') === build) return;
    await sleep(20000);
    const hard = async () => {
      localStorage.setItem('hardReset', build);
      const regs = await navigator.serviceWorker?.getRegistrations?.() ?? [];
      await Promise.all(regs.map((g) => g.unregister()));
      if ('caches' in window) await Promise.all((await caches.keys()).map((k) => caches.delete(k)));
      // Abfrage-Parameter umgeht den HTTP-Zwischenspeicher für index.html
      location.replace(`${location.pathname}?v=${encodeURIComponent(build)}${location.hash}`);
    };
    pendingUpdate = () => { void hard(); };
    if (!document.body.classList.contains('focus')) pendingUpdate();
  } catch { /* offline: egal */ } finally { versionChecking = false; }
}

function route() {
  if (pendingUpdate) { const u = pendingUpdate; pendingUpdate = null; u(); return; }
  const from = lastHash;
  lastHash = location.hash || '#/';
  active?.destroy();
  active = null;
  closeAllSheets();
  const hash = location.hash || '#/';
  const [, page, arg] = hash.split('/');
  setNav(hash);
  fullscreen(false);
  window.scrollTo(0, 0);
  const back = () => go('#/');
  const rep = app.rep;

  switch (page) {
    case '':
    case undefined:
      home(view, go);
      break;
    case 'learn': {
      const today = introducedToday([...app.cards.values()].filter((c) => c.repId === rep.id));
      const left = app.settings.dailyNewLimit - today;
      if (left <= 0 && !arg && location.search !== '?more') {
        const due = app.dueIds().size;
        const next = [...app.cards.values()].filter((c) => c.repId === rep.id && c.fsrs.due > new Date().toISOString()).sort((a, b) => a.fsrs.due.localeCompare(b.fsrs.due))[0];
        emptyState('Tagesziel erreicht', `${today} neue Züge gelernt.${next ? ` Erstes Wiederholen: <b>${esc(whenText(next.fsrs.due))}</b>.` : ''}</p>
          <p class="muted">Zu viel Neues auf einmal vergisst man schneller. Mehr pro Tag: Mehr → Einstellungen.`, [
          ...(due ? [{ to: '#/review', label: `Jetzt wiederholen (${due} fällig)`, ic: 'review', primary: true }]
            : [{ to: '#/sparring', label: 'Gelerntes im Sparring anwenden', ic: 'sword', primary: true }]),
          { to: '#/learn/+', label: 'Trotzdem noch eine Linie lernen', ic: 'learn' },
        ], 'trophy');
        break;
      }
      const skip = new Set<string>();
      const prefix = arg && arg !== '+' ? arg : undefined;
      let items = learnItems(skip, prefix);
      if (!items && prefix) {
        // alles schon gelernt: die Linie(n) noch einmal zeigen
        const ls = linesByPrefix(prefix);
        items = ls.flatMap((l) => [{ line: l, stopAt: l.sans.length - 1, phase: 'show' as const }, { line: l, stopAt: l.sans.length - 1, phase: 'quiz' as const }]);
      }
      if (!items?.length) {
        emptyState('Alles gelernt', 'Du hast jeden Zug des Repertoires einmal gelernt. Neue Linien kommen mit Updates oder aus dem Sparring dazu.', [
          { to: '#/review', label: 'Wiederholen', ic: 'review', primary: true }, { to: '#/sparring', label: 'Sparring', ic: 'sword' }]);
        break;
      }
      fullscreen(true);
      active = new Trainer(view, 'learn', items, back, () => {
        const t = introducedToday([...app.cards.values()].filter((c) => c.repId === rep.id));
        if (!prefix && t >= app.settings.dailyNewLimit) return null;
        return prefix ? null : learnItems(skip);
      });
      break;
    }
    case 'review': {
      const due = app.dueIds();
      if (!due.size) {
        const next = [...app.cards.values()].filter((c) => c.repId === rep.id).sort((a, b) => a.fsrs.due.localeCompare(b.fsrs.due))[0];
        const newLeft = app.settings.dailyNewLimit - introducedToday([...app.cards.values()].filter((c) => c.repId === rep.id)) > 0;
        emptyState('Nichts zu wiederholen', next ? `Nächstes Wiederholen: <b>${esc(whenText(next.fsrs.due))}</b>.` : 'Lerne zuerst ein paar Züge, dann plant die App das Wiederholen.', newLeft
          ? [{ to: '#/learn', label: 'Neu lernen', ic: 'learn', primary: true }, { to: '#/sparring', label: 'Sparring', ic: 'sword' }]
          : [{ to: '#/sparring', label: 'Sparring', ic: 'sword', primary: true }, { to: '#/drill', label: 'Drill', ic: 'repeat' }]);
        break;
      }
      fullscreen(true);
      const plan = planReview(rep, due);
      active = new Trainer(view, 'review', plan.map((p) => ({ line: p.line, stopAt: p.stopAt, phase: 'review' as const })), back);
      break;
    }
    case 'drill': {
      if (!arg) { treeScreen(view, go, true); addBack(from.startsWith('#/drill') ? '' : from); break; }
      const all = linesByPrefix(arg);
      if (!all.length) { go('#/drill'); break; }
      // Drill übt nur Gelerntes: Linien, deren eigene Züge alle schon eine Karte haben
      const ls = all.filter((l) => l.fens.every((f, i) => i >= l.sans.length || f.split(' ')[1] !== rep.color || !rep.positions[f]?.moves.some((m) => m.by === 'me') || !!app.card(f)));
      if (!ls.length) {
        emptyState('Erst lernen', 'Drill übt nur Linien, die du schon gelernt hast. Lern diese Linien zuerst.', [
          { to: `#/learn/${arg}`, label: 'Diese Linien lernen', ic: 'learn', primary: true }, { to: '#/drill', label: 'Andere Linien', ic: 'tree' }], 'learn');
        break;
      }
      fullscreen(true);
      const shuffled = [...ls].sort(() => Math.random() - 0.5);
      active = new Trainer(view, 'drill', shuffled.map((l) => ({ line: l, stopAt: l.sans.length - 1, phase: 'drill' as const })), () => go('#/drill'));
      break;
    }
    case 'sparring':
      if (arg === 'play') { fullscreen(true); active = new Sparring(view, () => go('#/sparring')); }
      else sparringSetup(view, go);
      break;
    case 'tree': treeScreen(view, go); addBack(from.startsWith('#/tree') ? '' : from); break;
    case 'plans': plansScreen(view); addBack(from); break;
    case 'coverage': coverageScreen(view); addBack(from); break;
    case 'settings': settingsScreen(view); addBack(from); break;
    case 'help': history.replaceState(null, '', '#/more'); setNav('#/more'); route(); notationHelp(); break;
    case 'more': {
      const due = app.dueIds().size;
      const group = (h: string, items: string[][]) => `<h2 class="menu-h">${h}</h2><div class="menu">${items.map(([to, ic, t, s]) =>
        `<a class="menu-i" href="${to}">${icon(ic)}<div><b>${t}</b><span>${s}</span></div>${icon('chev')}</a>`).join('')}</div>`;
      view.innerHTML = `<div class="page"><header class="hero small"><div><h1>Mehr</h1></div></header>
        ${group('Üben', [
          ['#/learn', 'learn', 'Lernen', 'Neue Züge mit Erklärung, dann aus dem Kopf nachspielen'],
          ['#/review', 'review', 'Wiederholen', due ? `${due} fällig · Gelerntes kurz vor dem Vergessen abfragen` : 'Gelerntes kurz vor dem Vergessen abfragen'],
          ['#/drill', 'repeat', 'Drill', 'Gelernte Linien am Stück, so oft du willst'],
          ['#/sparring', 'sword', 'Sparring', 'Ganze Partie gegen Weiß deiner Stufe'],
        ])}
        ${group('Nachschlagen', [
          ['#/tree', 'tree', 'Alle Linien', `Deine ${rep.lines.length} Linien als Baum`],
          ['#/plans', 'compass', 'Pläne', 'Was tun, wenn die Züge aus dem Kopf zu Ende sind'],
          ['#/help', 'help', 'Züge lesen', app.settings.notation === 'de' ? 'Was 6...e5 und Sf3 bedeuten' : 'Was 6...e5 und Nf3 bedeuten'],
        ])}
        ${group('App', [
          ['#/settings', 'gear', 'Einstellungen', 'Stufe, Feldnamen, Ton, Laptop ↔ iPhone'],
        ])}
        ${group('Für Neugierige', [
          ['#/coverage', 'shield', 'Lücken', 'Wie viel deiner Partien das Repertoire abdeckt'],
        ])}
      </div>`;
      break;
    }
    default:
      go('#/');
  }
}

/** Tastenkürzel am Laptop: Enter/Leertaste = Weiter, H = Tipp, Esc = zurück */
function keys() {
  window.addEventListener('keydown', (e) => {
    if ((e.target as HTMLElement).closest('input, textarea, select')) return;
    const click = (sel: string) => { const b = document.querySelector<HTMLElement>(sel); if (b && !b.classList.contains('hidden') && b.offsetParent) { e.preventDefault(); b.click(); } };
    if (e.key === 'Enter' || e.key === ' ') {
      if (e.repeat) return;
      // Erklärung nach dem eigenen Zug: weiter, außer ein Bedienelement hat den Fokus oder ein früherer Zug wird angesehen
      const go = '#t-go:not(.hidden), #s-go:not(.hidden)';
      if (!document.querySelector(go) || document.querySelector('.sheet')) click('.sheet #close, #t-next');
      else if (!(e.target as HTMLElement).closest('button, a, summary')) click(document.querySelector('.peek-back') ? '.peek-back' : go);
    }
    else if (e.key === 'h' || e.key === 'H') click('#t-hint');
    else if (e.key === 'Escape') { const bg = document.querySelector<HTMLElement>('.sheet-bg'); if (bg) bg.click(); else click('#t-back, #s-back'); }
  });
}

/** Beim allerersten Start: kurz erklären, wie die App funktioniert. */
async function welcome() {
  const { getKv, setKv } = await import('./storage/db');
  if (await getKv('welcomed', false)) return;
  sheet(`
    <h2>Willkommen</h2>
    <p class="muted">Dein Eröffnungstrainer mit Schwarz: Königsinder, gegen 1.e4 als Pirc (gleicher Aufbau).</p>
    <div class="steps">
      <div>${icon('learn')}<p><b>Lernen</b> Ein grüner Pfeil zeigt den Zug, danach spielst du ihn aus dem Kopf.</p></div>
      <div>${icon('review')}<p><b>Wiederholen</b> Die App fragt Gelerntes ab, bevor du es vergisst.</p></div>
      <div>${icon('sword')}<p><b>Sparring</b> Ganze Partie gegen Weiß deiner Stufe.</p></div>
    </div>
    <button class="btn ghost" id="nh">${icon('help')}<span>So liest du Züge wie 6...e5</span></button>
    <button class="btn primary xl" id="close">Los geht’s</button>
  `, (el, close) => {
    (el.querySelector('#close') as HTMLElement).onclick = close;
    (el.querySelector('#nh') as HTMLElement).onclick = () => { close(); setTimeout(notationHelp, 300); };
  });
  await setKv('welcomed', true);
}

async function start() {
  unlockAudio();
  const splash = document.getElementById('splash-msg');
  try {
    await app.load((m) => { if (splash) splash.textContent = m; });
  } catch (e) {
    if (splash) splash.textContent = `Laden fehlgeschlagen: ${(e as Error).message}`;
    return;
  }
  document.body.classList.add('ready');
  window.addEventListener('hashchange', route);
  app.on(() => { if (!active) setNav(location.hash || '#/'); });
  route();
  keys();
  if (!app.cards.size) welcome();
  // Updates: beim Öffnen, beim Zurückkehren in die App und stündlich nachsehen.
  // Neue Version sofort laden, außer mitten in Lernen/Sparring: dann beim nächsten Seitenwechsel.
  registerSW({
    onNeedReload() {
      pendingUpdate = () => location.reload();
      if (!document.body.classList.contains('focus')) pendingUpdate();
      else toast('Neue Version da. Sie wird geladen, sobald du hier fertig bist.');
    },
    onOfflineReady() { toast('Bereit für offline.', 'good'); },
    onRegisteredSW(_url, r) {
      if (!r) return;
      const check = () => { if (navigator.onLine) { r.update().catch(() => undefined); void versionCheck(); } };
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
      setInterval(check, 60 * 60 * 1000);
      void versionCheck();
    },
  });
}

start();
