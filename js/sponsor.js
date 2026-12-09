/* AdranoInforma: gli spazi per gli sponsor (vetrina, fascia, professionisti, eventi).
   Gli sponsor si scrivono in js/dati.js, elenco "sponsor": ognuno sparisce da solo dopo la data "fino".
   Regole: niente di invadente (niente popup, niente giri automatici), sempre la scritta "Sponsor",
   link con rel="sponsored", mai vicino a emergenze, Allerta Etna e numeri utili.
   I visitatori vedono solo gli sponsor attivi e l'invito "Vuoi la tua attività in vetrina?".
   Aprendo il sito con ?spazi nell'indirizzo (es. adranoinforma.it/?spazi) si vedono anche i posti liberi:
   è la "mappa degli spazi" da mostrare ai commercianti. */
{
  const { esc, mesi } = AI, D = AI.dati;
  const POSTI = {
    vetrina: { max: Infinity, liberi: 4, nome: 'Vetrina', testo: 'Qui può comparire la tua attività: foto, contatti, WhatsApp, mappa e l\'offerta della settimana.' },
    fascia: { max: 1, liberi: 1, nome: 'Fascia sponsor', testo: "Spazio largo tra Comunità e Vivere Adrano. Più attività possono condividerlo: compaiono a turno, una per visita." },
    professionisti: { max: 1, liberi: 1, nome: 'Professionisti', testo: 'Spazio per uno studio o un professionista, accanto alla bacheca. Anche questo a turno.' },
    eventi: { max: 3, liberi: 1, nome: 'Sponsor degli eventi', testo: 'Una riga "Con il sostegno di…" sotto il programma degli eventi del paese.' }
  };
  /* categorie della vetrina: i filtri compaiono solo se ci sono attività di almeno due categorie */
  const GRUPPI = { mangiare: 'Mangiare', comprare: 'Comprare', benessere: 'Benessere', servizi: 'Servizi', professionisti: 'Professionisti' };
  const mappa = new URLSearchParams(location.search).has('spazi');
  const oggi = AI.isoOggi();

  /* --- controlli: solo dati puliti finiscono nella pagina --- */
  const data = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '');
  const valido = s => s && s.nome && POSTI[s.posto] && data(s.fino) && s.fino >= oggi;
  const foto = u => /^(https:\/\/|sponsor\/)[^"'<>\s]+$/.test(String(u || '')) ? esc(u) : '';
  const tel = t => String(t || '').replace(/[^\d+]/g, '');
  /* WhatsApp vuole il numero con il prefisso internazionale: a un numero italiano (fino a 10 cifre) aggiunge il 39 */
  const wa = t => { let n = String(t || '').replace(/\D/g, '').replace(/^00/, ''); if (n.length < 6) return ''; if (n.length <= 10) n = '39' + n; return 'https://wa.me/' + n; };
  const mappaUrl = ind => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ind + ', Adrano');
  const giorno = iso => { const d = AI.pd(iso); return d ? d.getDate() + ' ' + mesi[d.getMonth()] : ''; };
  const offerta = s => s.offerta && data(s.offertaFino) && s.offertaFino >= oggi ? s.offerta : '';

  /* --- a turno: a ogni visita la lista parte da un punto diverso, così ogni sponsor ha la sua parte --- */
  const giro = (() => { try { const n = (+localStorage.getItem('ai-giro') || 0) + 1; localStorage.setItem('ai-giro', String(n)); return n; } catch (e) { return Math.floor(Math.random() * 1000); } })();
  const ruota = l => { if (!l.length) return l; const k = giro % l.length; return l.slice(k).concat(l.slice(0, k)); };

  /* il pulsante "Contattaci": email, WhatsApp o link https da dati.js; vuoto = resta il link scritto nella pagina */
  const contatto = (() => {
    const c = String(D.contattoSponsor || '').trim();
    if (/^https:\/\//.test(c)) return c;
    if (/^[^@\s"'<>]+@[^@\s"'<>]+\.[a-z]{2,}$/i.test(c)) return 'mailto:' + c + '?subject=' + encodeURIComponent('Spazi sponsor AdranoInforma');
    if (/^\+?[\d\s]{8,}$/.test(c)) return wa(c);
    return '';
  })();

  /* un pulsante dello sponsor: il nome nascosto serve a chi usa il lettore di schermo ("Chiama Forno Esempio"),
     data-azione serve alle statistiche */
  const btn = (href, testo, s, fuori, cls = 'btn') => `<a class="${cls}" href="${esc(href)}"${fuori ? ' rel="sponsored noopener" target="_blank"' : ''} data-sponsor="${esc(s.nome)}" data-azione="${testo}">${testo}<span class="sr"> ${esc(s.nome)}</span></a>`;
  const bottoni = s => [
    tel(s.telefono) && btn('tel:' + tel(s.telefono), 'Chiama', s, false),
    wa(s.whatsapp) && btn(wa(s.whatsapp), 'WhatsApp', s, true),
    s.indirizzo && btn(mappaUrl(s.indirizzo), 'Mappa', s, true),
    AI.safe(s.link) && btn(s.link, 'Sito', s, true, 'btn primary')
  ].filter(Boolean).join('');

  const usati = new Set();
  const idDi = s => { let b = 'sp-' + String(s.nome).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), id = b, i = 2; while (usati.has(id)) id = b + '-' + i++; usati.add(id); return id; };

  const scheda = (s, id) => `<article class="sp" id="${id}" tabindex="-1"${GRUPPI[s.gruppo] ? ` data-gruppo="${s.gruppo}"` : ''}>
    <div class="sp-foto${foto(s.foto) ? '' : ' senza'}">${foto(s.foto) ? `<img src="${foto(s.foto)}" alt="" loading="lazy">` : `<span aria-hidden="true">${esc(String(s.nome).trim().charAt(0).toUpperCase())}</span>`}</div>
    <div class="sp-txt"><span class="sp-tag">Sponsor${s.categoria ? ' · ' + esc(s.categoria) : ''}</span>
      <h3>${esc(s.nome)}</h3>${s.testo ? `<p>${esc(s.testo)}</p>` : ''}${s.indirizzo ? `<p class="sp-ind">${esc(s.indirizzo)}</p>` : ''}
      ${offerta(s) ? `<p class="sp-off"><b>Offerta</b> ${esc(offerta(s))}<small> · fino al ${giorno(s.offertaFino)}</small></p>` : ''}
      <div class="sp-btn">${bottoni(s)}</div></div></article>`;

  const riga = l => `<span class="sp-tag">Sponsor</span> <span>Con il sostegno di ${l.map(({ s }) => AI.safe(s.link)
    ? `<a href="${AI.safe(s.link)}" rel="sponsored noopener" target="_blank" data-sponsor="${esc(s.nome)}" data-azione="Sito">${esc(s.nome)}</a>`
    : `<b>${esc(s.nome)}</b>`).join(', ')}</span>`;

  const libero = posto => `<div class="sp sp-libero"><span class="sp-tag">Spazio disponibile · ${POSTI[posto].nome}</span><p>${POSTI[posto].testo}</p><a class="btn" href="${esc(contatto || '#forum')}" data-contatto-sponsor>Contattaci</a></div>`;

  /* filtri della vetrina per categoria */
  const filtri = (box, l) => {
    const fil = document.querySelector('[data-filtri-vetrina]');
    if (!fil) return;
    const presenti = Object.keys(GRUPPI).filter(g => l.some(x => x.s.gruppo === g));
    fil.hidden = presenti.length < 2;
    if (fil.hidden) return;
    fil.innerHTML = ['tutte', ...presenti].map(g => `<button type="button" data-g="${g}" aria-pressed="${g === 'tutte'}">${g === 'tutte' ? 'Tutte' : GRUPPI[g]}</button>`).join('');
    fil.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      for (const x of fil.children) x.setAttribute('aria-pressed', String(x === b));
      for (const c of box.querySelectorAll('.sp:not(.sp-libero)')) c.hidden = b.dataset.g !== 'tutte' && c.dataset.gruppo !== b.dataset.g;
    };
  };

  /* gli sponsor ora nella pagina: li usa anche la ricerca (js/cerca.js) */
  AI.sponsorMostrati = [];

  AI.mostraSponsor = () => {
    usati.clear(); AI.sponsorMostrati = [];
    for (const box of document.querySelectorAll('[data-slot]')) {
      const posto = box.dataset.slot, P = POSTI[posto];
      if (!P) continue;
      const attivi = ruota((D.sponsor || []).filter(s => valido(s) && s.posto === posto)).slice(0, P.max).map(s => ({ s, id: idDi(s), posto }));
      const liberi = mappa ? Math.max(0, P.liberi - attivi.length) : 0;
      if (posto === 'eventi') box.innerHTML = (attivi.length ? riga(attivi) : '') + (liberi ? libero(posto) : '');
      else box.innerHTML = attivi.map(x => scheda(x.s, x.id)).join('') + Array.from({ length: liberi }, () => libero(posto)).join('');
      box.hidden = !box.innerHTML;
      if (posto === 'vetrina') filtri(box, attivi);
      AI.sponsorMostrati.push(...attivi.map(x => ({ ...x, offerta: offerta(x.s) })));
    }
    if (contatto) for (const a of document.querySelectorAll('[data-contatto-sponsor]')) a.href = contatto;
  };
  AI.mostraSponsor();

  /* statistiche da mostrare agli sponsor: ogni clic su Chiama, WhatsApp, Mappa, Sito e Contattaci
     va a Plausible (statistiche senza cookie), se è stato aggiunto alla pagina. Sul sito di prova non conta niente. */
  AI.traccia = (nome, dati) => { try { if (typeof window.plausible === 'function') window.plausible(nome, { props: dati }); } catch (e) { /* le statistiche non devono mai rompere la pagina */ } };
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-azione],[data-contatto-sponsor]');
    if (!a) return;
    if (a.dataset.azione) AI.traccia('Clic sponsor', { sponsor: a.dataset.sponsor, azione: a.dataset.azione, posto: a.closest('[data-slot]')?.dataset.slot || 'ricerca' });
    else AI.traccia('Contatto spazi sponsor', { pagina: location.pathname });
  });

  /* mappa degli spazi: una striscia in cima avvisa che i posti liberi li vede solo chi ha questo link */
  if (mappa) {
    const bar = document.createElement('div');
    bar.className = 'sp-mappa';
    bar.innerHTML = 'Mappa degli spazi sponsor: i riquadri tratteggiati sono i posti liberi. I visitatori normali non li vedono. <a href="' + esc(location.pathname) + '">Esci dalla mappa</a>';
    document.body.prepend(bar);
  }
}
