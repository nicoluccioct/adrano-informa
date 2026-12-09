# AdranoInforma: i file del sito

Questa cartella contiene il sito AdranoInforma, il portale cittadino di Adrano (CT).

## Cosa c'è dentro

- **index.html**: la struttura della pagina (titoli, sezioni, testi fissi). Va tenuto insieme alle cartelle `css` e `js` e alle immagini.
- **per-le-attivita.html**: la pagina per i commercianti ("Fai conoscere la tua attività"): spiega gli spazi sponsor e le regole. Si raggiunge solo dal piè di pagina.
- **css/stile.css**: tutta la grafica (colori, caratteri, impaginazione per computer e telefono). Stile "mediterraneo": fondo bianco calce, blu Tirreno, terracotta, caratteri Playfair Display (titoli) e Plus Jakarta Sans (testo).
- **js/dati.js**: i dati fissi: farmacie, eventi, notizie, luoghi, scuole, numeri del paese, sponsor. **Per aggiornare un evento, una farmacia o uno sponsor tocca solo questo file.**
- **js/archivio.js**: l'unico collegamento all'archivio condiviso, più le funzioni in comune. Per passare a un database vero (es. Supabase) si riscrive solo questo file.
- **js/pagina.js**: riempie le parti fisse della pagina con i dati di `dati.js`.
- **js/riepilogo.js**: il riquadro "Ultimi dalla comunità" in cima alla sezione Comunità (le ultime 6 cose scritte in forum, bacheca e segnalazioni, più i numeri delle segnalazioni da gestire, prese in carico e risolte) e la riga "Oggi nella comunità" sotto le caselle di Oggi. Non si collega all'archivio da solo: riceve i dati da bacheca.js e forum.js.
- **js/bacheca.js**: la bacheca unica (annunci, lavoro, animali smarriti, oggetti smarriti, aiuto, professionisti) e le segnalazioni.
- **js/sponsor.js**: gli spazi per gli sponsor (vetrina, fascia, professionisti, eventi), i filtri della vetrina, le offerte, la rotazione a turno, la mappa degli spazi liberi e i clic per le statistiche.
- **js/cerca.js**: la barra "Cerca nel portale" in cima a Oggi. Cerca tra servizi, farmacie, scuole, eventi, luoghi, sezioni della comunità e attività sponsor (sempre dopo i servizi, al massimo 3, segnate "Sponsor"). Tutto nel browser: le parole cercate non vanno da nessuna parte.
- **js/forum.js**: il forum.
- **js/admin.js**: l'area amministratore (moderazione, bozze, anteprima, pubblicazione).
- **js/menu.js**: il menu che segue lo scorrimento, il tasto "torna su" e l'app sul telefono.
- **hero.jpg** e **hero-mobile.jpg**: il banner in testa al sito, versione per computer e per telefono (ritagli del banner originale).
- **manifest.json**, **sw.js**, **icon-192.png**, **icon-512.png**, **apple-touch-icon.png**: servono per installare il sito come app sulla schermata home del telefono. Funzionano solo quando il sito è sul tuo dominio con HTTPS.
- **banner-originale.jpg**: il banner completo, com'era prima del ritaglio.
- **LEGGIMI.md**: questo foglio.

Versione online di prova: https://claude.ai/artifact/9Cz12vQLeDBd3JqNuGDHDZ

## Come è ordinato il sito

Dall'attualità ai servizi, in quattro capitoli. Il menu fisso in alto ha una linguetta per capitolo e, mentre scorri, evidenzia il capitolo e la sezione in cui ti trovi.

1. **Attualità**: Oggi (prossimo evento, farmacia di turno, Etna, emergenze), Notizie dal Comune, Eventi, Allerta Etna.
2. **Comunità**: Forum, Bacheca (una sola, con i filtri Annunci · Lavoro · Animali smarriti · Oggetti smarriti · Aiuto a domicilio · Professionisti), Segnalazioni. I vecchi indirizzi come `#lavoro` aprono la bacheca con quel filtro; `#animali` apre gli animali smarriti, che hanno anche una voce nel menu. I messaggi di animali scritti prima della separazione (sezione "smarriti" con tipo "Animale perso/trovato") vengono mostrati da soli tra gli animali, senza toccare l'archivio.
3. **Vivere Adrano**: Cosa vedere, Feste tradizionali, La vetrina di Adrano (attività e sponsor).
4. **Servizi**: una griglia di riquadri (Numeri utili, Farmacie in evidenza, Circumetnea, Rifiuti e mercato, Scuole). Le liste lunghe mostrano le prime voci e il pulsante "Vedi tutte".

