/* AdranoInforma: riempie le parti fisse della pagina con i dati di js/dati.js
   (riquadro Oggi, notizie, eventi, numeri del paese, farmacie, luoghi, scuole). */
{
  const { $, esc, mesi, giorni } = AI, D = AI.dati;
  const now = new Date();

  /* --- pezzi di HTML usati anche dall'area amministratore --- */
  /* eventi: [{d: Date, title, details}], già ordinati; il primo è "il prossimo" */
  AI.htmlEventi = l => l.map((e, i) => `<div class="ev${i ? '' : ' next'}"><div class="d"><span>${e.d.getDate()}</span><small>${mesi[e.d.getMonth()]}</small></div><div><h3>${esc(e.title)}</h3><p>${esc(e.details)}</p></div></div>`).join('');
  AI.htmlNotizie = l => l.map(n => `<div class="row"><div><b>${esc(n.title)}</b><small>${esc(n.text)}</small></div>${AI.safe(n.link) ? `<a class="btn" href="${AI.safe(n.link)}">Leggi</a>` : ''}</div>`).join('')
    + '<div class="row"><div><b>Tutte le novità del Comune</b><small>Avvisi, bandi e comunicati ufficiali</small></div><a class="btn primary" href="https://www.comune.adrano.ct.it/">Sito del Comune</a></div>';
  AI.mostraProssimo = e => {
    if (e) { $('tEv').textContent = e.title; $('tEvS').textContent = e.d.getDate() + ' ' + mesi[e.d.getMonth()] + ' · ' + e.details; }
    else { $('tEv').textContent = 'Nessun evento in programma'; $('tEvS').textContent = ''; }
  };

  /* --- Farmacia di turno ---
     Priorità: 1) scelta a mano dall'amministratore per oggi; 2) calendario in dati.js; 3) "da verificare". */
  const dt = s => { const m = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) : null; };
  const conIndirizzo = nome => {
    if (nome.includes(' · ')) return nome.split(' · ');
    const f = D.farmacie.filter(x => x[0] === nome);
    return [nome, f.length === 1 ? f[0][1] : ''];
  };
  const quando = d => giorni[d.getDay()] + ' ' + d.getDate() + ' ' + mesi[d.getMonth()] + ', ore ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  /* le farmacie di turno nel momento t secondo il calendario: [{nome, indirizzo, fino}] */
  AI.turnoDaCalendario = (t = new Date()) => (D.turni || [])
    .map(([a, b, n]) => ({ a: dt(a), b: dt(b), n: String(n || '').trim() }))
    .filter(r => r.a && r.b && r.n && r.a <= t && t < r.b)
    .map(r => { const [nome, indirizzo] = conIndirizzo(r.n); return { nome, indirizzo, fino: r.b }; });

  let manuale = null, ultimo = '';
  /* m: la farmacia scelta dall'amministratore ({date, name: 'Nome · indirizzo', note}) oppure null */
  AI.mostraTurno = (m = manuale) => {
    manuale = m;
    let v, s, box;
    const l = AI.turnoDaCalendario();
    if (m && m.name && m.date === AI.isoOggi()) {
      const [n, ind] = m.name.split(' · ');
      v = n; s = (ind || '') + (m.note ? ' · ' + m.note : '');
      box = `<h3>Di turno oggi: ${esc(n)}</h3><p>${esc(s)}</p><p class="hint">Indicata dalla redazione da una fonte ufficiale. Nel dubbio chiama prima di andare.</p>`;
    } else if (l.length) {
      v = l.map(x => x.nome).join(' e ');
      s = (l.length === 1 && l[0].indirizzo ? l[0].indirizzo + ' · ' : '') + 'fino a ' + quando(l[0].fino);
      box = `<h3>Di turno adesso</h3><div class="list">${l.map(x => `<div class="row"><div><b>${esc(x.nome)}</b><small>${esc(x.indirizzo ? x.indirizzo + ' · ' : '')}fino a ${esc(quando(x.fino))}</small></div></div>`).join('')}</div><p class="hint">Fonte: ${esc(D.turniFonte || 'calendario ufficiale dei turni')}. I turni possono cambiare: nel dubbio chiama prima di andare.</p>`;
    } else {
      const c = D.cercaTurno;
      v = 'Da verificare';
      s = 'I turni ufficiali non sono ancora online: tocca per sapere come cercarla';
      box = `<h3>Farmacia di turno: da verificare</h3><p>Non abbiamo ancora il calendario ufficiale dei turni di Adrano. Nel frattempo puoi cercarla su ${esc(c.nome)}, un sito <strong>non ufficiale</strong>: i dati possono essere sbagliati, quindi chiama la farmacia prima di andare.</p><p><a class="btn primary" href="${AI.safe(c.link)}">Cerca la farmacia di turno</a></p>`;
    }
    if (v + s + box === ultimo) return; /* niente da cambiare */
    ultimo = v + s + box;
    $('tFarm').textContent = v; $('tFarmS').textContent = s; $('turnoBox').innerHTML = box;
  };
  AI.mostraTurno(null);
  setInterval(() => AI.mostraTurno(), 60000); /* al cambio di turno si aggiorna da solo */

  /* --- Oggi --- */
  $('oggiTit').textContent = 'Oggi, ' + giorni[now.getDay()] + ' ' + now.getDate() + ' ' + mesi[now.getMonth()];

  /* --- Notizie --- */
  $('newsList').innerHTML = AI.htmlNotizie(D.notizie);

  /* --- Eventi --- */
  const prossimi = D.eventi.map(e => ({ d: new Date(e[0], e[1] - 1, e[2]), title: e[3], details: e[4] })).filter(e => e.d >= AI.oggi());
  const [sdT, sdX] = D.eventoSenzaData;
  $('evList').innerHTML = (prossimi.length ? AI.htmlEventi(prossimi) : '<p class="status">Nessun evento in programma al momento.</p>')
    + `<div class="ev"><div class="d"><span><svg aria-hidden="true"><use href="#i-note"/></svg></span><small>vari</small></div><div><h3>${esc(sdT)}</h3><p>${esc(sdX)}</p></div></div>`;
  AI.mostraProssimo(prossimi[0]);

  /* --- Numeri del paese, farmacie, luoghi, scuole --- */
  $('locali').innerHTML = D.locali.map(([n, s, u]) => `<div class="row"><div><b>${esc(n)}</b><small>${esc(s)}</small></div>${u ? `<a class="btn" href="${AI.safe(u)}">Sito ufficiale</a>` : '<a class="num" href="tel:112">112</a>'}</div>`).join('');
  /* liste con "Vedi tutte": le prime voci si vedono, le altre stanno in un contenitore hidden="until-found",
     che il browser apre da solo se cerchi un nome con "Cerca nella pagina" */
  const apribile = (id, righe) => {
    const l = $(id), b = document.querySelector(`[data-espandi="${id}"]`), vis = b ? +b.dataset.vis : righe.length;
    if (!b || righe.length <= vis) { l.innerHTML = righe.join(''); return; }
    l.innerHTML = righe.slice(0, vis).join('') + `<div class="altre" id="${id}Altre" hidden="until-found">${righe.slice(vis).join('')}</div>`;
    const box = $(id + 'Altre'), n = righe.length;
    if (!('onbeforematch' in HTMLElement.prototype)) { box.hidden = false; return; } /* Safari: lista intera, niente pulsante */
    const scrivi = () => { const chiusa = box.hidden; b.textContent = chiusa ? `Vedi tutte (${n})` : 'Mostra meno'; b.setAttribute('aria-expanded', String(!chiusa)); };
    b.setAttribute('aria-controls', box.id); b.hidden = false; scrivi();
    b.onclick = () => { if (box.hidden) box.hidden = false; else box.setAttribute('hidden', 'until-found'); scrivi(); };
    box.addEventListener('beforematch', () => setTimeout(scrivi)); /* aperta dalla ricerca: aggiorna il pulsante */
  };
  apribile('farmList', D.farmacie.map(([n, a]) => `<div class="row"><div><b>${esc(n)}</b><small>${esc(a)}</small></div></div>`));
  $('turList').innerHTML = D.luoghi.map(([n, t, ico]) => `<div class="shop"><span class="ico"><svg aria-hidden="true"><use href="#i-${ico}"/></svg></span><h3>${esc(n)}</h3><p>${esc(t)}</p></div>`).join('');
  apribile('scuList', D.scuole.map(([n, a]) => `<div class="row"><div><b>${esc(n)}</b><small>${esc(a)}</small></div></div>`));

  /* --- contenuti iniziali, che l'area amministratore usa come punto di partenza --- */
  const iso = e => e[0] + '-' + String(e[1]).padStart(2, '0') + '-' + String(e[2]).padStart(2, '0');
  AI.DEF = {
    farm: D.farmacie.map(f => f[0] + ' · ' + f[1]),
    events: D.eventi.map(e => ({ date: iso(e), title: e[3], details: e[4] })),
    news: D.notizie.map(n => ({ ...n })),
    html: { ev: $('evList').innerHTML, news: $('newsList').innerHTML, shop: $('shopBox').innerHTML, tEv: $('tEv').textContent, tEvS: $('tEvS').textContent }
  };
}
