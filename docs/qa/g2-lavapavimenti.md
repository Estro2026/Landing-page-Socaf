# QA G2 — lavapavimenti (14/12/2026, preview locale)

Avvio: `node tools/build.js`, poi server `landing-preview` (porta 4173) → `/lavapavimenti/`.

## Verificato
- 1440×900 e 1280×720: form completo di pulsante nella prima schermata.
- 768, 390, 320 px: nessuno scorrimento orizzontale.
- 17 CTA verso il form: contesto e formula secondo BRIEF §7; dati digitati conservati.
- Form vuoto: errori e focus sul primo campo; doppio clic: un solo `Ads_form_submit` (mock).
- FAQ apre/chiude; BC Novatica 400 e 700 caricati; console senza errori.

## Non verificato
Navigazione completa da tastiera e screen reader, audit accessibilità automatico, performance, dispositivo reale, Safari/Firefox, stato di invio fallito (`?fail`), 360 px, sezioni a 768 px una per una. Screenshot non salvati come file.

## Limiti della preview
Mancano le foto di i-mop (tipologia), i-mop XL, LA 500-30, Magna. Due settori senza foto. Scontorni di MINI e LA 560-67 B fatti in locale, da controllare dal grafico. WhatsApp senza link. Privacy senza testo né link. Font di prova.

## Review G3 (14/12/2026)
Verificato: hero 100vh a 1440×900 e 1280×720 con form intero visibile; mobile 390 e tablet 768 con hero a tutta altezza; nessuno scorrimento orizzontale a 1440, 768, 390, 320; menu mobile apre e chiude; 20 pulsanti verso il form con contesto corretto; invio dimostrativo con un solo `Ads_form_submit`; console senza errori.
Non verificato: tastiera e screen reader completi, Safari/Firefox, performance con blur su telefono reale, 360 px.

## Review G3, secondo giro (15/12/2026)
Verificato con screenshot (Edge headless, `docs/qa/g3/`): 1440×900, 1280×720, 390×844. Nessuno scorrimento orizzontale a 1440, 768, 360, 320. 19 pulsanti verso il form con contesto corretto; console senza errori.
Non verificato: Safari e Firefox (maschera sulle forme di vetro), telefono reale.

## Review G3, terzo giro (15/12/2026)
Verificato: card tipologie tutte 411×445 a 1440; padding sezioni uniforme (129,6 px a 1440); nessuno scorrimento orizzontale a 1440, 768, 360, 320; 19 pulsanti verso il form corretti; console pulita. Screenshot in `docs/qa/g3b/`.
Non verificato: fluidità dello scorrimento con il serpente (filtri SVG) su telefono reale, Safari e Firefox.

## Contrasto stati pulsanti (15/12/2026)
`node tools/qa-button-states.mjs 390 844` e `1440 900`: 52 combinazioni pulsante/stato (default, hover, active, focus) per larghezza, nessuna sotto 4.5:1. Non coperti dallo script: link testuali su foto (calcolo dello sfondo non affidabile), verificati a vista.
