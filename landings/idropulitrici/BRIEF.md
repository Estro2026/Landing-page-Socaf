# SOCAF — Landing Idropulitrici | BRIEF operativo

**Stato:** brief ricevuto; declinazione G4 subordinata all'approvazione del master Lavapavimenti (G3).  
**Destinazione:** `landings/idropulitrici/BRIEF.md`  
**Regole globali:** `../../CLAUDE.md`  
**Master:** `../lavapavimenti/BRIEF.md` e implementazione/design system approvati.  
**Fonte copy:** Lucia, `SOCAF-landing-Idropulitrici.docx`, 4 pagine.

## 0. Mandato operativo per Claude Code

Leggi il CLAUDE.md globale, il BRIEF Lavapavimenti e la documentazione del master approvato. Questo file autorizza la preparazione della declinazione specifica, non il deploy o la modifica autonoma del master. Procedi con G4 soltanto dopo G3; se manca l'approvazione, prepara analisi e inventario e segnala la dipendenza.

- Lavora esclusivamente su Idropulitrici nella repository unica SOCAF Landing Pages. Branch suggerito `feat/idropulitrici`; verifica remote, stato Git e cambiamenti altrui. Nessuna nuova repository, nessun cambio stack non concordato.
- Riusa componenti, token, griglia, varianti, logica form e tracking. Non clonare CSS/JS della landing master; separa configurazione locale e comportamento condiviso. Ogni modifica shared richiede motivazione, revisione e regressione sul master e sulle landing esistenti.
- Il DOCX è la fonte del copy; le indicazioni UX/UI qui aggiunte sono proposte operative interne, non testi pubblicabili. Mantieni le nove sezioni e registra ogni divergenza, senza correggere o integrare autonomamente il copy.
- Prima di implementare restituisci un diff rispetto al master (componenti, layout, contenuti, asset, CTA, questioni aperte); sottoponi le varianti alla revisione prevista dal workflow. Nessun deploy o pubblicazione senza approvazione.

## 1. Campagna, target e obiettivi

Testi della landing per la PMax 2 (gruppo Idropulitrici) e la Search Idropulitrici. Seguono la struttura della landing lavapavimenti. Fonti: brief di Elisabetta, pagine socaf.it/idropulitrici e schede prodotto.

- Priorità 1 nel brief strategico. Target: Officine e autofficine, autolavaggi e flotte, industria e alimentare, edilizia, agricoltura e zootecnia.
- Pain point: Sporco ostinato (grasso, olio, fango), uso intensivo e rischio di guasto o scelta di una macchina poco robusta.
- UVP dal brief strategico: Idropulitrici professionali ad acqua fredda o calda, scelte in base al lavoro da fare, con assistenza e ricambi.
- Lead B2B qualificati; il visitatore cerca una macchina precisa e vuole orientarsi rapidamente tra tipologie, modelli e formule. Conversione primaria `Ads_form_submit` dopo esito positivo reale, secondarie split commerciale, telefono, WhatsApp e qualità lead. Tracciamento del noleggio distinto. Nessun KPI specifico di campagna confermato.

### Keyword (fonte Lucia, p. 1)

Dal brief di Elisabetta.

Keyword (proposta): idropulitrice professionale, idropulitrice industriale, idropulitrice acqua calda, idropulitrice trifase.

Keyword usato e noleggio (validate): idropulitrice usata, noleggio idropulitrice.

Negative: domestica, Lidl, Kärcher K2/K5 hobby, ricambi.

Keyword e negative sono indicazioni ADV interne, non copy pubblicabile. Non creare landing aggiuntive o inserire keyword in modo forzato.

## 2. Fonti e asset

