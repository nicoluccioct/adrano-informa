# Piano 10: sito online di prova con GitHub Pages (approvato il 2026-12-09: strada A, repository pubblico)

Obiettivo: provare il sito su un indirizzo vero e gratuito, **https://nicoluccioct.github.io/adrano-informa/**, prima di comprare il dominio. Quando ci sarà il dominio, si collega allo stesso sito senza rifare niente.

**Il nodo da decidere:** il repository oggi è **privato**. Con l'account GitHub gratuito, GitHub Pages funziona solo con i repository **pubblici**. Due strade:
- **A. Rendere pubblico il repository** (gratis). Chiunque potrà leggere il codice e tutti i file, compresi `plan.md` e `LEGGIMI.md` (che parlano anche della strategia sugli sponsor). Ho controllato: dentro non ci sono password, chiavi o dati personali.
- **B. GitHub Pro** (circa 4 dollari al mese): il repository resta privato, il sito è comunque visibile a tutti.

**Passi (dopo il tuo ok e la scelta A o B):**
1. Aggiungo `<meta name="robots" content="noindex">` in `index.html` e `per-le-attivita.html`: Google non mette in elenco l'indirizzo di prova github.io (lo toglieremo quando ci sarà il dominio, così Google indicizza quello giusto). Commit su `main` e push.
2. A: rendo pubblico il repository. B: lo fai tu, attivando GitHub Pro dal sito di GitHub (è un pagamento: non posso farlo io).
3. Attivo GitHub Pages: ramo `main`, cartella principale.
4. Aspetto che GitHub pubblichi (1–2 minuti) e controllo il sito online: pagina, ricerca, pagina "Per le attività", telefono, nessun errore.

