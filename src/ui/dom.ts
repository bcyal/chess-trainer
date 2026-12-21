/** Text für HTML-Strings sicher machen. */
export function esc(s: unknown): string {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export function $(sel: string, root: ParentNode = document): HTMLElement {
  const el = root.querySelector(sel);
  if (!el) throw new Error(`Element fehlt: ${sel}`);
  return el as HTMLElement;
}

export function html(el: HTMLElement, s: string): HTMLElement { el.innerHTML = s; return el; }

export function sleep(ms: number): Promise<void> { return new Promise((r) => setTimeout(r, ms)); }

export function toast(text: string, kind: 'info' | 'good' | 'bad' = 'info', ms = 2600): void {
  let host = document.getElementById('toasts');
  if (!host) { host = document.createElement('div'); host.id = 'toasts'; document.body.append(host); }
  const t = document.createElement('div');
  t.className = `toast ${kind}`;
  t.textContent = text;
  host.append(t);
  requestAnimationFrame(() => t.classList.add('in'));
  setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 300); }, ms);
}

const openSheets = new Set<() => void>();
/** Alle offenen Sheets schließen (beim Seitenwechsel, z. B. Wisch-Zurück auf dem iPhone). */
export function closeAllSheets() { for (const c of [...openSheets]) c(); }

/** Bottom-Sheet (Dialog von unten). Gibt eine Funktion zum Schließen zurück. */
export function sheet(content: string, onMount?: (el: HTMLElement, close: () => void) => void): () => void {
  const wrap = document.createElement('div');
  wrap.className = 'sheet-wrap';
  wrap.innerHTML = `<div class="sheet-bg"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${content}</div>`;
  document.body.append(wrap);
  requestAnimationFrame(() => wrap.classList.add('in'));
  const close = () => { openSheets.delete(close); wrap.classList.remove('in'); wrap.style.pointerEvents = 'none'; setTimeout(() => wrap.remove(), 280); };
  openSheets.add(close);
  wrap.querySelector('.sheet-bg')!.addEventListener('click', close);
  onMount?.(wrap.querySelector('.sheet') as HTMLElement, close);
  return close;
}

export function pct(n: number, d: number): number { return d ? Math.round((n / d) * 100) : 0; }

/** Zeitpunkt kurz und verständlich: „heute um 14:30 Uhr“, „morgen ab 4 Uhr“, „in 3 Tagen“. */
export function whenText(iso: string): string {
  const d = new Date(iso), now = new Date();
  const day = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diff = Math.round((day(d) - day(now)) / 86400000);
  const hm = d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  if (diff <= 0) return `heute um ${hm} Uhr`;
  if (diff === 1) return d.getMinutes() === 0 ? `morgen ab ${d.getHours()} Uhr` : `morgen um ${hm} Uhr`;
  return `in ${diff} Tagen`;
}