| Fonte | Uso |
| --- | --- |
| `../../CLAUDE.md` | Regole globali, workflow, architettura, VI e interazioni |
| `../lavapavimenti/BRIEF.md` + master implementato | Layout, componenti e pattern validati |
| `SOCAF-landing-Idropulitrici.docx` | Copy, keyword, modelli e FAQ specifici |
| `SOCAF-brief-strategico-landing.docx` | Strategia comune, target, KPI e priorità |
| `SOCAF •• VISUAL IDENTITY.pdf` | Logo, palette, font e linguaggio ufficiali |
| `brochure_industria_V2_PAG INTERNE.webp` e `brochure_industria_V2_PAG ESTERNE.webp` | Direzione creativa prioritaria |
| Cartella Basecamp – Idropulitrici | Foto prodotto ufficiali, disponibilità da verificare |
| Sito SOCAF e schede prodotto | Riferimenti da verificare, non verifiche già eseguite |

## 3. Mappa delle nove sezioni e ritmo visivo

| # | ID | Sezione | Trattamento |
| --- | --- | --- | --- |
| 01 | `hero` | Hero | Foto ambientata, prodotto evidente, Liquid Glass |
| 02 | `contatti` | Form | Glass leggibile e CTA rossa, integrato nella hero |
| 03 | `trust` | Fascia trust | Rosso istituzionale, componente comune |
| 04 | `tipologie` | Orientamento | 2 macro-card comparative (Acqua fredda / Acqua calda) + 3 card (Alte prestazioni, Autonome, Impianti fissi); glass e foto |
| 05 | `modelli` | Le più richieste | Fondo neutro, 5 modelli scontornati e confronto tecnico |
| 06 | `settori` | Per chi lavoriamo | 5 settori, composizione editoriale rosso/glass |
| 07 | `formule` | Noleggio, usato e assistenza | Macro-box rosso + glass fotografico, fascia assistenza |
| 08 | `faq` | FAQ | Fondo neutro, accordion, 7 domande |
| 09 | `cta-finale` | CTA finale | Rosso, prodotto, richiamo glass |

Header/footer comuni esterni alle nove sezioni; hero/form costituiscono un'unica composizione, un solo form. Assistenza nel blocco 07. Non introdurre altre sezioni senza approvazione.

## 4. Specifiche di ogni sezione

### 01 — Hero

**Copy e indicazioni della fonte Lucia**

H1: Idropulitrici professionali e industriali

Sottotitolo: Ad acqua fredda o calda, elettriche o con motore autonomo: ti consigliamo la macchina giusta per lo sporco che devi togliere.

**Composizione e comportamento — indicazioni operative**

- Riutilizza header e hero del master, H1 unico, logo ufficiale, telefono verificato, sottotitolo, form a destra e contenuto/prodotto a sinistra su desktop. Macchina professionale riconoscibile in uso reale, ad esempio in officina o area lavaggio industriale, con getto e contesto coerenti; evitare immagini domestiche o attrezzature non corrispondenti.
- Integra forme fluide rifrangenti e/o superficie Liquid Glass della brochure, accenti rossi, fotografia ambientata e crop mobile dedicato. Non coprire la macchina con testo o effetti. Mantieni la navigazione essenziale; nessun menu dispersivo. Mobile: H1, visual compatto e form immediatamente accessibile.

### 02 — Form visibile senza scroll

**Copy e indicazioni della fonte Lucia**

Titolo: Richiedi informazioni

Testo: Raccontaci cosa devi pulire: un nostro consulente ti ricontatta entro 48 ore.

Campi: Nome e cognome\* · Azienda\* · Email\* · Telefono · Tipo di richiesta\* (Macchina nuova / Macchina a noleggio / Macchina usata) · Messaggio · Consenso privacy\*

Placeholder del messaggio: Es. officina meccanica, lavaggio mezzi e pezzi sporchi di grasso

Pulsante: Invia richiesta

Microcopy: Preferisci parlarne? Chiama l'800 480110 o scrivici su WhatsApp al +39 378 308 1681.

Mobile: barra fissa in basso con tre pulsanti: Richiedi informazioni · Chiama · WhatsApp.

**Composizione e comportamento — indicazioni operative**

