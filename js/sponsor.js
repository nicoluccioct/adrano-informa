/* AdranoInforma: gli spazi per gli sponsor (vetrina, fascia, professionisti).
   Gli sponsor si scrivono in js/dati.js, elenco "sponsor": ognuno sparisce da solo dopo la data "fino".
   I visitatori vedono solo gli sponsor attivi e l'invito "Vuoi la tua attività in vetrina?".
   Aprendo il sito con ?spazi nell'indirizzo (es. adranoinforma.it/?spazi) si vedono anche i posti liberi:
   è la "mappa degli spazi" da mostrare ai commercianti. */
{
  const { esc } = AI, D = AI.dati;
  const POSTI = {
    vetrina: { max: 4, nome: 'Vetrina', testo: 'Qui può comparire la tua attività: foto, contatti, WhatsApp e mappa.' },
    fascia: { max: 1, nome: 'Fascia sponsor', testo: "Spazio largo per un solo sponsor alla volta: un evento o un'attività del territorio." },
    professionisti: { max: 1, nome: 'Professionisti', testo: 'Spazio per uno studio o un professionista, accanto alla bacheca.' }
  };
  const mappa = new URLSearchParams(location.search).has('spazi');

  /* --- controlli: solo dati puliti finiscono nella pagina --- */
  const valido = s => s && s.nome && POSTI[s.posto] && /^\d{4}-\d{2}-\d{2}$/.test(s.fino || '') && s.fino >= AI.isoOggi();
  const foto = u => /^(https:\/\/|sponsor\/)[^"'<>\s]+$/.test(String(u || '')) ? esc(u) : '';
  const tel = t => String(t || '').replace(/[^\d+]/g, '');
  /* WhatsApp vuole il numero con il prefisso internazionale: a un numero italiano (fino a 10 cifre) aggiunge il 39 */
  const wa = t => { let n = String(t || '').replace(/\D/g, '').replace(/^00/, ''); if (n.length < 6) return ''; if (n.length <= 10) n = '39' + n; return 'https://wa.me/' + n; };
  const mappaUrl = ind => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ind + ', Adrano');

  /* il pulsante "Contattaci": email, WhatsApp o link https da dati.js; altrimenti il forum */
  const contatto = (() => {
    const c = String(D.contattoSponsor || '').trim();
    if (/^https:\/\//.test(c)) return c;
    if (/^[^@\s"'<>]+@[^@\s"'<>]+\.[a-z]{2,}$/i.test(c)) return 'mailto:' + c + '?subject=' + encodeURIComponent('Vetrina AdranoInforma');
    if (/^\+?[\d\s]{8,}$/.test(c)) return wa(c);
    return '#forum';
  })();

  const bottoni = s => [
    tel(s.telefono) && `<a class="btn" href="tel:${tel(s.telefono)}">Chiama</a>`,
    wa(s.whatsapp) && `<a class="btn" href="${wa(s.whatsapp)}">WhatsApp</a>`,
    s.indirizzo && `<a class="btn" href="${esc(mappaUrl(s.indirizzo))}">Mappa</a>`,
    AI.safe(s.link) && `<a class="btn primary" href="${AI.safe(s.link)}">Sito</a>`
  ].filter(Boolean).join('');

  const scheda = s => `<article class="sp">
    <div class="sp-foto${foto(s.foto) ? '' : ' senza'}">${foto(s.foto) ? `<img src="${foto(s.foto)}" alt="" loading="lazy">` : `<span aria-hidden="true">${esc(String(s.nome).trim().charAt(0).toUpperCase())}</span>`}</div>
    <div class="sp-txt"><span class="sp-tag">Sponsor${s.categoria ? ' · ' + esc(s.categoria) : ''}</span>
      <h3>${esc(s.nome)}</h3>${s.testo ? `<p>${esc(s.testo)}</p>` : ''}${s.indirizzo ? `<p class="sp-ind">${esc(s.indirizzo)}</p>` : ''}
      <div class="sp-btn">${bottoni(s)}</div></div></article>`;

  const libero = posto => `<div class="sp sp-libero"><span class="sp-tag">Spazio disponibile · ${POSTI[posto].nome}</span><p>${POSTI[posto].testo}</p><a class="btn" href="${esc(contatto)}">Contattaci</a></div>`;

  AI.mostraSponsor = () => {
    for (const box of document.querySelectorAll('[data-slot]')) {
      const posto = box.dataset.slot, P = POSTI[posto];
      if (!P) continue;
      const attivi = (D.sponsor || []).filter(s => valido(s) && s.posto === posto).slice(0, P.max);
      const liberi = mappa ? P.max - attivi.length : 0;
      box.innerHTML = attivi.map(scheda).join('') + Array.from({ length: liberi }, () => libero(posto)).join('');
      box.hidden = !box.innerHTML;
    }
    for (const a of document.querySelectorAll('[data-contatto-sponsor]')) a.href = contatto;
  };
  AI.mostraSponsor();

  /* mappa degli spazi: una striscia in cima avvisa che i posti liberi li vede solo chi ha questo link */
  if (mappa) {
    const bar = document.createElement('div');
    bar.className = 'sp-mappa';
    bar.innerHTML = 'Mappa degli spazi sponsor: i riquadri tratteggiati sono i posti liberi. I visitatori normali non li vedono. <a href="' + esc(location.pathname) + '">Esci dalla mappa</a>';
    document.body.prepend(bar);
  }
}
