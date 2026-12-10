// Juego de vocabulario (Entrenar, Kiorugui, Memoria y Tarjetas). Se carga solo en /vocabulario.
// montarJuego arma el juego dentro de `raiz` y devuelve la función que lo desmonta.
// Portado del juego original sin cambiar la lógica: los estilos van por clases (la CSP del
// sitio no permite estilos escritos en el HTML) y las clases que chocan con las del sitio
// llevan una "v" adelante (vbtn, vcard, vchip, vstat, vtoast, vhp).
/* eslint-disable */
// Tipografía de los títulos del juego, solo la parte latina (las palabras del apunte están en letras
// latinas): la versión con coreano pesa 160 KB y las pocas sílabas coreanas usan la del sistema
import '@fontsource/black-han-sans/latin-400.css'
import { BELTS, CATS, T, norm } from './datos'

const MARCADO = `
<div class="vtop">
  <button class="brand" id="homeBtn" aria-label="Volver al inicio del juego"><b>태권도</b> Traducciones</button>
  <button class="vbtn" id="backBtn" hidden>← Volver al inicio</button>
  <div class="beltbox" id="beltbox"></div>
</div>

<div class="vista" id="s-home">
  <div class="arena" id="homeArena"></div>
  <div class="band">
    <h2>Elegí cómo entrenar</h2>
    <div class="modes">
      <button class="mode" data-go="quiz"><span class="ic ic-azul">훈련</span><div><strong>Entrenar</strong><span>10 preguntas con opciones o escribiendo</span></div></button>
      <button class="mode" data-go="combat"><span class="ic ic-rojo">겨루기</span><div><strong>Kiorugui</strong><span>Combate de 60 segundos: cada acierto es una patada</span></div></button>
      <button class="mode" data-go="mem"><span class="ic ic-negro">기억</span><div><strong>Memoria</strong><span>Uní cada palabra coreana con su traducción</span></div></button>
      <button class="mode" data-go="cards"><span class="ic ic-verde">카드</span><div><strong>Tarjetas</strong><span>Repasá a tu ritmo, sin puntaje</span></div></button>
    </div>
    <h2>Temas</h2>
    <div class="chips" id="chips"></div>
    <div class="row mt"><button class="vbtn" id="allCats">Todos</button><button class="vbtn" id="noCats">Ninguno</button></div>
    <h2>Preguntas de Entrenar</h2>
    <div class="seg" id="dirs"></div>
    <p class="hint">Atajos: teclas 1 a 4 para responder, Enter para seguir.</p>
  </div>
</div>

<div class="vista" id="s-quiz" hidden>
  <div class="band angosta">
    <div class="gamehead"><span class="vstat">Pregunta <b id="qN">1</b> de 10</span><span class="vstat">Racha <b id="qStreak">0</b></span><span class="vstat">Aciertos <b id="qScore">0</b></span></div>
    <div class="prog"><i id="qProg"></i></div>
    <div class="vcard" id="qCard"></div>
  </div>
</div>

<div class="vista" id="s-combat" hidden>
  <div class="band media pb">
    <div class="vhp">
      <div><div class="lab"><span>Vos (chong)</span><span id="meHp">100</span></div><div class="b me"><i id="meBar"></i></div></div>
      <div class="timer" id="timer">60</div>
      <div><div class="lab"><span>Rival (hong)</span><span id="opHp">100</span></div><div class="b op"><i id="opBar"></i></div></div>
    </div>
  </div>
  <div class="arena" id="combatArena"></div>
  <div class="band angosta">
    <div class="vcard" id="cCard"></div>
  </div>
</div>

<div class="vista" id="s-mem" hidden>
  <div class="band media">
    <div class="gamehead"><h2 class="sin-margen">Memoria</h2><span class="vstat">Movimientos <b id="mMoves">0</b></span><span class="vstat">Pares <b id="mPairs">0</b> de 6</span></div>
    <div class="mem" id="memGrid"></div>
  </div>
</div>

<div class="vista" id="s-cards" hidden>
  <div class="band chica">
    <div class="gamehead"><h2 class="sin-margen">Tarjetas</h2><span class="vstat">Te faltan <b id="fLeft">0</b></span><span class="vstat">Ya sabés <b id="fKnown">0</b></span></div>
    <div class="mazo" id="mazo"><div class="mov" id="fMov"><button class="carta" id="flash"><span class="cara frente" id="fFrente" aria-live="polite"></span><span class="cara dorso" id="fDorso" aria-live="polite"></span></button></div></div>
    <div class="row centro mt"><button class="vbtn" id="fAgain">Repasar de nuevo</button><button class="vbtn blue" id="fFlip">Dar vuelta</button><button class="vbtn pri" id="fKnow">La sé</button></div>
    <p class="hint centro">Espacio da vuelta la tarjeta, flecha derecha = la sé, flecha izquierda = repasar.</p>
  </div>
</div>

<div class="vista" id="s-res" hidden>
  <div class="band res" id="resBox"></div>
</div>
<div class="vtoast" id="toast" role="status"></div>
`