- Riusa il form condiviso con configurazione della famiglia e placeholder specifico. Titolo e microcopy esatti dalla fonte. Glass funzionale coprente, campi chiari, CTA rossa; form visibile senza scroll nel desktop di riferimento. Tre opzioni commerciali selezionabili con radio accessibili, stato attivo e focus.
- **Discrepanza da risolvere:** nel DOCX Telefono è senza asterisco (facoltativo), nel BRIEF Lavapavimenti è obbligatorio. Non imporre una modifica globale: configurare la variante come facoltativa in preview e chiedere conferma prima della pubblicazione. Gli altri obblighi sono quelli indicati nel DOCX. Nessuna preselezione arbitraria.
- Usa label persistenti, autocomplete appropriato, email/tel, errori inline, loading, conferma dimostrativa, consenso privacy obbligatorio e link da validare. Il recapito WhatsApp è esplicito in questo DOCX; verifica autorizzazione e funzionamento prima di abilitare i link reali. Non dedurre il numero WhatsApp dal numero verde.

### 03 — Fascia trust

**Copy e indicazioni della fonte Lucia**

Uguale alla landing lavapavimenti.

**Composizione e comportamento — indicazioni operative**

- Il DOCX rinvia al master: riusa il componente trust condiviso e il copy comune approvato. Nel sorgente Lavapavimenti: «Socaf, Bottoni e Tecno-Clean: un unico gruppo per la pulizia professionale»; «Dal 1982 al fianco delle aziende»; «Presenti in tutto il Nord Italia»; «Oltre 40.000 clienti»; «Assistenza e pronto intervento»; «Certificazioni ISO 9001, ISO 14001 e ISO 45001».
- Non duplicare il copy comune nella configurazione locale. Fascia rossa, testi bianchi, gerarchie numeriche, loghi ufficiali con area di rispetto e contrasto. Il dato clienti 40.000/50.000 e le certificazioni restano da validare; non pubblicare claim non approvati. Nessun conteggio di sedi o città aggiunto.

### 04 — Trova la tua idropulitrice

**Copy e indicazioni della fonte Lucia**

Titolo: Acqua fredda o acqua calda?

Intro: La scelta parte dallo sporco che devi togliere.

| Acqua fredda | Acqua calda |
| --- | --- |
| Per fango, terra, polvere e sporco non grasso | Per grasso, olio e incrostazioni, e quando serve igienizzare |
| Più semplici e leggere da gestire | Riscaldano l'acqua e accorciano i tempi di lavaggio |
| Edilizia, agricoltura, piazzali | Officine, autolavaggi, industria alimentare |

Le altre tipologie:

| Tipologia | Testo della card | Tag nella card (per chi) |
| --- | --- | --- |
| Alte prestazioni | Pressioni e portate elevate per lo sporco più incrostato e l'uso intensivo. | Industria, manutenzione impianti |
| Autonome | Con motore a benzina o diesel, lavorano dove non c'è corrente. | Cantieri, agricoltura, aree esterne |
| Impianti fissi | A parete o su cavalletto, anche in un locale separato dal punto di lavaggio. Per l'uso continuo. | Autolavaggi, reparti produttivi, flotte |

Nota sotto le card: Le versioni elettriche sono monofase per i lavori più leggeri e trifase per l'uso industriale intensivo.

CTA: Non sai quale scegliere? Parla con un consulente

**Composizione e comportamento — indicazioni operative**

- La decisione acqua fredda/acqua calda è il fulcro: due macro-card di pari dignità, con foto, confronto delle tre righe della fonte e trattamento rosso/blu opzionale nei soli accenti già previsti dal sistema. Su desktop affiancate, su mobile impilate con criteri nello stesso ordine; non affidare la distinzione al colore. Sotto, tre card omogenee per Alte prestazioni, Autonome e Impianti fissi. Non aggiungere una decima sezione: il confronto è interno a 04. Non forzare queste categorie in una tassonomia mutuamente esclusiva; non inventare modelli per coprire tutte le card.
- Usa il componente condiviso e le varianti di layout, immagini ufficiali, testi e tag della fonte, nota sotto le card e CTA consulenza. Nessun link di approfondimento inventato. Se una CTA di tipologia viene approvata, passa il contesto al form preservando la formula scelta.

### 05 — Le più richieste

