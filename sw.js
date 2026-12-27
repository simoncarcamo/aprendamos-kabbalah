// Cambia VERSION cada vez que edites el contenido, para que los iPhone reciban la nueva versión
const VERSION='kabbalah-1';
const ARCHIVOS=["./", "app.js", "estilo.css", "fuentes/bellefair-hebrew-400-normal.woff2", "fuentes/bellefair-latin-400-normal.woff2", "fuentes/frank-ruhl-libre-hebrew-400-normal.woff2", "fuentes/frank-ruhl-libre-hebrew-500-normal.woff2", "fuentes/frank-ruhl-libre-hebrew-700-normal.woff2", "fuentes/frank-ruhl-libre-latin-400-normal.woff2", "fuentes/frank-ruhl-libre-latin-500-normal.woff2", "fuentes/frank-ruhl-libre-latin-700-normal.woff2", "index.html", "iphone.css", "iphone.js", "lecciones.json", "manifest.webmanifest", "preguntas.json", "simbolos.js", "icono-180.png", "icono-192.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
