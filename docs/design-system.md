# Design system — v0 implementata, non ancora congelata

La v1 si congela dopo l'approvazione del master (G3).

## Organizzazione tecnica proposta

- HTML, CSS e JavaScript senza framework, coerente con il sito esistente.
- Un piccolo script Node senza dipendenze genera `dist/<slug>/index.html` da template condivisi + `landings/<slug>/content.json`. Così il contenuto è nell'HTML (SEO, LCP) e le note interne restano fuori.
- `shared/styles/`: `tokens.css`, `base.css`, `layout.css`, `glass.css`.
- `shared/components/`: header, footer, hero, lead-form, trust-strip, type-grid, comparison, sector-card, offer-card, assistance-strip, faq, final-cta, sticky-bar.
- `shared/logic/`: stato del contesto CTA (famiglia, tipologia, modello, settore, formula, origine), validazione, adapter tracking mock.
- `preview/`: indice interno e catalogo componenti. Preview locale; nessuna pubblicazione.

## Token di partenza

Colori: CLAUDE.md §5.1 (A). Font: `BC Novatica` / `Neue Haas Unica` con fallback di sistema marcato «non conforme» finché manca la licenza. Da valutare dal sito: `--glass`, `--vetro`, `--vetro-blur`, ombre, `--maxw: 1120px`. Da correggere: taglio 42°, contrasto su blu.

## v0 implementata

Token in `shared/styles/tokens.css`; componenti in `shared/components/sections.js`; contenuti comuni in `shared/content.json`; per landing `landings/<slug>/content.json` + `assets/`. Vetro: `.glass-surface` (form, usato) e `.glass-visual` (tipologie); sfera `bolla.webp` come glass object. Breakpoint 1024, 820, 640, 420. Nuova landing: aggiungere la cartella e lanciare il build.

## v0.2 (review G3)

- Header: capsula di vetro fissa, scura sulla hero e chiara sul resto; voci da `shared/content.json` → `nav`; sotto 1180 px diventa menu.
- Vetro: ricetta del sito (`--glass-hi`, `--glass-blur`) per form, card e header; forme liquide `shared/assets/img/glass-ribbon.webp` (classe `.ribbon`) al posto della sfera.
- Hero: 100svh, foto sfocata di fondo, macchina scontornata in primo piano, form a destra; su mobile hero corta, con il form che entra nella prima schermata.
- Sezioni al vivo: settori a mosaico da bordo a bordo, formule in due metà, fascia assistenza piena. Testo delle foto in alto, in basso o a destra (`text_pos`) per non coprire la macchina.
- Footer scuro come nel sito: contatti, voci di pagina, marchi del gruppo.

## v0.3 (review G3, 15/12/2026)

- Vetro liquido: estremità sfumate con maschera (`.ribbon`), una sola forma per sezione chiara, nello spazio vuoto accanto al titolo; nella FAQ esce da dietro la lista; nella CTA finale parte dal bordo superiore (`.ribbon.flush`) tra testo e macchina. Sotto 820 px restano solo quelle della hero.
- Noleggio: niente foto; le due formule affiancate con nome in maiuscoletto, durata in grande e descrizione.
- Header: numero verde come pulsante verde «Numero verde | 800 480110» (token `--call`); sotto 1180 px solo il numero, sotto 420 px solo l'icona.
- Footer: solo colonne (contatti, voci di pagina, gruppo) e riga legale.

## v0.4 (review G3, 15/12/2026)

- Spazi: `--space` sopra e sotto ogni sezione (settori e formule senza spazio sotto perché finiscono al vivo), `--head-gap` 48 px sotto i titoli, `--gap` 24 px in tutte le griglie, `--box-pad` dentro i box.
- Serpente di vetro (PROPOSTA): nastro SVG unico disegnato da `app.js` dietro `main`; le sezioni chiare sono trasparenti e lo lasciano vedere, quelle colorate lo coprono. Lastra sottile di vetro come nella copertina V2: archi ampi, piena nelle curve e di taglio nelle diagonali con riflesso rosso (a torsioni alterne, bianco nelle altre), bordi a filo netti, centro trasparente; un secondo filo di vetro la incrocia a specchio e forma le mandorle. Sostituisce i nastri ritagliati nelle sezioni chiare; nella hero restano quelli della brochure.
- `.glass-tint`: vetro chiaro su fondo rosso o scuro, come la capsula dell'header sopra la hero. Usato per gli indicatori trust e le formule di noleggio.
- Tipologie: griglia 3 colonne con card identiche; la sesta cella è un box rosso con nota e CTA.
- Noleggio: metà rossa più larga (1,3 : 1), formule in due box di vetro.
- CTA finale senza grafiche di fondo.