**Copy e indicazioni della fonte Lucia**

Titolo: Le idropulitrici più richieste dai nostri clienti

Selezione: un modello per tipologia, tutti a marchio Socaf. I dati vengono dalle schede su socaf.it. Foto: cartella Basecamp – Idropulitrici.

| Modello | Tipologia | Pressione max | Portata max | Alimentazione |
| --- | --- | --- | --- | --- |
| AF K 120-11 | Acqua fredda | 120 bar | 660 l/h | Elettrica 230 V |
| AF INOX 200-15 | Acqua fredda | 200 bar | 900 l/h | Elettrica 400 V |
| SRL 150 TSI | Acqua calda, fino a 140 °C | 150 bar | 600 l/h | Elettrica 230 V |
| SPL 200 TSI | Acqua calda, fino a 140 °C | 200 bar | 900 l/h | Elettrica 400 V |
| HC PRO 10 D | Autonoma | 180 bar | 1.020 l/h | Motore diesel |

**Composizione e comportamento — indicazioni operative**

- Cinque modelli, senza aggiunte. Riusa la card tecnica del master in una variante a 5 elementi: proposta 3+2 con colonne/centratura coerenti, senza card orfane o allargamenti che alterino la comparabilità. A larghezze minori, preferire una colonna o due solo se tutte le specifiche restano leggibili; niente caroselli.
- Foto ufficiale scontornata, nome, tipologia, specifiche allineate nello stesso ordine, CTA «Richiedi informazioni» per ogni modello (ereditata dal master). Fondo neutro e accenti rossi; stessa area immagine e rapporto di scala coerente, senza alterare la struttura della macchina. Pressione max (bar), portata max (l/h), alimentazione; temperatura solo dove presente nella tipologia.
- La tabella della fonte è il riferimento dei valori; non cambiare unità, qualificatori o ordine dei modelli, non inserire prezzi o dati mancanti. Verificare con schede ufficiali; non considerare già eseguita la verifica.

### 06 — Per chi lavoriamo

**Copy e indicazioni della fonte Lucia**

Titolo: Un'idropulitrice per ogni lavoro

Card 1: Officine e autofficine  
Grasso e olio via da mezzi, pezzi e pavimenti, con l'acqua calda e la pressione giusta.  
CTA: Parla con un consulente

Card 2: Autolavaggi e flotte  
Impianti fissi per lavare tutti i giorni, con assistenza rapida se qualcosa si ferma.  
CTA: Richiedi una consulenza

Card 3: Industria e alimentare  
Pulizia di impianti e reparti senza fermare la produzione, con manutenzione programmata.  
CTA: Richiedi un sopralluogo

Card 4: Edilizia  
Macchine robuste e autonome per mezzi e attrezzature, anche in cantiere senza corrente.  
CTA: Richiedi informazioni

Card 5: Agricoltura e zootecnia  
Fango e sporco organico via da stalle, mezzi e piazzali, con macchine fatte per l'uso intensivo.  
CTA: Richiedi informazioni

Tutte le CTA delle card aprono il form della sezione 2.

**Composizione e comportamento — indicazioni operative**

- Cinque settori, composizione editoriale asimmetrica 2+3 o variante master bilanciata; distinguere officina, autolavaggio, industria alimentare, cantiere e agricoltura con fotografie pertinenti. Non replicare visivamente il confronto acqua fredda/calda.
- Usa titoli, testi e CTA esatti; ogni CTA rimanda al form unico e passa settore/intento senza scegliere nuova/noleggio/usata arbitrariamente. Le richieste demo/sopralluogo rimangono soggette alla conferma commerciale. Su mobile ordine lineare e CTA sempre visibili.

### 07 — Noleggio e usato garantito

**Copy e indicazioni della fonte Lucia**

Titolo: Oltre all'acquisto, altre soluzioni per le tue esigenze

Formato: come nella landing lavapavimenti, due card affiancate con sotto la fascia assistenza. Su mobile le card vanno una sotto l'altra.

