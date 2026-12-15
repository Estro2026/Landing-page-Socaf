# Note dell'orchestratore

- Per tutti: G1 lavapavimenti svolto senza agenti. Piano in `g1-lavapavimenti.md`, in attesa di approvazione.
- 14/12/2026 · Per ui-art-direction: applicare il feedback G3 di Sara (vetro della brochure, header/footer dal sito, hero 100vh, sezioni al vivo) in `shared/styles/sections.css`.
- 14/12/2026 · Per image-curator: nessuna macchina coperta da box; vetri estratti dalla brochure solo come provvisori, chiedere i render originali.
- 14/12/2026 · Per responsive-device: verificare hero 100vh e header fisso a 1440, 1280, 768, 390, 320.
- 14/12/2026 · Per responsive-device: hero mobile accorciata, form visibile nella prima schermata a 390 e 360.
- 15/12/2026 · Per ui-art-direction: il vetro liquido ha le estremità sfumate (mai tagli netti); unica eccezione la CTA finale, dove parte dal bordo superiore.
- 15/12/2026 · Per responsive-device: le forme di vetro nelle sezioni chiare e nella CTA finale sono nascoste sotto 820 px.
- 15/12/2026 · Per ui-art-direction: vetro di fondo unico (serpente) disegnato in SVG dietro le sezioni chiare, visibile anche attraverso card e box di vetro; PROPOSTA da validare, in attesa dei render originali.
- 15/12/2026 · Per precision-layout-qa: spazio verticale unico `--space` per tutte le sezioni, gap `--gap` per tutte le griglie, margine sotto i titoli di sezione 48 px.
- 15/12/2026 · Per frontend-reviewer: WhatsApp gestito da un unico helper (`wa` in sections.js) per form e barra mobile; link reale solo quando `whatsapp` in shared/content.json ha un numero confermato.
- 15/12/2026 · Per ui-art-direction: serpente ridisegnato come tubo di vetro a sezione costante (riferimento: forma a gancio delle pagine interne della brochure V2 e archi lunghi della copertina). Niente più torsioni a larghezza variabile. Resta PROPOSTA finché non arriva un render ufficiale continuo (Q21).
- 15/12/2026 · Per ui-art-direction: serpente rifatto sulla copertina V2: lastra sottile di vetro in archi ampi, piena nelle curve e di taglio nelle diagonali (riflesso rosso a torsioni alterne), bordi a filo netti, secondo filo di vetro a specchio che forma le mandorle. Il tubo della versione precedente è scartato.
- 15/12/2026 · Per ui-art-direction: il serpente ora usa lo stesso nastro della hero (glass-ribbon.webp, ritaglio dalla copertina V2) ripetuto a catena con estremità sfumate, alternato a specchio; i disegni SVG sono scartati. Su mobile opacità .5 per non disturbare i titoli. Il file resta provvisorio (Q18): serve il render originale in alta risoluzione, ora è ingrandito circa 1,6 volte.
- 15/12/2026 · Per ui-art-direction / frontend-reviewer: un solo serpente dalla hero alle FAQ; tolti i due nastri separati della hero. È diviso in fette per sezione (stesse coordinate di pagina) con z-index -1 nel contesto della sezione: sta sopra lo sfondo (anche rosso e scuro) e sotto i contenuti, quindi passa i bordi tra sezioni senza tagli. Termina sfumato nelle FAQ: la CTA finale resta senza grafica come chiesto. Blocchi pieni dentro le sezioni (settori, noleggio) lo coprono come oggetti in primo piano.
- 15/12/2026 · Per ui-art-direction: serpente di vetro eliminato su richiesta di Sara. Il nastro di vetro resta solo nella hero (r-hero, r-hero2). Le sezioni chiare non hanno grafiche di sfondo. Q21 chiusa.
- 15/12/2026 · Per copy-layout-typography: `.one-line` = titolo su una riga da 768 px in su, il corpo si riduce via `app.js` solo se non entra; sotto 768 va a capo (impossibile su una riga a dimensione leggibile). Helper `brand()` tiene «e Tecno-Clean» unito.
- 15/12/2026 · Per content-language / accessibility: privacy link https://socaf.it/privacy-policy/ (nuova scheda, annunciata agli screen reader); footer con testo legale di Sara, Privacy e Cookie Policy e social presi da socaf.it il 15/12/2026.
- 15/12/2026 · Per image-curator: foto prodotti su Basecamp, serve l'accesso di Sara nel browser; mancano i-mop, i-mop XL, LA 500-30, Magna.
