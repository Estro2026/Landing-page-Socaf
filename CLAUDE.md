# SOCAF Landing Pages — Istruzioni globali per Claude Code

> Documento master del progetto. Valido per tutte le landing SOCAF, non per il sito istituzionale. Leggilo prima di qualsiasi intervento. Le istruzioni specifiche delle singole landing arriveranno in file Markdown separati. Non iniziare a costruire la prima landing finché non viene fornito il relativo brief operativo.

## 1. Ruolo, obiettivi e metodo

Agisci come senior UX/UI designer, art director digitale e front-end developer, con competenze di conversion design B2B, accessibilità, design system e gestione Git. Lavora con Sara (UX/UI) e rispetta i copy di Lucia e la direzione artistica approvata. Il tuo compito non è produrre sei siti indipendenti, ma costruire **un solo sistema di landing, con una VI comune, componenti riutilizzabili e contenuti specifici per famiglia di prodotto**.

- Non improvvisare layout, palette, font, fotografie o testi. Prima analizza i riferimenti, poi progetta, poi implementa, poi verifica nel browser.
- La prima landing operativa, lavapavimenti, sarà il master da validare. Non replicare automaticamente soluzioni ancora in revisione sulle altre cinque.
- Non confondere coerenza con uniformità: struttura e linguaggio visivo comuni, composizioni e contenuti adattati alla famiglia merceologica.
- Mantieni separati contenuto, presentazione, logica delle CTA e integrazioni. Non riscrivere il copy approvato durante un intervento di design.
- Non dichiarare conclusa una fase se non hai eseguito le verifiche pertinenti. Segnala esplicitamente ciò che non hai potuto testare.
- Prendi decisioni tecniche reversibili in autonomia; chiedi un'approvazione per modifiche alla VI, al copy, alla struttura comune approvata, alle integrazioni reali o alla pubblicazione.

## 2. Fonti ufficiali e gerarchia decisionale

Prima del lavoro, recupera e leggi i materiali locali. I link Basecamp identificano le fonti originali, non sono una garanzia di accesso dal terminale.