export function montarJuego(raiz) {
  raiz.innerHTML = MARCADO

  // Temporizadores, teclado y sonido: se limpian al salir de la página
  const pendientes = new Set()
  const later = (f, ms) => { const id = setTimeout(() => { pendientes.delete(id); f() }, ms); pendientes.add(id); return id }
  let timerId, tt, AC = null

  const KEY = 'tkd-traducciones-v1'
  let S = { xp: 0, miss: {}, cats: Object.keys(CATS), dir: 'mix', bestCombat: 0, bestMem: 0 }
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')) } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) {} }
  const $ = (id) => document.getElementById(id)
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a }
  const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length] }

  /* sonido */
  function tone(f, d = .12, type = 'sine', v = .15) { try { AC = AC || new AudioContext(); const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, AC.currentTime); g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + d); o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + d) } catch (e) {} }
  const sOk = () => { tone(660, .1); later(() => tone(990, .14), 80) }
  const sBad = () => tone(160, .25, 'square', .08)
  const sHit = () => tone(90, .18, 'triangle', .3)

  /* cinturón del juego */
  const beltOf = (xp) => { let i = 0; BELTS.forEach((b, k) => { if (xp >= b[1]) i = k }); return i }
  function renderBelt() {
    const i = beltOf(S.xp), b = BELTS[i], n = BELTS[i + 1]
    const pct = n ? Math.round((S.xp - b[1]) / (n[1] - b[1]) * 100) : 100
    $('beltbox').innerHTML = `<svg width="44" height="22" viewBox="0 0 44 22" aria-hidden="true"><rect x="0" y="7" width="44" height="8" rx="2" fill="${b[2]}" stroke="#0005"/><path d="M18 4h8l-2 14h-4z" fill="${b[2]}" stroke="#0005"/><path d="M20 15l-4 7M24 15l4 7" stroke="${b[2]}" stroke-width="4"/></svg><div><strong>Cinturón ${b[0].toLowerCase()}</strong><div class="bar" title="${S.xp} puntos"><i></i></div></div><span class="vstat">${n ? `${S.xp}/${n[1]}` : S.xp + ' pts'}</span>`
    $('beltbox').querySelector('.bar i').style.width = pct + '%'
    raiz.style.setProperty('--belt', b[2])
  }
  function addXp(n) { const before = beltOf(S.xp); S.xp += n; save(); renderBelt(); const after = beltOf(S.xp); if (after > before) toast(`¡Subiste a cinturón ${BELTS[after][0].toLowerCase()}!`) }
  function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = later(() => t.classList.remove('on'), 2600) }

  /* arena y luchadores */
  function fighter(x, hogu, flip, id) {
    return `<g transform="translate(${x},60) scale(${flip},1)"><g id="${id}"><g class="idle"><g class="kick">
<ellipse cx="0" cy="151" rx="38" ry="7" fill="#0005"/>
<path d="M-6 90 L-14 118 L-24 144" stroke="#b9c3d2" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M-6 90 L-14 118 L-24 144" stroke="#e9edf3" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M-32 146 Q-26 140 -18 142 L-14 148 L-32 149Z" fill="#e9edf3" stroke="#b9c3d2" stroke-width="1.5"/>
<path d="M-12 46 L2 68 L18 60" stroke="#b9c3d2" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M-12 46 L2 68 L18 60" stroke="#e9edf3" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<rect x="15" y="54" width="10" height="10" rx="3.5" fill="#e8b994" stroke="#b9876a" stroke-width="1.2"/>
<g class="leg2"><path d="M5 90 L12 118 L20 144" stroke="#c9d1dd" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M5 90 L12 118 L20 144" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M12 141 Q24 138 33 145 Q34 149 28 150 L13 150Z" fill="#fff" stroke="#c9d1dd" stroke-width="1.5"/>
<rect x="12" y="141" width="12" height="4" rx="2" fill="${hogu}"/></g>
<path d="M-19 41 Q0 33 19 41 L17 92 L-17 92Z" fill="#fff" stroke="#c9d1dd" stroke-width="1.5"/>
<path d="M-9 37 L1 50 L10 37" stroke="#1a1a1a" stroke-width="4" fill="none" stroke-linejoin="round"/>
<path d="M-15 49 Q0 44 15 49 L14 80 Q0 86 -14 80Z" fill="${hogu}" stroke="#0003" stroke-width="1.5"/>
<path d="M-11 51 Q0 47 11 51 L10 60 Q0 57 -10 60Z" fill="#fff3"/>
<circle cx="0" cy="68" r="6.5" fill="#fff" opacity=".9"/><path d="M-6.5 68 A3.25 3.25 0 0 1 0 68 A3.25 3.25 0 0 0 6.5 68" fill="none" stroke="${hogu}" stroke-width="2"/>
<rect class="cinto" x="-18" y="84" width="36" height="7" rx="2" stroke="#0005"/>
<rect class="cinto" x="3" y="83" width="7" height="9" rx="2" stroke="#0005"/>
<path class="cinto-lazo" d="M5 91 L2 102 M8 91 L12 101" stroke-width="4" stroke-linecap="round"/>
<g class="arm1"><path d="M12 46 L24 66 L34 48" stroke="#c9d1dd" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M12 46 L24 66 L34 48" stroke="#fff" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<rect x="29.5" y="39.5" width="11" height="11" rx="4" fill="#f1c9a5" stroke="#b9876a" stroke-width="1.2"/><path d="M33 41.5 V48.5 M36.5 41.5 V48.5" stroke="#c99a7c" stroke-width="1"/></g>
<rect x="-5" y="30" width="10" height="8" fill="#e8b994"/>
<circle cx="0" cy="18" r="17" fill="${hogu}" stroke="#0004" stroke-width="1.5"/>
<path d="M-12 8 Q0 -2 12 6" stroke="#fff5" stroke-width="3" fill="none" stroke-linecap="round"/>
<ellipse cx="7" cy="20" rx="9.5" ry="11.5" fill="#f1c9a5"/>
<path d="M4 12 Q9 10 14 12" stroke="#3a2a20" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<ellipse cx="11" cy="17" rx="1.7" ry="2.2" fill="#222"/>
<path d="M9 26 Q12 27.5 14 26" stroke="#9a5b45" stroke-width="1.5" fill="none" stroke-linecap="round"/>
<circle cx="-4" cy="20" r="6.5" fill="${hogu}" stroke="#0005" stroke-width="1.5"/><circle cx="-4" cy="20" r="3" fill="#0002"/>
<path d="M-6 33 Q4 38 15 30" stroke="${hogu}" stroke-width="4" fill="none" stroke-linecap="round"/>
</g></g></g></g>`
  }
  function arena(el) {
    el.innerHTML = `<svg viewBox="0 0 600 260" role="img" aria-label="Dos luchadores de taekwondo en el tatami octogonal">
<defs><linearGradient id="${el.id}-mat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e6fd0"/><stop offset="1" stop-color="#14489c"/></linearGradient></defs>
<rect width="600" height="260" fill="#cd2e3a"/><rect width="600" height="90" fill="#b8222e"/>
${Array.from({ length: 12 }, (_, i) => `<line x1="${i * 50 + 25}" y1="90" x2="${(i * 50 + 25 - 300) * 1.6 + 300}" y2="260" stroke="#0001"/>`).join('')}
<polygon points="190,120 410,120 520,160 520,200 410,240 190,240 80,200 80,160" fill="url(#${el.id}-mat)" stroke="#fff" stroke-width="4"/>
<polygon points="190,120 410,120 520,160 300,165 80,160" fill="#ffffff14"/>
${fighter(220, '#0047a0', 1, el.id + '-me')}${fighter(380, '#cd2e3a', -1, el.id + '-op')}
<text class="kihap" id="${el.id}-k" x="300" y="70" text-anchor="middle">¡KIHAP!</text>
</svg>`
  }
  function anim(base, who, hitWho) {
    const k = document.querySelector(`#${base}-${who} .kick`), h = $(`${base}-${hitWho}`); if (!k) return
    k.classList.add('go'); later(() => k.classList.remove('go'), 260)
    later(() => { h.classList.remove('shake'); void h.getBBox(); h.classList.add('shake') }, 120)
    if (who === 'me') { const t = $(base + '-k'); t.classList.remove('on'); void t.getBBox(); t.classList.add('on') }
  }

  /* temas */
  function pool() { let p = T.filter((t) => S.cats.includes(t.c)); if (p.length < 6) { p = T; toast('Elegí más temas: uso todo el vocabulario') } return p }
  function renderChips() { $('chips').innerHTML = Object.entries(CATS).map(([k, v]) => `<button class="vchip" data-c="${k}" aria-pressed="${S.cats.includes(k)}">${v}<small>${T.filter((t) => t.c === k).length}</small></button>`).join('') }
  const DIRS = [['mix', 'Mezclado'], ['ko', 'Coreano → castellano'], ['es', 'Castellano → coreano'], ['write', 'Escribir en coreano']]
  function renderDirs() { $('dirs').innerHTML = DIRS.map(([k, v]) => `<button class="vchip" data-d="${k}" aria-pressed="${S.dir === k}">${v}</button>`).join('') }

  /* preguntas */
  let recent = []
  function pick(p) {
    const w = p.map((t) => recent.includes(t.id) ? 0 : 1 + (S.miss[t.id] || 0) * 2); let r = Math.random() * w.reduce((a, b) => a + b, 0)
    const t = p.find((x, i) => (r -= w[i]) < 0) || p[0]; recent = [t.id, ...recent].slice(0, Math.min(4, p.length - 1)); return t
  }
  function distract(t, n) {
    const used = new Set([norm(t.es)]), usedK = new Set([norm(t.ko)]), out = []
    for (const src of [shuf(T.filter((x) => x.c === t.c)), shuf(pool()), shuf(T)]) for (const x of src) { if (out.length >= n) break; if (used.has(norm(x.es)) || usedK.has(norm(x.ko))) continue; used.add(norm(x.es)); usedK.add(norm(x.ko)); out.push(x) }
    return out
  }
  function makeQ(dir) { const t = pick(pool()); const d = dir === 'mix' ? (Math.random() < .5 ? 'ko' : 'es') : dir; if (d === 'write') return { t, d }; return { t, d, opts: shuf([t, ...distract(t, 3)]) } }
  function qHTML(q) {
    const showT = q.d === 'ko' ? q.t.ko : q.t.es
    const ask = q.d === 'ko' ? '¿Qué significa?' : q.d === 'es' ? '¿Cómo se dice en coreano?' : 'Escribí en coreano'
    const body = q.d === 'write' ? `<form class="write" id="wf"><input id="wi" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Tu respuesta"><button class="vbtn pri">Responder</button></form>`
      : `<div class="opts">${q.opts.map((o, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd>${esc(q.d === 'ko' ? o.es : o.ko)}</button>`).join('')}</div>`
    return `<p class="ask">${ask}</p><div class="term ${q.d === 'ko' ? '' : 'es'}">${esc(showT)}</div><span class="cat">${CATS[q.t.c]}</span>${body}<div class="fb" id="fb" aria-live="polite"></div>`
  }
  function checkWrite(q, v) { const a = norm(v); if (!a) return null; const ok = q.t.ko.split('/').map(norm); if (ok.includes(a) || norm(q.t.ko) === a) return 'ok'; if (ok.some((o) => o.length > 3 && lev(o, a) === 1)) return 'near'; return 'bad' }
  function mark(card, q, i) { card.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (q.opts[k] === q.t) b.classList.add('ok'); else if (k === i) b.classList.add('bad') }) }
  const pair = (t) => `${t.ko} = ${t.es.toLowerCase()}`

  /* ENTRENAR */
  let Q, CUR
  function startQuiz() { Q = { n: 0, score: 0, streak: 0, best: 0, mist: [] }; show('quiz'); nextQ() }
  function nextQ() {
    if (Q.n >= 10) return results('quiz'); Q.n++; CUR = makeQ(S.dir); Q.done = false
    $('qN').textContent = Q.n; $('qProg').style.width = (Q.n - 1) * 10 + '%'; $('qCard').innerHTML = qHTML(CUR)
    const wi = $('wi'); if (wi) wi.focus()
  }
  function quizAnswer(good, i, near) {
    if (Q.done) return; Q.done = true; const fb = $('fb'), t = CUR.t
    if (CUR.opts) mark($('qCard'), CUR, i)
    if (good) { Q.score++; Q.streak++; Q.best = Math.max(Q.best, Q.streak); addXp(1); sOk(); S.miss[t.id] = Math.max(0, (S.miss[t.id] || 0) - 1); fb.className = 'fb ok'; fb.textContent = near ? `¡Casi perfecto! Se escribe ${t.ko}` : Q.streak >= 3 ? `¡Bien! Racha de ${Q.streak}` : '¡Correcto!' }
    else { Q.streak = 0; sBad(); S.miss[t.id] = (S.miss[t.id] || 0) + 1; Q.mist.push(t); fb.className = 'fb bad'; fb.textContent = `Era: ${pair(t)}` }
    save(); $('qScore').textContent = Q.score; $('qStreak').textContent = Q.streak; $('qProg').style.width = Q.n * 10 + '%'
    fb.insertAdjacentHTML('beforeend', ` <button class="vbtn blue sig" id="nextBtn">${Q.n >= 10 ? 'Ver resultado' : 'Siguiente'}</button>`); $('nextBtn').focus()
  }
  $('qCard').addEventListener('click', (e) => { const b = e.target.closest('.opt'); if (b && !Q.done) quizAnswer(CUR.opts[+b.dataset.i] === CUR.t, +b.dataset.i); if (e.target.id === 'nextBtn') nextQ() })
  $('qCard').addEventListener('submit', (e) => { e.preventDefault(); if (Q.done) return; const r = checkWrite(CUR, $('wi').value); if (!r) return; $('wi').disabled = true; quizAnswer(r !== 'bad', -1, r === 'near') })

  /* COMBATE */
  let C, CQ
  function startCombat() {
    C = { me: 100, op: 100, t: 60, score: 0, streak: 0, mist: [], lock: false, over: false }; show('combat'); arena($('combatArena')); hpUI(); nextC()
    clearInterval(timerId); timerId = setInterval(() => { if (C.over) return; C.t -= .1; $('timer').textContent = Math.ceil(Math.max(0, C.t)); $('timer').classList.toggle('low', C.t < 10); if (C.t <= 0) endCombat() }, 100)
  }
  function hpUI() { $('meHp').textContent = C.me; $('opHp').textContent = C.op; $('meBar').style.width = C.me + '%'; $('opBar').style.width = C.op + '%' }
  function nextC() { CQ = makeQ('mix'); C.lock = false; $('cCard').innerHTML = qHTML(CQ) }
  $('cCard').addEventListener('click', (e) => {
    const b = e.target.closest('.opt'); if (!b || C.lock || C.over) return; C.lock = true; const i = +b.dataset.i, good = CQ.opts[i] === CQ.t, fb = $('fb'); mark($('cCard'), CQ, i)
    if (good) { C.score++; C.streak++; addXp(1); const dmg = Math.min(20, 8 + C.streak * 2); C.op = Math.max(0, C.op - dmg); anim('combatArena', 'me', 'op'); sHit(); fb.className = 'fb ok'; fb.textContent = C.streak >= 3 ? `¡Combo x${C.streak}! −${dmg}` : `¡Punto! −${dmg}`; S.miss[CQ.t.id] = Math.max(0, (S.miss[CQ.t.id] || 0) - 1) }
    else { C.streak = 0; C.me = Math.max(0, C.me - 15); C.mist.push(CQ.t); S.miss[CQ.t.id] = (S.miss[CQ.t.id] || 0) + 1; anim('combatArena', 'op', 'me'); sBad(); fb.className = 'fb bad'; fb.textContent = `Era: ${pair(CQ.t)}` }
    save(); hpUI(); if (C.op <= 0 || C.me <= 0) return later(endCombat, 500); later(nextC, good ? 550 : 1400)
  })
  function endCombat() { if (C.over) return; C.over = true; clearInterval(timerId); S.bestCombat = Math.max(S.bestCombat || 0, C.score); save(); results('combat') }

  /* MEMORIA */
  let M
  function startMem() {
    const sel = [], es = new Set(), ko = new Set(); for (const t of shuf(pool())) { if (sel.length >= 6) break; if (es.has(norm(t.es)) || ko.has(norm(t.ko))) continue; es.add(norm(t.es)); ko.add(norm(t.ko)); sel.push(t) }
    M = { tiles: shuf(sel.flatMap((t) => [{ t, k: 'ko' }, { t, k: 'es' }])), open: [], moves: 0, pairs: 0, busy: false }; show('mem'); renderMem()
  }
  function renderMem() {
    $('mMoves').textContent = M.moves; $('mPairs').textContent = M.pairs
    $('memGrid').innerHTML = M.tiles.map((x, i) => { const up = x.done || M.open.includes(i); return `<button class="tile ${x.k} ${up ? 'up' : ''} ${x.done ? 'done' : ''}" data-i="${i}" aria-label="${up ? esc(x.t[x.k]) : 'Carta tapada'}">${up ? esc(x.t[x.k]) : '<span class="back">태</span>'}</button>` }).join('')
  }
  $('memGrid').addEventListener('click', (e) => {
    const b = e.target.closest('.tile'); if (!b || M.busy) return; const i = +b.dataset.i; if (M.tiles[i].done || M.open.includes(i)) return
    M.open.push(i); if (M.open.length === 2) {
      M.moves++; const [a, c] = M.open.map((k) => M.tiles[k])
      if (a.t === c.t) { a.done = c.done = true; M.open = []; M.pairs++; sOk(); if (M.pairs === 6) { addXp(3); S.bestMem = S.bestMem ? Math.min(S.bestMem, M.moves) : M.moves; save(); later(() => results('mem'), 700) } }
      else { M.busy = true; later(() => { M.open = []; M.busy = false; renderMem() }, 950) }
    }
    renderMem()
  })

  /* TARJETAS */
  let F
  function startCards() { F = { deck: shuf(pool()), known: 0, flip: false, busy: false }; show('cards'); renderCard() }
  // Sin animación: para cambiar de tarjeta sin que se la vea girar de vuelta
  function sinAnim(el, f) { el.classList.add('quieta'); f(); void el.offsetWidth; el.classList.remove('quieta') }
  // La cara de atrás no se lee mientras no está a la vista
  function caras() { $('fFrente').toggleAttribute('aria-hidden', F.flip); $('fDorso').toggleAttribute('aria-hidden', !F.flip) }
  function renderCard() {
    $('fLeft').textContent = F.deck.length; $('fKnown').textContent = F.known; const t = F.deck[0]
    $('mazo').classList.toggle('ultima', F.deck.length <= 1)
    const carta = $('flash')
    sinAnim(carta, () => carta.classList.remove('girada')); caras()
    if (!t) { $('fFrente').innerHTML = '<span class="cat">Tarjetas</span><span class="term">¡Listo!</span><span class="ask">Repasaste todas las tarjetas de estos temas.</span>'; $('fDorso').innerHTML = ''; return }
    $('fFrente').innerHTML = `<span class="cat">${CATS[t.c]}</span><span class="term">${esc(t.ko)}</span><span class="ask">Tocá para dar vuelta</span>`
    $('fDorso').innerHTML = `<span class="cat">${CATS[t.c]}</span><span class="ko">${esc(t.ko)}</span><span class="term es">${esc(t.es)}</span>`
  }
  const flip = () => {
    if (!F.deck.length || F.busy) return
    F.flip = !F.flip; $('flash').classList.toggle('girada', F.flip); caras()
  }
  // La tarjeta sale hacia un costado y la siguiente sube desde el mazo
  function pasar(lado, cambiar) {
    if (!F.deck.length || F.busy) return
    F.busy = true; const mov = $('fMov')
    mov.classList.add(lado)
    later(() => {
      cambiar(); F.flip = false
      sinAnim(mov, () => mov.classList.remove(lado)); renderCard()
      mov.classList.add('entra'); later(() => { mov.classList.remove('entra'); F.busy = false }, 260)
    }, 280)
  }
  const know = () => pasar('sale-der', () => { F.deck.shift(); F.known++ })
  const again = () => pasar('sale-izq', () => { const t = F.deck.shift(); F.deck.splice(Math.min(3, F.deck.length), 0, t) })
  $('flash').onclick = flip; $('fFlip').onclick = flip; $('fKnow').onclick = know; $('fAgain').onclick = again

  /* resultados */
  function results(kind) {
    let h = ''
    if (kind === 'quiz') { const s = Q.score; h = `<h2 class="res-tit">${s === 10 ? '¡Perfecto, sabon nim!' : s >= 7 ? '¡Muy bien!' : s >= 4 ? 'Vas mejorando' : 'A seguir practicando'}</h2><div class="big">${s}/10</div><p class="hint">Mejor racha: ${Q.best}</p>${missList(Q.mist)}` }
    if (kind === 'combat') { const w = C.op <= 0, l = C.me <= 0; h = `<h2 class="res-tit">${w ? '¡Sun! Ganaste el combate' : l ? 'Perdiste este round' : '¡Shigan! Se terminó el tiempo'}</h2><div class="big">${C.score}</div><p class="hint">aciertos · récord: ${S.bestCombat}</p>${missList(C.mist)}` }
    if (kind === 'mem') h = `<h2 class="res-tit">¡Todos los pares!</h2><div class="big">${M.moves}</div><p class="hint">movimientos · tu mejor marca: ${S.bestMem}</p>`
    $('resBox').innerHTML = h + '<div class="row centro mt"><button class="vbtn pri" id="again">Jugar otra vez</button><button class="vbtn" id="toHome">Inicio</button></div>'
    $('again').onclick = () => ({ quiz: startQuiz, combat: startCombat, mem: startMem })[kind](); $('toHome').onclick = () => show('home'); show('res'); $('again').focus()
  }
  function missList(m) { const u = [...new Set(m)]; return u.length ? `<h2>Para repasar</h2><ul class="miss">${u.map((t) => `<li><b>${esc(t.ko)}</b><span>${esc(t.es)}</span></li>`).join('')}</ul>` : '' }

  /* navegación entre pantallas del juego */
  function show(n) {
    if (n !== 'combat') { clearInterval(timerId); if (C) C.over = true }
    for (const s of raiz.querySelectorAll('.vista')) s.hidden = s.id !== 's-' + n
    $('backBtn').hidden = n === 'home'
    // Que el juego quede a la vista, debajo del header fijo del sitio
    const arriba = raiz.getBoundingClientRect().top + window.scrollY - 84
    if (Math.abs(window.scrollY - arriba) > 4 && n !== 'home') window.scrollTo(0, arriba)
  }
  raiz.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => ({ quiz: startQuiz, combat: startCombat, mem: startMem, cards: startCards })[b.dataset.go]()))
  $('homeBtn').onclick = $('backBtn').onclick = () => show('home')
  $('chips').onclick = (e) => { const b = e.target.closest('.vchip'); if (!b) return; const c = b.dataset.c; S.cats = S.cats.includes(c) ? S.cats.filter((x) => x !== c) : [...S.cats, c]; save(); renderChips() }
  $('allCats').onclick = () => { S.cats = Object.keys(CATS); save(); renderChips() }
  $('noCats').onclick = () => { S.cats = []; save(); renderChips() }
  $('dirs').onclick = (e) => { const b = e.target.closest('.vchip'); if (!b) return; S.dir = b.dataset.d; save(); renderDirs() }
  function teclas(e) {
    if (e.target.tagName === 'INPUT') return
    const vis = (n) => !$('s-' + n).hidden
    if ((vis('quiz') || vis('combat')) && /^[1-4]$/.test(e.key)) { const card = vis('quiz') ? $('qCard') : $('cCard'); const b = card.querySelectorAll('.opt')[e.key - 1]; if (b && !b.disabled) b.click() }
    if (vis('cards')) { if (e.key === ' ') { e.preventDefault(); flip() } if (e.key === 'ArrowRight') know(); if (e.key === 'ArrowLeft') again() }
  }
  document.addEventListener('keydown', teclas)

  renderBelt(); renderChips(); renderDirs(); arena($('homeArena'))

  return function desmontar() {
    clearInterval(timerId)
    clearTimeout(tt)
    pendientes.forEach(clearTimeout)
    document.removeEventListener('keydown', teclas)
    if (AC) AC.close().catch(() => {})
    raiz.innerHTML = ''
  }
}
