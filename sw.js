// Cambia VERSION cada vez que edites el contenido, para que los iPhone reciban la nueva versión
const VERSION='kabbalah-4';
const ARCHIVOS=["./", "app.js", "estilo.css", "fuentes/carlito-latin-400-italic.woff2", "fuentes/carlito-latin-400-normal.woff2", "fuentes/carlito-latin-700-normal.woff2", "fuentes/frank-ruhl-libre-hebrew-400-normal.woff2", "fuentes/frank-ruhl-libre-hebrew-500-normal.woff2", "fuentes/frank-ruhl-libre-hebrew-700-normal.woff2", "fuentes/inter-latin-400-normal.woff2", "fuentes/inter-latin-600-normal.woff2", "icono-180.png", "icono-192.png", "icono-512.png", "index.html", "iphone.css", "iphone.js", "lecciones.json", "manifest.webmanifest", "preguntas.json", "simbolos.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
