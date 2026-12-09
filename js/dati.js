/* AdranoInforma: i dati fissi del sito.
   Per aggiornare un evento, una farmacia o una scuola modifica solo questo file.
   Ogni dato deve avere una fonte: le fonti sono scritte sulla pagina, accanto alla sezione. */
window.AI = window.AI || {};

AI.dati = {
  /* Numeri del paese: [nome, descrizione, link ufficiale]; senza link mostra il 112 */
  locali: [
    ['Polizia municipale', 'Comando di Adrano', 'https://www.comune.adrano.ct.it/amministrazione/unita_organizzativa/polizia-municipale/'],
    ['Comune di Adrano', 'Uffici e contatti del municipio', 'https://www.comune.adrano.ct.it/'],
    ['Guardia medica e ospedale', 'ASP di Catania', 'https://www.aspct.it/'],
    ['Carabinieri', 'In emergenza chiama il 112', null]
  ],

  /* Farmacie: [nome, indirizzo]. Fonte: TuttoCittà, ottobre 2026 */
  farmacie: [
    ['Farmacia Bertino', 'Via Vittorio Emanuele, 308'],
    ['Farmacia Bua', "Piazza Sant'Agostino, 8"],
    ['Farmacia Catania Musumeci', 'Via Cappuccini, 97'],
    ['Farmacia Foresta', 'Via San Pietro, 145'],
    ['Farmacia Locascio', 'Via della Regione, 91'],
    ['Farmacia Locascio', 'Piazza Mercato, 36'],
    ['Farmacia Longo', 'Piazza Umberto, 70'],
    ['Farmacia Mandragona', 'Via Aurelio Spampinato, 35'],
    ['Farmacia Murabito', 'Via San Filippo, 180'],
    ["Farmacia Sant'Agata", 'Via Cappuccini, 225'],
    ['Farmacia Solicchiata', 'Via Solicchiata, 67'],
    ['Farmacia Spitaleri', 'Via Catena, 1']
  ],

  /* TURNI DELLE FARMACIE: il calendario ufficiale.
     Finché è vuoto, il sito scrive "Da verificare" e mostra il pulsante di ricerca non ufficiale.
     Ogni riga: ['inizio AAAA-MM-GG HH:MM', 'fine AAAA-MM-GG HH:MM', 'Nome farmacia'].
     Il nome deve essere scritto come nell'elenco "farmacie" qui sopra. Se ci sono due farmacie
     con lo stesso nome (Locascio), aggiungi l'indirizzo così: 'Farmacia Locascio · Piazza Mercato, 36'.
     Esempio di turno settimanale con cambio il venerdì sera:
       ['2027-01-01 19:30', '2027-01-08 19:30', 'Farmacia Longo'],
     Se in un momento sono di turno due farmacie, scrivi due righe con gli stessi orari. */
  turniFonte: '', /* es. 'Calendario turni 2027, Federfarma Catania' */
  turni: [
  ],
  /* Ricerca non ufficiale, usata solo quando il calendario non copre il momento attuale */
  cercaTurno: { nome: 'farmaciediturno.org', link: 'https://www.farmaciediturno.org/ricercaditurno.asp?cod=87006' },

  /* Eventi: [anno, mese 1-12, giorno, titolo, dettagli]. Dal programma Armonie Natalizie 2026.
     Gli eventi passati spariscono da soli. */
  eventi: [
    [2026, 12, 11, "Sagra dell'olio", 'Piazza Umberto, ore 18:00. Anche il 12 e il 13 dicembre.'],
    [2026, 12, 13, 'Arrivo della slitta di Babbo Natale', 'Ore 10:30.'],
    [2026, 12, 13, 'Sfilata dei carretti natalizi', 'Corso Garibaldi, ore 18:00.'],
    [2026, 12, 22, 'Concerto "Suoni di festa"', 'Teatro Bellini.'],
    [2026, 12, 23, 'Spettacolo "Natale… Danza in armonia"', 'Teatro Bellini.'],
    [2026, 12, 26, 'Concerto "Merry Christmas, Everyone"', 'Teatro Bellini.'],
    [2026, 12, 27, 'Presepe vivente', 'Ore 17:00, a cura della parrocchia San Leonardo.'],
    [2026, 12, 27, '"Il Banchetto", quinta edizione', 'Teatro Bellini, ore 19:00.'],
    [2027, 1, 1, 'Capodanno in piazza Umberto', 'Ore 18:00 concorso "Profumi dell\'Etna", 19:30 fuochi d\'artificio, 20:00 premio "La vetrina più bella".'],
    [2027, 1, 6, 'Sagra della ricotta', 'Piazza Umberto, ore 18:00. Al Teatro Bellini proiezione di "Nightmare Before Christmas".']
  ],
  /* Evento con date non ancora note: compare in fondo all'elenco */
  eventoSenzaData: ['Cineforum e trenino di Babbo Natale', 'Film al Teatro Bellini e trenino in più giornate, anche a Natale e Capodanno. Date non ancora indicate.'],

  /* Notizie dal Comune: riassunto semplice e link all'avviso originale */
  notizie: [
    { title: 'Il Natale in vetrina', text: 'Iniziativa del Comune per le vetrine dei negozi a Natale. Il premio per la vetrina più bella viene dato il 1° gennaio in piazza Umberto.', link: 'https://www.comune.adrano.ct.it/novita/il-natale-in-vetrina-adrano-2026/' }
  ],

  /* Luoghi da vedere: [nome, descrizione, icona]. Fonte: Wikivoyage */
  luoghi: [
    ['Castello normanno e Museo', 'Torre normanna ampliata dai Moncada, oggi sede del museo con i reperti di Adrano e del Mendolito. Biglietto unico con le Mura di Dioniso.', 'tower'],
    ['Mura di Dioniso', 'Fortificazione orientale della città antica, del IV secolo a.C.', 'wall'],
    ['Ponte dei Saraceni', 'Ponte del XII secolo sul Simeto. Vicino, il fiume scorre tra prismi di basalto.', 'bridge'],
    ['Città sicula del Mendolito', 'Insediamento dei Siculi vicino al Ponte dei Saraceni, con mura, case e necropoli.', 'ruin'],
    ['Acquedotto Biscari', 'Acquedotto del Settecento che attraversa il Simeto con 31 archi.', 'aque'],
    ['Chiesa Madre', 'La chiesa principale, con un polittico del Quattro-Cinquecento.', 'church'],
    ['Teatro Bellini', 'Teatro storico del paese, aperto nel 1846.', 'theatre'],
    ['Giardino della Vittoria', 'Giardino pubblico curato nel centro del paese.', 'tree']
  ],

  /* SPONSOR: le attività che pagano per farsi vedere. Ogni sponsor è sempre segnato "Sponsor" sulla pagina.
     posto: 'vetrina'        tutte quelle attive, nel capitolo Vivere (con i filtri per categoria);
            'fascia'         tra Comunità e Vivere: se sono più di una, compaiono a turno, una per visita;
            'professionisti' accanto alla Bacheca, anche questo a turno;
            'eventi'         riga "Con il sostegno di…" sotto il programma degli eventi (fino a 3 nomi).
            Mai vicino a emergenze, Etna e numeri utili.
     gruppo: categoria della vetrina: 'mangiare', 'comprare', 'benessere', 'servizi' o 'professionisti'.
     fino: ultimo giorno in cui si vede, 'AAAA-MM-GG'. Obbligatorio: dopo quella data sparisce da solo.
     offerta + offertaFino: l'offerta della settimana (es. '-10% sui dolci'), si vede fino a quel giorno. Facoltative.
     foto: un file nella cartella "sponsor" (es. 'sponsor/forno.jpg') oppure un indirizzo https. Facoltativa.
     Esempio (da copiare togliendo le due barre //):
     // { posto: 'vetrina', gruppo: 'mangiare', nome: 'Forno Esempio', categoria: 'Panificio',
     //   testo: 'Pane casereccio cotto a legna.', telefono: '095 000000', whatsapp: '333 0000000',
     //   indirizzo: 'Via Roma 1', link: 'https://...', foto: 'sponsor/forno.jpg', fino: '2027-03-31',
     //   offerta: '-10% sui dolci della domenica', offertaFino: '2026-12-20' }, */
  sponsor: [
  ],
  /* Contatto per chi vuole entrare in vetrina: un'email, un numero WhatsApp o un link https.
     Vuoto: il pulsante "Contattaci" porta al forum. */
  contattoSponsor: '',

  /* Scuole statali: [nome, indirizzo]. Fonte: Tuttitalia */
  scuole: [
    ['Istituto comprensivo "Giuseppe Guzzardi"', 'Via San Giovanni, 30'],
    ['Istituto comprensivo "Can. Vincenzo Bascetta"', 'Via Roma, 42'],
    ['Istituto comprensivo "Sante Giuffrida - Don la Mel"', 'Via Cusmano di Alcara Li Fusi, 15'],
    ['Liceo "Giovanni Verga"', "Classico, scientifico, linguistico, scienze umane · Via S. d'Acquisto, 16"],
    ['Istituto superiore "Benedetto Radice"', 'Indirizzo agrario · Via Trapani, 52'],
    ['Istituto tecnico "Pietro Branchina"', 'Via Pasquale Simone Neri, 11']
  ]
};
