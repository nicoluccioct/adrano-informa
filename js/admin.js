/* AdranoInforma: area amministratore e contenuti modificabili.
   - "content": i contenuti pubblicati (avviso in evidenza, farmacia di turno, eventi, notizie, vetrina)
   - "drafts": le bozze, visibili solo al proprietario
   Si vede solo se la piattaforma dice che sei il proprietario o puoi modificare la pagina. */
{
  const { $, esc, safe, mesi, pd } = AI;
  const D = AI.DEF;
  const BLOCKS = {
    banner: { name: 'Avviso in evidenza', hint: "Una frase che compare in cima al sito, per esempio un'allerta o una chiusura. Lascia vuoto per non mostrarlo.", single: true, fields: [['text', 'Testo', 'area'], ['link', 'Link (https://…)', 'url']], def: () => ({ text: '', link: '' }) },
    farm: { name: 'Farmacia di turno', hint: 'Compare nel riquadro "Oggi" e nella sezione Farmacie solo nel giorno indicato, al posto del calendario dei turni (che si aggiorna da solo da js/dati.js). Usala per un cambio o un\'eccezione, e solo da una fonte ufficiale.', single: true, fields: [['date', 'Giorno', 'date'], ['name', 'Farmacia', 'farm'], ['note', 'Note (es. orario, fonte)', 'text']], def: () => ({ date: AI.isoOggi(), name: '', note: '' }) },
    events: { name: 'Eventi', hint: 'Gli eventi passati spariscono da soli.', fields: [['date', 'Data', 'date'], ['title', 'Titolo', 'text'], ['details', 'Dettagli (luogo, ora)', 'area']], def: () => D.events.map(e => ({ ...e })), row: () => ({ date: AI.isoOggi(), title: '', details: '' }) },
    news: { name: 'Notizie dal Comune', hint: "Riassunto semplice con link all'avviso originale.", fields: [['title', 'Titolo', 'text'], ['text', 'Riassunto', 'area'], ['link', "Link all'originale (https://…)", 'url']], def: () => D.news.map(e => ({ ...e })), row: () => ({ title: '', text: '', link: '' }) },
    shops: { name: 'Vetrina attività', hint: 'Inserisci solo attività che hanno dato il consenso.', fields: [['name', 'Nome', 'text'], ['cat', 'Categoria', 'text'], ['desc', 'Descrizione', 'area'], ['link', 'Menu digitale o sito (https://…)', 'url']], def: () => [], row: () => ({ name: '', cat: '', desc: '', link: '' }) }
  };
  let conn = null, isAdmin = false, pub = {}, drafts = {}, work = {}, board = [], forum = [], preview = false;

  /* --- mostra i contenuti sul sito --- */
  const apply = c => {
    const b = c.banner, bn = $('banner');
    if (b && b.text) { bn.hidden = false; bn.innerHTML = esc(b.text) + (safe(b.link) ? ` <a href="${safe(b.link)}">Leggi</a>` : ''); } else bn.hidden = true;
    AI.mostraTurno(c.farm || null); /* scelta manuale di oggi, altrimenti calendario dei turni */
    if (c.events) {
      const up = c.events.items.map(e => ({ d: pd(e.date), title: e.title, details: e.details })).filter(e => e.d && e.d >= AI.oggi() && e.title).sort((a, b) => a.d - b.d);
      $('evList').innerHTML = up.length ? AI.htmlEventi(up) : '<p class="status">Nessun evento in programma al momento.</p>';
      AI.mostraProssimo(up[0]);
    } else if (D.html.ev != null) { $('evList').innerHTML = D.html.ev; $('tEv').textContent = D.html.tEv; $('tEvS').textContent = D.html.tEvS; }
    if (c.news) $('newsList').innerHTML = AI.htmlNotizie(c.news.items.filter(n => n.title));
    else if (D.html.news != null) $('newsList').innerHTML = D.html.news;
    if (c.shops && c.shops.items.some(s => s.name)) {
      $('shopBox').innerHTML = '<div class="shops">' + c.shops.items.filter(s => s.name).map(s => `<div class="shop"><span class="cat">${esc(s.cat)}</span><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p>${safe(s.link) ? `<a class="btn primary" href="${safe(s.link)}">Vedi il menu</a>` : ''}</div>`).join('') + '</div>';
      $('shopBox').className = '';
    } else if (D.html.shop != null) { $('shopBox').innerHTML = D.html.shop; $('shopBox').className = 'tile'; }
  };
  const shown = () => preview ? Object.fromEntries(Object.keys(BLOCKS).map(k => [k, work[k] ? (BLOCKS[k].single ? work[k] : { items: work[k] }) : pub[k]])) : pub;
  $('pvExit').onclick = () => { preview = false; $('pvBar').hidden = true; apply(pub); location.hash = 'admin'; };

  /* --- area amministratore --- */
  const tab = t => { for (const b of $('aTabs').children) b.setAttribute('aria-pressed', b.dataset.t === t); $('aPan').hidden = t !== 'pan'; $('aMod').hidden = t !== 'mod'; $('aCon').hidden = t !== 'con'; };
  $('aTabs').onclick = e => { const b = e.target.closest('button'); if (b) tab(b.dataset.t); };
  const openAdmin = () => { if (!isAdmin) return; $('admin').hidden = false; $('admin').scrollIntoView(); };
  $('aOpen').onclick = () => { location.hash = 'admin'; openAdmin(); };
  /* pulsante "Amministra" nel menu in alto: funziona anche se l'indirizzo è già #admin */
  $('aTop').onclick = e => { e.preventDefault(); history.replaceState(null, '', '#admin'); openAdmin(); };
  addEventListener('hashchange', () => { if (location.hash === '#admin') openAdmin(); });
  const nomeSez = s => AI.SEZIONI?.[s]?.nome || s;

  const stato = k => drafts[k] && (!pub[k] || (drafts[k].at || 0) > (pub[k].at || 0)) ? '<span class="pill warn">Bozza da pubblicare</span>' : pub[k] ? '<span class="pill ok">Pubblicato</span>' : '<span class="pill">Contenuto iniziale</span>';
  const drawPan = () => {
    const cnt = s => board.filter(i => i.sec === s).length;
    const aperte = board.filter(i => i.sec === 'segnalazioni' && i.status !== 'Risolta').length;
    const risp = forum.reduce((a, t) => a + (t.replies || 0), 0);
    const t = (k, v, s) => `<div class="tile"><p class="k">${k}</p><p class="v">${v}</p>${s ? `<p class="s">${s}</p>` : ''}</div>`;
    const sez = ['annunci', 'lavoro', 'animali', 'smarriti', 'aiuto', 'professionisti'];
    $('aPan').innerHTML = `<div class="stats">${t('Discussioni nel forum', forum.length, (risp === 1 ? '1 risposta' : risp + ' risposte'))}${t('Segnalazioni da gestire', aperte, 'su ' + cnt('segnalazioni') + ' totali')}${t('Messaggi in bacheca', sez.reduce((a, s) => a + cnt(s), 0), sez.map(s => nomeSez(s) + ' ' + cnt(s)).join(' · '))}
    ${t('Visitatori', '—', 'Qui non si possono contare. Sul sito vero useremo uno strumento di statistiche.')}</div>
    <div class="blk" style="margin-top:16px"><h3>Stato dei contenuti</h3><div class="list" style="margin-top:10px">${Object.keys(BLOCKS).map(k => `<div class="row"><b>${BLOCKS[k].name}</b>${stato(k)}</div>`).join('')}</div></div>`;
  };
  const drawMod = () => {
    const all = [...board.map(i => ({ ...i, kind2: nomeSez(i.sec), path: 'board/' + i.id })), ...forum.map(t => ({ ...t, kind2: 'Forum', path: 'forum/' + t.id }))].sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 60);
    $('aMod').innerHTML = all.length ? '<div class="list">' + all.map(i => `<div class="row"><div><span class="pill">${esc(i.kind2)}</span><b>${esc(i.title)}</b><small>${esc((i.text || '').slice(0, 140))}</small></div><button type="button" class="link" data-adel="${esc(i.path)}">Elimina</button></div>`).join('') + '</div>' : '<p class="status">Nessun messaggio da controllare.</p>';
  };
  $('aMod').onclick = async e => {
    const b = e.target.closest('[data-adel]'); if (!b || !conn) return;
    if (!AI.conferma(b)) return;
    try { await conn.db.doc(b.dataset.adel).delete(); } catch (err) { b.textContent = 'Errore'; }
  };

  const field = (k, i, [f, l, t]) => {
    const v = BLOCKS[k].single ? work[k][f] : work[k][i][f];
    const a = `data-k="${k}" data-i="${i}" data-f="${f}"`;
    if (t === 'area') return `<label>${l}<textarea ${a} maxlength="600">${esc(v)}</textarea></label>`;
    if (t === 'farm') return `<label>${l}<select ${a}><option value="">Nessuna</option>${D.farm.map(x => `<option${x === v ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></label>`;
    return `<label>${l}<input ${a} type="${t === 'date' ? 'date' : t === 'url' ? 'url' : 'text'}" value="${esc(v)}" maxlength="200"></label>`;
  };
  const drawCon = () => {
    $('aCon').innerHTML = `<p class="hint" style="margin-bottom:14px">Come funziona: modifichi, premi "Salva bozza", guardi l'anteprima sul sito e solo quando sei convinto premi "Pubblica".</p>` + Object.keys(BLOCKS).map(k => {
      const B = BLOCKS[k];
      if (!work[k]) work[k] = drafts[k] ? JSON.parse(JSON.stringify(B.single ? drafts[k] : drafts[k].items)) : pub[k] ? JSON.parse(JSON.stringify(B.single ? pub[k] : pub[k].items)) : B.def();
      if (B.single) delete work[k].at;
      const body = B.single
        ? `<div class="erow">${B.fields.map(f => field(k, 0, f)).join('')}</div>`
        : work[k].map((_, i) => `<div class="erow">${B.fields.map(f => field(k, i, f)).join('')}<button type="button" class="link" data-rm="${k}" data-i="${i}">Togli</button></div>`).join('') + `<button type="button" data-add="${k}">+ Aggiungi</button>`;
      return `<div class="blk"><h3>${B.name} ${stato(k)}</h3><p class="hint">${B.hint}</p>${body}<div class="ebar"><button type="button" data-save="${k}">Salva bozza</button><button type="button" data-pv="1">Anteprima sul sito</button><button type="button" class="primary" data-pub="${k}">Pubblica</button><button type="button" class="link" data-reset="${k}">Annulla modifiche</button></div><p class="hint" data-msg="${k}"></p></div>`;
    }).join('');
  };
  $('aCon').addEventListener('input', e => {
    const t = e.target; if (!t.dataset.k) return;
    const k = t.dataset.k;
    if (BLOCKS[k].single) work[k][t.dataset.f] = t.value; else work[k][+t.dataset.i][t.dataset.f] = t.value;
  });
  const msg = (k, m) => { const el = document.querySelector(`[data-msg="${k}"]`); if (el) el.textContent = m; };
  const pack = k => BLOCKS[k].single ? { ...work[k], at: Date.now() } : { items: work[k], at: Date.now() };
  $('aCon').addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset, db = conn?.db;
    if (d.add) { work[d.add].push(BLOCKS[d.add].row()); drawCon(); }
    else if (d.rm) { work[d.rm].splice(+d.i, 1); drawCon(); }
    else if (d.reset) { delete work[d.reset]; drawCon(); }
    else if (d.pv) { preview = true; $('pvBar').hidden = false; apply(shown()); $('admin').hidden = true; window.scrollTo(0, 0); }
    else if (d.save) { try { await db.doc('drafts/' + d.save).set(pack(d.save)); msg(d.save, 'Bozza salvata.'); } catch (err) { msg(d.save, 'Non è stato possibile salvare.'); } }
    else if (d.pub) {
      if (!AI.conferma(b, 'Confermi? Tocca di nuovo')) return;
      try { const v = pack(d.pub); await db.doc('content/' + d.pub).set(v); await db.doc('drafts/' + d.pub).set(v); msg(d.pub, 'Pubblicato: ora lo vedono tutti.'); } catch (err) { msg(d.pub, 'Non è stato possibile pubblicare.'); }
    }
  });

  (async () => {
    conn = await AI.connetti();
    if (!conn) return;
    const db = conn.db;
    db.collection('content').onSnapshot(snap => { pub = {}; for (const d of snap.docs) pub[d.id] = d.data(); if (!preview) apply(pub); if (isAdmin) drawPan(); }, () => {});
    isAdmin = conn.canMod;
    if (!isAdmin) return;
    $('aOpen').hidden = false; $('aTop').hidden = false;
    db.collection('drafts').onSnapshot(snap => {
      drafts = {}; for (const d of snap.docs) drafts[d.id] = d.data();
      drawPan();
      if ($('aCon').innerHTML === '') drawCon();
      else for (const k of Object.keys(BLOCKS)) { const h = document.querySelector(`[data-save="${k}"]`)?.closest('.blk')?.querySelector('h3 .pill'); if (h) h.outerHTML = stato(k); }
    }, () => {});
    db.collection('board').orderBy('at', 'desc').limit(300).onSnapshot(s => { board = s.docs.map(d => { const i = { id: d.id, ...d.data() }; if (AI.sezioneDi) i.sec = AI.sezioneDi(i); return i; }); drawPan(); drawMod(); }, () => {});
    db.collection('forum').orderBy('lastAt', 'desc').limit(100).onSnapshot(s => { forum = s.docs.map(d => ({ id: d.id, ...d.data() })); drawPan(); drawMod(); }, () => {});
    drawPan(); drawMod();
    if (location.hash === '#admin') openAdmin();
  })();
}