Card 1: Noleggio  
Noleggi tutte le idropulitrici del catalogo, impianti fissi compresi, senza immobilizzare capitale.  
Breve termine, da 1 giorno a 6 mesi: formazione all'uso e assistenza con materiali di consumo incluse.  
Full Rent, da 24 a 60 mesi: in più consegna e manutenzione, in un unico canone.  
CTA: Richiedi preventivo

Card 2: Usato garantito  
Risparmi senza rischi: le macchine usate sono revisionate nelle nostre officine, con garanzia da 3 a 12 mesi. Valutiamo anche la tua macchina vecchia.  
CTA: Richiedi disponibilità

Fascia assistenza: Qualunque formula scegli, ti segue l'assistenza Socaf: pronto intervento, ricambi originali e manutenzione programmata. CTA: Parla con un consulente

**Composizione e comportamento — indicazioni operative**

- Riusa due macro-card del master, affiancate desktop e impilate mobile (noleggio prima). Noleggio: rosso pieno, testo bianco, prodotto scontornato; Usato garantito: foto ambientata e glass narrativo leggibile. Nessun prezzo o canone inventato.
- Fascia assistenza comune a tutta larghezza sotto le due card, con pronto intervento, ricambi originali e manutenzione programmata come da fonte; verificare servizi inclusi e condizioni. Noleggio e usato preselezionano solo la rispettiva formula, non inviano automaticamente il form.

### 08 — Domande frequenti

**Copy e indicazioni della fonte Lucia**

**Meglio un'idropulitrice ad acqua fredda o ad acqua calda?**

L'acqua fredda basta per fango, terra e sporco non grasso. Per grasso, olio e quando serve igienizzare conviene l'acqua calda, che accorcia anche i tempi di lavaggio.

**Elettrica o con motore a scoppio?**

L'elettrica monofase va bene per i lavori leggeri. La trifase regge l'uso industriale intensivo. I modelli a benzina o diesel servono dove non c'è corrente, come in cantiere o nei campi.

**Che pressione mi serve?**

Dipende dallo sporco e dalla superficie. Più pressione toglie le incrostazioni più dure, ma sulle superfici delicate serve una pressione regolabile. Un consulente ti aiuta a scegliere pressione e portata.

**Quanto dura un'idropulitrice professionale?**

Dipende da uso, ambiente, qualità dell'acqua e manutenzione. Con una manutenzione regolare le macchine di fascia alta durano molti anni.

**Si può installare un impianto fisso?**

Sì. Gli impianti fissi si montano a parete o su cavalletto, anche in un locale separato dal punto di lavaggio o all'esterno.

**Conviene comprarla, noleggiarla o prenderla usata?**

Se la userai ogni giorno per anni, l'acquisto è un investimento che resta tuo. Il noleggio ti evita l'investimento iniziale: a breve termine, da 1 giorno a 6 mesi, con formazione e assistenza, oppure con il Full Rent a lungo termine, da 24 a 60 mesi, che comprende anche consegna e manutenzione. L'usato garantito ti fa risparmiare, con garanzia da 3 a 12 mesi.

**Che assistenza è compresa?**

Ti seguiamo con pronto intervento, ricambi originali e manutenzione programmata. La stessa assistenza vale anche per le macchine usate e a noleggio.

**Composizione e comportamento — indicazioni operative**

- Sette FAQ, nell'ordine della fonte; non importare le otto FAQ Lavapavimenti. Accordion condiviso, fondo neutro, controlli rossi, stati aperto/chiuso, aria-expanded, navigazione da tastiera, focus visibile e touch. Non riscrivere né aggiungere risposte; validare le affermazioni tecniche e commerciali prima del rilascio.

### 09 — CTA finale

**Copy e indicazioni della fonte Lucia**

Titolo: Lo sporco più difficile, via in meno tempo

Testo: Dicci cosa devi pulire e quanto spesso. Ti proponiamo l'idropulitrice giusta, da comprare, noleggiare o prendere usata garantita.

CTA: Richiedi informazioni (pulsante che riporta al form in alto)

**Composizione e comportamento — indicazioni operative**

