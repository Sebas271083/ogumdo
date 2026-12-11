// Juego de la historia del taekwondo (viaje por paradas, Ordená la historia, Mapa de los tres
// reinos y ¿Quién soy?). Se carga solo en /viaje-historia. montarHistoria arma el juego dentro de
// `raiz` y devuelve la función que lo desmonta. La lógica es la del juego original; los cambios son
// los mismos que en los otros juegos: estilos por clases (CSP), clases propias (vbtn, vcard, vstat,
// vtoast) y todo acotado al contenedor del juego.
/* eslint-disable */
import '@fontsource/black-han-sans/latin-400.css'
import { ST, EV, WHO } from './datos'

const MARCADO = `
<div class="vtop">
  <button class="brand" id="homeBtn" aria-label="Volver al inicio del juego"><b>역사</b> Historia</button>
  <button class="vbtn" id="backBtn" hidden>← Volver al inicio</button>
  <div class="prog-top" id="progTop"></div>
</div>

<div class="vista" id="s-home">
  <div class="band intro">
    <p>Siete paradas, de la Corea antigua a hoy. Leé cada parada y respondé sus preguntas: con 3 de 4 correctas se abre la siguiente.</p>
  </div>
  <div class="road"><div class="trail" id="trail"></div>
    <div class="trailnav"><button class="vbtn" id="tPrev" aria-label="Paradas anteriores">←</button><button class="vbtn" id="tNext" aria-label="Paradas siguientes">→</button></div></div>
  <div class="band">
    <h2 class="sin-margen-arriba">Minijuegos para repasar</h2>
    <div class="modes">
      <button class="mode" data-go="ord"><span class="ic ic-rojo">연표</span><div><strong>Ordená la historia</strong><span>Poné los hechos en orden cronológico</span></div></button>
      <button class="mode" data-go="map"><span class="ic ic-azul">지도</span><div><strong>Mapa de los tres reinos</strong><span>Ubicá a Koguryo, Paekche y Silla</span></div></button>
      <button class="mode" data-go="who"><span class="ic ic-negro">누구</span><div><strong>¿Quién soy?</strong><span>Adiviná el personaje con la menor cantidad de pistas</span></div></button>
    </div>
    <details class="notes">
          <summary>Datos corregidos del apunte de historia</summary>
          <ul>
            <li>Koguryo estaba al norte de la península; Paekche al suroeste y Silla al sureste (el apunte los ubica al revés).</li>
            <li>Silla unificó la península en el 668 d. C., no en el 427 (en el 427 Koguryo trasladó su capital a Pyongyang).</li>
            <li>Choi Hong Hi estuvo preso por los japoneses en Pyongyang y la liberación de 1945 lo dejó libre; las fuentes no registran una condena a muerte en Japón.</li>
            <li>La WTF se fundó en 1973 (el Kukkiwon se inauguró en 1972), no en 1970.</li>
            <li>El taekwondo debutó en los Juegos Panamericanos en Indianápolis 1987, no en 1977.</li>
            <li>El Mundial 2003 se hizo en Garmisch-Partenkirchen (Alemania), no en Sindelfingen.</li>
            <li>El apellido del representante de Sídney 2000 se escribe Taraborelli.</li>
            <li>La parada 7 (después de 2005) no está en el apunte: se agregó como actualización.</li>
          </ul>
        </details>
  </div>
</div>

<div class="vista" id="s-stop" hidden>
  <div class="art" id="stopArt"></div>
  <div class="band media" id="stopBody"></div>
</div>

<div class="vista" id="s-quiz" hidden>
  <div class="band media">
    <div class="gamehead"><h2 class="sin-margen" id="qTitle"></h2><span class="vstat">Pregunta <b id="qN">1</b> de <span id="qT">4</span></span><span class="vstat">Aciertos <b id="qS">0</b></span></div>
    <div class="prog"><i id="qP"></i></div>
    <div class="vcard" id="qCard"></div>
  </div>
</div>

<div class="vista" id="s-ord" hidden>
  <div class="band media">
    <div class="gamehead"><h2 class="sin-margen">Ordená la historia</h2><span class="vstat">Errores <b id="oE">0</b></span></div>
    <div class="vcard" id="oCard"></div>
  </div>
</div>

<div class="vista" id="s-map" hidden>
  <div class="band ancha">
    <div class="gamehead"><h2 class="sin-margen">Mapa de los tres reinos</h2><span class="vstat">Errores <b id="mE">0</b></span></div>
    <div class="mapwrap"><div class="mapa" id="mapBox"></div><div class="vcard" id="mCard"></div></div>
  </div>
</div>

<div class="vista" id="s-who" hidden>
  <div class="band media">
    <div class="gamehead"><h2 class="sin-margen">¿Quién soy?</h2><span class="vstat">Personaje <b id="wN">1</b> de 6</span><span class="vstat">Puntos <b id="wS">0</b></span></div>
    <div class="prog"><i id="wP"></i></div>
    <div class="vcard" id="wCard"></div>
  </div>
</div>

<div class="vista" id="s-res" hidden><div class="band res" id="resBox"></div></div>
<div class="vtoast" id="toast" role="status"></div>
`

