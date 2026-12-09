/* AdranoInforma: il forum. Discussioni nella raccolta "forum",
   risposte nella sotto-raccolta "forum/<id>/replies". */
{
  const { $, esc } = AI;
  const CATS = ['Tutte', 'Domande', 'Segnalazioni', 'Eventi', 'Compro/Vendo', 'Chiacchiere'];
  let cat = 'Tutte', topics = [], conn = null, openId = null, unsubR = null;

  const drawCats = () => { $('fCats').innerHTML = CATS.map(c => `<button type="button" data-c="${c}" aria-pressed="${c === cat}">${c}</button>`).join(''); };
  $('fCats').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cat = b.dataset.c; drawCats(); drawList(); });

  const drawList = () => {
    const l = topics.filter(t => cat === 'Tutte' || t.cat === cat);
    $('fList').innerHTML = l.length
      ? l.map(t => `<button type="button" class="topic" data-id="${esc(t.id)}"><span class="pill">${esc(t.cat)}</span><b>${esc(t.title)}</b><small>${esc(AI.nome(t.author))} · ${(t.replies || 0) === 1 ? '1 risposta' : (t.replies || 0) + ' risposte'} · ${AI.ago(t.lastAt || t.at)}</small></button>`).join('')
      : (conn ? '<p class="status">Ancora nessuna discussione qui. Apri tu la prima.</p>' : '');
  };
  $('fList').addEventListener('click', e => { const b = e.target.closest('.topic'); if (b) openTopic(b.dataset.id); });

  const closeTopic = () => {
    if (unsubR) { try { unsubR(); } catch (e) {} unsubR = null; }
    openId = null; $('fView').hidden = true; $('fList').hidden = false; $('fCats').hidden = false;
    drawList();
  };

  const openTopic = id => {
    const t = topics.find(x => x.id === id); if (!t || !conn) return;
    const db = conn.db;
    openId = id; $('fList').hidden = true; $('fCats').hidden = true; $('fStatus').textContent = '';
    const v = $('fView'); v.hidden = false;
    const mine = t.author === conn.me || conn.canMod;
    v.innerHTML = `<button type="button" class="link" id="fBack">← Tutte le discussioni</button>
    <div class="post"><span class="pill">${esc(t.cat)}</span><h3 style="margin-top:8px">${esc(t.title)}</h3><span class="meta">${esc(AI.nome(t.author))} · ${AI.ago(t.at)}</span><p>${esc(t.text)}</p>${mine ? '<button type="button" class="link" id="fDel">Elimina discussione</button>' : ''}</div>
    <div class="list" id="fReplies" style="margin:14px 0"><p class="status">Caricamento risposte…</p></div>
    <form id="rForm"><label>La tua risposta<textarea id="rTxt" required maxlength="1000"></textarea></label><button class="primary" type="submit">Rispondi</button></form>`;
    $('fBack').onclick = closeTopic;
    if (mine) $('fDel').onclick = async () => {
      const b = $('fDel'); if (!AI.conferma(b)) return;
      try { await db.doc('forum/' + id).delete(); closeTopic(); } catch (e) { b.textContent = 'Non è stato possibile eliminare'; }
    };
    $('rForm').addEventListener('submit', async e => {
      e.preventDefault();
      const x = $('rTxt').value.trim(); if (!x) return;
      const btn = e.target.querySelector('button'); btn.disabled = true;
      try {
        const now = Date.now();
        await db.collection('forum/' + id + '/replies').doc(AI.nuovoId(now)).set({ text: x, author: conn.me, at: now });
        await db.doc('forum/' + id).update({ replies: (t.replies || 0) + 1, lastAt: now });
        $('rTxt').value = '';
      } catch (err) { btn.textContent = 'Errore, riprova'; }
      btn.disabled = false;
    });
    unsubR = db.collection('forum/' + id + '/replies').orderBy('at').onSnapshot(async snap => {
      const rs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      await AI.caricaNomi(rs.map(r => r.author));
      const el = $('fReplies'); if (!el || openId !== id) return;
      el.innerHTML = rs.length
        ? rs.map(r => `<div class="reply"><span class="meta">${esc(AI.nome(r.author))} · ${AI.ago(r.at)}</span><p>${esc(r.text)}</p>${(r.author === conn.me || conn.canMod) ? `<button type="button" class="link" data-r="${esc(r.id)}">Elimina</button>` : ''}</div>`).join('')
        : '<p class="status">Nessuna risposta ancora.</p>';
    }, () => { const el = $('fReplies'); if (el) el.innerHTML = '<p class="status">Risposte non disponibili.</p>'; });
    $('fReplies').addEventListener('click', async e => {
      const b = e.target.closest('[data-r]'); if (!b) return;
      try { await db.doc('forum/' + id + '/replies/' + b.dataset.r).delete(); } catch (err) { b.textContent = 'Non eliminabile'; }
    });
  };

  /* apre una discussione da fuori (il riquadro "Ultimi dalla comunità") */
  AI.apriDiscussione = id => {
    if (!topics.find(t => t.id === id)) return;
    history.replaceState(null, '', '#forum');
    openTopic(id);
    $('forum').scrollIntoView();
  };

  $('fForm').addEventListener('submit', async e => {
    e.preventDefault();
    if (!conn) { $('fStatus').textContent = 'Per scrivere nel forum serve accedere con il proprio account.'; return; }
    const title = $('fTit').value.trim(), text = $('fTxt').value.trim(); if (!title || !text) return;
    const btn = $('fBtn'); btn.disabled = true;
    try {
      const now = Date.now();
      await conn.db.collection('forum').doc(AI.nuovoId(now)).set({ cat: $('fCat').value, title, text, author: conn.me, at: now, lastAt: now, replies: 0 });
      $('fTit').value = ''; $('fTxt').value = ''; cat = 'Tutte'; drawCats();
    } catch (err) { $('fStatus').textContent = 'Non è stato possibile pubblicare. Forse non hai il permesso di scrivere.'; }
    btn.disabled = false;
  });

  drawCats();

  (async () => {
    const timer = setTimeout(() => { if (!conn) $('fStatus').textContent = 'Il forum condiviso non risponde. Riprova più tardi.'; }, 10000);
    conn = await AI.connetti();
    if (!conn) { clearTimeout(timer); $('fStatus').textContent = 'In questa vista il forum condiviso non è disponibile: serve accedere con un account.'; return; }
    conn.db.collection('forum').orderBy('lastAt', 'desc').limit(100).onSnapshot(async snap => {
      clearTimeout(timer);
      topics = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      await AI.caricaNomi(topics.map(t => t.author));
      $('fStatus').textContent = '';
      if (openId && !topics.find(t => t.id === openId)) closeTopic();
      if (!openId) drawList();
      AI.ultimiForum = topics; /* per il riquadro riassuntivo, anche se si carica dopo */
      document.dispatchEvent(new CustomEvent('ai:forum', { detail: topics }));
    }, () => { clearTimeout(timer); $('fStatus').textContent = 'Non è stato possibile caricare il forum.'; });
  })();
}
