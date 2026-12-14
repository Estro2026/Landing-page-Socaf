# SOCAF — Landing Lavapavimenti | BRIEF operativo

**Stato:** brief ricevuto; avvio G1 dopo completamento G0; non ancora approvata come master implementato.
**Destinazione:** `landings/lavapavimenti/BRIEF.md`
**Regole globali:** `../../CLAUDE.md`
**Ruolo:** prima landing di sei; master visivo, funzionale e tecnico da validare prima delle altre.
**Fonte copy:** Lucia, `SOCAF-landing-Lavapavimenti (1).docx`, 9 dicembre 2026, 6 pagine.

## 0. Mandato operativo per Claude Code

Leggi prima il CLAUDE.md globale e i documenti del bootstrap G0. Questo BRIEF è l'istruzione specifica che consente di avviare G1 per Lavapavimenti; non costituisce approvazione del design finale né autorizzazione al deploy. Se G0 non è concluso, completa i controlli mancanti senza ricominciare il lavoro già svolto.

- Lavora esclusivamente sulla landing Lavapavimenti. Non realizzare le altre cinque.
- Riusa la VI ufficiale, gli asset autorizzati e i componenti validi del progetto SOCAF esistente. Applica la direzione artistica delle due tavole della Brochure Industria V2, non la grafica generica di un template.
- Tratta questo brief come specifica di layout/UX e il DOCX di Lucia come fonte del copy. Le trascrizioni sotto servono all'implementazione e non autorizzano riscritture. Le indicazioni progettuali sono interne, non copy pubblicabile.
- Registra le discrepanze e le fonti. I testi/dati riportati dal DOCX restano candidati alla preview finché non sono verificati i punti aperti; non pubblicare promesse, link o dati incerti. In caso di dati mancanti, prepara layout e stato dimostrativo privato, senza inventare contenuti finali.
- Prima del coding restituisci il piano G1 (architettura, composizioni desktop/mobile, CTA, componenti riusabili, inventario asset, criticità) e attendi l'approvazione prevista dal master. Poi costruisci G2, verifica e consegna per G3.
- Usa la repository unica delle landing già collegata in G0; crea/riusa un branch dedicato (nome suggerito `feat/lavapavimenti-master`), verificando lo stato Git e senza sovrascrivere cambiamenti altrui. Nessun deploy o push pubblico non autorizzato.

## 1. Campagna, target e obiettivi

- Campagne PMax Lavapavimenti e Search Lavapavimenti; priorità 1 nel brief strategico.
- Traffico ad alta intenzione: il visitatore cerca una macchina professionale e vuole capire rapidamente modello, condizioni, assistenza e come contattare SOCAF.
- Target principali: imprese di pulizia e facility, industria, logistica, GDO; HORECA incluso nella sezione settori e nelle tipologie compatte.
- Pain point: grandi superfici, poco personale, rischio di scegliere una macchina inadatta e di restare fermi in caso di guasto.
- UVP: macchina giusta per la superficie, acquisto/noleggio/usato garantito, un interlocutore che segue scelta e assistenza nel tempo.
- Conversione primaria: invio form riuscito (`Ads_form_submit`, solo in produzione con integrazione approvata). Secondarie: split nuova/noleggio/usata, telefono, WhatsApp e qualità lead. Il noleggio è prioritario nel tracciamento. Nessun target numerico specifico della landing confermato.

### Keyword (fonte Lucia, p. 1)

Keyword che convertono: lavapavimenti professionale, lavasciuga pavimenti, lavapavimenti industriale. Chi le cerca è informato: vuole capire quale modello e a che condizioni.

Keyword per tipologia (proposta): in Search un gruppo di annunci per tipologia, che atterra sulla sua sottocategoria. Il gruppo generico atterra su questa pagina.

| Tipologia | Keyword (proposta) | Headline proposta | Formule |
| --- | --- | --- | --- |
| Piccole | lavapavimenti piccola professionale, lavasciuga compatta | Lavapavimenti piccole e compatte per spazi ridotti | nuova · noleggio · usata |
| Uomo a terra | lavapavimenti uomo a terra, lavasciuga professionale | Lavapavimenti uomo a terra per superfici medie | nuova · noleggio · usata |
| Uomo a bordo | lavapavimenti uomo a bordo, lavasciuga industriale | Lavapavimenti uomo a bordo per grandi superfici | nuova · noleggio · usata |
| Combinate | lavasciuga spazzatrice, macchina combinata pulizia | Spazzano e lavano in un solo passaggio | nuova · noleggio · usata |
| i-mop | i-mop, lavapavimenti i-mop | i-mop: la lavasciuga che arriva ovunque | nuova · noleggio · usata |

Keyword usato (validate): lavapavimenti industriale usata, lavasciuga usata. Negative: privato, subito.it, regalo.

Keyword noleggio (validate): noleggio lavapavimenti, noleggio lavasciuga.

La tabella keyword per tipologia è una proposta ADV, non un mandato a creare cinque ulteriori landing o a inventare URL. Valida le destinazioni effettive e la strategia di navigazione con ADV/UX; la pagina generica deve restare orientata alla conversione.

## 2. Fonti e asset

