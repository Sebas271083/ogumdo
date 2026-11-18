// Visor 3D de los poomsae. Se carga solo al entrar a una forma (three.js es pesado).
// montarVisor busca sus elementos por id en la página y devuelve la función que lo desmonta.
/* eslint-disable */
import { DIBUJOS, FORMS, pasosDeForma } from './formas'

export function montarVisor(THREE, fid) {
  var raf = 0, quitar = [];
  function escuchar(tipo, fn) { window.addEventListener(tipo, fn); quitar.push(function () { window.removeEventListener(tipo, fn); }); }

  var T = THREE;
  var PASOS = pasosDeForma(fid);
  var stage = document.getElementById('stage');
  var scene = new T.Scene();
  var cam = new T.PerspectiveCamera(40, 1, 0.1, 60);
  var rn = new T.WebGLRenderer({ antialias: true, alpha: true });
  rn.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  stage.insertBefore(rn.domElement, stage.firstChild);
  function resize() {
    var w = stage.clientWidth, h = stage.clientHeight;
    rn.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  resize(); escuchar('resize', resize);

  scene.add(new T.HemisphereLight(0xffffff, 0x8899aa, 0.78));
  var sun = new T.DirectionalLight(0xffffff, 0.62); sun.position.set(2.5, 4, 3); scene.add(sun);

  var mW = new T.MeshLambertMaterial({ color: 0xf6f5f0 });
  var mS = new T.MeshLambertMaterial({ color: 0xe2b08c });
  var mB = new T.MeshLambertMaterial({ color: 0x1c1c1c });
  var cg = new T.CylinderGeometry(1, 1, 1, 16), sg = new T.SphereGeometry(1, 20, 14);
  var UP = new T.Vector3(0, 1, 0), tmp = new T.Vector3();
  function V(x, y, z) { return new T.Vector3(x, y, z); }

  function cyl(r, m) { var o = new T.Mesh(cg, m); o.userData.r = r; scene.add(o); return o; }
  function sph(r, m, parent) { var o = new T.Mesh(sg, m); o.scale.setScalar(r); (parent || scene).add(o); return o; }
  function put(o, a, b) {
    tmp.subVectors(b, a); var l = tmp.length();
    o.position.addVectors(a, b).multiplyScalar(0.5);
    o.quaternion.setFromUnitVectors(UP, tmp.normalize());
    o.scale.set(o.userData.r, l, o.userData.r);
  }

  // ---------- Figura ----------
  var body = new T.Group(); scene.add(body);
  var torso = new T.Mesh(new T.CylinderGeometry(0.17, 0.15, 0.5, 20), mW);
  torso.scale.set(0.72, 1, 1.18); torso.position.y = 0.27; body.add(torso);
  var belt = new T.Mesh(new T.CylinderGeometry(0.158, 0.158, 0.055, 20), mB);
  belt.scale.set(0.74, 1, 1.2); belt.position.y = 0.07; body.add(belt);
  var knot = new T.Mesh(new T.BoxGeometry(0.03, 0.16, 0.04), mB); knot.position.set(0.12, 0, 0); body.add(knot);
  var hipb = sph(1, mW, body); hipb.scale.set(0.11, 0.12, 0.175);
  var collar = new T.Mesh(new T.CylinderGeometry(0.06, 0.09, 0.05, 16), mB); collar.position.y = 0.52; body.add(collar);
  var neck = new T.Mesh(new T.CylinderGeometry(0.045, 0.045, 0.14, 12), mS); neck.position.y = 0.57; body.add(neck);
  var headG = new T.Group(); body.add(headG); // gira para mirar hacia el costado
  var head = sph(0.115, mS, headG); head.position.set(0.015, 0.74, 0);
  var hair = new T.Mesh(new T.SphereGeometry(0.121, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), mB);
  hair.position.set(-0.008, 0.75, 0); hair.rotation.z = 0.25; headG.add(hair);
  var eyeL = sph(0.013, mB, headG); eyeL.position.set(0.118, 0.75, -0.042);
  var eyeR = sph(0.013, mB, headG); eyeR.position.set(0.118, 0.75, 0.042);

  function side() {
    var s = { ua: cyl(0.055, mW), fa: cyl(0.048, mW), th: cyl(0.078, mW), sh: cyl(0.062, mW),
      sj: sph(0.065, mW), ej: sph(0.052, mW), kj: sph(0.07, mW),
      fist: new T.Mesh(new T.BoxGeometry(0.075, 0.095, 0.09), mS),
      foot: new T.Mesh(new T.BoxGeometry(0.23, 0.07, 0.095), mS),
      blade: new T.Mesh(new T.BoxGeometry(0.024, 0.19, 0.08), mS),
      fistP: new T.Vector3(), kneeP: new T.Vector3(), footP: new T.Vector3() };
    scene.add(s.foot); scene.add(s.fist); scene.add(s.blade); s.blade.visible = false; return s;
  }
  var L = side(), R = side();

  // ---------- Técnicas de manos (coordenadas locales: x adelante, y arriba, z derecha) ----------
  function mz(v) { return V(v.x, v.y, -v.z); }
  function mirror(s) {
    var o = { lh: mz(s.rh), rh: mz(s.lh), le: mz(s.re), re: mz(s.le) };
    if (s.ch) o.ch = mirror(s.ch);
    if (s.mid) o.mid = s.mid.map(mirror);
    return o;
  }
  var HIPR = V(0, 0.1, 0.21), HIPRE = V(-1, -0.2, 0.3);
  var junbi = { lh: V(0.22, 0.05, -0.07), rh: V(0.22, 0.05, 0.07), le: V(-0.2, -0.5, -1), re: V(-0.2, -0.5, 1) };
  function lowL(y) { // 아래막기 con el brazo izquierdo
    return { lh: V(0.4, -0.14, -0.19), le: V(-0.3, -0.2, -1), rh: HIPR, re: HIPRE,
      ch: { lh: V(0.1, 0.47, 0.12), le: V(1, -0.4, -0.3), rh: V(0.32, 0.1, 0.02), re: V(0, -1, 0.5) } };
  }
  var punchL = mirror({ rh: V(0.66, 0.38, 0.06), re: V(0, -1, 0.3), lh: V(0, 0.1, -0.21), le: V(-1, -0.2, -0.3),
    ch: { rh: HIPR, re: HIPRE, lh: V(0.42, 0.3, -0.05), le: V(0, -1, -0.3) } });
  var hpunchL = mirror({ rh: V(0.6, 0.74, 0.04), re: V(0, -1, 0.3), lh: V(0, 0.1, -0.21), le: V(-1, -0.2, -0.3),
    ch: { rh: HIPR, re: HIPRE, lh: V(0.42, 0.5, -0.05), le: V(0, -1, -0.3) } });
  var inL = { lh: V(0.33, 0.42, -0.03), le: V(0.3, -1, -0.5), rh: HIPR, re: HIPRE,      // 몸통안막기
    ch: { lh: V(-0.05, 0.5, -0.42), le: V(-0.3, -1, -0.5), rh: V(0.38, 0.32, 0.0), re: V(0, -1, 0.4) } };
  var highL = { lh: V(0.26, 0.82, 0.0), le: V(0, -0.3, -1), rh: HIPR, re: HIPRE,   // 얼굴막기
    ch: { lh: V(0.2, 0.12, 0.12), le: V(0.3, -1, 0), rh: V(0.32, 0.62, 0.08), re: V(0, -1, 0.3) } };
  function bare(h) { return { lh: h.lh, rh: h.rh, le: h.le, re: h.re }; }
  var HIPL = mz(HIPR), HIPLE = mz(HIPRE);
  // 손날목치기 (golpe de mano de cuchillo al cuello hacia adentro), brazo izquierdo
  var kstrikeL = { lh: V(0.45, 0.58, -0.02), le: V(0, -0.4, -1), rh: HIPR, re: HIPRE,
    ch: { lh: V(-0.06, 0.62, -0.36), le: V(-0.4, -0.6, -1), rh: V(0.36, 0.25, 0.0), re: V(0, -1, 0.4) } };
  // 한손날 몸통바깥막기 (bloqueo hacia afuera con mano de cuchillo), brazo izquierdo
  var kblockL = { lh: V(0.55, 0.5, -0.2), le: V(0, -1, -0.5), rh: HIPR, re: HIPRE,
    ch: { lh: V(0.12, 0.48, 0.16), le: V(0.2, -1, 0.3), rh: V(0.36, 0.2, 0.02), re: V(0, -1, 0.4) } };
  // 몸통두번지르기: primero el brazo indicado y después el otro
  function dpunch(a) {
    var first = a === 'l' ? punchL : mirror(punchL), second = a === 'l' ? mirror(punchL) : punchL;
    var o = bare(second);
    o.ch = { lh: HIPL, rh: HIPR, le: HIPLE, re: HIPRE };
    o.mid = [bare(first)];
    return o;
  }
  // 아래막기 + 몸통바로지르기 con el otro puño
  function lowpunch(a, st) {
    var lo = hands('low', a, st), pu = a === 'l' ? mirror(punchL) : punchL;
    var o = bare(pu);
    o.ch = lo.ch; o.mid = [bare(lo)];
    return o;
  }
  // 손날몸통막기 (bloqueo de guardia con ambas manos de cuchillo), mano izquierda adelante
  var kguardL = { lh: V(0.5, 0.5, -0.18), le: V(0, -1, -0.5), rh: V(0.24, 0.32, -0.02), re: V(0, -1, 0.7),
    ch: { lh: V(0.05, 0.45, 0.28), le: V(0, -1, 0.2), rh: V(-0.12, 0.45, 0.36), re: V(0, -1, 0.6) } };
  // 편손끝세워찌르기 con la mano derecha, la izquierda presiona abajo y queda bajo el codo
  var spearL = mirror({ rh: V(0.68, 0.42, 0.02), re: V(0, -1, 0.3), lh: V(0.3, 0.3, -0.01), le: V(0.2, -1, -1),
    ch: { lh: V(0.38, 0.22, 0.0), le: V(0, -1, -0.6), rh: HIPR, re: HIPRE } });
  // 제비품목치기: izquierda bloquea arriba, derecha golpea al cuello
  var jebiL = { lh: V(0.26, 0.82, 0.0), le: V(0, -0.3, -1), rh: mz(kstrikeL.lh), re: mz(kstrikeL.le),
    ch: { lh: V(0.15, 0.15, 0.12), le: V(0.3, -1, 0), rh: mz(kstrikeL.ch.lh), re: mz(kstrikeL.ch.le) } };
  // 등주먹앞치기 con el puño derecho
  var backfistL = mirror({ rh: V(0.48, 0.66, 0.06), re: V(0, -1, 0.4), lh: HIPL, le: HIPLE,
    ch: { rh: V(0.12, 0.42, -0.12), re: V(0, -1, 0.6), lh: V(0.35, 0.3, -0.05), le: V(0, -1, -0.3) } });
  // 메주먹내려치기 hacia el costado izquierdo
  var hammerL = { lh: V(0.05, 0.42, -0.66), le: V(0, -1, -0.3), rh: HIPR, re: HIPRE,
    ch: { lh: V(0.08, 0.95, -0.12), le: V(0, 0.2, -1), rh: V(0.3, 0.3, -0.05), re: V(0, -1, 0.4) } };
  // 팔굽돌려치기 con el codo izquierdo; la mano derecha abierta acompaña
  var elbowL = mirror({ rh: V(0.18, 0.47, -0.08), re: V(1, 0.1, 0.2), lh: V(0.2, 0.45, -0.17), le: V(0, -1, -0.5),
    ch: { rh: HIPR, re: HIPRE, lh: V(0.42, 0.45, -0.05), le: V(0, -1, -0.4) } });
  // 팔굽표적치기 con el codo izquierdo contra la palma derecha
  var etargetL = { lh: V(0.12, 0.47, 0.1), le: V(1, 0.05, -0.2), rh: V(0.42, 0.46, 0.0), re: V(0, -1, 0.6) };
  // brazos durante 옆차기 + 메주먹바깥치기 con la pierna derecha
  var skHammerR = { rh: V(0.8, 0.5, 0.0), re: V(0, -1, 0.5), lh: V(0.02, 0.42, 0.04), le: V(0, -1, -0.6) };
  // 한손날비틀어막기 con la mano derecha (contraria al pie de adelante)
  var twistL = mirror({ rh: V(0.42, 0.62, -0.05), re: V(0.2, -1, 0.6), lh: V(0, 0.1, -0.21), le: V(-1, -0.2, -0.3),
    ch: { rh: V(0.05, 0.5, -0.25), re: V(0, -1, 0.3), lh: V(0.38, 0.35, -0.05), le: V(0, -1, -0.4) } });
  // 얼굴바깥막기 con el brazo izquierdo
  var ohighL = { lh: V(0.32, 0.72, -0.32), le: V(0, -1, -0.3), rh: HIPR, re: HIPRE,
    ch: { lh: V(0.12, 0.45, 0.2), le: V(0.2, -1, 0.3), rh: V(0.34, 0.25, 0.02), re: V(0, -1, 0.4) } };
  // 아래헤쳐막기 (ambos brazos abren hacia abajo)
  var openLow = { lh: V(0.2, 0.0, -0.36), le: V(-0.2, -0.3, -1), rh: V(0.2, 0.0, 0.36), re: V(-0.2, -0.3, 1),
    ch: { lh: V(0.25, 0.42, 0.08), le: V(0, -1, -0.6), rh: V(0.25, 0.46, -0.08), re: V(0, -1, 0.6) } };
  // 바탕손몸통안막기 con la palma izquierda
  var palmL = { lh: V(0.38, 0.42, 0.02), le: V(0.3, -1, -0.4), rh: HIPR, re: HIPRE,
    ch: { lh: V(0.05, 0.45, -0.36), le: V(-0.3, -1, -0.5), rh: V(0.36, 0.3, 0.0), re: V(0, -1, 0.4) } };
  function combo(t1, a1, t2, a2, st) {
    var h1 = hands(t1, a1, st), h2 = hands(t2, a2, st), o = bare(h2);
    o.ch = h1.ch; o.mid = [bare(h1)];
    return o;
  }
  // ----- 태극 7장 -----
  var klowL = { lh: V(0.45, 0.0, -0.25), le: V(0, -1, -0.6), rh: V(0.26, 0.3, -0.02), re: V(0, -1, 0.7),   // 손날아래막기
    ch: { lh: V(0.05, 0.5, 0.25), le: V(0, -1, 0.2), rh: V(-0.1, 0.4, 0.35), re: V(0, -1, 0.6) } };
  var apalmL = { lh: V(0.33, 0.56, 0.0), le: V(0.15, -1, -0.25), rh: V(0.24, 0.27, -0.09), re: V(0.2, -1, 0.5),  // 바탕손거들어안막기
    ch: { lh: V(0.12, 0.55, -0.42), le: V(-0.2, -1, -0.6), rh: HIPR, re: HIPRE } };
  // 등주먹앞치기 acompañado: revés a la altura de la cara con el otro puño bajo el codo
  var abackL = { lh: V(0.5, 0.56, 0.0), le: V(0, -1, -0.3), rh: V(0.26, 0.33, -0.08), re: V(0.2, -1, 0.5),
    ch: { lh: V(0.12, 0.45, 0.15), le: V(0, -1, 0.1), rh: V(0.3, 0.3, -0.02), re: V(0, -1, 0.4) } };
  var bojuP = { lh: V(0.3, 0.6, 0.0), le: V(0, -1, -0.8), rh: V(0.27, 0.58, 0.03), re: V(0, -1, 0.8),          // 보주먹
    ch: { lh: V(0.25, 0.25, -0.12), le: V(0, -1, -0.6), rh: V(0.25, 0.25, 0.12), re: V(0, -1, 0.6) } };
  function gawi(outer) { // 가위막기: un brazo bloquea afuera a media altura y el otro abajo
    var o = { lh: V(0.3, 0.5, -0.32), le: V(0, -1, -0.3), rh: V(0.4, -0.14, 0.19), re: V(-0.3, -0.2, 1),
      ch: { lh: V(0.3, 0.12, 0.1), le: V(0, -1, -0.3), rh: V(0.25, 0.45, -0.1), re: V(0, -1, 0.3) } };
    return outer === 'l' ? o : mirror(o);
  }
  var wedgeP = { lh: V(0.3, 0.5, -0.36), le: V(0, -1, -0.4), rh: V(0.3, 0.5, 0.36), re: V(0, -1, 0.4),         // 몸통헤쳐막기
    ch: { lh: V(0.28, 0.4, 0.1), le: V(0, -1, -0.3), rh: V(0.3, 0.45, -0.1), re: V(0, -1, 0.3) } };
  var kneeH = { lh: V(0.35, 0.25, -0.06), le: V(0, -1, -0.6), rh: V(0.35, 0.25, 0.06), re: V(0, -1, 0.6) };
  var upperP = { lh: V(0.42, 0.3, -0.1), le: V(0, -1, -0.2), rh: V(0.42, 0.3, 0.1), re: V(0, -1, 0.2) };          // 두주먹젖혀지르기
  var xlowP = { lh: V(0.45, -0.05, 0.04), le: V(-0.2, -0.2, -1), rh: V(0.45, -0.03, -0.04), re: V(-0.2, -0.2, 1), // 엇걸어아래막기
    ch: { lh: HIPL, le: HIPLE, rh: HIPR, re: HIPRE } };
  var obackL = { lh: V(0.42, 0.68, -0.22), le: V(0, -1, -0.6), rh: HIPR, re: HIPRE,                             // 등주먹바깥치기
    ch: { lh: V(0.12, 0.5, 0.15), le: V(0, -1, 0), rh: V(0.35, 0.3, 0.0), re: V(0, -1, 0.4) } };
  var setargetL = mirror({ rh: V(0.08, 0.47, 0.02), re: V(0, 0.1, 1), lh: V(0.04, 0.48, 0.36), le: V(0, -1, -0.3) }); // 팔굽표적치기 al costado
  var ksideL = { lh: V(0.05, 0.5, -0.62), le: V(0, -1, -0.3), rh: HIPR, re: HIPRE,                               // 한손날옆막기
    ch: { lh: V(0.1, 0.45, 0.25), le: V(0, -1, 0.2), rh: V(0.3, 0.3, -0.1), re: V(0, -1, 0.4) } };
  var spunchL = mirror({ rh: V(0.02, 0.47, 0.78), re: V(0, -1, 0.3), lh: HIPL, le: HIPLE,                        // 옆지르기
    ch: { rh: HIPR, re: HIPRE, lh: V(0.1, 0.45, 0.5), le: V(0, -1, 0.3) } });
  var tkickR = { lh: V(0.55, 0.62, 0.05), le: V(0, -1, -0.4), rh: V(0.2, 0.35, 0.15), re: V(0, -1, 0.6) };      // palma de blanco para 표적차기
  // ----- 태극 8장 -----
  // 팔굽돌려치기 sin acompañar: la otra mano vuelve cerrada a la cadera
  var elbowSoloL = mirror({ rh: V(0.18, 0.47, -0.08), re: V(1, 0.1, 0.2), lh: HIPL, le: HIPLE,
    ch: { rh: HIPR, re: HIPRE, lh: V(0.42, 0.45, -0.05), le: V(0, -1, -0.4) } });
  var aoblockL = { lh: V(0.38, 0.52, -0.3), le: V(0, -1, -0.3), rh: V(0.25, 0.3, -0.12), re: V(0, -1, 0.5),   // 거들어몸통바깥막기
    ch: { lh: V(0.1, 0.45, 0.2), le: V(0.2, -1, 0.3), rh: V(0.35, 0.3, 0.05), re: V(0, -1, 0.4) } };
  var alowL = { lh: V(0.4, -0.14, -0.19), le: V(-0.3, -0.2, -1), rh: V(0.25, 0.25, -0.05), re: V(0, -1, 0.5),   // 거들어아래막기
    ch: { lh: V(0.1, 0.47, 0.12), le: V(1, -0.4, -0.3), rh: V(0.3, 0.3, 0.0), re: V(0, -1, 0.4) } };
  // 외산틀막기 (mirando hacia atrás): derecha alta hacia atrás, izquierda baja sobre la pierna de adelante
  var mountR = { rh: V(-0.5, 0.78, 0.05), re: V(-1, -1, 0), lh: V(0.55, -0.05, 0.1), le: V(0, -1, 0.3),
    ch: { lh: V(0.05, 0.2, 0.25), le: V(0, -1, 0.3), rh: V(-0.05, 0.45, 0.25), re: V(0, -1, 0.3) } };
  // 당겨턱지르기: golpe al mentón con la derecha mientras la izquierda tira hacia el hombro derecho
  var pupR = { rh: V(0.42, 0.65, 0.05), re: V(0, -1, 0.35), lh: V(0.08, 0.5, 0.15), le: V(0, -1, -0.6),
    ch: { rh: HIPR, re: HIPRE, lh: V(0.45, 0.6, -0.05), le: V(0, -1, -0.4) } };
  // ----- 고려 -----
  var tongP = { lh: V(0.36, 0.52, -0.07), le: V(0, -1, -0.6), rh: V(0.36, 0.52, 0.07), re: V(0, -1, 0.6) };            // 통밀기준비
  var koutR = { rh: V(0.5, 0.62, 0.14), re: V(0, -1, 0.3), lh: HIPL, le: HIPLE,                                           // 손날바깥치기
    ch: { rh: V(0.1, 0.48, -0.22), re: V(0, -1, -0.2), lh: V(0.35, 0.35, -0.05), le: V(0, -1, -0.4) } };
  function klow1(a) { var o = { lh: V(0.4, -0.14, -0.19), le: V(-0.3, -0.2, -1), rh: HIPR, re: HIPRE,                    // 손날아래막기
    ch: { lh: V(0.1, 0.47, 0.12), le: V(1, -0.4, -0.3), rh: V(0.32, 0.1, 0.02), re: V(0, -1, 0.5) } }; return a === 'l' ? o : mirror(o); }
  var arcR = { rh: V(0.56, 0.6, 0.02), re: V(0, -1, 0.3), lh: HIPL, le: HIPLE,                                             // 아금손앞치기
    ch: { rh: HIPR, re: HIPRE, lh: V(0.3, 0.2, -0.1), le: V(0, -1, -0.4) } };
  var kbreakR = { rh: V(0.38, 0.02, 0.1), re: V(0, -1, 0.6), lh: V(0.44, 0.2, -0.02), le: V(0, -1, -0.6),                // 무릎꺾기
    ch: { rh: V(0.25, 0.35, 0.15), re: V(0, -1, 0.5), lh: V(0.2, 0.45, -0.15), le: V(0, -1, -0.5) } };
  var ptargetR = { rh: V(0.08, 0.48, -0.56), re: V(0, -1, -0.1), lh: V(0.05, 0.5, -0.66), le: V(0, -1, -0.3),             // 표적지르기 (hacia la izquierda)
    ch: { rh: HIPR, re: HIPRE, lh: V(0.05, 0.5, -0.66), le: V(0, -1, -0.3) } };
  var lspearL = { lh: V(0.58, 0.0, 0.04), le: V(0, -1, -0.3), rh: V(0.08, 0.5, -0.17), re: V(0, -1, -0.4),              // 아래편손끝젖혀찌르기
    ch: { lh: V(0.1, 0.35, 0.2), le: V(0, -1, 0.2), rh: V(0.3, 0.3, 0.1), re: V(0, -1, 0.4) } };
  var pressL = { lh: V(0.4, 0.24, 0.0), le: V(0, -1, -0.5), rh: HIPR, re: HIPRE,                                           // 바탕손눌러막기
    ch: { lh: V(0.15, 0.5, -0.2), le: V(0, -1, -0.4), rh: V(0.3, 0.3, 0.05), re: V(0, -1, 0.4) } };
  var selbowR = { rh: V(0.08, 0.48, 0.05), re: V(0, 0.1, 1), lh: V(0.12, 0.47, -0.04), le: V(0, -1, -0.6),               // 팔굽옆치기 empujado por la mano
    ch: { rh: V(0.1, 0.45, -0.3), re: V(0, -1, -0.2), lh: V(0.2, 0.4, -0.2), le: V(0, -1, -0.4) } };
  var hamtgtL = { lh: V(0.3, 0.14, -0.01), le: V(0, -1, -0.5), rh: V(0.32, 0.1, 0.05), re: V(0, -1, 0.5),                 // 메주먹표적치기
    ch: { lh: V(0.12, 1.05, -0.22), le: V(0, 0.2, -1), rh: V(0.12, 1.05, 0.22), re: V(0, 0.2, 1) } };
  // ----- 금강 -----
  var pstrikeL = { lh: V(0.55, 0.66, 0.0), le: V(0, -1, -0.3), rh: HIPR, re: HIPRE,                                 // 바탕손턱치기
    ch: { lh: V(0.1, 0.3, -0.2), le: V(0, -1, -0.5), rh: V(0.4, 0.4, 0.05), re: V(0, -1, 0.4) } };
  var kinbL = { lh: V(0.42, 0.6, 0.02), le: V(0.2, -1, -0.5), rh: HIPR, re: HIPRE,                                  // 손날안막기
    ch: { lh: V(0.05, 0.62, -0.4), le: V(-0.3, -0.5, -1), rh: V(0.35, 0.3, 0.05), re: V(0, -1, 0.4) } };
  var diamondL = { lh: V(0.05, -0.08, -0.48), le: V(-0.2, -0.3, -1), rh: V(0.18, 0.88, 0.05), re: V(0.3, 0, 1),     // 금강막기
    ch: { lh: V(0.15, 0.45, 0.2), le: V(0, -1, -0.2), rh: V(0.12, 0.3, -0.1), re: V(0, -1, 0.4) } };
  var hingeL = { lh: V(0.2, 0.42, 0.14), le: V(0, -0.1, -1), rh: V(0.06, 0.7, 0.32), re: V(0, -0.4, 1),             // 큰돌쩌귀
    ch: { lh: V(0.25, 0.3, -0.1), le: V(0, -1, -0.4), rh: V(0.25, 0.3, 0.1), re: V(0, -1, 0.4) } };
  var santeulP = { lh: V(0.0, 0.8, -0.5), le: V(0, -0.6, -1), rh: V(0.0, 0.8, 0.5), re: V(0, -0.6, 1),              // 산틀막기
    ch: { lh: V(0.3, 0.35, 0.1), le: V(0, -1, -0.5), rh: V(0.3, 0.38, -0.1), re: V(0, -1, 0.5) } };
  var guardP = { lh: V(0.25, 0.35, -0.12), le: V(0, -1, -0.6), rh: V(0.18, 0.28, 0.12), re: V(0, -1, 0.6) };
  function hands(t, a, st) {
    if (t === 'bojumeok') return bojuP;
    if (t === 'santeul') return santeulP;
    if (t === 'awedge') return wedgeP;
    if (t === 'pstrike') return a === 'l' ? pstrikeL : mirror(pstrikeL);
    if (t === 'kinb') return a === 'l' ? kinbL : mirror(kinbL);
    if (t === 'diamond') return a === 'l' ? diamondL : mirror(diamondL);
    if (t === 'hinge') return a === 'l' ? hingeL : mirror(hingeL);
    if (t === 'kout') return a === 'r' ? koutR : mirror(koutR);
    if (t === 'kin') return hands('kstrike', a, st);
    if (t === 'klow1') return klow1(a);
    if (t === 'arc') return a === 'r' ? arcR : mirror(arcR);
    if (t === 'kbreak') return a === 'r' ? kbreakR : mirror(kbreakR);
    if (t === 'ptarget') return a === 'r' ? ptargetR : mirror(ptargetR);
    if (t === 'lspear') return a === 'l' ? lspearL : mirror(lspearL);
    if (t === 'press') return a === 'l' ? pressL : mirror(pressL);
    if (t === 'selbow') return a === 'r' ? selbowR : mirror(selbowR);
    if (t === 'hamtgt') return a === 'l' ? hamtgtL : mirror(hamtgtL);
    if (t === 'klarc') return combo('klow1', a, 'arc', a === 'l' ? 'r' : 'l', st);
    if (t === 'koutklow') return combo('kout', a, 'klow1', a, st);
    if (t === 'kinklow') return combo('kin', a, 'klow1', a, st);
    if (t === 'mountain') return a === 'r' ? mountR : mirror(mountR);
    if (t === 'pupper') return a === 'r' ? pupR : mirror(pupR);
    if (t === 'indp') { var i1 = hands('in', a, st), p2 = hands('punch', a === 'l' ? 'r' : 'l', st), p3 = bare(hands('punch', a, st)); p3.ch = i1.ch; p3.mid = [bare(i1), bare(p2)]; return p3; }
    if (t === 'bfp') return combo('backfist', a, 'punch', a === 'l' ? 'r' : 'l', st);
    if (t === 'wedge') return wedgeP;
    if (t === 'uppercut') return upperP;
    if (t === 'xlow') return xlowP;
    if (t === 'gawi2') { var g1 = gawi(a === 'l' ? 'r' : 'l'), g2 = gawi(a), og = bare(g2); og.ch = g1.ch; og.mid = [bare(g1)]; return og; }
    var base = { kguard: kguardL, spear: spearL, jebi: jebiL, backfist: backfistL, oblock: kblockL,
      klow: klowL, apalm: apalmL, aback: abackL, aoblock: aoblockL, alow: alowL, elbowsolo: elbowSoloL, oback: obackL, setarget: setargetL, kside: ksideL, spunch: spunchL,
      hammer: hammerL, elbow: elbowL, etarget: etargetL, twist: twistL, ohigh: ohighL, palm: palmL }[t];
    if (t === 'openlow') return openLow;
    if (t === 'ohp') return combo('ohigh', a, 'punch', a === 'l' ? 'r' : 'l', st);
    if (t === 'palmp') return combo('palm', a, 'punch', a === 'l' ? 'r' : 'l', st);
    var oth = a === 'l' ? 'r' : 'l';
    if (t === 'inin') return combo('in', a, 'in', oth, st);
    if (t === 'bfin') return combo('backfist', a, 'in', oth, st);
    if (t === 'lowin') return combo('low', a, 'in', oth, st);
    if (base) return a === 'l' ? base : mirror(base);
    if (t === 'guard') return guardP;
    if (t === 'dpunch') return dpunch(a);
    if (t === 'lowpunch') return lowpunch(a, st);
    if (t === 'kstrike') return a === 'l' ? kstrikeL : mirror(kstrikeL);
    if (t === 'kblock') return a === 'l' ? kblockL : mirror(kblockL);
    var b = t === 'low' ? lowL(st === 'k' ? 0.16 : 0.02) : t === 'in' ? inL : t === 'high' ? highL : t === 'hpunch' ? hpunchL : punchL;
    return a === 'l' ? b : mirror(b);
  }

  // ---------- Secuencia (Kukkiwon) ----------
  // m: pie que se mueve (pasa a ser el de adelante) · yaw: hacia dónde mira (+ = giro a la izquierda)
  // st: s = 앞서기, k = 앞굽이 · t: técnica · a: brazo · kick: patada frontal antes de apoyar
  var HP = Math.PI / 2;
  var FID = fid;
  var FORM = FORMS[FID], SEQ = FORM.seq;
  var COUNT = FORM.count || SEQ.length;
  var OPEN = { kguard: 'b', spear: 'b', jebi: 'b' };
  function openFor(s) {
    if (OPEN[s.t]) return OPEN[s.t];
    if (s.t === 'kstrike' || s.t === 'kblock' || s.t === 'twist' || s.t === 'palmp' || s.t === 'palm' || s.t === 'apalm' || s.t === 'kside') return s.a;
    if (s.t === 'klow') return 'b';
    if (s.t === 'bojumeok') return 'l';
    if (s.t === 'setarget') return s.a === 'l' ? 'r' : 'l';
    if (s.t === 'elbow') return s.a === 'l' ? 'r' : 'l';
    if (s.t === 'pstrike' || s.t === 'kinb') return s.a;
    if (s.t === 'kout' || s.t === 'kin' || s.t === 'klow1' || s.t === 'arc' || s.t === 'lspear' || s.t === 'press' || s.t === 'koutklow' || s.t === 'kinklow') return s.a;
    if (s.t === 'klarc' || s.t === 'kbreak') return 'b';
    if (s.t === 'ptarget' || s.t === 'selbow' || s.t === 'hamtgt') return s.a === 'l' ? 'r' : 'l';
    if (s.t === 'elbow' || s.t === 'etarget') return s.a === 'l' ? 'r' : 'l';
    return null;
  }

  function dirs(yaw) { return { f: V(Math.cos(yaw), 0, -Math.sin(yaw)), r: V(Math.sin(yaw), 0, Math.cos(yaw)) }; }
  var F = { l: V(0, 0, -0.12), r: V(0, 0, 0.12) }, front = 'l', yaw = 0;
  var K = [{ pv: V(0, 0.95, 0), yaw: 0, lf: V(0, 0.07, -0.12), rf: V(0, 0.07, 0.12), h: junbi,
    ko: '기본준비', ro: 'Gibon junbi', es: 'Posición de preparación.' }];
  SEQ.forEach(function (s, ix) {
    var tx = PASOS[ix];
    yaw = s.yaw;
    var d = dirs(yaw);
    var len = s.st === 's' ? 0.44 : s.st === 'd' ? 0.62 : s.st === 'b' ? 0.32 : 0.89, lat = s.st === 's' ? 0.12 : s.st === 'd' ? 0.04 : s.st === 'b' ? 0.06 : 0.26;
    if (s.side && !s.rearMove && !s.rep) len += 0.4; // tras la patada lateral se apoya más lejos
    if (s.jump) { F.l.addScaledVector(d.f, s.jump); F.r.addScaledVector(d.f, s.jump); }
    if (s.shift) { F.l.addScaledVector(d.r, s.shift); F.r.addScaledVector(d.r, s.shift); }
    if (s.round) len += 0.8; // tras la patada circular se apoya bien adelante
    if (s.st === 'h') { // 학다리서기: el pie levantado se apoya en la rodilla de la pierna de base
      F[s.m] = F[s.m === 'l' ? 'r' : 'l'].clone();
    } else if (s.st === 'c') { // 앞꼬아서기: el pie cruza por delante del otro
      var o5 = s.m === 'l' ? 'r' : 'l';
      F[s.m] = F[o5].clone().addScaledVector(d.f, 0.08).addScaledVector(d.r, s.m === 'l' ? 0.16 : -0.16);
    } else if (s.st === 'm') { // 모아서기: pies juntos
      var o3 = s.m === 'l' ? 'r' : 'l';
      F[s.m] = F[o3].clone().addScaledVector(d.r, s.m === 'l' ? -0.13 : 0.13);
    } else if (s.st === 'j') { // 주춤서기: pies abiertos hacia los costados del cuerpo
      if (s.m) { var o4 = s.m === 'l' ? 'r' : 'l'; F[s.m] = F[o4].clone().addScaledVector(d.r, s.m === 'r' ? 0.66 : -0.66); front = s.m; }
    } else if (s.st === 'p') { // 나란히서기: pies paralelos al ancho de hombros
      var o2 = s.m === 'l' ? 'r' : 'l';
      F[s.m] = F[o2].clone().addScaledVector(d.r, s.m === 'l' ? -0.32 : 0.32);
    } else if (s.st === 'w') { // 왼서기 / 오른서기: se retira el pie hacia el otro, mirando al frente
      var o = s.m === 'l' ? 'r' : 'l';
      F[s.m] = F[o].clone().addScaledVector(d.r, s.m === 'l' ? -0.36 : 0.36);
      front = s.m;
    } else if (s.st === 'x') { // salto a 뒤꼬아서기 con el pie derecho adelante
      front = s.m; var bk = s.m === 'l' ? 'r' : 'l';
      F[front] = F[bk === 'l' ? 'l' : 'r'].clone().addScaledVector(d.f, 1.0);
      F[bk] = F[front].clone().addScaledVector(d.f, -0.2).addScaledVector(d.r, s.m === 'r' ? 0.09 : -0.09);
    } else    if (s.m && s.rearMove) {
      front = s.m === 'l' ? 'r' : 'l';
      F[s.m] = F[front].clone().addScaledVector(d.f, -len).addScaledVector(d.r, front === 'l' ? lat : -lat);
    } else if (s.m) {
      front = s.m; var rear = s.m === 'l' ? 'r' : 'l';
      F[front] = F[rear].clone().addScaledVector(d.f, len).addScaledVector(d.r, front === 'l' ? -lat : lat);
    } else if (s.front) front = s.front;
    var mid = F.l.clone().add(F.r).multiplyScalar(0.5);
    if (s.st === 'k') mid.addScaledVector(d.f, 0.165);
    if (s.st === 'd') mid.addScaledVector(d.f, -0.08);
    if (s.st === 'x') mid.addScaledVector(d.f, 0.05);
    if (s.st === 'b') mid.addScaledVector(d.f, -0.07);
    var sgn = front === 'l' ? -1 : 1;
    var farm = s.t === 'klarc' ? (s.a === 'l' ? 'r' : 'l') : (s.t === 'wedge' || s.t === 'uppercut' || s.t === 'xlow') ? front : (s.t === 'ohp' || s.t === 'palmp' || s.t === 'dpunch' || s.t === 'lowpunch' || s.t === 'inin' || s.t === 'bfin' || s.t === 'lowin') ? (s.a === 'l' ? 'r' : 'l') : s.a;
    K.push({ pv: V(mid.x, s.st === 's' ? 0.92 : s.st === 'd' || s.st === 'x' ? 0.8 : s.st === 'w' || s.st === 'p' || s.st === 'm' ? 0.95 : s.st === 'h' ? 0.92 : s.st === 'b' || s.st === 'c' ? 0.82 : s.st === 'j' ? 0.74 : 0.72, mid.z), yaw: yaw,
      look: s.look || 0, kickYaw: s.kickYaw,
      tw: s.tw !== undefined ? s.tw : s.st === 'd' ? 0.75 * sgn : s.st === 'x' ? 0.35 * sgn : 0,
      lfo: s.st === 'h' && s.m === 'l' ? 1.3 : s.st === 'h' ? 0 : s.st === 'd' && front === 'r' ? HP : s.st === 'w' && s.m === 'l' ? HP : s.st === 'x' && front === 'r' ? -0.5 : s.st === 'b' && front === 'r' ? 0.5 : s.st === 'j' ? 0.25 : 0,
      rfo: s.st === 'h' && s.m === 'r' ? -1.3 : s.st === 'h' ? 0 : s.st === 'd' && front === 'l' ? -HP : s.st === 'w' && s.m === 'r' ? -HP : s.st === 'x' && front === 'l' ? 0.5 : s.st === 'b' && front === 'l' ? -0.5 : s.st === 'j' ? -0.25 : 0,
      rep: s.rep, stomp: s.stomp, kh: s.kh === 'guard' ? guardP : s.kh === 'knee' ? kneeH : s.kh === 'tr' ? tkickR : s.kh === 'tl' ? mirror(tkickR) : s.kh ? (s.kh === 'r' ? skHammerR : mirror(skHammerR)) : null,
      open: openFor(s), num: s.num, holdT: s.hold, slow: s.slow, kickType: s.dbl ? 'double' : s.side ? 'side' : s.round ? 'round' : s.knee ? 'knee' : s.target ? 'target' : 'front', extra: s.t === 'same' ? 0 : (function (h) { return h.mid ? h.mid.length : 0; })(hands(s.t, s.a, s.st)), kl: s.kl,
      lf: V(F.l.x, 0.07, F.l.z), rf: V(F.r.x, 0.07, F.r.z), h: s.t === 'same' ? bare(K[K.length - 1].h) : hands(s.t, s.a, s.st),
      kick: s.kick === true ? s.m : (s.kick || null), arm: farm, front: front, es: s.es,
      tKo: tx.tKo, tRo: tx.tRo, sKo: tx.sKo, sRo: tx.sRo, ko: tx.ko, ro: tx.ro });
  });
  // 학다리서기: subir el pie levantado a la altura de la rodilla de base
  K.forEach(function (k, i) { var sq = SEQ[i - 1]; if (!sq || sq.st !== 'h') return;
    var dd = dirs(k.yaw), ft = sq.m === 'l' ? k.lf : k.rf, sg = sq.m === 'l' ? -1 : 1;
    ft.addScaledVector(dd.r, 0.1 * sg).addScaledVector(dd.f, 0.03); ft.y = 0.46; });
  var N = K.length; // 19: junbi + 18
  // Al terminar (바로) vuelve a la posición inicial
  K[0].tw = 0; K[0].lfo = 0; K[0].rfo = 0; K[0].look = 0;
  if (FORM.ready === 'tong') { K[0].h = tongP; K[0].open = 'b'; K[0].ko = '통밀기준비'; K[0].ro = 'Tongmilgi junbi'; K[0].es = 'Preparación empujando: las manos forman un triángulo delante del pecho.'; }
  var BARO = { tw: 0, lfo: 0, rfo: 0, look: 0, pv: K[0].pv, yaw: FORM.baro, lf: K[0].lf, rf: K[0].rf, h: K[0].h, open: K[0].open, ko: '바로', ro: 'Baro', es: 'Volvés a la posición de preparación, en el punto de inicio.' };

  // ---------- Tatami y recorrido (forma de 王) ----------
  var minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
  K.forEach(function (k) { [k.lf, k.rf].forEach(function (p) {
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minZ = Math.min(minZ, p.z); maxZ = Math.max(maxZ, p.z); }); });
  var cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2, size = Math.max(maxX - minX, maxZ - minZ) + 1.6;
  var floorObjs = [];
  var rim = new T.Mesh(new T.BoxGeometry(size + 0.4, 0.04, size + 0.4), new T.MeshLambertMaterial({ color: 0xc0432f }));
  rim.position.set(cx, -0.03, cz); scene.add(rim);
  var mat = new T.Mesh(new T.BoxGeometry(size, 0.04, size), new T.MeshLambertMaterial({ color: 0x2f6fb0 }));
  mat.position.set(cx, -0.02, cz); scene.add(mat);
  floorObjs.push(rim, mat);
  var lineM = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 });
  function strip(x1, z1, x2, z2) {
    var dx = x2 - x1, dz = z2 - z1, l = Math.sqrt(dx * dx + dz * dz);
    var m = new T.Mesh(new T.BoxGeometry(l, 0.005, 0.03), lineM);
    m.position.set((x1 + x2) / 2, 0.002, (z1 + z2) / 2); m.rotation.y = -Math.atan2(dz, dx); scene.add(m); floorObjs.push(m);
  }
  function avgX(a) { var s = 0; a.forEach(function (i) { s += K[i].pv.x; }); return s / a.length; }
  var rows = FORM.rows.map(avgX);
  var zr = Math.max(Math.abs(minZ - cz), Math.abs(maxZ - cz)) - 0.05;
  rows.forEach(function (x) { strip(x, cz - zr, x, cz + zr); });
  var maxPX = -1e9; K.forEach(function (k) { maxPX = Math.max(maxPX, k.pv.x); });
  strip(rows[0], cz, rows.length > 2 ? rows[2] : maxPX, cz);

  // ---------- Interpolación ----------
  var C = { pv: V(0,0,0), lf: V(0,0,0), rf: V(0,0,0), lh: V(0,0,0), rh: V(0,0,0), le: V(0,0,0), re: V(0,0,0), yaw: 0, look: 0, tw: 0, lfo: 0, rfo: 0, open: null, kickW: 0, kickSide: null };
  function sm(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function eo(t) { t = Math.max(0, Math.min(1, t)); return 1 - Math.pow(1 - t, 3); }
  function mixH(a, b, t) {
    C.lh.lerpVectors(a.lh, b.lh, t); C.rh.lerpVectors(a.rh, b.rh, t);
    C.le.lerpVectors(a.le, b.le, t); C.re.lerpVectors(a.re, b.re, t);
  }
  var k1 = V(0,0,0), k2 = V(0,0,0), kp = V(0,0,0), kL = V(0,0,0);
  function setState(A, B, u) {
    var uh = u;
    C.kickW = 0; C.kickSide = null; C.kickType = null; C.khint = 0;
    C.yaw = A.yaw + (B.yaw - A.yaw) * (B.kickYaw !== undefined && B.kick ? sm((u - 0.45) / 0.3) : sm(u));
    C.look = (A.look || 0) + ((B.look || 0) - (A.look || 0)) * sm(u);
    C.tw = A.tw + (B.tw - A.tw) * sm(u);
    C.lfo = A.lfo + (B.lfo - A.lfo) * sm(u); C.rfo = A.rfo + (B.rfo - A.rfo) * sm(u);
    C.open = u > 0.5 ? B.open : A.open;
    C.lf.copy(A.lf); C.rf.copy(A.rf);
    if (B.kick && B.kickType === 'double') {
      var dd2 = dirs(B.yaw), m2 = B.kick, f1 = m2 === 'l' ? 'r' : 'l';
      var A1 = f1 === 'l' ? A.lf : A.rf, A2 = m2 === 'l' ? A.lf : A.rf, B1 = f1 === 'l' ? B.lf : B.rf, B2 = m2 === 'l' ? B.lf : B.rf;
      var o1 = f1 === 'l' ? C.lf : C.rf, o2 = m2 === 'l' ? C.lf : C.rf, s1 = f1 === 'l' ? -1 : 1;
      C.pv.lerpVectors(A.pv, B.pv, sm((u - 0.1) / 0.6));
      C.pv.y += Math.sin(Math.PI * Math.max(0, Math.min(1, (u - 0.12) / 0.5))) * 0.32;
      kp.lerpVectors(A2, B2, sm((u - 0.1) / 0.6));
      k1.set(kp.x + dd2.f.x * 0.8 + dd2.r.x * 0.1 * s1, 0.95, kp.z + dd2.f.z * 0.8 + dd2.r.z * 0.1 * s1);
      k2.set(kp.x + dd2.f.x * 0.25 + dd2.r.x * 0.1 * s1, 0.45, kp.z + dd2.f.z * 0.25 + dd2.r.z * 0.1 * s1);
      if (u < 0.1) o1.copy(A1); else if (u < 0.22) o1.lerpVectors(A1, k1, eo((u - 0.1) / 0.12));
      else if (u < 0.34) o1.lerpVectors(k1, k2, sm((u - 0.22) / 0.12)); else o1.lerpVectors(k2, B1, sm((u - 0.5) / 0.22));
      k1.set(kp.x + dd2.f.x * 0.85 - dd2.r.x * 0.1 * s1, 1.18, kp.z + dd2.f.z * 0.85 - dd2.r.z * 0.1 * s1);
      k2.set(kp.x + dd2.f.x * 0.2 - dd2.r.x * 0.1 * s1, 0.55, kp.z + dd2.f.z * 0.2 - dd2.r.z * 0.1 * s1);
      if (u < 0.2) o2.copy(A2); else if (u < 0.28) o2.lerpVectors(A2, k2, sm((u - 0.2) / 0.08));
      else if (u < 0.36) o2.lerpVectors(k2, k1, eo((u - 0.28) / 0.08)); else if (u < 0.46) o2.lerpVectors(k1, k2, sm((u - 0.36) / 0.1));
      else o2.lerpVectors(k2, B2, sm((u - 0.46) / 0.24));
      C.kickSide = m2; C.kickType = 'double'; C.kl = B.kl;
      C.kickW = u < 0.2 ? 0 : u < 0.26 ? (u - 0.2) / 0.06 : u < 0.46 ? 1 : u < 0.54 ? 1 - (u - 0.46) / 0.08 : 0;
      uh = (u - 0.6) / 0.4;
    } else if (B.kick) {
      var m = B.kick, sup = m === 'l' ? 'r' : 'l', d = dirs(B.kickYaw !== undefined ? B.kickYaw : B.yaw);
      var S = sup === 'l' ? A.lf : A.rf;
      var ss = sup === 'l' ? -1 : 1, ks = -ss;
      kp.set(S.x - d.r.x * 0.1 * ss, 0.95, S.z - d.r.z * 0.1 * ss);
      if (u < 0.2) C.pv.lerpVectors(A.pv, kp, sm(u / 0.2));
      else if (u < 0.5) C.pv.copy(kp);
      else C.pv.lerpVectors(kp, B.pv, sm((u - 0.5) / 0.25));
      var side = B.kickType === 'side';
      if (side) {
        k1.set(kp.x + d.r.x * 0.1 * ks + d.f.x * 0.05, 0.55, kp.z + d.r.z * 0.1 * ks + d.f.z * 0.05);
        k2.set(kp.x + d.f.x * 0.95, 0.95, kp.z + d.f.z * 0.95);
        var env = u < 0.05 ? 0 : u < 0.2 ? (u - 0.05) / 0.15 : u < (B.rep ? 0.52 : 0.48) ? 1 : u < (B.rep ? 0.66 : 0.62) ? 1 - (u - (B.rep ? 0.52 : 0.48)) / 0.14 : 0;
        env = sm(env);
        C.tw += (ks * HP * 0.95 - C.tw) * env;
        if (m === 'l') { C.lfo += (-HP - C.lfo) * env; C.rfo += (-HP * 0.9 - C.rfo) * env; }
        else { C.rfo += (HP - C.rfo) * env; C.lfo += (HP * 0.9 - C.lfo) * env; }
      } else if (B.kickType === 'knee') {
        k1.set(kp.x + d.r.x * 0.1 * ks + d.f.x * 0.05, 0.32, kp.z + d.r.z * 0.1 * ks + d.f.z * 0.05);
        k2.set(kp.x + d.r.x * 0.1 * ks + d.f.x * 0.1, 0.5, kp.z + d.r.z * 0.1 * ks + d.f.z * 0.1);
      } else if (B.kickType === 'target') {
        k1.set(kp.x + d.r.x * 0.38 * ks + d.f.x * 0.15, 0.6, kp.z + d.r.z * 0.38 * ks + d.f.z * 0.15);
        k2.set(kp.x + d.f.x * 0.55 - d.r.x * 0.03 * ks, 1.02, kp.z + d.f.z * 0.55 - d.r.z * 0.03 * ks);
      } else if (B.kickType === 'round') {
        k1.set(kp.x + d.r.x * 0.38 * ks + d.f.x * 0.1, 0.62, kp.z + d.r.z * 0.38 * ks + d.f.z * 0.1);
        k2.set(kp.x + d.f.x * 0.72 + d.r.x * 0.05 * ks, 1.22, kp.z + d.f.z * 0.72 + d.r.z * 0.05 * ks);
        var env2 = sm(u < 0.05 ? 0 : u < 0.2 ? (u - 0.05) / 0.15 : u < 0.46 ? 1 : u < 0.6 ? 1 - (u - 0.46) / 0.14 : 0);
        C.tw += (ks * 0.9 - C.tw) * env2;
        if (m === 'l') { C.lfo += (HP - C.lfo) * env2; C.rfo += (-HP * 0.9 - C.rfo) * env2; }
        else { C.rfo += (-HP - C.rfo) * env2; C.lfo += (HP * 0.9 - C.lfo) * env2; }
        C.khint = -ks * HP * env2;
      } else {
        k1.set(kp.x + d.r.x * 0.1 * ks + d.f.x * 0.15, 0.5, kp.z + d.r.z * 0.1 * ks + d.f.z * 0.15);
        k2.set(kp.x + d.r.x * 0.1 * ks + d.f.x * 0.86, 0.98, kp.z + d.r.z * 0.1 * ks + d.f.z * 0.86);
      }
      C.kickType = B.kickType;
      var Af = m === 'l' ? A.lf : A.rf, Bf = m === 'l' ? B.lf : B.rf, out = m === 'l' ? C.lf : C.rf;
      if (B.rep) { // 거듭옆차기: baja y enseguida alta con la misma pierna
        kL.set(kp.x + d.f.x * 0.92, 0.42, kp.z + d.f.z * 0.92);
        if (u < 0.14) out.lerpVectors(Af, k1, sm(u / 0.14));
        else if (u < 0.22) out.lerpVectors(k1, kL, eo((u - 0.14) / 0.08));
        else if (u < 0.3) out.lerpVectors(kL, k1, sm((u - 0.22) / 0.08));
        else if (u < 0.4) out.lerpVectors(k1, k2, eo((u - 0.3) / 0.1));
        else if (u < 0.5) out.lerpVectors(k2, k1, sm((u - 0.4) / 0.1));
        else out.lerpVectors(k1, Bf, sm((u - 0.5) / 0.25));
      } else if (u < 0.2) out.lerpVectors(Af, k1, sm(u / 0.2));
      else if (u < 0.33) out.lerpVectors(k1, k2, eo((u - 0.2) / 0.13));
      else if (u < 0.48) out.lerpVectors(k2, k1, sm((u - 0.33) / 0.15));
      else out.lerpVectors(k1, Bf, sm((u - 0.48) / 0.27));
      var As = sup === 'l' ? A.lf : A.rf, Bs = sup === 'l' ? B.lf : B.rf, os = sup === 'l' ? C.lf : C.rf;
      if (As.distanceTo(Bs) > 0.05) {
        var uj = sm((u - 0.45) / 0.3);
        os.lerpVectors(As, Bs, uj); os.y += Math.sin(Math.PI * uj) * 0.12;
        if (u > 0.45 && u < 0.75) { C.pv.y += Math.sin(Math.PI * (u - 0.45) / 0.3) * 0.12; }
      }
      C.kickSide = m;
      C.kickW = u < 0.12 ? 0 : u < 0.2 ? (u - 0.12) / 0.08 : u < 0.46 ? 1 : u < 0.54 ? 1 - (u - 0.46) / 0.08 : 0;
      uh = (u - 0.55) / 0.45;
    } else {
      var s = sm(u);
      C.pv.lerpVectors(A.pv, B.pv, s);
      C.lf.lerpVectors(A.lf, B.lf, s); C.rf.lerpVectors(A.rf, B.rf, s);
      var lift = Math.sin(Math.PI * Math.max(0, Math.min(1, u))) * (B.stomp ? 0.42 : 0.1);
      if (A.lf.distanceTo(B.lf) > 0.12) C.lf.y += lift;
      if (A.rf.distanceTo(B.rf) > 0.12) C.rf.y += lift;
    }
    uh = Math.max(0, Math.min(1, uh));
    if (B.kick && B.kh && u < 0.55) { mixH(A.h, B.kh, sm((u - 0.05) / 0.2)); return; }
    var Ls = [B.kick && B.kh ? B.kh : A.h];
    if (B.h.ch) Ls.push(B.h.ch);
    if (B.h.mid) Ls = Ls.concat(B.h.mid);
    Ls.push(B.h);
    var n = Ls.length - 1, x = uh * n, i = Math.min(n - 1, Math.floor(x)), fr = x - i;
    mixH(Ls[i], Ls[i + 1], i === 0 ? sm(fr) : eo(fr));
  }

  // ---------- Cinemática inversa ----------
  var d = new T.Vector3(), pp = new T.Vector3(), j = new T.Vector3(), e = new T.Vector3();
  function ik(a, tg, l1, l2, h) {
    d.subVectors(tg, a); var m = Math.min(d.length(), (l1 + l2) * 0.998); d.normalize();
    var a1 = (l1 * l1 - l2 * l2 + m * m) / (2 * m), hh = Math.sqrt(Math.max(0, l1 * l1 - a1 * a1));
    pp.copy(h).addScaledVector(d, -h.dot(d));
    if (pp.lengthSq() < 1e-6) pp.set(0, -1, 0);
    pp.normalize();
    j.copy(a).addScaledVector(d, a1).addScaledVector(pp, hh);
    e.copy(a).addScaledVector(d, m);
  }
  var w1 = new T.Vector3(), w2 = new T.Vector3(), w3 = new T.Vector3(), fwd = new T.Vector3();
  function toWorld(local, out) { return out.copy(local).applyAxisAngle(UP, C.yaw).add(C.pv); }
  function toDir(local, out) { return out.copy(local).applyAxisAngle(UP, C.yaw); }
  var shL = V(0, 0.47, -0.2), shR = V(0, 0.47, 0.2), hpL = V(0, 0, -0.1), hpR = V(0, 0, 0.1), kneeHint = V(1, 0, 0);
  var bd = new T.Vector3(), hx = new T.Vector3(), hz = new T.Vector3(), hm = new T.Matrix4();
  function limb(s, shLocal, handLocal, elbowLocal, hipLocal, footWorld, kicking, fo, open) {
    w1.copy(shLocal).applyAxisAngle(UP, C.yaw + C.tw).add(C.pv);
    toWorld(handLocal, w2); toDir(elbowLocal, w3);
    ik(w1, w2, 0.28, 0.27, w3);
    put(s.ua, w1, j); put(s.fa, j, e);
    s.sj.position.copy(w1); s.ej.position.copy(j); s.fistP.copy(e);
    // base de la mano: largo a lo largo del antebrazo, plano según el plano del codo
    bd.subVectors(e, j).normalize();
    hx.subVectors(j, w1).cross(bd); if (hx.lengthSq() < 1e-6) hx.set(0, 1, 0).cross(bd); if (hx.lengthSq() < 1e-6) hx.set(1, 0, 0);
    hx.normalize(); hz.crossVectors(hx, bd).normalize(); hm.makeBasis(hx, bd, hz);
    s.blade.visible = open; s.fist.visible = !open;
    if (open) { s.blade.position.copy(e).addScaledVector(bd, 0.085); s.blade.quaternion.setFromRotationMatrix(hm); }
    else { s.fist.position.copy(e).addScaledVector(bd, 0.035); s.fist.quaternion.setFromRotationMatrix(hm); }
    w1.copy(hipLocal).applyAxisAngle(UP, C.yaw + C.tw * 0.5).add(C.pv);
    w3.copy(kneeHint).applyAxisAngle(UP, C.yaw + (kicking ? C.khint : fo * 0.85));
    ik(w1, footWorld, 0.45, 0.45, w3);
    put(s.th, w1, j); put(s.sh, j, e);
    s.kj.position.copy(j); s.kneeP.copy(j); s.footP.copy(e);
    w3.copy(kneeHint).applyAxisAngle(UP, C.yaw + fo);
    s.foot.position.set(e.x + w3.x * 0.07, e.y - 0.035, e.z + w3.z * 0.07);
    s.foot.rotation.set(0, C.yaw + fo, kicking ? Math.min(0.9, Math.max(0, (e.y - 0.1) * 1.4)) : 0);
  }
  function pose() {
    body.position.copy(C.pv); body.rotation.y = C.yaw + C.tw; headG.rotation.y = C.look - C.tw * 0.6;
    toDir(kneeHint, fwd);
    limb(L, shL, C.lh, C.le, hpL, C.lf, C.kickSide === 'l', C.lfo, C.open === 'l' || C.open === 'b');
    limb(R, shR, C.rh, C.re, hpR, C.rf, C.kickSide === 'r', C.rfo, C.open === 'r' || C.open === 'b');
  }

  // ---------- Línea de tiempo ----------
  var segs = [], total = 0, stepStart = [];
  function hold(k, dur) { segs.push({ hold: true, k: k, d: dur }); }
  function move(a, b, dur) { segs.push({ hold: false, a: a, b: b, d: dur }); }
  hold(0, 1.0);
  for (var i = 1; i < N; i++) {
    var turn = Math.abs(K[i].yaw - K[i - 1].yaw);
    move(i - 1, i, K[i].slow ? 3.2 : (K[i].kick ? (K[i].rep ? 2.3 : K[i].kickType === 'front' ? 1.6 : 1.7) : turn > 4 ? 1.6 : turn > 2 ? 1.25 : 0.95) + 0.5 * (K[i].extra || 0));
    hold(i, i === N - 1 ? 2.2 : K[i].holdT || 1.1);
  }
  move(N - 1, 'baro', 1.6 + 0.8 * Math.hypot(K[N - 1].pv.x - K[0].pv.x, K[N - 1].pv.z - K[0].pv.z));
  hold('baro', 1.2);
  segs.forEach(function (s) { s.t0 = total; total += s.d; if (!s.hold && typeof s.b === 'number') stepStart[s.b] = s.t0; });
  function KF(k) { return k === 'baro' ? BARO : K[k]; }

  // ---------- Interfaz ----------
  var elPaso = document.getElementById('paso'), elKo = document.getElementById('ko'),
      elRo = document.getElementById('ro'), elEs = document.getElementById('es'),
      lab1 = document.getElementById('lab1'), lab2 = document.getElementById('lab2'), lab3 = document.getElementById('lab3'),
      chips = document.getElementById('chips'), chipEls = [];
  var tt = 0, play, slow = false, spin = false, drag = false, lx = 0, ang = 0.75;
  var bPlay = document.getElementById('bPlay'), bSlow = document.getElementById('bSlow'), bSpin = document.getElementById('bSpin');
  for (var c = 1; c < N; c++) (function (n) {
    var b = document.createElement('button'); b.className = 'paso-chip'; b.textContent = K[n].num || n;
    b.setAttribute('aria-label', 'Movimiento ' + (K[n].num || n));
    b.onclick = function () { tt = stepStart[n]; play = true; bPlay.textContent = 'Pausar'; };
    chips.appendChild(b); chipEls[n] = b;
  })(c);

  var shown = null;
  function show(k) {
    if (k === shown) return; shown = k; var s = KF(k);
    elPaso.textContent = k === 0 ? 'Inicio' : k === 'baro' ? 'Final' : 'Movimiento ' + (s.num || k) + ' de ' + COUNT;
    elKo.textContent = s.ko; elRo.textContent = s.ro; elEs.textContent = s.es;
    showPic(k);
    for (var n = 1; n < N; n++) chipEls[n].className = 'paso-chip' + (n === k ? ' on' : '');
    if (s.tKo) {
      lab1.innerHTML = '<b>' + s.tKo + '</b>' + s.tRo;
      lab2.innerHTML = '<b>' + s.sKo + '</b>' + s.sRo;
    }
  }
  var q = new T.Vector3();
  function place(el, v, ox, oy, w) {
    q.copy(v).project(cam);
    var cw = stage.clientWidth, ch = stage.clientHeight;
    var x = (q.x * 0.5 + 0.5) * cw + ox, y = (-q.y * 0.5 + 0.5) * ch + oy;
    x = Math.max(4, Math.min(cw - el.offsetWidth - 4, x));
    y = Math.max(4, Math.min(ch - el.offsetHeight - 4, y));
    var pl = pic.offsetLeft, pb = pic.offsetTop + pic.offsetHeight;
    if (pic.style.display !== 'none' && x + el.offsetWidth > pl - 4 && y < pb + 4) {
      if (pl - el.offsetWidth - 6 > 4) x = pl - el.offsetWidth - 6; else y = pb + 6;
    }
    el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    el.style.opacity = w;
  }

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  play = !reduce;
  var target = new T.Vector3(0.2, 0.8, 0), want = new T.Vector3();
  bPlay.textContent = play ? 'Pausar' : 'Reproducir';
  bPlay.onclick = function () { play = !play; bPlay.textContent = play ? 'Pausar' : 'Reproducir'; };
  bSlow.onclick = function () { slow = !slow; bSlow.className = slow ? 'on' : ''; };
  bSpin.onclick = function () { spin = !spin; bSpin.className = spin ? 'on' : ''; };
  stage.addEventListener('pointerdown', function (ev) { drag = true; lx = ev.clientX; stage.style.cursor = 'grabbing'; });
  escuchar('pointermove', function (ev) { if (!drag) return; ang -= (ev.clientX - lx) * 0.012; lx = ev.clientX; });
  escuchar('pointerup', function () { drag = false; stage.style.cursor = 'grab'; });
  escuchar('pointercancel', function () { drag = false; });

  var last = performance.now();
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (play) tt += dt * (slow ? 0.3 : 1);
    if (tt >= total) tt -= total;
    var sg0 = segs[0];
    for (var i = 0; i < segs.length; i++) if (tt >= segs[i].t0) sg0 = segs[i];
    var w = 0;
    if (sg0.hold) { var s = KF(sg0.k); setState(s, s, 1); show(sg0.k); w = typeof sg0.k === 'number' && sg0.k > 0 ? 1 : 0; }
    else {
      var u = (tt - sg0.t0) / sg0.d, B = KF(sg0.b);
      setState(KF(sg0.a), B, u);
      if (u > (B.kick ? 0.5 : 0.12)) show(sg0.b);
      var th = B.kick ? 0.9 : 0.85;
      if (typeof sg0.b === 'number' && sg0.b > 0 && u > th) w = (u - th) / (1 - th);
      else if (sg0.a > 0 && u < 0.1) w = 1 - u / 0.1;
    }
    pose();
    if (spin && !drag) ang += dt * 0.3;
    want.set(C.pv.x, 0.8, C.pv.z); target.lerp(want, 0.06);
    cam.position.set(target.x + Math.sin(ang) * 3.7, 1.55, target.z + Math.cos(ang) * 3.7);
    cam.lookAt(target);
    cam.updateMatrixWorld();
    var act = KF(shown);
    if (act && act.arm) {
      place(lab1, act.arm === 'l' ? L.fistP : R.fistP, 26, -58, w);
      place(lab2, act.front === 'l' ? L.kneeP : R.kneeP, 16, 0, w);
    } else { lab1.style.opacity = 0; lab2.style.opacity = 0; }
    var kt = C.kickType === 'double' && C.kl ? '<b>' + C.kl[0] + '</b>' + C.kl[1] : C.kickType === 'side' ? '<b>옆차기</b>Yeop chagi' : C.kickType === 'round' ? '<b>돌려차기</b>Dollyeo chagi' : C.kickType === 'knee' ? '<b>무릎치기</b>Mureup chigi' : C.kickType === 'target' ? '<b>표적차기</b>Pyojeok chagi' : '<b>앞차기</b>Ap chagi';
    if (lab3.innerHTML !== kt) lab3.innerHTML = kt;
    if (C.kickW > 0) place(lab3, C.kickSide === 'l' ? L.footP : R.footP, 14, -50, C.kickW);
    else lab3.style.opacity = 0;
    rn.render(scene, cam);
    raf = requestAnimationFrame(frame);
  }
  // ---------- Dibujo de cada paso (arriba a la derecha) ----------
  var pic = document.getElementById('pic'), picImgs = document.getElementById('picImgs'), picNum = document.getElementById('picNum');
  function showPic(k) {
    var i = k === 'baro' ? 0 : k;
    var list = DIBUJOS[FID][i === 0 ? '0' : String(K[i].num || i)];
    picImgs.innerHTML = '';
    if (!list) { pic.style.display = 'none'; return; }
    pic.style.display = '';
    picImgs.className = 'n' + Math.min(4, list.length);
    list.forEach(function (d) {
      var im = document.createElement('img'); im.alt = ''; im.src = '/img/dibujos/' + d[0];
      picImgs.appendChild(im);
    });
    picNum.textContent = k === 'baro' ? '바로' : list.map(function (d) { return d[1]; }).join(' · ');
  }
  show(0);
  raf = requestAnimationFrame(frame);

  return function desmontar() {
    cancelAnimationFrame(raf);
    quitar.forEach(function (fn) { fn(); });
    scene.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    rn.dispose();
    rn.forceContextLoss();
    rn.domElement.remove();
    chips.innerHTML = '';
    picImgs.innerHTML = '';
  };
}
