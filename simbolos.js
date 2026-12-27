// Dibujos originales del curso. Todo es SVG: el portal con el Árbol y un emblema por lección.
const G='#f2c95c',P='#ffe9b0',V='#e0432b',D='#132c70';
// Lección n → sefirá, de Malkhut a Keter
const SEF=[
 {k:'Malkhut',s:'Reino',h:'מלכות',x:200,y:622},{k:'Yesod',s:'Fundamento',h:'יסוד',x:200,y:500},
 {k:'Hod',s:'Esplendor',h:'הוד',x:85,y:424},{k:'Netzach',s:'Victoria',h:'נצח',x:315,y:424},
 {k:'Tiferet',s:'Belleza',h:'תפארת',x:200,y:340},{k:'Gevurah',s:'Rigor',h:'גבורה',x:85,y:276},
 {k:'Chesed',s:'Misericordia',h:'חסד',x:315,y:276},{k:'Binah',s:'Entendimiento',h:'בינה',x:85,y:146},
 {k:'Chokhmah',s:'Sabiduría',h:'חכמה',x:315,y:146},{k:'Keter',s:'Corona',h:'כתר',x:200,y:72},
 // Da'at: esfera oculta, no cuenta entre las diez sefirot
 {k:"Da'at",s:'Conocimiento',h:'דעת',x:200,y:200,oculta:1}];
// Los 22 senderos (índices de SEF)
const SEND=[[9,8],[9,7],[9,4],[8,7],[8,4],[8,6],[7,4],[7,5],[6,5],[6,4],[6,3],[5,4],[5,2],[4,3],[4,2],[4,1],[3,2],[3,1],[3,0],[2,1],[2,0],[1,0]];
const LETRAS='אבגדהוזחטיכלמנסעפצקרשת';
const rad=a=>a*Math.PI/180,pt=(cx,cy,r,a)=>[(cx+r*Math.cos(rad(a))).toFixed(1),(cy+r*Math.sin(rad(a))).toFixed(1)];
const rays=(cx,cy,r1,r2,n,off=0,arc=360)=>Array.from({length:n},(_,i)=>{const a=off+i*arc/n;return 'M'+pt(cx,cy,i%2?r1:r1,a)+'L'+pt(cx,cy,i%2?r2*.86:r2,a)}).join('');

function portal(on,next){
 const col=x=>{let t='';for(let y=170;y<650;y+=40)t+=`<path d="M${x} ${y+30}q22 4 44-30v20q-22 34-44 30z" fill="${G}"/>`;
  return `<rect x="${x}" y="164" width="44" height="500" fill="${V}"/>${t}<rect x="${x+34}" y="164" width="10" height="500" fill="${D}" opacity=".28"/>
  <path d="M${x-10} 134h64l-8 34h-48z" fill="${G}"/><path d="M${x-10} 134h64v9h-64z" fill="${P}"/><path d="M${x-10} 662h64v34h-64z" fill="${G}"/><path d="M${x-10} 662h64v9h-64z" fill="${P}"/>`};
 let arc='';for(let i=0;i<22;i++){const a=-(4+i*172/21),[x,y]=pt(200,134,221,a);arc+=`<text x="${x}" y="${y}" transform="rotate(${(a+90).toFixed(1)} ${x} ${y})" dy=".34em">${LETRAS[i]}</text>`}
 return `<svg class="gate" viewBox="-60 -118 520 828" role="group" aria-label="Árbol de la Vida: cada sefirá abre una lección">
 <path d="M-6 696V134a206 206 0 0 1 412 0V696z" fill="${D}"/>
 <path d="${rays(200,72,48,330,36)}" stroke="${G}" stroke-width="1.2" opacity=".32" clip-path="url(#cl)"/><clipPath id="cl"><path d="M-6 696V134a206 206 0 0 1 412 0V696z"/></clipPath>
 <path d="M-40 134a240 240 0 0 1 480 0h-38a202 202 0 0 0-404 0z" fill="${G}"/><path d="M-40 134a240 240 0 0 1 480 0h-7a233 233 0 0 0-466 0z" fill="${P}"/>
 <g fill="${D}" font-size="25" font-weight="700" text-anchor="middle" font-family="Frank Ruhl Libre,serif" aria-hidden="true">${arc}</g>
 ${col(-46)}${col(402)}
 <g stroke-linecap="round">${SEND.map(([a,b])=>{const l=on[a]&&on[b],A=SEF[a],B=SEF[b];return `<path d="M${A.x} ${A.y}L${B.x} ${B.y}" stroke="${l?P:G}" stroke-width="${l?7:2.2}" opacity="${l?1:.75}"/>`}).join('')}</g>
 ${SEF.map((s,i)=>`<a href="#leccion-${i+1}" class="${on[i]?'on':''}${s.oculta?' oc':''}" aria-label="Lección ${i+1}, ${s.k}${on[i]?', encendida':''}">${i===next?`<circle class="next" cx="${s.x}" cy="${s.y}" r="46"/>`:''}<circle class="c" cx="${s.x}" cy="${s.y}" r="37"/><text class="he" x="${s.x}" y="${s.y}" dy=".33em" text-anchor="middle">${s.h}</text><text class="nm" x="${s.x}" y="${s.y+59}" text-anchor="middle">${s.k}</text><circle class="bd" cx="${s.x+30}" cy="${s.y-28}" r="14"/><text class="bn" x="${s.x+30}" y="${s.y-22}" text-anchor="middle">${i+1}</text></a>`).join('')}
 </svg>`}