| Fonte | Uso |
| --- | --- |
| `../../CLAUDE.md` | Regole globali, workflow, token, architettura e interazioni |
| `SOCAF-landing-Lavapavimenti (1).docx` | Copy, keyword, modelli, FAQ e CTA specifiche |
| `SOCAF-brief-strategico-landing.docx` | Obiettivi e target ADV, architettura comune |
| `SOCAF •• VISUAL IDENTITY.pdf` | Palette, font, logo e linguaggio ufficiali |
| `brochure_industria_V2_PAG INTERNE.webp` e `brochure_industria_V2_PAG ESTERNE.webp` (o originali equivalenti) | Riferimenti visivi prioritari |
| Cartella Basecamp – Lavapavimenti | Fotografie ufficiali delle macchine; verificare disponibilità e autorizzazioni |
| Sito SOCAF esistente e wireframe nuovo sito | Riferimento digitale, asset, link, schede tecniche e coerenza con il sito |

Il DOCX indica i dati delle schede su socaf.it; non considerarli verificati indipendentemente finché non sono confrontati con le schede ufficiali corrispondenti. Il percorso e i nomi degli asset reali vanno individuati durante G1. Non inserire URL ipotetici.

## 3. Mappa delle nove sezioni e ritmo visivo

| # | ID | Sezione | Trattamento |
| --- | --- | --- | --- |
| 01 | `hero` | Hero | Foto ambientata, prodotto evidente, Liquid Glass, accenti rossi |
| 02 | `contatti` | Form | Glass leggibile, CTA rossa, integrato nella hero |
| 03 | `trust` | Fascia trust | Rosso istituzionale pieno |
| 04 | `tipologie` | Trova la tua lavapavimenti | Foto e vetro, scontorni, composizione modulare di 5 card |
| 05 | `modelli` | Le più richieste | Bianco/neutro, scontorni, confronto 3×2 proposto |
| 06 | `settori` | Per chi lavoriamo | Foto, glass e rosso, asimmetria controllata |
| 07 | `formule` | Noleggio, usato e assistenza | Macro-box rosso + glass fotografico, fascia assistenza |
| 08 | `faq` | Domande frequenti | Bianco/neutro, accordion, controlli rossi |
| 09 | `cta-finale` | CTA finale | Macro-box rosso, prodotto scontornato, richiamo glass |

Header e footer comuni, esterni alle nove sezioni. 01 e 02 sono due moduli logici ma un'unica composizione nella prima schermata; un solo form nella pagina. Assistenza nel blocco 07, non una decima sezione. Nessuna sezione aggiuntiva senza motivazione e approvazione.

## 4. Specifiche di ogni sezione

### 01 — Hero

**Copy Lucia (p. 2)**

H1: Lavapavimenti professionali e industriali

Sottotitolo: La lavasciuga giusta per la tua superficie: nuova, a noleggio o usata garantita, con l'assistenza Socaf in tutto il Nord Italia.

**Composizione e comportamento**

- Logo ufficiale SOCAF, header essenziale, contatti telefonici, H1 unico e ben riconoscibile, sottotitolo, fotografia ambientata con lavapavimenti in utilizzo.
- Proposta desktop: contenuto e prodotto a sinistra, form a destra, integrati nello stesso impianto fotografico. Dimensionare la hero rispetto alla viewport reale, non fissare un'altezza che tagli il form. H1, prodotto e conversione devono essere identificabili subito.
- Richiamare la brochure attraverso una forma fluida rifrangente e/o superfici glass; usare accenti rossi senza sottrarre evidenza alla macchina. Evitare fotografie astratte senza prodotto e overlay che coprano il soggetto.
- Mobile: riorganizzare la foto e il contenuto in modo compatto, poi il form; CTA sticky e accesso immediato senza lunga introduzione. Crop specifico, non una semplice riduzione del desktop.
- Header senza menu dispersivo o link commerciali non necessari; mantenere i contatti previsti. Verificare link e numero.

### 02 — Form di contatto

**Copy Lucia (p. 2)**

Titolo: Richiedi informazioni

Testo: Raccontaci cosa devi pulire: un nostro consulente ti ricontatta entro 48 ore.

Placeholder del messaggio: Es. magazzino di 2.000 m² in cemento, pulizia giornaliera

Pulsante: Invia richiesta

Microcopy: Preferisci parlarne? Chiama l'800 480110, anche su WhatsApp.

| Campo (etichetta) | Controllo | Obbligatorio |
| --- | --- | --- |
| Nome e cognome | Testo | Sì |
| Azienda | Testo | Sì |
| Email | Email | Sì |
| Telefono | Tel | Sì |
| Tipo di richiesta | Radio group / selettore a tre opzioni | Sì |
| Messaggio | Textarea | No |
| Consenso privacy | Checkbox | Sì |

Opzioni formula commerciale: **Macchina nuova**, **Macchina a noleggio**, **Macchina usata**. Selezione singola, nessuna scelta iniziale arbitraria salvo contesto CTA. Proposta visiva: tre box/pulsanti radio selezionabili, accessibili da tastiera, con etichetta visibile e stato selected inequivocabile.

**Composizione e comportamento**

