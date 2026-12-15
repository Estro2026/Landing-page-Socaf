# SOCAF — Landing Spazzatrici | BRIEF operativo

**Stato:** brief ricevuto; declinazione G4 subordinata all'approvazione del master Lavapavimenti (G3).  
**Destinazione:** `landings/spazzatrici/BRIEF.md`  
**Regole globali:** `../../CLAUDE.md`  
**Master:** `../lavapavimenti/BRIEF.md` e implementazione/design system approvati.  
**Fonte copy:** Lucia, `SOCAF-landing-Spazzatrici.docx`, 4 pagine.

## 0. Mandato operativo per Claude Code

Leggi il CLAUDE.md globale, il BRIEF Lavapavimenti e la documentazione del master approvato. Questo file autorizza la preparazione della declinazione specifica, non il deploy o la modifica autonoma del master. Procedi con G4 soltanto dopo G3; se manca l'approvazione, prepara analisi e inventario e segnala la dipendenza.

- Lavora esclusivamente su Spazzatrici nella repository unica SOCAF Landing Pages. Branch suggerito `feat/spazzatrici`; verifica remote, stato Git e cambiamenti altrui. Nessuna nuova repository, nessun cambio stack non concordato.
- Riusa componenti, token, griglia, varianti, logica form e tracking. Non clonare CSS/JS della landing master; separa configurazione locale e comportamento condiviso. Ogni modifica shared richiede motivazione, revisione e regressione sul master e sulle landing esistenti.
- Il DOCX è la fonte del copy; le indicazioni UX/UI qui aggiunte sono proposte operative interne, non testi pubblicabili. Mantieni le nove sezioni e registra ogni divergenza, senza correggere o integrare autonomamente il copy.
- Prima di implementare restituisci un diff rispetto al master (componenti, layout, contenuti, asset, CTA, questioni aperte); sottoponi le varianti alla revisione prevista dal workflow. Nessun deploy o pubblicazione senza approvazione.

## 1. Campagna, target e obiettivi

Testi della landing per la PMax 2 (gruppo Spazzatrici) e la Search Spazzatrici. Seguono la struttura della landing lavapavimenti. Fonti: brief di Elisabetta, pagine socaf.it/spazzatrici e schede prodotto.

- Priorità 1 nel brief strategico. Target: Logistica e magazzini, industria, piazzali e parcheggi, comuni e multiservizi.
- Pain point: Polvere, detriti e rifiuti asciutti su grandi superfici interne ed esterne; rischio di fermo macchina e scelta inadatta.
- UVP dal brief strategico: Spazzatrici per interni ed esterni, dalla uomo a terra alla stradale, nuove, a noleggio o usate garantite.
- Lead B2B qualificati; il visitatore cerca una macchina precisa e vuole orientarsi rapidamente tra tipologie, modelli e formule. Conversione primaria `Ads_form_submit` dopo esito positivo reale, secondarie split commerciale, telefono, WhatsApp e qualità lead. Tracciamento del noleggio distinto. Nessun KPI specifico di campagna confermato.

### Keyword (fonte Lucia, p. 1)

Dal brief di Elisabetta.

Keyword (validate): spazzatrice industriale, motoscopa, spazzatrice uomo a bordo, spazzatrice stradale. Oggi converte quasi solo «spazzatrice industriale».

Keyword usato e noleggio (validate): spazzatrice usata, noleggio spazzatrice.

Negative: elettrica casa, manuale, giardino.

Keyword e negative sono indicazioni ADV interne, non copy pubblicabile. Non creare landing aggiuntive o inserire keyword in modo forzato.

## 2. Fonti e asset

| Fonte | Uso |
| --- | --- |
| `../../CLAUDE.md` | Regole globali, workflow, architettura, VI e interazioni |
| `../lavapavimenti/BRIEF.md` + master implementato | Layout, componenti e pattern validati |
| `SOCAF-landing-Spazzatrici.docx` | Copy, keyword, modelli e FAQ specifici |
| `SOCAF-brief-strategico-landing.docx` | Strategia comune, target, KPI e priorità |
| `SOCAF •• VISUAL IDENTITY.pdf` | Logo, palette, font e linguaggio ufficiali |
| `brochure_industria_V2_PAG INTERNE.webp` e `brochure_industria_V2_PAG ESTERNE.webp` | Direzione creativa prioritaria |
| Cartella Basecamp – Spazzatrici | Foto prodotto ufficiali, disponibilità da verificare |
| Sito SOCAF e schede prodotto | Riferimenti da verificare, non verifiche già eseguite |

