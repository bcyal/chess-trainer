/**
 * Satter Holzklang beim Ziehen, ganz ohne Audiodateien (Web Audio).
 * Ein Zug = kurzer, harter Anschlag (gefiltertes Rauschen) + hölzerner Körper (tiefer Ton mit Tonhöhenabfall)
 * + kurze Resonanz des Bretts. Schlagen = zwei Figuren treffen sich: doppelter, kräftigerer Klang.
 */
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noise: AudioBuffer | null = null;
let enabled = true;

export function setSound(on: boolean) { enabled = on; }

/** iPhone: Safari schaltet Web-Töne im Lautlos-Modus stumm. „playback“ spielt trotzdem (hält dabei Musik anderer Apps an). */
export const canIgnoreMute = typeof navigator !== 'undefined' && 'audioSession' in navigator;
export function setIgnoreMute(on: boolean) {
  if (canIgnoreMute) (navigator as unknown as { audioSession: { type: string } }).audioSession.type = on ? 'playback' : 'auto';
}

function ac(): AudioContext | null {
  if (!enabled) return null;
  if (!ctx) {
    const C = window.AudioContext || (window as any).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
    master = ctx.createGain();
    master.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -10;
    comp.ratio.value = 4;
    master.connect(comp).connect(ctx.destination);
    noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.25), ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

/**
 * Browser erlauben Ton erst nach einer Berührung oder einem Tastendruck.
 * Bei jeder Eingabe freischalten, bis der Ton wirklich läuft (Chrome startet manchmal „pausiert“).
 */
export function unlockAudio() {
  const evs = ['pointerdown', 'touchend', 'keydown'] as const;
  const once = () => {
    const c = ac();
    if (c) {
      const b = c.createBuffer(1, 1, c.sampleRate);
      const s = c.createBufferSource();
      s.buffer = b; s.connect(c.destination); s.start();
    }
    if (!c || c.state === 'running') evs.forEach((e) => window.removeEventListener(e, once));
  };
  evs.forEach((e) => window.addEventListener(e, once));
}

/** Zustand für „Ton testen“: läuft der Ton in der App? */
export async function soundCheck(): Promise<'off' | 'unsupported' | 'blocked' | 'running'> {
  if (!enabled) return 'off';
  const c = ac();
  if (!c) return 'unsupported';
  if (c.state !== 'running') { try { await c.resume(); } catch { /* egal */ } }
  return c.state === 'running' ? 'running' : 'blocked';
}

function env(g: GainNode, t: number, peak: number, attack: number, decay: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
}

function knock(c: AudioContext, t: number, strength = 1, pitch = 1) {
  // 1) Anschlag: kurzes, hell gefiltertes Rauschen
  const n = c.createBufferSource();
  n.buffer = noise;
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass'; bp.frequency.value = 3200 * pitch; bp.Q.value = 0.9;
  const ng = c.createGain();
  env(ng, t, 0.55 * strength, 0.001, 0.022);
  n.connect(bp).connect(ng).connect(master!);
  n.start(t, Math.random() * 0.1, 0.06);

  // 2) Holzkörper: tiefer Ton, der schnell abfällt
  const o = c.createOscillator();
  o.type = 'sine';
  o.frequency.setValueAtTime(260 * pitch, t);
  o.frequency.exponentialRampToValueAtTime(150 * pitch, t + 0.06);
  const og = c.createGain();
  env(og, t, 0.75 * strength, 0.002, 0.075);
  o.connect(og).connect(master!);
  o.start(t); o.stop(t + 0.12);

  // 3) Brettresonanz: schmales Band, etwas länger
  const r = c.createBufferSource();
  r.buffer = noise;
  const rf = c.createBiquadFilter();
  rf.type = 'bandpass'; rf.frequency.value = 820 * pitch; rf.Q.value = 9;
  const rg = c.createGain();
  env(rg, t, 0.9 * strength, 0.002, 0.09);
  r.connect(rf).connect(rg).connect(master!);
  r.start(t, Math.random() * 0.1, 0.12);
}

function tone(c: AudioContext, t: number, f: number, dur: number, vol: number, type: OscillatorType = 'sine') {
  const o = c.createOscillator();
  o.type = type; o.frequency.value = f;
  const g = c.createGain();
  env(g, t, vol, 0.004, dur);
  o.connect(g).connect(master!);
  o.start(t); o.stop(t + dur + 0.05);
  // Obertöne wie bei einem Holz-Xylophon
  const o2 = c.createOscillator();
  o2.type = 'sine'; o2.frequency.value = f * 3.93;
  const g2 = c.createGain();
  env(g2, t, vol * 0.18, 0.002, dur * 0.35);
  o2.connect(g2).connect(master!);
  o2.start(t); o2.stop(t + dur);
}

export const sound = {
  move() { const c = ac(); if (c) knock(c, c.currentTime + 0.005, 1, 0.97 + Math.random() * 0.06); },
  capture() {
    const c = ac(); if (!c) return;
    const t = c.currentTime + 0.005;
    knock(c, t, 1.15, 1.05);
    knock(c, t + 0.045, 0.8, 0.9);
  },
  check() { const c = ac(); if (!c) return; const t = c.currentTime + 0.005; knock(c, t, 1.1, 1); tone(c, t + 0.03, 1046, 0.12, 0.08, 'triangle'); },
  /** dezent bestätigen: zwei warme Holztöne nach oben */
  good() { const c = ac(); if (!c) return; const t = c.currentTime + 0.09; tone(c, t, 784, 0.18, 0.12); tone(c, t + 0.07, 1175, 0.26, 0.11); },
  /** sanft, aber deutlich: tiefer, gedämpfter Doppelton nach unten */
  bad() { const c = ac(); if (!c) return; const t = c.currentTime + 0.06; tone(c, t, 233, 0.16, 0.2, 'triangle'); tone(c, t + 0.11, 175, 0.24, 0.2, 'triangle'); },
  /** Linie geschafft: kleines Arpeggio */
  done() { const c = ac(); if (!c) return; const t = c.currentTime + 0.05; [523, 659, 784, 1046].forEach((f, i) => tone(c, t + i * 0.085, f, 0.3, 0.1)); },
  levelUp() { const c = ac(); if (!c) return; const t = c.currentTime + 0.05; [392, 523, 659, 784, 1046, 1318].forEach((f, i) => tone(c, t + i * 0.07, f, 0.35, 0.09)); },
};

/** Kurzes Vibrieren (Android); iOS-Safari unterstützt die Vibrations-API nicht. */
export function buzz(pattern: number | number[]) {
  try { navigator.vibrate?.(pattern); } catch { /* egal */ }
}