- Glass Surface con copertura sufficiente, bordo luminoso misurato, campi chiari, etichette persistenti, CTA rossa `Invia richiesta` e contrasto verificato su tutta la foto. Non usare trasparenza che renda illeggibili etichette o errori.
- Form visibile senza scroll nel desktop di riferimento; griglia compatta (nome/azienda e email/telefono affiancati se lo spazio lo consente), senza ridurre il testo o i target touch. Su altezze limitate mantenere l'accessibilità a tutti i campi, senza tagli o scroll interni forzati.
- Mobile: campi impilati dove necessario, autocomplete e tastiera appropriati; barra sticky non copre il pulsante, gli errori o il consenso.
- Ricontatto entro 48 ore: copy specifico, da allineare con SLA del master (Q08). Numero verde `800 480110`; verificare numero/destinazione WhatsApp e privacy prima della pubblicazione; non dedurre automaticamente il link WhatsApp dal numero verde.
- Mostrare il contesto di provenienza (modello, tipologia, settore, demo/sopralluogo) con un riepilogo modificabile vicino al form, separato dalla formula commerciale; non aggiungere campi obbligatori arbitrari.
- Validazione inline, focus, stato loading, errore recuperabile e conferma; in preview nessun invio reale né raccolta dati o chiamate analytics. Il consenso definitivo e il link privacy sono da acquisire, non inventare testo legale.

### 03 — Fascia trust

**Copy Lucia (p. 2)**

Titolo: Socaf, Bottoni e Tecno-Clean: un unico gruppo per la pulizia professionale

- Dal 1982 al fianco delle aziende
- Presenti in tutto il Nord Italia
- Oltre 40.000 clienti
- Assistenza e pronto intervento
- Certificazioni ISO 9001, ISO 14001 e ISO 45001

**Composizione**

- Fascia rossa istituzionale, testi bianchi, numeri e prove di credibilità in evidenza, icone coordinate essenziali, separatori leggeri e gerarchie leggibili a scansione rapida.
- Loghi ufficiali delle tre realtà, nelle varianti autorizzate con contrasto sufficiente e area di rispetto; niente ricolorazione inventata. Se la variante negativa non è disponibile, valutare un supporto neutro coerente.
- Mobile: riorganizzare gli elementi con gruppi bilanciati, senza marquee o carousel che renda invisibili informazioni.
- Dato clienti 40.000 nel DOCX vs 50.000 clienti attivi per il sito: mantenere il testo sorgente documentato, non decidere il dato pubblicabile. Verificare certificazioni, perimetro del gruppo e uso dei marchi. Evitare conteggi o città delle sedi.

### 04 — Trova la tua lavapavimenti

**Copy Lucia (p. 3)**

Titolo: Quale lavapavimenti ti serve?

Intro: Dipende da quanto è grande la superficie, da quanti ostacoli ci sono e da quanto spesso pulisci. Parti dalla tipologia: al modello giusto pensiamo insieme.

| Card | Testo della card | Tag nella card (per chi) |
| --- | --- | --- |
| Piccole | Compatte e maneggevoli, lavano e asciugano in un solo passaggio anche gli spazi ridotti. | Negozi, uffici, bar, ristoranti, hotel, cucine e bagni |
| Uomo a terra | Per superfici medie e ampie, con comandi intuitivi e guida ergonomica per l'operatore. | PMI, scuole, retail, imprese di pulizia |
| Uomo a bordo | L'operatore guida seduto e copre grandi superfici in meno tempo, anche con accessori per l'esterno. | Industria, logistica, GDO |
| Combinate | Spazzano e lavano nello stesso passaggio: un solo giro per detriti e sporco. | Piazzali, magazzini, aree produttive |
| i-mop | Leggera e agile, arriva sotto i tavoli e negli angoli stretti, con consumi ridotti di acqua e detergente. | HORECA, uffici, spazi con molti arredi |

Nota sotto le card: Alimentazione e autonomia cambiano da modello a modello: le trovi nella sezione 5. Quasi tutti i modelli sono a batteria; tra le piccole c'è anche una versione a cavo.

CTA: Non sai quale scegliere? Parla con un consulente

**Asset e composizione**

- Cinque tipologie riconoscibili, con fotografia della macchina corretta, titolo, descrizione e tag d'uso. Card Liquid Glass con scontorni e profondità, senza trasformare ogni box in un pannello identico.
- Proposta desktop da validare: griglia a sei colonne con tre card da due colonne nella prima riga e due da tre nella seconda; alternativa editoriale asimmetrica purché tutte le tipologie rimangano leggibili e nessuna card resti isolata per errore. Su tablet testare 2+2+1 con ultima card estesa oppure altra distribuzione bilanciata; mobile una colonna.
- Le card devono presentare stessa gerarchia informativa, non necessariamente stessa dimensione visiva. I tag non sono filtri interattivi salvo decisione UX specifica. Conservare il testo della nota sotto le card e la CTA consulenza.
- Eventuali approfondimenti: usare solo destinazioni verificate. Per Combinate il link è ancora aperto. Non usare `href="#"` o inventare sottocategorie. In assenza di destinazione, mantenere la card informativa; se approvato, la CTA contestuale può riportare al form con tipologia preselezionata.
- CTA consulenza verso il form, senza imporre acquisto/noleggio/usato.

### 05 — Le lavapavimenti più richieste

**Copy Lucia (pp. 3–4)**

Titolo: Le lavapavimenti più richieste dai nostri clienti

Intro: I modelli che installiamo di più nelle aziende come la tua.