## 3. Mappa delle nove sezioni e ritmo visivo

| # | ID | Sezione | Trattamento |
| --- | --- | --- | --- |
| 01 | `hero` | Hero | Foto ambientata, prodotto evidente, Liquid Glass |
| 02 | `contatti` | Form | Glass leggibile e CTA rossa, integrato nella hero |
| 03 | `trust` | Fascia trust | Rosso istituzionale, componente comune |
| 04 | `tipologie` | Orientamento | 3 card (Uomo a terra, Uomo a bordo, Stradali); glass e foto |
| 05 | `modelli` | Le più richieste | Fondo neutro, 5 modelli scontornati e confronto tecnico |
| 06 | `settori` | Per chi lavoriamo | 4 settori, composizione editoriale rosso/glass |
| 07 | `formule` | Noleggio, usato e assistenza | Macro-box rosso + glass fotografico, fascia assistenza |
| 08 | `faq` | FAQ | Fondo neutro, accordion, 7 domande |
| 09 | `cta-finale` | CTA finale | Rosso, prodotto, richiamo glass |

Header/footer comuni esterni alle nove sezioni; hero/form costituiscono un'unica composizione, un solo form. Assistenza nel blocco 07. Non introdurre altre sezioni senza approvazione.

## 4. Specifiche di ogni sezione

### 01 — Hero

**Copy e indicazioni della fonte Lucia**

H1: Spazzatrici industriali per interni ed esterni

Sottotitolo: Uomo a terra, uomo a bordo o stradali: scegliamo insieme la spazzatrice giusta per i tuoi spazi, dentro e fuori.

**Composizione e comportamento — indicazioni operative**

- Riutilizza header e hero del master, H1 unico, logo ufficiale, telefono verificato, sottotitolo, form a destra e contenuto/prodotto a sinistra su desktop. Spazzatrice professionale in azione, ad esempio su corsie di magazzino o piazzale, riconoscibile come macchina per raccolta di polvere e detriti; non usare foto di lavasciuga al suo posto.
- Integra forme fluide rifrangenti e/o superficie Liquid Glass della brochure, accenti rossi, fotografia ambientata e crop mobile dedicato. Non coprire la macchina con testo o effetti. Mantieni la navigazione essenziale; nessun menu dispersivo. Mobile: H1, visual compatto e form immediatamente accessibile.

### 02 — Form visibile senza scroll

**Copy e indicazioni della fonte Lucia**

Titolo: Richiedi informazioni

Testo: Raccontaci cosa devi pulire: un nostro consulente ti ricontatta entro 48 ore.

Campi: Nome e cognome\* · Azienda\* · Email\* · Telefono · Tipo di richiesta\* (Macchina nuova / Macchina a noleggio / Macchina usata) · Messaggio · Consenso privacy\*

Placeholder del messaggio: Es. piazzale esterno di 5.000 m² con polvere e foglie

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

### 04 — Trova la tua spazzatrice

**Copy e indicazioni della fonte Lucia**

Titolo: Quale spazzatrice ti serve?

Intro: Dipende da quanto è grande l'area, se è interna o esterna e da che sporco devi raccogliere.

| Card | Testo della card | Tag nella card (per chi) |
| --- | --- | --- |
| Uomo a terra | Compatte e maneggevoli, per la pulizia di ogni giorno di superfici piccole e medie, dentro e fuori. | Magazzini, officine, negozi, parcheggi piccoli |
| Uomo a bordo | L'operatore guida seduto e copre grandi aree interne ed esterne in meno tempo. | Logistica, industria, piazzali |
| Stradali | Per strade, marciapiedi e grandi spazi pubblici, in ogni stagione. | Comuni e multiservizi |

Nota sotto le card: Alimentazione e autonomia cambiano da modello a modello: le trovi nella sezione 5. Il filtro a cartuccia o a sacco trattiene la polvere e migliora l'aria dell'ambiente.

CTA: Non sai quale scegliere? Parla con un consulente

**Composizione e comportamento — indicazioni operative**

- Tre card bilanciate, una per Uomo a terra, Uomo a bordo e Stradali: griglia a tre colonne su desktop, una colonna su mobile. Mostrare chiaramente scala e contesto di utilizzo, interni/esterni, senza introdurre nuove tipologie o filtri non previsti. Usare scontorni coerenti e glass fotografico, non deformare la macchina stradale per adattarla al box.
- Usa il componente condiviso e le varianti di layout, immagini ufficiali, testi e tag della fonte, nota sotto le card e CTA consulenza. Nessun link di approfondimento inventato. Se una CTA di tipologia viene approvata, passa il contesto al form preservando la formula scelta.

