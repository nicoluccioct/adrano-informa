// Service worker di AdranoInforma: tiene in memoria la pagina e le immagini,
// cosi' il sito si apre anche con poca rete. Funziona solo sul sito vero (HTTPS).
const CACHE='adranoinforma-v6';
const FILES=['./','index.html','per-le-attivita.html','css/stile.css','js/dati.js','js/archivio.js','js/pagina.js','js/bacheca.js','js/sponsor.js','js/cerca.js','js/forum.js','js/riepilogo.js','js/admin.js','js/menu.js','hero.jpg','hero-mobile.jpg','icon-192.png','icon-512.png','manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
