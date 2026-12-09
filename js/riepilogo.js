/* AdranoInforma: il riquadro "Ultimi dalla comunità" (sezione Comunità) e la riga in "Oggi".
   Non apre un collegamento suo all'archivio: riceve i dati già caricati
   da bacheca.js (evento "ai:board") e da forum.js (evento "ai:forum"). */
{
  const { $, esc } = AI;
  const QUANTI = 6; /* quante righe mostrare nell'elenco */
  const box = $('riepilogo'), riga = $('oggiCom');
  /* se bacheca e forum hanno già caricato prima di questo file, i dati sono già qui */
  let board = AI.ultimiBoard || null, forum = AI.ultimiForum || null;

  const draw = () => {
    if (!box || (board === null && forum === null)) return;
    const b = board || [], f = forum || [];

    /* le segnalazioni, divise per stato */
    const seg = b.filter(i => i.sec === 'segnalazioni');
    const conta = s => seg.filter(i => (i.status || 'Inviata') === s).length;

    /* forum, bacheca e segnalazioni mescolati, dal più recente */
    const voci = [
      ...f.map(t => ({
        t: t.lastAt || t.at, topic: t.id, href: '#forum', tit: t.title,
        et: 'Forum · ' + (t.cat || 'Discussione'),
        nota: (t.lastAt || 0) > (t.at || 0) ? 'nuova risposta' : 'nuova discussione'
      })),
      ...b.map(i => {
        const s = AI.SEZIONI?.[i.sec];
        const segn = i.sec === 'segnalazioni';
        return {
          t: i.at, href: segn ? '#segnala' : '#' + i.sec, tit: i.title,
          et: (s ? s.nome : 'Bacheca') + (i.kind ? ' · ' + i.kind : ''),
          stato: segn ? (i.status || 'Inviata') : ''
        };
      })
    ].filter(v => v.t).sort((x, y) => y.t - x.t);

    const elenco = voci.slice(0, QUANTI).map(v => `<li><a href="${v.href}"${v.topic ? ` data-topic="${esc(v.topic)}"` : ''}>
      <span class="pill">${esc(v.et)}</span>${v.stato ? `<span class="pill${v.stato === 'Risolta' ? ' ok' : v.stato === 'Inviata' ? ' warn' : ''}">${esc(v.stato)}</span>` : ''}
      <b>${esc(v.tit)}</b><small>${AI.ago(v.t)}${v.nota ? ' · ' + v.nota : ''}</small></a></li>`).join('');

    box.innerHTML = `<div class="riep-list">
        <h3>Ultimi dalla comunità</h3>
        ${elenco ? `<ul>${elenco}</ul>` : '<span class="vuoto">Ancora nessun messaggio. Scrivi tu il primo.</span>'}
        <a class="more" href="#forum">Scrivi nel forum</a>
      </div>
      <div class="riep-num">
        <h3>Segnalazioni</h3>
        <div class="nums">
          <div><b>${conta('Inviata')}</b><span>da gestire</span></div>
          <div><b>${conta('Presa in carico')}</b><span>prese in carico</span></div>
          <div><b>${conta('Risolta')}</b><span>risolte</span></div>
        </div>
        <a class="more" href="#segnala">Segnala un problema</a>
      </div>`;
    box.hidden = false;

    /* la riga in "Oggi": quanti messaggi nuovi da mezzanotte */
    if (riga) {
      const da = AI.oggi().getTime();
      const nuovi = f.filter(t => t.at >= da).length + b.filter(i => i.at >= da).length;
      const testo = nuovi ? `Oggi nella comunità: <b>${nuovi === 1 ? '1 nuovo messaggio' : nuovi + ' nuovi messaggi'}</b>`
        : voci.length ? `Nella comunità: ultimo messaggio <b>${AI.ago(voci[0].t)}</b>`
        : 'La comunità ti aspetta: <b>scrivi il primo messaggio</b>';
      riga.innerHTML = `<svg aria-hidden="true"><use href="#i-chat"/></svg><span>${testo}</span><span class="vai">Vedi gli ultimi</span>`;
      riga.hidden = false;
    }
  };

  document.addEventListener('ai:board', e => { board = e.detail || []; draw(); });
  document.addEventListener('ai:forum', e => { forum = e.detail || []; draw(); });

  /* toccando una discussione del forum, si apre direttamente */
  box?.addEventListener('click', e => {
    const a = e.target.closest('[data-topic]');
    if (a && AI.apriDiscussione) { e.preventDefault(); AI.apriDiscussione(a.dataset.topic); }
  });

  draw();
  setInterval(draw, 60000); /* aggiorna "5 min fa" ogni minuto */
}
