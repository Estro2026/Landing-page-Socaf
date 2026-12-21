# Decisioni

| Data | Decisione | Stato |
|---|---|---|
| 14/12/2026 | Progetto separato dal sito; repo del sito usata in sola lettura | APPROVATO (istruzione di Sara) |
| 14/12/2026 | Font, documenti interni e originali fuori da Git | APPROVATO (CLAUDE.md §3) |
| 14/12/2026 | Stack statico con generatore Node (design-system.md) | PROPOSTA |
| 14/12/2026 | La repository resta pubblica e si fa il push, pur con CLAUDE.md e audit visibili (deroga a CLAUDE.md §3) | APPROVATO (Sara) |
| 15/12/2026 | La repository diventa privata (cambiata da Sara su GitHub) e contiene anche i materiali del cliente: Assets, brief e copy Word, PDF VI. Restano fuori font e copia del sito | APPROVATO (Sara) |
| 15/12/2026 | Font BC Novatica (shared/assets/fonts) inclusi nel repository privato. Se in futuro la preview viene pubblicata, verificare la licenza web prima | APPROVATO (Sara) |
| 15/12/2026 | Anteprima su GitHub Pages dal branch gh-pages, che contiene solo la pagina costruita (tools/make-pages.py): niente documenti, materiali né font (fallback di sistema), noindex e robots. Pages non deve servire il branch principale, che contiene i materiali del cliente | APPROVATO (Sara) |
| 14/12/2026 | Numero di contatto: quello dei brief (800 480110) | APPROVATO (Sara) |
| 14/12/2026 | Piano G1, stack statico con generatore Node, scontorni dalle foto reali | APPROVATO (Sara) |
| 14/12/2026 | Review G3: header fisso con voci di sezione, header e footer come nel sito, hero a tutta viewport, sezioni al vivo, vetro della brochure al posto della bolla | APPROVATO (Sara) |
| 15/12/2026 | Pulsante numero verde verde (#15803d) come nel mockup del sito, fuori palette VI | APPROVATO (Sara) |
| 15/12/2026 | Footer senza logo e senza CTA | APPROVATO (Sara) |
| 15/12/2026 | GitHub Pages pubblica dal branch principale chore/bootstrap (root): ogni landing ha la sua cartella anteprima/<slug>/, i branch delle landing restano separati | APPROVATO (Sara) |
| 17/12/2026 | Struttura definitiva delle landing = test lavapavimenti-test-noleggio (ordine e toni come predefiniti in tools/build.js) | APPROVATO (Sara) |
| 17/12/2026 | Grafica Liquid (Riflessi) come raccordo nello sfondo tra le sezioni chiare; posizioni e dimensioni da validare | APPROVATO (Sara) il concetto, posizioni PROPOSTA |
- 17/12/2026 · Spazzatrici, scia 2 Liquid: dal box rosso «Non sai quale scegliere?» alla card TK 506 (Electra 2.0 troppo distante senza ingrandire la grafica). Fonte: Sara, APPROVATO. Chiude Q34.
| 18/12/2026 | Lavapavimenti, modelli più richiesti | Lista e tipologie dall'Excel «MACCHINE PIU RICHIESTE» (Basecamp): SOCAF I-MOP (Verticali), VIVA (Piccole), LA 511-40 (Uomo a terra), LA 560-67 B, LA 851-110 B, GMG COMBINATA blu originale (Uomo a bordo). Specifiche dalle schede socaf.it lette il 18/12/2026: resa = produttività teorica; GMG larghezza nelle due versioni (100 cm a disco / 85 cm cilindriche); SOCAF I-MOP alimentazione «non indicata» (assente sulla scheda). Foto: SOCAF I-MOP = foto tipologia i-mop (rossa, come su socaf.it), VIVA = foto tipologia piccole, LA 851-110 B e GMG blu = placeholder | Sara |
| 18/12/2026 | Lavapavimenti, GMG COMBINATA | Versione rossa (Sara: «ok rossa»), foto = tipologia-combinate (05_TIPOLOGIA_COMBINATE_GMG), la stessa della card Combinate. Supera la nota «blu originale» della riga precedente | Sara |
| 21/12/2026 | Modelli spazzatrici e idropulitrici | Lista, ordine e tipologie dall'Excel. Spazzatrici: TK 506, SP 1000, SP 1500, SW 3000, PB 115, PB 200 (tolti TK 706 ed Electra 2.0). Idropulitrici: AF INOX 200-15, SPL 200-201 TSI, SRL SUPER 200, HOT MODUS, PSL 200-15 / 200-21, HC PRO 13 L (tolti AF K 120-11, SRL 150 TSI, SPL 200 TSI, HC PRO 10 D). Dati dalle schede socaf.it del 21/12/2026 (docs/qa/testi-card-modelli-spazzatrici-idropulitrici.md); per le voci dell'Excel con due versioni i valori delle due colonne separati da «/». Foto nuove dalle cartelle Basecamp in Assets/STATICHE, confrontate con le foto socaf.it | Sara |
| 21/12/2026 | Lavapavimenti, SOCAF I-MOP | Alimentazione «2 batterie i-power 9, 60–70 min per batteria» dalla tabella i-mop fornita da Sara, riga i-mop XL: la SOCAF I-MOP ha le misure della XL (pista 460 mm, 1.800 m²/h, 4 L soluzione); corrispondenza da confermare (INFERENZA) | Sara |
| 21/12/2026 | Lavapavimenti, SOCAF I-MOP | Alimentazione «1 batteria i-power 20, autonomia 90 min», dato fornito da Sara. Sostituisce la riga del 21/12/2026 che usava i dati della i-mop XL (INFERENZA non confermata). Box rosso tipologie invariato e GMG con resa teorica, confermati da Sara | Sara |
| 21/12/2026 | Foto, tutte le landing | Regola: il prodotto resta scontornato in hero e CTA finale; nelle card modelli di spazzatrici e idropulitrici. Lavapavimenti: hero torna a hero + hero-cut (hero-foto non più usata), CTA finale torna a la511 scontornata. Dalle mappe Drive del 21/12 montati solo noleggio e tipologie (spazzatrici, idropulitrici); le ambientate «armonizzate» per hero e modelli non sono usate. Nuovo: `pos` facoltativo per l'inquadratura delle foto (card tipologia, confronto, noleggio/usato). Dettaglio in docs/qa/foto-drive-2026-12-21.md | Sara |
