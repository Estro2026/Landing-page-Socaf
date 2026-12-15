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