export function montarHistoria(raiz) {
  raiz.innerHTML = MARCADO

  // Todos los temporizadores del juego pasan por acá para poder cortarlos al salir de la página
  const pendientes = new Set()
  const setTimeout = (f, ms) => { const id = window.setTimeout(() => { pendientes.delete(id); f() }, ms); pendientes.add(id); return id }
  let teclas = null

  // Que el juego quede a la vista, debajo del header fijo del sitio
  function aLaVista(n) {
    if (n === 'home') return
    const arriba = raiz.getBoundingClientRect().top + window.scrollY - 84
    if (Math.abs(window.scrollY - arriba) > 4) window.scrollTo(0, arriba)
  }

  const KEY='tkd-historia-v1';
  let S={stars:{},best:{}};try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
  const $=id=>document.getElementById(id);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
  let AC=null;function tone(f,d=.12,t='sine',v=.15){try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
  const sOk=()=>{tone(660,.1);setTimeout(()=>tone(990,.14),80)},sBad=()=>tone(160,.25,'square',.08);
  let tt;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)}
  
  /* ilustraciones */
  function art(id){const W=`viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"`;
   const mtn=(c1,c2,c3)=>`<polygon points="0,170 70,90 130,150 200,60 280,150 340,100 400,160 400,220 0,220" fill="${c1}"/><polygon points="200,60 225,88 210,84 196,96 185,78" fill="#fff9"/><polygon points="0,190 90,130 170,185 260,120 400,190 400,220 0,220" fill="${c2}"/><path d="M0 205 Q120 180 200 200 T400 195 L400 220 L0 220Z" fill="${c3}"/>`;
   switch(id){
   case 'antigua':return `<svg ${W}><defs><linearGradient id="g1" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a8"/><stop offset="1" stop-color="#f6efe0"/></linearGradient></defs><rect width="400" height="220" fill="url(#g1)"/><circle cx="300" cy="70" r="26" fill="#e8553a"/>${mtn('#3f7f62','#2e6a50','#4a90c8')}<path d="M120 215 Q160 196 210 206" stroke="#fff8" stroke-width="3" fill="none"/></svg>`;
   case 'ocupacion':return `<svg ${W}><rect width="400" height="220" fill="#1d2335"/><circle cx="320" cy="52" r="20" fill="#f3e7c0"/><circle cx="312" cy="47" r="18" fill="#1d2335"/>${[[40,30],[90,60],[150,25],[220,50],[370,100],[260,20]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')}<rect y="175" width="400" height="45" fill="#121725"/><path d="M110 120 Q200 92 290 120 L270 120 L270 180 L130 180 L130 120Z" fill="#2c3550"/><path d="M95 124 Q200 84 305 124 Q290 112 200 104 Q110 112 95 124Z" fill="#11151f"/><rect x="185" y="138" width="34" height="28" fill="#ffcf6b"/><path d="M202 138 V166 M185 152 H219" stroke="#2c3550" stroke-width="3"/><circle cx="202" cy="148" r="30" fill="#ffcf6b" opacity=".12"/></svg>`;
   case 'nace':return `<svg ${W}><rect width="400" height="220" fill="#fff"/><rect x="60" y="30" width="280" height="160" rx="6" fill="#f7f4ec" stroke="#d8d0bd"/><rect x="48" y="22" width="304" height="12" rx="6" fill="#7a4a2a"/><rect x="48" y="186" width="304" height="12" rx="6" fill="#7a4a2a"/><text x="200" y="135" text-anchor="middle" font-family="Black Han Sans,sans-serif" font-size="64" fill="#111">태권도</text><rect x="292" y="146" width="36" height="36" rx="4" fill="#cd2e3a"/><text x="310" y="170" text-anchor="middle" font-family="Black Han Sans,sans-serif" font-size="12" fill="#fff">1955</text></svg>`;
   case 'division':return `<svg ${W}><rect width="400" height="220" fill="#e7eef8"/>${mtn('#b9c9e0','#a3b6d3','#8fa4c4')}<path d="M200 220 L200 150 L110 80 M200 150 L290 80" stroke="#f7f4ec" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M200 220 L200 150 L110 80 M200 150 L290 80" stroke="#c9b48a" stroke-width="3" stroke-dasharray="8 8" fill="none"/><g><rect x="58" y="40" width="96" height="34" rx="6" fill="#cd2e3a"/><text x="106" y="63" text-anchor="middle" fill="#fff" font-family="Black Han Sans,sans-serif" font-size="18">ITF 1966</text></g><g><rect x="246" y="40" width="100" height="34" rx="6" fill="#0047a0"/><text x="296" y="63" text-anchor="middle" fill="#fff" font-family="Black Han Sans,sans-serif" font-size="18">WTF 1973</text></g></svg>`;
   case 'olimpico':return `<svg ${W}><rect width="400" height="220" fill="#0b3d91"/>${[...Array(14)].map((_,i)=>`<circle cx="${20+i*28}" cy="${30+(i%3)*12}" r="3" fill="#fff3"/>`).join('')}<rect x="150" y="110" width="100" height="110" fill="#f2f2f2"/><rect x="60" y="140" width="90" height="80" fill="#d9d9d9"/><rect x="250" y="160" width="90" height="60" fill="#c9c9c9"/><text x="200" y="160" text-anchor="middle" font-family="Black Han Sans,sans-serif" font-size="36" fill="#0b3d91">1</text><text x="105" y="185" text-anchor="middle" font-family="Black Han Sans,sans-serif" font-size="28" fill="#0b3d91">2</text><text x="295" y="200" text-anchor="middle" font-family="Black Han Sans,sans-serif" font-size="26" fill="#0b3d91">3</text><path d="M188 40 L200 82 L212 40" fill="#cd2e3a"/><circle cx="200" cy="88" r="16" fill="#e0a800" stroke="#fff6" stroke-width="3"/><path d="M200 28 C190 14 204 6 200 0 C214 12 212 24 200 28Z" fill="#ff9a3c" transform="translate(52,40)"/><rect x="248" y="70" width="8" height="40" fill="#bbb"/></svg>`;
   case 'argentina':return `<svg ${W}><rect width="400" height="220" fill="#74acdf"/><rect y="73" width="400" height="74" fill="#fff"/><circle cx="200" cy="110" r="22" fill="#f6b40e"/>${[...Array(16)].map((_,i)=>`<line x1="200" y1="110" x2="${200+Math.cos(i*Math.PI/8)*34}" y2="${110+Math.sin(i*Math.PI/8)*34}" stroke="#f6b40e" stroke-width="3"/>`).join('')}<circle cx="200" cy="110" r="20" fill="#f6b40e"/><text x="200" y="205" text-anchor="middle" font-family="Black Han Sans,sans-serif" font-size="34" fill="#fff">1967</text></svg>`;
   case 'hoy':return `<svg ${W}><rect width="400" height="220" fill="#14161c"/><path d="M168 0 L200 92 L232 0" fill="#74acdf"/><path d="M186 0 L200 60 L214 0" fill="#fff"/><circle cx="200" cy="130" r="52" fill="#e0a800"/><circle cx="200" cy="130" r="40" fill="none" stroke="#fff6" stroke-width="3"/><text x="200" y="142" text-anchor="middle" font-family="Black Han Sans,sans-serif" font-size="34" fill="#14161c">2012</text><text x="330" y="200" text-anchor="middle" font-family="Black Han Sans,sans-serif" font-size="30" fill="#fff">WT</text><text x="70" y="200" text-anchor="middle" font-family="Black Han Sans,sans-serif" font-size="18" fill="#fff9">PSS</text></svg>`}}
  
  /* progreso */
  const passed=i=>(S.stars[ST[i].id]||0)>0;
  const open=i=>i===0||passed(i-1);
  function renderTop(){const n=ST.filter((s,i)=>passed(i)).length;$('progTop').innerHTML=`<div><strong>${n} de ${ST.length} paradas</strong><div class="bar"><i></i></div></div><span class="vstat"><span class="stars">★</span> ${Object.values(S.stars).reduce((a,b)=>a+b,0)} de ${ST.length*3}</span>`;$('progTop').querySelector('.bar i').style.width=n/ST.length*100+'%'}
  const starStr=n=>'★'.repeat(n)+`<span class="off">${'★'.repeat(3-n)}</span>`;
  function renderTrail(){$('trail').style.setProperty('--n',ST.length);$('trail').innerHTML=ST.map((s,i)=>`<button class="stop" data-i="${i}" ${open(i)?'':'disabled'} aria-label="Parada ${i+1}: ${esc(s.t)}${open(i)?'':' (bloqueada)'}">${art(s.id)}${s.upd?'<span class="upd">Actualización</span>':''}${open(i)?'':'<span class="lock">Bloqueada</span>'}<div class="in"><span class="yr">Parada ${i+1} · ${esc(s.yr)}</span><strong>${esc(s.t)}</strong><span class="stars">${starStr(S.stars[s.id]||0)}</span></div></button>`).join('')}
  $('trail').onclick=e=>{const b=e.target.closest('.stop');if(b&&!b.disabled)openStop(+b.dataset.i)};
  $('tPrev').onclick=()=>$('trail').scrollBy({left:-260,behavior:'smooth'});$('tNext').onclick=()=>$('trail').scrollBy({left:260,behavior:'smooth'});
  
  /* parada */
  let G={};
  function openStop(i){const s=ST[i];show('stop');$('stopArt').innerHTML=art(s.id).split('g1').join('g1s');
    $('stopBody').innerHTML=`<div class="read"><p class="kicker">Parada ${i+1} de ${ST.length} · ${esc(s.yr)}</p><h2 class="parada-tit">${esc(s.t)}</h2>${s.p.map(x=>`<p>${x}</p>`).join('')}${s.note?`<p class="note">${esc(s.note)}</p>`:''}</div>
    <div class="row mt"><button class="vbtn pri" id="goQ">Responder las preguntas</button>${i>0?`<button class="vbtn" id="prevS">← Parada anterior</button>`:''}${i<ST.length-1&&open(i+1)?`<button class="vbtn" id="nextS">Parada siguiente →</button>`:''}</div>`;
    $('goQ').onclick=()=>startQuiz(i);if($('prevS'))$('prevS').onclick=()=>openStop(i-1);if($('nextS'))$('nextS').onclick=()=>openStop(i+1)}
  
  /* preguntas */
  function optsHTML(o){return `<div class="opts">${o.map((t,i)=>`<button class="opt" data-i="${i}"><kbd>${i+1}</kbd>${esc(t)}</button>`).join('')}</div>`}
  const fbHTML=()=>`<div class="fb" id="fb" aria-live="polite"><p id="fbt"></p><button class="vbtn blue" id="next">Siguiente</button></div>`;
  function judge(card,opts,ans,i,why,last){card.querySelectorAll('.opt').forEach((b,k)=>{b.disabled=true;if(opts[k]===ans)b.classList.add('ok');else if(k===i)b.classList.add('bad')});
    const good=opts[i]===ans,fb=$('fb');fb.className='fb on'+(good?'':' bad');$('fbt').innerHTML=`<strong>${good?'¡Correcto!':'Era: '+esc(ans)}</strong>${esc(why)}`;
    if(last)$('next').textContent='Ver resultado';$('next').focus();good?sOk():sBad();return good}
  function startQuiz(i){const s=ST[i];G={k:'quiz',st:i,list:shuf(s.q),n:0,score:0,miss:[]};show('quiz');$('qTitle').textContent=s.t;$('qT').textContent=G.list.length;nextQ()}
  function nextQ(){if(G.n>=G.list.length)return quizEnd();const q=G.list[G.n];G.opts=shuf(q[1]);G.done=false;$('qN').textContent=G.n+1;$('qP').style.width=G.n/G.list.length*100+'%';
    $('qCard').innerHTML=`<p class="sit">${esc(q[0])}</p>${optsHTML(G.opts)}${fbHTML()}`}
  $('qCard').addEventListener('click',e=>{const b=e.target.closest('.opt'),q=G.list[G.n];
    if(b&&!G.done){G.done=true;const ok=judge($('qCard'),G.opts,q[1][0],+b.dataset.i,q[2],G.n===G.list.length-1);if(ok)G.score++;else G.miss.push([q[0],q[1][0]]);$('qS').textContent=G.score;$('qP').style.width=(G.n+1)/G.list.length*100+'%'}
    if(e.target.id==='next'){G.n++;nextQ()}});
  function quizEnd(){const i=G.st,s=ST[i],n=G.list.length,sc=G.score,stars=sc===n?3:sc>=n-1?2:0,wasOpen=open(i+1);
    if(stars>(S.stars[s.id]||0)){S.stars[s.id]=stars;save()}
    const pass=stars>0,nextOpen=i<ST.length-1&&open(i+1);
    if(pass&&!wasOpen&&nextOpen)toast(`¡Se abrió la parada ${i+2}: ${ST[i+1].t}!`);
    $('resBox').innerHTML=`<h2 class="res-tit">${pass?(stars===3?'¡Parada perfecta!':'¡Parada superada!'):'Casi: repasá y volvé a intentar'}</h2><div class="big">${sc}/${n}</div><p class="stars grandes">${starStr(stars)}</p>
    ${pass?'':`<p class="vstat">Necesitás ${n-1} de ${n} para abrir la parada siguiente.</p>`}${missList(G.miss)}
    <div class="row centro mt">${nextOpen?`<button class="vbtn pri" id="rNext">Ir a la parada ${i+2} →</button>`:''}<button class="vbtn ${nextOpen?'':'pri'}" id="rRead">Releer la parada</button><button class="vbtn" id="rHome">Ver el camino</button></div>`;
    show('res');if($('rNext'))$('rNext').onclick=()=>openStop(i+1);$('rRead').onclick=()=>openStop(i);$('rHome').onclick=()=>show('home')}
  const missList=m=>m.length?`<h2>Para repasar</h2><ul class="miss">${m.map(x=>`<li>${esc(x[0])}<br><strong>${esc(x[1])}</strong></li>`).join('')}</ul>`:'';
  
  /* ORDENÁ LA HISTORIA */
  function startOrd(){const pick=shuf(EV).slice(0,6).sort((a,b)=>a[0]-b[0]);G={k:'ord',L:pick,pos:0,pool:shuf(pick.map((x,i)=>i)),err:0,score:0,first:true,miss:[]};show('ord');renderOrd()}
  function renderOrd(){$('oE').textContent=G.err;
    $('oCard').innerHTML=`<p class="ask">Tocá los hechos del más antiguo al más reciente. Al acertar, se revela el año.</p>
    <ol class="seqdone">${G.L.slice(0,G.pos).map(x=>`<li><b>${esc(x[1])}</b><span>${esc(x[2])}</span></li>`).join('')}</ol>
    <div class="pool">${G.pool.map(i=>`<button class="opt" data-i="${i}">${esc(G.L[i][2])}</button>`).join('')}</div>`}
  $('oCard').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;const i=+b.dataset.i;
    if(i===G.pos){G.pool=G.pool.filter(x=>x!==i);if(G.first)G.score++;G.first=true;G.pos++;sOk();if(G.pos===G.L.length)return results(G.score,G.L.length,'¡Línea de tiempo completa!');renderOrd()}
    else{G.err++;$('oE').textContent=G.err;sBad();if(G.first)G.miss.push([`Antes de "${G.L[i][2]}" (${G.L[i][1]})`,`${G.L[G.pos][2]} (${G.L[G.pos][1]})`]);G.first=false;b.classList.remove('shk');void b.offsetWidth;b.classList.add('shk')}});
  
  /* MAPA */
  const PEN='M38 150 L60 130 L85 118 L110 100 L140 88 L165 70 L190 50 L215 40 L240 28 L262 20 L270 30 L255 48 L238 62 L222 80 L205 100 L190 118 L182 135 L176 150 L185 162 L196 178 L205 196 L214 216 L222 238 L228 262 L230 288 L226 312 L218 334 L206 350 L188 356 L170 352 L152 362 L134 358 L116 366 L98 360 L84 348 L76 334 L84 316 L78 298 L88 282 L80 264 L92 248 L86 232 L100 214 L90 200 L98 188 L80 186 L66 182 L72 170 L92 168 L102 160 L90 152 L72 154 L56 158 L44 156 Z';
  const REG={kog:{n:'Koguryo',pts:'0,0 300,0 300,190 0,215',lx:148,ly:142,c:'#cd2e3a',f:'Koguryo, al norte, era el más grande y llegaba hasta Manchuria.'},
   pae:{n:'Paekche',pts:'0,215 150,203 155,270 140,400 0,400',lx:112,ly:300,c:'#0047a0',f:'Paekche, al suroeste, sobre el mar Amarillo.'},
   sil:{n:'Silla',pts:'150,203 300,190 300,400 140,400 155,270',lx:192,ly:290,c:'#e0a800',f:'Silla, al sureste: con los Hwarang unificó la península en el 668.'}};
  function startMap(){G={k:'map',order:shuf(Object.keys(REG)),pos:0,err:0,score:0,first:true,miss:[],done:{}};show('map');drawMap();askMap()}
  function drawMap(){$('mapBox').innerHTML=`<svg viewBox="0 0 300 400" role="img" aria-label="Mapa de la península coreana dividido en tres reinos">
  <defs><clipPath id="pen"><path d="${PEN}"/></clipPath></defs><rect class="mar" width="300" height="400"/>
  <text x="40" y="60" font-size="15" fill="#8a94a8" font-family="Noto Sans">China</text><text x="18" y="300" font-size="12" fill="#8a94a8" font-family="Noto Sans" transform="rotate(-90 18 300)">Mar Amarillo</text><text x="262" y="210" font-size="12" fill="#8a94a8" font-family="Noto Sans" transform="rotate(90 262 210)">Mar del Este</text>
  <path d="M300 330 Q258 356 262 392 L300 400Z" class="japon"/><text x="252" y="384" font-size="12" fill="#8a94a8" font-family="Noto Sans">Japón</text>
  ${Object.entries(REG).map(([k,r])=>`<polygon class="reg reg-${k}${G.done[k]?' done':''}" data-k="${k}" points="${r.pts}" clip-path="url(#pen)"/>`).join('')}
  <path class="costa" d="${PEN}" fill="none" stroke-width="2"/>
  ${Object.entries(REG).filter(([k])=>G.done[k]).map(([k,r])=>`<text x="${r.lx}" y="${r.ly}" text-anchor="middle" font-family="Black Han Sans,sans-serif" font-size="20" fill="#fff" stroke="#0007" stroke-width="3" paint-order="stroke">${r.n}</text>`).join('')}</svg>`}
  function askMap(){if(G.pos>=3){G.opts=shuf(['Silla, en el 668 d. C.','Koguryo, en el 427 d. C.','Paekche, en el 37 a. C.','Silla, en el 1910']);G.qdone=false;
    $('mCard').innerHTML=`<p class="sit">Última pregunta: ¿qué reino unificó la península y cuándo?</p>${optsHTML(G.opts)}${fbHTML()}`;return}
    const r=REG[G.order[G.pos]];$('mCard').innerHTML=`<p class="ask">Reino ${G.pos+1} de 3</p><p class="sit">Tocá en el mapa dónde estaba <span class="c-${G.order[G.pos]}">${r.n}</span></p><p class="ask" id="mFact" aria-live="polite"></p>`}
  $('mapBox').addEventListener('click',e=>{const p=e.target.closest('.reg');if(!p||G.pos>=3)return;const k=p.dataset.k;if(G.done[k])return;
    if(k===G.order[G.pos]){G.done[k]=true;if(G.first)G.score++;G.first=true;sOk();const f=REG[k].f;G.pos++;drawMap();askMap();if(G.pos<3)$('mFact').textContent='✔ '+f;else toast(f)}
    else{G.err++;$('mE').textContent=G.err;sBad();if(G.first)G.miss.push([`Dónde estaba ${REG[G.order[G.pos]].n}`,REG[G.order[G.pos]].f]);G.first=false;p.classList.add('nope');setTimeout(()=>p.classList.remove('nope'),400)}});
  $('mCard').addEventListener('click',e=>{if(G.k!=='map'||G.pos<3)return;const b=e.target.closest('.opt');
    if(b&&!G.qdone){G.qdone=true;const ok=judge($('mCard'),G.opts,'Silla, en el 668 d. C.',+b.dataset.i,'Silla unificó los tres reinos en el 668 d. C., con la ayuda de los Hwarang.',true);if(ok)G.score++;else G.miss.push(['Quién unificó la península','Silla, en el 668 d. C.'])}
    if(e.target.id==='next')results(G.score,4,'¡Mapa completo!')});
  
  /* ¿QUIÉN SOY? */
  function startWho(){G={k:'who',list:shuf(WHO).slice(0,6),n:0,score:0,miss:[]};show('who');nextWho()}
  function nextWho(){if(G.n>=G.list.length)return results(G.score,G.list.length*3,'¡Adivinaste a los personajes!',true);const w=G.list[G.n];G.shown=1;G.done=false;
    G.opts=shuf([w[0],...shuf(WHO.filter(x=>x!==w).map(x=>x[0])).slice(0,3)]);$('wN').textContent=G.n+1;$('wP').style.width=G.n/6*100+'%';renderWho()}
  function renderWho(){const w=G.list[G.n];$('wCard').innerHTML=`<ul class="clues">${w[1].slice(0,G.done?3:G.shown).map(c=>`<li>${esc(c)}</li>`).join('')}</ul>
    ${G.done||G.shown>=3?'':`<button class="vbtn" id="more">Otra pista (vale un punto menos)</button>`}<p class="ask mt10">${G.done?'':`Si acertás ahora sumás ${4-G.shown} punto${4-G.shown>1?'s':''}.`}</p>${optsHTML(G.opts)}${fbHTML()}`;
    if(G.done){G.dis()}}
  $('wCard').addEventListener('click',e=>{const w=G.list[G.n];if(e.target.id==='more'){G.shown++;renderWho();return}
    const b=e.target.closest('.opt');
    if(b&&!G.done){const i=+b.dataset.i,pts=4-G.shown;G.done=true;const ok=G.opts[i]===w[0];if(ok)G.score+=pts;else G.miss.push([w[1][0],w[0]]);
      G.dis=()=>{judge($('wCard'),G.opts,w[0],i,ok?`Sumaste ${pts} punto${pts>1?'s':''}.`:'Mirá las tres pistas para recordarlo.',G.n===G.list.length-1);$('fb').className='fb on'+(ok?'':' bad')};renderWho();$('wS').textContent=G.score;$('wP').style.width=(G.n+1)/6*100+'%'}
    if(e.target.id==='next'){G.n++;nextWho()}});
  
  /* resultados de minijuegos */
  const START={ord:startOrd,map:startMap,who:startWho};
  function results(sc,tot,title){const k=G.k;if(sc>(S.best[k]||0)){S.best[k]=sc;save()}const r=sc/tot;
    $('resBox').innerHTML=`<h2 class="res-tit">${r===1?title:r>=.6?'¡Muy bien!':'A seguir repasando'}</h2><div class="big">${sc}/${tot}</div><p class="vstat">Tu mejor marca: ${S.best[k]}${G.err!==undefined&&k!=='who'?' · errores: '+G.err:''}</p>${missList(G.miss)}
    <div class="row centro mt"><button class="vbtn pri" id="again">Jugar otra vez</button><button class="vbtn" id="toHome">Inicio</button></div>`;
    show('res');$('again').onclick=()=>START[k]();$('toHome').onclick=()=>show('home');$('again').focus()}
  
  /* navegación */
  function show(n){['qCard','oCard','mCard','wCard'].forEach(id=>{if(!(n==='res'))$(id).innerHTML=''});
    for(const s of raiz.querySelectorAll('.vista'))s.hidden=s.id!=='s-'+n;$('backBtn').hidden=n==='home';if(n==='home'){renderTrail();renderTop()}aLaVista(n)}
  raiz.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>START[b.dataset.go]());
  $('homeBtn').onclick=$('backBtn').onclick=()=>show('home');
  teclas=e=>{if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'||!/^[1-4]$/.test(e.key))return;const sec=raiz.querySelector('.vista:not([hidden])');const b=sec&&sec.querySelectorAll('.opts .opt')[e.key-1];if(b&&!b.disabled)b.click()};document.addEventListener('keydown',teclas);
  renderTrail();renderTop();

  return function desmontar() {
    pendientes.forEach(clearTimeout)
    pendientes.clear()
    if (teclas) document.removeEventListener('keydown', teclas)
    if (AC) AC.close().catch(() => {})
    raiz.innerHTML = ''
  }
}
