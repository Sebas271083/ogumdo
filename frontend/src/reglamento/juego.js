// Juego del reglamento (Sé el árbitro, ¿Quién gana?, Ordená las voces y Verdadero o falso).
// Se carga solo en /reglamento. montarReglamento arma el juego dentro de `raiz` y devuelve la
// función que lo desmonta. La lógica es la del juego original; los cambios son los mismos que en
// el de vocabulario: estilos por clases (CSP), clases propias (vbtn, vcard, vstat, vtoast) y
// todo acotado al contenedor del juego.
/* eslint-disable */
import '@fontsource/black-han-sans/latin-400.css'
import { ARB, WIN, VF, PROC, COUNT, LV } from './datos'

const MARCADO = `
<div class="vtop">
  <button class="brand" id="homeBtn" aria-label="Volver al inicio del juego"><b>심판</b> Reglamento</button>
  <button class="vbtn" id="backBtn" hidden>← Volver al inicio</button>
  <div class="lic" id="lic"></div>
</div>

<div class="vista" id="s-home">
  <div class="arena" id="homeArena"></div>
  <div class="band">
    <h2 class="sin-margen-arriba">Elegí un minijuego</h2>
    <div class="modes">
      <button class="mode" data-go="arb"><span class="ic ic-negro">심판</span><div><strong>Sé el árbitro</strong><span>Mirá la jugada y decidí puntos o gam-jeom</span></div></button>
      <button class="mode" data-go="win"><span class="ic ic-rojo">승</span><div><strong>¿Quién gana?</strong><span>Point gap, PUN, round de oro y superioridad</span></div></button>
      <button class="mode" data-go="seq"><span class="ic ic-azul">구령</span><div><strong>Ordená las voces</strong><span>El procedimiento del árbitro y el conteo</span></div></button>
      <button class="mode" data-go="vf"><span class="ic ic-verde">O X</span><div><strong>Verdadero o falso</strong><span>Área, tiempos, jueces, equipo y más</span></div></button>
    </div>
  </div>
</div>

<div class="vista" id="s-arb" hidden>
  <div class="arena" id="arbArena"></div>
  <div class="band media">
    <div class="gamehead"><span class="vstat">Jugada <b id="aN">1</b> de 10</span><span class="vstat">Aciertos <b id="aS">0</b></span><button class="vbtn" id="replay">Repetir jugada</button></div>
    <div class="prog"><i id="aP"></i></div>
    <div class="vcard" id="aCard"></div>
  </div>
</div>

<div class="vista" id="s-win" hidden>
  <div class="band media">
    <div class="gamehead"><h2 class="sin-margen">¿Quién gana?</h2><span class="vstat">Caso <b id="wN">1</b> de 8</span><span class="vstat">Aciertos <b id="wS">0</b></span></div>
    <div class="prog"><i id="wP"></i></div>
    <div class="vcard" id="wCard"></div>
  </div>
</div>

<div class="vista" id="s-seq" hidden>
  <div class="band media">
    <div class="gamehead"><h2 class="sin-margen" id="qT">Ordená las voces</h2><span class="vstat">Errores <b id="qE">0</b></span></div>
    <div class="vcard" id="qCard"></div>
  </div>
</div>

<div class="vista" id="s-vf" hidden>
  <div class="band media">
    <div class="gamehead"><h2 class="sin-margen">Verdadero o falso</h2><span class="vstat"><b id="vN">1</b> de 12</span><span class="vstat">Aciertos <b id="vS">0</b></span></div>
    <div class="prog"><i id="vP"></i></div>
    <div class="vcard" id="vCard"></div>
  </div>
</div>

<div class="vista" id="s-res" hidden><div class="band res" id="resBox"></div></div>
<div class="vtoast" id="toast" role="status"></div>
`