| Modello | Tipologia | Larghezza di lavoro | Resa oraria (fino a) | Alimentazione | Serbatoi soluzione / recupero |
| --- | --- | --- | --- | --- | --- |
| Socaf MINI | Piccole | 34 cm | 680 m²/h | Batteria al litio 25,6 V | 1,2 l / 1 l |
| i-mop XL | i-mop | 46 cm | 1.800 m²/h | 2 batterie 24 V, 60–70 min ciascuna | 4 l / fino a 8 l |
| LA 500-30 | Uomo a terra | 51 cm | 1.850 m²/h | 24 V | 30 l / 33 l |
| LA 511-40 BT | Uomo a terra | 51 cm | 2.040 m²/h | Batteria 24 V, fino a 2 h | 40 l / 40 l |
| LA 560-67 B | Uomo a bordo | 56 cm | 3.000 m²/h | 24 V | 67 l / 66 l |
| Magna | Uomo a bordo | 100 cm | 6.300 m²/h (reale) | Batteria 36 V, fino a 7 h | 190 l / 195 l |

CTA per ogni modello: **Richiedi informazioni**.

**Composizione e confronto**

- Sei card su fondo bianco/neutro, dettagli rossi, foto ufficiali scontornate. Proposta desktop 3×2, tablet 2×3, mobile una colonna o due solo se tutte le specifiche restano leggibili. Nessun carosello obbligatorio per scoprire modelli o valori.
- Riprodurre il confronto della tabella strategica in forma di card con struttura identica. Stessa sequenza: foto, nome, tipologia, larghezza di lavoro, resa oraria, alimentazione, serbatoi soluzione/recupero, CTA. Allineare righe equivalenti e CTA, anche con testo su più righe. Etichette sempre visibili, unità coerenti, valori non troncati.
- Conservare proporzioni relative plausibili tra macchine; usare un'area immagine comune con `object-fit: contain`, non deformare o ritagliare componenti importanti. Non usare foto di modelli simili in sostituzione.
- La tabella di Lucia etichetta la resa come «fino a», ma per Magna indica «6.300 m²/h (reale)». Non normalizzare questo dato o convertirlo in massimo: mostrare la qualifica originale in preview e verificare comparabilità e natura dei valori prima della pubblicazione. Non dedurre batteria o autonomia dai soli 24 V dei modelli LA 500-30 e LA 560-67 B.
- CTA modello: raggiunge l'unico form con modello e tipologia associati, senza preselezionare arbitrariamente la formula commerciale. Nome del modello visibile e modificabile nel riepilogo.
- Fonti e schede: mantenere la tabella come dati strutturati della landing, registrare scheda ufficiale, versione, stato di verifica e asset per ogni modello. Evitare duplicazione dei dati in più file eseguibili.

### 06 — Per chi lavoriamo

**Copy Lucia (p. 4)**

Titolo: Una lavapavimenti per ogni modo di lavorare

Intro: Ogni settore ha i suoi tempi e i suoi spazi. Ecco come ti aiutiamo nel tuo.

| Settore | Testo | CTA |
| --- | --- | --- |
| Industria | Sopralluogo, demo e manutenzione programmata: puliamo i reparti senza fermare la produzione. | Richiedi un sopralluogo |
| Imprese di pulizia e facility | Macchine, noleggio, consumabili e assistenza prioritaria da un unico partner. Più efficienza, meno costi. | Richiedi una consulenza |
| HORECA | Lavapavimenti compatte e i-mop facili da usare, con detergenti e consumabili dallo stesso partner. | Parla con un consulente |
| Retail e GDO | Pavimenti impeccabili anche in orario di apertura, con noleggio, service e assistenza rapida. | Richiedi una soluzione |
| Logistica e grandi superfici | Lavapavimenti uomo a bordo per pulire grandi superfici senza rallentare i carrelli. | Richiedi una demo |

**Composizione e interazioni**

- Sezione a maggiore vocazione editoriale: interpretare le tavole della Brochure Industria V2 attraverso foto ambientate, glass con rifrazioni e macro-box rossi; non ripetere la griglia tipologie.
- Proposta da valutare: due elementi editoriali più ampi (Industria e imprese di pulizia/facility, target prioritari) e tre moduli secondari in una composizione asimmetrica su griglia comune. Tutti i settori devono rimanere riconoscibili, senza ordine di lettura confuso.
- Immagini autentiche, coerenti con il contesto e con il tipo di macchina realmente usato. CTA testuale o pulsante con contrasto appropriato allo sfondo; target touch ampio, niente affordance ambigua.
- Il DOCX dice «tipo di richiesta già compilato». Poiché il form usa quel nome per nuova/noleggio/usata, distinguere tecnicamente settore e intento dalla formula: la CTA imposta settore + azione, non sceglie una formula senza indicazione dell'utente. Confermare il mapping con Lucia/ADV (vedi §7).
- Sopralluoghi, demo e servizi prioritari richiedono validazione per sede/perimetro; mantenere il copy originale per revisione, non promettere in pubblicazione servizi non confermati.

### 07 — Noleggio e usato garantito + assistenza

**Copy Lucia (pp. 4–5)**

Titolo: Oltre all'acquisto, altre soluzioni per le tue esigenze

Card 1: Noleggio
Noleggi tutte le macchine del catalogo, senza immobilizzare capitale.
Breve termine, da 1 giorno a 6 mesi: formazione all'uso e assistenza con materiali di consumo incluse.
Full Rent, da 24 a 60 mesi: in più consegna e manutenzione, in un unico canone.
CTA: Richiedi preventivo

