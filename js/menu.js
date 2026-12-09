/* AdranoInforma: il menu a capitoli che segue lo scorrimento,
   il tasto "torna su" e l'installazione come app sul telefono. */
{
  const nav = document.querySelector('.cnav'), chs = [...nav.querySelectorAll('.r1 [data-ch]')], groups = [...nav.querySelectorAll('.sub [data-g]')];
  const secs = [...document.querySelectorAll('main > section[data-ch]')], up = document.querySelector('.totop');
  /* tiene visibile la voce attiva quando il menu scorre di lato (telefono) */
  const keep = (box, a) => { if (a.offsetLeft < box.scrollLeft || a.offsetLeft + a.offsetWidth > box.scrollLeft + box.clientWidth) box.scrollLeft = a.offsetLeft - 12; };
  let last = '';
  const upd = () => {
    const y = nav.getBoundingClientRect().bottom + 40;
    let cur = secs[0];
    for (const s of secs) { if (s.hidden) continue; if (s.getBoundingClientRect().top <= y) cur = s; else break; }
    const ch = cur.dataset.ch, id = cur.id;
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
  };
  let tick = 0;
  addEventListener('scroll', () => { if (!tick) { tick = 1; requestAnimationFrame(() => { tick = 0; upd(); }); } }, { passive: true });
  addEventListener('resize', upd);
  upd();

  /* app sulla schermata home: si attiva solo sul sito vero (HTTPS), non nell'anteprima di Claude */
  try { if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude/.test(location.hostname) && window.top === window) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}