### 05 — Le più richieste

**Copy e indicazioni della fonte Lucia**

Titolo: Le spazzatrici più richieste dai nostri clienti

Selezione: modelli per fascia di superficie, tutti a marchio Socaf. I dati vengono dalle schede su socaf.it. La resa oraria è il valore massimo indicato in scheda. Foto: cartella Basecamp – Spazzatrici.

| Modello | Tipologia | Larghezza di lavoro | Resa oraria (fino a) | Contenitore | Alimentazione |
| --- | --- | --- | --- | --- | --- |
| TK 506 | Uomo a terra | 70 cm | 2.450 m²/h | 50 l | 12 V |
| TK 706 | Uomo a terra | 90 cm | 3.150 m²/h | 65 l | 24 V |
| SP 1000 | Uomo a bordo | fino a 100 cm | 5.500 m²/h | 65 l | 24 V |
| SP 1500 | Uomo a bordo | fino a 150 cm | 15.000 m²/h | 90 l | 36 V |
| Electra 2.0 | Stradale elettrica | fino a 253 cm | non indicata | 2 m³ | Elettrica, oltre 8 ore di utilizzo |

**Composizione e comportamento — indicazioni operative**

- Cinque modelli, senza aggiunte. Riusa la card tecnica del master in una variante a 5 elementi: proposta 3+2 con colonne/centratura coerenti, senza card orfane o allargamenti che alterino la comparabilità. A larghezze minori, preferire una colonna o due solo se tutte le specifiche restano leggibili; niente caroselli.
- Foto ufficiale scontornata, nome, tipologia, specifiche allineate nello stesso ordine, CTA «Richiedi informazioni» per ogni modello (ereditata dal master). Fondo neutro e accenti rossi; stessa area immagine e rapporto di scala coerente, senza alterare la struttura della macchina. Larghezza di lavoro, resa oraria (fino a), contenitore, alimentazione. Electra 2.0: resa non indicata, contenitore 2 m³, autonomia oltre 8 ore; non convertire o inventare dati.
- La tabella della fonte è il riferimento dei valori; non cambiare unità, qualificatori o ordine dei modelli, non inserire prezzi o dati mancanti. Verificare con schede ufficiali; non considerare già eseguita la verifica.

### 06 — Per chi lavoriamo

**Copy e indicazioni della fonte Lucia**

Titolo: Una spazzatrice per ogni spazio

Card 1: Logistica e magazzini Corsie e baie di carico pulite senza rallentare i carrelli, con macchine uomo a bordo per grandi superfici. CTA: Richiedi una demo

Card 2: Industria Polvere e detriti via da reparti e piazzali, con manutenzione programmata per non fermare la produzione. CTA: Richiedi un sopralluogo

Card 3: Piazzali e parcheggi  
Spazzatrici robuste per l'esterno, che raccolgono foglie, sabbia e rifiuti in un solo passaggio.  
CTA: Richiedi informazioni

Card 4: Comuni e multiservizi Spazzatrici stradali per strade e marciapiedi, anche elettriche, con assistenza in tutto il Nord Italia. CTA: Richiedi una soluzione

Tutte le CTA delle card aprono il form della sezione 2.

**Composizione e comportamento — indicazioni operative**

- Quattro settori, proposta 2×2 editoriale con alternanza rosso e glass fotografico o variante asimmetrica bilanciata già supportata dal master. Evidenziare il passaggio da ambienti interni a piazzali e spazi pubblici; differenziare questa composizione dalle tre card tipologie.
- Usa titoli, testi e CTA esatti; ogni CTA rimanda al form unico e passa settore/intento senza scegliere nuova/noleggio/usata arbitrariamente. Le richieste demo/sopralluogo rimangono soggette alla conferma commerciale. Su mobile ordine lineare e CTA sempre visibili.

### 07 — Noleggio e usato garantito

**Copy e indicazioni della fonte Lucia**

Titolo: Oltre all'acquisto, altre soluzioni per le tue esigenze

Formato: come nella landing lavapavimenti, due card affiancate con sotto la fascia assistenza. Su mobile le card vanno una sotto l'altra.

Card 1: Noleggio  
Noleggi tutte le spazzatrici del catalogo, stradali comprese, senza immobilizzare capitale.  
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

**Spazzatrice o lavapavimenti?**

