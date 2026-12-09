/* AdranoInforma: "Cerca nel portale", la barra in cima a Oggi.
   Cerca tra servizi, farmacie, scuole, eventi, luoghi, sezioni della comunità e attività sponsor.
   Tutto avviene nel browser: niente server, niente parole cercate mandate da nessuna parte.
   Prima le informazioni di servizio, poi al massimo 3 sponsor, sempre segnati "Sponsor". */
{
  const { $, esc, mesi } = AI, D = AI.dati;
  const box = $('cercaIn');
  if (box) {
    const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const voci = [];
    const add = (tipo, t, s, h, k = '') => voci.push({ tipo, t, s, h, tn: norm(t), k: norm([t, s, k].join(' ')) });

    /* servizi e sezioni, con le parole che la gente usa davvero */
    add('Servizio', 'Farmacia di turno', 'Chi è di turno e come verificarlo', '#farmacie', 'farmacia farmacie turno notte medicine medicinali');
    add('Servizio', 'Numeri utili ed emergenze', '112, 118, 115, 113, 1522 e numeri del paese', '#numeri', 'emergenza emergenze ambulanza carabinieri polizia vigili fuoco guardia medica ospedale telefono numeri');
    add('Servizio', 'Circumetnea: treni e bus', 'Per Catania, Paternò e Randazzo', '#orari', 'treno treni fce circumetnea bus autobus orari catania randazzo paterno trasporti stazione');
    add('Servizio', 'Rifiuti e mercato', 'Raccolta differenziata e mercato settimanale', '#rifiuti', 'rifiuti spazzatura immondizia differenziata raccolta umido plastica vetro carta mercato');
    add('Servizio', 'Scuole', 'Scuole statali e Scuola in Chiaro', '#scuole', 'scuola scuole liceo istituto iscrizioni elementare media superiore');
    add('Attualità', 'Allerta Etna e meteo', 'Comunicati ufficiali INGV e Protezione civile', '#etna', 'etna vulcano cenere eruzione allerta meteo pioggia vento protezione civile ingv');
    add('Attualità', 'Notizie dal Comune', 'Gli avvisi spiegati in parole semplici', '#notizie', 'comune notizie avvisi bandi ordinanze');
    add('Attualità', 'Eventi', 'Il programma degli eventi in paese', '#eventi', 'eventi evento concerto festa natale spettacolo teatro sagra');
    add('Comunità', 'Forum', 'Domande e discussioni del paese', '#forum', 'forum domanda domande discussioni chiedere');
    add('Comunità', 'Annunci', 'Compro, vendo, regalo', '#annunci', 'annunci annuncio vendo compro regalo bacheca');
    add('Comunità', 'Lavoro', 'Offerte e richieste di lavoro', '#lavoro', 'lavoro offerta cerco impiego assunzione');
    add('Comunità', 'Animali smarriti', 'Animali persi e ritrovati', '#animali', 'cane gatto animale animali smarrito perso trovato');
    add('Comunità', 'Oggetti smarriti', 'Oggetti persi e ritrovati', '#smarriti', 'oggetto oggetti perso trovato chiavi portafoglio telefono');
    add('Comunità', 'Aiuto a domicilio', 'Chi offre e chi cerca aiuto', '#aiuto', 'aiuto anziani spesa domicilio badante assistenza');
    add('Comunità', 'Professionisti', 'Professionisti di fiducia', '#professionisti', 'professionista professionisti idraulico elettricista muratore');
    add('Comunità', 'Segnalazioni', 'Buche, lampioni spenti, rifiuti abbandonati', '#segnala', 'segnalazione segnalare buca lampione strada guasto');
    add('Vivere', 'Feste tradizionali', 'Diavolata, Madonna della Catena, San Nicolò Politi', '#feste', 'festa feste diavolata patrono san nicolo madonna catena pasqua');
    add('Vivere', 'Vetrina di Adrano', 'Negozi, locali e professionisti del paese', '#attivita', 'negozi negozio locali attivita vetrina comprare');

    /* i dati del portale */
    for (const [n, a] of D.farmacie) add('Farmacia', n, a, '#farmacie', 'farmacia');
    for (const [n, a] of D.scuole) add('Scuola', n, a, '#scuole', 'scuola');
    for (const [n, t] of D.luoghi) add('Da vedere', n, t, '#turismo', 'vedere visitare turismo');
    for (const [n, s] of D.locali) add('Numero', n, s, '#numeri', 'numero telefono');
    const oggi = AI.oggi();
    for (const [y, m, g, t, x] of D.eventi) { const d = new Date(y, m - 1, g); if (d >= oggi) add('Evento', t, g + ' ' + mesi[m - 1] + ' · ' + x, '#eventi', 'evento'); }
    for (const n of D.notizie) add('Notizia', n.title, n.text, '#notizie', 'notizia');

    /* gli sponsor ora nella pagina (js/sponsor.js): li rileggo a ogni ricerca, così sono sempre quelli giusti */
    const GR = { mangiare: 'mangiare cibo ristorante pizzeria bar pasticceria panificio', comprare: 'comprare negozio', benessere: 'benessere salute bellezza', servizi: 'servizi', professionisti: 'professionista studio' };
    const sponsor = () => (AI.sponsorMostrati || []).map(({ s, id, offerta }) => ({
      tipo: 'Sponsor', t: s.nome, s: [s.categoria, offerta && 'Offerta: ' + offerta].filter(Boolean).join(' · '), h: '#' + id, sp: s.nome,
      tn: norm(s.nome), k: norm([s.nome, s.categoria, s.testo, offerta, GR[s.gruppo]].join(' '))
    }));

    const ris = $('cercaRis'), stato = $('cercaStato');
    const punti = (v, parole) => parole.every(p => v.k.includes(p)) ? parole.reduce((t, p) => t + (v.tn.startsWith(p) ? 3 : v.tn.includes(p) ? 2 : 1), 0) : 0;
    const voce = v => `<li${v.sp ? ' class="sp-ris"' : ''}><a href="${esc(v.h)}"${v.sp ? ` data-sponsor="${esc(v.sp)}" data-azione="Ricerca"` : ''}><span class="cerca-tipo">${esc(v.tipo)}</span><b>${esc(v.t)}</b>${v.s ? `<small>${esc(v.s)}</small>` : ''}</a></li>`;

    const cerca = () => {
      const q = norm(box.value).trim(), parole = q.split(/\s+/).filter(p => p.length > 1);
      if (!parole.length) { ris.hidden = true; ris.innerHTML = ''; stato.textContent = ''; return; }
      const trova = l => l.map(v => ({ v, p: punti(v, parole) })).filter(x => x.p).sort((a, b) => b.p - a.p).map(x => x.v);
      const info = trova(voci).slice(0, 7), sp = trova(sponsor()).slice(0, 3);
      if (!info.length && !sp.length) {
        ris.innerHTML = `<li class="cerca-vuoto">Nessun risultato per «${esc(box.value.trim())}». Prova con un'altra parola, oppure <a href="#forum">chiedi nel forum</a>.</li>`;
        stato.textContent = 'Nessun risultato';
      } else {
        ris.innerHTML = info.map(voce).join('') + sp.map(voce).join('');
        const n = info.length + sp.length;
        stato.textContent = n === 1 ? '1 risultato' : n + ' risultati';
      }
      ris.hidden = false;
    };
    box.addEventListener('input', cerca);
    box.addEventListener('keydown', e => {
      if (e.key === 'Enter') { const a = ris.querySelector('a'); if (a) { e.preventDefault(); a.click(); } }
      if (e.key === 'Escape') { box.value = ''; cerca(); }
    });
    /* dopo aver scelto un risultato la lista si chiude, la parola cercata resta */
    ris.addEventListener('click', e => { if (e.target.closest('a')) setTimeout(() => { ris.hidden = true; }, 0); });
  }
}
