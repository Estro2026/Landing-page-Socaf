# Registro asset

Nessun file è `approved`: fonte e diritti vanno confermati. Originali in `Assets/` e `Lavapavimenti/` (fuori da Git). Nessuna foto è scontornata.

| File | Famiglia / uso | Dimensione | Stato / nota |
|---|---|---|---|
| Lavapavimenti/…/lavapavimenti.webp | Lavapavimenti uomo a bordo, ambientata | 1254×1254 | pending; risoluzione bassa per hero full width; modello da confermare |
| macchinari/aspiratori.webp | Aspiratori | 1254×1254 | pending |
| macchinari/idropulitrici.webp | Idropulitrici | 1254×1254 | pending |
| macchinari/spazzatrice copia.webp | — | 1254×1254 | pending; soggetto errato (Q16) |
| macchinari/robot.webp | Robot (fuori dalle sei landing) | 1254×1254 | pending |
| macchinari/altri macchinari.webp | Dettaglio ruota | 1254×1254 | pending |
| Noleggio/noleggio -1, - 2.webp | Sez. 07 noleggio: usata la -1 (fondo chiaro), ritaglio 3:2 → noleggio.webp 1200×800 | 1500×1200 | pending; include un aspiratore |
| Usato garantito/… (2) | Sez. 07 usato | 1500×1200 | pending |
| Detergenti…/… (3) | Lavastoviglie, consumabili | 1943×1200, 1500×1200 | pending; marchio BClean |
| shared/assets/logo/*.svg | Logo ufficiale (colore, bianco, nero) | vettoriale | da handoff cliente |

## Riutilizzabili dalla repo del sito (`references/site-socaf/assets/`)

`bolla.webp` (sfera di vetro con trasparenza, 1100×1062: candidata `glass-object`), `logo/` (Bottoni, Tecno-Clean, BClean), `Bottoni.webp`, `Tecnoclean.webp`, `certificazioni/`, `STATICHE/` (foto Lavapavimenti, Idropulitrici, Spazzatrici da verificare per modello), `icone/`. Diritti e approvazione da confermare.

## Mancanti

- Webfont con licenza: BC Novatica (WOFF2) e Neue Haas Unica.
- Render Liquid Glass tubolari/anelli della brochure e gradienti ufficiali (disponibile solo la sfera `bolla.webp`).
- Foto scontornate di ogni modello (6 lavapavimenti in tabella) e per tipologia (5).
- Immagine hero lavapavimenti ad alta risoluzione, con crop desktop e mobile.
- Foto dei 5 settori della lavapavimenti (con operatori).
- Lavastoviglie e lavatrici/essiccatoi: nessuna foto di macchina in `Assets/`.
- Loghi ufficiali Bottoni e Tecno-Clean (per ora solo dalla repo del sito) e loghi delle certificazioni (nella repo c'è solo il PDF ISO 9001).
- Numero WhatsApp autorizzato, testo privacy.

## Copertura foto dei modelli in tabella (lavapavimenti, verifica sui nomi file)

| Modello del copy | Nella repo del sito |
|---|---|
| Socaf MINI | sì (`STATICHE/…/MINI`, `images/macchine/mini.jpg`) |
| LA 560-67 B | sì |
| LA 511-40 BT | sì (`images/la511-40-bt-01.png`, `-02.jpg`) |
| LA 500-30 | non trovata |
| i-mop XL | non trovata |
| Magna | non trovata |

## Scontorni web (14/12/2026)

`landings/lavapavimenti/assets/`: `mini.webp` (da `STATICHE/Lavapavimenti/Piccole/MINI/SOCAF-35.jpg`), `la560.webp` (da `STATICHE/Lavapavimenti/Uomo a bordo/LA 560-67B/SOCAF-7.jpg`). Solo rimozione dello sfondo, in locale con rembg 2.0.69 (modello isnet-general-use); sulla LA 560 cancellati a mano i residui di scaffale. Stato: `pending` (controllo grafico dei bordi).

## Review G3 (14/12/2026)

- `landings/lavapavimenti/assets/hero-cut.webp`: LA 700-110R scontornata da `STATICHE/Lavapavimenti/Combinate/LA 700-110R/SOCAF-27.jpg` (rembg, solo sfondo). `pending`.
- `shared/assets/img/glass-ribbon.webp`: nastro di vetro ritagliato dalla brochure (pagine esterne, copertina), trasparenza ricavata in locale. Usato solo nella hero. Provvisorio, vedi Q18.
- `bolla.webp` non è più usata.

## Foto prodotto da Basecamp (scaricate il 15/12/2026, su richiesta di Sara)

Fonte: Basecamp SOCAF › MATERIALE › STATICHE › Lavapavimenti. Originali in `Assets/STATICHE/Lavapavimenti (Basecamp)/` (fuori da Git); web in `landings/lavapavimenti/assets/`, ritagliati sul soggetto, lato lungo 900 px, WebP q85, trasparenza conservata.

| File web | Originale Basecamp | Uso | Stato |
|---|---|---|---|
| `imop-xl.webp` (384×848, 23 KB) | i-mop/i-mop-xl.png | Modello i-mop XL | approved (Sara) |
| `tipo-imop.webp` (319×900, 25 KB) | i-mop/i-mop 36.png | Card tipologia i-mop | approved (Sara) |
| `la500.webp` (900×860, 67 KB) | Uomo a terra/LA 430-30 – LA 500-30 .png | Modello LA 500-30 | pending: il file vale per due modelli, confermare che sia la LA 500-30 |
| `magna.webp` (900×799, 69 KB) | Uomo a bordo/fimap_magna-base-e-plus.png | Modello Magna | pending: foto del produttore Fimap, livrea blu; confermare diritti d'uso e se esiste la versione Socaf |

Altre foto nella stessa cartella, non usate: VIP 76 BT, MAXIMA 55 BT PRO, LA 511-40 BT, VIP 105, fimap MMG base, GMG combinata, LA 360-8-C, i-mop XXL.

## Spazzatrici (15/12/2026)

Originali: Basecamp › STATICHE › 01 Macchine › Spazzatrici, scaricati interi in `Assets/STATICHE/Spazzatrici (Basecamp)/` (357 MB, foto fino a 18 MB). Restano in locale e su Basecamp, esclusi da Git (`.gitignore`). La cartella Basecamp HOMEPAGE (Noleggio, macchinari, Usato garantito, Detergenti) contiene le stesse foto già in `Assets/`: non serviva altro. Web in `landings/spazzatrici/assets/`, script in locale (Pillow, rembg isnet-general-use per gli scontorni).

| File web | Origine | Uso | Stato |
| --- | --- | --- | --- |
| `hero.webp` (2200×1466) | Uomo a terra/TK 306/DSC_0284.JPG | Sfondo hero (sfocato via CSS) | pending |
| `hero-cut.webp` (1200×936) | Uomo a bordo/SP 1000.png (già scontornata) | Macchina in hero | pending |
| `tipo-terra.webp` (900×600) | Uomo a terra/TK 706/DSC_0328.JPG | Card Uomo a terra | pending |
| `tipo-bordo.webp` (900×600) | Uomo a bordo/SP 1300/DSCF0415.jpg | Card Uomo a bordo | pending |
| `tipo-stradali.webp` (793×721) | Stradali/ELECTRA 2.0/socaf-electra-02-3.jpeg, scontornata | Card Stradali | pending |
| `tk506.webp` | Uomo a terra/tk-506.png | Modello TK 506 | pending |
| `tk706.webp` | Uomo a terra/TK 706/DSC_0268.JPG, scontornata | Modello TK 706 | pending: controllo bordi |
| `sp1000.webp` | Uomo a bordo/SP 1000.png | Modello SP 1000 | pending |
| `sp1500.webp` | Uomo a bordo/SP 1500 E SP 1500 SA.png | Modello SP 1500 e CTA finale | pending: il file vale per SP 1500 e SP 1500 SA |
| `electra2.webp` (729×416) | Stradali/ELECTRA 2.0/socaf-electra-02-5.jpeg, scontornata, buchi interni chiusi | Modello Electra 2.0 | pending: originale piccolo (900 px), livrea Tenax (Q23) |
| `settore-logistica.webp` | Uomo a terra/TK 306/DSCF0165.jpg | Settore Logistica e magazzini | pending |
| `settore-industria.webp` | Uomo a bordo/SP 1300/DSCF0453.jpg | Settore Industria | pending |
| `settore-piazzali.webp` | Uomo a terra/TK 706/DSC_0329.JPG | Settore Piazzali e parcheggi | pending |
| `noleggio.webp` | Uomo a bordo/SP 1300/DSCF0369.jpg | Card Noleggio | pending |
| `usato.webp` | Uomo a terra/TK 706/DSC_0264.JPG | Card Usato garantito | pending |

Non usate: MC 250 (Kärcher), MAXWIND, ELECTRA 1.0, M10, MACRO M40/M60, PB 115-200, SW 3000, altre foto SP 1300 e TK 306. Nessuna foto ambientata delle stradali Socaf in uso.

## Idropulitrici (15/12/2026)

Originali: Basecamp › STATICHE › 01 Macchine › Idropulitrici, scaricati interi in `Assets/STATICHE/Idropulitrici (Basecamp)/` (213 MB: scontorni PNG per tipologia, foto AF K 120-11 e AF K 200-15). Esclusi da Git (`.gitignore`). Web in `landings/idropulitrici/assets/`.

| File web | Fonte | Uso | Stato |
|---|---|---|---|
| hero | AF K 200-15/DSCF0267.jpg (sfondo) | Hero | pending |
| hero-cut | Ad acqua calda/idropulitrice-srl-super-200, 201, 250.png | Macchina della hero | pending |
| tipo-fredda / tipo-calda | af-pro-150-9.png / TL 150 TS PLUS/tl-150-ts-plus-2-edited.png | Macro-card | pending |
| tipo-alte / tipo-autonome / tipo-fissi | af-ind-200-30-250-21-350-18.png / idropulitrice-hc-pro-13.png / psl-200.png | Card tipologie | pending |
| afk-120 | AF K 120-11/DSCF0018.jpg, scontornata (rembg) | Modello AF K 120-11 | pending |
| af-inox-200 | idropulitrice-af-inox-200-15.png | Modello e CTA finale | pending |
| srl150 / spl200 / hc-pro-10 | srl-150-170-200-201.png / idropulitrice-spl-200.png / hc pro 10.png (310 px, il più piccolo) | Modelli: immagini di famiglia, vedi Q27 | pending |
| settore-officine | AF K 120-11/DSCF0337.jpg, 3:2 intera | Settore officine | pending |
| settore-industria | Assets/macchinari/idropulitrici.webp (cartella HOMEPAGE) | Settore industria e alimentare | pending |
| noleggio / usato | Assets/Noleggio/noleggio -1.webp / AF K 200-15/DSCF0043.jpg | Formule | pending |

Per Autolavaggi, Edilizia e Agricoltura non ci sono foto ambientate di settore: card rosse e glass senza foto, nessuna immagine generata.
| shared/assets/img/liquid/riflessi-01, -03, -04.webp | Grafica Liquid, raccordo tra sezioni chiare (tutte le landing) | 1000×1003, 900×1108, 900×1125 (ridotti e ritagliati dai trasparenti 1254–1724 px, WebP q74, 110–222 KB) | fornita da Sara il 17/12/2026 (Trasparenti.zip); originali in Originali/ e Trasparenti/, fuori da Git; Riflessi 02 non usato |
| shared/assets/img/liquid/onda-800.webp, onda-1600.webp | Grafica Liquid a tutta larghezza (tutte le landing) | 800×556, 1600×1112 (Riflessi 03 trasparente ritagliato in verticale, WebP q72, 85 e 239 KB) | fornita da Sara il 17/12/2026; sostituisce riflessi-01/03/04 |
| shared/assets/img/liquid/onda.webp, arco.webp | Grafica Liquid (tutte le landing) | 1122×760 (Riflessi 03, ritaglio verticale), 720×1254 (Riflessi 01, ritaglio orizzontale); WebP q82, 159 e 243 KB, risoluzione originale | fornita da Sara il 17/12/2026; sostituisce onda-800/1600 (ingrandita) |
| shared/assets/img/liquid/onda.webp | Grafica Liquid (tutte le landing) | 1122×890 (Riflessi 03, righe 340–1230 del trasparente, nessun pixel sui bordi alto/basso); WebP q82, 170 KB; mostrata al massimo a 785 px | fornita da Sara il 17/12/2026; arco.webp rimosso |
| shared/assets/img/liquid/arco.webp | Grafica Liquid, scie tra due elementi (spazzatrici) | 736×1254 (Riflessi 01, ritaglio orizzontale senza bordo destro); WebP q82 | fornita da Sara il 17/12/2026 |
| landings/lavapavimenti/assets/{hero-foto, tipologia-*, modello-*, settore-*-foto, offerta-noleggio, offerta-usato, chiusura-la511}.webp | Lavapavimenti, tutte le sezioni | WebP q80, max 1000–2000 px; da Lavapavimenti/Assetslavapavimenti (WebP piena risoluzione) | Sara 17/12/2026; mappa: da approvare (Marvel), Q36 |

### Foto dalle mappe Drive del 21/12/2026

Scaricate da Drive (cartelle della «Distinta operativa per Sara») e convertite in WebP q82, senza ingrandimenti. Originali solo su Drive.

| File web | File Drive | Uso | Stato |
|---|---|---|---|
| spazzatrici/assets/noleggio-sp1300 (1200×960) | 02_NOLEGGIO_SP1300_DA_APPROVARE.webp | Noleggio | pending (Q39) |
| spazzatrici/assets/tipologia-uomo-a-terra-tk506 (1000×800) | 03_TIPOLOGIA_E_MODELLO_TK506_OK.webp | Tipologia Uomo a terra | pending (Q39) |
| spazzatrici/assets/tipologia-uomo-a-bordo-sp1500 (1000×800) | 04_TIPOLOGIA_MODELLO_CHIUSURA_SP1500_OK.webp | Tipologia Uomo a bordo | pending (Q39) |
| spazzatrici/assets/tipologia-stradali-electra (1000×799) | 05_TIPOLOGIA_STRADALI_ELECTRA_OK.webp | Tipologia Stradali | pending (Q39) |
| idropulitrici/assets/noleggio-srl-super-200 (1200×960) | 02_NOLEGGIO_SRL_SUPER200_DA_APPROVARE.webp | Noleggio | pending (Q39) |
| idropulitrici/assets/tipologia-acqua-fredda / -acqua-calda (1400×552) | 03_TIPOLOGIA_ACQUA_FREDDA / 04_TIPOLOGIA_ACQUA_CALDA _DA_APPROVARE.webp | Confronto acqua fredda / calda | pending (Q39) |
| idropulitrici/assets/tipologia-alte-prestazioni (1000×800) | 05_TIPOLOGIA_ALTE_PRESTAZIONI_DA_APPROVARE.webp | Tipologia Alte prestazioni | pending (Q39) |
| idropulitrici/assets/tipologia-autonome / -impianti-fissi (1400×552) | 06_TIPOLOGIA_AUTONOME / 07_TIPOLOGIA_IMPIANTI_FISSI _DA_APPROVARE.webp | Tipologie Autonome, Impianti fissi | pending (Q39) |
| lavapavimenti/assets/offerta-usato-restauro (1600×542) | 17_USATO_GARANTITO_RESTAURO_v02.webp | Usato garantito | pending (Q39) |
| lavapavimenti/assets/modello-la851-110-b (1000×800) | LA851-110-B_LANDING_ARMONIZZATA_v01.webp | Card LA 851-110 B | pending (Q36, Q39) |

Non più usati in pagina (file lasciati in cartella): spazzatrici tipo-terra, tipo-bordo, tipo-stradali, noleggio; idropulitrici tipo-fredda, tipo-calda, tipo-alte, tipo-autonome, tipo-fissi, noleggio; lavapavimenti offerta-usato, hero-foto, chiusura-la511.
| lavapavimenti/assets/la511-chiusura (968×1000, RGBA) | scontornato LA 511-40 BT fornito da Sara in chat il 21/12/2026 (originale 1936×2000) | CTA finale | approved (Sara) |
| spazzatrici/assets/sp1500-chiusura (1310×1106, RGBA) | scontornato SP 1500 fornito da Sara in chat il 21/12/2026 | CTA finale | approved (Sara) |
| lavapavimenti/assets/la511-hero (939×895, RGBA) | la511-chiusura senza margine trasparente | Hero | approved (Sara) |
| idropulitrici/assets/{af-inox-200,spl200,srl-super-200,hot-modus,psl-200,hc-pro-13}-amb (1000×800) | foto ambientate da Drive (link di Sara del 21/12/2026), originali 2000×1600 | Card modelli | approved (Sara) |
| idropulitrici/assets/settore-{officine,industria}-amb (1500×1000) | foto da Drive (link di Sara del 21/12/2026), originali 1536×1024 | Settori | approved (Sara) |
| spazzatrici/assets/{tk506,sp1000,sw3000,pb115,pb200}-amb (1000×800) e sp1500-amb (1000×800, originale 1402×1122) | foto ambientate da Drive (link di Sara del 21/12/2026) | Card modelli | approved (Sara) |
| spazzatrici/assets/settore-{logistica,industria,piazzali}-amb (1500×1000) | foto da Drive (link di Sara del 21/12/2026), originali 1536×1024 | Settori | approved (Sara) |

Non più usati in pagina dopo il 21/12 (file lasciati in cartella): hero-cut (lavapavimenti); scontornati dei modelli idropulitrici (spl200, srl-super-200, hot-modus, psl-200, hc-pro-13; af-inox-200 resta nella CTA finale) e spazzatrici (tk506, sp1000, sp1500, sw3000, pb115, pb200); settore-officine, settore-industria (idropulitrici); settore-industria, settore-logistica, settore-piazzali (spazzatrici).
| spazzatrici/assets/settore-comuni-electra (1403×1121) | foto Drive «Electra stradale — proposta di abbinamento» (link di Sara del 21/12/2026); macchina con marchio TENAX International, Electra 2.0 evos+, tenaxinternational.com | Settori, Comuni e multiservizi | approved (Sara), marchio terzo da confermare |
| idropulitrici/assets/psl-200-amb2 (1000×800) | foto allegata da Sara in chat il 22/12/2026, originale 2000×1600, «corretto l'appoggio sul piano»; sostituisce psl-200-amb | Modelli, PSL 200-15 / 200-21 | approved (Sara) |
| idropulitrici/assets/settore-{autolavaggi,edilizia,agricoltura}-amb (1500×1000) | foto allegate da Sara in chat il 22/12/2026, originali 1536×1024 | Settori | approved (Sara) |
| lavapavimenti/assets/settore-{facility,retail}-amb (1500×1000) | foto allegate da Sara in chat il 22/12/2026, originali 1536×1024 | Settori, Imprese di pulizia e facility; Retail e GDO | approved (Sara) |

| spazzatrici/assets/pb115-amb2, pb200-amb2 (1000×800) | foto allegate da Sara in chat il 22/12/2026, originali 2000×1600, «prospettiva rivista» | Modelli, PB 115 e PB 200 | approved (Sara) |
| spazzatrici/assets/noleggio-sp1300-officina (1200×960) | foto allegata da Sara in chat il 22/12/2026, originale 2000×1600; scelta tra Officina e Magazzino logistico | Noleggio | approved (Sara) |
| idropulitrici/assets/tipologia-acqua-fredda2 (1400×552) | foto allegata da Sara in chat il 22/12/2026, originale 1997×787, inclinazione e postura corrette | Confronto acqua fredda / calda | approved (Sara) |

Non più usati in pagina dopo il 22/12 (file lasciati in cartella): idropulitrici/assets/psl-200-amb, tipologia-acqua-fredda; spazzatrici/assets/pb115-amb, pb200-amb, noleggio-sp1300.
