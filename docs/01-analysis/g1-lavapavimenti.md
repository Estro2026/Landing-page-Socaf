# G1 — Piano della lavapavimenti (PROPOSTA, WAITING_FOR_APPROVAL)

Copy, dati e CTA: `landings/lavapavimenti/BRIEF.md`. Qui solo le scelte.

## Ritmo e composizione

| # | Desktop | Mobile | Superficie |
|---|---|---|---|
| Header | logo, 800 480110 | logo, chiama | chiara |
| 01+02 | 7/5: H1 e macchina a sinistra, form a destra; sfera di vetro dietro la macchina | H1, foto ritagliata bassa, form | foto + glass |
| 03 | titolo, 5 prove in riga, 3 loghi | griglia 2 colonne | rosso pieno |
| 04 | 3 + 2 card, macchina che esce dal box | 1 colonna | glass su sfumatura blu |
| 05 | 3×2, specifiche allineate | 1 colonna | bianco |
| 06 | 2 moduli grandi + 3 piccoli | pila, ordine di priorità | foto, glass, un box rosso |
| 07 | noleggio rosso + usato su foto; fascia assistenza | pila, noleggio prima | rosso + glass |
| 08 | accordion, 8 domande | idem | neutro |
| 09 | titolo, CTA bianca, macchina | testo, CTA, macchina | rosso, taglio 42° |
| Sticky | — | Richiedi informazioni · Chiama · WhatsApp | — |

## Componenti

Tutti in `shared/` (elenco in `docs/design-system.md`); in `landings/lavapavimenti/content.json` solo testi, modelli, settori, FAQ e percorsi immagine. Contesto CTA secondo BRIEF §7, visibile come riepilogo rimovibile sopra il form.

## Foto

Priorità alle foto reali della repo del sito. `Assets/…/lavapavimenti.webp` resta di riserva (origine da confermare).

| Uso | Disponibile | Manca |
|---|---|---|
| Modelli | MINI, LA 560-67 B (foto con sfondo); LA 511-40 BT (scontornata) | LA 500-30, i-mop XL, Magna |
| Tipologie | Piccole (MINI, LA 360-8B), Uomo a terra (LA 410-15B), Uomo a bordo (LA 560/660/1300), Combinate (LA 700-110R) | i-mop |
| Hero / finale | LA 1300-280R, LA 660-110B in magazzino | versione scontornata |
| Settori | magazzino per industria e logistica | facility, HORECA, retail con operatore |

La cartella del sito si chiama «LA 510-40BT», il copy «LA 511-40 BT»: da confermare prima di usare quelle foto.

## Font

BC Novatica Regular e Bold copiati in `shared/assets/fonts/` (fuori da Git). Sono «TEST version»: solo preview locale. Neue Haas Unica non è nel sito (usa il font installato sul computer): fallback di sistema.

## Da decidere

1. Approvazione di questo piano e dello stack statico con generatore Node.
2. Scontorni: li preparo io dalle foto reali (solo rimozione sfondo) o li fa il grafico.
3. Foto per LA 500-30, i-mop XL, Magna: in preview riquadro neutro dichiarato.
