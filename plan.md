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
