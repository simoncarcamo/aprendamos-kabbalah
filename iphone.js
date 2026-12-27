{
const vista=()=>{const h=location.hash.slice(1);
 const v=h==='lecciones'?'lecciones':/^(leccion|quiz|introduccion|conclusion)/.test(h)?'estudio':'arbol';
 document.body.dataset.v=v;
 document.querySelectorAll('#tabs a').forEach(a=>a.dataset.t===v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 // «Estudiar» vuelve a la última lección abierta
 let n=1;try{n=JSON.parse(localStorage.getItem('kabbalah.v1')||'{}').ultima||1}catch(e){}
 const m=h.match(/^(?:leccion|quiz)-(\d+)$/);document.getElementById('cont').href='#leccion-'+(m?m[1]:n)};
addEventListener('hashchange',vista);vista();
document.getElementById('tabs').addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.getAttribute('href')===location.hash)scrollTo({top:0,behavior:'smooth'})});
// Sin conexión: solo en la versión web instalada; la versión de Xcode ya lleva todo dentro
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='127.0.0.1'))navigator.serviceWorker.register('sw.js').catch(()=>{});
navigator.storage?.persist?.().catch(()=>{});
}