La spazzatrice raccoglie polvere, detriti e rifiuti asciutti, anche all'esterno. La lavapavimenti lava e asciuga il pavimento. In molti magazzini servono entrambe, oppure una macchina combinata.

**Uomo a terra o uomo a bordo?**

La uomo a terra va bene per superfici piccole e medie e per gli spazi stretti. Sopra qualche migliaio di metri quadrati conviene la uomo a bordo, che copre più superficie in meno tempo.

**Si può usare all'esterno?**

Sì. Le spazzatrici uomo a terra e uomo a bordo lavorano sia dentro sia fuori. Per strade e grandi spazi pubblici ci sono le stradali.

**Batteria, elettrica o motore a scoppio?**

La batteria è silenziosa e senza emissioni, adatta agli interni. Benzina e diesel danno più autonomia all'esterno e sulle grandi superfici.

**Come si gestisce la polvere?**

Il filtro, a cartuccia o a sacco, trattiene la polvere fine e migliora l'aria dell'ambiente di lavoro.

**Conviene comprarla, noleggiarla o prenderla usata?**

Se la userai ogni giorno per anni, l'acquisto è un investimento che resta tuo. Il noleggio ti evita l'investimento iniziale: a breve termine, da 1 giorno a 6 mesi, con formazione e assistenza, oppure con il Full Rent a lungo termine, da 24 a 60 mesi, che comprende anche consegna e manutenzione. L'usato garantito ti fa risparmiare, con garanzia da 3 a 12 mesi.

**Che assistenza è compresa?**

Ti seguiamo con pronto intervento, ricambi originali e manutenzione programmata. La stessa assistenza vale anche per le macchine usate e a noleggio.

**Composizione e comportamento — indicazioni operative**

- Sette FAQ, nell'ordine della fonte; non importare le otto FAQ Lavapavimenti. Accordion condiviso, fondo neutro, controlli rossi, stati aperto/chiuso, aria-expanded, navigazione da tastiera, focus visibile e touch. Non riscrivere né aggiungere risposte; validare le affermazioni tecniche e commerciali prima del rilascio.

### 09 — CTA finale

**Copy e indicazioni della fonte Lucia**

Titolo: Piazzali e magazzini puliti, senza fatica

Testo: Dicci quanto è grande l'area e che sporco devi raccogliere. Ti proponiamo la spazzatrice giusta, da comprare, noleggiare o prendere usata garantita.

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
| Tipologie | 3 card (Uomo a terra, Uomo a bordo, Stradali) | Ordine fonte, una colonna, nessun testo troncato |
| Modelli | 5 card con confronto allineato, proposta 3+2 | Una colonna preferita; due solo se testate, nessun carosello |
| Settori | 4 settori, composizione differenziata | Ordine lineare, CTA visibili |
| Formule | Due macro-card + assistenza | Noleggio prima, usato dopo |
| FAQ/finale | Accordion e box rosso | Touch, focus, accesso al form |

Sticky bar mobile condivisa: **Richiedi informazioni** (primaria), **Chiama**, **WhatsApp**. Verifica safe-area, tastiera, cookie banner, focus, scroll-margin e padding inferiore in funzione dell'altezza reale. Non coprire il pulsante submit, errori o conferme. Test a 1440, 1280, 768, 390, 360, 320 CSS px e diverse altezze desktop; riduci glass/motion quando necessario. Contrasto WCAG AA secondo master, reduced-motion, navigazione tastiera, touch, no overflow o zoom necessario.

## 7. Contratto CTA, form e tracking della landing

Riutilizza handler e schema del master; i nomi sotto sono proposti, non una specifica CRM approvata. `landing_family=spazzatrici`. Separa `offer_type` (nuova/noleggio/usata) da `request_type` (intento), `model_id`, `type_id`, `sector_id`, `cta_source`. I campi di contesto devono restare visibili e modificabili; non perdere dati già inseriti.

