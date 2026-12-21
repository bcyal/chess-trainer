import type { Repertoire } from './repertoire';

/** EPD (normalisierte FEN) → [ECO, Name] aus lichess-org/chess-openings (CC0). */
export type OpeningMap = Record<string, [string, string]>;

export interface OpeningName { eco: string; name: string }

/** Tiefster bekannter Eröffnungsname entlang einer Stellungsfolge. */
export function deepestName(fens: string[], map: OpeningMap): OpeningName | undefined {
  for (let i = fens.length - 1; i >= 0; i--) {
    const o = map[fens[i]];
    if (o) return { eco: o[0], name: o[1] };
  }
  return undefined;
}

/** Name für jede Linie des Repertoires setzen. */
export function nameLines(rep: Repertoire, map: OpeningMap): void {
  for (const l of rep.lines) {
    const n = deepestName(l.fens, map);
    if (n) { l.name = n.name; l.eco = n.eco; }
  }
}

/** Englische Lichess-Namen kurz ins Deutsche übertragen (nur die häufigsten Begriffe). */
const DE: [RegExp, string][] = [
  [/King's Indian Defense/g, 'Königsindisch'],
  [/King's Indian Attack/g, 'Königsindischer Angriff'],
  [/Queen's Pawn Game/g, 'Damenbauernspiel'],
  [/West Indian Defense/g, 'Westindisch'],
  [/East Indian Defense/g, 'Ostindisch'],
  [/Indian Defense/g, 'Indische Verteidigung'],
  [/English Opening/g, 'Englisch'],
  [/Zukertort Opening/g, 'Zukertort-Eröffnung'],
  [/Réti Opening/g, 'Réti'],
  [/Trompowsky Attack/g, 'Trompowsky'],
  [/Torre Attack/g, 'Torre-Angriff'],
  [/Accelerated London System/g, 'Beschleunigtes London-System'],
  [/London System/g, 'London-System'],
  [/Rapport-Jobava System/g, 'Jobava-London'],
  [/Colle System/g, 'Colle-System'],
  [/Orthodox Variation/g, 'Orthodoxe Variante'],
  [/Classical Variation/g, 'Klassische Variante'],
  [/Exchange Variation/g, 'Abtauschvariante'],
  [/Fianchetto Variation/g, 'Fianchetto-Variante'],
  [/Sämisch Variation/g, 'Sämisch-Variante'],
  [/Four Pawns Attack/g, 'Vierbauern-Angriff'],
  [/Averbakh Variation/g, 'Averbakh-Variante'],
  [/Makogonov Variation/g, 'Makogonov-Variante'],
  [/Petrosian Variation/g, 'Petrosian-Variante'],
  [/Normal Variation/g, 'Normale Variante'],
  [/Classical System/g, 'Klassisches System'],
  [/Neo-Classical Line/g, 'Neoklassische Linie'],
  [/Bayonet Attack/g, 'Bajonett-Angriff'],
  [/Gligoric System/g, 'Gligoric-System'],
  [/Panno Variation/g, 'Panno-Variante'],
  [/Smyslov Variation/g, 'Smyslov-Variante'],
  [/Semi-Classical Variation/g, 'Halbklassische Variante'],
  [/Kramer Variation/g, 'Kramer-Variante'],
  [/Benko Attack/g, 'Benko-Angriff'],
  [/Variation/g, 'Variante'],
  [/System/g, 'System'],
  [/Line/g, 'Linie'],
  [/Attack/g, 'Angriff'],
  [/Defense/g, 'Verteidigung'],
  [/Gambit/g, 'Gambit'],
  [/Main Line/g, 'Hauptlinie'],
];
export function germanName(name: string): string {
  return DE.reduce((s, [re, r]) => s.replace(re, r), name);
}

/** Kurzer deutscher Name für Titelzeilen: ohne den Repertoire-Namen davor. */
export function shortName(name: string): string {
  const g = germanName(name);
  const i = g.indexOf(': ');
  return i > 0 && /Königsindisch/.test(g.slice(0, i)) ? g.slice(i + 2) : g;
}