- Macro-box rosso, headline evidente, prodotto ufficiale scontornato e richiamo glass scultoreo coerente con apertura. CTA torna al form iniziale mantenendo i dati. Footer comune essenziale, contatti e link legali validati; nessuna navigazione aggiuntiva.

## 5. Direzione visiva specifica: declinare il master

- Palette vincolante del CLAUDE.md: Socaf Red `#E4002B`, Socaf Blue `#0085CF`, Jet Black `#001E2A`, neutri e secondari approvati. BC Novatica per titoli, Neue Haas Unica per testi, secondo ruoli del master. Nessun font alternativo definitivo senza approvazione e licenza webfont.
- Brochure Industria V2: tavole interne con macchine riconoscibili in ambienti industriali luminosi, superfici sfumate e forme rifrangenti; tavole esterne con composizione editoriale, forme trasparenti, gerarchie forti e alternanza di rosso e bianco. Riprendere il linguaggio, non copiare impaginazione di stampa o testi verticali.
- Usa le primitive del master: Glass Surface per il form, Glass Visual per tipologie/settori/usato, Glass Object per accenti hero/chiusura; rosso pieno per trust, noleggio e chiusura. Sezioni tecniche e FAQ più ariose, niente vetro indiscriminato. The Slice e gradienti solo nelle modalità autorizzate.
- Mantieni stessi token, proporzioni, stati, spacing, radius e sistema tipografico. Le varianti compositive proposte sono da validare, non nuovi standard. Non introdurre estetica SaaS generica, card tutte uguali o fotografie non ufficiali spacciate per prodotti reali.

## 6. Responsive e comportamento mobile

| Area | Desktop | Mobile |
| --- | --- | --- |
| Hero/form | Integrati; form sopra la piega nella viewport di riferimento | H1, visual compatto e form subito raggiungibile |
| Trust | Componente condiviso | Gruppi bilanciati, nessun dato nascosto |
| Tipologie | 2 macro-card comparative (Acqua fredda / Acqua calda) + 3 card (Alte prestazioni, Autonome, Impianti fissi) | Ordine fonte, una colonna, nessun testo troncato |
| Modelli | 5 card con confronto allineato, proposta 3+2 | Una colonna preferita; due solo se testate, nessun carosello |
| Settori | 5 settori, composizione differenziata | Ordine lineare, CTA visibili |
| Formule | Due macro-card + assistenza | Noleggio prima, usato dopo |
| FAQ/finale | Accordion e box rosso | Touch, focus, accesso al form |

Sticky bar mobile condivisa: **Richiedi informazioni** (primaria), **Chiama**, **WhatsApp**. Verifica safe-area, tastiera, cookie banner, focus, scroll-margin e padding inferiore in funzione dell'altezza reale. Non coprire il pulsante submit, errori o conferme. Test a 1440, 1280, 768, 390, 360, 320 CSS px e diverse altezze desktop; riduci glass/motion quando necessario. Contrasto WCAG AA secondo master, reduced-motion, navigazione tastiera, touch, no overflow o zoom necessario.

## 7. Contratto CTA, form e tracking della landing

Riutilizza handler e schema del master; i nomi sotto sono proposti, non una specifica CRM approvata. `landing_family=idropulitrici`. Separa `offer_type` (nuova/noleggio/usata) da `request_type` (intento), `model_id`, `type_id`, `sector_id`, `cta_source`. I campi di contesto devono restare visibili e modificabili; non perdere dati già inseriti.