export function montarReglamento(raiz) {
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

  const KEY='tkd-reglamento-v1';
  let S={pts:0,best:{}};try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
  const $=id=>document.getElementById(id);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
  let AC=null;function tone(f,d=.12,t='sine',v=.15){try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
  const sOk=()=>{tone(660,.1);setTimeout(()=>tone(990,.14),80)},sBad=()=>tone(160,.25,'square',.08),sHit=()=>tone(90,.18,'triangle',.3);
  let tt;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
  
  /* licencia */
  const lvOf=p=>{let i=0;LV.forEach((l,k)=>{if(p>=l[1])i=k});return i};
  function renderLic(){const i=lvOf(S.pts),n=LV[i+1],pct=n?Math.round((S.pts-LV[i][1])/(n[1]-LV[i][1])*100):100;
    $('lic').innerHTML=`<span class="badge" aria-hidden="true">${i+1}</span><div><strong>${LV[i][0]}</strong><div class="bar"><i></i></div></div><span class="vstat">${n?S.pts+'/'+n[1]:S.pts+' pts'}</span>`;$('lic').querySelector('.bar i').style.width=pct+'%'}
  function addPts(n){if(!n)return;const b=lvOf(S.pts);S.pts+=n;save();renderLic();const a=lvOf(S.pts);if(a>b)toast(`¡Nueva licencia: ${LV[a][0]}!`)}
  
  /* escena */
  function fighter(x,hogu,flip,id){return `<g transform="translate(${x},60) scale(${flip},1)"><g id="${id}" class="act"><g class="idle">
  <ellipse cx="0" cy="151" rx="38" ry="7" fill="#0005"/>
  <path d="M-6 90 L-14 118 L-24 144" stroke="#b9c3d2" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M-6 90 L-14 118 L-24 144" stroke="#e9edf3" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M-32 146 Q-26 140 -18 142 L-14 148 L-32 149Z" fill="#e9edf3" stroke="#b9c3d2" stroke-width="1.5"/>
  <path d="M-12 46 L2 68 L18 60" stroke="#b9c3d2" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M-12 46 L2 68 L18 60" stroke="#e9edf3" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <rect x="15" y="54" width="10" height="10" rx="3.5" fill="#e8b994" stroke="#b9876a" stroke-width="1.2"/>
  <g class="leg2"><g class="shin"><path d="M12 118 L20 144" stroke="#c9d1dd" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M12 118 L20 144" stroke="#fff" stroke-width="15" stroke-linecap="round" fill="none"/>
  <path d="M12 141 Q24 138 33 145 Q34 149 28 150 L13 150Z" fill="#fff" stroke="#c9d1dd" stroke-width="1.5"/><rect x="12" y="141" width="12" height="4" rx="2" fill="${hogu}"/></g><path d="M5 90 L12 118" stroke="#c9d1dd" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M5 90 L12 118" stroke="#fff" stroke-width="15" stroke-linecap="round" fill="none"/></g>
  <path d="M-19 41 Q0 33 19 41 L17 92 L-17 92Z" fill="#fff" stroke="#c9d1dd" stroke-width="1.5"/>
  <path d="M-9 37 L1 50 L10 37" stroke="#1a1a1a" stroke-width="4" fill="none" stroke-linejoin="round"/>
  <path d="M-15 49 Q0 44 15 49 L14 80 Q0 86 -14 80Z" fill="${hogu}" stroke="#0003" stroke-width="1.5"/><path d="M-11 51 Q0 47 11 51 L10 60 Q0 57 -10 60Z" fill="#fff3"/>
  <circle cx="0" cy="68" r="6.5" fill="#fff" opacity=".9"/><path d="M-6.5 68 A3.25 3.25 0 0 1 0 68 A3.25 3.25 0 0 0 6.5 68" fill="none" stroke="${hogu}" stroke-width="2"/>
  <rect x="-18" y="84" width="36" height="7" rx="2" fill="#111"/><rect x="3" y="83" width="7" height="9" rx="2" fill="#111"/><path d="M5 91 L2 102 M8 91 L12 101" stroke="#111" stroke-width="4" stroke-linecap="round"/>
  <g class="arm1"><path d="M12 46 L24 66 L34 48" stroke="#c9d1dd" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M12 46 L24 66 L34 48" stroke="#fff" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <rect x="29.5" y="39.5" width="11" height="11" rx="4" fill="#f1c9a5" stroke="#b9876a" stroke-width="1.2"/></g>
  <rect x="-5" y="30" width="10" height="8" fill="#e8b994"/>
  <circle cx="0" cy="18" r="17" fill="${hogu}" stroke="#0004" stroke-width="1.5"/><path d="M-12 8 Q0 -2 12 6" stroke="#fff5" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="7" cy="20" rx="9.5" ry="11.5" fill="#f1c9a5"/><path d="M4 12 Q9 10 14 12" stroke="#3a2a20" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <ellipse cx="11" cy="17" rx="1.7" ry="2.2" fill="#222"/><path d="M9 26 Q12 27.5 14 26" stroke="#9a5b45" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  <circle cx="-4" cy="20" r="6.5" fill="${hogu}" stroke="#0005" stroke-width="1.5"/><circle cx="-4" cy="20" r="3" fill="#0002"/>
  <path d="M-6 33 Q4 38 15 30" stroke="${hogu}" stroke-width="4" fill="none" stroke-linecap="round"/>
  </g></g></g>`}
  const referee=`<g transform="translate(482,40) scale(.64)">
  <ellipse cx="0" cy="151" rx="30" ry="6" fill="#0004"/>
  <path d="M-8 92 L-10 146 M8 92 L10 146" stroke="#1c2233" stroke-width="15" stroke-linecap="round"/>
  <path d="M-20 40 Q0 32 20 40 L18 96 L-18 96Z" fill="#1c2233"/><path d="M-7 37 L0 60 L7 37Z" fill="#fff"/><path d="M-2 42 L2 42 L1 56 L0 58 L-1 56Z" fill="#cd2e3a"/>
  <path d="M-18 44 L-24 92 M18 44 L24 92" stroke="#1c2233" stroke-width="10" stroke-linecap="round"/><circle cx="-24" cy="95" r="5" fill="#f1c9a5"/><circle cx="24" cy="95" r="5" fill="#f1c9a5"/>
  <rect x="-5" y="28" width="10" height="9" fill="#e8b994"/><circle cx="0" cy="18" r="14" fill="#f1c9a5"/><path d="M-14 16 Q-12 2 0 3 Q12 2 14 16 Q8 8 -14 16Z" fill="#2b211c"/>
  <circle cx="-5" cy="19" r="1.6" fill="#222"/><circle cx="5" cy="19" r="1.6" fill="#222"/><path d="M-3 26 H3" stroke="#9a5b45" stroke-width="1.5" stroke-linecap="round"/></g>`;
  function arena(el,clock){const low=clock&&/· 0:0\d/.test(clock);el.innerHTML=`<svg viewBox="0 0 600 260" role="img" aria-label="Tatami con dos luchadores y el árbitro">
  <defs><linearGradient id="${el.id}-m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e6fd0"/><stop offset="1" stop-color="#14489c"/></linearGradient></defs>
  <rect width="600" height="260" fill="#cd2e3a"/><rect width="600" height="90" fill="#b8222e"/>
  ${Array.from({length:12},(_,i)=>`<line x1="${i*50+25}" y1="90" x2="${(i*50+25-300)*1.6+300}" y2="260" stroke="#0001"/>`).join('')}
  <polygon points="190,120 410,120 520,160 520,200 410,240 190,240 80,200 80,160" fill="url(#${el.id}-m)" stroke="#fff" stroke-width="4"/>
  ${referee}
  ${fighter(245,'#0047a0',1,el.id+'-c')}${fighter(355,'#cd2e3a',-1,el.id+'-h')}
  ${clock?`<g><rect x="14" y="12" width="128" height="36" rx="8" fill="#111d"/><text x="78" y="37" text-anchor="middle" fill="${low?'#ff6b6b':'#fff'}" font-family="Black Han Sans,sans-serif" font-size="20">${esc(clock)}</text></g>`:''}
  <g class="bub" id="${el.id}-b"><rect x="200" y="10" width="240" height="40" rx="12" fill="#fff" stroke="#111" stroke-width="2"/><path d="M438 24 L466 40 L438 38Z" fill="#fff" stroke="#111" stroke-width="2"/><rect x="432" y="23" width="8" height="16" fill="#fff"/>
  <text id="${el.id}-bt" x="320" y="37" text-anchor="middle" font-family="Black Han Sans,sans-serif" font-size="20" fill="#111"></text></g>
  </svg>`}
  let timers=[];const later=(f,ms)=>timers.push(setTimeout(f,ms));
  function play(base,sc){timers.forEach(clearTimeout);timers=[];arena($(base),sc[2]);
    const A=$(`${base}-${sc[0]}`),O=$(`${base}-${sc[0]==='c'?'h':'c'}`);
    const on=(g,c,t0,dur)=>later(()=>{g.classList.add(...c.split(' '));if(dur)later(()=>g.classList.remove(...c.split(' ')),dur)},t0);
    const hit=t=>later(()=>{O.classList.remove('shake');void O.getBBox();O.classList.add('shake');sHit()},t);
    const say=(m,t)=>later(()=>{$(base+'-bt').textContent=m;$(base+'-b').classList.add('on')},t);
    switch(sc[1]){
      case 'body':on(A,'lunge kb',300,700);hit(420);break;
      case 'head':on(A,'lunge kh',300,700);hit(420);break;
      case 'spinbody':on(A,'spin',300,450);on(A,'lunge kb',760,700);hit(880);break;
      case 'spinhead':on(A,'spin',300,450);on(A,'lunge kh',760,700);hit(880);break;
      case 'punch':on(A,'lunge pu',300,600);hit(400);break;
      case 'headpunch':on(A,'lunge ph',300,600);hit(400);break;
      case 'out':on(A,'out',300);break;
      case 'fall':on(A,'fall',300);break;
      case 'spinfall':on(A,'spin',300,450);on(A,'lunge kb',760,500);hit(880);on(A,'fall',1300);break;
      case 'low':on(A,'lunge kl',300,700);hit(420);break;
      case 'knee':on(A,'close',200,1300);on(A,'kn',500,800);hit(620);break;
      case 'grab':on(A,'grab',300,1200);hit(500);break;
      case 'block':on(A,'kblock',300);say('1, 2, 3…',600);break;
      case 'kalyeo':say('¡Kalyeo!',200);on(A,'lunge kb',1000,700);hit(1120);break;
      case 'ground':on(O,'fall',200);on(A,'lunge kl',900,700);break;
      case 'clinch':on(A,'clinch',200);on(O,'clinch',200);on(A,'kc',700,800);break;
      case 'ivr':say('IVR: solicitud inválida',300);break;
      case 'avoid':on(A,'back',300);break;
      case 'fallcol':on(A,'clash',300,500);on(O,'clash',300,500);on(A,'fall',850);break}}
  
  /* preguntas con opciones */
  function optsHTML(o){return `<div class="opts">${o.map((t,i)=>`<button class="opt" data-i="${i}"><kbd>${i+1}</kbd>${esc(t)}</button>`).join('')}</div>`}
  function fbHTML(){return `<div class="fb" id="fb" aria-live="polite"><p id="fbt"></p><button class="vbtn blue" id="next">Siguiente</button></div>`}
  function judge(card,opts,ans,i,why,last){card.querySelectorAll('.opt').forEach((b,k)=>{b.disabled=true;if(opts[k]===ans)b.classList.add('ok');else if(k===i)b.classList.add('bad')});
    const good=opts[i]===ans,fb=$('fb');fb.className='fb on'+(good?'':' bad');
    $('fbt').innerHTML=`<strong>${good?'¡Correcto!':'Era: '+esc(ans)}</strong>${esc(why)}${opts.some(o=>o.includes('PUN'))&&!why.includes('declaración punitiva')?'<br><em>PUN = declaración punitiva del árbitro: pierde el combate quien acumula 10 gam-jeom (5 en un round en mejor de tres).</em>':''}`;if(last)$('next').textContent='Ver resultado';$('next').focus();good?sOk():sBad();return good}
  
  /* SÉ EL ÁRBITRO */
  let G;
  function startArb(){G={k:'arb',list:shuf(ARB).slice(0,10),n:0,score:0,miss:[]};show('arb');nextArb()}
  function nextArb(){if(G.n>=G.list.length)return results();const sc=G.list[G.n];G.opts=shuf(sc[4]);G.done=false;
    $('aN').textContent=G.n+1;$('aP').style.width=G.n*10+'%';
    $('aCard').innerHTML=`<p class="sit">${esc(sc[3])}</p><p class="ask">¿Qué decide el árbitro?</p>${optsHTML(G.opts)}${fbHTML()}`;play('arbArena',sc)}
  $('aCard').addEventListener('click',e=>{const b=e.target.closest('.opt'),sc=G.list[G.n];
    if(b&&!G.done){G.done=true;const ok=judge($('aCard'),G.opts,sc[4][0],+b.dataset.i,sc[5],G.n===G.list.length-1);if(ok){G.score++;addPts(1)}else G.miss.push([sc[3],sc[4][0]]);$('aS').textContent=G.score;$('aP').style.width=(G.n+1)*10+'%'}
    if(e.target.id==='next'){G.n++;nextArb()}});
  $('replay').onclick=()=>play('arbArena',G.list[G.n]);
  
  /* ¿QUIÉN GANA? */
  function startWin(){G={k:'win',list:shuf(WIN).slice(0,8),n:0,score:0,miss:[]};show('win');nextWin()}
  function nextWin(){if(G.n>=G.list.length)return results();const c=G.list[G.n];G.opts=shuf(c[4]);G.done=false;
    $('wN').textContent=G.n+1;$('wP').style.width=G.n/8*100+'%';
    $('wCard').innerHTML=`<span class="tag">${esc(c[0])}</span><div class="board"><div class="side ch"><span>Chung</span><b>${esc(c[1])}</b></div><div class="side ho"><span>Hong</span><b>${esc(c[2])}</b></div></div>
    ${c[3].length?`<ul class="notes">${c[3].map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:''}<p class="ask mt10">¿Qué decide el árbitro?</p>${optsHTML(G.opts)}${fbHTML()}`}
  $('wCard').addEventListener('click',e=>{const b=e.target.closest('.opt'),c=G.list[G.n];
    if(b&&!G.done){G.done=true;const ok=judge($('wCard'),G.opts,c[4][0],+b.dataset.i,c[5],G.n===G.list.length-1);if(ok){G.score++;addPts(1)}else G.miss.push([c[0]+(c[3][0]?' · '+c[3][0]:''),c[4][0]]);$('wS').textContent=G.score;$('wP').style.width=(G.n+1)/8*100+'%'}
    if(e.target.id==='next'){G.n++;nextWin()}});
  
  /* ORDENÁ LAS VOCES */
  function startSeq(){G={k:'seq',stage:0,err:0,score:0,miss:[]};show('seq');stage()}
  function stage(){const L=G.stage===0?PROC:COUNT;G.L=L;G.pos=0;G.pool=shuf(L.map((x,i)=>i));G.first=true;
    $('qT').textContent=G.stage===0?'Ordená las voces del árbitro':'Conteo del knock down';renderSeq()}
  function renderSeq(){const L=G.L;$('qE').textContent=G.err;
    if(G.stage===2){G.qo=shuf(['Iodol (ocho)','Yol (diez)','Dasot (cinco)','Ajop (nueve)']);
      $('qCard').innerHTML=`<p class="sit">Si el competidor caído se levanta durante el conteo, ¿hasta qué número sigue contando el árbitro?</p>${optsHTML(G.qo)}${fbHTML()}`;return}
    $('qCard').innerHTML=`<p class="ask">${G.stage===0?'Tocá las voces en el orden del combate, desde que entran hasta que se declara el ganador.':'El árbitro cuenta en voz alta, a un segundo de intervalo. Tocá los números en orden.'}</p>
    <ol class="seqdone">${L.slice(0,G.pos).map(x=>`<li><b>${esc(x[0])}</b><span>${esc(x[1])}</span></li>`).join('')}</ol>
    <div class="pool">${G.pool.map(i=>`<button class="opt" data-i="${i}">${esc(L[i][0])}</button>`).join('')}</div>`}
  $('qCard').addEventListener('click',e=>{
    if(G.stage===2){const b=e.target.closest('.opt');if(b&&!G.done){G.done=true;const ok=judge($('qCard'),G.qo,'Iodol (ocho)',+b.dataset.i,'Sigue hasta Iodol para que se recupere; después decide si continúa con Kyesok.',true);if(ok){G.score++;addPts(1)}else{G.err++;G.miss.push(['Conteo si se levanta','Iodol (ocho)'])}}
      if(e.target.id==='next')results();return}
    const b=e.target.closest('.opt');if(!b)return;const i=+b.dataset.i;
    if(i===G.pos){G.pool=G.pool.filter(x=>x!==i);if(G.first){G.score++;addPts(1)}G.first=true;G.pos++;sOk();
      if(G.pos===G.L.length){G.stage++;if(G.stage===1)toast('¡Procedimiento completo! Ahora el conteo');G.done=false;if(G.stage===1)return stage();return renderSeq()}renderSeq()}
    else{G.err++;$('qE').textContent=G.err;sBad();if(G.first)G.miss.push([`Después de ${G.pos?G.L[G.pos-1][0]:'empezar'}`,G.L[G.pos][0]]);G.first=false;b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope')}});
  
  /* VERDADERO O FALSO */
  function startVf(){G={k:'vf',list:shuf(VF).slice(0,12),n:0,score:0,miss:[]};show('vf');nextVf()}
  function nextVf(){if(G.n>=G.list.length)return results();const q=G.list[G.n];G.done=false;$('vN').textContent=G.n+1;$('vP').style.width=G.n/12*100+'%';
    $('vCard').innerHTML=`<p class="sit">${esc(q[0])}</p><div class="vf"><button class="opt" data-v="1">O<span class="ask vf-lab">Verdadero</span></button><button class="opt" data-v="0">X<span class="ask vf-lab">Falso</span></button></div>${fbHTML()}`}
  $('vCard').addEventListener('click',e=>{const b=e.target.closest('.opt'),q=G.list[G.n];
    if(b&&!G.done){G.done=true;const v=+b.dataset.v,ok=v===q[1];$('vCard').querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.v===q[1])x.classList.add('ok');else if(x===b)x.classList.add('bad')});
      const fb=$('fb');fb.className='fb on'+(ok?'':' bad');$('fbt').innerHTML=`<strong>${ok?'¡Correcto!':'Incorrecto'}</strong>${esc(q[2])}`;if(G.n===G.list.length-1)$('next').textContent='Ver resultado';$('next').focus();
      if(ok){G.score++;addPts(1);sOk()}else{sBad();G.miss.push([q[0],q[2]])}$('vS').textContent=G.score;$('vP').style.width=(G.n+1)/12*100+'%'}
    if(e.target.id==='next'){G.n++;nextVf()}});
  
  /* resultados */
  const START={arb:startArb,win:startWin,seq:startSeq,vf:startVf};
  function results(){const tot={arb:G.list?.length,win:G.list?.length,vf:G.list?.length,seq:PROC.length+COUNT.length+1}[G.k],s=G.score,r=s/tot;
    const best=S.best[G.k]||0;if(s>best){S.best[G.k]=s;save()}
    $('resBox').innerHTML=`<h2 class="res-tit">${r===1?'¡Fallo perfecto!':r>=.7?'¡Muy buen arbitraje!':r>=.4?'Vas mejorando':'A repasar el reglamento'}</h2><div class="big">${s}/${tot}</div><p class="vstat">Tu mejor marca: ${Math.max(s,best)}${G.k==='seq'?' · errores: '+G.err:''}</p>
    ${G.miss.length?`<h2>Para repasar</h2><ul class="miss">${G.miss.map(m=>`<li>${esc(m[0])}<br><strong>${esc(m[1])}</strong></li>`).join('')}</ul>`:''}
    <div class="row centro mt"><button class="vbtn pri" id="again">Jugar otra vez</button><button class="vbtn" id="toHome">Inicio</button></div>`;
    const k=G.k;$('again').onclick=()=>START[k]();$('toHome').onclick=()=>show('home');show('res');$('again').focus()}
  
  function show(n){timers.forEach(clearTimeout);timers=[];['aCard','wCard','qCard','vCard'].forEach(id=>$(id).innerHTML='');for(const s of raiz.querySelectorAll('.vista'))s.hidden=s.id!=='s-'+n;$('backBtn').hidden=n==='home';aLaVista(n)}
  raiz.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>START[b.dataset.go]());
  $('homeBtn').onclick=$('backBtn').onclick=()=>show('home');
  teclas=e=>{if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'||!/^[1-4]$/.test(e.key))return;const sec=raiz.querySelector('.vista:not([hidden])');const b=sec&&sec.querySelectorAll('.opts .opt')[e.key-1];if(b&&!b.disabled)b.click()};document.addEventListener('keydown',teclas);
  renderLic();arena($('homeArena'),'R1 · 2:00');

  return function desmontar() {
    pendientes.forEach(clearTimeout)
    pendientes.clear()
    if (teclas) document.removeEventListener('keydown', teclas)
    if (AC) AC.close().catch(() => {})
    raiz.innerHTML = ''
  }
}
