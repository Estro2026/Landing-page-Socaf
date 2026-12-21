# Foto dalle mappe Drive — 21/12/2026

Fonti: «00_MAPPA_LANDING_SPAZZATRICI.html» e «00_MAPPA_LANDING_IDROPULITRICI.html» (Distinta operativa per Sara, 21/12/2026), più due file singoli per la lavapavimenti.

Regola di Sara (21/12/2026): il prodotto resta **scontornato**. Quindi dalle mappe ho montato solo noleggio e tipologie; per hero, card modelli, usato, settori e CTA finale di spazzatrici e idropulitrici resta tutto com'era.

## Spazzatrici

| Sezione | Prima | Ora |
|---|---|---|
| Noleggio | noleggio.webp | noleggio-sp1300.webp (02_NOLEGGIO_SP1300) |
| Tipologia Uomo a terra | tipo-terra.webp | tipologia-uomo-a-terra-tk506.webp (03 TK506) |
| Tipologia Uomo a bordo | tipo-bordo.webp | tipologia-uomo-a-bordo-sp1500.webp (04 SP1500) |
| Tipologia Stradali | tipo-stradali.webp, scontornata | tipologia-stradali-electra.webp (05 Electra), foto piena |
| Hero, modelli, usato, settori, CTA finale | — | invariati |

## Idropulitrici

| Sezione | Prima | Ora |
|---|---|---|
| Noleggio | noleggio.webp | noleggio-srl-super-200.webp (02_NOLEGGIO_SRL_SUPER200) |
| Acqua fredda / Acqua calda | tipo-fredda / tipo-calda, scontornate | tipologia-acqua-fredda / -acqua-calda (03, 04), foto piene |
| Alte prestazioni | tipo-alte, scontornata | tipologia-alte-prestazioni (05), foto piena |
| Autonome | tipo-autonome, scontornata | tipologia-autonome (06), foto piena, inquadratura spostata a destra |
| Impianti fissi | tipo-fissi, scontornata | tipologia-impianti-fissi (07), foto piena, inquadratura spostata a sinistra per mostrare l'impianto |
| Hero, modelli, usato, settori, CTA finale | — | invariati |

## Lavapavimenti

| Sezione | Prima | Ora |
|---|---|---|
| Hero | hero-foto.webp (foto incorniciata, dal 17/12) | hero.webp + hero-cut.webp (sfondo + prodotto scontornato, come prima del 17/12) |
| Usato garantito | offerta-usato.webp | offerta-usato-restauro.webp (17_USATO_GARANTITO_RESTAURO_v02) |
| Card LA 851-110 B | placeholder «Foto da fornire» | modello-la851-110-b.webp (LA851-110-B_LANDING_ARMONIZZATA_v01) |
| CTA finale | chiusura-la511.webp (foto incorniciata) | la511.webp (scontornata, come prima del 17/12) |

## Codice condiviso

- Card di confronto (acqua fredda / calda): lo scontorno ora dipende da `cut`, come nelle card tipologia (prima era sempre scontornato).
- Campo facoltativo `pos` per l'inquadratura: card tipologia e confronto (`"pos": "78% 50%"`), noleggio e usato (`"offers.pos": {"rental": "50% 48%"}`).

## Verifiche

- 4 pagine × 6 larghezze (320, 390, 768, 1024, 1280, 1440): nessuna immagine rotta, nessuno scorrimento orizzontale.
- Controllo a vista a 1440 e 390 px: hero e CTA della lavapavimenti, usato, card LA 851, noleggio e tipologie di spazzatrici e idropulitrici.

## Da confermare (Q39)

Molti file hanno nel nome «DA APPROVARE»: le mappe dicono che le foto sono approvate da Gae, ma la conferma Marvel non è registrata. La LA 851-110 B è una foto armonizzata (Q36).

## Correzioni del 21/12 (seconda revisione di Sara)

| Landing | Sezione | Modifica |
|---|---|---|
| Idropulitrici | Usato garantito | usato-centrata.webp: dall'originale DSCF0043.jpg, tolta una striscia a sinistra perché la macchina sia al centro; macchina intera a tutte le larghezze (320–1920 px) |
| Spazzatrici | Usato garantito | usato-centrata.webp: dall'originale DSC_0264.JPG, stesso criterio; macchina intera a tutte le larghezze |
| Spazzatrici, idropulitrici | Noleggio e usato (desktop) | riquadri foto mai sotto 1,9:1 (`offers.minRatio`): sui portatili bassi la sezione è più alta dello schermo di circa 130 px |
| Idropulitrici | Acqua fredda | inquadratura spostata: si vedono viso, mani, lancia e ugello |

## Correzioni del 21/12 (terza revisione di Sara)

