# Audit della Visual Identity (G0, 14/12/2026)

Fonti: VI (31 pp.), Brochure Industria V2 (2 tavole), sito di riferimento (home `cliente/wireframes/16-home.html`, wireframe non approvato come mockup), handoff brand locale, `Assets/`.
Stati: **A** approvato (VI) · **D** da adattare · **M** mancante.

## 1. Linguaggio osservato nella brochure (priorità creativa)

- **Composizione:** colonne verticali nette. Interne: pila di 5 foto macchina affiancata a una colonna colore, ripetuta per famiglia, alternando blu e rosso. Esterne: blu pieno → bianco (servizi), bianco con vetro (contatti, copertina), rosso pieno → bianco (chi siamo).
- **Gradienti:** colore saturo su un lato o in basso che dissolve nel bianco; non è mai un riempimento piatto uniforme.
- **Vetro:** grandi forme tubolari e anelli trasparenti, riflessi rosso/azzurro sui bordi, escono dal margine e attraversano due pannelli. È un oggetto 3D renderizzato, non un pannello sfocato.
- **Gerarchia:** titoli Novatica Bold molto grandi in Jet Black, interlinea stretta; occhiello piccolo colorato preceduto da un trattino inclinato; testo minimo; numeri grandi in riga.
- **Liste e separatori:** righe sottili orizzontali, bullet ad anello / mezzaluna di vetro.
- **Iconografia:** pieno e volumetrico (fabbrica blu a due toni), poche icone; controlli a pillola «gel» (globo, socaf.it).
- **Fotografia:** stesso capannone chiaro, pavimento riflettente, luce fredda, macchina intera a tre quarti, centrata: il rosso del prodotto è l'accento.
- **Contrasto istituzionale:** il rosso pieno regge testo bianco, numeri e griglia a due colonne.
- **Da non trasporre:** titoli verticali, QR, «Made in Italy», elenco sedi, numeri, formato pieghevole.

## 2. Elementi del manuale

Logo con payoff, area di rispetto ½X, taglio a 42° (pp. 4–7) · The Slice, triangolo d'angolo e fasci di righe diagonali (pp. 3, 8, 19, 29) · contorni concentrici a rettangolo arrotondato (pp. 10, 14) · gradienti Blue Frost, Red Burst, Fluid Energy (p. 13) · sfondi a righe, griglia, onde, vetro (p. 21) · sfere, pillole, pulsanti gel (p. 22) · human style in divisa rossa (p. 23) · advertising: macchina scontornata, titolo forte, CTA a pillola (p. 28).

## 3. Confronto e stato

| Elemento | Fonte | Valore effettivo | Sito | Stato | Soluzione proposta |
|---|---|---|---|---|---|
| Palette | VI pp. 11–12 | 10 colori (CLAUDE.md §5.1) | token coincidono | A | Riusare; aggiungere `--soft-red`, `--electric-blue` come token espliciti |
| Gradienti | VI p. 13 | solo immagini, nessun parametro | CSS propri | M | Chiedere i file; altrimenti ricostruzione CSS marcata PROPOSTA |
| Font primario | VI p. 15 | BC Novatica Bold/Regular | 5 pesi .otf | **M** | I file tondi contengono la dicitura «TEST version» (Briefcase Type): serve licenza web e WOFF2 |
| Font secondario | VI p. 16 | Neue Haas Unica | solo `local()`: di fatto si vede il fallback | M | Acquisire webfont autorizzato |
| Logo | VI pp. 4–7 | SVG colore, bianco, nero | SVG bianco | A | Copiati in `shared/assets/logo/` |
| Taglio The Slice | VI p. 8 | **42°** | `--slice: 48deg` | D | Usare 42° (riferito all'asse corretto) |
| Liquid Glass | brochure | oggetti 3D + pillole | pannelli sfocati (`--vetro`, blur 34px) | D / M | Token sito riusabili per `glass-surface`; per `glass-object` c'è `bolla.webp`; le forme tubolari mancano |
| Radius | sito | 8 / 14 / 22 / 40 / pillola | — | D | Proporre scala ridotta sul master |
| CTA telefono e WhatsApp | sito | verde | verde fuori palette | D | Da decidere: verde funzionale o rosso/blu di marca |
| Fotografia | brochure | capannone chiaro, macchina intera | stesso stile | D | Verificare modello reale raffigurato |
| Icone settori | handoff, sito | set webp rosso/azzurro | in uso | D | Riutilizzabili; verificare SVG originali |

## 4. Contrasto (calcolato, WCAG)

| Coppia | Rapporto | Testo normale |
|---|---|---|
| Bianco su Socaf Red | 4,85 | sì |
| Bianco su Socaf Blue | 4,00 | **no** (solo testo grande) |
| Bianco su Soft Red | 3,72 | no |
| Bianco su Crystal Blue | 2,11 | no |
| Bianco su Electric Blue / Deep Red | 7,11 / 7,98 | sì |
| Steel Gray su bianco / su Liquid Gray | 6,01 / 4,34 | sì / **no** |
| Jet Black su bianco | 17,23 | sì |

Per pulsanti e testi piccoli bianchi su blu usare Electric Blue (o una tonalità scura approvata).