| Provenienza | Contesto da impostare | Formula commerciale |
| --- | --- | --- |
| Header/hero, CTA generica, sticky, finale | Origine CTA e focus/scroll a form | Conserva scelta |
| Consulenza dopo tipologie | `request_type=consultation` | Conserva scelta |
| Tipologia (solo se CTA approvata) | `type_id` relativo | Conserva scelta |
| AF K 120-11, AF INOX 200-15, SRL 150 TSI, SPL 200 TSI, HC PRO 10 D | `model_id` + tipologia relativa | Conserva scelta |
| Officine e autofficine | `sector_id=officine-autofficine`, `request_type=consultation` | Conserva scelta |
| Autolavaggi e flotte | `sector_id=autolavaggi-flotte`, `request_type=consultation` | Conserva scelta |
| Industria e alimentare | `sector_id=industria-alimentare`, `request_type=site_visit` | Conserva scelta |
| Edilizia | `sector_id=edilizia`, `request_type=information` | Conserva scelta |
| Agricoltura e zootecnia | `sector_id=agricoltura-zootecnia`, `request_type=information` | Conserva scelta |
| Richiedi preventivo (noleggio) | `request_type=quote` | `rental` |
| Richiedi disponibilità (usato) | `request_type=availability` | `used` |
| Assistenza | `request_type=assistance` | Conserva scelta |
| Chiama | `tel:` numero verde 800 480110, da validare | Non applicabile |
| WhatsApp | +39 378 308 1681, link `https://wa.me/393783081681` da validare | Non applicabile |

Se si cambia modello/tipologia, non lasciare contesto contraddittorio. Non sovrascrivere messaggio, nome, azienda o contatti. CTA mai invio automatico; validazione form secondo fonte e decisione condivisa sul telefono (§4.02). Controllare compatibilità del prefill e stato di conferma.

`Ads_form_submit` solo dopo risposta reale positiva, una volta per lead; rental distinto senza duplicare la conversione. Click telefono/WhatsApp separati; nessuna PII in analytics/URL/log. In mockup adapter isolato, nessun endpoint/CRM/GTM reale, conferma dichiaratamente dimostrativa. Conservare consenso e mapping UTM secondo master e decisioni sviluppo/ADV. Non dichiarare integrazioni o test effettuati senza evidenza.

## 8. Inventario degli asset da reperire

| Gruppo | Asset necessario | Stato iniziale |
| --- | --- | --- |
| Header/footer/trust | Loghi e icone autorizzate dal master | Verificare disponibilità |
| Hero | Foto ambientata specifica, crop desktop/mobile, eventuale glass object | Da individuare |
| Tipologie e settori | 2 immagini per acqua fredda/calda + 3 immagini per altre tipologie; 5 fotografie settoriali (officine, flotte, industria e alimentare, edilizia, agricoltura). | Da individuare |
| Modelli | 5 foto ufficiali scontornate: AF K 120-11, AF INOX 200-15, SRL 150 TSI, SPL 200 TSI, HC PRO 10 D | Cartella Basecamp indicata dalla fonte; accesso e disponibilità da verificare |
| Noleggio/usato/finale | Prodotto scontornato, foto ambientata usato, immagine per CTA finale | Da individuare/riusare |
| Sistema | Webfont, icone, forme glass, texture autorizzate | Riusa asset master |

Inventario per ruolo, non conteggio definitivo di file. Registrare fonte/percorso, modello, risoluzione, diritti, crop, alt, destinazione e stato in `docs/asset-register.md`. Riutilizzare asset coerenti senza ripetizioni evidenti; nessun ritocco che alteri il prodotto. Placeholder solo in preview privata, con richiesta puntuale al team grafico. Non ritagliare foto dalla brochure senza autorizzazione.

## 9. Questioni aperte e validazioni prima della pubblicazione

### Comuni, da collegare agli ID esistenti del CLAUDE.md

- Q01: 40.000 clienti nel copy master vs 50.000 clienti attivi comunicati per nuovo sito; confermare dato e definizione.
- Q03/Q04/Q05: disponibilità demo/sopralluogo, denominazione e condizioni Full Rent, servizi inclusi, copertura, garanzia usato 3–12 mesi.
- Q06/Q07: schede tecniche e foto esatte per ciascun modello, certificazioni, loghi, immagini e font autorizzati.
- Q08: ricontatto entro 48 ore nel copy vs percorso 12–24 h nel brief strategico; chiarire SLA interno e promessa pubblica.
- Q09: telefono facoltativo nei due nuovi DOCX vs obbligatorio nella Lavapavimenti; validare regola, numero verde, WhatsApp, privacy, form e tracking. Il numero WhatsApp è riportato nella fonte, non verificato indipendentemente.
- Q10: KPI specifici non disponibili; nessuna stima inventata.

