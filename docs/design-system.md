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