const svg=(b)=>`<svg viewBox="0 0 300 300" aria-hidden="true"><g fill="none" stroke="${G}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
const heb=(t,x,y,s,c=P)=>`<text x="${x}" y="${y}" dy=".34em" font-size="${s}" font-weight="700" fill="${c}" stroke="none" text-anchor="middle" font-family="Frank Ruhl Libre,serif">${t}</text>`;
const EMB=[
 // 1 Recibir: la luz infinita desciende a la copa
 ()=>svg([16,30,46,64,84].map((r,i)=>`<circle cx="150" cy="94" r="${r}" opacity="${1-i*.17}"/>`).join('')+`<circle cx="150" cy="94" r="8" fill="${P}" stroke="none"/><path d="M150 108V196M136 116 130 190M164 116l6 74" stroke="${P}"/><path d="M84 190h132q-4 58-54 62v18h30v12h-84v-12h30v-18q-50-4-54-62z" fill="${G}"/><path d="M84 190h132l-2 12H86z" fill="${V}" stroke="none"/>`),
 // 2 El Árbol
 ()=>{const s=.4,X=x=>150+(x-200)*s,Y=y=>16+(y-40)*s*1.12;return svg(SEND.map(([a,b])=>`<path d="M${X(SEF[a].x)} ${Y(SEF[a].y)}L${X(SEF[b].x)} ${Y(SEF[b].y)}" stroke-width="2"/>`).join('')+SEF.slice(0,10).map((q,i)=>`<circle cx="${X(q.x)}" cy="${Y(q.y)}" r="14" fill="${i===0?V:i===9?P:i===4?G:D}"/>`).join(''))},
 // 3 Cuatro portales, uno dentro de otro
 ()=>svg([[110,V],[84,'#2f5cc4'],[58,D],[32,G]].map(([w,c],i)=>`<path d="M${150-w} 276V${152-i*0}a${w} ${w} 0 0 1 ${2*w} 0V276z" fill="${c}"/>`).join('')+`<path d="M150 134 166 162H134z" fill="${V}" stroke="none"/><path d="M26 276H274" stroke-width="6"/>`),
 // 4 La vasija rota y sus chispas
 ()=>svg(`<path d="M150 8V120" stroke="${P}" stroke-width="7"/><path d="M96 150l26-14 16 22 14-26 18 24 22-20 14 12 26 34q8 60-42 92H112q-52-34-42-92z" fill="${G}"/><path d="M138 158l-10 40 22 20-14 56M170 156l16 34-20 26M70 182l34 20 24-4" stroke="${D}" stroke-width="4"/><path d="M62 118l24-16 8 26zM214 112l26 4-14 22zM116 84l20 10-16 14z" fill="${G}"/>`+[[40,70],[86,44],[226,60],[262,104],[196,30],[34,150],[268,170],[250,24],[60,20]].map(([x,y])=>`<path d="M${x} ${y-10}l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="${V}" stroke="${P}" stroke-width="1.5"/>`).join('')),
 // 5 La rueda: 3 madres, 7 dobles, 12 simples
 ()=>{const ring=(l,r,s,c)=>[...l].map((h,i)=>heb(h,...pt(150,150,r,-90-i*360/l.length),s,c)).join('');return svg(`<circle cx="150" cy="150" r="138" fill="${D}"/><circle cx="150" cy="150" r="104" fill="${V}"/><circle cx="150" cy="150" r="66" fill="${G}"/>`+ring('הוזחטילנסעצק',121,27,P)+ring('בגדכפרת',85,29,'#fff')+ring('אמש',36,36,D))},
 // 6 El Nombre en el triángulo de luz
 ()=>svg(`<path d="${rays(150,166,112,146,36)}" stroke-width="2.5"/><path d="M150 34 266 236H34z" fill="${D}" stroke-width="6"/>`+heb('יהוה',150,186,62,P)),
 // 7 Una llama, cinco niveles
 ()=>svg([[1,V],[.8,'#ef7b3a'],[.6,G],[.41,P],[.22,'#fff']].map(([k,c])=>{const f=(x,y)=>`${(150+x*k).toFixed(1)} ${(214+y*k).toFixed(1)}`;return `<path d="M${f(0,-200)}C${f(14,-140)} ${f(78,-104)} ${f(74,-44)}C${f(72,10)} ${f(-72,10)} ${f(-74,-44)}C${f(-76,-104)} ${f(-14,-130)} ${f(0,-200)}z" fill="${c}" stroke="none"/>`}).join('')+`<path d="M66 226h168q-6 44-60 48h-48q-54-4-60-48z" fill="${G}"/><path d="M66 226h168" stroke="${P}" stroke-width="7"/>`),
 // 8 Arriba y abajo: el sol y la luna reflejados
 ()=>svg(`<path d="${rays(150,150,122,144,24)}" stroke-width="2.5"/><path d="M150 38 247 206H53z" fill="${G}" fill-opacity=".9"/><path d="M150 262 247 94H53z" fill="${D}" fill-opacity=".72" stroke="${P}"/><circle cx="150" cy="116" r="19" fill="${V}" stroke="${P}"/><path d="M160 168a22 22 0 1 0 0 38 24 24 0 0 1 0-38z" fill="${P}" stroke="none"/>`),
 // 9 Gilgul: la rueda en espiral
 ()=>{let d='';for(let a=0;a<=1080;a+=8){const[x,y]=pt(150,150,10+a*.108,a-90);d+=(a?'L':'M')+x+' '+y}return svg(`<path d="${d}" stroke-width="4"/>`+Array.from({length:13},(_,i)=>{const a=i*90,[x,y]=pt(150,150,10+a*.108,a-90);return `<circle cx="${x}" cy="${y}" r="${4+i*.95}" fill="${i===12?P:i%2?V:G}" stroke="${P}" stroke-width="1.5"/>`}).join(''))},
 // 10 Seis alas en torno al trono
 ()=>{const w=(a,k,c)=>`<g transform="translate(150 146) rotate(${a}) scale(.86) translate(-150 -150)"><path d="M150 150C${150+20*k} 96 ${150+84*k} 60 ${150+140*k} 62C${150+128*k} 84 ${150+120*k} 92 ${150+106*k} 100C${150+110*k} 108 ${150+92*k} 122 ${150+84*k} 122C${150+82*k} 134 ${150+60*k} 144 150 150z" fill="${c}"/><path d="M${150+28*k} 128Q${150+66*k} 92 ${150+116*k} 74M${150+34*k} 134Q${150+66*k} 112 ${150+96*k} 100" stroke="${D}" stroke-width="2"/></g>`;
  return svg(w(72,1,V)+w(-72,-1,V)+w(20,1,G)+w(-20,-1,G)+w(-30,1,P)+w(30,-1,P)+`<circle cx="150" cy="150" r="27" fill="${D}" stroke-width="5"/><path d="M130 150q20-20 40 0-20 20-40 0z" fill="${P}" stroke="none"/><circle cx="150" cy="150" r="6" fill="${V}" stroke="none"/>`)},
 // 11 El pentagrama: cuatro elementos y el espíritu
 ()=>{const p=i=>pt(150,154,112,-90+i*72);return svg(`<circle cx="150" cy="154" r="132"/><circle cx="150" cy="154" r="112" fill="${D}"/><path d="M${[0,2,4,1,3].map(p).join('L')}z" stroke-width="9"/><circle cx="150" cy="154" r="15" fill="${V}" stroke="${P}"/>`+[P,V,'#3f6cd6','#fff',G].map((c,i)=>{const[x,y]=p(i);return `<circle cx="${x}" cy="${y}" r="${i?15:20}" fill="${c}" stroke="${D}" stroke-width="4"/>`}).join(''))}
];
const lampara=e=>`<svg viewBox="0 0 46 66" aria-hidden="true">${e==='on'?`<path d="M23 2C26 14 35 20 34 31 33 42 13 42 12 31 11 20 21 14 23 2z" fill="${V}"/><path d="M23 15C25 23 30 26 29 32 28 39 18 39 17 32 16 26 22 22 23 15z" fill="${P}"/>`:e==='off'?`<path d="M23 38c-6-7 6-11 0-19s4-8 2-14" fill="none" stroke="#b9c6ee" stroke-width="2.5" stroke-linecap="round"/>`:''}<path d="M3 42h40q-2 15-14 17v3h6v4H11v-4h6v-3Q5 57 3 42z" fill="${e==='now'||e==='on'?G:'#6f87cf'}"/></svg>`;
const sefira=(i,on)=>{const s=SEF[i];return `<svg class="sef" viewBox="0 0 240 240" role="img" aria-label="Sefirá ${s.k}">${on?`<path d="${rays(120,120,84,118,32)}" stroke="${G}" stroke-width="3" stroke-linecap="round"/>`:''}<circle cx="120" cy="120" r="72" fill="${on?G:D}" stroke="${on?P:G}" stroke-width="${on?8:3}"/><text x="120" y="120" dy=".33em" text-anchor="middle" font-size="42" font-weight="700" font-family="Frank Ruhl Libre,serif" fill="${on?D:P}">${s.h}</text></svg>`};