| Provenienza | Contesto da impostare | Formula commerciale |
| --- | --- | --- |
| Header/hero, CTA generica, sticky, finale | Origine CTA e focus/scroll a form | Conserva scelta |
| Consulenza dopo tipologie | `request_type=consultation` | Conserva scelta |
| Tipologia (solo se CTA approvata) | `type_id` relativo | Conserva scelta |
| TK 506, TK 706, SP 1000, SP 1500, Electra 2.0 | `model_id` + tipologia relativa | Conserva scelta |
| Logistica e magazzini | `sector_id=logistica-magazzini`, `request_type=demo` | Conserva scelta |
| Industria | `sector_id=industria`, `request_type=site_visit` | Conserva scelta |
| Piazzali e parcheggi | `sector_id=piazzali-parcheggi`, `request_type=information` | Conserva scelta |
| Comuni e multiservizi | `sector_id=comuni-multiservizi`, `request_type=solution` | Conserva scelta |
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
| Tipologie e settori | 3 immagini per Uomo a terra, Uomo a bordo, Stradali; 4 fotografie settoriali (logistica, industria, piazzali, comuni). | Da individuare |
| Modelli | 5 foto ufficiali scontornate: TK 506, TK 706, SP 1000, SP 1500, Electra 2.0 | Cartella Basecamp indicata dalla fonte; accesso e disponibilità da verificare |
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

### Specifiche di Spazzatrici

- Electra 2.0: resa oraria non indicata nella fonte; usare uno stato testuale «Non indicata» in preview, non zero o un valore stimato. Confermare dato o trattamento definitivo.
- Verificare unità del contenitore (l vs m³), larghezze con qualificatore «fino a», alimentazione e durata dichiarata per Electra 2.0.
- Verificare disponibilità del noleggio delle stradali, demo e sopralluoghi, e perimetro di assistenza; non generalizzare filtro, autonomia o utilizzo esterno oltre le condizioni delle schede.
- FAQ «senza emissioni»: conservare il copy sorgente, chiedere conferma del perimetro del claim prima della pubblicazione.

Non bloccare il design reversibile per questi punti; registra owner, fonte, impatto e stato in `docs/open-questions.md`. Nessuna nota interna, placeholder, claim non verificato o link ipotetico in build pubblicabile. Non riscrivere i copy di Lucia per risolvere in autonomia un conflitto.

## 10. Workflow, deliverable e Definition of Done

### G4 — Analisi e declinazione

1. Verifica G3 approvato e G0 operativo; leggi il master implementato, documentazione shared, branch e materiali. Se manca G3, limitati alla preparazione.
2. Produci un diff rispetto al master: nove sezioni, contenuti, varianti compositive desktop/mobile, componenti riutilizzati, asset e questioni aperte. Sottoponi le nuove varianti a revisione.
3. Implementa configurazione locale strutturata di spazzatrici senza duplicare componenti/CSS/logica; eventuali varianti shared devono preservare il master e essere documentate. Nessuna modifica ad altre landing non necessaria.
4. Verifica risultato in browser con screenshot desktop/mobile, hero, confronto tecnico, CTA, form e FAQ. Testa build/lint disponibili, console, keyboard/focus, touch, prefill, contrasto, overflow e performance. Consegna per approvazione specifica.

### G5 — Regression e handoff

- Esegui regressioni sulle pagine interessate da modifiche shared, incluso master. Aggiorna `docs/design-system.md` solo per varianti approvate, `docs/decisions.md`, `docs/open-questions.md`, `docs/asset-register.md`, `docs/tracking.md` e handoff secondo CLAUDE.md.
- Consegna branch/commit reale, elenco file modificati, URL o percorso preview reale, screenshot, test effettuati/non effettuati, limiti, materiali da richiedere e decisioni da approvare. Nessun deploy autonomo.

### Checklist di accettazione specifica

- [ ] H1 e copy esatti, prodotto corretto, form subito visibile desktop; mobile accesso rapido.
- [ ] 9 sezioni, 3 card (Uomo a terra, Uomo a bordo, Stradali), 5 modelli, 4 settori, 2 formule, fascia assistenza, 7 FAQ; header/footer comuni.
- [ ] Tutte le tabelle, specifiche, unità e qualificatori preservati; dati mancanti non inventati.
- [ ] Layout con cinque modelli bilanciato, immagini ufficiali e confronto accessibile; nessuna card orfana o contenuto nascosto.
- [ ] Ritmo rosso/Liquid Glass coerente con le brochure e il master; sezioni tecniche neutre, tipologie e settori distinti.
- [ ] CTA contestuali corrette, no perdita input, nessuna formula arbitraria, no invio automatico; telefono e WhatsApp validati prima del rilascio.
- [ ] Sticky mobile, focus, accordion e tutti gli stati form verificati; nessuna sovrapposizione o scroll orizzontale.
- [ ] Mockup senza invii reali o PII in analytics; tracking rental e limiti documentati.
- [ ] Registro questioni/asset aggiornato; regressione master se shared modificato; review e approvazione locale ancora necessarie prima del deploy.
