# Lücken-Bericht (Stufe 1200–1399, Blitz + Rapid)

Stand: 21.12.2026, 12:56:28

**Abdeckung: 18.7 %** (86 von 461 Weiß-Zügen bis Zug 10 mit mindestens 2 % Häufigkeit haben eine geübte Antwort).

So geht es weiter: Für jede Lücke eine Antwort wählen (Vorschlag unten: Stockfish Tiefe 16, dazu wie oft und wie erfolgreich Schwarz sie in deiner Stufe spielt), mit Erklärung im Kommentarformat in `data/repertoires/kid-black.pgn` eintragen, dann `npm run data`, `npm run explorer` und diesen Bericht neu erzeugen.

Ergebnis = Weiß gewinnt / Remis / Schwarz gewinnt in Prozent.

| Nr | Stellung | Lücke | Häufigkeit | Partien | Ergebnis W/R/S | Vorschläge für Schwarz |
|---:|---|---|---:|---:|---|---|
| 1 | 1.e4 | **e4** | 66.2 % | 496460762 | 50/4/46 | e5 (+0.27 für Schwarz, 56 % gespielt, Schwarz 45 %); c5 (+0.31 für Schwarz, 11 % gespielt, Schwarz 49 %); c6 (+0.37 für Schwarz, 5 % gespielt, Schwarz 49 %) |
| 2 | 1.c4 Nf6 2.Nc3 g6 3.g3 | **g3** | 33.8 % | 81675 | 50/4/46 | c6 (+0.17 für Schwarz, 1 % gespielt, Schwarz 48 %); Bg7 (+0.25 für Schwarz, 94 % gespielt, Schwarz 46 %); c5 (+0.32 für Schwarz, 0 % gespielt, Schwarz 47 %) |
| 3 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e4 | **e4** | 44.3 % | 1323 | 51/4/45 | d5 (-0.01 für Schwarz, 9 % gespielt, Schwarz 46 %); d6 (+0.08 für Schwarz, 71 % gespielt, Schwarz 45 %); h6 (+0.11 für Schwarz, 8 % gespielt, Schwarz 50 %) |
| 4 | 1.d4 Nf6 2.Bf4 | **Bf4** | 21.7 % | 4125145 | 50/4/46 | d5 (+0.11 für Schwarz, 24 % gespielt, Schwarz 45 %); b6 (+0.16 für Schwarz, 1 % gespielt, Schwarz 47 %); e6 (+0.16 für Schwarz, 18 % gespielt, Schwarz 46 %) |
| 5 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.O-O e5 8.dxe5 | **dxe5** | 62.3 % | 99 | 38/5/57 | dxe5 (-0.08 für Schwarz, 67 % gespielt, Schwarz 57 %); Nxe5 (+0.01 für Schwarz, 33 % gespielt, Schwarz 71 %); h6 (+7.43 für Schwarz) |
| 6 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 | **e4** | 34.5 % | 24402 | 44/4/52 | Bg7 (-0.36 für Schwarz, 75 % gespielt, Schwarz 53 %); Bh6 (-0.24 für Schwarz, 1 % gespielt, Schwarz 50 %); c6 (-0.20 für Schwarz, 0 % gespielt, Schwarz 39 %) |
| 7 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 | **e3** | 33.3 % | 38952 | 49/4/47 | h6 (+0.06 für Schwarz, 6 % gespielt, Schwarz 47 %); O-O (+0.06 für Schwarz, 57 % gespielt, Schwarz 47 %); c5 (+0.10 für Schwarz, 1 % gespielt, Schwarz 60 %) |
| 8 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Bg2 f5 7.Ne2 | **Ne2** | 51.9 % | 70 | 69/3/28 | d5 (+0.06 für Schwarz, 34 % gespielt, Schwarz 31 %); d6 (+0.15 für Schwarz, 12 % gespielt, Schwarz 33 %); a5 (+0.23 für Schwarz) |
| 9 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bh4 O-O 7.e3 | **e3** | 50.6 % | 2372 | 54/3/43 | c5 (+0.28 für Schwarz, 8 % gespielt, Schwarz 47 %); Na6 (+0.32 für Schwarz, 1 % gespielt, Schwarz 47 %); g5 (+0.35 für Schwarz, 28 % gespielt, Schwarz 43 %) |
| 10 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Bg5 f6 9.Bh4 Nc6 10.d5 | **d5** | 67.7 % | 111 | 62/4/34 | Ne7 (+0.66 für Schwarz, 33 % gespielt, Schwarz 100 %); Nd4 (+0.84 für Schwarz, 67 % gespielt, Schwarz 50 %); Nb8 (+0.90 für Schwarz) |
| 11 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 | **Bd3** | 36.2 % | 191174 | 43/4/53 | c5 (-0.05 für Schwarz, 2 % gespielt, Schwarz 53 %); O-O (+0.02 für Schwarz, 64 % gespielt, Schwarz 53 %); Nbd7 (+0.07 für Schwarz, 7 % gespielt, Schwarz 55 %) |
| 12 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.c4 d6 6.Nc3 | **Nc3** | 42.1 % | 5160 | 50/4/46 | c5 (+0.34 für Schwarz, 9 % gespielt, Schwarz 45 %); e5 (+0.38 für Schwarz, 25 % gespielt, Schwarz 45 %); Nc6 (+0.40 für Schwarz, 16 % gespielt, Schwarz 47 %) |
| 13 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.d3 | **d3** | 33.7 % | 29165 | 49/5/46 | d5 (-0.13 für Schwarz, 24 % gespielt, Schwarz 48 %); c5 (+0.01 für Schwarz, 3 % gespielt, Schwarz 51 %); Nc6 (+0.11 für Schwarz, 11 % gespielt, Schwarz 47 %) |
| 14 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Nxe5 | **Nxe5** | 55.4 % | 1004 | 42/5/53 | Nxe4 (-0.01 für Schwarz, 61 % gespielt, Schwarz 60 %); Re8 (+0.19 für Schwarz, 10 % gespielt, Schwarz 43 %); b6 (+0.51 für Schwarz, 2 % gespielt, Schwarz 44 %) |
| 15 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Qd2 | **Qd2** | 44.1 % | 1159 | 57/2/41 | a6 (+0.53 für Schwarz, 11 % gespielt, Schwarz 46 %); Rb8 (+0.59 für Schwarz, 0 % gespielt, Schwarz 33 %); Bd7 (+0.72 für Schwarz, 5 % gespielt, Schwarz 43 %) |
| 16 | 1.Nf3 Nf6 2.Nc3 | **Nc3** | 15.7 % | 222286 | 47/5/48 | d5 (-0.05 für Schwarz, 19 % gespielt, Schwarz 52 %); e6 (+0.21 für Schwarz, 9 % gespielt, Schwarz 50 %); Nc6 (+0.22 für Schwarz, 33 % gespielt, Schwarz 47 %) |
| 17 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Bd3 | **Bd3** | 35.9 % | 883 | 48/4/48 | h6 (-0.16 für Schwarz, 7 % gespielt, Schwarz 43 %); c5 (-0.01 für Schwarz, 9 % gespielt, Schwarz 53 %); Re8 (+0.07 für Schwarz, 8 % gespielt, Schwarz 46 %) |
| 18 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.O-O | **O-O** | 45.5 % | 486 | 39/2/59 | Na6 (+0.07 für Schwarz, 81 % gespielt, Schwarz 60 %); Nbd7 (+0.21 für Schwarz, 8 % gespielt, Schwarz 53 %); Bd7 (+0.32 für Schwarz, 1 % gespielt, Schwarz 29 %) |
| 19 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.dxe5 | **dxe5** | 45.4 % | 2749 | 50/5/45 | dxe5 (+0.19 für Schwarz, 66 % gespielt, Schwarz 47 %); Nxe5 (+0.31 für Schwarz, 33 % gespielt, Schwarz 43 %); Ne8 (+2.66 für Schwarz, 0 % gespielt, Schwarz 100 %) |
| 20 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nc3 e5 8.dxe5 | **dxe5** | 43.3 % | 3854 | 40/5/55 | dxe5 (-0.28 für Schwarz, 75 % gespielt, Schwarz 56 %); Nxe5 (-0.13 für Schwarz, 24 % gespielt, Schwarz 54 %); Ne8 (+0.98 für Schwarz) |
| 21 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e4 c6 9.d5 | **d5** | 48.0 % | 511 | 46/2/52 | Nc5 (+0.16 für Schwarz, 16 % gespielt, Schwarz 53 %); cxd5 (+0.23 für Schwarz, 48 % gespielt, Schwarz 47 %); Qc7 (+0.47 für Schwarz, 3 % gespielt, Schwarz 33 %) |
| 22 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 | **Nc3** | 19.2 % | 195925 | 47/4/49 | d5 (+0.00 für Schwarz, 6 % gespielt, Schwarz 53 %); Bg7 (+0.23 für Schwarz, 87 % gespielt, Schwarz 49 %); d6 (+0.59 für Schwarz, 5 % gespielt, Schwarz 48 %) |
| 23 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.Nf3 | **Nf3** | 41.0 % | 55 | 44/5/51 | exd5 (+0.19 für Schwarz, 55 % gespielt, Schwarz 44 %); h6 (+0.20 für Schwarz, 14 % gespielt, Schwarz 55 %); a6 (+0.70 für Schwarz, 2 % gespielt, Schwarz 58 %) |
| 24 | 1.c4 Nf6 2.Nc3 g6 3.e4 d6 4.Nf3 | **Nf3** | 22.5 % | 7561 | 47/4/49 | c5 (+0.50 für Schwarz, 1 % gespielt, Schwarz 56 %); Nc6 (+0.51 für Schwarz, 1 % gespielt, Schwarz 55 %); Bg7 (+0.55 für Schwarz, 88 % gespielt, Schwarz 49 %) |
| 25 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.Nf3 | **Nf3** | 25.9 % | 3465 | 47/4/49 | f5 (-0.03 für Schwarz, 10 % gespielt, Schwarz 48 %); O-O (+0.00 für Schwarz, 75 % gespielt, Schwarz 50 %); d6 (+0.00 für Schwarz, 5 % gespielt, Schwarz 51 %) |
| 26 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bh4 O-O 7.e4 | **e4** | 33.2 % | 1559 | 50/4/46 |  |
| 27 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.e5 | **e5** | 28.9 % | 10728 | 50/3/47 |  |
| 28 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nc3 | **Nc3** | 20.5 % | 24015 | 50/4/46 |  |
| 29 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.d4 | **d4** | 24.4 % | 21099 | 50/5/45 |  |
| 30 | 1.c4 Nf6 2.Nc3 g6 3.e4 d6 4.d3 | **d3** | 20.1 % | 6761 | 50/4/46 |  |
| 31 | 1.c4 Nf6 2.g3 | **g3** | 12.0 % | 163527 | 51/4/45 |  |
| 32 | 1.d4 Nf6 2.Nc3 | **Nc3** | 11.8 % | 2236217 | 49/4/47 |  |
| 33 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bxf6 | **Bxf6** | 26.9 % | 2448 | 48/5/47 |  |
| 34 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Bd3 | **Bd3** | 26.7 % | 16570 | 42/4/54 |  |
| 35 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Ne1 Nd7 10.Nd3 | **Nd3** | 41.6 % | 37 | 54/5/41 |  |
| 36 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Bg5 Re8 10.O-O | **O-O** | 41.1 % | 44 | 57/7/36 |  |
| 37 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Bd3 | **Bd3** | 25.7 % | 122023 | 47/3/50 |  |
| 38 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.c3 Qb6 8.Qb3 | **Qb3** | 32.1 % | 36 | 47/3/50 |  |
| 39 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.Nbd2 | **Nbd2** | 24.3 % | 14001 | 44/4/52 |  |
| 40 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.c3 | **c3** | 27.1 % | 46 | 46/4/50 |  |
| 41 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nf3 | **Nf3** | 16.9 % | 11932 | 45/4/51 |  |
| 42 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nbd2 | **Nbd2** | 20.2 % | 24129 | 46/4/50 |  |
| 43 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Bd3 | **Bd3** | 30.2 % | 211 | 43/3/54 |  |
| 44 | 1.c4 Nf6 2.Nc3 g6 3.Nf3 | **Nf3** | 13.4 % | 32467 | 49/4/47 |  |
| 45 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.e3 | **e3** | 16.5 % | 80118 | 45/4/51 |  |
| 46 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Bxf6 | **Bxf6** | 16.5 % | 19254 | 44/5/51 |  |
| 47 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bh4 Na6 10.O-O | **O-O** | 36.1 % | 44 | 50/0/50 |  |
| 48 | 1.d4 Nf6 2.e3 | **e3** | 9.8 % | 1861912 | 47/4/49 |  |
| 49 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.Qd2 | **Qd2** | 28.4 % | 38 | 37/8/55 |  |
| 50 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bh4 Na6 10.a3 | **a3** | 34.4 % | 42 | 40/2/58 |  |
| 51 | 1.d4 Nf6 2.Bg5 g6 3.e3 | **e3** | 12.5 % | 15949 | 48/3/49 |  |
| 52 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Bd3 | **Bd3** | 20.7 % | 6256 | 48/4/48 |  |
| 53 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.a4 | **a4** | 26.5 % | 114 | 37/3/60 |  |
| 54 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.c3 Qb6 8.Qc2 | **Qc2** | 25.9 % | 29 | 34/0/66 |  |
| 55 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Bg5 | **Bg5** | 28.6 % | 1054 | 46/4/50 |  |
| 56 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.e3 | **e3** | 16.9 % | 64607 | 46/4/50 |  |
| 57 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.exd5 | **exd5** | 27.4 % | 48 | 54/0/46 |  |
| 58 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c3 | **c3** | 16.2 % | 85741 | 45/4/51 |  |
| 59 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 | **c4** | 13.5 % | 65409 | 46/4/50 |  |
| 60 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.e5 | **e5** | 21.5 % | 635 | 46/4/50 |  |
| 61 | 1.Nf3 Nf6 2.c4 | **c4** | 8.0 % | 113116 | 52/4/44 |  |
| 62 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.dxe5 | **dxe5** | 21.3 % | 1273 | 43/5/52 |  |
| 63 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.Nc3 | **Nc3** | 18.6 % | 10340 | 51/4/45 |  |
| 64 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.Bc4 | **Bc4** | 15.9 % | 2128 | 48/4/48 |  |
| 65 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Be3 | **Be3** | 26.4 % | 14 | 50/0/50 |  |
| 66 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e4 c6 9.dxe5 | **dxe5** | 26.3 % | 280 | 47/3/50 |  |
| 67 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.a4 | **a4** | 23.4 % | 250 | 33/3/64 |  |
| 68 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.e5 | **e5** | 23.2 % | 162 | 43/2/55 |  |
| 69 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.cxd5 Re8 10.Qc2 | **Qc2** | 27.9 % | 19 | 42/0/58 |  |
| 70 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 | **Nc3** | 12.6 % | 60814 | 44/4/52 |  |
| 71 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.cxd5 Re8 10.e5 | **e5** | 26.5 % | 18 | 50/6/44 |  |
| 72 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Nxe5 | **Nxe5** | 21.5 % | 689 | 38/6/56 |  |
| 73 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.c3 Qb6 8.b3 | **b3** | 21.4 % | 24 | 46/0/54 |  |
| 74 | 1.c4 Nf6 2.e3 | **e3** | 7.0 % | 95024 | 49/3/48 |  |
| 75 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nc3 e5 8.d5 | **d5** | 20.5 % | 1827 | 44/3/53 |  |
| 76 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.O-O | **O-O** | 22.7 % | 412 | 50/5/45 |  |
| 77 | 1.c4 Nf6 2.Nc3 g6 3.e3 | **e3** | 9.0 % | 21658 | 47/4/49 |  |
| 78 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.Nc3 | **Nc3** | 11.2 % | 57808 | 49/4/47 |  |
| 79 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.Bd3 | **Bd3** | 13.2 % | 1763 | 48/4/48 |  |
| 80 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Bg5 f6 9.Bd2 | **Bd2** | 21.9 % | 47 | 47/11/42 |  |
| 81 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Bd3 | **Bd3** | 17.5 % | 459 | 50/3/47 |  |
| 82 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.c3 | **c3** | 15.2 % | 374 | 51/4/45 |  |
| 83 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Be3 | **Be3** | 15.0 % | 2596 | 55/3/42 |  |
| 84 | 1.d4 Nf6 2.Bg5 g6 3.Nc3 | **Nc3** | 8.5 % | 10890 | 51/3/46 |  |
| 85 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Be2 | **Be2** | 10.6 % | 51453 | 47/4/49 |  |
| 86 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Bg5 Re8 10.Nd5 | **Nd5** | 23.4 % | 25 | 56/8/36 |  |
| 87 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Bg5 | **Bg5** | 14.8 % | 70061 | 49/4/47 |  |
| 88 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.h4 | **h4** | 21.0 % | 13 | 62/8/30 |  |
| 89 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bxf6 | **Bxf6** | 20.8 % | 11 | 27/0/73 |  |
| 90 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.d3 | **d3** | 10.4 % | 17930 | 49/4/47 |  |
| 91 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.Nc3 | **Nc3** | 14.4 % | 8305 | 43/4/53 |  |
| 92 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.c3 | **c3** | 12.3 % | 367 | 52/4/44 |  |
| 93 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.O-O e5 8.c3 | **c3** | 18.2 % | 29 | 55/7/38 |  |
| 94 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Be3 | **Be3** | 14.1 % | 3360 | 55/2/43 |  |
| 95 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Bg5 | **Bg5** | 9.9 % | 116161 | 50/4/46 |  |
| 96 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.c4 d6 6.d3 | **d3** | 13.8 % | 1684 | 48/4/48 |  |
| 97 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 | **Nbd2** | 11.7 % | 62012 | 45/4/51 |  |
| 98 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.c3 | **c3** | 13.6 % | 8453 | 48/4/48 |  |
| 99 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Bg2 f5 7.Nf3 | **Nf3** | 15.6 % | 21 | 52/10/38 |  |
| 100 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.Bh6 | **Bh6** | 19.4 % | 12 | 33/8/59 |  |
| 101 | 1.d4 Nf6 2.c4 g6 3.e3 | **e3** | 7.7 % | 137191 | 45/4/51 |  |
| 102 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.Nc3 | **Nc3** | 11.4 % | 9886 | 48/5/47 |  |
| 103 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.d5 | **d5** | 17.0 % | 1031 | 50/3/47 |  |
| 104 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.cxd5 Re8 10.Bd3 | **Bd3** | 20.6 % | 14 | 71/0/29 |  |
| 105 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Bg5 f6 9.Bc1 | **Bc1** | 18.6 % | 40 | 60/0/40 |  |
| 106 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e3 | **e3** | 9.2 % | 107393 | 46/4/50 |  |
| 107 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.Bg5 | **Bg5** | 9.0 % | 43856 | 48/4/48 |  |
| 108 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.c3 | **c3** | 10.8 % | 12887 | 45/4/51 |  |
| 109 | 1.Nf3 Nf6 2.e3 | **e3** | 5.4 % | 75891 | 47/4/49 |  |
| 110 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.O-O | **O-O** | 16.1 % | 14 | 50/0/50 |  |
| 111 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Bg5 Re8 10.Bxf6 | **Bxf6** | 19.6 % | 21 | 48/5/47 |  |
| 112 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.Bd3 | **Bd3** | 16.0 % | 69 | 51/1/48 |  |
| 113 | 1.Nf3 Nf6 2.d3 | **d3** | 5.3 % | 75482 | 48/4/48 |  |
| 114 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.g4 | **g4** | 17.7 % | 11 | 64/0/36 |  |
| 115 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.d4 | **d4** | 8.8 % | 15303 | 50/5/45 |  |
| 116 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.Bg5 | **Bg5** | 15.8 % | 68 | 47/7/46 |  |
| 117 | 1.d4 Nf6 2.Nf3 g6 3.g3 | **g3** | 6.7 % | 68549 | 48/4/48 |  |
| 118 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.c4 | **c4** | 11.7 % | 287 | 44/5/51 |  |
| 119 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.h4 | **h4** | 11.6 % | 2006 | 57/2/41 |  |
| 120 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Bg5 | **Bg5** | 9.9 % | 60356 | 49/4/47 |  |
| 121 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.Be3 | **Be3** | 14.6 % | 63 | 46/3/51 |  |
| 122 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nc3 | **Nc3** | 8.1 % | 5687 | 45/4/51 |  |
| 123 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Nbd2 | **Nbd2** | 11.2 % | 6966 | 46/3/51 |  |
| 124 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.c3 | **c3** | 9.6 % | 1280 | 47/5/48 |  |
| 125 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bf4 | **Bf4** | 9.5 % | 36312 | 47/4/49 |  |
| 126 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Nd2 a5 10.Rb1 | **Rb1** | 17.2 % | 16 | 56/13/31 |  |
| 127 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Bg5 f6 9.Bh4 Nc6 10.h3 | **h3** | 17.1 % | 28 | 61/0/39 |  |
| 128 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Ne1 Nd7 10.f3 | **f3** | 16.9 % | 15 | 67/0/33 |  |
| 129 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.g4 | **g4** | 13.7 % | 10 | 30/10/60 |  |
| 130 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Be3 | **Be3** | 15.2 % | 559 | 49/2/49 |  |
| 131 | 1.c4 Nf6 2.Nc3 g6 3.d3 | **d3** | 6.0 % | 14573 | 48/4/48 |  |
| 132 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Bc4 | **Bc4** | 10.4 % | 257 | 51/2/47 |  |
| 133 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bh4 Na6 10.Nd2 | **Nd2** | 16.4 % | 20 | 45/10/45 |  |
| 134 | 1.Nf3 Nf6 2.e4 | **e4** | 4.4 % | 62733 | 45/4/51 |  |
| 135 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c4 | **c4** | 8.9 % | 46862 | 45/4/51 |  |
| 136 | 1.c4 Nf6 2.Nc3 g6 3.e4 d6 4.g3 | **g3** | 7.4 % | 2482 | 52/4/44 |  |
| 137 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.dxe5 | **dxe5** | 13.2 % | 636 | 52/5/43 |  |
| 138 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bc4 | **Bc4** | 7.2 % | 34835 | 43/4/53 |  |
| 139 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bf4 | **Bf4** | 10.0 % | 908 | 52/3/45 |  |
| 140 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.O-O | **O-O** | 11.4 % | 179 | 51/5/44 |  |
| 141 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.b3 | **b3** | 9.8 % | 5659 | 43/5/52 |  |
| 142 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.O-O | **O-O** | 12.5 % | 401 | 48/3/49 |  |
| 143 | 1.c4 Nf6 2.d3 | **d3** | 4.0 % | 55036 | 47/4/49 |  |
| 144 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c3 | **c3** | 9.4 % | 5424 | 44/4/52 |  |
| 145 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.cxd5 Re8 10.O-O | **O-O** | 14.7 % | 10 | 50/0/50 |  |
| 146 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.c4 | **c4** | 9.4 % | 5805 | 47/4/49 |  |
| 147 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.c5 | **c5** | 14.4 % | 13 | 38/0/62 |  |
| 148 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be3 | **Be3** | 9.2 % | 43521 | 49/4/47 |  |
| 149 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Bg5 | **Bg5** | 9.1 % | 2765 | 51/3/46 |  |
| 150 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Bg2 f5 7.c4 | **c4** | 10.4 % | 14 | 43/21/36 |  |
| 151 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.Nc3 | **Nc3** | 7.7 % | 1030 | 44/5/51 |  |
| 152 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Nd2 a5 10.f4 | **f4** | 14.0 % | 13 | 54/0/46 |  |
| 153 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.d5 | **d5** | 10.0 % | 263 | 45/5/50 |  |
| 154 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.c4 | **c4** | 10.0 % | 17 | 47/12/41 |  |
| 155 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Nge2 | **Nge2** | 8.7 % | 2633 | 48/3/49 |  |
| 156 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.Re1 | **Re1** | 8.7 % | 5007 | 44/4/52 |  |
| 157 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Bg5 | **Bg5** | 8.7 % | 2062 | 52/3/45 |  |
| 158 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.Bg5 | **Bg5** | 11.0 % | 664 | 52/4/44 |  |
| 159 | 1.c4 Nf6 2.Nf3 | **Nf3** | 3.6 % | 49488 | 48/4/48 |  |
| 160 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.dxc5 | **dxc5** | 9.6 % | 151 | 51/5/44 |  |
| 161 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.e5 | **e5** | 8.4 % | 39907 | 40/5/55 |  |
| 162 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.c3 Qb6 8.Qc1 | **Qc1** | 10.7 % | 12 | 50/8/42 |  |
| 163 | 1.d4 Nf6 2.c4 g6 3.Bg5 | **Bg5** | 4.7 % | 84873 | 47/4/49 |  |
| 164 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.h3 | **h3** | 11.8 % | 436 | 49/3/48 |  |
| 165 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nc3 e5 8.Re1 | **Re1** | 10.6 % | 946 | 42/4/54 |  |
| 166 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nc3 | **Nc3** | 6.7 % | 8053 | 45/5/50 |  |
| 167 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.e5 | **e5** | 9.0 % | 58 | 45/5/50 |  |
| 168 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Bf4 | **Bf4** | 5.6 % | 65773 | 48/4/48 |  |
| 169 | 1.e3 | **e3** | 2.2 % | 16689000 | 47/4/49 |  |
| 170 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Bg2 f5 7.c3 | **c3** | 8.9 % | 12 | 33/8/59 |  |
| 171 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.c4 | **c4** | 6.6 % | 883 | 46/3/51 |  |
| 172 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.Be2 | **Be2** | 9.7 % | 42 | 43/2/55 |  |
| 173 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Bd3 | **Bd3** | 6.4 % | 39204 | 48/3/49 |  |
| 174 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c3 | **c3** | 5.4 % | 25954 | 44/4/52 |  |
| 175 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Be2 | **Be2** | 6.4 % | 33747 | 49/4/47 |  |
| 176 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Qd2 | **Qd2** | 5.3 % | 6192 | 50/3/47 |  |
| 177 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.Bf4 | **Bf4** | 5.3 % | 25607 | 47/4/49 |  |
| 178 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.c4 | **c4** | 5.2 % | 6101 | 48/4/48 |  |
| 179 | 1.Nf3 Nf6 2.b3 | **b3** | 3.1 % | 43400 | 50/4/46 |  |
| 180 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.d5 | **d5** | 9.2 % | 8 | 63/0/37 |  |
| 181 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e3 | **e3** | 9.1 % | 549 | 51/4/45 |  |
| 182 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.b3 | **b3** | 6.0 % | 5234 | 46/5/49 |  |
| 183 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.b4 | **b4** | 8.0 % | 781 | 35/4/61 |  |
| 184 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.Nf3 | **Nf3** | 7.9 % | 51 | 43/12/45 |  |
| 185 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.c3 | **c3** | 5.8 % | 5057 | 49/5/46 |  |
| 186 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e4 c6 9.Bg5 | **Bg5** | 9.7 % | 103 | 56/0/44 |  |
| 187 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.a3 | **a3** | 8.6 % | 37 | 43/0/57 |  |
| 188 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.c4 | **c4** | 4.7 % | 3290 | 46/4/50 |  |
| 189 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.b3 | **b3** | 7.4 % | 729 | 34/3/63 |  |
| 190 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Ng3 | **Ng3** | 8.2 % | 6 | 100/0/0 |  |
| 191 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.h4 | **h4** | 8.2 % | 11 | 73/9/18 |  |
| 192 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.Re1 | **Re1** | 5.4 % | 4719 | 49/5/46 |  |
| 193 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.b3 | **b3** | 5.4 % | 6494 | 45/4/51 |  |
| 194 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.Be3 | **Be3** | 7.2 % | 212 | 44/3/53 |  |
| 195 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Bg5 | **Bg5** | 7.2 % | 1138 | 49/4/47 |  |
| 196 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nc3 | **Nc3** | 5.3 % | 28245 | 47/4/49 |  |
| 197 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.a3 | **a3** | 7.1 % | 186 | 46/3/51 |  |
| 198 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Nd2 a5 10.a4 | **a4** | 9.7 % | 9 | 44/0/56 |  |
| 199 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Nd2 a5 10.b3 | **b3** | 9.7 % | 9 | 11/22/67 |  |
| 200 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be3 | **Be3** | 5.3 % | 32025 | 49/3/48 |  |
| 201 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nbd2 | **Nbd2** | 6.8 % | 670 | 39/3/58 |  |
| 202 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Bd3 | **Bd3** | 6.0 % | 1422 | 53/3/44 |  |
| 203 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.c3 | **c3** | 4.2 % | 21764 | 46/4/50 |  |
| 204 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bc4 | **Bc4** | 5.0 % | 26666 | 49/4/47 |  |
| 205 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Re1 | **Re1** | 6.7 % | 655 | 38/4/58 |  |
| 206 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.e5 | **e5** | 4.9 % | 29892 | 41/5/54 |  |
| 207 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.Bb5 | **Bb5** | 4.9 % | 653 | 42/5/53 |  |
| 208 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.O-O-O | **O-O-O** | 8.1 % | 5 | 80/0/20 |  |
| 209 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.Bg5 | **Bg5** | 6.3 % | 379 | 46/3/51 |  |
| 210 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.h3 | **h3** | 5.5 % | 3189 | 44/5/51 |  |
| 211 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.c3 | **c3** | 3.9 % | 4617 | 48/4/48 |  |
| 212 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.h3 | **h3** | 6.3 % | 616 | 39/4/57 |  |
| 213 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Re1 | **Re1** | 6.3 % | 994 | 49/4/47 |  |
| 214 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.Nc3 | **Nc3** | 3.8 % | 6661 | 47/5/48 |  |
| 215 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Bg5 Re8 10.O-O-O | **O-O-O** | 8.4 % | 9 | 56/0/44 |  |
| 216 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.d5 | **d5** | 6.8 % | 5 | 20/0/80 |  |
| 217 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Nc1 | **Nc1** | 6.8 % | 5 | 60/0/40 |  |
| 218 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.a3 | **a3** | 6.8 % | 73 | 27/7/66 |  |
| 219 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nbd2 | **Nbd2** | 3.7 % | 18146 | 47/4/49 |  |
| 220 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Bg2 f5 7.Nc3 | **Nc3** | 5.9 % | 8 | 50/13/37 |  |
| 221 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.g3 | **g3** | 4.4 % | 16936 | 50/4/46 |  |
| 222 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.Nbd2 | **Nbd2** | 3.6 % | 18855 | 46/4/50 |  |
| 223 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Bc4 | **Bc4** | 5.1 % | 3149 | 52/3/45 |  |
| 224 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bh4 O-O 7.h3 | **h3** | 5.7 % | 268 | 52/1/47 |  |
| 225 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.b3 | **b3** | 3.6 % | 17223 | 46/5/49 |  |
| 226 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.Qd2 | **Qd2** | 3.5 % | 18353 | 51/4/45 |  |
| 227 | 1.c4 Nf6 2.Nc3 g6 3.e4 d6 4.h3 | **h3** | 3.5 % | 1192 | 48/4/48 |  |
| 228 | 1.d4 Nf6 2.d5 | **d5** | 2.1 % | 403483 | 45/4/51 |  |
| 229 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Nc3 | **Nc3** | 4.9 % | 3064 | 47/4/49 |  |
| 230 | 1.d4 Nf6 2.Bg5 g6 3.c4 | **c4** | 2.8 % | 3577 | 50/4/46 |  |
| 231 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.dxc5 | **dxc5** | 5.6 % | 36 | 36/8/56 |  |
| 232 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.h3 | **h3** | 3.4 % | 17837 | 48/4/48 |  |
| 233 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be3 | **Be3** | 6.2 % | 43 | 33/2/65 |  |
| 234 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.dxe6 | **dxe6** | 6.0 % | 42 | 38/5/57 |  |
| 235 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.cxd5 Re8 10.Qd3 | **Qd3** | 7.4 % | 5 | 0/0/100 |  |
| 236 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.d5 | **d5** | 4.0 % | 24357 | 45/4/51 |  |
| 237 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.f4 | **f4** | 6.0 % | 8 | 75/0/25 |  |
| 238 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.c4 d6 6.b3 | **b3** | 4.5 % | 556 | 46/4/50 |  |
| 239 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.h3 | **h3** | 4.5 % | 1686 | 47/3/50 |  |
| 240 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.a4 | **a4** | 6.5 % | 4 | 50/0/50 |  |
| 241 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.Rc1 | **Rc1** | 6.5 % | 4 | 50/0/50 |  |
| 242 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.d5 | **d5** | 6.5 % | 4 | 50/0/50 |  |
| 243 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.f4 | **f4** | 4.5 % | 1066 | 49/2/49 |  |
| 244 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Qd2 | **Qd2** | 5.7 % | 5 | 20/0/80 |  |
| 245 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.dxe5 | **dxe5** | 5.7 % | 5 | 40/0/60 |  |
| 246 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Be3 | **Be3** | 5.7 % | 61 | 49/3/48 |  |
| 247 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Nc3 | **Nc3** | 3.7 % | 1137 | 49/4/47 |  |
| 248 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.Qe2 | **Qe2** | 4.4 % | 2508 | 46/4/50 |  |
| 249 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.e4 | **e4** | 4.3 % | 2485 | 43/4/53 |  |
| 250 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e4 | **e4** | 3.1 % | 3601 | 43/4/53 |  |
| 251 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.dxc5 | **dxc5** | 4.9 % | 143 | 48/6/46 |  |
| 252 | 1.c4 Nf6 2.Nc3 g6 3.b3 | **b3** | 2.4 % | 5857 | 45/4/51 |  |
| 253 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nbd2 | **Nbd2** | 4.8 % | 765 | 47/4/49 |  |
| 254 | 1.d4 Nf6 2.Nf3 g6 3.e4 | **e4** | 2.4 % | 24466 | 42/4/54 |  |
| 255 | 1.Nf3 Nf6 2.g3 g6 3.d4 | **d4** | 2.4 % | 2450 | 49/5/46 |  |
| 256 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.b3 | **b3** | 4.6 % | 723 | 49/3/48 |  |
| 257 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.c3 | **c3** | 2.8 % | 4911 | 49/4/47 |  |
| 258 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bd2 | **Bd2** | 5.7 % | 3 | 33/0/67 |  |
| 259 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Bf4 | **Bf4** | 3.9 % | 18713 | 46/4/50 |  |
| 260 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.h3 | **h3** | 3.9 % | 677 | 55/1/44 |  |
| 261 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Bg5 f6 9.Bh4 Nc6 10.O-O | **O-O** | 6.1 % | 10 | 70/0/30 |  |
| 262 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.Bg5 | **Bg5** | 5.0 % | 241 | 48/3/49 |  |
| 263 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.e4 | **e4** | 4.4 % | 430 | 39/3/58 |  |
| 264 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.e3 | **e3** | 3.3 % | 2820 | 47/6/47 |  |
| 265 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.d5 | **d5** | 3.8 % | 17999 | 45/4/51 |  |
| 266 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.c4 | **c4** | 3.2 % | 3874 | 44/4/52 |  |
| 267 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Qd3 | **Qd3** | 2.7 % | 1900 | 45/4/51 |  |
| 268 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.c4 | **c4** | 2.7 % | 13881 | 46/4/50 |  |
| 269 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.c3 | **c3** | 2.7 % | 1886 | 46/5/49 |  |
| 270 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.a3 | **a3** | 3.7 % | 92 | 47/7/46 |  |
| 271 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.f4 | **f4** | 3.7 % | 638 | 56/2/42 |  |
| 272 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.Be3 | **Be3** | 4.2 % | 252 | 46/4/50 |  |
| 273 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Bd3 | **Bd3** | 3.7 % | 1364 | 45/3/52 |  |
| 274 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Qc2 | **Qc2** | 4.1 % | 654 | 48/3/49 |  |
| 275 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.h4 | **h4** | 4.1 % | 7 | 14/0/86 |  |
| 276 | 1.Nf3 Nf6 2.g3 g6 3.d3 | **d3** | 2.1 % | 2122 | 48/4/48 |  |
| 277 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.h3 | **h3** | 4.6 % | 4 | 75/0/25 |  |
| 278 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Bg5 Re8 10.Rd1 | **Rd1** | 5.6 % | 6 | 17/0/83 |  |
| 279 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.e4 | **e4** | 2.5 % | 12315 | 44/4/52 |  |
| 280 | 1.d4 Nf6 2.Nf3 g6 3.c3 | **c3** | 2.0 % | 20628 | 45/4/51 |  |
| 281 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.Ng5 | **Ng5** | 5.6 % | 5 | 80/0/20 |  |
| 282 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nc3 e5 8.b3 | **b3** | 4.5 % | 404 | 35/3/62 |  |
| 283 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Bg5 f6 9.Bh4 Nc6 10.dxe5 | **dxe5** | 5.5 % | 9 | 33/11/56 |  |
| 284 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.dxe6 | **dxe6** | 4.5 % | 6 | 17/0/83 |  |
| 285 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Nd5 | **Nd5** | 5.0 % | 90 | 59/4/37 |  |
| 286 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.e5 | **e5** | 3.4 % | 589 | 42/4/54 |  |
| 287 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.Ng3 | **Ng3** | 4.8 % | 3 | 67/0/33 |  |
| 288 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.Nc1 | **Nc1** | 4.8 % | 3 | 33/0/67 |  |
| 289 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.g3 | **g3** | 2.4 % | 11439 | 46/5/49 |  |
| 290 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.c4 d6 6.e3 | **e3** | 3.3 % | 401 | 51/4/45 |  |
| 291 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Bg2 f5 7.Nd2 | **Nd2** | 3.7 % | 5 | 40/0/60 |  |
| 292 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bd2 | **Bd2** | 3.2 % | 294 | 52/3/45 |  |
| 293 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.a4 | **a4** | 4.1 % | 3 | 67/0/33 |  |
| 294 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.g4 | **g4** | 3.2 % | 1984 | 41/3/56 |  |
| 295 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bh4 Na6 10.Qd2 | **Qd2** | 4.9 % | 6 | 50/0/50 |  |
| 296 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.c4 | **c4** | 2.7 % | 80 | 43/4/53 |  |
| 297 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.a3 | **a3** | 3.5 % | 6 | 67/0/33 |  |
| 298 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.a3 | **a3** | 3.1 % | 1904 | 48/4/48 |  |
| 299 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.c4 | **c4** | 3.1 % | 10 | 60/0/40 |  |
| 300 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Ne2 | **Ne2** | 3.1 % | 10 | 40/0/60 |  |
| 301 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.d5 | **d5** | 3.0 % | 916 | 45/5/50 |  |
| 302 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e4 c6 9.Be3 | **Be3** | 4.3 % | 46 | 50/2/48 |  |
| 303 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e4 c6 9.h3 | **h3** | 4.3 % | 46 | 78/2/20 |  |
| 304 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.b3 | **b3** | 2.1 % | 3683 | 47/5/48 |  |
| 305 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.O-O e5 8.Ne4 | **Ne4** | 3.8 % | 6 | 83/0/17 |  |
| 306 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.h3 | **h3** | 3.7 % | 40 | 40/5/55 |  |
| 307 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.e4 | **e4** | 2.5 % | 2965 | 44/3/53 |  |
| 308 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.Bd2 | **Bd2** | 2.9 % | 1668 | 42/5/53 |  |
| 309 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Bf4 | **Bf4** | 3.3 % | 524 | 48/3/49 |  |
| 310 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.h3 | **h3** | 2.5 % | 9454 | 50/3/47 |  |
| 311 | 1.c4 Nf6 2.Nc3 g6 3.e4 d6 4.Nge2 | **Nge2** | 2.0 % | 688 | 52/4/44 |  |
| 312 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Ne1 Nd7 10.f4 | **f4** | 4.5 % | 4 | 50/0/50 |  |
| 313 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.c4 | **c4** | 3.2 % | 51 | 49/2/49 |  |
| 314 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.Bg5 | **Bg5** | 4.4 % | 4 | 25/25/50 |  |
| 315 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.a4 | **a4** | 4.4 % | 4 | 75/0/25 |  |
| 316 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.Bb2 | **Bb2** | 4.4 % | 4 | 50/0/50 |  |
| 317 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Bf4 | **Bf4** | 2.4 % | 14669 | 45/4/51 |  |
| 318 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.Nxd5 | **Nxd5** | 4.0 % | 7 | 0/14/86 |  |
| 319 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.c3 Qb6 8.Qd2 | **Qd2** | 3.6 % | 4 | 50/0/50 |  |
| 320 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Bd2 | **Bd2** | 3.2 % | 311 | 36/3/61 |  |
| 321 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Be2 | **Be2** | 2.8 % | 657 | 48/4/48 |  |
| 322 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.g4 | **g4** | 2.7 % | 647 | 49/3/48 |  |
| 323 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.b3 | **b3** | 3.5 % | 15 | 33/7/60 |  |
| 324 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Bg5 | **Bg5** | 3.5 % | 111 | 59/2/39 |  |
| 325 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.g4 | **g4** | 2.7 % | 464 | 55/2/43 |  |
| 326 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nc3 e5 8.e4 | **e4** | 3.4 % | 300 | 46/2/52 |  |
| 327 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.h4 | **h4** | 2.6 % | 64 | 42/0/58 |  |
| 328 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.h3 | **h3** | 2.9 % | 5 | 40/0/60 |  |
| 329 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.h3 | **h3** | 3.3 % | 23 | 43/0/57 |  |
| 330 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.h3 | **h3** | 2.6 % | 63 | 51/2/47 |  |
| 331 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nc3 e5 8.h3 | **h3** | 3.3 % | 291 | 37/4/59 |  |
| 332 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Be3 | **Be3** | 2.5 % | 932 | 50/2/48 |  |
| 333 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.Bg5 | **Bg5** | 2.5 % | 1381 | 49/4/47 |  |
| 334 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bh4 O-O 7.Qc2 | **Qc2** | 2.8 % | 132 | 61/2/37 |  |
| 335 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Re1 | **Re1** | 3.5 % | 129 | 52/2/46 |  |
| 336 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.O-O e5 8.Bxf6 | **Bxf6** | 3.1 % | 5 | 100/0/0 |  |
| 337 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.O-O e5 8.c4 | **c4** | 3.1 % | 5 | 40/0/60 |  |
| 338 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.e4 | **e4** | 2.1 % | 1812 | 46/5/49 |  |
| 339 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Bg5 | **Bg5** | 2.8 % | 405 | 50/3/47 |  |
| 340 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Qe2 | **Qe2** | 2.1 % | 2473 | 45/4/51 |  |
| 341 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.e3 | **e3** | 2.7 % | 434 | 47/4/49 |  |
| 342 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Be2 | **Be2** | 2.4 % | 881 | 52/3/45 |  |
| 343 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e4 c6 9.Re1 | **Re1** | 3.3 % | 35 | 63/0/37 |  |
| 344 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Bh2 | **Bh2** | 2.3 % | 1422 | 51/4/45 |  |
| 345 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.a3 | **a3** | 3.2 % | 2 | 100/0/0 |  |
| 346 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.g4 | **g4** | 2.8 % | 12 | 58/0/42 |  |
| 347 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.e5 | **e5** | 2.1 % | 647 | 45/4/51 |  |
| 348 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Rc1 | **Rc1** | 2.7 % | 2 | 50/0/50 |  |
| 349 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Nf4 | **Nf4** | 2.7 % | 2 | 0/0/100 |  |
| 350 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.h4 | **h4** | 2.7 % | 2 | 50/0/50 |  |
| 351 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.h3 | **h3** | 3.3 % | 3 | 33/0/67 |  |
| 352 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.Be3 | **Be3** | 2.6 % | 128 | 46/5/49 |  |
| 353 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Nd2 a5 10.f3 | **f3** | 3.2 % | 3 | 100/0/0 |  |
| 354 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b3 | **b3** | 2.9 % | 108 | 45/1/54 |  |
| 355 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qc2 | **Qc2** | 2.6 % | 82 | 61/5/34 |  |
| 356 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.d5 | **d5** | 2.2 % | 218 | 37/5/58 |  |
| 357 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Bg2 f5 7.Nh3 | **Nh3** | 2.2 % | 3 | 33/0/67 |  |
| 358 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bh4 O-O 7.Qd2 | **Qd2** | 2.2 % | 102 | 52/4/44 |  |
| 359 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.Be2 | **Be2** | 2.1 % | 128 | 48/6/46 |  |
| 360 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.b4 | **b4** | 2.1 % | 339 | 45/4/51 |  |
| 361 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.d5 | **d5** | 2.1 % | 330 | 42/3/55 |  |
| 362 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nc3 e5 8.Bd2 | **Bd2** | 2.3 % | 206 | 37/2/61 |  |
| 363 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Bd2 | **Bd2** | 2.3 % | 2 | 50/0/50 |  |
| 364 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.Qc1 | **Qc1** | 2.2 % | 3 | 67/0/33 |  |
| 365 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.Bf3 | **Bf3** | 2.2 % | 3 | 0/0/100 |  |
| 366 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.Qc2 | **Qc2** | 2.2 % | 3 | 67/0/33 |  |
| 367 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.a4 | **a4** | 2.5 % | 91 | 56/3/41 |  |
| 368 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.a3 | **a3** | 2.4 % | 87 | 48/6/46 |  |
| 369 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Ng5 | **Ng5** | 2.3 % | 83 | 57/8/35 |  |
| 370 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bh4 Na6 10.h3 | **h3** | 2.5 % | 3 | 67/0/33 |  |
| 371 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bh4 Na6 10.Qc2 | **Qc2** | 2.5 % | 3 | 0/0/100 |  |
| 372 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.Rb1 | **Rb1** | 2.2 % | 2 | 100/0/0 |  |
| 373 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.Be3 | **Be3** | 2.2 % | 2 | 100/0/0 |  |
| 374 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.b5 | **b5** | 2.2 % | 2 | 50/0/50 |  |
| 375 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.Nd2 | **Nd2** | 2.2 % | 2 | 0/0/100 |  |