Card 2: Usato garantito
Risparmi senza rischi: le macchine usate sono revisionate nelle nostre officine, con garanzia da 3 a 12 mesi. Valutiamo anche la tua macchina vecchia.
CTA: Richiedi disponibilità

Fascia assistenza: Qualunque formula scegli, ti segue l'assistenza Socaf: pronto intervento, ricambi originali e manutenzione programmata. CTA: Parla con un consulente

**Composizione**

- Due macro-card affiancate su desktop, impilate su mobile con noleggio prima. Noleggio: rosso pieno, testi bianchi, prodotto scontornato, possibile fuoriuscita controllata dal box. Usato garantito: foto ambientata pertinente, superficie Liquid Glass, contrasto protetto.
- Pari dignità delle due formule, ma evidenza commerciale al noleggio; non aggiungere badge promozionali, prezzi o canoni non autorizzati. CTA del box rosso con contrasto (es. bianco/rosso da validare nel sistema).
- Evidenziare distintamente le due durate: breve termine 1 giorno–6 mesi; Full Rent 24–60 mesi. Non fondere i servizi inclusi delle due formule.
- Sotto: fascia assistenza a tutta larghezza, leggibile come beneficio trasversale. Pronto intervento, ricambi originali e manutenzione programmata; CTA consulenza verso il form.
- Noleggio preseleziona `rental`; usato `used`; assistenza registra l'intento di consulenza/assistenza senza modificare una formula già scelta.
- Verificare nome Full Rent, condizioni e servizi inclusi (anche materiali di consumo), garanzia usato 3–12 mesi, disponibilità per modello e claim «Risparmi senza rischi» prima del rilascio. Il master e il copy restano fonti, non conferme indipendenti.

### 08 — Domande frequenti

**Copy Lucia (pp. 5–6)**

**Come scelgo la lavapavimenti giusta per la mia superficie?**

Conta prima di tutto quanti metri quadrati devi pulire e quanti ostacoli ci sono. Per spazi piccoli e pieni di arredi vanno bene le piccole o l'i-mop. Per superfici medie conviene la uomo a terra, per magazzini e capannoni la uomo a bordo. Se non sei sicuro, un nostro consulente valuta con te gli spazi e il tipo di pavimento.

**Meglio a batteria o a cavo?**

La batteria ti lascia libero di muoverti senza prese e cavi tra i piedi. Il cavo è adatto ai lavori lunghi, quando hai sempre una presa vicina e non vuoi fermarti per ricaricare.

**Quanta superficie pulisce in un'ora?**

Dipende dal modello: la resa oraria cresce con la larghezza di lavoro e con la velocità. Trovi il dato in m²/h su ogni scheda macchina, oppure chiedilo al consulente.

**Quanto dura la batteria?**

Dipende dal modello e dal tipo di batteria: si va da circa un'ora delle lavapavimenti compatte fino a 7 ore delle uomo a bordo più grandi con batteria al litio. Trovi il dato su ogni scheda e ti aiutiamo a scegliere quella giusta per i tuoi turni.

**Si può usare anche all'esterno?**

Sì, alcune lavapavimenti uomo a bordo si possono equipaggiare con accessori per l'esterno, come lo spazzamento e la raccolta delle foglie. Per piazzali e aree esterne valuta anche le combinate, che spazzano e lavano in un solo passaggio.

**Che detergenti devo usare?**

Servono detergenti professionali adatti al tipo di sporco: alcalini, acidi, sgrassanti o disinfettanti. Vanno sempre usati secondo le istruzioni del produttore. Ti consigliamo noi quelli giusti per la tua macchina.

**Conviene comprarla, noleggiarla o prenderla usata?**

Se la userai ogni giorno per anni, l'acquisto è un investimento che resta tuo. Il noleggio a breve termine, da 1 giorno a 6 mesi, copre i picchi di lavoro con formazione e assistenza incluse. Con il Full Rent a lungo termine, da 24 a 60 mesi, hai anche consegna e manutenzione in un unico canone. L'usato garantito ti fa risparmiare, con garanzia da 3 a 12 mesi.

**Che assistenza è compresa?**

Ti seguiamo con pronto intervento, ricambi originali e manutenzione programmata, per evitare i fermi macchina. La stessa assistenza vale anche per le macchine usate e a noleggio.

**Composizione e comportamento**

- Accordion su fondo bianco o neutro; divisori e indicatori di apertura/chiusura rossi, titolo e risposta leggibili. Mostrare in review entrambi gli stati, senza aggiungere una nona FAQ.
- Proposta: tutte chiuse inizialmente, apertura indipendente (o single-open se previsto dal componente comune), transizione breve opzionale, `aria-expanded`, controllo con pulsante, tastiera e focus. Non nascondere le risposte agli utenti assistivi quando aperte; nessuna animazione obbligatoria.
- Mantenere il copy di Lucia. La nota editoriale sulla distinzione servizi inclusi/a contratto rimane esclusivamente nel registro interno. Verificare anche la qualificazione «batteria al litio» nell'FAQ autonomia con le schede e il divieto globale di generalizzare; non riscrivere autonomamente.

### 09 — CTA finale

**Copy Lucia (p. 6)**

