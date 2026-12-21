# Lücken-Bericht (Stufe 1200–1399, Blitz + Rapid)

Stand: 21.12.2026, 14:12:26

**Abdeckung: 22.3 %** (244 von 1093 Weiß-Zügen bis Zug 10 mit mindestens 2 % Häufigkeit haben eine geübte Antwort).

So geht es weiter: Für jede Lücke eine Antwort wählen (Vorschlag unten: Stockfish Tiefe 16, dazu wie oft und wie erfolgreich Schwarz sie in deiner Stufe spielt), mit Erklärung im Kommentarformat in `data/repertoires/kid-black.pgn` eintragen, dann `npm run data`, `npm run explorer` und diesen Bericht neu erzeugen.

Ergebnis = Weiß gewinnt / Remis / Schwarz gewinnt in Prozent.

| Nr | Stellung | Lücke | Häufigkeit | Partien | Ergebnis W/R/S | Vorschläge für Schwarz |
|---:|---|---|---:|---:|---|---|
| 1 | 1.e4 | **e4** | 66.2 % | 496460762 | 50/4/46 | e5 (+0.27 für Schwarz, 56 % gespielt, Schwarz 45 %); c5 (+0.31 für Schwarz, 11 % gespielt, Schwarz 49 %); c6 (+0.37 für Schwarz, 5 % gespielt, Schwarz 49 %) |
| 2 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.Be2 Nbd7 7.O-O | **O-O** | 79.1 % | 17611 | 45/4/51 | e5 (+0.11 für Schwarz, 32 % gespielt, Schwarz 52 %); Re8 (+0.18 für Schwarz, 23 % gespielt, Schwarz 52 %); b6 (+0.40 für Schwarz, 13 % gespielt, Schwarz 50 %) |
| 3 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.e4 dxe4 7.Nxe4 | **Nxe4** | 74.4 % | 1878 | 48/4/48 | Nxe4 (-0.25 für Schwarz, 56 % gespielt, Schwarz 45 %); Nc6 (-0.06 für Schwarz, 12 % gespielt, Schwarz 49 %); Nbd7 (+0.02 für Schwarz, 4 % gespielt, Schwarz 64 %) |
| 4 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.c3 Nbd7 7.O-O | **O-O** | 73.1 % | 2486 | 43/3/54 | b6 (+0.03 für Schwarz, 15 % gespielt, Schwarz 50 %); e5 (+0.07 für Schwarz, 9 % gespielt, Schwarz 57 %); c5 (+0.11 für Schwarz, 25 % gespielt, Schwarz 52 %) |
| 5 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Nge2 Nbd7 7.O-O | **O-O** | 67.3 % | 1288 | 46/4/50 | e5 (+0.18 für Schwarz, 35 % gespielt, Schwarz 51 %); a6 (+0.22 für Schwarz, 3 % gespielt, Schwarz 60 %); c5 (+0.32 für Schwarz, 20 % gespielt, Schwarz 49 %) |
| 6 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.Qd2 O-O 6.Bh6 | **Bh6** | 57.9 % | 3297 | 51/3/46 | c6 (-0.12 für Schwarz, 6 % gespielt, Schwarz 48 %); Nbd7 (-0.11 für Schwarz, 6 % gespielt, Schwarz 51 %); Nc6 (+0.00 für Schwarz, 21 % gespielt, Schwarz 49 %) |
| 7 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e3 d6 6.Nge2 e5 7.O-O | **O-O** | 63.4 % | 6254 | 53/4/43 | Re8 (+0.11 für Schwarz, 6 % gespielt, Schwarz 45 %); c6 (+0.24 für Schwarz, 13 % gespielt, Schwarz 48 %); Na6 (+0.27 für Schwarz) |
| 8 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.O-O c5 7.dxc5 | **dxc5** | 61.4 % | 733 | 35/5/60 | Nbd7 (-0.59 für Schwarz, 16 % gespielt, Schwarz 69 %); Qa5 (+0.08 für Schwarz, 10 % gespielt, Schwarz 58 %); Nc6 (+0.14 für Schwarz, 55 % gespielt, Schwarz 58 %) |
| 9 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e4 d6 6.Nge2 e5 7.O-O | **O-O** | 61.0 % | 2345 | 50/4/46 | c5 (+0.29 für Schwarz, 5 % gespielt, Schwarz 49 %); Bg4 (+0.30 für Schwarz, 22 % gespielt, Schwarz 43 %); Be6 (+0.31 für Schwarz, 14 % gespielt, Schwarz 46 %) |
| 10 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.e3 O-O 6.Bd3 | **Bd3** | 53.1 % | 22152 | 48/4/48 | c5 (-0.20 für Schwarz, 7 % gespielt, Schwarz 57 %); Nh5 (-0.07 für Schwarz, 2 % gespielt, Schwarz 53 %); Bg4 (+0.07 für Schwarz, 21 % gespielt, Schwarz 47 %) |
| 11 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bg5 Bg7 5.e3 | **e3** | 45.1 % | 20352 | 48/4/48 | O-O (-0.03 für Schwarz, 55 % gespielt, Schwarz 48 %); h6 (+0.05 für Schwarz, 5 % gespielt, Schwarz 45 %); c5 (+0.06 für Schwarz, 2 % gespielt, Schwarz 57 %) |
| 12 | 1.c4 Nf6 2.g3 g6 3.Bg2 Bg7 4.e3 O-O 5.Ne2 d6 6.O-O | **O-O** | 50.6 % | 2297 | 51/4/45 | e5 (+0.14 für Schwarz, 22 % gespielt, Schwarz 44 %); Re8 (+0.14 für Schwarz, 5 % gespielt, Schwarz 43 %); c6 (+0.22 für Schwarz, 9 % gespielt, Schwarz 45 %) |
| 13 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bc4 d5 6.Bb3 | **Bb3** | 50.3 % | 2346 | 45/3/52 | b6 (-0.86 für Schwarz, 5 % gespielt, Schwarz 50 %); e6 (-0.80 für Schwarz, 10 % gespielt, Schwarz 50 %); a5 (-0.70 für Schwarz, 3 % gespielt, Schwarz 48 %) |
| 14 | 1.d4 Nf6 2.Nc3 d5 3.Bg5 g6 4.Bxf6 exf6 5.e4 | **e4** | 43.1 % | 3985 | 43/4/53 | dxe4 (-1.20 für Schwarz, 48 % gespielt, Schwarz 58 %); Bb4 (-0.31 für Schwarz, 6 % gespielt, Schwarz 53 %); Bh6 (+0.05 für Schwarz, 0 % gespielt, Schwarz 48 %) |
| 15 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bb5+ c6 6.Bd3 | **Bd3** | 50.0 % | 4639 | 41/5/54 | Bg4 (-0.40 für Schwarz, 15 % gespielt, Schwarz 55 %); O-O (-0.23 für Schwarz, 65 % gespielt, Schwarz 55 %); c5 (-0.23 für Schwarz) |
| 16 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.c3 Nbd7 7.Nbd2 | **Nbd2** | 57.1 % | 26550 | 39/3/58 | e5 (-0.34 für Schwarz, 11 % gespielt, Schwarz 59 %); Qe8 (-0.32 für Schwarz, 4 % gespielt, Schwarz 64 %); Re8 (-0.11 für Schwarz, 40 % gespielt, Schwarz 60 %) |
| 17 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.O-O e5 8.dxe5 | **dxe5** | 62.3 % | 99 | 38/5/57 | dxe5 (-0.08 für Schwarz, 67 % gespielt, Schwarz 57 %); Nxe5 (+0.02 für Schwarz, 33 % gespielt, Schwarz 71 %); h6 (+7.52 für Schwarz) |
| 18 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nbd2 d6 6.Qe2 Nbd7 7.O-O | **O-O** | 53.6 % | 1463 | 43/4/53 | Re8 (-0.17 für Schwarz, 31 % gespielt, Schwarz 57 %); a5 (-0.08 für Schwarz, 0 % gespielt, Schwarz 35 %); c5 (-0.04 für Schwarz, 17 % gespielt, Schwarz 53 %) |
| 19 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 O-O 5.d4 | **d4** | 39.9 % | 1994 | 53/4/43 | d6 (+0.57 für Schwarz, 78 % gespielt, Schwarz 48 %); a5 (+0.72 für Schwarz, 0 % gespielt, Schwarz 46 %); c5 (+0.73 für Schwarz, 1 % gespielt, Schwarz 46 %) |
| 20 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Bg2 f5 7.Ne2 | **Ne2** | 51.9 % | 70 | 69/3/28 | d5 (+0.13 für Schwarz, 34 % gespielt, Schwarz 31 %); a5 (+0.27 für Schwarz); c6 (+0.28 für Schwarz, 14 % gespielt, Schwarz 27 %) |
| 21 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Be2 d6 6.O-O Nbd7 7.Nc3 | **Nc3** | 51.7 % | 4654 | 47/3/50 | Re8 (+0.25 für Schwarz, 23 % gespielt, Schwarz 52 %); e5 (+0.27 für Schwarz, 32 % gespielt, Schwarz 52 %); b6 (+0.46 für Schwarz, 13 % gespielt, Schwarz 50 %) |
| 22 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nbd2 d6 6.c3 Nbd7 7.O-O | **O-O** | 51.2 % | 4184 | 44/4/52 | e5 (+0.10 für Schwarz, 29 % gespielt, Schwarz 53 %); c5 (+0.16 für Schwarz, 19 % gespielt, Schwarz 53 %); d5 (+0.22 für Schwarz) |
| 23 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bh4 O-O 7.e3 | **e3** | 50.6 % | 2372 | 54/3/43 | c5 (+0.28 für Schwarz, 8 % gespielt, Schwarz 47 %); g5 (+0.32 für Schwarz, 28 % gespielt, Schwarz 43 %); Na6 (+0.35 für Schwarz, 1 % gespielt, Schwarz 47 %) |
| 24 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c3 O-O 6.Nbd2 Nbd7 7.Bd3 | **Bd3** | 50.2 % | 13531 | 39/3/58 | e5 (-0.35 für Schwarz, 11 % gespielt, Schwarz 59 %); Qe8 (-0.33 für Schwarz, 4 % gespielt, Schwarz 64 %); Re8 (-0.21 für Schwarz, 40 % gespielt, Schwarz 60 %) |
| 25 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bd3 O-O 5.c3 d6 6.Qc2 Nbd7 7.Nd2 | **Nd2** | 50.1 % | 891 | 44/3/53 | e5 (-0.41 für Schwarz, 29 % gespielt, Schwarz 56 %); Re8 (-0.35 für Schwarz, 27 % gespielt, Schwarz 52 %); Nh5 (-0.16 für Schwarz, 2 % gespielt, Schwarz 48 %) |
| 26 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.Nf3 | **Nf3** | 43.6 % | 4691 | 48/4/48 |  |
| 27 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Bg5 f6 9.Bh4 Nc6 10.d5 | **d5** | 67.7 % | 111 | 62/4/34 |  |
| 28 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e3 d6 6.d4 e5 7.Nge2 | **Nge2** | 48.3 % | 1025 | 54/4/42 |  |
| 29 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bb5+ c6 6.Ba4 | **Ba4** | 40.1 % | 3721 | 38/4/58 |  |
| 30 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bd3 O-O 5.c3 d6 6.Nd2 e5 7.dxe5 | **dxe5** | 45.4 % | 623 | 33/4/63 |  |
| 31 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.d3 | **d3** | 33.7 % | 29165 | 49/5/46 |  |
| 32 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Nxe5 | **Nxe5** | 55.4 % | 1004 | 42/5/53 |  |
| 33 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Qd2 | **Qd2** | 44.1 % | 1159 | 57/2/41 |  |
| 34 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.Nbd2 Nbd7 7.c3 | **c3** | 43.2 % | 12150 | 39/3/58 |  |
| 35 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bc4 d6 6.O-O | **O-O** | 37.0 % | 1271 | 47/3/50 |  |
| 36 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Bd3 | **Bd3** | 35.9 % | 883 | 48/4/48 |  |
| 37 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.O-O | **O-O** | 45.5 % | 486 | 39/2/59 |  |
| 38 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.Bd2 Nbd7 7.O-O | **O-O** | 40.4 % | 328 | 40/5/55 |  |
| 39 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.dxe5 | **dxe5** | 45.4 % | 2749 | 50/5/45 |  |
| 40 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Bd2 Nbd7 7.O-O | **O-O** | 39.1 % | 1652 | 40/5/55 |  |
| 41 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bd3 d6 6.O-O | **O-O** | 34.2 % | 2449 | 47/4/49 |  |
| 42 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bc4 d5 6.Bd3 | **Bd3** | 33.9 % | 1582 | 43/5/52 |  |
| 43 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nc3 e5 8.dxe5 | **dxe5** | 43.3 % | 3854 | 40/5/55 |  |
| 44 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bd3 O-O 5.c3 d6 6.Nd2 e5 7.Bg3 | **Bg3** | 38.5 % | 528 | 45/3/52 |  |
| 45 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e4 c6 9.d5 | **d5** | 48.0 % | 511 | 46/2/52 |  |
| 46 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.O-O e5 7.d3 | **d3** | 37.6 % | 4024 | 51/4/45 |  |
| 47 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bd3 O-O 5.c3 d6 6.Qc2 Nbd7 7.Nf3 | **Nf3** | 37.5 % | 667 | 41/4/55 |  |
| 48 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.c4 c5 7.d5 | **d5** | 37.5 % | 765 | 46/3/51 |  |
| 49 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.Nf3 | **Nf3** | 41.0 % | 55 | 44/5/51 |  |
| 50 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Bd2 Nbd7 7.Qe2 | **Qe2** | 36.2 % | 1531 | 45/3/52 |  |
| 51 | 1.c4 Nf6 2.Nc3 g6 3.e4 d6 4.Nf3 | **Nf3** | 22.5 % | 7561 | 47/4/49 |  |
| 52 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.O-O Nbd7 7.c3 | **c3** | 34.5 % | 1691 | 45/4/51 |  |
| 53 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.Qd2 O-O 6.O-O-O | **O-O-O** | 29.1 % | 1657 | 54/3/43 |  |
| 54 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bh4 O-O 7.e4 | **e4** | 33.2 % | 1559 | 50/4/46 |  |
| 55 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.Bd2 Nbd7 7.Qe2 | **Qe2** | 33.1 % | 269 | 36/2/62 |  |
| 56 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.e5 | **e5** | 28.9 % | 10728 | 50/3/47 |  |
| 57 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nc3 | **Nc3** | 20.5 % | 24015 | 50/4/46 |  |
| 58 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.d4 | **d4** | 24.4 % | 21099 | 50/5/45 |  |
| 59 | 1.c4 Nf6 2.Nc3 g6 3.e4 d6 4.d3 | **d3** | 20.1 % | 6761 | 50/4/46 |  |
| 60 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bg5 Bg7 5.Bxf6 | **Bxf6** | 23.8 % | 10757 | 43/5/52 |  |
| 61 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.Nf3 O-O 7.Nc3 | **Nc3** | 31.7 % | 2524 | 48/5/47 |  |
| 62 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nf3 Bg7 5.e3 O-O 6.Bd3 | **Bd3** | 27.3 % | 1731 | 46/3/51 |  |
| 63 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bxf6 | **Bxf6** | 26.9 % | 2448 | 48/5/47 |  |
| 64 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Bd3 | **Bd3** | 26.7 % | 16570 | 42/4/54 |  |
| 65 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.Nf3 O-O 6.Bc4 | **Bc4** | 26.7 % | 1849 | 45/5/50 |  |
| 66 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Ne1 Nd7 10.Nd3 | **Nd3** | 41.6 % | 37 | 54/5/41 |  |
| 67 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Bg5 Re8 10.O-O | **O-O** | 41.1 % | 44 | 57/7/36 |  |
| 68 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.Nf3 O-O 6.Nc3 | **Nc3** | 25.8 % | 1791 | 45/4/51 |  |
| 69 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Bd3 | **Bd3** | 25.7 % | 122023 | 47/3/50 |  |
| 70 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.O-O Nbd7 7.Nbd2 | **Nbd2** | 29.1 % | 5133 | 39/4/57 |  |
| 71 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.Nbd2 Nbd7 7.Qe2 | **Qe2** | 28.7 % | 2267 | 43/4/53 |  |
| 72 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.c3 Qb6 8.Qb3 | **Qb3** | 32.1 % | 36 | 47/3/50 |  |
| 73 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e4 d6 6.Bd3 | **Bd3** | 24.9 % | 476 | 55/3/42 |  |
| 74 | 1.Nf3 Nf6 2.Nc3 d5 3.e3 g6 4.Bb5+ | **Bb5+** | 17.6 % | 494 | 34/4/62 |  |
| 75 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bc4 d6 6.Nc3 | **Nc3** | 23.8 % | 818 | 48/3/49 |  |
| 76 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.Nf3 O-O 7.Bd3 | **Bd3** | 27.1 % | 2159 | 45/4/51 |  |
| 77 | 1.d4 Nf6 2.Nc3 d5 3.Bg5 g6 4.Bxf6 exf6 5.Nf3 | **Nf3** | 20.3 % | 1879 | 45/4/51 |  |
| 78 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.c3 | **c3** | 27.1 % | 46 | 46/4/50 |  |
| 79 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Bd3 | **Bd3** | 30.2 % | 211 | 43/3/54 |  |
| 80 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Bxf6 | **Bxf6** | 16.5 % | 19254 | 44/5/51 |  |
| 81 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bh4 Na6 10.O-O | **O-O** | 36.1 % | 44 | 50/0/50 |  |
| 82 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.Qd2 | **Qd2** | 28.4 % | 38 | 37/8/55 |  |
| 83 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.e4 dxe4 7.Bxe4 | **Bxe4** | 25.2 % | 636 | 34/5/61 |  |
| 84 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bh4 Na6 10.a3 | **a3** | 34.4 % | 42 | 40/2/58 |  |
| 85 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.e3 O-O 5.Be2 | **Be2** | 18.6 % | 2501 | 47/5/48 |  |
| 86 | 1.d4 Nf6 2.Nc3 d5 3.Bg5 g6 4.Bxf6 exf6 5.e3 | **e3** | 18.6 % | 1719 | 47/4/49 |  |
| 87 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e4 d6 6.d3 | **d3** | 21.5 % | 2708 | 51/5/44 |  |
| 88 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.O-O Nbd7 7.e4 | **e4** | 24.2 % | 1990 | 45/5/50 |  |
| 89 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e3 d6 6.Nge2 e5 7.d4 | **d4** | 23.9 % | 2353 | 53/3/44 |  |
| 90 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 O-O 5.e5 | **e5** | 17.8 % | 887 | 50/3/47 |  |
| 91 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Bd3 | **Bd3** | 20.7 % | 6256 | 48/4/48 |  |
| 92 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.a4 | **a4** | 26.5 % | 114 | 37/3/60 |  |
| 93 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 O-O 5.d3 | **d3** | 17.5 % | 872 | 48/4/48 |  |
| 94 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.O-O Nbd7 7.Nbd2 | **Nbd2** | 23.2 % | 1138 | 45/4/51 |  |
| 95 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.c3 Qb6 8.Qc2 | **Qc2** | 25.9 % | 29 | 34/0/66 |  |
| 96 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Bg5 | **Bg5** | 28.6 % | 1054 | 46/4/50 |  |
| 97 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e4 d6 6.Bc4 | **Bc4** | 20.0 % | 382 | 49/4/47 |  |
| 98 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nf3 Bg7 5.e3 O-O 6.Bc4 | **Bc4** | 19.9 % | 1262 | 45/5/50 |  |
| 99 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.e3 | **e3** | 16.9 % | 64607 | 46/4/50 |  |
| 100 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bd3 d6 6.Nbd2 | **Nbd2** | 19.3 % | 1381 | 49/3/48 |  |
| 101 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.exd5 | **exd5** | 27.4 % | 48 | 54/0/46 |  |
| 102 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.O-O e5 7.d4 | **d4** | 21.9 % | 2348 | 55/4/41 |  |
| 103 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e4 d6 6.Nge2 e5 7.d3 | **d3** | 21.7 % | 834 | 52/4/44 |  |
| 104 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.e5 | **e5** | 21.5 % | 635 | 46/4/50 |  |
| 105 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.Nf3 O-O 6.Bd3 | **Bd3** | 18.7 % | 1300 | 43/5/52 |  |
| 106 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.dxe5 | **dxe5** | 21.3 % | 1273 | 43/5/52 |  |
| 107 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.Bc4 | **Bc4** | 15.9 % | 2128 | 48/4/48 |  |
| 108 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Be3 | **Be3** | 26.4 % | 14 | 50/0/50 |  |
| 109 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e4 c6 9.dxe5 | **dxe5** | 26.3 % | 280 | 47/3/50 |  |
| 110 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.O-O Nbd7 7.c3 | **c3** | 20.8 % | 3662 | 37/4/59 |  |
| 111 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.a4 | **a4** | 23.4 % | 250 | 33/3/64 |  |
| 112 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.e5 | **e5** | 23.2 % | 162 | 43/2/55 |  |
| 113 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.cxd5 Re8 10.Qc2 | **Qc2** | 27.9 % | 19 | 42/0/58 |  |
| 114 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.Nc3 | **Nc3** | 15.2 % | 2792 | 42/4/54 |  |
| 115 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.Nbd2 Nbd7 7.Re1 | **Re1** | 20.3 % | 1606 | 43/4/53 |  |
| 116 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e3 d6 6.d4 e5 7.dxe5 | **dxe5** | 20.2 % | 430 | 47/5/48 |  |
| 117 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nbd2 d6 6.c3 Nbd7 7.Qe2 | **Qe2** | 20.1 % | 1644 | 42/4/54 |  |
| 118 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.Nbd2 Nbd7 7.O-O | **O-O** | 19.9 % | 5593 | 40/4/56 |  |
| 119 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e4 d6 6.e5 | **e5** | 17.3 % | 330 | 48/5/47 |  |
| 120 | 1.c4 Nf6 2.g3 g6 3.Bg2 Bg7 4.e3 O-O 5.d4 | **d4** | 14.6 % | 1021 | 49/4/47 |  |
| 121 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nbd2 d6 6.Qe2 Nbd7 7.c3 | **c3** | 19.3 % | 527 | 44/4/52 |  |
| 122 | 1.c4 Nf6 2.g3 g6 3.Bg2 Bg7 4.e3 O-O 5.Ne2 d6 6.d4 | **d4** | 16.9 % | 766 | 50/4/46 |  |
| 123 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.cxd5 Re8 10.e5 | **e5** | 26.5 % | 18 | 50/6/44 |  |
| 124 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Nxe5 | **Nxe5** | 21.5 % | 689 | 38/6/56 |  |
| 125 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.c3 Qb6 8.b3 | **b3** | 21.4 % | 24 | 46/0/54 |  |
| 126 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.c4 c5 7.Bd3 | **Bd3** | 19.0 % | 388 | 41/4/55 |  |
| 127 | 1.c4 Nf6 2.e3 | **e3** | 7.0 % | 95024 | 49/3/48 |  |
| 128 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nc3 e5 8.d5 | **d5** | 20.5 % | 1827 | 44/3/53 |  |
| 129 | 1.d4 Nf6 2.Nc3 d5 3.Bg5 g6 4.e3 | **e3** | 11.4 % | 1911 | 48/3/49 |  |
| 130 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.O-O | **O-O** | 22.7 % | 412 | 50/5/45 |  |
| 131 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nf3 Bg7 5.Nc3 | **Nc3** | 13.6 % | 1519 | 42/4/54 |  |
| 132 | 1.c4 Nf6 2.Nc3 g6 3.e3 | **e3** | 9.0 % | 21658 | 47/4/49 |  |
| 133 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.Nc3 | **Nc3** | 11.2 % | 57808 | 49/4/47 |  |
| 134 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.Nd2 | **Nd2** | 11.2 % | 13020 | 48/4/48 |  |
| 135 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.Bd3 | **Bd3** | 13.2 % | 1763 | 48/4/48 |  |
| 136 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Bg5 f6 9.Bd2 | **Bd2** | 21.9 % | 47 | 47/11/42 |  |
| 137 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Bd3 | **Bd3** | 17.5 % | 459 | 50/3/47 |  |
| 138 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.c3 | **c3** | 15.2 % | 374 | 51/4/45 |  |
| 139 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.Bd3 O-O 5.h4 | **h4** | 13.0 % | 302 | 56/1/43 |  |
| 140 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nbd2 d6 6.Qe2 Nbd7 7.e4 | **e4** | 17.3 % | 472 | 41/4/55 |  |
| 141 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.O-O Nbd7 7.Re1 | **Re1** | 17.3 % | 1421 | 45/4/51 |  |
| 142 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Be3 | **Be3** | 15.0 % | 2596 | 55/3/42 |  |
| 143 | 1.d4 Nf6 2.Bg5 g6 3.Nc3 | **Nc3** | 8.5 % | 10890 | 51/3/46 |  |
| 144 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Be2 | **Be2** | 10.6 % | 51453 | 47/4/49 |  |
| 145 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Bg5 Re8 10.Nd5 | **Nd5** | 23.4 % | 25 | 56/8/36 |  |
| 146 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Bg5 | **Bg5** | 14.8 % | 70061 | 49/4/47 |  |
| 147 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.h4 | **h4** | 21.0 % | 13 | 62/8/30 |  |
| 148 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.Bb5 | **Bb5** | 10.4 % | 2409 | 46/3/51 |  |
| 149 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bxf6 | **Bxf6** | 20.8 % | 11 | 27/0/73 |  |
| 150 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.d3 | **d3** | 10.4 % | 17930 | 49/4/47 |  |
| 151 | 1.Nf3 Nf6 2.Nc3 d5 3.d3 | **d3** | 8.2 % | 20685 | 39/5/56 |  |
| 152 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.c3 | **c3** | 12.3 % | 367 | 52/4/44 |  |
| 153 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e3 d6 6.d4 e5 7.d5 | **d5** | 16.2 % | 345 | 51/4/45 |  |
| 154 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.O-O e5 8.c3 | **c3** | 18.2 % | 29 | 55/7/38 |  |
| 155 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Be3 | **Be3** | 14.1 % | 3360 | 55/2/43 |  |
| 156 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.Bc4 | **Bc4** | 10.1 % | 2322 | 47/3/50 |  |
| 157 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.Nbd2 Nbd7 7.c3 | **c3** | 16.0 % | 1265 | 45/3/52 |  |
| 158 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Bg5 | **Bg5** | 9.9 % | 116161 | 50/4/46 |  |
| 159 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.Bd3 O-O 5.c3 | **c3** | 11.9 % | 276 | 49/3/48 |  |
| 160 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bd3 d6 6.c3 | **c3** | 13.8 % | 991 | 48/3/49 |  |
| 161 | 1.c4 Nf6 2.g3 g6 3.Bg2 Bg7 4.Nf3 O-O 5.O-O d6 6.d3 | **d3** | 13.8 % | 1684 | 48/4/48 |  |
| 162 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.c3 | **c3** | 13.6 % | 8453 | 48/4/48 |  |
| 163 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Bg2 f5 7.Nf3 | **Nf3** | 15.6 % | 21 | 52/10/38 |  |
| 164 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.c3 Nbd7 7.Nbd2 | **Nbd2** | 15.5 % | 529 | 48/3/49 |  |
| 165 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.Bh6 | **Bh6** | 19.4 % | 12 | 33/8/59 |  |
| 166 | 1.d4 Nf6 2.e3 g6 3.Nc3 | **Nc3** | 7.6 % | 46749 | 44/4/52 |  |
| 167 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.Nc3 | **Nc3** | 11.4 % | 9886 | 48/5/47 |  |
| 168 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.d5 | **d5** | 17.0 % | 1031 | 50/3/47 |  |
| 169 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.c3 | **c3** | 9.4 % | 10925 | 47/4/49 |  |
| 170 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.cxd5 Re8 10.Bd3 | **Bd3** | 20.6 % | 14 | 71/0/29 |  |
| 171 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.c4 | **c4** | 11.2 % | 2802 | 50/4/46 |  |
| 172 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Bg5 f6 9.Bc1 | **Bc1** | 18.6 % | 40 | 60/0/40 |  |
| 173 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e4 d6 6.d4 | **d4** | 13.0 % | 1634 | 49/4/47 |  |
| 174 | 1.Nf3 Nf6 2.Nc3 d5 3.e3 g6 4.b3 | **b3** | 9.2 % | 258 | 43/2/55 |  |
| 175 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nf3 Bg7 5.e3 O-O 6.Nc3 | **Nc3** | 12.7 % | 806 | 44/5/51 |  |
| 176 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.c3 Nbd7 7.Qc2 | **Qc2** | 14.5 % | 6732 | 42/3/55 |  |
| 177 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.Bg5 | **Bg5** | 9.0 % | 43856 | 48/4/48 |  |
| 178 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.c3 | **c3** | 10.8 % | 12887 | 45/4/51 |  |
| 179 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.c3 Nbd7 7.O-O | **O-O** | 14.4 % | 6685 | 37/4/59 |  |
| 180 | 1.Nf3 Nf6 2.e3 | **e3** | 5.4 % | 75891 | 47/4/49 |  |
| 181 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.O-O | **O-O** | 16.1 % | 14 | 50/0/50 |  |
| 182 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Bg5 Re8 10.Bxf6 | **Bxf6** | 19.6 % | 21 | 48/5/47 |  |
| 183 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.Bd3 | **Bd3** | 16.0 % | 69 | 51/1/48 |  |
| 184 | 1.Nf3 Nf6 2.d3 | **d3** | 5.3 % | 75482 | 48/4/48 |  |
| 185 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.g4 | **g4** | 17.7 % | 11 | 64/0/36 |  |
| 186 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.d4 | **d4** | 8.8 % | 15303 | 50/5/45 |  |
| 187 | 1.Nf3 Nf6 2.c4 g6 3.e3 | **e3** | 7.1 % | 3342 | 44/4/52 |  |
| 188 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.Bg5 | **Bg5** | 15.8 % | 68 | 47/7/46 |  |
| 189 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.O-O Nbd7 7.c4 | **c4** | 14.0 % | 2468 | 38/4/58 |  |
| 190 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e4 d6 6.c3 | **c3** | 12.2 % | 233 | 53/6/41 |  |
| 191 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.h4 | **h4** | 12.1 % | 1304 | 53/3/44 |  |
| 192 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.O-O Nbd7 7.Bd2 | **Bd2** | 13.8 % | 1132 | 38/4/58 |  |
| 193 | 1.d4 Nf6 2.Nf3 g6 3.g3 | **g3** | 6.7 % | 68549 | 48/4/48 |  |
| 194 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.Bc4 | **Bc4** | 10.1 % | 1843 | 45/4/51 |  |
| 195 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Be2 | **Be2** | 10.0 % | 7950 | 44/5/51 |  |
| 196 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.c4 | **c4** | 11.7 % | 287 | 44/5/51 |  |
| 197 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.h4 | **h4** | 11.6 % | 2006 | 57/2/41 |  |
| 198 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.d3 | **d3** | 9.9 % | 8318 | 51/4/45 |  |
| 199 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.d4 Nbd7 7.e4 | **e4** | 13.2 % | 1673 | 46/4/50 |  |
| 200 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Bg5 | **Bg5** | 9.9 % | 60356 | 49/4/47 |  |
| 201 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.e3 O-O 6.Nb5 | **Nb5** | 11.5 % | 4800 | 53/4/43 |  |
| 202 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.Bd3 O-O 5.Nc3 | **Nc3** | 9.9 % | 229 | 51/4/45 |  |
| 203 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.Be3 | **Be3** | 14.6 % | 63 | 46/3/51 |  |
| 204 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.O-O e5 7.e4 | **e4** | 13.0 % | 1390 | 49/5/46 |  |
| 205 | 1.c4 Nf6 2.g3 g6 3.Bg2 Bg7 4.d4 | **d4** | 8.1 % | 5667 | 50/4/46 |  |
| 206 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nc3 | **Nc3** | 8.1 % | 5687 | 45/4/51 |  |
| 207 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Nbd2 | **Nbd2** | 11.2 % | 6966 | 46/3/51 |  |
| 208 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bd3 O-O 5.c3 d6 6.Nd2 e5 7.Bg5 | **Bg5** | 12.8 % | 176 | 41/4/55 |  |
| 209 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.c3 | **c3** | 9.6 % | 1280 | 47/5/48 |  |
| 210 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.d4 | **d4** | 9.6 % | 7987 | 51/3/46 |  |
| 211 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.Nf3 | **Nf3** | 9.5 % | 2303 | 45/3/52 |  |
| 212 | 1.Nf3 Nf6 2.Nc3 d5 3.e4 | **e4** | 6.4 % | 15924 | 35/4/61 |  |
| 213 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bf4 | **Bf4** | 9.5 % | 36312 | 47/4/49 |  |
| 214 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Nc3 | **Nc3** | 9.4 % | 2364 | 50/4/46 |  |
| 215 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Nd2 a5 10.Rb1 | **Rb1** | 17.2 % | 16 | 56/13/31 |  |
| 216 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c3 O-O 6.Nbd2 Nbd7 7.Be2 | **Be2** | 12.5 % | 3369 | 45/4/51 |  |
| 217 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Be2 | **Be2** | 9.4 % | 7175 | 44/5/51 |  |
| 218 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.Nc3 | **Nc3** | 7.8 % | 1797 | 48/3/49 |  |
| 219 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Bg5 f6 9.Bh4 Nc6 10.h3 | **h3** | 17.1 % | 28 | 61/0/39 |  |
| 220 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.c5 | **c5** | 7.7 % | 21030 | 41/4/55 |  |
| 221 | 1.d4 Nf6 2.Nc3 d5 3.e3 | **e3** | 6.1 % | 298133 | 44/4/52 |  |
| 222 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Ne1 Nd7 10.f3 | **f3** | 16.9 % | 15 | 67/0/33 |  |
| 223 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 O-O 5.Be2 | **Be2** | 9.1 % | 456 | 52/5/43 |  |
| 224 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.g4 | **g4** | 13.7 % | 10 | 30/10/60 |  |
| 225 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.Bxf6 | **Bxf6** | 7.6 % | 1756 | 42/5/53 |  |
| 226 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Be3 | **Be3** | 15.2 % | 559 | 49/2/49 |  |
| 227 | 1.c4 Nf6 2.Nc3 g6 3.d3 | **d3** | 6.0 % | 14573 | 48/4/48 |  |
| 228 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bg5 Bg7 5.Qd2 | **Qd2** | 9.0 % | 4059 | 49/3/48 |  |
| 229 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Bc4 | **Bc4** | 10.4 % | 257 | 51/2/47 |  |
| 230 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bh4 Na6 10.Nd2 | **Nd2** | 16.4 % | 20 | 45/10/45 |  |
| 231 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.c3 | **c3** | 8.9 % | 1636 | 43/4/53 |  |
| 232 | 1.Nf3 Nf6 2.e4 | **e4** | 4.4 % | 62733 | 45/4/51 |  |
| 233 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c4 | **c4** | 8.9 % | 46862 | 45/4/51 |  |
| 234 | 1.c4 Nf6 2.Nc3 g6 3.e4 d6 4.g3 | **g3** | 7.4 % | 2482 | 52/4/44 |  |
| 235 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.e4 | **e4** | 10.3 % | 4765 | 45/4/51 |  |
| 236 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.d3 | **d3** | 10.3 % | 3852 | 52/4/44 |  |
| 237 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.dxe5 | **dxe5** | 13.2 % | 636 | 52/5/43 |  |
| 238 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.Nbd2 | **Nbd2** | 10.2 % | 2985 | 46/4/50 |  |
| 239 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bc4 | **Bc4** | 7.2 % | 34835 | 43/4/53 |  |
| 240 | 1.d4 Nf6 2.Nc3 d5 3.f3 | **f3** | 5.7 % | 278312 | 45/4/51 |  |
| 241 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bd3 d6 6.Nc3 | **Nc3** | 10.0 % | 718 | 50/3/47 |  |
| 242 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bf4 | **Bf4** | 10.0 % | 908 | 52/3/45 |  |
| 243 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.O-O | **O-O** | 11.4 % | 179 | 51/5/44 |  |
| 244 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.Nbd2 Nbd7 7.b3 | **b3** | 11.4 % | 899 | 39/5/56 |  |
| 245 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.b3 | **b3** | 9.8 % | 5659 | 43/5/52 |  |
| 246 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.O-O | **O-O** | 12.5 % | 401 | 48/3/49 |  |
| 247 | 1.Nf3 Nf6 2.Nc3 d5 3.e3 g6 4.d3 | **d3** | 6.9 % | 194 | 32/5/63 |  |
| 248 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.c4 c5 7.Be2 | **Be2** | 10.9 % | 222 | 42/4/54 |  |
| 249 | 1.c4 Nf6 2.d3 | **d3** | 4.0 % | 55036 | 47/4/49 |  |
| 250 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.Bd3 | **Bd3** | 9.4 % | 1399 | 44/4/52 |  |
| 251 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c3 | **c3** | 9.4 % | 5424 | 44/4/52 |  |
| 252 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Bd3 | **Bd3** | 6.7 % | 18370 | 43/4/53 |  |
| 253 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.cxd5 Re8 10.O-O | **O-O** | 14.7 % | 10 | 50/0/50 |  |
| 254 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.c4 | **c4** | 9.4 % | 5805 | 47/4/49 |  |
| 255 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nf3 Bg7 5.e3 O-O 6.c4 | **c4** | 9.3 % | 591 | 43/3/54 |  |
| 256 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nd2 | **Nd2** | 7.9 % | 1405 | 49/3/48 |  |
| 257 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bc4 d6 6.Nbd2 | **Nbd2** | 9.2 % | 317 | 50/3/47 |  |
| 258 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.c5 | **c5** | 14.4 % | 13 | 38/0/62 |  |
| 259 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be3 | **Be3** | 9.2 % | 43521 | 49/4/47 |  |
| 260 | 1.d4 Nf6 2.Nc3 d5 3.e4 | **e4** | 5.2 % | 253920 | 48/3/49 |  |
| 261 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.Bd3 O-O 5.f4 | **f4** | 7.8 % | 182 | 46/2/52 |  |
| 262 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Bg5 | **Bg5** | 9.1 % | 2765 | 51/3/46 |  |
| 263 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bd3 O-O 5.Nd2 | **Nd2** | 7.8 % | 5842 | 45/3/52 |  |
| 264 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.O-O Nbd7 7.Nc3 | **Nc3** | 10.4 % | 1828 | 40/3/57 |  |
| 265 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Bg2 f5 7.c4 | **c4** | 10.4 % | 14 | 43/21/36 |  |
| 266 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd2 | **Bd2** | 7.8 % | 6165 | 44/4/52 |  |
| 267 | 1.d4 Nf6 2.e3 g6 3.c3 | **c3** | 5.1 % | 31435 | 44/4/52 |  |
| 268 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.Nc3 | **Nc3** | 7.7 % | 1030 | 44/5/51 |  |
| 269 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.Nge2 | **Nge2** | 8.9 % | 959 | 46/4/50 |  |
| 270 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Nd2 a5 10.f4 | **f4** | 14.0 % | 13 | 54/0/46 |  |
| 271 | 1.Nf3 Nf6 2.Nc3 d5 3.e3 g6 4.Be2 | **Be2** | 6.3 % | 177 | 46/3/51 |  |
| 272 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.d5 | **d5** | 10.0 % | 263 | 45/5/50 |  |
| 273 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.c4 | **c4** | 10.0 % | 17 | 47/12/41 |  |
| 274 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.Nf3 O-O 6.e5 | **e5** | 8.7 % | 604 | 36/2/62 |  |
| 275 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Nge2 | **Nge2** | 8.7 % | 2633 | 48/3/49 |  |
| 276 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.Re1 | **Re1** | 8.7 % | 5007 | 44/4/52 |  |
| 277 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Nc3 | **Nc3** | 6.2 % | 43753 | 47/4/49 |  |
| 278 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Bg5 | **Bg5** | 8.7 % | 2062 | 52/3/45 |  |
| 279 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.e4 | **e4** | 7.4 % | 5848 | 44/5/51 |  |
| 280 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.c3 | **c3** | 6.1 % | 1416 | 50/3/47 |  |
| 281 | 1.Nf3 Nf6 2.Nc3 d5 3.e3 g6 4.Bd3 | **Bd3** | 6.1 % | 171 | 29/3/68 |  |
| 282 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.Bg5 | **Bg5** | 11.0 % | 664 | 52/4/44 |  |
| 283 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.Nbd2 Nbd7 7.e4 | **e4** | 9.7 % | 766 | 44/4/52 |  |
| 284 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nf3 Bg7 5.e3 O-O 6.Be2 | **Be2** | 8.4 % | 534 | 51/3/46 |  |
| 285 | 1.Nf3 Nf6 2.c4 g6 3.b3 | **b3** | 4.8 % | 2276 | 46/5/49 |  |
| 286 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.dxc5 | **dxc5** | 9.6 % | 151 | 51/5/44 |  |
| 287 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.e5 | **e5** | 8.4 % | 39907 | 40/5/55 |  |
| 288 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.O-O Nbd7 7.h3 | **h3** | 9.6 % | 1687 | 39/4/57 |  |
| 289 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bc4 d6 6.c3 | **c3** | 8.4 % | 287 | 51/3/46 |  |
| 290 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.c3 Qb6 8.Qc1 | **Qc1** | 10.7 % | 12 | 50/8/42 |  |
| 291 | 1.d4 Nf6 2.c4 g6 3.Bg5 | **Bg5** | 4.7 % | 84873 | 47/4/49 |  |
| 292 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.h3 | **h3** | 11.8 % | 436 | 49/3/48 |  |
| 293 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.O-O e5 7.e3 | **e3** | 9.5 % | 1012 | 51/3/46 |  |
| 294 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nc3 e5 8.Re1 | **Re1** | 10.6 % | 946 | 42/4/54 |  |
| 295 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.Qd2 | **Qd2** | 8.1 % | 867 | 47/3/50 |  |
| 296 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e4 d6 6.Nf3 | **Nf3** | 8.0 % | 1012 | 46/5/49 |  |
| 297 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nbd2 d6 6.c3 Nbd7 7.e4 | **e4** | 9.2 % | 750 | 41/3/56 |  |
| 298 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Qd2 | **Qd2** | 5.7 % | 5264 | 52/3/45 |  |
| 299 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nbd2 d6 6.b3 | **b3** | 8.0 % | 2884 | 43/4/53 |  |
| 300 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.d3 | **d3** | 5.6 % | 3371 | 46/4/50 |  |
| 301 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.c4 c5 7.dxc5 | **dxc5** | 9.0 % | 184 | 40/2/58 |  |
| 302 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.e5 | **e5** | 9.0 % | 58 | 45/5/50 |  |
| 303 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Bf4 | **Bf4** | 5.6 % | 65773 | 48/4/48 |  |
| 304 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Be2 d6 6.O-O Nbd7 7.b3 | **b3** | 8.9 % | 805 | 47/3/50 |  |
| 305 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.Nbd2 Nbd7 7.Qe2 | **Qe2** | 8.9 % | 2518 | 39/4/57 |  |
| 306 | 1.e3 | **e3** | 2.2 % | 16689000 | 47/4/49 |  |
| 307 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.O-O Nbd7 7.b3 | **b3** | 8.9 % | 731 | 35/4/61 |  |
| 308 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Bg2 f5 7.c3 | **c3** | 8.9 % | 12 | 33/8/59 |  |
| 309 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.O-O c5 7.Re1 | **Re1** | 8.9 % | 106 | 45/2/53 |  |
| 310 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.c4 | **c4** | 6.6 % | 883 | 46/3/51 |  |
| 311 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nf3 Bg7 5.c3 | **c3** | 6.5 % | 727 | 45/5/50 |  |
| 312 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.e3 O-O 5.b3 | **b3** | 6.5 % | 873 | 46/4/50 |  |
| 313 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.Be2 | **Be2** | 9.7 % | 42 | 43/2/55 |  |
| 314 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Bd3 | **Bd3** | 6.4 % | 39204 | 48/3/49 |  |
| 315 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c3 | **c3** | 5.4 % | 25954 | 44/4/52 |  |
| 316 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd2 | **Bd2** | 6.4 % | 4920 | 44/4/52 |  |
| 317 | 1.d4 Nf6 2.Nc3 d5 3.Bg5 g6 4.Bxf6 exf6 5.Qd3 | **Qd3** | 6.4 % | 591 | 43/4/53 |  |
| 318 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Be2 | **Be2** | 6.4 % | 33747 | 49/4/47 |  |
| 319 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Be2 d6 6.O-O Nbd7 7.b4 | **b4** | 8.5 % | 765 | 46/3/51 |  |
| 320 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Qd2 | **Qd2** | 5.3 % | 6192 | 50/3/47 |  |
| 321 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bb5+ c6 6.Be2 | **Be2** | 7.4 % | 685 | 40/5/55 |  |
| 322 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.Bf4 | **Bf4** | 5.3 % | 25607 | 47/4/49 |  |
| 323 | 1.d4 Nf6 2.e3 g6 3.h3 | **h3** | 4.2 % | 25654 | 47/4/49 |  |
| 324 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.Be2 | **Be2** | 7.3 % | 6001 | 48/4/48 |  |
| 325 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.c4 | **c4** | 5.2 % | 6101 | 48/4/48 |  |
| 326 | 1.Nf3 Nf6 2.b3 | **b3** | 3.1 % | 43400 | 50/4/46 |  |
| 327 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.d5 | **d5** | 9.2 % | 8 | 63/0/37 |  |
| 328 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.O-O Nbd7 7.h3 | **h3** | 8.2 % | 671 | 43/6/51 |  |
| 329 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.c3 | **c3** | 6.1 % | 1070 | 45/4/51 |  |
| 330 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e3 | **e3** | 9.1 % | 549 | 51/4/45 |  |
| 331 | 1.d4 Nf6 2.e3 g6 3.f4 | **f4** | 4.0 % | 24697 | 45/4/51 |  |
| 332 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.b3 | **b3** | 6.0 % | 5234 | 46/5/49 |  |
| 333 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.e3 O-O 6.Be2 | **Be2** | 7.0 % | 2935 | 50/4/46 |  |
| 334 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Ne5 | **Ne5** | 6.0 % | 4593 | 41/5/54 |  |
| 335 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.b4 | **b4** | 8.0 % | 781 | 35/4/61 |  |
| 336 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e4 d6 6.Be2 | **Be2** | 7.0 % | 133 | 47/2/51 |  |
| 337 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e3 d6 6.d4 e5 7.Nf3 | **Nf3** | 7.9 % | 168 | 48/2/50 |  |
| 338 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.Nf3 | **Nf3** | 7.9 % | 51 | 43/12/45 |  |
| 339 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.Nc3 | **Nc3** | 4.9 % | 5715 | 46/4/50 |  |
| 340 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bd3 O-O 5.h4 | **h4** | 5.8 % | 4377 | 53/2/45 |  |
| 341 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.c3 | **c3** | 5.8 % | 5057 | 49/5/46 |  |
| 342 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e4 c6 9.Bg5 | **Bg5** | 9.7 % | 103 | 56/0/44 |  |
| 343 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.O-O Nbd7 7.c4 | **c4** | 7.7 % | 378 | 38/4/58 |  |
| 344 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.a3 | **a3** | 8.6 % | 37 | 43/0/57 |  |
| 345 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e4 d6 6.Nge2 e5 7.d4 | **d4** | 7.6 % | 293 | 48/5/47 |  |
| 346 | 1.d4 Nf6 2.Nc3 d5 3.Bg5 g6 4.Qd2 | **Qd2** | 4.7 % | 797 | 51/4/45 |  |
| 347 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.h4 | **h4** | 5.7 % | 2821 | 54/3/43 |  |
| 348 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c3 O-O 6.Nbd2 Nbd7 7.Qc2 | **Qc2** | 7.5 % | 2024 | 44/3/53 |  |
| 349 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.g3 | **g3** | 4.7 % | 5307 | 43/5/52 |  |
| 350 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Be2 | **Be2** | 5.6 % | 1400 | 51/3/46 |  |
| 351 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.c4 | **c4** | 4.7 % | 3290 | 46/4/50 |  |
| 352 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.b3 | **b3** | 7.4 % | 729 | 34/3/63 |  |
| 353 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 O-O 5.g3 | **g3** | 5.5 % | 274 | 48/6/46 |  |
| 354 | 1.Nf3 Nf6 2.Nc3 d5 3.e3 g6 4.Ne5 | **Ne5** | 4.6 % | 128 | 36/2/62 |  |
| 355 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Ng3 | **Ng3** | 8.2 % | 6 | 100/0/0 |  |
| 356 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nf3 Bg7 5.e3 O-O 6.c3 | **c3** | 6.4 % | 405 | 45/6/49 |  |
| 357 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.h4 | **h4** | 8.2 % | 11 | 73/9/18 |  |
| 358 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.Re1 | **Re1** | 5.4 % | 4719 | 49/5/46 |  |
| 359 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.O-O Nbd7 7.Re1 | **Re1** | 7.3 % | 1278 | 40/4/56 |  |
| 360 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.b3 | **b3** | 5.4 % | 6494 | 45/4/51 |  |
| 361 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.Bd3 O-O 5.Nd2 | **Nd2** | 5.4 % | 126 | 51/2/47 |  |
| 362 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c3 O-O 6.Nbd2 Nbd7 7.Bc4 | **Bc4** | 7.2 % | 1948 | 47/4/49 |  |
| 363 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.Be3 | **Be3** | 7.2 % | 212 | 44/3/53 |  |
| 364 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Bg5 | **Bg5** | 7.2 % | 1138 | 49/4/47 |  |
| 365 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e4 | **e4** | 4.5 % | 5080 | 37/4/59 |  |
| 366 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nf3 Bg7 5.e3 O-O 6.Nbd2 | **Nbd2** | 6.3 % | 397 | 48/4/48 |  |
| 367 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nc3 | **Nc3** | 5.3 % | 28245 | 47/4/49 |  |
| 368 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.Nf3 O-O 7.c4 | **c4** | 7.1 % | 563 | 53/2/45 |  |
| 369 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.a3 | **a3** | 7.1 % | 186 | 46/3/51 |  |
| 370 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Nd2 a5 10.a4 | **a4** | 9.7 % | 9 | 44/0/56 |  |
| 371 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Nd2 a5 10.b3 | **b3** | 9.7 % | 9 | 11/22/67 |  |
| 372 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be3 | **Be3** | 5.3 % | 32025 | 49/3/48 |  |
| 373 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.c4 | **c4** | 4.3 % | 1002 | 48/5/47 |  |
| 374 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bg5 Bg7 5.Ne5 | **Ne5** | 5.2 % | 2350 | 45/4/51 |  |
| 375 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c3 O-O 6.Be2 | **Be2** | 6.1 % | 7991 | 48/5/47 |  |
| 376 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.c3 O-O 5.Nd2 d6 6.Be2 | **Be2** | 6.1 % | 1635 | 49/4/47 |  |
| 377 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.Nbd2 Nbd7 7.h4 | **h4** | 6.9 % | 1941 | 44/2/54 |  |
| 378 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.f4 | **f4** | 5.1 % | 942 | 39/4/57 |  |
| 379 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nbd2 | **Nbd2** | 6.8 % | 670 | 39/3/58 |  |
| 380 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Bd3 | **Bd3** | 6.0 % | 1422 | 53/3/44 |  |
| 381 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.c3 | **c3** | 4.2 % | 21764 | 46/4/50 |  |
| 382 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bc4 | **Bc4** | 5.0 % | 26666 | 49/4/47 |  |
| 383 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.Qd2 | **Qd2** | 5.0 % | 2500 | 49/2/49 |  |
| 384 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Re1 | **Re1** | 6.7 % | 655 | 38/4/58 |  |
| 385 | 1.c4 Nf6 2.g3 g6 3.Bg2 Bg7 4.d3 | **d3** | 4.2 % | 2912 | 49/3/48 |  |
| 386 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.Nbd2 Nbd7 7.c4 | **c4** | 6.6 % | 523 | 40/4/56 |  |
| 387 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.Bd2 | **Bd2** | 4.1 % | 4807 | 45/4/51 |  |
| 388 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.Nb5 Na6 6.Nc3 | **Nc3** | 5.7 % | 668 | 45/5/50 |  |
| 389 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.e5 | **e5** | 4.9 % | 29892 | 41/5/54 |  |
| 390 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.c4 | **c4** | 4.1 % | 28914 | 45/4/51 |  |
| 391 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.Bb5 | **Bb5** | 4.9 % | 653 | 42/5/53 |  |
| 392 | 1.c4 Nf6 2.g3 g6 3.Bg2 Bg7 4.Nf3 O-O 5.d3 | **d3** | 4.9 % | 909 | 51/3/46 |  |
| 393 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.O-O-O | **O-O-O** | 8.1 % | 5 | 80/0/20 |  |
| 394 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nbd2 d6 6.e4 | **e4** | 5.6 % | 2030 | 44/4/52 |  |
| 395 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Bd2 Nbd7 7.e4 | **e4** | 6.4 % | 272 | 45/4/51 |  |
| 396 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Bd2 | **Bd2** | 5.6 % | 1716 | 41/4/55 |  |
| 397 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Be2 d6 6.O-O Nbd7 7.Nbd2 | **Nbd2** | 6.4 % | 573 | 42/3/55 |  |
| 398 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.Bg5 | **Bg5** | 6.3 % | 379 | 46/3/51 |  |
| 399 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.h3 | **h3** | 5.5 % | 3189 | 44/5/51 |  |
| 400 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.c3 | **c3** | 3.9 % | 4617 | 48/4/48 |  |
| 401 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.f3 | **f3** | 3.9 % | 3621 | 52/3/45 |  |
| 402 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bd3 d6 6.h4 | **h4** | 5.5 % | 395 | 47/4/49 |  |
| 403 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.h3 | **h3** | 6.3 % | 616 | 39/4/57 |  |
| 404 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bd3 d6 6.c4 | **c4** | 5.5 % | 394 | 45/3/52 |  |
| 405 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.O-O e5 7.b3 | **b3** | 6.3 % | 671 | 45/3/52 |  |
| 406 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Re1 | **Re1** | 6.3 % | 994 | 49/4/47 |  |
| 407 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e4 d6 6.Nge2 e5 7.h3 | **h3** | 6.3 % | 241 | 59/5/36 |  |
| 408 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.Bd3 Nbd7 7.Bd2 | **Bd2** | 6.3 % | 2129 | 42/3/55 |  |
| 409 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.c3 | **c3** | 4.7 % | 1172 | 50/3/47 |  |
| 410 | 1.Nf3 Nf6 2.Nc3 d5 3.g3 | **g3** | 3.1 % | 7819 | 42/4/54 |  |
| 411 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.O-O Nbd7 7.Nc3 | **Nc3** | 6.2 % | 305 | 47/2/51 |  |
| 412 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e4 d6 6.c4 | **c4** | 5.4 % | 104 | 55/2/43 |  |
| 413 | 1.Nf3 Nf6 2.c4 g6 3.d3 | **d3** | 3.1 % | 1461 | 46/4/50 |  |
| 414 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.Nf3 O-O 7.Ne5 | **Ne5** | 6.2 % | 491 | 47/4/49 |  |
| 415 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.Nc3 | **Nc3** | 3.8 % | 6661 | 47/5/48 |  |
| 416 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.Nc3 | **Nc3** | 5.4 % | 14019 | 45/4/51 |  |
| 417 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bg5 Bg7 5.Qd3 | **Qd3** | 4.6 % | 2076 | 44/3/53 |  |
| 418 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Bg5 Re8 10.O-O-O | **O-O-O** | 8.4 % | 9 | 56/0/44 |  |
| 419 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.e4 | **e4** | 5.3 % | 574 | 41/6/53 |  |
| 420 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.d5 | **d5** | 6.8 % | 5 | 20/0/80 |  |
| 421 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Nc1 | **Nc1** | 6.8 % | 5 | 60/0/40 |  |
| 422 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.a3 | **a3** | 6.8 % | 73 | 27/7/66 |  |
| 423 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Be2 d6 6.O-O Nbd7 7.h3 | **h3** | 6.0 % | 543 | 45/3/52 |  |
| 424 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.Nbd2 Nbd7 7.c4 | **c4** | 6.0 % | 1695 | 38/3/59 |  |
| 425 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nbd2 | **Nbd2** | 3.7 % | 18146 | 47/4/49 |  |
| 426 | 1.d4 Nf6 2.e3 g6 3.Bc4 | **Bc4** | 3.0 % | 18313 | 41/4/55 |  |
| 427 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.Bc4 | **Bc4** | 5.2 % | 4292 | 49/4/47 |  |
| 428 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.e3 O-O 5.Bd3 | **Bd3** | 4.5 % | 602 | 38/3/59 |  |
| 429 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.Nb5 | **Nb5** | 5.2 % | 562 | 55/4/41 |  |
| 430 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.h3 | **h3** | 4.5 % | 3425 | 44/4/52 |  |
| 431 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.O-O c5 7.e4 | **e4** | 6.0 % | 71 | 30/1/69 |  |
| 432 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Bg2 f5 7.Nc3 | **Nc3** | 5.9 % | 8 | 50/13/37 |  |
| 433 | 1.c4 Nf6 2.g3 g6 3.Bg2 Bg7 4.e4 | **e4** | 3.7 % | 2587 | 50/4/46 |  |
| 434 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.Bd2 Nbd7 7.Ne5 | **Ne5** | 5.9 % | 48 | 52/4/44 |  |
| 435 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.g3 | **g3** | 4.4 % | 16936 | 50/4/46 |  |
| 436 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Nge2 Nbd7 7.Bd2 | **Bd2** | 5.9 % | 113 | 46/3/51 |  |
| 437 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.Nbd2 | **Nbd2** | 3.6 % | 18855 | 46/4/50 |  |
| 438 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.b3 | **b3** | 3.6 % | 2172 | 47/5/48 |  |
| 439 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.Ne2 | **Ne2** | 3.6 % | 4236 | 47/4/49 |  |
| 440 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Bc4 | **Bc4** | 5.1 % | 3149 | 52/3/45 |  |
| 441 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.b3 | **b3** | 5.1 % | 13145 | 45/4/51 |  |
| 442 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Nd2 | **Nd2** | 3.6 % | 25457 | 46/4/50 |  |
| 443 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bd3 O-O 5.Nc3 | **Nc3** | 4.3 % | 3228 | 46/3/51 |  |
| 444 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bh4 O-O 7.h3 | **h3** | 5.7 % | 268 | 52/1/47 |  |
| 445 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.b3 | **b3** | 3.6 % | 17223 | 46/5/49 |  |
| 446 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.Qd2 | **Qd2** | 3.5 % | 18353 | 51/4/45 |  |
| 447 | 1.c4 Nf6 2.Nc3 g6 3.e4 d6 4.h3 | **h3** | 3.5 % | 1192 | 48/4/48 |  |
| 448 | 1.d4 Nf6 2.d5 | **d5** | 2.1 % | 403483 | 45/4/51 |  |
| 449 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Nc3 | **Nc3** | 4.9 % | 3064 | 47/4/49 |  |
| 450 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bc4 d5 6.Bb5 | **Bb5** | 4.9 % | 229 | 33/4/63 |  |
| 451 | 1.d4 Nf6 2.Bg5 g6 3.c4 | **c4** | 2.8 % | 3577 | 50/4/46 |  |
| 452 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.h3 | **h3** | 3.5 % | 3969 | 46/4/50 |  |
| 453 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.Qe2 | **Qe2** | 4.9 % | 1566 | 44/3/53 |  |
| 454 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.O-O Nbd7 7.Bd2 | **Bd2** | 5.6 % | 273 | 42/3/55 |  |
| 455 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.dxc5 | **dxc5** | 5.6 % | 36 | 36/8/56 |  |
| 456 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 O-O 5.Bd3 | **Bd3** | 4.2 % | 208 | 44/1/55 |  |
| 457 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.h3 | **h3** | 3.4 % | 17837 | 48/4/48 |  |
| 458 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be3 | **Be3** | 6.2 % | 43 | 33/2/65 |  |
| 459 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.Bd3 Nbd7 7.e4 | **e4** | 5.4 % | 1835 | 48/3/49 |  |
| 460 | 1.Nf3 Nf6 2.Nc3 d5 3.e3 g6 4.g3 | **g3** | 3.4 % | 94 | 37/6/57 |  |
| 461 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.O-O c5 7.b3 | **b3** | 5.4 % | 64 | 41/3/56 |  |
| 462 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.O-O Nbd7 7.a3 | **a3** | 5.4 % | 441 | 35/6/59 |  |
| 463 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.dxe6 | **dxe6** | 6.0 % | 42 | 38/5/57 |  |
| 464 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.cxd5 Re8 10.Qd3 | **Qd3** | 7.4 % | 5 | 0/0/100 |  |
| 465 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.d5 | **d5** | 4.0 % | 24357 | 45/4/51 |  |
| 466 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.d5 | **d5** | 4.0 % | 732 | 37/4/59 |  |
| 467 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.f4 | **f4** | 6.0 % | 8 | 75/0/25 |  |
| 468 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.c3 | **c3** | 4.6 % | 689 | 43/4/53 |  |
| 469 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.e3 O-O 6.h3 | **h3** | 4.6 % | 1913 | 49/4/47 |  |
| 470 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bd3 O-O 5.c3 d6 6.Qc2 Nbd7 7.h4 | **h4** | 5.2 % | 93 | 42/4/54 |  |
| 471 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.d4 Nbd7 7.Bg5 | **Bg5** | 5.2 % | 660 | 49/4/47 |  |
| 472 | 1.Nf3 Nf6 2.Nc3 d5 3.e3 g6 4.h3 | **h3** | 3.3 % | 91 | 34/4/62 |  |
| 473 | 1.c4 Nf6 2.g3 g6 3.Bg2 Bg7 4.Nf3 O-O 5.O-O d6 6.b3 | **b3** | 4.5 % | 556 | 46/4/50 |  |
| 474 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.h3 | **h3** | 4.5 % | 1686 | 47/3/50 |  |
| 475 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.a4 | **a4** | 6.5 % | 4 | 50/0/50 |  |
| 476 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.Rc1 | **Rc1** | 6.5 % | 4 | 50/0/50 |  |
| 477 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.d5 | **d5** | 6.5 % | 4 | 50/0/50 |  |
| 478 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.h3 | **h3** | 3.9 % | 2528 | 51/4/45 |  |
| 479 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.e3 O-O 6.Bb5 | **Bb5** | 4.5 % | 1880 | 41/3/56 |  |
| 480 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.O-O Nbd7 7.Ne4 | **Ne4** | 5.1 % | 422 | 40/5/55 |  |
| 481 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.f4 | **f4** | 4.5 % | 1066 | 49/2/49 |  |
| 482 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.h3 | **h3** | 3.2 % | 22585 | 48/4/48 |  |
| 483 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Qd2 | **Qd2** | 5.7 % | 5 | 20/0/80 |  |
| 484 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.dxe5 | **dxe5** | 5.7 % | 5 | 40/0/60 |  |
| 485 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bd3 d6 6.h3 | **h3** | 4.5 % | 320 | 47/4/49 |  |
| 486 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bd3 O-O 5.c3 d6 6.h4 | **h4** | 4.5 % | 2156 | 47/3/50 |  |
| 487 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.Bb5+ | **Bb5+** | 3.8 % | 1893 | 45/3/52 |  |
| 488 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.Bd2 | **Bd2** | 4.5 % | 11583 | 45/4/51 |  |
| 489 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.Bd3 | **Bd3** | 3.8 % | 699 | 43/5/52 |  |
| 490 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Be3 | **Be3** | 5.7 % | 61 | 49/3/48 |  |
| 491 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.c4 | **c4** | 4.4 % | 656 | 42/3/55 |  |
| 492 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.O-O Nbd7 7.e4 | **e4** | 5.0 % | 246 | 45/3/52 |  |
| 493 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.e3 O-O 6.Qd2 | **Qd2** | 4.4 % | 1828 | 47/3/50 |  |
| 494 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.Bd3 O-O 5.Ne2 | **Ne2** | 3.7 % | 87 | 40/1/59 |  |
| 495 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Nc3 | **Nc3** | 3.7 % | 1137 | 49/4/47 |  |
| 496 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.Qe2 | **Qe2** | 4.4 % | 2508 | 46/4/50 |  |
| 497 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Ne5 | **Ne5** | 3.1 % | 3525 | 40/5/55 |  |
| 498 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Qc2 | **Qc2** | 4.3 % | 1328 | 47/4/49 |  |
| 499 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bg5 Bg7 5.e4 | **e4** | 3.7 % | 1674 | 43/3/54 |  |
| 500 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.e4 | **e4** | 4.3 % | 2485 | 43/4/53 |  |
| 501 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e4 | **e4** | 3.1 % | 3601 | 43/4/53 |  |
| 502 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.Nf3 O-O 7.Be2 | **Be2** | 4.9 % | 389 | 52/3/45 |  |
| 503 | 1.d4 Nf6 2.Nc3 d5 3.Bg5 g6 4.e4 | **e4** | 3.1 % | 513 | 43/4/53 |  |
| 504 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.dxc5 | **dxc5** | 4.9 % | 143 | 48/6/46 |  |
| 505 | 1.c4 Nf6 2.Nc3 g6 3.b3 | **b3** | 2.4 % | 5857 | 45/4/51 |  |
| 506 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.Be2 | **Be2** | 3.0 % | 697 | 48/4/48 |  |
| 507 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nbd2 | **Nbd2** | 4.8 % | 765 | 47/4/49 |  |
| 508 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.Nc3 | **Nc3** | 3.6 % | 869 | 43/5/52 |  |
| 509 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.Nf3 O-O 6.c4 | **c4** | 4.2 % | 291 | 38/4/58 |  |
| 510 | 1.d4 Nf6 2.Nf3 g6 3.e4 | **e4** | 2.4 % | 24466 | 42/4/54 |  |
| 511 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.b3 | **b3** | 3.0 % | 8152 | 45/4/51 |  |
| 512 | 1.Nf3 Nf6 2.g3 g6 3.d4 | **d4** | 2.4 % | 2450 | 49/5/46 |  |
| 513 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.c4 | **c4** | 4.1 % | 10795 | 40/4/56 |  |
| 514 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.c4 | **c4** | 3.5 % | 650 | 41/3/56 |  |
| 515 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bc4 d6 6.h4 | **h4** | 4.1 % | 142 | 54/6/40 |  |
| 516 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.h3 | **h3** | 4.1 % | 1913 | 44/4/52 |  |
| 517 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nbd2 d6 6.c3 Nbd7 7.Qc2 | **Qc2** | 4.7 % | 385 | 43/4/53 |  |
| 518 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c3 O-O 6.Nbd2 Nbd7 7.h3 | **h3** | 4.7 % | 1268 | 45/5/50 |  |
| 519 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.h3 | **h3** | 4.1 % | 1314 | 46/4/50 |  |
| 520 | 1.d4 Nf6 2.Nc3 d5 3.g3 | **g3** | 2.3 % | 112951 | 47/4/49 |  |
| 521 | 1.d4 Nf6 2.Nc3 d5 3.Bg5 g6 4.f3 | **f3** | 2.9 % | 488 | 52/3/45 |  |
| 522 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Qe2 | **Qe2** | 4.1 % | 1882 | 44/4/52 |  |
| 523 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.g3 | **g3** | 3.5 % | 2654 | 40/6/54 |  |
| 524 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Bd3 d6 6.Nbd2 | **Nbd2** | 4.0 % | 2162 | 41/4/55 |  |
| 525 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Nge2 Nbd7 7.b3 | **b3** | 4.6 % | 88 | 40/6/54 |  |
| 526 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.h3 | **h3** | 3.4 % | 2722 | 44/4/52 |  |
| 527 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.c3 O-O 5.Nd2 d6 6.h3 | **h3** | 4.0 % | 1081 | 47/4/49 |  |
| 528 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.b3 | **b3** | 4.6 % | 723 | 49/3/48 |  |
| 529 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.h3 | **h3** | 4.0 % | 428 | 42/4/54 |  |
| 530 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.c3 | **c3** | 2.8 % | 4911 | 49/4/47 |  |
| 531 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bd2 | **Bd2** | 5.7 % | 3 | 33/0/67 |  |
| 532 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nf3 Bg7 5.c4 | **c4** | 3.4 % | 378 | 48/3/49 |  |
| 533 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Bf4 | **Bf4** | 3.9 % | 18713 | 46/4/50 |  |
| 534 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.h3 | **h3** | 3.9 % | 677 | 55/1/44 |  |
| 535 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.h3 | **h3** | 3.9 % | 3213 | 48/4/48 |  |
| 536 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nf3 Bg7 5.g3 | **g3** | 3.4 % | 374 | 49/4/47 |  |
| 537 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.Qf3 | **Qf3** | 3.9 % | 421 | 41/3/56 |  |
| 538 | 1.d4 Nf6 2.e3 g6 3.f3 | **f3** | 2.2 % | 13644 | 43/4/53 |  |
| 539 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.h3 | **h3** | 2.8 % | 641 | 47/4/49 |  |
| 540 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Bg5 f6 9.Bh4 Nc6 10.O-O | **O-O** | 6.1 % | 10 | 70/0/30 |  |
| 541 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.c5 | **c5** | 3.3 % | 4942 | 43/4/53 |  |
| 542 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.Bg5 | **Bg5** | 5.0 % | 241 | 48/3/49 |  |
| 543 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Be2 | **Be2** | 3.3 % | 3996 | 48/4/48 |  |
| 544 | 1.c4 Nf6 2.g3 g6 3.d4 | **d4** | 2.2 % | 1258 | 55/4/41 |  |
| 545 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.Be5 | **Be5** | 3.3 % | 2157 | 44/4/52 |  |
| 546 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.e4 | **e4** | 4.4 % | 430 | 39/3/58 |  |
| 547 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c3 O-O 6.Bc4 | **Bc4** | 3.8 % | 5053 | 48/4/48 |  |
| 548 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.Be2 | **Be2** | 3.3 % | 1624 | 54/3/43 |  |
| 549 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.h4 | **h4** | 3.3 % | 819 | 50/4/46 |  |
| 550 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.b3 | **b3** | 3.3 % | 2497 | 42/4/54 |  |
| 551 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.e3 | **e3** | 3.3 % | 2820 | 47/6/47 |  |
| 552 | 1.d4 Nf6 2.e3 g6 3.b3 | **b3** | 2.2 % | 13285 | 44/4/52 |  |
| 553 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.d5 | **d5** | 3.8 % | 17999 | 45/4/51 |  |
| 554 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Qd3 | **Qd3** | 2.7 % | 1900 | 45/4/51 |  |
| 555 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.c4 | **c4** | 2.7 % | 13881 | 46/4/50 |  |
| 556 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.c3 | **c3** | 2.7 % | 1886 | 46/5/49 |  |
| 557 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.a3 | **a3** | 3.7 % | 92 | 47/7/46 |  |
| 558 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.Be2 Nbd7 7.Bd2 | **Bd2** | 4.3 % | 946 | 44/4/52 |  |
| 559 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.b3 | **b3** | 3.2 % | 2522 | 44/5/51 |  |
| 560 | 1.Nf3 Nf6 2.Nc3 d5 3.e3 g6 4.Ng5 | **Ng5** | 2.6 % | 74 | 42/4/54 |  |
| 561 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.f4 | **f4** | 3.7 % | 638 | 56/2/42 |  |
| 562 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.Qd3 | **Qd3** | 3.2 % | 765 | 37/3/60 |  |
| 563 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.Be3 | **Be3** | 4.2 % | 252 | 46/4/50 |  |
| 564 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.h3 | **h3** | 3.2 % | 1567 | 50/3/47 |  |
| 565 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.Nbd2 Nbd7 7.h3 | **h3** | 4.2 % | 1182 | 42/3/55 |  |
| 566 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.e3 O-O 5.g3 | **g3** | 3.1 % | 423 | 45/2/53 |  |
| 567 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.Qd2 O-O 6.h4 | **h4** | 3.7 % | 209 | 50/3/47 |  |
| 568 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Bd3 | **Bd3** | 3.7 % | 1364 | 45/3/52 |  |
| 569 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c3 O-O 6.Nbd2 Nbd7 7.h4 | **h4** | 4.2 % | 1131 | 45/4/51 |  |
| 570 | 1.d4 Nf6 2.e3 g6 3.g3 | **g3** | 2.1 % | 12841 | 47/4/49 |  |
| 571 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.e3 O-O 6.h4 | **h4** | 3.7 % | 1528 | 53/4/43 |  |
| 572 | 1.d4 Nf6 2.e3 g6 3.Be2 | **Be2** | 2.1 % | 12827 | 46/5/49 |  |
| 573 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e4 d6 6.h3 | **h3** | 3.7 % | 70 | 60/1/39 |  |
| 574 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.Be5 | **Be5** | 3.1 % | 755 | 48/4/48 |  |
| 575 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c3 O-O 6.h3 | **h3** | 3.6 % | 4811 | 46/5/49 |  |
| 576 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.c4 c5 7.Nb3 | **Nb3** | 4.2 % | 85 | 35/5/60 |  |
| 577 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.h3 | **h3** | 3.6 % | 9441 | 42/4/54 |  |
| 578 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.h4 | **h4** | 3.6 % | 9424 | 44/3/53 |  |
| 579 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Qc2 | **Qc2** | 4.1 % | 654 | 48/3/49 |  |
| 580 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.h4 | **h4** | 4.1 % | 7 | 14/0/86 |  |
| 581 | 1.Nf3 Nf6 2.g3 g6 3.d3 | **d3** | 2.1 % | 2122 | 48/4/48 |  |
| 582 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.Nf3 Bg7 5.e3 O-O 6.h4 | **h4** | 3.6 % | 228 | 46/4/50 |  |
| 583 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Be2 d6 6.O-O Nbd7 7.a3 | **a3** | 4.1 % | 369 | 42/5/53 |  |
| 584 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.Bd3 Nbd7 7.Qc2 | **Qc2** | 4.1 % | 1394 | 43/4/53 |  |
| 585 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bc4 d6 6.h3 | **h3** | 3.6 % | 123 | 46/5/49 |  |
| 586 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.h3 | **h3** | 4.6 % | 4 | 75/0/25 |  |
| 587 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Bg5 Re8 10.Rd1 | **Rd1** | 5.6 % | 6 | 17/0/83 |  |
| 588 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.g3 O-O 5.d4 | **d4** | 3.1 % | 419 | 50/3/47 |  |
| 589 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.Bd2 Nbd7 7.h3 | **h3** | 4.1 % | 33 | 27/0/73 |  |
| 590 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.Bd2 Nbd7 7.e4 | **e4** | 4.1 % | 33 | 45/12/43 |  |
| 591 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.O-O Nbd7 7.Qe2 | **Qe2** | 4.1 % | 333 | 44/4/52 |  |
| 592 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.e4 | **e4** | 2.5 % | 12315 | 44/4/52 |  |
| 593 | 1.d4 Nf6 2.Nf3 g6 3.c3 | **c3** | 2.0 % | 20628 | 45/4/51 |  |
| 594 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.Ng5 | **Ng5** | 5.6 % | 5 | 80/0/20 |  |
| 595 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.e4 | **e4** | 3.5 % | 9186 | 44/4/52 |  |
| 596 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nc3 e5 8.b3 | **b3** | 4.5 % | 404 | 35/3/62 |  |
| 597 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.h3 | **h3** | 3.5 % | 9142 | 46/4/50 |  |
| 598 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bc4 | **Bc4** | 2.5 % | 17721 | 46/4/50 |  |
| 599 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Bg5 f6 9.Bh4 Nc6 10.dxe5 | **dxe5** | 5.5 % | 9 | 33/11/56 |  |
| 600 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.dxe6 | **dxe6** | 4.5 % | 6 | 17/0/83 |  |
| 601 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.h4 | **h4** | 2.5 % | 574 | 51/3/46 |  |
| 602 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Nd5 | **Nd5** | 5.0 % | 90 | 59/4/37 |  |
| 603 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bd3 O-O 5.Ne2 | **Ne2** | 3.0 % | 2222 | 45/4/51 |  |
| 604 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.b3 | **b3** | 3.0 % | 4401 | 47/4/49 |  |
| 605 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.e4 | **e4** | 2.5 % | 2871 | 43/4/53 |  |
| 606 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.Bd3 Nbd7 7.b3 | **b3** | 3.9 % | 1338 | 39/3/58 |  |
| 607 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e3 d6 6.Nge2 e5 7.b3 | **b3** | 3.9 % | 385 | 48/3/49 |  |
| 608 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.e5 | **e5** | 3.4 % | 589 | 42/4/54 |  |
| 609 | 1.c4 Nf6 2.g3 g6 3.Bg2 Bg7 4.e3 O-O 5.Nf3 | **Nf3** | 2.9 % | 204 | 48/4/48 |  |
| 610 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Bd3 d6 6.h3 | **h3** | 3.4 % | 1041 | 45/3/52 |  |
| 611 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Bd2 | **Bd2** | 2.9 % | 3518 | 45/4/51 |  |
| 612 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.f3 | **f3** | 3.4 % | 365 | 47/3/50 |  |
| 613 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.Ng3 | **Ng3** | 4.8 % | 3 | 67/0/33 |  |
| 614 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.Nc1 | **Nc1** | 4.8 % | 3 | 33/0/67 |  |
| 615 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.O-O c5 7.Bd2 | **Bd2** | 3.9 % | 46 | 20/7/73 |  |
| 616 | 1.c4 Nf6 2.g3 g6 3.Bg2 Bg7 4.Qb3 | **Qb3** | 2.4 % | 1671 | 48/3/49 |  |
| 617 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.Nb5 Na6 6.Ne5 | **Ne5** | 3.3 % | 388 | 46/4/50 |  |
| 618 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Ne4 | **Ne4** | 3.3 % | 1534 | 47/5/48 |  |
| 619 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.g3 | **g3** | 2.4 % | 11439 | 46/5/49 |  |
| 620 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.g3 | **g3** | 2.8 % | 2242 | 43/5/52 |  |
| 621 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.Ne5 | **Ne5** | 3.3 % | 1057 | 41/4/55 |  |
| 622 | 1.c4 Nf6 2.g3 g6 3.Bg2 Bg7 4.Nf3 O-O 5.O-O d6 6.e3 | **e3** | 3.3 % | 401 | 51/4/45 |  |
| 623 | 1.d4 Nf6 2.Nc3 d5 3.Bg5 g6 4.Bxf6 exf6 5.g3 | **g3** | 2.8 % | 259 | 51/6/43 |  |
| 624 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Bd3 d6 6.e4 | **e4** | 3.3 % | 994 | 43/5/52 |  |
| 625 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.b3 | **b3** | 2.8 % | 3354 | 45/5/50 |  |
| 626 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Bg2 f5 7.Nd2 | **Nd2** | 3.7 % | 5 | 40/0/60 |  |
| 627 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bd2 | **Bd2** | 3.2 % | 294 | 52/3/45 |  |
| 628 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.Bd2 Nbd7 7.h4 | **h4** | 3.7 % | 30 | 57/0/43 |  |
| 629 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.c3 O-O 5.Be2 | **Be2** | 2.8 % | 1674 | 51/3/46 |  |
| 630 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.e4 | **e4** | 3.2 % | 1202 | 49/4/47 |  |
| 631 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.a4 | **a4** | 4.1 % | 3 | 67/0/33 |  |
| 632 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.g4 | **g4** | 3.2 % | 1984 | 41/3/56 |  |
| 633 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.Nf3 O-O 6.c3 | **c3** | 3.2 % | 221 | 42/3/55 |  |
| 634 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.g3 | **g3** | 3.2 % | 8249 | 48/4/48 |  |
| 635 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.Qd2 | **Qd2** | 2.7 % | 653 | 42/2/56 |  |
| 636 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Bd3 d6 6.b3 | **b3** | 3.1 % | 1691 | 41/4/55 |  |
| 637 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Bd2 Nbd7 7.h3 | **h3** | 3.6 % | 152 | 42/2/56 |  |
| 638 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.Nf3 O-O 6.Be2 | **Be2** | 3.1 % | 218 | 44/6/50 |  |
| 639 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bh4 Na6 10.Qd2 | **Qd2** | 4.9 % | 6 | 50/0/50 |  |
| 640 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.c4 | **c4** | 2.7 % | 80 | 43/4/53 |  |
| 641 | 1.d4 Nf6 2.Nc3 d5 3.Bg5 g6 4.Qd3 | **Qd3** | 2.2 % | 375 | 49/3/48 |  |
| 642 | 1.d4 Nf6 2.Nc3 d5 3.Bg5 g6 4.Bxf6 exf6 5.a3 | **a3** | 2.7 % | 247 | 43/4/53 |  |
| 643 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.a3 | **a3** | 3.5 % | 6 | 67/0/33 |  |
| 644 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Be2 | **Be2** | 2.2 % | 15525 | 53/3/44 |  |
| 645 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.a3 | **a3** | 3.1 % | 1904 | 48/4/48 |  |
| 646 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.c4 | **c4** | 3.1 % | 10 | 60/0/40 |  |
| 647 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Ne2 | **Ne2** | 3.1 % | 10 | 40/0/60 |  |
| 648 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e4 d6 6.h3 | **h3** | 3.0 % | 384 | 58/2/40 |  |
| 649 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.f3 | **f3** | 2.6 % | 1294 | 46/3/51 |  |
| 650 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.e4 | **e4** | 2.6 % | 1702 | 38/3/59 |  |
| 651 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.Nb5 Na6 6.Qd3 | **Qd3** | 3.0 % | 353 | 35/3/62 |  |
| 652 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.c3 Nbd7 7.h4 | **h4** | 3.5 % | 1613 | 39/3/58 |  |
| 653 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.d5 | **d5** | 3.0 % | 916 | 45/5/50 |  |
| 654 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e4 c6 9.Be3 | **Be3** | 4.3 % | 46 | 50/2/48 |  |
| 655 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e4 c6 9.h3 | **h3** | 4.3 % | 46 | 78/2/20 |  |
| 656 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Bd3 d6 6.h3 | **h3** | 3.0 % | 1618 | 44/4/52 |  |
| 657 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.b3 | **b3** | 2.6 % | 2148 | 48/4/48 |  |
| 658 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.Qd2 O-O 6.e3 | **e3** | 3.0 % | 170 | 46/5/49 |  |
| 659 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.b3 | **b3** | 3.0 % | 1381 | 42/4/54 |  |
| 660 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.b3 | **b3** | 2.1 % | 3683 | 47/5/48 |  |
| 661 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.e3 O-O 6.Ne5 | **Ne5** | 3.0 % | 1234 | 46/4/50 |  |
| 662 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.O-O e5 8.Ne4 | **Ne4** | 3.8 % | 6 | 83/0/17 |  |
| 663 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.d4 Nbd7 7.e3 | **e3** | 3.3 % | 423 | 48/4/48 |  |
| 664 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.c3 O-O 5.h3 | **h3** | 2.5 % | 1518 | 47/4/49 |  |
| 665 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nbd2 d6 6.Qe2 Nbd7 7.b3 | **b3** | 3.3 % | 91 | 40/1/59 |  |
| 666 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.h3 | **h3** | 3.7 % | 40 | 40/5/55 |  |
| 667 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bg5 Bg7 5.g3 | **g3** | 2.5 % | 1125 | 45/4/51 |  |
| 668 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.c3 Nbd7 7.e4 | **e4** | 3.3 % | 113 | 48/1/51 |  |
| 669 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.b4 | **b4** | 2.1 % | 5674 | 45/4/51 |  |
| 670 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bd3 O-O 5.c3 d6 6.h3 | **h3** | 2.9 % | 1404 | 41/4/55 |  |
| 671 | 1.Nf3 Nf6 2.Nc3 d5 3.e3 g6 4.Qe2 | **Qe2** | 2.1 % | 58 | 31/5/64 |  |
| 672 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.e4 | **e4** | 2.5 % | 2965 | 44/3/53 |  |
| 673 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.Bd2 | **Bd2** | 2.9 % | 1668 | 42/5/53 |  |
| 674 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Bf4 | **Bf4** | 3.3 % | 524 | 48/3/49 |  |
| 675 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.h3 | **h3** | 2.5 % | 9454 | 50/3/47 |  |
| 676 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.Nf3 O-O 6.h4 | **h4** | 2.9 % | 200 | 40/2/58 |  |
| 677 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nbd2 | **Nbd2** | 2.5 % | 3665 | 45/4/51 |  |
| 678 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.h4 | **h4** | 2.5 % | 1954 | 47/3/50 |  |
| 679 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Bd2 Nbd7 7.h4 | **h4** | 3.3 % | 139 | 55/1/44 |  |
| 680 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 O-O 5.h3 | **h3** | 2.5 % | 123 | 46/7/47 |  |
| 681 | 1.c4 Nf6 2.Nc3 g6 3.e4 d6 4.Nge2 | **Nge2** | 2.0 % | 688 | 52/4/44 |  |
| 682 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Ne1 Nd7 10.f4 | **f4** | 4.5 % | 4 | 50/0/50 |  |
| 683 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c3 O-O 6.Nbd2 Nbd7 7.Qb3 | **Qb3** | 3.3 % | 880 | 43/3/54 |  |
| 684 | 1.Nf3 Nf6 2.Nc3 d5 3.e3 g6 4.Nd4 | **Nd4** | 2.0 % | 57 | 32/7/61 |  |
| 685 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.g3 | **g3** | 2.4 % | 2945 | 47/4/49 |  |
| 686 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.c4 | **c4** | 3.2 % | 51 | 49/2/49 |  |
| 687 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.Bg5 | **Bg5** | 4.4 % | 4 | 25/25/50 |  |
| 688 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.a4 | **a4** | 4.4 % | 4 | 75/0/25 |  |
| 689 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.Bb2 | **Bb2** | 4.4 % | 4 | 50/0/50 |  |
| 690 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.Be2 Nbd7 7.b3 | **b3** | 3.2 % | 718 | 52/4/44 |  |
| 691 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.e4 | **e4** | 2.4 % | 2917 | 46/4/50 |  |
| 692 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Bf4 | **Bf4** | 2.4 % | 14669 | 45/4/51 |  |
| 693 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.Qd3 | **Qd3** | 2.4 % | 1575 | 40/4/56 |  |
| 694 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.Nbd2 Nbd7 7.e4 | **e4** | 3.2 % | 903 | 39/3/58 |  |
| 695 | 1.Nf3 Nf6 2.Nc3 d5 3.e3 g6 4.e4 | **e4** | 2.0 % | 56 | 32/4/64 |  |
| 696 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.Nxd5 | **Nxd5** | 4.0 % | 7 | 0/14/86 |  |
| 697 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nbd2 d6 6.c3 Nbd7 7.Ne4 | **Ne4** | 3.2 % | 261 | 42/3/55 |  |
| 698 | 1.d4 Nf6 2.Nc3 d5 3.Bg5 g6 4.Bxf6 exf6 5.Qd2 | **Qd2** | 2.4 % | 221 | 46/4/50 |  |
| 699 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Be2 c5 7.c3 Qb6 8.Qd2 | **Qd2** | 3.6 % | 4 | 50/0/50 |  |
| 700 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Bd2 | **Bd2** | 3.2 % | 311 | 36/3/61 |  |
| 701 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.h4 | **h4** | 2.8 % | 1281 | 46/2/52 |  |
| 702 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.c3 O-O 5.Nd2 d6 6.h4 | **h4** | 2.8 % | 746 | 47/3/50 |  |
| 703 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Be2 | **Be2** | 2.8 % | 657 | 48/4/48 |  |
| 704 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.Nb5 Na6 6.Qd2 | **Qd2** | 2.8 % | 320 | 46/4/50 |  |
| 705 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.Be5 | **Be5** | 2.7 % | 407 | 46/4/50 |  |
| 706 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Be2 d6 6.O-O Nbd7 7.Bd2 | **Bd2** | 3.1 % | 280 | 45/5/50 |  |
| 707 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bc4 d5 6.Nxd5 | **Nxd5** | 2.7 % | 127 | 28/6/66 |  |
| 708 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.g4 | **g4** | 2.7 % | 647 | 49/3/48 |  |
| 709 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nbd2 d6 6.c4 | **c4** | 2.7 % | 978 | 40/5/55 |  |
| 710 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.b3 | **b3** | 3.5 % | 15 | 33/7/60 |  |
| 711 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Bg5 | **Bg5** | 3.5 % | 111 | 59/2/39 |  |
| 712 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.g4 | **g4** | 2.7 % | 464 | 55/2/43 |  |
| 713 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bg5 Bg7 5.h3 | **h3** | 2.3 % | 1040 | 48/4/48 |  |
| 714 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.Nc3 | **Nc3** | 2.7 % | 786 | 47/4/49 |  |
| 715 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Bd3 d6 6.b3 | **b3** | 2.7 % | 816 | 42/3/55 |  |
| 716 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bxf6 | **Bxf6** | 2.3 % | 571 | 46/4/50 |  |
| 717 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.f3 | **f3** | 2.3 % | 549 | 45/3/52 |  |
| 718 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Nge2 Nbd7 7.Ng3 | **Ng3** | 3.0 % | 58 | 50/2/48 |  |
| 719 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Bd3 d6 6.e4 | **e4** | 2.6 % | 1422 | 43/4/53 |  |
| 720 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.O-O c5 7.h3 | **h3** | 3.0 % | 36 | 36/3/61 |  |
| 721 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.g3 | **g3** | 2.3 % | 3350 | 48/3/49 |  |
| 722 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.O-O Nbd7 7.Ng5 | **Ng5** | 3.0 % | 147 | 39/2/59 |  |
| 723 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nc3 e5 8.e4 | **e4** | 3.4 % | 300 | 46/2/52 |  |
| 724 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.b4 | **b4** | 2.6 % | 6809 | 44/4/52 |  |
| 725 | 1.d4 Nf6 2.Bg5 g6 3.e3 Bg7 4.Bd3 O-O 5.h3 | **h3** | 2.2 % | 52 | 46/2/52 |  |
| 726 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Nge2 Nbd7 7.Qc2 | **Qc2** | 3.0 % | 57 | 33/2/65 |  |
| 727 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.h4 | **h4** | 2.6 % | 64 | 42/0/58 |  |
| 728 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.Be2 Nbd7 7.h3 | **h3** | 3.0 % | 661 | 47/4/49 |  |
| 729 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.e5 | **e5** | 2.2 % | 408 | 33/2/65 |  |
| 730 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.c3 | **c3** | 2.2 % | 535 | 45/3/52 |  |
| 731 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.h3 | **h3** | 2.9 % | 5 | 40/0/60 |  |
| 732 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.c3 O-O 5.Nd2 d6 6.Qc2 | **Qc2** | 2.6 % | 695 | 48/2/50 |  |
| 733 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.c4 c5 7.Qb3 | **Qb3** | 2.9 % | 60 | 43/3/54 |  |
| 734 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Nf3 c5 7.d5 e6 8.h3 | **h3** | 3.3 % | 23 | 43/0/57 |  |
| 735 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.h3 | **h3** | 2.6 % | 63 | 51/2/47 |  |
| 736 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.h4 | **h4** | 2.6 % | 818 | 47/4/49 |  |
| 737 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nc3 e5 8.h3 | **h3** | 3.3 % | 291 | 37/4/59 |  |
| 738 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.c3 O-O 5.h4 | **h4** | 2.2 % | 1314 | 49/3/48 |  |
| 739 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.h4 | **h4** | 2.5 % | 2079 | 45/2/53 |  |
| 740 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.b3 | **b3** | 2.5 % | 949 | 51/3/46 |  |
| 741 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Be2 d6 6.h3 | **h3** | 2.5 % | 859 | 49/3/48 |  |
| 742 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.b3 | **b3** | 2.5 % | 805 | 44/5/51 |  |
| 743 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.e3 O-O 5.Qc2 | **Qc2** | 2.2 % | 289 | 48/4/48 |  |
| 744 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Be3 | **Be3** | 2.5 % | 932 | 50/2/48 |  |
| 745 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.h3 | **h3** | 2.1 % | 537 | 51/4/45 |  |
| 746 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.Nf3 O-O 7.Qd2 | **Qd2** | 2.9 % | 227 | 46/2/52 |  |
| 747 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bc4 d5 6.O-O | **O-O** | 2.5 % | 116 | 22/3/75 |  |
| 748 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.Bg5 | **Bg5** | 2.5 % | 1381 | 49/4/47 |  |
| 749 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.b4 | **b4** | 2.1 % | 3155 | 45/4/51 |  |
| 750 | 1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.e3 O-O 5.h4 | **h4** | 2.1 % | 285 | 53/3/44 |  |
| 751 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.Nbd2 Nbd7 7.Ne4 | **Ne4** | 2.8 % | 795 | 40/4/56 |  |
| 752 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.a3 | **a3** | 2.5 % | 6422 | 44/4/52 |  |
| 753 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bh4 O-O 7.Qc2 | **Qc2** | 2.8 % | 132 | 61/2/37 |  |
| 754 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.e3 | **e3** | 2.5 % | 921 | 47/4/49 |  |
| 755 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Re1 | **Re1** | 3.5 % | 129 | 52/2/46 |  |
| 756 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Be2 d6 6.O-O Nbd7 7.Re1 | **Re1** | 2.8 % | 252 | 47/4/49 |  |
| 757 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.O-O e5 8.Bxf6 | **Bxf6** | 3.1 % | 5 | 100/0/0 |  |
| 758 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e3 d6 6.Be2 Nbd7 7.O-O e5 8.c4 | **c4** | 3.1 % | 5 | 40/0/60 |  |
| 759 | 1.Nf3 Nf6 2.g3 g6 3.Bg2 Bg7 4.O-O O-O 5.e4 | **e4** | 2.1 % | 1812 | 46/5/49 |  |
| 760 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.Nb5 Na6 6.c3 | **c3** | 2.4 % | 283 | 41/5/54 |  |
| 761 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Bg5 | **Bg5** | 2.8 % | 405 | 50/3/47 |  |
| 762 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.O-O Nbd7 7.b3 | **b3** | 2.8 % | 136 | 43/4/53 |  |
| 763 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Ne5 | **Ne5** | 2.1 % | 1651 | 36/5/59 |  |
| 764 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Qe2 | **Qe2** | 2.1 % | 2473 | 45/4/51 |  |
| 765 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.d4 Nbd7 7.Bf4 | **Bf4** | 2.8 % | 348 | 43/2/55 |  |
| 766 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.c4 c5 7.b3 | **b3** | 2.7 % | 56 | 38/4/58 |  |
| 767 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.e3 | **e3** | 2.7 % | 434 | 47/4/49 |  |
| 768 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.Nf3 O-O 7.a3 | **a3** | 2.7 % | 217 | 54/4/42 |  |
| 769 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 O-O 6.Be2 | **Be2** | 2.4 % | 881 | 52/3/45 |  |
| 770 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.Bd3 Nbd7 7.h3 | **h3** | 2.7 % | 921 | 45/2/53 |  |
| 771 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bd3 O-O 5.c3 d6 6.Ne2 | **Ne2** | 2.4 % | 1142 | 41/4/55 |  |
| 772 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.c3 O-O 5.Bc4 | **Bc4** | 2.0 % | 1216 | 45/4/51 |  |
| 773 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.Nf3 O-O 7.c3 | **c3** | 2.7 % | 213 | 48/3/49 |  |
| 774 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Bd3 d6 6.Bd2 | **Bd2** | 2.3 % | 1248 | 42/4/54 |  |
| 775 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.Qd2 O-O 6.h3 | **h3** | 2.3 % | 131 | 50/5/45 |  |
| 776 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e4 c6 9.Re1 | **Re1** | 3.3 % | 35 | 63/0/37 |  |
| 777 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.h3 O-O 6.Bh2 | **Bh2** | 2.3 % | 1422 | 51/4/45 |  |
| 778 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c3 O-O 6.h4 | **h4** | 2.3 % | 3021 | 46/3/51 |  |
| 779 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.Bd3 O-O 6.Qe2 | **Qe2** | 2.3 % | 246 | 44/3/53 |  |
| 780 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.c3 Nbd7 7.h3 | **h3** | 2.6 % | 1211 | 39/4/57 |  |
| 781 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.a3 | **a3** | 2.3 % | 338 | 52/3/45 |  |
| 782 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.e4 | **e4** | 2.3 % | 665 | 47/2/51 |  |
| 783 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.Nf3 O-O 7.h3 | **h3** | 2.6 % | 206 | 50/4/46 |  |
| 784 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Qd2 Rb8 9.a3 | **a3** | 3.2 % | 2 | 100/0/0 |  |
| 785 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.O-O Nbd7 7.Ng5 | **Ng5** | 2.6 % | 211 | 43/5/52 |  |
| 786 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.c3 O-O 6.Nbd2 Nbd7 7.Bb5 | **Bb5** | 2.6 % | 691 | 40/4/56 |  |
| 787 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e3 d6 6.Nf3 | **Nf3** | 2.2 % | 512 | 49/4/47 |  |
| 788 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.d5 a5 8.g4 | **g4** | 2.8 % | 12 | 58/0/42 |  |
| 789 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Be2 d6 6.Nbd2 | **Nbd2** | 2.2 % | 737 | 49/4/47 |  |
| 790 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.c3 O-O 5.Nd2 d6 6.Bc4 | **Bc4** | 2.2 % | 582 | 46/4/50 |  |
| 791 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Bd2 Nbd7 7.Ne4 | **Ne4** | 2.5 % | 104 | 44/7/49 |  |
| 792 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e4 d6 6.d5 | **d5** | 2.1 % | 41 | 39/7/54 |  |
| 793 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.e5 | **e5** | 2.1 % | 647 | 45/4/51 |  |
| 794 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Rc1 | **Rc1** | 2.7 % | 2 | 50/0/50 |  |
| 795 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.Nf4 | **Nf4** | 2.7 % | 2 | 0/0/100 |  |
| 796 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 Nc6 7.Nge2 a6 8.h4 | **h4** | 2.7 % | 2 | 50/0/50 |  |
| 797 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.h3 | **h3** | 3.3 % | 3 | 33/0/67 |  |
| 798 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.Nf3 O-O 7.h4 | **h4** | 2.4 % | 192 | 43/1/56 |  |
| 799 | 1.d4 Nf6 2.Nf3 g6 3.Nc3 d5 4.Bf4 Bg7 5.Nb5 Na6 6.Be5 | **Be5** | 2.1 % | 241 | 43/5/52 |  |
| 800 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bc4 d6 6.Bxf6 | **Bxf6** | 2.1 % | 71 | 42/7/51 |  |
| 801 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.Be3 | **Be3** | 2.6 % | 128 | 46/5/49 |  |
| 802 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Nd2 a5 10.f3 | **f3** | 3.2 % | 3 | 100/0/0 |  |
| 803 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b3 | **b3** | 2.9 % | 108 | 45/1/54 |  |
| 804 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bd3 d6 6.e4 | **e4** | 2.0 % | 147 | 44/3/53 |  |
| 805 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e4 Bg7 5.Nf3 O-O 6.Nbd2 | **Nbd2** | 2.0 % | 142 | 41/4/55 |  |
| 806 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Bd3 d6 6.b4 | **b4** | 2.0 % | 1095 | 39/3/58 |  |
| 807 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.Qd2 | **Qd2** | 2.0 % | 303 | 44/3/53 |  |
| 808 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.e3 O-O 5.Bc4 d6 6.a3 | **a3** | 2.0 % | 70 | 51/3/46 |  |
| 809 | 1.d4 Nf6 2.Nf3 g6 3.Bg5 Bg7 4.Nbd2 O-O 5.e4 d6 6.h4 | **h4** | 2.0 % | 39 | 38/0/62 |  |
| 810 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.c4 c5 7.Qc2 | **Qc2** | 2.3 % | 47 | 38/0/62 |  |
| 811 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.c4 c5 7.a3 | **a3** | 2.3 % | 47 | 34/2/64 |  |
| 812 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Nc3 d6 6.d5 | **d5** | 2.0 % | 5228 | 42/4/54 |  |
| 813 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.e3 d6 6.Nge2 e5 7.d3 | **d3** | 2.3 % | 225 | 49/4/47 |  |
| 814 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 dxe5 8.Qc2 | **Qc2** | 2.6 % | 82 | 61/5/34 |  |
| 815 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Nge2 Nbd7 7.h3 | **h3** | 2.2 % | 43 | 35/7/58 |  |
| 816 | 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.Nb5 Na6 5.e3 Bg7 6.Nf3 O-O 7.Qd3 | **Qd3** | 2.2 % | 177 | 42/2/56 |  |
| 817 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.d5 | **d5** | 2.2 % | 218 | 37/5/58 |  |
| 818 | 1.d4 Nf6 2.Bg5 g6 3.Bxf6 exf6 4.e3 Bg7 5.g3 O-O 6.Bg2 f5 7.Nh3 | **Nh3** | 2.2 % | 3 | 33/0/67 |  |
| 819 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Nge2 Nbd7 7.e4 | **e4** | 2.2 % | 42 | 57/0/43 |  |
| 820 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.Bg5 h6 6.Bh4 O-O 7.Qd2 | **Qd2** | 2.2 % | 102 | 52/4/44 |  |
| 821 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.O-O Nbd7 7.a4 | **a4** | 2.2 % | 177 | 41/5/54 |  |
| 822 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.h3 O-O 6.Nf3 e5 7.Be2 | **Be2** | 2.1 % | 128 | 48/6/46 |  |
| 823 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Bd3 O-O 6.O-O Nbd7 7.e4 | **e4** | 2.1 % | 377 | 43/4/53 |  |
| 824 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.b4 | **b4** | 2.1 % | 339 | 45/4/51 |  |
| 825 | 1.d4 Nf6 2.e3 g6 3.Bd3 Bg7 4.f4 O-O 5.Nf3 d6 6.O-O Nbd7 7.h3 | **h3** | 2.1 % | 104 | 46/5/49 |  |
| 826 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.c4 c5 7.h3 | **h3** | 2.1 % | 43 | 49/2/49 |  |
| 827 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Bd2 Nbd7 7.a3 | **a3** | 2.1 % | 89 | 49/3/48 |  |
| 828 | 1.d4 Nf6 2.e3 g6 3.c4 Bg7 4.Nc3 O-O 5.Bd3 d6 6.Nge2 Nbd7 7.f3 | **f3** | 2.1 % | 40 | 45/0/55 |  |
| 829 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.O-O e5 7.Re1 | **Re1** | 2.1 % | 223 | 53/6/41 |  |
| 830 | 1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.d5 | **d5** | 2.1 % | 330 | 42/3/55 |  |
| 831 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.Nbd2 d6 6.c3 Nbd7 7.h3 | **h3** | 2.1 % | 170 | 53/3/44 |  |
| 832 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3 O-O 5.O-O d6 6.c4 Nbd7 7.Nc3 e5 8.Bd2 | **Bd2** | 2.3 % | 206 | 37/2/61 |  |
| 833 | 1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.c4 O-O 5.Be2 d6 6.O-O Nbd7 7.d5 | **d5** | 2.0 % | 184 | 43/3/54 |  |
| 834 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 Ng4 8.Bd2 | **Bd2** | 2.3 % | 2 | 50/0/50 |  |
| 835 | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Bd3 O-O 5.c3 d6 6.Nd2 e5 7.Ngf3 | **Ngf3** | 2.0 % | 28 | 14/0/86 |  |
| 836 | 1.c4 Nf6 2.Nc3 g6 3.g3 Bg7 4.Bg2 O-O 5.Nf3 d6 6.d4 Nbd7 7.b3 | **b3** | 2.0 % | 254 | 44/4/52 |  |
| 837 | 1.d4 Nf6 2.Nf3 g6 3.Bf4 Bg7 4.e3 d6 5.Nbd2 O-O 6.c4 c5 7.Rc1 | **Rc1** | 2.0 % | 41 | 51/2/47 |  |
| 838 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.Qc1 | **Qc1** | 2.2 % | 3 | 67/0/33 |  |
| 839 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.Bf3 | **Bf3** | 2.2 % | 3 | 0/0/100 |  |
| 840 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6 8.Qc2 | **Qc2** | 2.2 % | 3 | 67/0/33 |  |
| 841 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.a4 | **a4** | 2.5 % | 91 | 56/3/41 |  |
| 842 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.a3 | **a3** | 2.4 % | 87 | 48/6/46 |  |
| 843 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Ng5 | **Ng5** | 2.3 % | 83 | 57/8/35 |  |
| 844 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bh4 Na6 10.h3 | **h3** | 2.5 % | 3 | 67/0/33 |  |
| 845 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 a5 8.Bg5 h6 9.Bh4 Na6 10.Qc2 | **Qc2** | 2.5 % | 3 | 0/0/100 |  |
| 846 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.Rb1 | **Rb1** | 2.2 % | 2 | 100/0/0 |  |
| 847 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.Be3 | **Be3** | 2.2 % | 2 | 100/0/0 |  |
| 848 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.b5 | **b5** | 2.2 % | 2 | 50/0/50 |  |
| 849 | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 Nh5 10.Nd2 | **Nd2** | 2.2 % | 2 | 0/0/100 |  |