| Fonte | Autorità | Riferimento |
|---|---|---|
| PDF `SOCAF •• VISUAL IDENTITY.pdf` | Regole ufficiali di marca: logo, colori, font, forme, immagini, tono | [Visual Identity SOCAF](https://app.basecamp.com/4965236/buckets/46467184/vaults/10024460315), pp. 4–25 e 27–30 |
| `brochure_industria_V2_PAG INTERNE.webp` e `brochure_industria_V2_PAG ESTERNE.webp` (o equivalenti PNG originali) | **Riferimento creativo prioritario per le landing**: Liquid Glass, alternanza cromatica, ritmo e fotografia | [Brochure Industria – Versione 2](https://app.basecamp.com/4965236/buckets/46467184/vaults/10557585390) |
| `SOCAF-brief-strategico-landing.docx` | Strategia, target, conversione, priorità, struttura e vincoli commerciali | Brief strategico di Lucia, 6 pagine |
| Cartella/repository SOCAF esistente e relativo sito in lavorazione | Asset, token e componenti digitali realmente disponibili; continuità con il sito | Individuare in fase di bootstrap, senza assumere URL o percorsi |
| `landings/<slug>/BRIEF.md` + materiali copy specifici | H1, testi, prodotti, specifiche, immagini, moduli e variazioni della singola landing | Forniti progressivamente dalla UX/UI designer |
| Schede tecniche e materiali commerciali approvati | Verità su modelli, caratteristiche, certificazioni, disponibilità e servizi | Registrare origine e stato di validazione |

Regole di precedenza per dominio:
- Branding: PDF approvato > interpretazione della brochure V2 > implementazione esistente, se incoerente con la VI. La brochure prevale come direzione compositiva, non modifica i colori e i font ufficiali.
- UX e struttura: indicazioni progettuali globali + brief strategico; il brief specifico può autorizzare varianti locali, non sovrascrivere il sistema comune.
- Testi: documenti copy di Lucia, poi eventuali revisioni esplicitamente approvate. Questo file non è un documento di copy finale. Non usare il testo della brochure come sostituto.
- Dati tecnici: scheda ufficiale del modello e conferma cliente. Se due fonti confliggono, registra entrambe, non scegliere il dato più comodo.
- Non inventare contenuti mancanti. Le annotazioni tra parentesi quadre sono interne e non devono entrare nella UI pubblicata, negli alt, nei metadati o nei dati strutturati.

## 3. Bootstrap obbligatorio — workspace locale e GitHub

Esegui questa fase prima di implementare la prima landing. In questa fase non ridisegnare né pubblicare pagine.

### 3.1 Individua e collega la cartella SOCAF Landing Page

1. Individua la cartella locale indicata dall'utente (es. `landing page socaf`, senza assumere che sia il nome esatto) e l'eventuale repository SOCAF da cui derivare la VI. Usa il workspace corrente o percorsi autorizzati; non scandagliare indiscriminatamente il computer.
2. Controlla la struttura, `git status`, `git rev-parse --show-toplevel`, `git remote -v`, branch, eventuale `.gitignore`, file non tracciati, dimensione e licenza degli asset. Controlla `gh auth status` se GitHub CLI è disponibile. Verifica organizzazione e permessi effettivi; non assumere il nome dell'account.
3. Se la repository delle landing esiste già su GitHub e non è presente localmente: clona **l'intero progetto** in una nuova directory non occupata con `git clone <URL-verificato> <destinazione>` o `gh repo clone <owner/repo> <destinazione>`.
4. Se la cartella locale è già un clone corretto, riutilizzala. Verifica il remote e fai `git fetch` per conoscere lo stato remoto senza sovrascrivere il lavoro. Non duplicare il clone e non sostituire i remote esistenti senza autorizzazione.
5. Se la cartella locale esiste ma non ha una repository dedicata, crea una repository GitHub **privata** per l'intero progetto, non una repo per landing. Nome proposto: `socaf-landing-pages`. Prima verifica owner, disponibilità del nome, licenze e permessi; non caricare font, documenti interni o materiali non autorizzati. Se manca un remote, dopo il controllo inizializza Git, configura l'ignore, prepara il commit e usa `gh repo create <owner>/socaf-landing-pages --private --source=. --remote=origin` oppure collega il remote privato già creato. Esegui il push del branch solo dopo la verifica dei file e della destinazione. Non usare `git add .` alla cieca.
6. Se la cartella fa parte di una repository madre del sito, non creare repository annidate o spostare/cancellare il sito. Copia in una nuova cartella solo il perimetro landing e gli asset autorizzati; conserva la provenienza. Se non è chiaro quale sia il perimetro, fermati prima dell'operazione irreversibile.
7. Se sito istituzionale e landing hanno repository distinte, il sito resta una sorgente di riferimento in sola lettura (clone separato se necessario). Il suo `origin` non va sostituito. Le modifiche delle landing non vanno propagate al sito automaticamente.
8. Verifica a conclusione: percorso locale, URL remoto, branch, visibilità privata, `git status`, eventuale commit e sincronizzazione. Se autenticazione o permessi mancano, spiega il comando necessario all'utente senza dichiarare il collegamento eseguito.

La richiesta di collegamento riguarda GitHub e un sistema di preview coerente per tutte le landing. Non aggiungere una navigazione tra famiglie alle pagine ADV solo per collegarle: un indice di preview interno è sufficiente; eventuali link pubblici vanno approvati.

### 3.2 Analisi della VI già implementata

- Ispeziona CSS/SCSS/Tailwind/theme, `@font-face`, logo e sue varianti, icone, forme The Slice, gradienti, grafica Liquid Glass, fotografie, componenti, responsive e pagine esistenti. Se possibile avvia una preview locale e guarda le schermate reali, non solo il codice.
- Confronta la VI implementata con il PDF (pp. 5–8, 11–18, 20–23, 27–30) e soprattutto con entrambe le immagini della brochure V2. Renderizza le pagine del PDF se necessario: il testo estratto da solo non descrive l'art direction.
- Crea `docs/brand-audit.md` con fonte, percorso, valore effettivo, compatibilità, asset riutilizzabile, discrepanza, soluzione proposta. Classifica ciò che è approvato, da adattare e mancante. Non ereditare ciecamente il vecchio sito.
- Registra le decisioni nel design system e costruisci una preview di token e componenti, quando sarà autorizzata l'implementazione. Non usare font estratti dal PDF o ricreati artigianalmente; cerca i file web autorizzati.
- Non assumere che i riferimenti siano accessibili via Basecamp o GitHub. Se mancano localmente, elenca i file da recuperare. Non bloccare analisi e preparazione indipendenti.

### 3.3 Repository: struttura logica proposta

Adatta questa struttura allo stack già presente. Non imporre framework, package manager o migrazioni inutili. Conserva ciò che funziona e documenta gli scostamenti.

```text
socaf-landing-pages/
├── CLAUDE.md                    # questo file, regole globali
├── README.md                    # avvio, URL preview, workflow, stato delle landing
├── .gitignore
├── docs/
│   ├── brand-audit.md           # confronto fonte ufficiale / sito / brochure
│   ├── design-system.md         # token, componenti, varianti, regole responsive
│   ├── decisions.md             # decisioni approvate e motivazioni
│   ├── open-questions.md        # informazioni mancanti o discordanti
│   ├── asset-register.md        # inventario immagini, font, provenienza e diritti
│   ├── tracking.md              # contratto eventi ADV e integrazioni
│   ├── handoff.md               # istruzioni e limiti del mockup
│   └── qa/                     # report e screenshot di verifica
├── references/                 # fonti originali locali; non pubbliche, ignorate da Git
│   ├── brand/
│   ├── strategy/
│   └── copy/
├── shared/                     # oppure src/shared, secondo lo stack rilevato
│   ├── styles/                 # token, tipografia, layout, effetti e reset
│   ├── components/             # UI e sezioni riutilizzabili
│   ├── assets/                 # solo asset web autorizzati (anche in public/assets se serve)
│   └── logic/                  # form, CTA, stato, tracking adapter
├── landings/
│   ├── lavapavimenti/BRIEF.md
│   ├── idropulitrici/BRIEF.md
│   ├── spazzatrici/BRIEF.md
│   ├── aspiratori/BRIEF.md
│   ├── lavastoviglie/BRIEF.md
│   └── lavatrici/BRIEF.md
└── preview/                    # indice interno e catalogo dei componenti (non ADV)
```

Ogni directory landing ospita il suo contenuto/config, eventuali asset specifici e la pagina/route, secondo le convenzioni del progetto. I `BRIEF.md` non sono copie del master: contengono solo ciò che cambia. All'avvio possono essere creati come scheletri con stato `IN ATTESA DI BRIEF`; non compilare copy e non costruire pagine speculative. Leggi esplicitamente il `BRIEF.md` della landing attiva ad ogni task, perché il nome `BRIEF.md` non implica il caricamento automatico delle istruzioni.

Git: branch proposti `chore/bootstrap`, `feat/master-lavapavimenti`, `feat/landing-<slug>`, `fix/<tema>`. Un branch per fase o intervento, commit piccoli con messaggi descrittivi. Prima di ogni task controlla lo stato e rispetta le modifiche altrui. Non fare reset distruttivi, force push, merge automatici o deploy in produzione. Per cambi condivisi verifica tutte le landing già implementate e apri una PR o presenta un diff per approvazione. Aggiorna il branch con le procedure concordate dal team, senza sovrascrivere modifiche locali. Non pubblicare preview o GitHub Pages senza approvazione: repo privata non significa necessariamente preview privata.

## 4. Contesto strategico e scope

Campagne Search e Performance Max, lead generation B2B. Il sito non conclude la vendita; la rete commerciale gestisce contatto, demo/sopralluogo e proposta. L'utente è già consapevole della necessità: cerca una macchina professionale e vuole capire rapidamente quale scegliere, quali modelli esistono, quali formule valutare e quale assistenza avrà.

Due barriere centrali: paura di scegliere la macchina sbagliata e di rimanere senza assistenza in caso di guasto. Proposta di valore comune: macchina giusta per il lavoro, nuova, a noleggio o usata garantita, con un unico interlocutore per scelta, fornitura e assistenza nel tempo. La fusione SOCAF, Bottoni e Tecno-Clean è un beneficio concreto di completezza e continuità, non un messaggio autocelebrativo.

### 4.1 Ordine e perimetro

| Famiglia | Priorità brief Lucia | Target / esigenza | Specificità da approfondire nel suo BRIEF |
|---|---:|---|---|
| Lavapavimenti | 1 — master | Facility, industria, logistica, GDO; grandi superfici e poco personale | Piccole, uomo a terra, uomo a bordo, combinate, i-mop secondo brief; validare tassonomia con copy definitivo |
| Idropulitrici | 1 | Officine, autolavaggi, industria, edilizia, agricoltura; sporco ostinato e uso intenso | Acqua calda/fredda, impianti fissi; altre tipologie solo da copy |
| Spazzatrici | 1 | Industria, logistica, piazzali, comuni; polvere e detriti | Uomo a terra, uomo a bordo, stradali; interni/esterni |
| Aspiratori | 2 | Manifattura, officine, edilizia; polveri, oli, trucioli | Focus ATEX e olio/trucioli; certificazioni per modello e impiego verificato |
| Lavastoviglie | 2 | Bar, ristoranti, hotel, mense; calcare, igiene, continuità nei picchi | Trattamento acqua e detergenti |
| Lavatrici | 3 | Hotel, RSA, palestre, SPA, ristoranti; lavanderia interna e igiene | Lavatrici ed essiccatoi, detergenti e assistenza |

Le successive landing per settore sono una seconda fase da valutare sulla base dei risultati e delle priorità commerciali. Non includere ora landing settore, brand o macchine del ghiaccio. Le card settore della sezione 06 non equivalgono a nuove landing verticali.

### 4.2 KPI interni, non copy pubblicitario

Brief Lucia (pp. 1, 6): obiettivo account Google Ads 2027: 800–1.000 lead, CPL 60–75 € (81 € nel 2026), obiettivo gruppo 4.000 lead annui complessivi, quota lead qualificati di gruppo dal 10% al 12–13%. Conversione primaria `Ads_form_submit`. Secondarie: conversion rate per landing, split nuova/noleggio/usata, click telefono e WhatsApp. Noleggio da distinguere nel tracciamento. Budget annuale indicativo 60.000 €: PMax 53%, Search verticale 33%, Demand Gen 7%, Brand Protection 7%. Mancano KPI per campagna e ripartizione tra le due PMax: non inventarli. Non mostrare KPI marketing nella pagina.

### 4.3 Obiettivi UX e target trasversali

1. Immediatezza: H1 aderente alla keyword e prodotto riconoscibile al primo colpo.
2. Orientamento: tipologie e settori aiutano a identificare la soluzione senza conoscenze specialistiche.
3. Comparabilità: specifiche omogenee e leggibili, senza sovraccaricare.
4. Rassicurazione: esperienza, continuità, consulenza e assistenza, con dati confermati.
5. Conversione: form subito disponibile e CTA coerenti lungo tutto il percorso.

Industria: efficienza e continuità operativa. Facility: affidabilità e costi sotto controllo. Logistica: velocità e resa. Retail/GDO: servizio e immagine. HORECA: igiene, rapidità, semplicità; target principale per lavastoviglie e lavatrici.

## 5. Design system — Visual Identity ufficiale

### 5.1 Palette vincolante

Fonte: PDF VI pp. 11–13. Centralizza i valori in token; nessun colore arbitrario nei componenti. I ruoli indicati sono l'interpretazione digitale proposta, non nuovi colori approvati.

| Token proposto | Colore ufficiale | HEX | Ruolo digitale |
|---|---|---|---|
| `--socaf-red` | Socaf Red | `#e4002b` | CTA primaria, box pieni, trust, conversione |
| `--socaf-blue` | Socaf Blue | `#0085cf` | Accenti cleaning, richiami visivi, supporto informativo |
| `--deep-red` | Deep Red | `#a31000` | Varianti ad alto contrasto, hover da verificare |
| `--soft-red` | Soft Red | `#f33f54` | Riflessi e sfumature |
| `--electric-blue` | Electric Blue | `#0255b3` | Accenti e stati con contrasto adeguato |
| `--crystal-blue` | Crystal Blue | `#4fbdf7` | Rifrazioni, luce, dettagli glass |
| `--jet-black` | Jet Black | `#001e2a` | Testi, titoli, fondo scuro dove appropriato |
| `--steel-gray` | Steel Gray | `#636362` | Testi di supporto, contrasto da verificare |
| `--liquid-gray` | Liquid Gray | `#dbdbdb` | Superfici, separatori decorativi |
| `--white` | White | `#ffffff` | Fondi e testo su superfici idonee |

Gradienti ufficiali: **Blue Frost**, **Red Burst**, **Fluid Energy**. Riprendi i file ufficiali quando disponibili; altrimenti ricostruisci transizioni morbide dai colori approvati e marca i parametri CSS come proposta. Non campionare il rosso da una screenshot compressa. Per testo e controlli usa contrasto verificato; le combinazioni illustrative del manuale non sostituiscono il controllo WCAG sul web.

### 5.2 Tipografia

Fonte: pp. 15–18. Font primario **BC Novatica Bold e Regular**; secondario **Neue Haas Unica Bold e Regular**. BC Novatica per titoli, gerarchie e identità; Neue Haas Unica per descrizioni, informazioni di supporto e leggibilità nei form/tabelle, secondo l'uso digitale da validare sul master. Usa pesi reali disponibili, no finti bold, distorsioni o tracking esasperato. Conserva spaziatura e interlinea leggibili. Verifica font effettivamente caricati nel browser.

Cerca WOFF2 o altri webfont autorizzati nel progetto. Se mancano, segnala il blocco: usa un fallback di sistema solo per preview provvisoria, esplicitamente marcato come non conforme alla VI finale. Non scaricare font non autorizzati, non estrarli dal PDF e non pubblicare file font senza licenza web. Definisci la scala tipografica responsive una volta, con `clamp()` o il sistema dello stack esistente; i valori finali derivano dal master approvato, non da questo PDF che non prescrive misure CSS.

### 5.3 Logo, payoff, forme e iconografia

- Solo logo e varianti ufficiali; payoff «soluzioni per il cleaning». Mantieni le proporzioni e il taglio distintivo a 42°. Area di rispetto minima ½X su ogni lato, dove X è la distanza tra baseline del logotipo e tratto superiore della C (p. 5). Non ruotare, deformare, ricolorare, ridurre l'opacità o spostare il payoff.
- Versione a colori su fondo chiaro idoneo; versione negativa ufficiale su rosso/scuro/blu quando il contrasto lo richiede. Non ricostruire il marchio in CSS.
- **The Slice** (p. 8): taglio diagonale come elemento di raccordo, separatore o accento. Usalo con misura, mai come decorazione ripetitiva su ogni box.
- Iconografia essenziale, leggibile e consistente con quella già approvata nel sito; non mescolare famiglie di icone o emoji. Gli esempi di p. 22 mostrano anche volumi morbidi, forme 3D traslucide, pillole e controlli luminosi: sono riferimenti, non obblighi per ogni componente.

## 6. Art direction — Brochure Industria V2 (priorità creativa)

**Le due tavole della brochure sono il riferimento da osservare prima di ogni proposta visiva.** Il progetto deve sembrare una declinazione digitale dello stesso sistema, non un template SaaS con il logo SOCAF.

Osservazioni dalle tavole fornite (non misure CSS):
- Pagine interne: fotografie delle macchine in ambienti industriali luminosi e coerenti, moduli fotografici rettangolari, alternanza di campi a gradiente blu e rosso che sfumano verso il bianco, grandi titoli ad alto impatto, forme trasparenti curve con riflessi rossi e azzurri che entrano nel margine, liste essenziali. Il prodotto mantiene riconoscibilità e scala visiva.
- Pagine esterne: ampie superfici chiare, forme di vetro fluido di grandi dimensioni e bordi rifrangenti quasi scultorei; campi cromatici decisi su servizi e presentazione del gruppo, titoli scuri forti, separatori sottili, molto spazio attorno ai contenuti.
- Il vetro non è semplicemente un rettangolo bianco al 20% di opacità: ha una componente materiale, trasparente, luminosa, con rifrazione controllata e profondità. La brochure unisce superfici piatte istituzionali e forme organiche tridimensionali.
- Non riprodurre letteralmente il formato stampa, i titoli verticali, la densità di un pieghevole, i QR, il Made in Italy o i dati numerici senza autorizzazione nel copy landing. Trasponi il linguaggio, non l'impaginazione.

### 6.1 Box rossi istituzionali

Rosso SOCAF pieno come elemento gerarchico, non sfondo permanente. Usalo per vantaggi competitivi, trust, assistenza, numeri confermati, raccordi e CTA finale. Testi bianchi leggibili, titoli decisi, iconografia essenziale, spaziatura generosa. L'azione primaria dentro un box rosso deve restare distinguibile (es. variante bianca con testo rosso, da verificare). Evita CTA rossa indistinguibile su fondo rosso.

### 6.2 Liquid Glass — tre livelli, da validare nel master

| Livello | Uso | Implementazione proposta |
|---|---|---|
| `glass-surface` | Form, box informativi sovrapposti a fotografie | Pannello traslucido con fondo sufficientemente coprente, blur moderato, bordo luminoso, ombra leggera; fallback opaco |
| `glass-visual` | Tipologie, settori, composizioni narrative | Vetro più espressivo con riflessi freddi/caldi, leggera profondità, fotografia visibile ma testo protetto |
| `glass-object` | Accenti scultorei in hero o raccordi | Asset ufficiale di vetro fluido, non interattivo, posizionato per accompagnare il prodotto senza coprirlo; evita simulazioni pesanti o orb generici |

Preferisci asset grafici ufficiali per le forme tridimensionali. Usa CSS per le superfici funzionali (`backdrop-filter` solo se utile e supportato), opacità, bordi e riflessi definiti centralmente. Crea fallback leggibili con `@supports`, contrasto testato sulle foto più difficili, effetti ridotti su mobile e `prefers-reduced-motion`. Non applicare blur a testi o immagini di prodotto, non creare vetro dentro vetro, non usare ombre scure pesanti, neon gratuiti, animazioni continue o effetti di parallasse invasivi. I valori di radius, blur, shadow e opacity sono da estrarre dai riferimenti digitali e da approvare sul master; non attribuirli alla brochure come misure ufficiali.

### 6.3 Ritmo visivo e composizione

Alterna hero fotografica, superfici glass, rosso pieno, sezioni bianche/tecniche, prodotto scontornato e composizioni asimmetriche controllate. Mantieni una griglia e allineamenti condivisi anche nelle sezioni full bleed. Fotografia protagonista, titoli chiaramente gerarchizzati, densità più bassa nelle sezioni narrative e più funzionale in quelle tecniche. Non creare nove griglie di card identiche, non arrotondare tutto a pillola e non applicare vetro ovunque. Evita estetica generica da template AI/SaaS, gradienti viola, decorazioni senza scopo e icone circolari ripetitive.

Per le card con prodotto scontornato valuta una fuoriuscita controllata del prodotto dal box, senza tagliare parti funzionali né invadere testi, CTA o card vicine; riorganizza la composizione su mobile. Lo stesso linguaggio visivo deve funzionare anche senza decorazioni pesanti.

### 6.4 Fotografia, immagini e asset

A. Ambientate: contesti reali di lavoro, macchine in uso, operatori naturali, servizi e settori applicativi. Riferimento human style p. 23 (competenza, affidabilità, collaborazione). B. Scontornate: hero, tipologie, confronto modelli, box commerciali. Mantieni proporzioni, prospettive, ombre e luce coerenti; rispetta le dimensioni relative quando il confronto lo richiede. Non alterare colore, forma, marchio o caratteristiche della macchina; non usare un'immagine simile come prova che raffiguri il modello giusto. Non generare con AI una macchina che sostituisce la fotografia tecnica ufficiale.

Inventario asset: famiglia, modello o contesto, file originale, fonte, diritti, dimensione, crop desktop/mobile, alt, destinazione, stato `approved` / `pending` / `missing`. Non riutilizzare indiscriminatamente screenshot della brochure come asset di produzione. Se un asset manca, usa un placeholder neutro solo nella preview privata e documentalo; non pubblicare il placeholder. Conserva originali separati dagli asset web ottimizzati; niente hotlink a materiali privati. Usa dimensioni intrinseche, immagini responsive (`srcset`/`sizes` quando utile), formati WebP/AVIF quando opportuno, trasparenza corretta e alt pertinenti.

## 7. Architettura comune — nove sezioni

Header e footer comuni, esterni alle nove sezioni. Header essenziale orientato alla conversione, niente navigazione dispersiva non approvata. Footer con informazioni e link legali validati. La fascia assistenza appartiene al blocco 07: è un componente comune, non una decima sezione obbligatoria. Moduli specifici solo dove previsti dal brief locale.

| # / ID | Sezione | UX e composizione | Comune / variabile |
|---|---|---|---|
| 01 `hero` | Hero | H1 sulla keyword della campagna, macchina e beneficio immediatamente riconoscibili; fotografia ambientata + Liquid Glass; copy breve, CTA primaria | Struttura comune, H1/copy/asset variabili |
| 02 `contatti` | Form | Conversione immediata; visibile nella prima schermata desktop, integrato nell'area hero o subito adiacente in layout; glass leggibile + CTA rossa; nuova/noleggio/usata | Componente e logica comuni, contesto famiglia variabile |
| 03 `trust` | Fascia trust | Gruppo SOCAF, Bottoni, Tecno-Clean; credibilità, copertura e continuità; rosso istituzionale e numeri solo verificati | Comune |
| 04 `tipologie` | Trova la tua macchina | Card riconoscibili, fotografia + glass; numero variabile, CTA contestuali se previste dal copy | Struttura condivisa, tipologie e immagini variabili |
| 05 `modelli` | Le più richieste | 5–6 modelli indicativi dal brief, confronto in tabella o rappresentazione equivalente accessibile; fondo neutro e prodotto scontornato | Componente comune, dati e quantità variabili |
| 06 `settori` | Per chi lavoriamo | Riconoscimento nel proprio settore; alternanza glass e rosso, foto reali e CTA contestuali | Modulo comune, target/asset variabili |
| 07 `formule` | Noleggio e usato garantito + assistenza | Due card, una rossa e una glass come proposta; vantaggi, formule, rassicurazione; fascia assistenza condivisa | Comune, con adattamenti approvati |
| 08 `faq` | FAQ | Riduce obiezioni, fondo neutro, accordion accessibile se utilizzato | Componente comune, testi/numero variabili |
| 09 `cta-finale` | CTA finale | Rosso istituzionale, prodotto riconoscibile, richiamo al form iniziale | Struttura comune, copy/asset variabili |

Form e hero possono essere due componenti nella stessa composizione desktop, senza duplicare il form. Su mobile la sequenza deve essere breve, con accesso immediato al form: H1 e prodotto non devono spingere la conversione troppo in basso. Niente lungo blocco introduttivo prima del form. Il confronto deve mostrare unità omogenee, valori realmente comparabili e CTA per modello; evita caroselli che nascondono informazioni essenziali. Una tabella desktop può diventare una vista mobile a righe/card semanticamente equivalente, mantenendo associazione fra valore e caratteristica.

## 8. Copy, dati e contenuti dinamici

Tono: chiaro, competente, concreto e vicino (VI p. 25); professionale ma non formale, diretto, consulenziale. Usa esclusivamente il copy fornito da Lucia e le revisioni approvate. Se manca, inserisci una nota interna, non produrre testi finali inventati.

- Non pubblicare prezzi, canoni, fasce prezzo, promesse di servizio, certificazioni o schede tecniche non confermate. Niente generalizzazioni su autonomia/alimentazione; dati per modello.
- Noleggio: il brief riporta breve termine 1 giorno–6 mesi (formazione e assistenza) e Full Rent 24–60 mesi (anche consegna e manutenzione). Mantieni questi intervalli; verifica descrizione commerciale, condizioni e servizi inclusi prima del rilascio, senza promettere disponibilità del singolo modello non verificata.
- Copertura: nel brief è previsto «presenti in tutto il Nord Italia», non elenco o conteggio delle sedi. Il fatto che la brochure mostri sedi o altri numeri non autorizza il loro riutilizzo nelle landing.
- Evita autocelebrazione, enfasi generica sulla fusione, riferimenti domestici per idropulitrici/aspiratori, tono da industria pesante per lavastoviglie, confronti di costo della lavanderia senza dati reali.
- Contenuti per pagina in file/config separati dalla presentazione, usando lo schema del progetto. Campi indicativi: `slug`, `h1`, `hero`, `types[]`, `models[]`, `sectors[]`, `offers`, `faq[]`, `finalCta`, `extraModules[]`; dati globali per trust, assistenza e contatti. Definisci schema e validazione sul master, poi riutilizzali. Ogni modello ha ID stabile, nome, immagine verificata, specifiche con unità e CTA; mai inventare valori mancanti.
- Le note editoriali, fonti, segnaposto e stato di validazione devono essere separati dai dati serializzati nella pagina pubblica. Verifica il bundle HTML/JS oltre alla UI: nascondere con CSS non è sufficiente.

## 9. Conversione — un unico form e CTA contestuali

CTA principale: **Richiedi informazioni** (salvo copy specifico approvato). Un solo form per landing, con ancoraggio stabile (es. `#contatti`). Ogni CTA utilizza lo stesso handler/funzione. Il contesto selezionato deve essere visibile, modificabile e inviabile con il form; non creare campi nascosti incoerenti rispetto all'interfaccia.

| Origine CTA | Comportamento |
|---|---|
| Hero / CTA generica / finale / sticky Richiedi informazioni | Raggiungi il form mantenendo i dati già digitati e le selezioni pertinenti |
| Card tipologia, se prevista | Preseleziona o indica la tipologia |
| Card o riga modello | Preseleziona modello e, se noto, tipologia |
| Noleggio | Preseleziona formula `rental` |
| Usato garantito | Preseleziona formula `used` |
| Card settore | Preseleziona settore di interesse |
| Demo / sopralluogo | Registra richiesta `demo` o `site_visit` se il servizio è confermato |
| Chiama | `tel:` con numero ufficiale verificato |
| WhatsApp | Link al numero WhatsApp autorizzato; non dedurre il numero da un contatto telefonico generico |

Definisci un contratto di stato condiviso: famiglia, tipologia, modello, settore, formula (`new`, `rental`, `used`), tipo richiesta, origine CTA e stato utente. Nomi tecnici proposti, allineabili allo stack. I valori visibili sono in italiano. Preservare i dati inseriti dall'utente; aggiornare solo il contesto esplicitamente selezionato; invalidare selezioni incompatibili senza perdite silenziose. Scroll al form, feedback visibile e gestione focus coerente anche da tastiera; niente scroll animato se reduced motion.

### Form e interazioni

Usa i campi e testi privacy approvati dal team; non inventare il form definitivo. Minimizza campi obbligatori, etichette persistenti, autocomplete/inputmode appropriati, errori inline associati e annunci accessibili. Stati: default, hover, focus-visible, active/selected, disabled dove necessario, errore, loading, successo e fallimento invio con retry. Evita doppio submit. Conferma reale soltanto dopo esito positivo del backend. In modalità mockup nessun invio, nessuna raccolta reale e nessun evento Ads reale: eventuale conferma è esplicitamente dimostrativa. Backend, CRM, anti-spam, endpoint, policy, consensi, thank-you page ed eventuale gestione dati personali sono da concordare con sviluppo/ADV. Non mettere segreti o credenziali nel client o nel repository.

### Tracking ADV — contratto da validare

Evento primario richiesto dal brief: `Ads_form_submit`, solo su esito positivo reale e senza duplicazioni. Non contare il click sulla CTA o il tentativo come lead. Registra separatamente richieste di noleggio e split commerciale; nomi eventi secondari proposti (non approvati): `lead_form_start`, `lead_cta_click`, `lead_phone_click`, `lead_whatsapp_click`. Parametri non personali proposti: `landing_family`, `offer_type`, `model_id`, `sector_id`, `request_type`, `cta_source`. Il team ADV definisce mapping effettivo, dataLayer, GTM/GA4, consenso, gestione UTM/click ID se consentito e deduplicazione. Niente email, telefono, nome o altri dati personali nei payload analytics, negli URL o nei log. In preview usa adapter mock isolato, nessun invio a piattaforme reali. Tracciamento del noleggio distinto senza duplicare il conteggio della conversione primaria.

## 10. Mobile, accessibilità e performance

Mobile-first per il traffico ADV. Conserva le gerarchie e l'identità desktop, non rimpicciolire semplicemente il layout. Riorganizza griglie, form, foto, tabella e CTA; evitare overflow orizzontale, card isolate in modo casuale e immagini decorative che spingono giù i contenuti. Rispetta zoom e dimensionamento del testo.

**Sticky bar mobile comune:** tre azioni sempre accessibili durante la navigazione: `Richiedi informazioni` (primaria, maggiore peso visivo), `Chiama`, `WhatsApp`. Riserva spazio nel layout per l'altezza reale della barra, considera `env(safe-area-inset-bottom)`, tastiera virtuale, focus e pulsante submit. Gestisci `scroll-margin` per anchor e header. Nessuna sovrapposizione ai contenuti, cookie banner, errori o conferme. Non aggiungere una seconda barra concorrente. Contatti non verificati: segnalali e impedisci link falsi in preview.

Standard progettuali proposti per il web (non misure del PDF): obiettivo WCAG 2.2 AA, contrasto almeno 4.5:1 per testo normale e 3:1 per testo grande e componenti rilevanti secondo i criteri applicabili; target touch preferibilmente 44×44 CSS px; verifica tastiera, focus, label, errori, ordine semantico, H1 unico, titoli gerarchici, alternative testuali, reflow a 320 CSS px, riduzione motion. Non dichiarare conformità piena sulla sola base di un audit automatico. Gli elementi decorativi sono esclusi dall'albero accessibile.

Performance: ottimizza hero e font (solo quelli necessari), immagini responsive, dimensioni riservate, lazy loading sotto la piega, niente lazy loading per l'immagine LCP, riduci blur e animazioni, no dipendenze inutili. Target orientativi Core Web Vitals LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 (dati reali al 75° percentile; i test locali sono soltanto indicativi). Verifica su condizioni mobile simulate e, se possibile, dispositivo reale. Non sacrificare la leggibilità per un effetto estetico.

## 11. Modularità e componenti

Crea componenti condivisi coerenti con lo stack esistente: header, footer, container/section, button/link, typography, glass surface, red block, hero, lead form, trust strip, type card/grid, product comparison, sector card, offer card, assistance strip, FAQ, final CTA, mobile sticky bar, stati form e tracking adapter. Usa varianti/preset al posto di CSS duplicato per ogni landing. Componenti comuni devono accettare contenuti variabili senza rompere griglie, allineamenti o responsive.

Design token: palette, font, type scale, spacing, container, grid, radius, border, shadow, glass opacity/blur, motion, z-index e breakpoints. Prima estrai valori dal sito in lavorazione e dalla VI, poi proponi quelli digitali mancanti, poi congela la v1 dopo approvazione master. Non hardcodare override per una singola pagina quando il problema appartiene al componente. Ogni eccezione locale è motivata nel BRIEF e non modifica globalmente le altre landing.

## 12. Workflow operativo a gate

| Gate | Claude Code deve fare | Output / criterio per passare |
|---|---|---|
| G0 — Setup | Collegamento repository, audit cartella, fonti, permessi, stack | README, stato Git, inventario fonti, `brand-audit.md`, problemi aperti; nessuna landing ancora implementata |
| G1 — Analisi prima landing | Leggi questo file e il BRIEF locale, copy e asset; mappa nove sezioni, CTA, dati e dipendenze | Proposta strutturale, mappa contenuti/asset, piano per il master; approvazione UX/UI prima della costruzione creativa |
| G2 — Design system + master | Costruisci componenti condivisi, token e layout della prima landing; preview desktop/mobile | Preview visiva, inventario componenti e decisioni da validare |
| G3 — Review master | Itera su feedback di Sara, controlla font, rosso/glass, ritmo, copy, responsive, interazioni | Approvazione esplicita master e design system v1; niente rollout anticipato |
| G4 — Nuova landing | Leggi il relativo BRIEF; riusa componenti e token; configura contenuti e moduli extra | Una landing per volta, diff rispetto al master e QA; approvazione locale |
| G5 — Regression + handoff | Testa pagine interessate, inventario dati/asset, tracking e limiti mockup; aggiorna documentazione e PR | Report verificabile, build/preview, handoff; approvazione team prima di deploy |

Non chiedere conferme per ogni singolo dettaglio: raggruppa i dubbi reali, porta avanti le attività reversibili e proponi soluzioni motivate. Quando riprendi una sessione, leggi `CLAUDE.md`, BRIEF della landing attiva, README, design-system, decisions e open-questions; poi guarda `git status` e gli ultimi commit. Non affidarti a memoria conversazionale per decisioni persistenti.

### 12.1 Template del file locale (da creare per ogni landing quando arriverà il materiale)

```markdown
# Landing — <famiglia>
Stato: IN ATTESA DI BRIEF / IN LAVORAZIONE / REVIEW / APPROVATA
Riferimento globale: ../../CLAUDE.md

## 1. Obiettivi, campagna, keyword e target
## 2. Fonti copy (versione e data), asset e schede tecniche
## 3. UVP, obiezioni e messaggi prioritari
## 4. Contenuti delle nove sezioni (copy esatto, dati, CTA, asset)
## 5. Tipologie, modelli e specifiche (fonti e unità)
## 6. Moduli aggiuntivi o variazioni rispetto al master
## 7. Direzione visiva specifica e responsive
## 8. Contesto form e tracciamento specifici
## 9. Materiali mancanti, note interne e domande aperte
## 10. Criteri di accettazione, feedback e stato finale
```

I brief specifici non devono replicare interamente il master. Se cambiano regole comuni, registra una decisione globale solo dopo approvazione. Non riempire i sei scheletri con contenuti inventati.

### 12.2 Verifica prima di consegnare (Definition of Done)

- [ ] H1, macchina, UVP e form individuabili subito; CTA e contesto corretti, senza distrazioni.
- [ ] Nove sezioni e moduli specifici presenti secondo BRIEF; assistenza nel blocco 07; copy di Lucia rispettato.
- [ ] Screenshot reali a desktop 1440/1280, tablet 768, mobile 390/360 e reflow 320 CSS px (misure indicative); nessun overflow, taglio, spazio anomalo o overlay in conflitto.
- [ ] Confronto visivo con entrambe le brochure e con la VI; font effettivo verificato, colori esatti, rosso e glass alternati, contrasto su foto, logo e asset corretti.
- [ ] Stati hover/focus/selected/error/loading/success/failure testati per quanto consentito dall'ambiente; keyboard, touch, scroll, sticky, FAQ, form prefill per ogni CTA; nessuna perdita di input.
- [ ] Nessun link fittizio, testo tra parentesi quadre, TBD, placeholder, claim non verificato o materiale interno nella build destinata alla pubblicazione.
- [ ] Build/lint/test disponibili eseguiti; console e network verificati; controlli accessibilità e performance registrati, incluse limitazioni.
- [ ] Nessun segreto, materiale interno o font non autorizzato nel remote o nella directory pubblicata; integrazioni reali disattivate in mockup.
- [ ] Regressione su tutte le landing già implementate se sono cambiati componenti condivisi; documentazione e stato aggiornati; diff/PR pronti, nessun deploy senza approvazione.

Per ogni consegna lascia: sintesi modifiche, file toccati, URL/percorso preview, screenshot o percorso screenshot, esito QA, questioni aperte, cosa serve da design/copy/sviluppo/ADV, commit/branch effettivo. Non inventare URL di preview o test passati.

## 13. Registro iniziale delle questioni aperte (non blocca il design)

Crea `docs/open-questions.md` con ID, problema, fonte, owner da confermare, impatto, stato e soluzione approvata. Queste voci iniziali sono da verificare, non claim pubblicabili.

| ID | Questione | Gestione |
|---|---|---|
| Q01 | Clienti: 40.000 nella brochure/copy contro 50.000 clienti attivi comunicati per nuovo sito | Non scegliere né pubblicare un numero; attendi allineamento e definizione della metrica |
| Q02 | Combinate: destinazione card, eventuale dettaglio; tassonomia tipologie tra brochure e copy | BRIEF lavapavimenti, conferma link e nomenclatura |
| Q03 | Sopralluoghi e demo: disponibilità per sede e famiglia | Conferma prima di promettere servizio |
| Q04 | Full Rent: denominazione, durata, descrizione e servizi inclusi | Allineare sito e copy, senza modificare intervalli del brief senza conferma |
| Q05 | Assistenza: cosa è incluso, cosa è a contratto, copertura e condizioni | Conferma commerciale, evitare garanzie generalizzate |
| Q06 | Modelli, caratteristiche e certificazioni | Validazione schede prodotto e foto corrispondenti |
| Q07 | Disponibilità immagini ambientate/scontornate, grafica glass e webfont autorizzati | Inventario asset e richiesta materiale grafico |
| Q08 | Tempi di contatto: brief p. 1 indica percorso commerciale entro 12–24 h; p. 5 menziona ricontatto entro 48 h | Potrebbero essere SLA differenti: non trasformarli in promessa pubblica prima di chiarire |
| Q09 | Campi form, privacy, numeri telefono/WhatsApp, CRM, thank-you e tracking | Team sviluppo/ADV; mockup senza integrazioni reali |
| Q10 | KPI singola campagna e split PMax | Mancanti nel brief; gestire con ADV, non inventare target |
| Q11 | Repo/owner/remote, stack esistente, asset autorizzati e modalità preview | Risolvere nel bootstrap; vietato rendere pubblici riferimenti interni |

## 14. Primo incarico da eseguire dopo l'inserimento di questo file

Esegui esclusivamente G0: individua la cartella locale landing SOCAF e il repository di riferimento; collega o clona il progetto completo secondo §3, inizializza la documentazione e i brief vuoti, verifica e studia la VI e la brochure, produci l'audit e una proposta di struttura condivisa. Mostra percorso, remote, branch, materiali trovati e mancanti, font/colori rilevati e discrepanze. Non implementare la lavapavimenti, non generare altre landing e non pubblicare nulla: attendi il brief operativo specifico fornito da Sara per passare a G1.