Titolo: Più superfici pulite, in meno tempo

Testo: Dicci quanto è grande la tua superficie e come la pulisci oggi. Ti proponiamo la lavapavimenti giusta, da comprare, noleggiare o prendere usata garantita.

CTA: **Richiedi informazioni**.

**Composizione e comportamento**

- Macro-box rosso istituzionale, headline grande e ben gerarchizzata, fotografia prodotto scontornata, eventuale Glass Object ufficiale come raccordo con la hero, non come elemento dominante.
- Pulsante ad alto contrasto verso `#contatti`; conserva le informazioni già inserite. Non duplicare il form.
- Mobile: testo e CTA prioritari, prodotto visibile senza invadere il testo; sticky bar non sovrapposta.
- Footer essenziale: informazioni societarie, contatti e link legali validati, logo nelle varianti consentite. Nessun link fittizio o contenuto non confermato.

## 5. Direzione visiva specifica: costruire il master

Il PDF definisce i token ufficiali; per colori e font applica il master senza override locali: Socaf Red `#E4002B`, Socaf Blue `#0085CF`, Jet Black `#001E2A`, neutri e palette secondaria approvati; BC Novatica e Neue Haas Unica secondo i ruoli tipografici. Verifica file webfont, licenze e font effettivamente caricati. Non usare una sostituzione definitiva senza approvazione.

Riferimenti della brochure da tradurre in digitale:

- Tavole interne: alternanza tra ambienti industriali luminosi, macchine rosse ben riconoscibili, campi cromatici sfumati rosso/blu e forme fluide rifrangenti. Usa questo linguaggio per tipologie e settori, evitando di riprodurre le colonne strette e i testi verticali della stampa.
- Tavole esterne: composizioni editoriali, grandi superfici chiare, forme trasparenti con riflessi rossi/azzurri, gerarchie tipografiche forti e separatori fini. La hero e la chiusura devono richiamare questo carattere; la fascia trust e il noleggio devono esprimere il rosso pieno richiesto.
- Alternanza intenzionale: hero/glass → trust rosso → tipologie glass → confronto neutro → settori glass/rosso → offerte rosso/glass → FAQ neutre → chiusura rossa. Non fare una sequenza uniforme di card o una pagina con vetro ovunque.
- Glass funzionale (form) distinto da glass narrativo (tipologie/settori/usato) e da glass scultoreo (hero/chiusura). Niente rifrazioni invasive su testi, blur eccessivi o forme generiche non collegate alla VI.
- Design system prima in preview: stabilire token di radius, spacing, griglia, riflessi, opacità, bordi, ombre e stati a partire dai riferimenti reali. I valori digitali proposti non sono misure ufficiali della brochure. Documentare decisioni e approvarle in G3.

## 6. Responsive e comportamento mobile

| Area | Desktop | Mobile |
| --- | --- | --- |
| Hero/form | Layout integrato, form subito visibile | H1, visual compatto e form vicino; niente lunga intro |
| Trust | Fascia in gruppi leggibili | Gruppi bilanciati, tutti visibili |
| Tipologie | 5 card bilanciate, proposta 3+2 | Una colonna; tag a capo senza overflow |
| Modelli | 3×2, allineamento specifiche | 1 colonna preferita; 2 soltanto se testato; niente carosello |
| Settori | Composizione editoriale asimmetrica | Ordine di lettura lineare e CTA visibili |
| Offerte | Due macro-card e fascia assistenza | Impilate, noleggio prima |
| FAQ/finale | Accordion, box rosso | Touch, contenuti senza zoom, CTA raggiungibile |

Sticky bar mobile con **Richiedi informazioni** (azione principale), **Chiama**, **WhatsApp**. Un solo form; gestione safe-area, tastiera, focus, cookie banner se presente e padding inferiore in base all'altezza reale. Testare a 1440, 1280, 768, 390, 360 e 320 CSS px, anche altezze desktop diverse. Evitare tagli, card orfane, sovrapposizioni e scroll orizzontale. Ridurre glass e motion secondo necessità; conservare contrasto e identità. Applicare gli standard accessibilità/performance del CLAUDE.md.

## 7. Contratto CTA, form e tracking della landing

Utilizza handler condiviso dal master. I nomi delle chiavi qui sotto sono proposti, non una specifica CRM approvata. `landing_family=lavapavimenti` sempre. Distinguere `offer_type` (nuova/noleggio/usata), `request_type` (intento), `model_id`, `type_id`, `sector_id`, `cta_source`. I campi di contesto devono restare visibili/modificabili, senza perdere dati inseriti.

| Provenienza | Contesto da impostare | Formula commerciale |
| --- | --- | --- |
| Header/hero, CTA generica, sticky, finale | Origine della CTA; focus/scroll a form | Conserva scelta |
| CTA consulenza dopo tipologie | `request_type=consultation` | Conserva scelta |
| Tipologia (solo se CTA approvata) | `type_id` della tipologia | Conserva scelta |
| Socaf MINI, i-mop XL, LA 500-30, LA 511-40 BT, LA 560-67 B, Magna | `model_id` + tipologia relativa | Conserva scelta |
| Industria | `sector_id=industria`, `request_type=site_visit` | Conserva scelta |
| Imprese di pulizia e facility | `sector_id=facility`, `request_type=consultation` | Conserva scelta |
| HORECA | `sector_id=horeca`, `request_type=consultation` | Conserva scelta |
| Retail e GDO | `sector_id=retail-gdo`, `request_type=solution` | Conserva scelta |
| Logistica e grandi superfici | `sector_id=logistica`, `request_type=demo` | Conserva scelta |
| Richiedi preventivo (noleggio) | `request_type=quote` | `rental` |
| Richiedi disponibilità (usato) | `request_type=availability` | `used` |
| Fascia assistenza | `request_type=assistance` | Conserva scelta |
| Chiama | `tel:` numero verificato | Non applicabile |
| WhatsApp | Link autorizzato | Non applicabile |

