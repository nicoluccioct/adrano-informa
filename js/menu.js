/* AdranoInforma: il menu a capitoli che segue lo scorrimento,
   il tasto "torna su" e l'installazione come app sul telefono. */
{
  const nav = document.querySelector('.cnav'), chs = [...nav.querySelectorAll('.r1 [data-ch]')], groups = [...nav.querySelectorAll('.sub [data-g]')];
  /* le sezioni, più i riquadri dei Servizi (data-box), che hanno ognuno la sua voce nel sottomenu */
  const secs = [...document.querySelectorAll('main > section[data-ch], main [data-box]')], up = document.querySelector('.totop');
  /* tiene visibile la voce attiva quando il menu scorre di lato (telefono) */
  const keep = (box, a) => { if (a.offsetLeft < box.scrollLeft || a.offsetLeft + a.offsetWidth > box.scrollLeft + box.clientWidth) box.scrollLeft = a.offsetLeft - 12; };
  let last = '';
  const upd = () => {
    const y = nav.getBoundingClientRect().bottom + 40;
    /* vince la parte più in basso già passata sotto il menu; due riquadri sulla stessa riga: quello aperto dal link, altrimenti il primo */
    let cur = secs[0], top = -Infinity;
    for (const s of secs) { if (s.hidden) continue; const t = s.getBoundingClientRect().top; if (t <= y && (t > top + 1 || (Math.abs(t - top) <= 1 && '#' + s.id === location.hash))) { cur = s; top = t; } }
    /* in fondo alla pagina l'ultima parte non può salire sotto il menu: la scelgo io */
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) cur = secs.filter(s => !s.hidden && s.offsetParent).pop() || cur;
    const ch = cur.dataset.ch || cur.closest('[data-ch]').dataset.ch, id = cur.id;
    if (ch + '/' + id !== last) {
      last = ch + '/' + id;
      for (const a of chs) { if (a.dataset.ch === ch) { a.setAttribute('aria-current', 'location'); if (a.parentElement.classList.contains('ch')) keep(a.parentElement, a); } else a.removeAttribute('aria-current'); }
      for (const g of groups) {
        g.hidden = g.dataset.g !== ch; if (g.hidden) continue;
        for (const a of g.querySelectorAll('a')) {
          const on = a.getAttribute('href') === '#' + id;
          a.classList.toggle('on', on);
          if (on) { a.setAttribute('aria-current', 'true'); keep(g.parentElement, a); } else a.removeAttribute('aria-current');
        }
      }
    }
    up.classList.toggle('show', scrollY > 900);
    /* menu "attaccato" in alto: ombra più marcata e fondo velato (vedi .cnav.fissato nello stile) */
    nav.classList.toggle('fissato', scrollY > 0 && nav.getBoundingClientRect().top <= 0);
  };
  let tick = 0;
  addEventListener('scroll', () => { if (!tick) { tick = 1; requestAnimationFrame(() => { tick = 0; upd(); }); } }, { passive: true });
  addEventListener('resize', upd);
  upd();
  /* aprendo un link con #, i caratteri e i contenuti arrivano dopo il salto e spostano la pagina: risalto quando sono pronti */
  const salta = () => { const el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el && !el.hidden) el.scrollIntoView(); };
  if (location.hash && document.fonts) document.fonts.ready.then(salta);

  /* app sulla schermata home: si attiva solo sul sito vero (HTTPS), non nell'anteprima di Claude */
  try { if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude/.test(location.hostname) && window.top === window) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}