**Prefooter (CTA finale), scontornati su Drive:**
- spazzatrici: `15_CHIUSURA_SP1500_SCONTORNATA_ORIGINALE.webp` (900×754) è identico a `sp1500.webp` già in pagina (stessa trasparenza);
- idropulitrici: `08_MODELLO_E_CHIUSURA_AF_INOX_200_ORIGINALE.webp` (685×869) è identico a `af-inox-200.webp`;
- lavapavimenti: c'è solo `18_CHIUSURA_CONTATTI_LA511`, foto ambientata (non scontornata); resta lo scontornato LA 511 per la regola di Sara.

| Landing | Sezione | Inquadratura | Verifica (320–1920 px) |
|---|---|---|---|
| Lavapavimenti | Noleggio | 50% 50%; riquadri desktop ≥ 2,6:1 (`minRatio`) | macchina intera e al centro |
| Lavapavimenti | Usato garantito | 36% 50% | operatore, macchina e logo sul furgone sempre visibili; su mobile si perde il muso del furgone |
| Idropulitrici | Noleggio | 50% 48% | macchina intera e al centro |
| Idropulitrici | Industria e alimentare | 50% 37% | persona, piedi e ruote interi; su mobile leggera sfumatura in basso (stile comune delle foto settore) |

## Prefooter, foto fornite da Sara (21/12)

| Landing | File | Origine | Note |
|---|---|---|---|
| Lavapavimenti | assets/la511-chiusura.webp, 968×1000, trasparente | scontornato LA 511 inviato da Sara (1936×2000) | ridotto a metà: nel prefooter è mostrato a 426×440 px |
| Spazzatrici | assets/sp1500-chiusura.webp, 1310×1106, trasparente | scontornato SP 1500 inviato da Sara | dimensione originale; la card modello SP 1500 resta con sp1500.webp |

Verificato a 1440 e 390 px; 24 controlli senza immagini rotte né overflow.

### Aggiornamento: foto su fondo rosso (21/12)

Sara ha sostituito i due scontornati con foto su fondo rosso pieno: `la511-chiusura-rossa.webp` (1234×1274, fondo #dc011e) e `sp1500-chiusura-rossa.webp` (1366×1152, fondo #de0228). Il gradiente della sezione, nella zona della foto, va da #d40420 a #c10914: per non far vedere il riquadro, la foto ha un alone dello stesso rosso del suo fondo che sfuma nel gradiente (`finalCta.onRed`). Verificato a 1440 e 390 px (riquadro non visibile, titolo non coperto); 24 controlli senza immagini rotte né overflow. Gli scontornati trasparenti la511-chiusura / sp1500-chiusura sono stati rimossi.

Da segnalare: sulla LA 511 su fondo rosso le etichette riportano il payoff in inglese («solutions for cleaning»).

### Ripristino degli scontornati (21/12)

Con le foto su fondo rosso la differenza di colore restava visibile, perché il gradiente della sezione cambia colore punto per punto. Su indicazione di Sara sono tornati gli scontornati trasparenti `la511-chiusura.webp` e `sp1500-chiusura.webp`; i file `-rossa` e il campo `finalCta.onRed` sono stati rimossi. Verificato a 1440 px; 24 controlli senza immagini rotte né overflow.

### Hero lavapavimenti (21/12)

Lo scontornato `hero-cut.webp` (LA 700-110R, ricavato in automatico da `SOCAF-27.jpg`) era tagliato in alto e in basso, con residui di sfondo sotto la macchina; l'originale non è più in locale e nella distinta Drive non c'è uno scontornato per la hero. Su indicazione di Sara la hero usa `la511-chiusura.webp`, lo stesso del prefooter. Verificato a 1440 e 390 px; 24 controlli senza immagini rotte né overflow.
Aggiornamento: la hero usa `la511-hero.webp` (939×895), copia di `la511-chiusura.webp` senza margine trasparente, così la macchina ha la stessa altezza di quella di prima (1440×900: 389 px; 390×844: 202 px).

### Foto ambientate nelle card modelli e nuovi settori (21/12)

Scaricate da Drive le 17 foto indicate da Sara (12 modelli, 5 settori), controllate una per una: ogni foto mostra il modello o l'ambiente indicato (PSL 200 con targhetta leggibile). PB 115 e PB 200 riportano l'etichetta «KÄRCHER Professional» accanto al logo Socaf, come gli scontornati precedenti. Tagli ricostruiti alle misure reali delle card (245×280, 348×280, 426×280): macchine sempre intere. Settori verificati a 1440: il testo resta su parete, scaffali o sfumatura, nessun soggetto coperto. 24 controlli (4 pagine × 6 larghezze) senza immagini rotte né overflow.

### Comuni e multiservizi, foto Electra (21/12)

Foto scaricata da Drive (1403×1121). Mostra una Electra 2.0 evos+ con marchio TENAX International e indirizzo tenaxinternational.com; il logo Socaf non c'è. Testo a sinistra con inquadratura 50% 50%: la macchina è intera a tutte le larghezze (a 1920 resta visibile la fascia 24–76% dell'altezza, che contiene antenna, spazzola e ruote). Su desktop il testo copre il frontale della cabina e la spazzola; su tablet e mobile la foto è sopra il testo. 24 controlli senza immagini rotte né overflow.
