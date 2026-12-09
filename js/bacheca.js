/* AdranoInforma: la bacheca unita (annunci, lavoro, smarriti, aiuto, professionisti)
   e le segnalazioni. Tutti i messaggi stanno nella raccolta "board" dell'archivio,
   con il campo "sec" che dice a quale sezione appartengono. */
{
  const { $, esc } = AI;

  /* Le sezioni: nome nei filtri, tipi possibili, esempio di titolo, testo del pulsante, messaggio se vuota */
  const SEC = {
    annunci: { nome: 'Annunci', kinds: ['Vendo', 'Cerco', 'Regalo'], tit: 'Es. Vendo bici da bambino', btn: 'Pubblica annuncio', empty: 'Nessun annuncio. Metti il primo.', desc: 'Vendo, cerco, regalo.' },
    lavoro: { nome: 'Lavoro', kinds: ['Offro lavoro', 'Cerco lavoro'], tit: 'Es. Panificio cerca commesso part-time', btn: 'Pubblica', empty: "Ancora nessuna offerta. Hai un'attività che cerca personale? Scrivilo qui.", desc: 'Offerte delle attività di Adrano e persone che cercano lavoro. Per i concorsi e i bandi pubblici controlla sempre il <a href="https://www.comune.adrano.ct.it/">sito del Comune</a>.' },
    animali: { nome: 'Animali smarriti', kinds: ['Animale perso', 'Animale trovato'], tit: 'Es. Perso gatto grigio in via Catania', btn: 'Pubblica', empty: 'Nessun animale segnalato. Speriamo resti così.', desc: 'Hai perso o trovato un animale? Scrivi dove e quando lo hai visto l\'ultima volta e lascia un contatto.' },
    smarriti: { nome: 'Oggetti smarriti', kinds: ['Smarrito', 'Trovato'], tit: 'Es. Perse chiavi in piazza Umberto', btn: 'Pubblica', empty: 'Nessun oggetto segnalato. Speriamo resti così.', desc: 'Hai perso o trovato un oggetto? Scrivilo qui, con il posto e il giorno.' },
    aiuto: { nome: 'Aiuto a domicilio', kinds: ['Mi offro come volontario', 'Chiedo aiuto'], tit: 'Es. Posso fare la spesa il martedì mattina', btn: 'Pubblica', empty: 'Ancora nessuno. Puoi essere il primo volontario.', desc: 'Spesa e farmaci per anziani e per chi non può uscire. I volontari si offrono, chi ha bisogno lo chiede.' },
    professionisti: { nome: 'Professionisti', kinds: ['Idraulico', 'Elettricista', 'Babysitter', 'Muratore', 'Altro'], tit: 'Nome e mestiere del professionista', btn: 'Consiglia', empty: 'Ancora nessun consiglio. Conosci qualcuno bravo e onesto?', note: 'Consiglia solo chi hai provato di persona.', desc: 'Idraulici, elettricisti, babysitter: le persone di fiducia consigliate da chi le ha provate.' },
    segnalazioni: { nome: 'Segnalazioni', kinds: ['Buca in strada', 'Lampione spento', 'Rifiuti abbandonati', 'Verde pubblico', 'Altro'], tit: 'Dove? Es. Via Roma, davanti al civico 12', btn: 'Invia segnalazione', empty: 'Nessuna segnalazione per ora.', status: true }
  };
  AI.SEZIONI = SEC;
  const BACHECA = ['annunci', 'lavoro', 'animali', 'smarriti', 'aiuto', 'professionisti'];
  /* I messaggi scritti prima della sezione "animali" stavano in "smarriti" con il tipo
     "Animale perso/trovato": li mostriamo tra gli animali, senza cambiare l'archivio. */
  AI.sezioneDi = i => (i.sec === 'smarriti' && /^Animale/.test(i.kind || '')) ? 'animali' : i.sec;
  const STATI = ['Inviata', 'Presa in carico', 'Risolta'];

  let conn = null, pronto = false, items = [];

  /* --- costruisce un riquadro: con più sezioni ha i filtri e il campo "Sezione" --- */
  const crea = (box, secs) => {
    const multi = secs.length > 1;
    const st = { box, secs, multi, filtro: multi ? 'tutti' : secs[0] };
    box.innerHTML = `<div>
      ${multi ? `<div class="chips" role="group" aria-label="Filtra la bacheca" data-fil>${['tutti', ...secs].map(s => `<button type="button" data-fs="${s}" aria-pressed="${s === 'tutti'}">${s === 'tutti' ? 'Tutti' : SEC[s].nome}</button>`).join('')}</div><p class="hint bdesc" data-desc></p>` : ''}
      <p class="status" data-st aria-live="polite">Caricamento…</p><div class="items" data-items></div></div>
      <div class="bd-side"><form data-f><h3>${multi ? 'Scrivi in bacheca' : 'Scrivi qui'}</h3>
      ${multi ? `<label>Sezione<select data-k="sec">${secs.map(s => `<option value="${s}">${SEC[s].nome}</option>`).join('')}</select></label>` : ''}
      <label>Tipo<select data-k="kind"></select></label>
      <label>Titolo<input data-k="title" required maxlength="100"></label>
      <label>Dettagli<textarea data-k="text" maxlength="800"></textarea></label>
      <label data-contatto>Contatto (facoltativo)<input data-k="contact" maxlength="80" placeholder="Telefono o email"></label>
      <button class="primary" type="submit"></button>
      <p class="hint" data-note></p></form>${multi ? '<aside class="sp-pro" data-slot="professionisti" aria-label="Sponsor" hidden></aside>' : ''}</div>`;
    st.form = box.querySelector('[data-f]');
    st.q = k => st.form.querySelector(`[data-k="${k}"]`);
    impostaModulo(st, secs[0]);
    return st;
  };

  /* il modulo si adatta alla sezione scelta: tipi, esempio, pulsante, contatto */
  const impostaModulo = (st, s) => {
    const c = SEC[s];
    if (st.multi) st.q('sec').value = s;
    st.q('kind').innerHTML = c.kinds.map(k => `<option>${esc(k)}</option>`).join('');
    st.q('title').placeholder = c.tit;
    st.form.querySelector('[type=submit]').textContent = c.btn;
    st.form.querySelector('[data-contatto]').hidden = !!c.status;
    st.form.querySelector('[data-note]').textContent = (c.note ? c.note + ' ' : '') + (c.status ? '' : 'Il contatto sarà visibile a tutti. ') + 'I messaggi non adatti vengono rimossi.';
  };

  const sezioneDi = st => st.multi ? st.q('sec').value : st.secs[0];

  const scegliFiltro = (st, f) => {
    st.filtro = f;
    for (const b of st.box.querySelectorAll('[data-fs]')) b.setAttribute('aria-pressed', b.dataset.fs === f);
    st.box.querySelector('[data-desc]').innerHTML = f === 'tutti' ? '' : SEC[f].desc;
    if (f !== 'tutti') impostaModulo(st, f);
    draw();
  };

  const riquadri = [];
  const bacheca = document.querySelector('[data-bacheca]');
  const segnala = document.querySelector('[data-segnala]');
  if (bacheca) riquadri.push(crea(bacheca, BACHECA));
  if (segnala) riquadri.push(crea(segnala, ['segnalazioni']));
  const stB = riquadri.find(r => r.multi);

  /* --- disegna i messaggi --- */
  const draw = () => {
    for (const st of riquadri) {
      const l = items.filter(i => st.secs.includes(i.sec) && (st.filtro === 'tutti' || i.sec === st.filtro));
      const vuota = st.filtro === 'tutti' ? 'La bacheca è vuota. Metti il primo annuncio.' : SEC[st.filtro].empty;
      st.box.querySelector('[data-st]').textContent = !pronto ? 'Caricamento…'
        : !conn ? 'In questa vista la sezione condivisa non è disponibile: serve accedere con un account.'
        : (l.length ? '' : vuota);
      st.box.querySelector('[data-items]').innerHTML = l.map(i => {
        const c = SEC[i.sec], mine = conn && (i.author === conn.me || conn.canMod);
        const etichetta = c.status ? i.kind + ' · ' + (i.status || 'Inviata') : (st.multi ? c.nome + ' · ' : '') + i.kind;
        return `<div class="item"><span class="pill${i.status === 'Risolta' ? ' ok' : ''}">${esc(etichetta)}</span><b>${esc(i.title)}</b>${i.text ? `<p>${esc(i.text)}</p>` : ''}${i.contact ? `<p><strong>Contatto:</strong> ${esc(i.contact)}</p>` : ''}<span class="meta">${esc(AI.nome(i.author))} · ${AI.ago(i.at)}</span>
        <div class="acts">${c.status && conn?.canMod ? `<button type="button" class="link" data-st-id="${esc(i.id)}">Cambia stato</button>` : ''}${mine ? `<button type="button" class="link" data-del="${esc(i.id)}">Elimina</button>` : ''}</div></div>`;
      }).join('');
    }
  };

  /* --- eventi: filtri, cambio sezione nel modulo, pubblica, elimina, cambia stato --- */
  for (const st of riquadri) {
    st.box.addEventListener('click', async e => {
      const f = e.target.closest('[data-fs]');
      if (f) { scegliFiltro(st, f.dataset.fs); return; }
      const d = e.target.closest('[data-del]'), x = e.target.closest('[data-st-id]');
      if (d && conn) {
        if (!AI.conferma(d)) return;
        try { await conn.db.doc('board/' + d.dataset.del).delete(); } catch (err) { d.textContent = 'Non eliminabile'; }
      }
      if (x && conn) {
        const i = items.find(y => y.id === x.dataset.stId); if (!i) return;
        const n = STATI[(STATI.indexOf(i.status || 'Inviata') + 1) % STATI.length];
        try { await conn.db.doc('board/' + i.id).update({ status: n }); } catch (err) { x.textContent = 'Non permesso'; }
      }
    });
    if (st.multi) st.q('sec').addEventListener('change', () => impostaModulo(st, st.q('sec').value));
    st.form.addEventListener('submit', async e => {
      e.preventDefault();
      const out = st.box.querySelector('[data-st]');
      if (!conn) { out.textContent = 'Per scrivere serve accedere con il proprio account.'; return; }
      const v = k => (st.q(k)?.value || '').trim(), s = sezioneDi(st), title = v('title');
      if (!title) return;
      const btn = st.form.querySelector('[type=submit]'); btn.disabled = true;
      try {
        const at = Date.now();
        const dati = { sec: s, kind: v('kind'), title, text: v('text'), contact: SEC[s].status ? '' : v('contact'), author: conn.me, at };
        if (SEC[s].status) dati.status = 'Inviata';
        await conn.db.collection('board').doc(AI.nuovoId(at)).set(dati);
        st.form.reset(); impostaModulo(st, s);
        if (st.multi && st.filtro !== 'tutti' && st.filtro !== s) scegliFiltro(st, s);
      } catch (err) { out.textContent = 'Non è stato possibile pubblicare. Forse non hai il permesso di scrivere.'; }
      btn.disabled = false;
    });
  }

  /* --- i vecchi indirizzi (#lavoro, #smarriti…) aprono la bacheca con quel filtro --- */
  const daIndirizzo = h => {
    if (!stB || !BACHECA.includes(h)) return false;
    scegliFiltro(stB, h);
    $('bacheca').scrollIntoView();
    return true;
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && daIndirizzo(a.getAttribute('href').slice(1))) { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); }
  });
  addEventListener('hashchange', () => daIndirizzo(location.hash.slice(1)));
  daIndirizzo(location.hash.slice(1));

  draw();

  /* --- collegamento all'archivio --- */
  (async () => {
    const timer = setTimeout(() => { if (!pronto) for (const st of riquadri) st.box.querySelector('[data-st]').textContent = 'Le sezioni condivise non rispondono. Riprova più tardi.'; }, 10000);
    conn = await AI.connetti();
    if (!conn) { clearTimeout(timer); pronto = true; draw(); return; }
    conn.db.collection('board').orderBy('at', 'desc').limit(300).onSnapshot(async snap => {
      clearTimeout(timer);
      items = snap.docs.map(d => { const i = { id: d.id, ...d.data() }; i.sec = AI.sezioneDi(i); return i; }).filter(i => SEC[i.sec]);
      await AI.caricaNomi(items.map(i => i.author));
      pronto = true; draw();
      AI.ultimiBoard = items; /* per il riquadro riassuntivo, anche se si carica dopo */
      document.dispatchEvent(new CustomEvent('ai:board', { detail: items }));
    }, () => { clearTimeout(timer); pronto = true; for (const st of riquadri) st.box.querySelector('[data-st]').textContent = 'Non è stato possibile caricare.'; });
  })();
}