Il tasto rosso **112** resta sempre visibile nel menu, anche se i numeri utili ora sono in fondo.
Versioni precedenti in `~/Progetti/_da-controllare/`: `AdranoInforma-index-prima.html` (prima del riordino) e `AdranoInforma-index-v2-prima-divisione.html` (file unico, prima della divisione in file e della bacheca unita).

## Sponsor

Quattro spazi, sempre scritti "Sponsor" e con un aspetto diverso dalle informazioni. Non stanno mai vicino a emergenze, Allerta Etna e numeri utili. Niente popup, video automatici o caroselli che girano da soli.

1. **Vetrina di Adrano** (capitolo Vivere): tutte le attività attive. Se ci sono attività di almeno due categorie (`gruppo`: mangiare, comprare, benessere, servizi, professionisti) compaiono i filtri. L'ordine cambia a ogni visita, così nessuno è sempre ultimo.
2. **Fascia sponsor** tra Comunità e Vivere Adrano: si può vendere a più attività, ne compare una per visita, a turno.
3. **Professionisti**, nella colonna della Bacheca sotto il modulo: anche questo a turno.
4. **Sponsor degli eventi**: riga "Con il sostegno di…" sotto il programma degli eventi, fino a 3 nomi.

**Offerta della settimana:** `offerta` e `offertaFino` nello sponsor. Si vede nella scheda e nella ricerca solo fino a quella data.

**Come aggiungere uno sponsor:** in `js/dati.js`, nell'elenco `sponsor`, copia l'esempio scritto nel commento e cambia i dati. `fino` (ultimo giorno, `AAAA-MM-GG`) è obbligatorio: dopo quella data lo sponsor sparisce da solo. La foto va nella cartella `sponsor/` (es. `sponsor/forno.jpg`); senza foto compare l'iniziale del nome.
**Contatto per chi vuole entrare in vetrina:** `contattoSponsor` in `js/dati.js` (email, numero WhatsApp o link https). Vuoto: il pulsante "Contattaci" porta al forum.
**Mappa degli spazi:** aprendo il sito con `?spazi` alla fine dell'indirizzo (es. `adranoinforma.it/?spazi`) si vedono anche i posti liberi, con il bordo tratteggiato. È la pagina da mostrare ai commercianti; i visitatori normali vedono solo l'invito "Vuoi la tua attività in vetrina?".
**Pagina per i commercianti:** `per-le-attivita.html` spiega gli spazi con i link alla mappa. I prezzi non ci sono: "su richiesta".
**Statistiche dei clic (da attivare sul dominio vero):** ogni clic su Chiama, WhatsApp, Mappa, Sito, sulla ricerca di uno sponsor e su Contattaci manda un evento a **Plausible**, uno strumento di statistiche senza cookie (quindi niente banner dei cookie). Per attivarlo: crea l'account su plausible.io con il tuo dominio e aggiungi nell'`<head>` di `index.html` e `per-le-attivita.html` la riga che ti dà Plausible (`<script defer data-domain="adranoinforma.it" src="https://plausible.io/js/script.tagged-events.js"></script>`). Poi in Plausible, alla voce "Goals", aggiungi gli eventi personalizzati `Clic sponsor` e `Contatto spazi sponsor`. Finché lo script non c'è, i clic non vengono contati e la pagina funziona lo stesso. Plausible costa qualche euro al mese; in alternativa c'è Umami, gratuito se lo installi tu.
Da fare più avanti, con il database: gestione degli sponsor dall'area amministratore, pagina per ogni attività.

## Come funziona oggi (versione di prova)

- Le informazioni hanno tutte una fonte indicata sulla pagina. Quello che non è stato verificato è segnato come "da verificare" oppure c'è il link alla fonte ufficiale.
- Forum, bacheca e segnalazioni salvano i messaggi in un archivio condiviso della piattaforma Claude. Per scrivere serve un account Claude e un invito alla pagina.
- L'area amministratore si apre dal pulsante **Amministra** (lucchetto) nel menu in alto oppure da quello in fondo alla pagina. Entrambi sono visibili solo al proprietario e solo sul sito su claude.ai, non aprendo il file dal computer. Il controllo lo fa la piattaforma Claude, non il file.

## Sito di prova su GitHub Pages

