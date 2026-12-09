/* AdranoInforma: l'archivio condiviso e le funzioni in comune.
   È l'UNICO file che parla con il database. Oggi usa l'archivio della piattaforma Claude
   (window.claude.use). Per passare a un database vero (per esempio Supabase) si riscrive
   solo AI.connetti, lasciando uguali i nomi che usano gli altri file:
     conn.db.collection(nome).orderBy(campo, verso).limit(n).onSnapshot(ok, errore)
     conn.db.collection(nome).doc(id).set(dati)
     conn.db.doc('raccolta/id').update(dati) / .delete() / .set(dati)
     conn.me (chi sono), conn.canMod (posso moderare), conn.user.profiles(ids) */
window.AI = window.AI || {};
{
  const AI = window.AI;

  AI.$ = id => document.getElementById(id);
  /* Protegge i testi scritti dagli utenti prima di metterli nella pagina */
  AI.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* Accetta solo link https */
  AI.safe = u => /^https:\/\//.test(String(u || '')) ? AI.esc(u) : '';
  AI.mesi = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
  AI.giorni = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  /* "ora", "5 min fa", "3 ore fa" oppure la data */
  AI.ago = t => {
    const m = Math.round((Date.now() - t) / 6e4);
    if (m < 1) return 'ora';
    if (m < 60) return m + ' min fa';
    const h = Math.round(m / 60);
    if (h < 24) return h === 1 ? '1 ora fa' : h + ' ore fa';
    const d = new Date(t);
    return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
  };
  /* Date locali (mai toISOString, che usa l'ora di Londra) */
  AI.oggi = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
  AI.isoOggi = () => { const n = new Date(); return n.getFullYear() + '-' + String(n.getMonth() + 1).padStart(2, '0') + '-' + String(n.getDate()).padStart(2, '0'); };
  AI.pd = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
  /* id unico per un nuovo messaggio */
  AI.nuovoId = t => t + '-' + Math.random().toString(36).slice(2, 7);

  /* --- collegamento all'archivio, aperto una sola volta e condiviso da tutti --- */
  let conn = null;
  AI.connetti = () => conn || (conn = (async () => {
    let db = null, user = null;
    try { db = await window.claude?.use?.('db'); user = await window.claude?.use?.('user'); } catch (e) { db = null; }
    if (!db) return null;
    let me = null, canMod = false;
    try { me = await user?.id(); } catch (e) {}
    try { canMod = !!((await user?.isOwner()) || (await user?.canEdit())); } catch (e) {}
    return { db, user, me, canMod };
  })());

  /* --- nomi degli autori --- */
  const nomi = {};
  AI.nome = id => nomi[id] || 'Un utente';
  AI.caricaNomi = async ids => {
    const c = await AI.connetti();
    const mancanti = [...new Set(ids.filter(Boolean))].filter(id => !nomi[id]);
    if (!c || !c.user || !mancanti.length) return;
    try { const ps = await c.user.profiles(mancanti); for (const k in ps) nomi[k] = ps[k]?.name || 'Un utente'; } catch (e) {}
  };

  /* Pulsante che chiede una seconda pressione prima di agire (elimina, pubblica) */
  AI.conferma = (b, testo) => {
    if (b.dataset.ok === '1') return true;
    b.dataset.ok = '1'; b.textContent = testo || 'Tocca di nuovo per confermare';
    return false;
  };
}
