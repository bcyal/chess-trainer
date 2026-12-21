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
  // Eröffnungsfamilien
  [/King's Indian Defense/g, 'Königsindisch'],
  [/King's Indian Attack/g, 'Königsindischer Angriff'],
  [/King's Indian Formation/g, 'Königsindischer Aufbau'],
  [/King's Pawn Game/g, 'Königsbauernspiel'],
  [/King's Pawn Opening/g, 'Königsbauernspiel'],
  [/Queen's Pawn Game/g, 'Damenbauernspiel'],
  [/Queen's Gambit Declined/g, 'Abgelehntes Damengambit'],
  [/Queen's Gambit Accepted/g, 'Angenommenes Damengambit'],
  [/Queen's Gambit/g, 'Damengambit'],
  [/Queen's Indian Defense/g, 'Damenindisch'],
  [/Nimzo-Indian Defense/g, 'Nimzo-Indisch'],
  [/Bogo-Indian Defense/g, 'Bogo-Indisch'],
  [/Old Indian Defense/g, 'Altindisch'],
  [/Grünfeld Defense/g, 'Grünfeld-Indisch'],
  [/West Indian Defense/g, 'Westindisch'],
  [/East Indian Defense/g, 'Ostindisch'],
  [/Indian Defense/g, 'Indische Verteidigung'],
  [/Indian Game/g, 'Indische Verteidigung'],
  [/Benoni Defense/g, 'Benoni'],
  [/Benko Gambit/g, 'Wolga-Gambit'],
  [/Dutch Defense/g, 'Holländisch'],
  [/Slav Defense/g, 'Slawisch'],
  [/Catalan Opening/g, 'Katalanisch'],
  [/Sicilian Defense/g, 'Sizilianisch'],
  [/French Defense/g, 'Französisch'],
  [/Caro-Kann Defense/g, 'Caro-Kann'],
  [/Pirc Defense/g, 'Pirc'],
  [/Modern Defense/g, 'Moderne Verteidigung'],
  [/Alekhine Defense/g, 'Aljechin'],
  [/Scandinavian Defense/g, 'Skandinavisch'],
  [/Italian Game/g, 'Italienisch'],
  [/Ruy Lopez/g, 'Spanisch'],
  [/Scotch Game/g, 'Schottisch'],
  [/Vienna Game/g, 'Wiener Partie'],
  [/Bishop's Opening/g, 'Läuferspiel'],
  [/Center Game/g, 'Mittelgambit'],
  [/Four Knights Game/g, 'Vierspringerspiel'],
  [/Three Knights Opening/g, 'Dreispringerspiel'],
  [/Bird Opening/g, 'Bird-Eröffnung'],
  [/Polish Opening/g, 'Polnisch'],
  [/Hungarian Opening/g, 'Ungarisch'],
  [/Nimzo-Larsen Attack/g, 'Nimzowitsch-Larsen-Angriff'],
  [/English Opening/g, 'Englisch'],
  [/Zukertort Opening/g, 'Zukertort-Eröffnung'],
  [/Réti Opening/g, 'Réti'],
  [/Trompowsky Attack/g, 'Trompowsky'],
  [/Torre Attack/g, 'Torre-Angriff'],
  [/Accelerated London System/g, 'Beschleunigtes London-System'],
  [/London System/g, 'London-System'],
  [/Rapport-Jobava System/g, 'Jobava-London'],
  [/Colle System/g, 'Colle-System'],
  [/Stonewall Attack/g, 'Stonewall-Angriff'],
  [/Barry Attack/g, 'Barry-Angriff'],
  [/Yates Variation/g, 'Yates-Variante'],
  // Varianten
  [/Semi-Classical Variation/g, 'Halbklassische Variante'],
  [/King's Indian Variation/g, 'Königsindische Variante'],
  [/Indian Variation/g, 'Indische Variante'],
  [/Pawn Push Variation/g, 'Vorstoß-Variante'],
  [/Immediate Fianchetto/g, 'Sofortiges Fianchetto'],
  [/Delayed Fianchetto/g, 'Spätes Fianchetto'],
  [/Austrian Attack/g, 'Österreichischer Angriff'],
  [/Quiet System/g, 'Ruhiges System'],
  [/Modern System/g, 'Modernes System'],
  [/Panno Main Line/g, 'Panno-Hauptvariante'],
  [/Lion Defense/g, 'Löwen-Verteidigung'],
  [/Lion's Jaw/g, 'Löwenrachen'],
  [/Rat Defense/g, 'Ratten-Verteidigung'],
  [/ Gambit Deferred/g, '-Gambit (später)'],
  [/(\w+)'s Line/g, '$1-Linie'],
  [/Orthodox Variation/g, 'Orthodoxe Variante'],
  [/Classical Variation/g, 'Klassische Variante'],
  [/Exchange Variation/g, 'Abtauschvariante'],
  [/Advance Variation/g, 'Vorstoßvariante'],
  [/Fianchetto Variation/g, 'Fianchetto-Variante'],
  [/Fianchetto Defense/g, 'Fianchetto-Verteidigung'],
  [/Sämisch Variation/g, 'Sämisch-Variante'],
  [/Four Pawns Attack/g, 'Vierbauern-Angriff'],
  [/Averbakh Variation/g, 'Averbakh-Variante'],
  [/Makogonov Variation/g, 'Makogonov-Variante'],
  [/Petrosian Variation/g, 'Petrosian-Variante'],
  [/Normal Variation/g, 'Normale Variante'],
  [/Symmetrical Variation/g, 'Symmetrische Variante'],
  [/Queen's Knight Variation/g, 'Damenspringer-Variante'],
  [/King's Knight Variation/g, 'Königsspringer-Variante'],
  [/Classical System/g, 'Klassisches System'],
  [/Neo-Classical Line/g, 'Neoklassische Linie'],
  [/Bayonet Attack/g, 'Bajonett-Angriff'],
  [/Gligoric System/g, 'Gligoric-System'],
  [/Panno Variation/g, 'Panno-Variante'],
  [/Smyslov Variation/g, 'Smyslov-Variante'],
  [/Kramer Variation/g, 'Kramer-Variante'],
  [/Benko Attack/g, 'Benko-Angriff'],
  [/Main Line/g, 'Hauptvariante'],
  [/Rare Variations?/g, 'Seltene Variante'],
  [/Rare Defenses/g, 'Seltene Antworten'],
  [/Normal Defense/g, 'Normale Verteidigung'],
  [/Symmetrical Defense/g, 'Symmetrische Verteidigung'],
  [/Normal Attack/g, 'Normaler Angriff'],
  [/Classical Fianchetto/g, 'Klassisches Fianchetto'],
  // Eigenname + Variante/Angriff usw.: mit Bindestrich („Byrne-Variante“)
  [/(\p{Lu}[\p{L}-]*(?<!es)) (Variation|Attack|System|Defense|Gambit)\b/gu, '$1-$2'],
  // einzelne Wörter zuletzt
  [/\bVariations\b/g, 'Varianten'],
  [/\bVariation\b/g, 'Variante'],
  [/\bLine\b/g, 'Linie'],
  [/\bAttack\b/g, 'Angriff'],
  [/\bDefense\b/g, 'Verteidigung'],
  [/\bOpening\b/g, 'Eröffnung'],
  [/\bGame\b/g, 'Spiel'],
  [/\bFormation\b/g, 'Aufbau'],
  [/\bSetup\b/g, 'Aufbau'],
  [/\bAccepted\b/g, 'angenommen'],
  [/\bDeclined\b/g, 'abgelehnt'],
  [/\bCountergambit\b/g, 'Gegengambit'],
  [/\bClassical\b/g, 'Klassisch'],
  [/\bModern\b/g, 'Modern'],
  [/\bDynamic\b/g, 'Dynamisch'],
  [/\bDevelopment\b/g, 'Entwicklung'],
  [/\bSymmetrical\b/g, 'Symmetrisch'],
  [/\bExchange\b/g, 'Abtausch'],
  [/\bAdvance\b/g, 'Vorstoß'],
  [/\bKnights\b/g, 'Springer'],
  [/\bKnight\b/g, 'Springer'],
  [/\bIndian\b/g, 'Indisch'],
  [/\bQueen's\b/g, 'Damen-'],
  [/\bKing's\b/g, 'Königs-'],
  [/\bwith\b/g, 'mit'],
  [/\band\b/g, 'und'],
  [/mit N([a-h]\d)/g, 'mit S$1'],
  [/mit B([a-h]\d)/g, 'mit L$1'],
  [/mit R([a-h]\d)/g, 'mit T$1'],
  [/mit Q([a-h]\d)/g, 'mit D$1'],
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
