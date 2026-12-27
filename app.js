{
// ---- Reglas del curso: cambia aquí el tamaño del quiz o la nota para aprobar ----
const POR_QUIZ=5, APRUEBA=4, CLAVE='kabbalah.v1';
const $=(s,r=document)=>r.querySelector(s), app=$('#app');
let S={mejor:{},vistas:{},ultima:0,quiz:null}, L=[], Q=[];
try{S=Object.assign(S,JSON.parse(localStorage.getItem(CLAVE)||'{}'))}catch(e){}
const guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(S))}catch(e){}};
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const conHe=t=>esc(t).replace(/[\u0590-\u05ff]+(?:\s[\u0590-\u05ff]+)*/g,m=>`<bdi lang="he">${m}</bdi>`);
const baraja=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const lec=n=>L.find(l=>l.n===n), on=()=>SEF.map((_,i)=>(S.mejor[i+1]||0)>=APRUEBA);
// Título corto para las fichas de la portada web: lo que va antes de «:» o de «y jerarquías»
const corto=t=>{const i=t.search(/:| y jerarquías/);return i<0?[t,'']:[t.slice(0,i),t.slice(i)]};
const sig=()=>on().findIndex(v=>!v);

function inicio(){
 const o=on(),nx=sig(),hechas=o.filter(Boolean).length,nueva=!S.ultima&&!hechas;
 const n=nx<0?11:nx+1;
 app.innerHTML=`<div class="home"><section class="hero"><div class="intro"><h1>${nx<0?'El Árbol está encendido':'Enciende el Árbol de la Vida'}</h1>
 <p>${nx<0?'Completaste las once lecciones. Puedes volver a cualquiera: cada quiz trae preguntas distintas.':'Once lecciones de Kabbalah judía y hermética: de Malkhut a Keter y, al final, Da\'at, la esfera oculta. Cada una termina en cinco preguntas; aprueba y su luz se enciende.'}</p>
 <div class="acts">${nx<0?'<a class="btn" href="#conclusion">Leer la conclusión</a>':`<a class="btn" href="#leccion-${n}">${nueva?'Comenzar la lección 1':'Continuar con la lección '+n}</a>`}<a class="btn alt" href="#introduccion">Introducción</a></div></div><div class="arbol">${portal(o,nx)}</div></section>
 <section class="list" id="lecciones"><div class="in"><h2>Las once lecciones</h2><div class="rows">${L.filter(l=>l.n>0&&l.n<12).map(l=>{const m=S.mejor[l.n];return `<a class="row ${o[l.n-1]?'on':''}" href="#leccion-${l.n}">${EMB[l.n-1]()}<div><h3>${l.n}. ${esc(corto(l.titulo)[0])}<i>${esc(corto(l.titulo)[1])}</i></h3><span class="sb">${esc(l.sub)}</span><span class="st">${o[l.n-1]?`${l.sefira} encendida · ${m} de ${POR_QUIZ}`:m!=null?`Mejor resultado: ${m} de ${POR_QUIZ}`:`Enciende ${l.sefira}`}</span></div></a>`}).join('')}<a class="row fin" href="#conclusion">${sefira(9,true)}<div><h3>Conclusión</h3><span>El camino continúa</span></div></a></div></div></section></div>
 <footer class="foot"><div class="in"><div><h2>Kabbalah Judía y Hermética</h2><p>Curso de Simón Cárcamo</p></div><div><h2>Antes y después</h2><p><a href="#introduccion">Introducción</a><br><a href="#conclusion">Conclusión</a></p></div><div><h2>Tu progreso</h2><p>Se guarda en este dispositivo.</p><button class="link" data-a="borrar">Empezar de nuevo</button></div></div></footer>`;
}
function leccion(n){
 const l=lec(n),esL=n>0&&n<12; if(esL){S.ultima=n;guarda()}
 const v=(S.vistas[n]||[]).length,tot=Q.filter(q=>q.l===n).length;
 const sec=l.sec.filter(s=>s.t);
 app.innerHTML=`<div class="lh"><div class="in">${n===0?EMB[0]():n===12?EMB[1]():EMB[n-1]()}<div><p>${esL?`Lección ${n} · ${l.sefira}`:esc(l.sub)}</p><h1>${esc(l.titulo)}</h1>${esL?`<p>${esc(l.sub)}</p>`:''}</div></div></div>
 <div class="les"><div class="in ${esL?'':'solo'}">${esL?`<nav class="idx" aria-label="Partes de la lección">${sec.map((s,i)=>`<button data-ir="${i}">${esc(s.t)}</button>`).join('')}<button data-ir="fin">Quiz</button></nav>`:''}
 <article class="txt ${esL?'':'solo'}">${l.sec.map(s=>`<section>${s.t?`<h2 id="s${sec.indexOf(s)}">${conHe(s.t)}</h2>`:''}${s.h}</section>`).join('')}
 <div class="end" id="sfin">${esL?`<h2>Enciende ${l.sefira}</h2><p>Cinco preguntas al azar de un banco de ${tot}. Con ${APRUEBA} correctas, ${l.sefira} se enciende.${v?` Ya viste ${v}.`:''}</p><div class="acts"><a class="btn" href="#quiz-${n}">Comenzar el quiz</a><a class="btn alt" href="#inicio">Volver al Árbol</a></div>`:n===0?`<h2>El camino comienza</h2><div class="acts"><a class="btn" href="#leccion-1">Ir a la lección 1</a></div>`:`<h2>El camino continúa</h2><div class="acts"><a class="btn" href="#inicio">Volver al Árbol</a></div>`}</div></article></div></div>`;
 app.querySelectorAll('[data-w=gematria]').forEach(gematria);
}
// Elige preguntas no vistas y evita repetir el mismo tipo en un quiz
function elige(n){
 const todas=Q.filter(q=>q.l===n);let vistas=S.vistas[n]||[];
 let libres=todas.filter(q=>!vistas.includes(q.id));
 if(libres.length<POR_QUIZ){vistas=[];libres=todas}
 const tope={t:4,vf:1},cuenta={},sel=[];
 for(const q of baraja(libres)){if(sel.length===POR_QUIZ)break;if((cuenta[q.g]||0)<(tope[q.g]||1)){cuenta[q.g]=(cuenta[q.g]||0)+1;sel.push(q)}}
 for(const q of baraja(libres)){if(sel.length===POR_QUIZ)break;if(!sel.includes(q))sel.push(q)}
 S.vistas[n]=[...vistas,...sel.map(q=>q.id)];
 S.quiz={n,i:0,p:sel.map(q=>({id:q.id,ord:q.g==='vf'?['Verdadero','Falso']:baraja(q.o)})),r:[]};guarda();
}
function quiz(n){
 if(!S.quiz||S.quiz.n!==n||S.quiz.i>=POR_QUIZ||S.quiz.p.some(p=>!Q.find(q=>q.id===p.id)))elige(n);
 pregunta();
}
function pregunta(){
 const z=S.quiz,p=z.p[z.i],q=Q.find(x=>x.id===p.id),d=z.r[z.i];
 app.innerHTML=`<div class="quiz"><div class="qz"><div class="lamps">${z.p.map((_,i)=>lampara(z.r[i]!=null?(z.r[i]===Q.find(x=>x.id===z.p[i].id).o[0]?'on':'off'):i===z.i?'now':'')).join('')}</div>
 <p class="n">Lección ${z.n} · Pregunta ${z.i+1} de ${POR_QUIZ}</p>
 <div class="q"><h1>${conHe(q.q)}</h1><div class="op">${p.ord.map((o,i)=>{const c=d!=null?(o===q.o[0]?'r':o===d?'x':''):'';return `<button data-r="${i}" class="${c}" ${d!=null?'disabled':''}><span>${conHe(o)}</span>${c?`<em>${c==='r'?'Correcta':'Tu respuesta'}</em>`:''}</button>`}).join('')}</div>
 <div class="fb" aria-live="polite">${d!=null?`<p><b>${d===q.o[0]?'Correcto.':'No es esa.'}</b> ${conHe(q.e)}</p><button class="btn" id="sig" data-a="sig">${z.i+1<POR_QUIZ?'Siguiente pregunta':'Ver resultado'}</button>`:''}</div></div></div></div>`;
}
function resultado(){
 const z=S.quiz,n=z.n,l=lec(n),qs=z.p.map(p=>Q.find(q=>q.id===p.id)),mal=qs.filter((q,i)=>z.r[i]!==q.o[0]),pts=POR_QUIZ-mal.length;
 const antes=on()[n-1];S.mejor[n]=Math.max(S.mejor[n]||0,pts);S.quiz=null;guarda();
 const ok=pts>=APRUEBA,s=SEF[n-1];
 app.innerHTML=`<div class="quiz"><div class="qz res">${sefira(n-1,ok||antes)}<h1>${ok?(antes?`${s.k} sigue encendida`:`Encendiste ${s.k}`):'La luz aún espera'}</h1>
 <p>${pts} de ${POR_QUIZ} correctas. ${ok?`${s.k} significa ${s.s.toLowerCase()}.`:`Necesitas ${APRUEBA} para encender ${s.k}. Repasa y vuelve: las preguntas serán otras.`}</p>
 <div class="acts">${ok?(n<11?`<a class="btn" href="#leccion-${n+1}">Ir a la lección ${n+1}</a>`:'<a class="btn" href="#conclusion">Leer la conclusión</a>'):`<a class="btn" href="#leccion-${n}">Repasar la lección</a>`}<button class="btn alt" data-a="otra" data-n="${n}">Otras 5 preguntas</button><a class="btn alt" href="#inicio">Ver el Árbol</a></div>
 ${mal.length?`<div class="rev"><h2>Para repasar</h2>${mal.map(q=>`<p>${conHe(q.q)}<br><b>${conHe(q.o[0])}.</b> ${conHe(q.e)}</p>`).join('')}</div>`:''}</div></div>`;
 barra();arriba();
}
const VAL=[1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100,200,300,400],HEB=[...LETRAS];
function gematria(el){
 let w=[];
 el.innerHTML=`<div class="gx"><div class="w"><bdi lang="he"></bdi><output aria-live="polite">0</output></div><p class="su"></p><div class="keys">${HEB.map((h,i)=>`<button data-i="${i}" lang="he">${h}<small>${VAL[i]}</small></button>`).join('')}</div><div class="acts"><button class="btn" data-g="del">Borrar una</button><button class="btn alt" data-g="lim">Limpiar</button></div></div>`;
 const pinta=()=>{$('.w bdi',el).textContent=w.map(i=>HEB[i]).join('');$('output',el).textContent=w.reduce((a,i)=>a+VAL[i],0);$('.su',el).textContent=w.length>1?w.map(i=>VAL[i]).join(' + '):''};
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.i&&w.length<10)w.push(+b.dataset.i);if(b.dataset.g==='del')w.pop();if(b.dataset.g==='lim')w=[];pinta()});
}
const arriba=()=>{window.scrollTo(0,0);app.focus({preventScroll:true})};
const barra=()=>{const o=on();$('#prog').textContent=o.slice(0,10).filter(Boolean).length+(o[10]?" de 10 y Da'at":' de 10 sefirot')};
function ruta(){
 const h=location.hash.slice(1),m=h.match(/^(leccion|quiz)-(\d+)$/),n=m?+m[2]:0;
 if(m&&n>=1&&n<=11)m[1]==='quiz'?quiz(n):leccion(n);
 else if(h==='introduccion')leccion(0);else if(h==='conclusion')leccion(12);
 else{inicio();if(h==='lecciones'){barra();document.body.dataset.v?arriba():$('#lecciones').scrollIntoView();return}}
 barra();arriba();
}
let seguro=0;
app.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.ir!=null)$('#s'+b.dataset.ir).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 if(b.dataset.r!=null&&S.quiz){const z=S.quiz;if(z.r[z.i]!=null)return;z.r[z.i]=z.p[z.i].ord[+b.dataset.r];guarda();pregunta();$('#sig').focus({preventScroll:true});$('#sig').scrollIntoView({block:'nearest'})}
 const a=b.dataset.a;
 if(a==='sig'){S.quiz.i++;guarda();if(S.quiz.i>=POR_QUIZ)resultado();else{pregunta();arriba()}}
 if(a==='otra'){const n=+b.dataset.n;elige(n);if(location.hash==='#quiz-'+n){pregunta();arriba()}else location.hash='quiz-'+n}
 if(a==='borrar'){if(!seguro){seguro=1;b.textContent='Toca otra vez para borrar tu progreso';setTimeout(()=>{seguro=0;if(b.isConnected)b.textContent='Empezar de nuevo'},4000)}else{seguro=0;S={mejor:{},vistas:{},ultima:0,quiz:null};guarda();ruta()}}
});
Promise.all(['lecciones.json','preguntas.json'].map(f=>fetch(f).then(r=>{if(!r.ok)throw Error(f);return r.json()}))).then(([a,b])=>{L=a;Q=b;addEventListener('hashchange',ruta);ruta()}).catch(()=>{$('.intro p').textContent='No se pudo abrir el curso. Revisa tu conexión y vuelve a cargar la página.'});
}