Testare combinazioni e contesti incompatibili: ad esempio se si cambia modello/tipologia non lasciare uno stato contraddittorio. Se si cambia intenzione, aggiornare solo i campi pertinenti, segnalando eventuali reset. Non perdere nome, azienda, contatti o messaggio. Evitare prefill occulto, nessun invio automatico al click.

Evento primario `Ads_form_submit` solo dopo risposta reale positiva, una volta per lead. Separare le richieste rental mediante attributo/evento concordato ADV, senza duplicare la conversione. Click telefono/WhatsApp separati; niente PII in analytics. In mockup eventi simulati e stato conferma dichiaratamente dimostrativo; niente endpoint/CRM/GTM reali finché non approvati. Conservare la gestione del consenso e il mapping UTM secondo master e decisioni sviluppo/ADV.

## 8. Inventario degli asset da reperire

| Gruppo | Asset necessario | Stato iniziale |
| --- | --- | --- |
| Header/footer/trust | Logo SOCAF, Bottoni, Tecno-Clean, varianti ufficiali; eventuali icone/certificazioni autorizzate | Da verificare nel repository/archivio |
| Hero | Foto ambientata di lavapavimenti in uso, crop desktop/mobile, eventuale scontorno e asset glass ufficiale | Da individuare |
| Tipologie | 5 immagini rappresentative: Piccole, Uomo a terra, Uomo a bordo, Combinate, i-mop | Da individuare |
| Modelli | 6 foto ufficiali scontornate, una per modello della tabella §4 | Cartella Basecamp indicata, disponibilità da verificare |
| Settori | 5 foto ambientate coerenti con industria, facility, HORECA, retail/GDO e logistica | Da individuare |
| Noleggio | Foto ufficiale prodotto scontornato | Da individuare |
| Usato | Foto ambientata pertinente alle macchine revisionate | Da individuare |
| CTA finale | Foto ufficiale scontornata, eventuale glass object | Da individuare |
| Sistema | Webfont autorizzati, icone, forme glass, eventuali texture originali | Audit G0/G1 |

L'inventario indica ruoli, non un obbligo di creare immagini tutte diverse o un conteggio definitivo di file. Riutilizzare asset dove coerente, evitare ripetizioni evidenti. Per ciascun asset: percorso, fonte, modello/settore, risoluzione, diritti, crop, alt, destinazione e stato. Non usare immagini della brochure ritagliate come foto prodotto se non sono asset approvati. Se mancano immagini, indicare il materiale da richiedere al grafico e mantenere placeholder solo in preview privata.

## 9. Questioni aperte e validazioni prima della pubblicazione

Il documento di Lucia, p. 2, presenta i seguenti stati (trascrizione interna; la spunta indica lo stato nel documento, non una verifica eseguita da Claude):

- ☑ La fusione Socaf, Bottoni e Tecno-Clean si può già comunicare sulle landing?
- ☑ Socaf sceglie i 5 o 6 modelli più richiesti e ci manda le schede tecniche.
- ☑ Il noleggio vale anche per le lavapavimenti piccole e combinate? Oggi lo citiamo solo per uomo a terra, uomo a bordo e i-mop.
- ☐ Le combinate non hanno ancora una pagina sul sito: dove atterra la card?
- ☑ Durate del noleggio (breve, stagionale, lungo termine): giorni e mesi esatti.
- ☐ I servizi sopralluogo e demo, citati nelle card target, sono disponibili su tutte le sedi?

| ID | Questione | Gestione |
| --- | --- | --- |
| L01 / Q01 | 40.000 clienti nel copy vs 50.000 clienti attivi per il sito | Confermare dato e definizione; non pubblicare numero non risolto |
| L02 / Q02 | Link Combinate e altre destinazioni tipologie | Non inventare URL, confermare percorso e modalità approfondimento |
| L03 / Q03 | Demo/sopralluoghi su tutte le sedi; assistenza prioritaria | Verificare disponibilità e promesse nel copy settori |
| L04 / Q04 | Full Rent: nome e descrizione; materiali di consumo e servizi | Allineare il sito, preservando la nota originale: [allineare nome e descrizione del Full Rent con il nuovo sito] |
| L05 / Q05 | Cosa è compreso nell'assistenza, usato e garanzia | Nota originale: [verificare cosa è incluso nel prezzo e cosa è a contratto]; confermare condizioni |
| L06 / Q06 | Sei modelli e dati tecnici; Magna resa reale vs massima, FAQ autonomia, certificazioni | Confrontare con schede e conferme cliente; non cambiare valori a intuito |
| L07 / Q07 | Disponibilità immagini, loghi, forme glass, font autorizzati | Inventario asset e richiesta materiale mancante |
| L08 / Q08 | Ricontatto entro 48 ore nel copy vs contatto 12–24 h nel percorso commerciale del brief | Chiarire differenza SLA interno/promessa esterna |
| L09 / Q09 | Numero verde, numero WhatsApp, testo/link privacy, footer, invio form e tracking | Validare contatti e integrazioni; mockup isolato |
| L10 | Noleggio tutte le tipologie e condizioni effettive; il DOCX riporta spunta ma cita la precedente limitazione | Confermare portata del claim «Noleggi tutte le macchine del catalogo» e disponibilità per modello |
| L11 | Tipo di richiesta form vs intento di CTA settore | Confermare mapping separato con UX/copy/ADV |
| L12 | Griglia modelli al posto della tabella del brief strategico | Usare la proposta 3×2, verificare equivalenza di confronto e approvare in G3 |