Il sito è online, gratis, all'indirizzo **https://nicoluccioct.github.io/adrano-informa/**. GitHub lo ripubblica da solo a ogni push sul ramo `main` (ci mette 1–2 minuti). Il repository è pubblico: chiunque può leggere i file, quindi **mai scrivere qui dentro password o chiavi**.
Lì funzionano informazioni, ricerca, vetrina e app sul telefono; forum, bacheca, segnalazioni e area amministratore no, finché non c'è un database.
Le due pagine hanno `<meta name="robots" content="noindex">`: Google non mette in elenco l'indirizzo di prova. **Quando il sito passa al dominio vero, togli quella riga** da `index.html` e `per-le-attivita.html`.
Per collegare il dominio: in GitHub, Settings > Pages > Custom domain, scrivi il dominio (GitHub crea il file `CNAME`); poi nel pannello del venditore del dominio imposti i record DNS indicati da GitHub e spunti "Enforce HTTPS".

## Cosa serve per metterlo online sul tuo dominio

Il file da solo, caricato su un hosting, mostra le pagine ma **non** fa funzionare le parti condivise (forum, messaggi, area amministratore), perché queste oggi usano l'archivio di Claude. Per il sito vero servono:

1. **Dominio**: verificare che adranoinforma.it sia libero (Aruba, Register.it o simili, circa 10 euro l'anno).
2. **Hosting** con un database. Opzioni semplici:
   - WordPress su un hosting italiano, con plugin per forum e annunci;
   - oppure hosting statico (Netlify, Vercel, GitHub Pages) più un servizio come Supabase o Firebase per i messaggi.
3. **Login amministratore vero**: utente e password controllati dal server, mai scritti dentro la pagina. Va attivato con il database scelto al punto 2, insieme a una password robusta e, se possibile, la verifica in due passaggi.
4. **Account per i visitatori** che scrivono nel forum e nelle bacheche (registrazione con email), più le regole di moderazione.
5. **Privacy e cookie**: informativa privacy (GDPR) e banner dei cookie, necessari perché le persone lasciano messaggi e contatti.
6. **Statistiche visitatori**: uno strumento come Google Analytics o Plausible, da aggiungere quando il sito è sul dominio.
7. **HTTPS**: quasi tutti gli hosting lo danno gratis; controllare che sia attivo.

## Compatibilità con i dispositivi

Provato su telefono piccolo (320 px), telefoni normali e grandi, telefono in orizzontale, tablet (768 px), computer (1024 e 1440 px), con tema chiaro e scuro. Nessun elemento esce dallo schermo e tutti i pulsanti sono abbastanza grandi da toccare con il dito.
I colori usano regole CSS compatibili anche con iPhone e Android meno recenti.
Da fare sul sito vero: provare su un iPhone e un Android veri (Safari e Chrome) e su un tablet, e cambiare l'icona dell'app se vuoi usare il logo.

## Dati ancora da trovare

- Turni ufficiali delle farmacie. **Il sito è già pronto**: chiedi il calendario a una farmacia di Adrano o a Federfarma Catania, poi scrivilo in `js/dati.js` nell'elenco `turni` (una riga per turno: inizio, fine, farmacia; c'è un esempio nel file) e scrivi la fonte in `turniFonte`. Da quel momento il riquadro "Oggi" e la sezione Farmacie mostrano da soli la farmacia di turno e cambiano all'ora giusta. Finché il calendario è vuoto il sito scrive "Da verificare" e offre il pulsante di ricerca su farmaciediturno.org (fonte non ufficiale). Dall'area amministratore puoi sempre indicare a mano la farmacia di un singolo giorno: ha la precedenza sul calendario.
- Calendario della raccolta rifiuti
- Giorno e luogo del mercato settimanale
- Numeri di telefono locali (Comune, vigili, guardia medica, ospedale)

## Fonti usate

- Farmacie: TuttoCittà (ottobre 2026)
- Eventi di Natale 2026: EtnaNews24 e sito del Comune di Adrano
- Turismo e feste: Wikivoyage
- Scuole: Tuttitalia
- Circumetnea: e656.net e circumetnea.it
- Allerta Etna: INGV Osservatorio Etneo e Protezione civile Regione Sicilia

## Copia su GitHub

Il progetto è salvato nel repository **privato** https://github.com/nicoluccioct/adrano-informa (ramo `main`).
Dopo una modifica, per salvarla anche su GitHub, apri il Terminale nella cartella `~/Progetti/AdranoInforma` e lancia:

```bash
git add -A && git commit -m "Cosa ho cambiato" && git push
```

`git add -A` prepara tutti i file cambiati, `git commit` li salva nello storico con una frase che li descrive, `git push` li manda su GitHub.
Il sito su claude.ai si aggiorna a parte, con la pubblicazione dell'artifact.