**Cosa funzionerà su GitHub Pages:** tutte le informazioni, la ricerca, la vetrina, la mappa `?spazi`, l'app installabile sul telefono.
**Cosa non funzionerà:** forum, bacheca, segnalazioni e area amministratore (usano l'archivio di claude.ai). Compare la scritta "In questa vista il forum condiviso non è disponibile". Funzioneranno con il database (Supabase), passo successivo.

**Dopo, quando compri il dominio:** si aggiunge un file `CNAME` con il nome del dominio e si impostano i record DNS dal pannello del venditore (Aruba, Register.it…). GitHub dà il certificato HTTPS gratis.

# Piano 9: sito più moderno e pensato per vendere gli spazi (fatto il 2026-12-09)

**Fatto, tutte e tre le fasi.** Differenze rispetto al piano:
- B.3: "Vedi tutte" si apre con una comparsa morbida (dissolvenza + leggero scorrimento) invece di `interpolate-size`, che con `hidden="until-found"` non si può usare: l'elemento nascosto non ha un'altezza da cui partire.
- B.4: il menu attaccato in alto ha ombra più marcata e fondo velato (sfocato), ma non diventa più sottile: cambiare altezza mentre si scorre farebbe saltare la pagina e il calcolo della sezione attiva.
- B.5: i numeri allineati non servivano, i numeri di telefono sono già a destra in colonna.
- C.1: in più, la vetrina mostra tutte le attività (non più massimo 4) in un ordine che cambia a ogni visita; nella mappa `?spazi` restano 4 posti liberi di esempio.
- C.6: i clic di "Cerca nel portale" su uno sponsor contano anche loro (azione "Ricerca").
- In più: link "Come funziona" accanto a Contattaci nella vetrina.
- Ancora da te: il contatto per "Contattaci" (`contattoSponsor` in `js/dati.js`), i prezzi, l'account Plausible quando il sito sarà sul dominio.


Obiettivo chiarito il 2026-12-09: AdranoInforma è un misto tra servizi e commerciale. I servizi portano il traffico; **lo scopo vero è vendere spazi pubblicitari** alle aziende locali, **senza niente di invadente**. In più, un tocco moderno.
Sempre sul ramo di prova. Le tre fasi si possono approvare anche separatamente.

**Regole fisse per la pubblicità** (valgono per tutte le fasi):
- niente popup, video che partono da soli, caroselli che girano da soli, banner sopra "Oggi";
- ogni spazio è scritto "Sponsor"; i link degli sponsor hanno `rel="sponsored"` (Google lo chiede per i link pagati, altrimenti il sito rischia di essere penalizzato nelle ricerche);
- mai vicino a emergenze, Allerta Etna e numeri utili;
- le informazioni di servizio restano verificate e con la fonte: è quello che porta le persone, e quindi dà valore agli spazi.

## Fase A: qualità (i 5 punti della revisione)
1. **"Vedi tutte" trovabile con Cerca nella pagina**: le farmacie e le scuole in più usano `hidden="until-found"` invece di `display:none`; se il browser le mostra durante una ricerca, il pulsante si aggiorna. Su Safari, che non lo supporta ancora, la lista si vede intera (`js/pagina.js`, `css/stile.css`).
2. **Movimento ridotto fatto bene**: tolgo la regola che spegne tutte le transizioni; i movimenti (schede che si alzano, scorrimento morbido) partono solo per chi non ha chiesto meno animazioni, mentre i cambi di colore restano (`css/stile.css`).
3. **`<meta name="color-scheme" content="light dark">`** nell'`<head>`: niente lampo bianco col tema scuro (`index.html`).
4. **`font-size-adjust: from-font`**: il carattere di riserva occupa lo stesso spazio di quello vero, la pagina "salta" meno mentre carica (`css/stile.css`).
5. **Pulsanti sponsor con nome**: "Chiama *Forno Esempio*" per chi usa il lettore di schermo (testo nascosto), più `rel="sponsored"` (`js/sponsor.js`).
6. In più: `tabindex="-1"` sui riquadri e sulle sezioni, così dopo un clic nel menu chi usa la tastiera riparte da lì.

## Fase B: tocco moderno
1. **Cerca nel portale** (l'idea più utile della bozza): una barra di ricerca in cima a "Oggi". Scrivi "farmacia", "treno", "scuola", "pizza" e vedi subito i risultati: servizi, eventi, luoghi **e attività sponsor**, segnate "Sponsor". Così chi cerca un servizio scopre anche i negozi, senza pubblicità imposta. Tutto nel browser, niente server.
2. **Comparsa morbida delle schede** mentre scorri (CSS `animation-timeline: view()`, senza JavaScript): le schede salgono leggermente quando entrano nello schermo. Solo nei browser che lo supportano e solo per chi non ha chiesto meno animazioni; altrove le schede ci sono e basta.
3. **"Vedi tutte" che si apre in modo fluido** invece di scattare (`interpolate-size`, dove supportato).
4. **Menu che reagisce quando resta attaccato in alto**: più sottile e con un'ombra più marcata dopo l'inizio della pagina, per lasciare più spazio ai contenuti sul telefono.
5. **Dettagli tipografici**: `text-wrap: pretty` sui paragrafi (niente parole sole a fine riga), numeri di telefono allineati.

## Fase C: spazi che si vendono meglio (senza invadere)
1. **Rotazione nella fascia**: lo stesso posto si può vendere a più attività; a ogni visita ne compare una diversa, a turno. Più sponsor sullo stesso spazio = più entrate, stessa pulizia della pagina. Niente giri automatici mentre l'utente guarda.
2. **Vetrina a categorie**: filtri "Mangiare · Comprare · Benessere · Servizi · Professionisti" sopra la vetrina, così la vetrina regge anche 20–30 attività.
3. **Offerta della settimana**: ogni sponsor può avere una riga "Offerta" con scadenza (es. "-10% sui dolci fino a domenica"). Dà un motivo per tornare sul sito e allo sponsor un risultato da misurare.
4. **Sponsor dell'evento**: nella sezione Eventi, una riga discreta "Con il sostegno di …" sotto il programma (Natale, feste patronali). È lo spazio più naturale da vendere in paese.
5. **Pagina "Per le attività"** (link nel piè di pagina, non nel menu): spiega gli spazi con la mappa `?spazi`, cosa contiene ogni formato, le regole (niente pubblicità invadente: è un argomento di vendita) e il pulsante Contattaci. Prezzi solo se me li dai tu.
6. **Statistiche da mostrare agli sponsor**: preparo i nomi dei clic (Chiama, WhatsApp, Mappa, Sito per ogni sponsor) per uno strumento senza cookie come Plausible. Si attiva quando il sito sarà sul dominio vero: oggi sull'anteprima di Claude non si possono contare.

## Prova e chiusura
- Prova a 1440, 768, 375 e 320 px, chiaro e scuro, con movimento ridotto attivo e no, con 0 e con 6 sponsor finti (solo nel browser).
- Controllo con Cerca nella pagina (Ctrl+F) su una farmacia nascosta.
- `sw.js` alla versione 6, LEGGIMI, scheda wiki e log.

**Mi serve da te:** il contatto per "Contattaci" (fase C.5) ed eventuali prezzi degli spazi; le categorie della vetrina se le vuoi diverse.

---

# Piano 8: servizi nei riquadri e spazi per gli sponsor (approvato e fatto il 2026-12-09, sul ramo di prova)

Differenze rispetto al piano, decise durante il lavoro:
- la logica degli sponsor sta in un file nuovo, `js/sponsor.js`, invece che in `pagina.js`: deve partire dopo la bacheca (che crea il posto "professionisti") e così resta tutta in un posto;
- per non lasciare spazi vuoti, Numeri utili occupa due righe a sinistra, Farmacie e Circumetnea/Rifiuti stanno a destra, Scuole è larga quanto la griglia e mostra tutte e 6 le scuole;
- c'è anche il riquadro "Rifiuti" nel menu, nella copertina e nel piè di pagina;
- aprendo un link con # (es. `#farmacie`) la pagina risalta al punto giusto dopo il caricamento dei caratteri, e in fondo pagina il menu illumina l'ultima voce.

Richiesta del 2026-12-09: i servizi non più a tutta pagina ma in riquadri appositi, come nella bozza "Adrano Utile", e spazi lasciati liberi per la vetrina degli sponsor. Sempre sul ramo di prova.

## A. Servizi in riquadri
Oggi Numeri utili, Farmacie, Trasporti e Scuole sono quattro fasce larghe quanto lo schermo. Diventano **una griglia di riquadri** sotto la copertina "Servizi" (3 colonne sul computer, 2 sul tablet, 1 sul telefono):

| Riquadro | Cosa contiene |
|---|---|
| **Farmacie** (in evidenza, largo 2 colonne) | farmacia di turno in alto, poi l'elenco: si vedono le prime 4 e "Vedi tutte le farmacie" apre le altre |
| **Numeri utili** | 112 in rosso, 118, 115, 113, 1522; sotto, i link "Numeri del paese" |
| **Circumetnea** | la nota sugli orari e il pulsante per il sito ufficiale |
| **Rifiuti e mercato** | lo stato attuale ("da verificare") e il link al Comune |
| **Scuole** | le prime 4 scuole, "Vedi tutte" per le altre, pulsante Scuola in Chiaro |

Ogni riquadro ha icona, titolo e la fonte in piccolo. Il contenuto è **dentro** il riquadro, senza finestre che si aprono: così funziona anche senza JavaScript e i link già esistenti (`#farmacie`, `#numeri`, il riquadro "Farmacia di turno" in Oggi, il menu, il piè di pagina) portano dritti al riquadro giusto.
- `index.html`: le quattro sezioni diventano riquadri dentro una sola sezione; gli `id` restano gli stessi, così `pagina.js` continua a riempirli senza modifiche.
- `js/menu.js`: piccola modifica perché la voce del sottomenu (Numeri utili, Farmacie…) si illumini anche quando sei su un riquadro e non su una sezione intera.
- `css/stile.css`: stile della griglia e dei riquadri.

## B. Spazi per gli sponsor
Regola (dalla nota sull'obiettivo commerciale): ogni spazio è **scritto chiaramente "Sponsor"**, ha un aspetto diverso dalle informazioni (bordo tratteggiato terracotta) e **non sta mai vicino** a emergenze, Allerta Etna e Numeri utili.

Tre posti:
1. **Vetrina di Adrano** (capitolo Vivere, al posto di "La vetrina è ancora vuota"): griglia di 4 riquadri per attività, con foto, nome, categoria, una riga di testo e pulsanti "Chiama" / "WhatsApp" / "Mappa". Le attività inserite dall'amministratore restano come ora.
2. **Fascia sponsor** tra la Comunità e Vivere Adrano: un riquadro largo, per un solo sponsor alla volta (es. evento o attività del territorio).
3. **Riquadro professionisti** nella colonna della Bacheca, sotto il modulo "Scrivi in bacheca": per uno studio o un professionista.

Come si gestiscono:
- `js/dati.js`: nuovo elenco `sponsor` (vuoto per ora). Ogni sponsor ha: posto (vetrina / fascia / professionisti), nome, categoria, testo, telefono, link, foto e **data di scadenza**. Scaduta la data, sparisce da solo.
- `js/pagina.js`: riempie i posti con gli sponsor validi.
- **Spazi vuoti**: per non far sembrare il sito incompleto, i visitatori vedono solo un piccolo invito "Vuoi la tua attività in vetrina?" nella Vetrina. Tutti gli spazi vuoti, segnati con "Spazio disponibile", si vedono solo aprendo il sito con il link speciale `…/?spazi` (come la "Mappa spazi pubblicitari" della bozza), da mostrare ai commercianti.
- Il pulsante "Contattaci" dell'invito ha bisogno di un tuo contatto (email o WhatsApp). Finché non me lo dai, il pulsante porta al forum.

## C. Chiusura
- `sw.js`: cache a `adranoinforma-v5`.
- Prova a 1440, 768, 375 e 320 px, chiaro e scuro, con 0 sponsor e con sponsor finti solo in una copia temporanea (mai nel sito).
- Aggiorno LEGGIMI ("come aggiungere uno sponsor").

**Non in questo piano:** gestione degli sponsor dall'area amministratore, conteggio di visite e clic per gli sponsor, pagina dedicata per ogni attività. Servono più avanti, quando il sito sarà sul dominio vero con un database.

---

# Piano 7: prova della grafica "mediterranea" (approvato e fatto il 2026-12-09, sul ramo di prova)

Fonte: `~/Downloads/adrano_utile_portale_servizi_e_territorio.html` (bozza grafica "Adrano Utile").
Si lavora sul ramo di prova `claude/adrano-grafica-prova-21c40e`: il sito attuale non viene toccato finché non decidi.

**Cosa prendo dalla bozza:** l'aspetto. **Cosa tengo del sito attuale:** tutti i contenuti, l'ordine dei capitoli, forum, bacheca, segnalazioni, area amministratore e i dati di `dati.js`.

1. **`css/stile.css`** (quasi tutto il lavoro è qui):
   - colori nuovi: fondo bianco calce `#FAF8F5`, testo e menu blu Tirreno `#0F3D5E`, accento terracotta `#C85A32`, verde ulivo `#3F6212` per "aperto/ok", oro agrume `#D97706` per i richiami; i colori dei capitoli diventano Tirreno (Comunità), terracotta scuro (Vivere), Tirreno notte (Servizi). Versione scura ricalcolata con gli stessi toni;
   - caratteri: **Playfair Display** (titoli, elegante da giornale) + **Plus Jakarta Sans** (testo e pulsanti) al posto di Archivo + Inter;
   - riquadri bianchi con angoli più tondi (16–20 px), ombra azzurrina leggera e, al passaggio del mouse, si alzano di 3 px con il bordo terracotta;
   - pulsanti e filtri a "pillola" come nella bozza (es. i filtri della bacheca);
   - titoletto piccolo in maiuscolo terracotta sopra i titoli delle sezioni (es. "UTILITÀ QUOTIDIANA");
   - menu in alto: resta a linguette (funziona già con lo scorrimento), ma con i nuovi colori; il 112 resta rosso.
2. **`index.html`**: cambio solo il collegamento ai caratteri, il colore `theme-color` e metto il banner del castello dentro una cornice con angoli tondi, come la foto della bozza. Niente testo sopra la foto, perché il nostro banner ha già la scritta.
3. **`sw.js`**: passo la cache a una versione nuova, così chi ha l'app sul telefono vede la grafica aggiornata.
4. **Prova**: apro la copia locale nel browser a 1440, 768 e 375 px, tema chiaro e scuro; controllo che i testi si leggano (contrasto) e che niente esca dallo schermo.
5. Se ti piace: aggiorno LEGGIMI, scheda wiki e log. Se non ti piace: si butta il ramo e il sito resta com'è.

**Cosa NON prendo dalla bozza, e perché:**
- **Tailwind dal CDN**: è pensato per prototipi, non per siti veri (pesante e lento), e costringerebbe a riscrivere tutto l'HTML, anche quello creato dai file JS. Rifaccio lo stesso aspetto con il nostro CSS.
- **Dati inventati**: "Farmacia Santa Lucia, Via Roma 54", il telefono 095 7691234, gli orari del CCR, le attività con coupon e il meteo "16°C" sono finti. Restano i nostri dati con le fonti.
- **Foto Unsplash**: non è Adrano. Teniamo il banner vero con castello ed Etna.
- **Sponsor, "Mappa spazi pubblicitari" e simulatore prezzi**: utili per il futuro commerciale, ma prima viene la fiducia dei cittadini. Li possiamo fare come passo separato.

**Fatto in più durante la prova:** sotto i 360 px (telefoni piccoli) il menu è un po' più stretto, perché con il nuovo carattere le quattro linguette non ci stavano; l'altezza del menu sul telefono è passata da 96 a 100 px, così i titoli non finiscono sotto il menu quando tocchi una voce.
`.claude/launch.json` serve solo per aprire la copia locale nel browser (http://localhost:8765).

**Da decidere dopo (non in questa prova):** la barra di ricerca "Cerca servizio" della bozza è una bella idea anche per noi; è una funzione nuova, quindi va in un piano a parte.

---

# Piano 6: riquadro "Ultimi dalla comunità" (approvato e fatto il 2026-12-09)

Scelta in chat il 2026-12-09: riepilogo di tutto quello che si scrive (forum, bacheca, segnalazioni).

1. **Nuovo file `js/riepilogo.js`**: legge dall'archivio, in tempo reale, le ultime discussioni del forum (`forum`, per ultima attività) e gli ultimi messaggi della bacheca e delle segnalazioni (`board`). Usa `AI.connetti()` come gli altri file, quindi resta un solo collegamento all'archivio.
2. **Cosa mostra il riquadro**:
   - in alto tre numeri sulle segnalazioni: *Inviate* (da gestire), *Prese in carico*, *Risolte*;
   - sotto, le **ultime 6 cose scritte** in tutto il portale, mescolate e in ordine di tempo: etichetta colorata della sezione (Forum, Annunci, Lavoro, Animali smarriti, Segnalazioni…), titolo, "3 ore fa", ed eventuale stato della segnalazione;
   - toccando una riga si va al posto giusto: la discussione del forum si apre, i messaggi della bacheca aprono la bacheca con il filtro della loro sezione, le segnalazioni portano a Segnalazioni;
   - se non c'è ancora niente: "Ancora nessun messaggio: scrivi tu il primo" con il link al forum. Se l'archivio non è raggiungibile (file aperto dal computer) il riquadro resta nascosto.
3. **`index.html`**: il riquadro va nella copertina della sezione Comunità, subito sotto i pulsanti, prima del Forum. In "Oggi" aggiungo una riga piccola "N nuovi messaggi nella comunità oggi → vedi" (niente quinta casella, per non rompere la griglia).
4. **`css/stile.css`**: stile del riquadro su sfondo blu della Comunità, che su telefono va in colonna.
5. **`sw.js`**: aggiungo `js/riepilogo.js` ai file salvati per l'uso offline e passo la cache a `adranoinforma-v3`.
6. **`js/forum.js`**: una piccola funzione `AI.apriDiscussione(id)` così il riquadro può aprire una discussione.
7. **Prova** sulla copia locale con l'archivio finto (forum + bacheca + segnalazioni nei tre stati), a 1440 e 375 px; poi pubblico e aggiorno LEGGIMI, wiki e log.

Il riquadro mostra solo i titoli che chiunque può già leggere nel portale: nessun dato nuovo viene reso pubblico.

---

# Piano 5: animali smarriti (scelto in chat il 2026-12-09)

- `js/bacheca.js`: nuova sezione `animali` separata da `smarriti` (ora solo oggetti); i messaggi vecchi con tipo "Animale…" vengono mostrati tra gli animali.
- `index.html`: voce "Animali smarriti" nel menu Comunità, nella copertina e nel piè di pagina.
- `js/admin.js`: conteggio separato in Panoramica.
- `css/stile.css`: sotto i 900px il pulsante Amministra è solo lucchetto (prima copriva "Servizi").

---

# Piano 4: farmacia di turno automatica (approvato in chat il 2026-12-09)

- `js/dati.js`: nuovo elenco `turni` (vuoto finché non c'è il calendario ufficiale). Ogni riga: inizio, fine, farmacia. In più la fonte del calendario e il link per la ricerca non ufficiale.
- `js/pagina.js`: un "motore" che ogni minuto guarda l'ora e trova la farmacia di turno nel calendario. Riempie il riquadro "Oggi" e un nuovo riquadro in cima alla sezione Farmacie.
- Ordine di priorità: 1) farmacia inserita a mano dall'amministratore per oggi; 2) calendario ufficiale; 3) nessun dato, quindi "Da verificare" con il pulsante "Cerca la farmacia di turno (fonte non ufficiale)" e l'avviso "chiama prima di andare".
- `js/admin.js`: usa lo stesso motore; il testo d'aiuto spiega che la scelta manuale vale solo per quel giorno e ha la precedenza sul calendario.
- `index.html` e `css/stile.css`: il nuovo riquadro nella sezione Farmacie.
- Prova: copia temporanea con turni finti e finto archivio.

---

# Piano 3: pulsante "Amministra" nel menu in alto (approvato in chat il 2026-12-09)

- `index.html`: nel menu fisso, accanto al 112, un pulsante "Amministra" nascosto; più una riga di sottomenu per l'area amministratore ("Area amministratore", "Torna al sito").
- `js/admin.js`: mostra il pulsante solo se la piattaforma dice che sei il proprietario, e al clic apre l'area.
- `js/menu.js`: quando sei nell'area evidenzia "Amministra"; inoltre non considera l'area quando è chiusa.
- `css/stile.css`: stile del pulsante. Sul telefono resta solo l'icona del lucchetto.
- Il pulsante in fondo alla pagina resta.

---

# Piano 2: dividere il sito in file e unire le bacheche

*(Il piano 1, riordino e grafica, è completato: lo trovi più sotto.)*

## Obiettivo

1. **Dividere `index.html`** (800 righe con dentro tutto) in file separati per grafica, dati e funzioni.
2. **Un solo collegamento all'archivio**: oggi forum, bacheche e area amministratore aprono ognuno il proprio. Ne resta uno, in un file che un giorno si potrà sostituire con un database vero (per esempio Supabase).
3. **Unire 5 bacheche in una**: Annunci, Lavoro, Smarriti, Aiuto a domicilio e Professionisti diventano una sola "Bacheca" con i filtri in alto e un solo modulo. **Le Segnalazioni restano a parte**, perché funzionano diversamente: hanno lo stato "Inviata / Presa in carico / Risolta", non hanno il contatto e non sono annunci tra persone.

L'aspetto del sito resta lo stesso, salvo la sezione Comunità, che diventa più corta.

## I nuovi file

| File | Cosa contiene |
|---|---|
| `index.html` | Solo la struttura della pagina (titoli, sezioni, testi fissi) e i collegamenti agli altri file |
| `css/stile.css` | Tutta la grafica |
| `js/dati.js` | I dati: farmacie, eventi, scuole, luoghi, numeri del paese, notizia iniziale. **Per aggiornare un evento tocchi solo questo file.** |
| `js/archivio.js` | L'unico collegamento all'archivio condiviso, più le funzioni in comune (protezione dei testi, "5 min fa", nomi degli utenti) |
| `js/pagina.js` | Riempie le parti fisse: Oggi, eventi, farmacie, scuole, luoghi |
| `js/bacheca.js` | La bacheca unita e le segnalazioni |
| `js/forum.js` | Il forum |
| `js/admin.js` | L'area amministratore |
| `js/menu.js` | Il menu che segue lo scorrimento, il tasto "torna su" e l'installazione come app |

**Perché file "classici" e non moduli JavaScript moderni (`import`)?** I moduli non funzionano quando apri il file con doppio clic dal computer (`file://`): il browser li blocca. Con i file classici il sito continua ad aprirsi in locale, online e su claude.ai.

## La bacheca unita

- In alto i filtri: **Tutti · Annunci · Lavoro · Smarriti · Aiuto · Professionisti**.
- Il modulo ha un campo **"Sezione"** e il campo "Tipo" cambia in base alla sezione scelta. Esempio: con Lavoro vedi "Offro lavoro / Cerco lavoro", con Smarriti vedi "Smarrito / Trovato / Animale perso…".
- Scegliendo un filtro, il modulo si imposta sulla stessa sezione.
- Ogni messaggio porta l'etichetta della sua sezione, per esempio "Lavoro · Offro lavoro".
- **I messaggi già pubblicati non si perdono**: vengono salvati nello stesso archivio (`board`) con lo stesso campo `sec`, e cambia solo come vengono mostrati.
- **I vecchi link continuano a funzionare**: chi apre `#lavoro` o `#smarriti` arriva alla bacheca con quel filtro già attivo.
- Menu Comunità: Forum · Bacheca · Segnalazioni (prima erano 7 voci).

## Cosa resta uguale

Testi, fonti, colori, ordine dei capitoli, forum, area amministratore (panoramica, moderazione, bozze e anteprima) e i nomi delle raccolte nell'archivio (`board`, `forum`, `content`, `drafts`).

## Altri file toccati

- `sw.js` (l'app sul telefono): aggiungo i nuovi file all'elenco da tenere in memoria e cambio versione (`v2`), così i telefoni scaricano la versione nuova.
- `LEGGIMI.md`: spiego quali file ci sono e quale toccare per cosa.
- **Copia di sicurezza**: prima di iniziare copio l'`index.html` di adesso in `~/Progetti/_da-controllare/AdranoInforma-index-v2-prima-divisione.html`.

## Come verifico

1. Apro il sito nel browser a 375, 768 e 1440 px e lo confronto con le foto di adesso: deve essere uguale tranne la Comunità.
2. Controllo che la console non mostri errori e che nessun link sia rotto, compresi i vecchi `#lavoro`, `#smarriti` ecc.
3. **Prova con un finto archivio**: in una cartella temporanea, fuori dal sito, preparo una copia che simula l'archivio di Claude in memoria. Così posso provare davvero a pubblicare un annuncio, filtrarlo, eliminarlo, aprire una discussione, rispondere, cambiare lo stato di una segnalazione e usare l'area amministratore, cosa che in locale oggi non si può fare.
4. Lancio il controllo di Impeccable (`impeccable detect`).

## Cosa non potrò controllare

- L'archivio vero di Claude: lo verifichi tu dopo la pubblicazione, oppure aggiorno la versione online se me lo chiedi.
- Telefoni veri.

---

# Piano 1 (completato): AdranoInforma più fruibile (dall'attualità ai servizi) e grafica migliorata

## Cosa ho trovato (analisi)

**Ordine di oggi** (sbilanciato verso i servizi):
Oggi → Numeri utili → Allerta Etna → Farmacie → Notizie → Trasporti → Scuole → *Vivere* (Eventi, Attività, Turismo) → *Comunità* (Forum, Bacheca, Lavoro, Smarriti, Aiuto, Professionisti, Segnala)

Problemi principali:
1. **Le cose "fresche" sono sepolte**: notizie ed eventi di Natale (la cosa più attuale adesso) arrivano dopo 5-6 sezioni di elenchi fissi.
2. **Menu lungo e piatto**: 17 voci in una riga che scorre di lato; sul telefono si vedono 4-5 voci e non si capisce dove sei.
3. **Ritmo grafico monotono**: quasi tutte le sezioni sono "titolo + elenco di righe grigie", alternando bianco e grigio. Niente fa capire cosa è importante.
4. **La sezione "Oggi"** ha quattro bottoni e tre schede grandi che sul telefono occupano due schermate, con icone molto grandi e poco testo utile.
5. **Le notizie** sono righe uguali ai numeri di telefono: non sembrano notizie (niente data, niente gerarchia).
6. **Nessun segno di "dove sono"** nel menu mentre scorri.

## Il nuovo ordine (dal più attuale ai servizi)

| # | Capitolo | Sezioni |
|---|---|---|
| 0 | In apertura | Banner + **"Oggi"** compatto: data, prossimo evento, farmacia di turno, avviso Etna, più un tasto rosso **112** sempre visibile |
| 1 | **Attualità** | Notizie dal Comune → Eventi (Armonie Natalizie) → Allerta Etna e meteo |
| 2 | **Comunità** | Forum → Bacheca → Lavoro → Smarriti → Aiuto a domicilio → Professionisti → Segnalazioni |
| 3 | **Vivere Adrano** | Cosa vedere e feste → Attività locali |
| 4 | **Servizi** | Numeri utili → Farmacie → Trasporti, rifiuti e mercato → Scuole |

Perché così: chi apre il sito ogni giorno cerca prima cosa succede (notizie, eventi), poi la gente del paese (forum, annunci), poi i luoghi, e infine i dati fissi che si consultano solo quando servono.

**Attenzione sicurezza**: spostare i numeri d'emergenza in fondo è rischioso, quindi il **112** resta in alto (nella barra "Oggi") e un tasto "Emergenze" resta nel menu fisso. Così non si perde nulla.

## Grafica: cosa cambio

1. **Menu a 4 capitoli** (Attualità · Comunità · Vivere · Servizi) fisso in alto, con il capitolo in cui ti trovi evidenziato mentre scorri. Sotto, le voci del capitolo corrente.
2. **Copertine di capitolo** più forti: grande numero/etichetta, colore proprio per capitolo (arancio = attualità, blu = comunità, terra = vivere, pietra lavica = servizi), così si capisce subito in che parte del sito sei.
3. **"Oggi" compatto**: una striscia di 4 riquadri piccoli invece di bottoni + schede grandi; sul telefono sta in una schermata.
4. **Notizie come notizie**: schede con etichetta "Comune", titolo grande, riassunto e "Leggi l'avviso". La prima notizia in evidenza.
5. **Eventi come calendario**: data grande in un "bollino" arancio, il prossimo evento evidenziato come "Il prossimo".
6. **Servizi più ordinati e compatti**: farmacie e scuole in griglia più fitta, numeri utili con i tasti chiamata ben grandi.
7. **Dettagli**: tasto "torna su", titoli di sezione con una piccola etichetta sopra (es. "Attualità · 01"), spaziature più regolari, tema scuro controllato.

## Cosa NON cambio

- Tutti i testi, le fonti, i dati, i link.
- Forum, bacheche, area amministratore e i loro codici (gli `id` delle sezioni restano uguali, quindi i link e il codice continuano a funzionare).
- Le immagini del banner, i colori del marchio (blu #163357 e arancio), i font, i file per l'app sul telefono.

## File toccati

- `index.html`: unico file modificato (riordino sezioni, nuovo CSS, piccolo script per evidenziare il menu).
- `LEGGIMI.md`: aggiorno la descrizione dell'ordine delle sezioni.
- **Copia di sicurezza**: prima di iniziare copio `index.html` in `~/Progetti/_da-controllare/AdranoInforma-index-prima.html`, così puoi sempre tornare indietro.

## Come verifico

- Apro il sito nel browser interno a 375 px (telefono), 768 px (tablet) e 1440 px (computer), tema chiaro e scuro.
- Controllo che nessun link del menu sia rotto e che non ci siano errori nella console.
- Lancio il controllo automatico di Impeccable (`impeccable detect`) sul file finito.
- Non c'è un comando di build: è un sito statico.

## Cosa non potrò controllare

- Forum e bacheche "vivi": funzionano solo dentro Claude con l'account, nel browser locale mostrano il messaggio "serve accedere".
- iPhone e Android veri.