Le note e i conflitti non devono bloccare la progettazione di layout reversibili. Nessuna annotazione tra parentesi quadre, dato provvisorio non approvato, placeholder o claim non verificato nella build pubblicabile. Aggiornare `docs/open-questions.md`, indicare owner e stato, riportare nel resoconto le decisioni non ancora autorizzate.

## 10. Workflow, deliverable e Definition of Done

### G1 — Analisi prima di implementare

- Controlla G0: repo/remote, stack, stato Git, riferimenti, `brand-audit.md` e asset. Non cambiare stack senza motivo.
- Mappa i copy esatti, fonti, nove sezioni, componenti, contesto CTA, immagini e dati tecnici. Presenta schema desktop/mobile e proposta di ritmo visivo con scelte reversibili e criticità.
- Definisci quali componenti sono shared, quali configurazioni appartengono alla landing, quali asset mancano. Aggiorna i registri globali senza duplicazioni. Attendi via libera G1 previsto dal CLAUDE.md.

### G2 — Implementazione della landing master

- Costruisci/riusa token e primitive comuni (button, typography, container, red block, glass surface/visual/object) e componenti header, hero, lead form, trust, type grid, product comparison, sectors, offers, assistance, FAQ, final CTA, sticky bar e footer.
- Contenuto della lavapavimenti in configurazione locale strutturata (schema/nomi adattati allo stack); non hardcodare testi, prodotti e CTA in componenti riusabili. Contenuto globale, asset e logica comuni in un'unica fonte; separare dati tecnici e note editoriali dal bundle pubblico.
- Verifica la resa reale in browser, non soltanto il markup. Produci preview desktop/mobile e screenshot delle nove sezioni, della hero senza scroll, di tutte le CTA e degli stati form/FAQ. Documenta fallback se mancano asset o strumenti.
- Effettua test di build/lint disponibili, console, keyboard/focus, touch, prefill, overflow, contrasto e performance. Non simulare esiti di test non eseguiti.

### G3 — Review e congelamento master

- Consegna a Sara per feedback; non definire la VI digitale come approvata finché non ricevi conferma. Aggiorna `docs/design-system.md` con token, esempi d'uso, varianti, limiti glass, griglie, responsive e componenti consolidati; aggiorna `docs/decisions.md`, `docs/asset-register.md`, `docs/open-questions.md`, `docs/tracking.md` e handoff secondo master.
- Dopo approvazione esplicita, contrassegna il master come v1 e documenta come creare una nuova landing cambiando soltanto contenuti/configurazioni e moduli autorizzati. Non implementare automaticamente le altre cinque: attendi i relativi BRIEF.

### Checklist di accettazione specifica (in aggiunta a quella globale)

- [ ] H1 esatto, UVP e foto lavapavimenti; form visibile nella prima schermata desktop di riferimento, mobile con accesso rapido.
- [ ] 9 sezioni, 5 tipologie, 6 modelli, 5 settori, 2 formule, fascia assistenza, 8 FAQ; header/footer comuni.
- [ ] Tutti i copy Lucia trascritti correttamente, con note interne separate; nessuna riscrittura o dato inventato.
- [ ] Confronto tecnico omogeneo, 4 gruppi di specifiche (larghezza, resa, alimentazione, serbatoi), qualifiche e unità integre, foto esatta per modello.
- [ ] Ritmo visivo coerente con entrambe le brochure, rosso pieno vs Liquid Glass, sezioni 05/08 neutre e layout 04/06 chiaramente distinti.
- [ ] Cinque card bilanciate a tutti i breakpoint, sei modelli accessibili senza carosello, nessuna card orfana o testo troncato.
- [ ] Ogni CTA raggiunge il form o il contatto autorizzato con contesto corretto; niente perdita di input, nessuna formula arbitraria.
- [ ] Sticky mobile funzionante, form e submit non coperti, FAQ e controlli accessibili, fallback glass leggibile.
- [ ] Stati form testati senza invio reale; no PII/analytics reali in preview; tracking rental documentato.
- [ ] Registro questioni/asset aggiornato; blocchi pubblicazione espliciti; report Git, preview e screenshot realmente disponibili.
- [ ] Design system e componenti condivisi documentati; nessuna altra landing implementata e nessun deploy non autorizzato.

**Output per ogni consegna:** branch/commit effettivo, elenco file modificati, URL o percorso preview reale, screenshot, verifiche eseguite/non eseguite, limiti, materiali da richiedere e decisioni da approvare. Non dichiarare G3 concluso senza approvazione.