### Specifiche di Idropulitrici

- La fonte descrive la selezione come «un modello per tipologia», ma contiene due modelli ad acqua fredda, due ad acqua calda e uno autonomo; nessun modello esplicitamente classificato Alte prestazioni o Impianti fissi. Conservare la selezione senza aggiungere prodotti.
- Validare le temperature fino a 140 °C, pressione, portata e alimentazione per modello; non associare automaticamente pressione o temperatura a prestazioni igienizzanti.
- Confermare la disponibilità del noleggio per impianti fissi, le condizioni di installazione e assistenza, e il sopralluogo per industria e alimentare.
- La brochure menziona «Elettriche» mentre il DOCX introduce «Alte prestazioni»: mantenere la tassonomia del DOCX e registrare la differenza, senza inventare una sesta card.

Non bloccare il design reversibile per questi punti; registra owner, fonte, impatto e stato in `docs/open-questions.md`. Nessuna nota interna, placeholder, claim non verificato o link ipotetico in build pubblicabile. Non riscrivere i copy di Lucia per risolvere in autonomia un conflitto.

## 10. Workflow, deliverable e Definition of Done

### G4 — Analisi e declinazione

1. Verifica G3 approvato e G0 operativo; leggi il master implementato, documentazione shared, branch e materiali. Se manca G3, limitati alla preparazione.
2. Produci un diff rispetto al master: nove sezioni, contenuti, varianti compositive desktop/mobile, componenti riutilizzati, asset e questioni aperte. Sottoponi le nuove varianti a revisione.
3. Implementa configurazione locale strutturata di idropulitrici senza duplicare componenti/CSS/logica; eventuali varianti shared devono preservare il master e essere documentate. Nessuna modifica ad altre landing non necessaria.
4. Verifica risultato in browser con screenshot desktop/mobile, hero, confronto tecnico, CTA, form e FAQ. Testa build/lint disponibili, console, keyboard/focus, touch, prefill, contrasto, overflow e performance. Consegna per approvazione specifica.

### G5 — Regression e handoff

- Esegui regressioni sulle pagine interessate da modifiche shared, incluso master. Aggiorna `docs/design-system.md` solo per varianti approvate, `docs/decisions.md`, `docs/open-questions.md`, `docs/asset-register.md`, `docs/tracking.md` e handoff secondo CLAUDE.md.
- Consegna branch/commit reale, elenco file modificati, URL o percorso preview reale, screenshot, test effettuati/non effettuati, limiti, materiali da richiedere e decisioni da approvare. Nessun deploy autonomo.

### Checklist di accettazione specifica

- [ ] H1 e copy esatti, prodotto corretto, form subito visibile desktop; mobile accesso rapido.
- [ ] 9 sezioni, 2 macro-card comparative (Acqua fredda / Acqua calda) + 3 card (Alte prestazioni, Autonome, Impianti fissi), 5 modelli, 5 settori, 2 formule, fascia assistenza, 7 FAQ; header/footer comuni.
- [ ] Tutte le tabelle, specifiche, unità e qualificatori preservati; dati mancanti non inventati.
- [ ] Layout con cinque modelli bilanciato, immagini ufficiali e confronto accessibile; nessuna card orfana o contenuto nascosto.
- [ ] Ritmo rosso/Liquid Glass coerente con le brochure e il master; sezioni tecniche neutre, tipologie e settori distinti.
- [ ] CTA contestuali corrette, no perdita input, nessuna formula arbitraria, no invio automatico; telefono e WhatsApp validati prima del rilascio.
- [ ] Sticky mobile, focus, accordion e tutti gli stati form verificati; nessuna sovrapposizione o scroll orizzontale.
- [ ] Mockup senza invii reali o PII in analytics; tracking rental e limiti documentati.
- [ ] Registro questioni/asset aggiornato; regressione master se shared modificato; review e approvazione locale ancora necessarie prima del deploy.
