// Las 10 formas (Taegeuk 1 a 8, Koryo y Keumgang): secuencia de movimientos, nombres en coreano
// y dibujos de cada paso. Sin dependencias de 3D: también se usa para el texto de cada página.
/* eslint-disable */
export var HP = Math.PI / 2;
export var FORMS = {};
FORMS[1] = { ko: '태극 1장', ro: 'Taegeuk Il Jang', rows: [[1, 2, 3, 4], [7, 8, 9, 10], [13, 14, 15, 16]], baro: 0, seq: [
  { m:'l', yaw: HP, st:'s', t:'low',   a:'l', es:'Girá a la izquierda: pie izquierdo adelante y bloqueo bajo con el brazo izquierdo.' },
  { m:'r', yaw: HP, st:'s', t:'punch', a:'r', es:'Paso adelante con el pie derecho y golpe al tronco con el puño derecho.' },
  { m:'r', yaw:-HP, st:'s', t:'low',   a:'r', es:'Giro de 180° por la derecha: pie derecho adelante y bloqueo bajo con el brazo derecho.' },
  { m:'l', yaw:-HP, st:'s', t:'punch', a:'l', es:'Paso adelante con el pie izquierdo y golpe al tronco con el puño izquierdo.' },
  { m:'l', yaw: 0,  st:'k', t:'low',   a:'l', es:'Girá a la izquierda hacia el frente: postura larga y bloqueo bajo con el brazo izquierdo.' },
  { m:null, yaw: 0, st:'k', t:'punch', a:'r', es:'Sin mover los pies, golpe al tronco con el puño derecho.' },
  { m:'r', yaw:-HP, st:'s', t:'in',    a:'l', es:'Girá a la derecha: pie derecho adelante y bloqueo medio hacia adentro con el brazo izquierdo.' },
  { m:'l', yaw:-HP, st:'s', t:'punch', a:'r', es:'Paso adelante con el pie izquierdo y golpe al tronco con el puño derecho.' },
  { m:'l', yaw: HP, st:'s', t:'in',    a:'r', es:'Giro de 180° por la izquierda: pie izquierdo adelante y bloqueo medio hacia adentro con el brazo derecho.' },
  { m:'r', yaw: HP, st:'s', t:'punch', a:'l', es:'Paso adelante con el pie derecho y golpe al tronco con el puño izquierdo.' },
  { m:'r', yaw: 0,  st:'k', t:'low',   a:'r', es:'Girá a la derecha hacia el frente: postura larga y bloqueo bajo con el brazo derecho.' },
  { m:null, yaw: 0, st:'k', t:'punch', a:'l', es:'Sin mover los pies, golpe al tronco con el puño izquierdo.' },
  { m:'l', yaw: HP, st:'s', t:'high',  a:'l', es:'Girá a la izquierda: pie izquierdo adelante y bloqueo alto con el brazo izquierdo.' },
  { m:'r', yaw: HP, st:'s', t:'punch', a:'r', kick:true, es:'Patada frontal con la pierna derecha, apoyás adelante y golpe al tronco con el puño derecho.' },
  { m:'r', yaw:-HP, st:'s', t:'high',  a:'r', es:'Giro de 180° por la derecha: pie derecho adelante y bloqueo alto con el brazo derecho.' },
  { m:'l', yaw:-HP, st:'s', t:'punch', a:'l', kick:true, es:'Patada frontal con la pierna izquierda, apoyás adelante y golpe al tronco con el puño izquierdo.' },
  { m:'l', yaw:-2*HP, st:'k', t:'low', a:'l', es:'Girá a la derecha, de vuelta hacia el inicio: postura larga y bloqueo bajo con el brazo izquierdo.' },
  { m:'r', yaw:-2*HP, st:'k', t:'punch', a:'r', es:'Paso adelante con el pie derecho, postura larga y golpe al tronco con el puño derecho. Con 기합 (kihap).' }
] };
FORMS[2] = { ko: '태극 2장', ro: 'Taegeuk I Jang', rows: [[1, 2, 3, 4], [7, 8, 9, 10], [13, 14]], baro: 4 * HP, seq: [
  { m:'l', yaw: HP, st:'s', t:'low',    a:'l', es:'Girá a la izquierda: pie izquierdo adelante y bloqueo bajo con el brazo izquierdo.' },
  { m:'r', yaw: HP, st:'k', t:'punch',  a:'r', es:'Paso adelante con el pie derecho en postura larga y golpe al tronco con el puño derecho.' },
  { m:'r', yaw:-HP, st:'s', t:'low',    a:'r', es:'Giro de 180° por la derecha: pie derecho adelante y bloqueo bajo con el brazo derecho.' },
  { m:'l', yaw:-HP, st:'k', t:'punch',  a:'l', es:'Paso adelante con el pie izquierdo en postura larga y golpe al tronco con el puño izquierdo.' },
  { m:'l', yaw: 0,  st:'s', t:'in',     a:'r', es:'Girá a la izquierda hacia el frente: pie izquierdo adelante y bloqueo medio hacia adentro con el brazo derecho.' },
  { m:'r', yaw: 0,  st:'s', t:'in',     a:'l', es:'Paso adelante con el pie derecho y bloqueo medio hacia adentro con el brazo izquierdo.' },
  { m:'l', yaw: HP, st:'s', t:'low',    a:'l', es:'Girá a la izquierda: pie izquierdo adelante y bloqueo bajo con el brazo izquierdo.' },
  { m:'r', yaw: HP, st:'k', t:'hpunch', a:'r', kick:true, es:'Patada frontal con la pierna derecha, apoyás en postura larga y golpe a la cara con el puño derecho.' },
  { m:'r', yaw:-HP, st:'s', t:'low',    a:'r', es:'Giro de 180° por la derecha: pie derecho adelante y bloqueo bajo con el brazo derecho.' },
  { m:'l', yaw:-HP, st:'k', t:'hpunch', a:'l', kick:true, es:'Patada frontal con la pierna izquierda, apoyás en postura larga y golpe a la cara con el puño izquierdo.' },
  { m:'l', yaw: 0,  st:'s', t:'high',   a:'l', es:'Girá a la izquierda hacia el frente: pie izquierdo adelante y bloqueo alto con el brazo izquierdo.' },
  { m:'r', yaw: 0,  st:'s', t:'high',   a:'r', es:'Paso adelante con el pie derecho y bloqueo alto con el brazo derecho.' },
  { m:'l', yaw: 3*HP, st:'s', t:'in',   a:'r', es:'Giro de 270° por la izquierda: pie izquierdo adelante y bloqueo medio hacia adentro con el brazo derecho.' },
  { m:'r', yaw: HP, st:'s', t:'in',     a:'l', es:'Giro de 180° por la derecha: pie derecho adelante y bloqueo medio hacia adentro con el brazo izquierdo.' },
  { m:'l', yaw: 2*HP, st:'s', t:'low',  a:'l', es:'Girá a la izquierda, de vuelta hacia el inicio: pie izquierdo adelante y bloqueo bajo con el brazo izquierdo.' },
  { m:'r', yaw: 2*HP, st:'s', t:'punch', a:'r', kick:true, es:'Patada frontal con la pierna derecha, apoyás adelante y golpe al tronco con el puño derecho.' },
  { m:'l', yaw: 2*HP, st:'s', t:'punch', a:'l', kick:true, es:'Patada frontal con la pierna izquierda, apoyás adelante y golpe al tronco con el puño izquierdo.' },
  { m:'r', yaw: 2*HP, st:'s', t:'punch', a:'r', kick:true, es:'Patada frontal con la pierna derecha, apoyás adelante y golpe al tronco con el puño derecho. Con 기합 (kihap).' }
] };
FORMS[3] = { ko: '태극 3장', ro: 'Taegeuk Sam Jang', rows: [[1, 2, 3, 4], [7, 8, 9, 10], [13, 14, 15, 16]], baro: 4 * HP, seq: [
  { m:'l', yaw: HP, st:'s', t:'low',     a:'l', es:'Girá a la izquierda: pie izquierdo adelante y bloqueo bajo con el brazo izquierdo.' },
  { m:'r', yaw: HP, st:'k', t:'dpunch',  a:'r', kick:true, es:'Patada frontal con la pierna derecha, apoyás en postura larga y doble golpe al tronco: derecha y después izquierda.' },
  { m:'r', yaw:-HP, st:'s', t:'low',     a:'r', es:'Giro de 180° por la derecha: pie derecho adelante y bloqueo bajo con el brazo derecho.' },
  { m:'l', yaw:-HP, st:'k', t:'dpunch',  a:'l', kick:true, es:'Patada frontal con la pierna izquierda, apoyás en postura larga y doble golpe al tronco: izquierda y después derecha.' },
  { m:'l', yaw: 0,  st:'s', t:'kstrike', a:'r', es:'Girá a la izquierda hacia el frente: pie izquierdo adelante y golpe al cuello con la mano derecha de cuchillo, de afuera hacia adentro.' },
  { m:'r', yaw: 0,  st:'s', t:'kstrike', a:'l', es:'Paso adelante con el pie derecho y golpe al cuello con la mano izquierda de cuchillo.' },
  { m:'l', yaw: HP, st:'d', t:'kblock',  a:'l', es:'Girá a la izquierda: postura atrás con el pie izquierdo adelante y bloqueo hacia afuera con la mano izquierda de cuchillo.' },
  { m:'l', yaw: HP, st:'k', t:'punch',   a:'r', es:'Adelantás el pie izquierdo a postura larga y golpe al tronco con el puño derecho.' },
  { m:'r', yaw:-HP, st:'d', t:'kblock',  a:'r', es:'Giro de 180° por la derecha: postura atrás con el pie derecho adelante y bloqueo hacia afuera con la mano derecha de cuchillo.' },
  { m:'r', yaw:-HP, st:'k', t:'punch',   a:'l', es:'Adelantás el pie derecho a postura larga y golpe al tronco con el puño izquierdo.' },
  { m:'l', yaw: 0,  st:'s', t:'in',      a:'r', es:'Girá a la izquierda hacia el frente: pie izquierdo adelante y bloqueo medio hacia adentro con el brazo derecho.' },
  { m:'r', yaw: 0,  st:'s', t:'in',      a:'l', es:'Paso adelante con el pie derecho y bloqueo medio hacia adentro con el brazo izquierdo.' },
  { m:'l', yaw: 3*HP, st:'s', t:'low',   a:'l', es:'Giro de 270° por la izquierda: pie izquierdo adelante y bloqueo bajo con el brazo izquierdo.' },
  { m:'r', yaw: 3*HP, st:'k', t:'dpunch', a:'r', kick:true, es:'Patada frontal con la pierna derecha, apoyás en postura larga y doble golpe al tronco: derecha y después izquierda.' },
  { m:'r', yaw: HP, st:'s', t:'low',     a:'r', es:'Giro de 180° por la derecha: pie derecho adelante y bloqueo bajo con el brazo derecho.' },
  { m:'l', yaw: HP, st:'k', t:'dpunch',  a:'l', kick:true, es:'Patada frontal con la pierna izquierda, apoyás en postura larga y doble golpe al tronco: izquierda y después derecha.' },
  { m:'l', yaw: 2*HP, st:'s', t:'lowpunch', a:'l', es:'Girá a la izquierda, de vuelta hacia el inicio: pie izquierdo adelante, bloqueo bajo izquierdo y golpe al tronco con el puño derecho.' },
  { m:'r', yaw: 2*HP, st:'s', t:'lowpunch', a:'r', es:'Paso adelante con el pie derecho, bloqueo bajo derecho y golpe al tronco con el puño izquierdo.' },
  { m:'l', yaw: 2*HP, st:'s', t:'lowpunch', a:'l', kick:true, es:'Patada frontal con la pierna izquierda, apoyás adelante, bloqueo bajo izquierdo y golpe al tronco con el puño derecho.' },
  { m:'r', yaw: 2*HP, st:'s', t:'lowpunch', a:'r', kick:true, es:'Patada frontal con la pierna derecha, apoyás adelante, bloqueo bajo derecho y golpe al tronco con el puño izquierdo. Con 기합 (kihap).' }
] };
FORMS[4] = { ko: '태극 4장', ro: 'Taegeuk Sa Jang', count: 21, rows: [[1, 2, 3, 4], [15, 16, 17, 18], [9, 10, 11, 12]], baro: 4 * HP, seq: [
  { m:'l', yaw: HP, st:'d', t:'kguard', a:'l', es:'Girá a la izquierda: postura atrás con el pie izquierdo adelante y bloqueo de guardia con las dos manos de cuchillo.' },
  { m:'r', yaw: HP, st:'k', t:'spear',  a:'r', es:'Paso adelante con el pie derecho en postura larga: la mano izquierda presiona hacia abajo y la derecha pica con la punta de los dedos.' },
  { m:'r', yaw:-HP, st:'d', t:'kguard', a:'r', es:'Giro de 180° por la derecha: postura atrás con el pie derecho adelante y bloqueo de guardia con las dos manos de cuchillo.' },
  { m:'l', yaw:-HP, st:'k', t:'spear',  a:'l', es:'Paso adelante con el pie izquierdo en postura larga: la mano derecha presiona hacia abajo y la izquierda pica con la punta de los dedos.' },
  { m:'l', yaw: 0,  st:'k', t:'jebi',   a:'l', es:'Girá a la izquierda hacia el frente en postura larga: la mano izquierda bloquea arriba y la derecha golpea al cuello.' },
  { m:'r', yaw: 0,  st:'k', t:'punch',  a:'l', kick:true, es:'Patada frontal con la pierna derecha, apoyás en postura larga y golpe al tronco con el puño izquierdo.' },
  { num:'7a', m:'l', yaw: 0, st:'s', t:'guard', a:null, kick:true, side:true, hold:0.35, es:'Patada lateral con la pierna izquierda y apoyás adelante.' },
  { num:'7b', m:'r', yaw: 0, st:'d', t:'kguard', a:'r', kick:true, side:true, es:'Patada lateral con la pierna derecha, apoyás en postura atrás y bloqueo de guardia con las dos manos de cuchillo.' },
  { num:'8', m:'r', rearMove:true, yaw: 3*HP, st:'d', t:'oblock', a:'l', es:'Giro de 270° por la izquierda moviendo el pie derecho: postura atrás con el pie izquierdo adelante y bloqueo medio hacia afuera con el brazo izquierdo.' },
  { num:'9', m:null, kick:'r', yaw: 3*HP, st:'d', t:'in', a:'r', es:'Patada frontal con la pierna derecha y la volvés atrás: misma postura y bloqueo medio hacia adentro con el brazo derecho.' },
  { num:'10', m:null, front:'r', yaw: HP, st:'d', t:'oblock', a:'r', es:'Giro de 180° en el lugar por la derecha: postura atrás con el pie derecho adelante y bloqueo medio hacia afuera con el brazo derecho.' },
  { num:'11', m:null, kick:'l', yaw: HP, st:'d', t:'in', a:'l', es:'Patada frontal con la pierna izquierda y la volvés atrás: misma postura y bloqueo medio hacia adentro con el brazo izquierdo.' },
  { num:'12', m:'l', yaw: 2*HP, st:'k', t:'jebi', a:'l', es:'Girá a la izquierda, de vuelta hacia el inicio, en postura larga: la mano izquierda bloquea arriba y la derecha golpea al cuello.' },
  { num:'13', m:'r', yaw: 2*HP, st:'k', t:'backfist', a:'r', kick:true, es:'Patada frontal con la pierna derecha, apoyás en postura larga y golpe de revés con el puño derecho a la cara.' },
  { num:'14', m:'l', yaw: 3*HP, st:'s', t:'in', a:'l', es:'Girá a la izquierda: pie izquierdo adelante y bloqueo medio hacia adentro con el brazo izquierdo.' },
  { num:'15', m:null, yaw: 3*HP, st:'s', t:'punch', a:'r', es:'Sin mover los pies, golpe al tronco con el puño derecho.' },
  { num:'16', m:null, front:'r', yaw: HP, st:'s', t:'in', a:'r', es:'Giro de 180° en el lugar por la derecha: pie derecho adelante y bloqueo medio hacia adentro con el brazo derecho.' },
  { num:'17', m:null, yaw: HP, st:'s', t:'punch', a:'l', es:'Sin mover los pies, golpe al tronco con el puño izquierdo.' },
  { num:'18', m:'l', yaw: 2*HP, st:'k', t:'in', a:'l', es:'Girá a la izquierda hacia el inicio en postura larga y bloqueo medio hacia adentro con el brazo izquierdo.' },
  { num:'19', m:null, yaw: 2*HP, st:'k', t:'dpunch', a:'r', es:'Sin mover los pies, doble golpe al tronco: derecha y después izquierda.' },
  { num:'20', m:'r', yaw: 2*HP, st:'k', t:'in', a:'r', es:'Paso adelante con el pie derecho en postura larga y bloqueo medio hacia adentro con el brazo derecho.' },
  { num:'21', m:null, yaw: 2*HP, st:'k', t:'dpunch', a:'l', es:'Sin mover los pies, doble golpe al tronco: izquierda y después derecha. Con 기합 (kihap).' }
] };
var SKH = ['옆차기 + 메주먹바깥치기 + ', 'Yeop chagi + mejumeok bakkat chigi + '];
FORMS[5] = { ko: '태극 5장', ro: 'Taegeuk O Jang', rows: [[1, 2, 3, 4], [15, 16, 17, 18], [9, 10, 11, 12]], baro: 4 * HP, seq: [
  { m:'l', yaw: HP, st:'k', t:'low',    a:'l', es:'Girá a la izquierda en postura larga y bloqueo bajo con el brazo izquierdo.' },
  { m:'l', yaw: 0,  st:'w', t:'hammer', a:'l', es:'Retirás el pie izquierdo hacia el derecho, mirando al frente, y golpe de martillo hacia abajo con el puño izquierdo al costado.' },
  { m:'r', yaw:-HP, st:'k', t:'low',    a:'r', es:'Girá a la derecha en postura larga y bloqueo bajo con el brazo derecho.' },
  { m:'r', yaw: 0,  st:'w', t:'hammer', a:'r', es:'Retirás el pie derecho hacia el izquierdo, mirando al frente, y golpe de martillo hacia abajo con el puño derecho al costado.' },
  { m:'l', yaw: 0,  st:'k', t:'inin',   a:'l', es:'Paso adelante con el pie izquierdo en postura larga: bloqueo medio hacia adentro con el brazo izquierdo y después con el derecho.' },
  { m:'r', yaw: 0,  st:'k', t:'bfin',   a:'r', kick:true, es:'Patada frontal derecha, apoyás en postura larga: golpe de revés con el puño derecho y bloqueo medio hacia adentro con el izquierdo.' },
  { m:'l', yaw: 0,  st:'k', t:'bfin',   a:'l', kick:true, es:'Patada frontal izquierda, apoyás en postura larga: golpe de revés con el puño izquierdo y bloqueo medio hacia adentro con el derecho.' },
  { m:'r', yaw: 0,  st:'k', t:'backfist', a:'r', es:'Paso adelante con el pie derecho en postura larga y golpe de revés con el puño derecho.' },
  { m:'l', yaw: 3*HP, st:'d', t:'kblock', a:'l', es:'Giro de 270° por la izquierda: postura atrás con el pie izquierdo adelante y bloqueo hacia afuera con la mano izquierda de cuchillo.' },
  { m:'r', yaw: 3*HP, st:'k', t:'elbow',  a:'r', es:'Paso adelante con el pie derecho en postura larga y golpe circular con el codo derecho.' },
  { m:'r', yaw: HP, st:'d', t:'kblock', a:'r', es:'Giro de 180° por la derecha: postura atrás con el pie derecho adelante y bloqueo hacia afuera con la mano derecha de cuchillo.' },
  { m:'l', yaw: HP, st:'k', t:'elbow',  a:'l', es:'Paso adelante con el pie izquierdo en postura larga y golpe circular con el codo izquierdo.' },
  { m:'l', yaw: 2*HP, st:'k', t:'lowin', a:'l', es:'Girá a la izquierda, de vuelta hacia el inicio: bloqueo bajo izquierdo y bloqueo medio hacia adentro con el brazo derecho.' },
  { m:'r', yaw: 2*HP, st:'k', t:'lowin', a:'r', kick:true, es:'Patada frontal derecha, apoyás en postura larga: bloqueo bajo derecho y bloqueo medio hacia adentro con el brazo izquierdo.' },
  { m:'l', yaw: 3*HP, st:'k', t:'high', a:'l', es:'Girá a la izquierda en postura larga y bloqueo alto con el brazo izquierdo.' },
  { m:'r', yaw: 3*HP, st:'k', t:'etarget', a:'l', kick:true, side:true, kh:'r', pre:SKH, es:'Patada lateral derecha junto con golpe de martillo hacia afuera con el puño derecho; apoyás en postura larga y golpeás con el codo izquierdo contra la palma derecha.' },
  { m:'r', yaw: HP, st:'k', t:'high', a:'r', es:'Giro de 180° por la derecha en postura larga y bloqueo alto con el brazo derecho.' },
  { m:'l', yaw: HP, st:'k', t:'etarget', a:'r', kick:true, side:true, kh:'l', pre:SKH, es:'Patada lateral izquierda junto con golpe de martillo hacia afuera con el puño izquierdo; apoyás en postura larga y golpeás con el codo derecho contra la palma izquierda.' },
  { m:'l', yaw: 2*HP, st:'k', t:'lowin', a:'l', es:'Girá a la izquierda hacia el inicio: bloqueo bajo izquierdo y bloqueo medio hacia adentro con el brazo derecho.' },
  { m:'r', yaw: 2*HP, st:'x', t:'backfist', a:'r', kick:true, pre:['앞차기 + 뛰어 ', 'Ap chagi + ttwieo '], es:'Patada frontal derecha y salto adelante a postura cruzada (pie izquierdo detrás del derecho) con golpe de revés derecho. Con 기합 (kihap).' }
] };
FORMS[6] = { ko: '태극 6장', ro: 'Taegeuk Yuk Jang', count: 19, rows: [[1, 2, 3, 4], [7, 8, 9, 10], [14, 15, 16, 17]], baro: 8 * HP, seq: [
  { m:'l', yaw: HP, st:'k', t:'low',    a:'l', es:'Girá a la izquierda en postura larga y bloqueo bajo con el brazo izquierdo.' },
  { m:'r', rearMove:true, kick:true, yaw: HP, st:'d', t:'oblock', a:'l', es:'Patada frontal derecha y la volvés atrás: postura atrás con el pie izquierdo adelante y bloqueo medio hacia afuera con el brazo izquierdo.' },
  { m:'r', yaw:-HP, st:'k', t:'low',    a:'r', es:'Giro de 180° por la derecha en postura larga y bloqueo bajo con el brazo derecho.' },
  { m:'l', rearMove:true, kick:true, yaw:-HP, st:'d', t:'oblock', a:'r', es:'Patada frontal izquierda y la volvés atrás: postura atrás con el pie derecho adelante y bloqueo medio hacia afuera con el brazo derecho.' },
  { m:'l', yaw: 0,  st:'k', t:'twist',  a:'r', es:'Girá a la izquierda hacia el frente en postura larga y bloqueo con torsión de la mano derecha de cuchillo a la altura de la cara.' },
  { num:'6a', m:'r', yaw: 0, st:'s', t:'guard', a:null, kick:true, round:true, hold:0.3, koT:['오른 돌려차기','Oreun dollyeo chagi'], es:'Patada circular alta con la pierna derecha y apoyás el pie derecho adelante.' },
  { num:'6b', m:'l', yaw: HP, st:'k', t:'ohp', a:'l', es:'Girá a la izquierda en postura larga: bloqueo alto hacia afuera con el brazo izquierdo y golpe al tronco con el puño derecho.' },
  { num:'7', m:'r', yaw: HP, st:'k', t:'punch', a:'l', kick:true, es:'Patada frontal derecha, apoyás en postura larga y golpe al tronco con el puño izquierdo.' },
  { num:'8', m:'r', yaw: 3*HP, st:'k', t:'ohp', a:'r', es:'Giro de 180° moviendo el pie derecho, en postura larga: bloqueo alto hacia afuera con el brazo derecho y golpe al tronco con el puño izquierdo.' },
  { num:'9', m:'l', yaw: 3*HP, st:'k', t:'punch', a:'r', kick:true, es:'Patada frontal izquierda, apoyás en postura larga y golpe al tronco con el puño derecho.' },
  { num:'10', m:'l', yaw: 4*HP, st:'p', t:'openlow', a:'l', slow:true, es:'Girá a la izquierda hacia el frente en postura paralela y bloqueo bajo abriendo los dos brazos, despacio.' },
  { num:'11', m:'r', yaw: 4*HP, st:'k', t:'twist', a:'l', es:'Paso adelante con el pie derecho en postura larga y bloqueo con torsión de la mano izquierda de cuchillo a la altura de la cara.' },
  { num:'12a', m:'l', yaw: 4*HP, st:'s', t:'guard', a:null, kick:true, round:true, hold:0.3, koT:['왼 돌려차기 · 기합','Oen dollyeo chagi · kihap'], es:'Patada circular alta con la pierna izquierda, con 기합 (kihap), y apoyás el pie izquierdo adelante.' },
  { num:'12b', m:'r', yaw: 7*HP, st:'k', t:'low', a:'r', es:'Giro de 270° por la izquierda moviendo el pie derecho: postura larga y bloqueo bajo con el brazo derecho.' },
  { num:'13', m:'l', rearMove:true, kick:true, yaw: 7*HP, st:'d', t:'oblock', a:'r', es:'Patada frontal izquierda y la volvés atrás: postura atrás con el pie derecho adelante y bloqueo medio hacia afuera con el brazo derecho.' },
  { num:'14', m:'l', yaw: 9*HP, st:'k', t:'low', a:'l', es:'Giro de 180° por la izquierda moviendo el pie izquierdo: postura larga y bloqueo bajo con el brazo izquierdo.' },
  { num:'15', m:'r', rearMove:true, kick:true, yaw: 9*HP, st:'d', t:'oblock', a:'l', es:'Patada frontal derecha y la volvés atrás: postura atrás con el pie izquierdo adelante y bloqueo medio hacia afuera con el brazo izquierdo.' },
  { num:'16', m:'r', rearMove:true, yaw: 8*HP, st:'d', t:'kguard', a:'l', es:'Girá a la derecha hacia el frente moviendo el pie derecho: postura atrás con el pie izquierdo adelante y bloqueo de guardia con las dos manos de cuchillo.' },
  { num:'17', m:'l', rearMove:true, yaw: 8*HP, st:'d', t:'kguard', a:'r', es:'Paso atrás con el pie izquierdo: postura atrás con el pie derecho adelante y bloqueo de guardia con las dos manos de cuchillo.' },
  { num:'18', m:'r', rearMove:true, yaw: 8*HP, st:'k', t:'palmp', a:'l', es:'Paso atrás con el pie derecho en postura larga: bloqueo hacia adentro con la palma izquierda y golpe al tronco con el puño derecho.' },
  { num:'19', m:'l', rearMove:true, yaw: 8*HP, st:'k', t:'palmp', a:'r', es:'Paso atrás con el pie izquierdo en postura larga: bloqueo hacia adentro con la palma derecha y golpe al tronco con el puño izquierdo.' }
] };
var KNEE = ['무릎치기 + 뛰어 ', 'Mureup chigi + ttwieo '], TGT = ['표적차기 + ', 'Pyojeok chagi + '];
FORMS[7] = { ko: '태극 7장', ro: 'Taegeuk Chil Jang', rows: [[1, 2, 3, 4], [7, 8, 9, 10], [14, 15, 17, 18]], baro: 4 * HP, seq: [
  { m:'l', yaw: HP, st:'b', t:'palm', a:'r', es:'Girá a la izquierda en postura de tigre y bloqueo hacia adentro con la palma derecha.' },
  { m:'r', rearMove:true, kick:true, yaw: HP, st:'b', t:'in', a:'l', es:'Patada frontal derecha y la volvés atrás: postura de tigre y bloqueo medio hacia adentro con el brazo izquierdo.' },
  { m:'r', yaw:-HP, st:'b', t:'palm', a:'l', es:'Girá a la derecha en postura de tigre y bloqueo hacia adentro con la palma izquierda.' },
  { m:'l', rearMove:true, kick:true, yaw:-HP, st:'b', t:'in', a:'r', es:'Patada frontal izquierda y la volvés atrás: postura de tigre y bloqueo medio hacia adentro con el brazo derecho.' },
  { m:'l', yaw: 0, st:'d', t:'klow', a:'l', es:'Girá a la izquierda hacia el frente: postura atrás y bloqueo bajo con las dos manos de cuchillo.' },
  { m:'r', yaw: 0, st:'d', t:'klow', a:'r', es:'Paso adelante con el pie derecho: postura atrás y bloqueo bajo con las dos manos de cuchillo.' },
  { m:'l', yaw: HP, st:'b', t:'apalm', a:'r', es:'Girá a la izquierda en postura de tigre: bloqueo hacia adentro con la palma derecha, con el puño izquierdo bajo el codo.' },
  { m:null, yaw: HP, st:'b', t:'aback', a:'r', tw:-0.3, es:'Sin mover los pies, girando el torso, golpe de revés con el puño derecho y el puño izquierdo bajo el codo derecho.' },
  { m:'r', yaw:-HP, st:'b', t:'apalm', a:'l', es:'Giro de 180° por la derecha en postura de tigre: bloqueo hacia adentro con la palma izquierda, con el puño derecho bajo el codo.' },
  { m:null, yaw:-HP, st:'b', t:'aback', a:'l', tw:0.3, es:'Sin mover los pies, girando el torso, golpe de revés con el puño izquierdo y el puño derecho bajo el codo izquierdo.' },
  { m:'l', yaw: 0, st:'m', t:'bojumeok', a:'l', slow:true, es:'Girá a la izquierda hacia el frente, juntás el pie izquierdo al derecho y cubrís el puño derecho con la mano izquierda delante del mentón, despacio.' },
  { m:'l', yaw: 0, st:'k', t:'gawi2', a:'l', es:'Paso adelante con el pie izquierdo en postura larga y dos bloqueos en tijera.' },
  { m:'r', yaw: 0, st:'k', t:'gawi2', a:'r', es:'Paso adelante con el pie derecho en postura larga y dos bloqueos en tijera.' },
  { m:'l', yaw: 3*HP, st:'k', t:'wedge', a:'l', es:'Giro de 270° por la izquierda en postura larga y bloqueo medio abriendo los dos brazos.' },
  { m:'r', kick:true, knee:true, kh:'knee', yaw: 3*HP, st:'x', t:'uppercut', a:'r', pre:KNEE, es:'Tomás la cabeza del rival y rodillazo con la pierna derecha; saltás adelante a postura cruzada y golpe doble con los puños hacia arriba.' },
  { m:'l', rearMove:true, yaw: 3*HP, st:'k', t:'xlow', a:'r', es:'El pie izquierdo va atrás a postura larga y bloqueo bajo con los puños cruzados.' },
  { m:'r', yaw: HP, st:'k', t:'wedge', a:'r', es:'Giro de 180° por la derecha en postura larga y bloqueo medio abriendo los dos brazos.' },
  { m:'l', kick:true, knee:true, kh:'knee', yaw: HP, st:'x', t:'uppercut', a:'l', pre:KNEE, es:'Rodillazo con la pierna izquierda; saltás adelante a postura cruzada y golpe doble con los puños hacia arriba.' },
  { m:'r', rearMove:true, yaw: HP, st:'k', t:'xlow', a:'l', es:'El pie derecho va atrás a postura larga y bloqueo bajo con los puños cruzados.' },
  { m:'l', yaw: 2*HP, st:'s', t:'oback', a:'l', es:'Girá a la izquierda, de vuelta hacia el inicio: pie izquierdo adelante y golpe de revés hacia afuera con el puño izquierdo.' },
  { m:'r', kick:true, target:true, kh:'tr', kickYaw: 2*HP, yaw: 3*HP, st:'j', t:'setarget', a:'r', look:-HP, pre:TGT, es:'Patada derecha contra la palma izquierda; apoyás en postura de jinete y golpeás con el codo derecho contra la palma izquierda.' },
  { m:'l', rearMove:true, yaw: 2*HP, st:'s', t:'oback', a:'r', es:'Acercás el pie izquierdo: pie derecho adelante y golpe de revés hacia afuera con el puño derecho.' },
  { m:'l', kick:true, target:true, kh:'tl', kickYaw: 2*HP, yaw: HP, st:'j', t:'setarget', a:'l', look:HP, pre:TGT, es:'Patada izquierda contra la palma derecha; apoyás en postura de jinete y golpeás con el codo izquierdo contra la palma derecha.' },
  { m:null, yaw: HP, st:'j', t:'kside', a:'l', look:HP, es:'Sin mover los pies, bloqueo lateral con la mano izquierda de cuchillo.' },
  { m:'r', yaw: 3*HP, st:'j', t:'spunch', a:'r', look:-HP, es:'Tirás con la mano izquierda, paso adelante con el pie derecho en postura de jinete y golpe lateral con el puño derecho. Con 기합 (kihap).' }
] };
FORMS[8] = { ko: '태극 8장', ro: 'Taegeuk Pal Jang', count: 24, rows: [[1, 2, 3, 4], [12, 13, 15, 16], [21, 22, 24, 25]], baro: 0, seq: [
  { num:'1a', m:'l', yaw: 0, st:'d', t:'aoblock', a:'l', es:'Paso adelante con el pie izquierdo: postura atrás y bloqueo medio hacia afuera con el brazo izquierdo, acompañado por el puño derecho.' },
  { num:'1b', m:'l', yaw: 0, st:'k', t:'punch', a:'r', es:'Adelantás el pie izquierdo a postura larga y golpe al tronco con el puño derecho.' },
  { num:'2', m:'l', kick:true, dbl:true, jump:0.45, kl:['두발당성앞차기','Dubal dangseong ap chagi'], yaw: 0, st:'k', t:'indp', a:'l', pre:['두발당성앞차기 · 기합 + ', 'Dubal dangseong ap chagi · kihap + '], es:'Doble patada frontal saltando: derecha y en el aire izquierda, con 기합 (kihap). Apoyás en postura larga: bloqueo medio hacia adentro con el brazo izquierdo y doble golpe, derecha e izquierda.' },
  { num:'3', m:'r', yaw: 0, st:'k', t:'punch', a:'r', es:'Paso adelante con el pie derecho en postura larga y golpe al tronco con el puño derecho.' },
  { num:'4', m:'l', rearMove:true, yaw: HP, st:'k', t:'mountain', a:'r', tw:-HP, look:-2.51, es:'Girás moviendo el pie izquierdo: postura larga hacia la izquierda, torso de costado y mirada hacia atrás; bloqueo de montaña con el brazo derecho alto y el izquierdo bajo.' },
  { num:'5', m:null, front:'l', yaw:-HP, st:'k', t:'pupper', a:'r', slow:true, es:'Sin mover los pies, girás 180° y, despacio, tirás con la mano izquierda hacia el hombro derecho mientras el puño derecho golpea al mentón.' },
  { num:'6a', m:'l', yaw:-HP, st:'c', t:'same', a:null, hold:0.3, koT:['앞꼬아서기','Ap kkoa seogi'], es:'Cruzás el pie izquierdo por delante del derecho.' },
  { num:'6b', m:'r', rearMove:true, yaw:-HP, st:'k', t:'mountain', a:'l', tw:HP, look:2.51, es:'El pie derecho va hacia el otro lado: postura larga, torso de costado y mirada hacia atrás; bloqueo de montaña con el brazo izquierdo alto y el derecho bajo.' },
  { num:'7', m:null, front:'r', yaw: HP, st:'k', t:'pupper', a:'l', slow:true, es:'Sin mover los pies, girás 180° y, despacio, tirás con la mano derecha hacia el hombro izquierdo mientras el puño izquierdo golpea al mentón.' },
  { num:'8', m:'r', rearMove:true, yaw: 0, st:'d', t:'kguard', a:'l', es:'Girás hacia el frente moviendo el pie derecho: postura atrás y bloqueo de guardia con las dos manos de cuchillo.' },
  { num:'9', m:'l', yaw: 0, st:'k', t:'punch', a:'r', es:'Adelantás el pie izquierdo a postura larga y golpe al tronco con el puño derecho.' },
  { num:'10a', m:null, kick:'r', yaw: 0, st:'k', t:'same', a:null, hold:0.3, koT:['앞차기','Ap chagi'], es:'Patada frontal derecha y el pie vuelve a su lugar.' },
  { num:'10b', m:'l', rearMove:true, yaw: 0, st:'b', t:'palm', a:'r', es:'El pie izquierdo va atrás a postura de tigre y bloqueo hacia adentro con la palma derecha.' },
  { num:'11', m:'l', yaw: HP, st:'b', t:'kguard', a:'l', es:'Girá a la izquierda en postura de tigre y bloqueo de guardia con las dos manos de cuchillo.' },
  { num:'12', m:'l', kick:true, yaw: HP, st:'k', t:'punch', a:'r', es:'Patada frontal con la pierna de adelante, apoyás en postura larga y golpe al tronco con el puño derecho.' },
  { num:'13', m:'l', yaw: HP, st:'b', t:'palm', a:'l', es:'Retirás el pie izquierdo a postura de tigre y bloqueo hacia adentro con la palma izquierda.' },
  { num:'14', m:'r', yaw:-HP, st:'b', t:'kguard', a:'r', es:'Giro de 180° por la derecha en postura de tigre y bloqueo de guardia con las dos manos de cuchillo.' },
  { num:'15', m:'r', kick:true, yaw:-HP, st:'k', t:'punch', a:'l', es:'Patada frontal con la pierna de adelante, apoyás en postura larga y golpe al tronco con el puño izquierdo.' },
  { num:'16', m:'r', yaw:-HP, st:'b', t:'palm', a:'r', es:'Retirás el pie derecho a postura de tigre y bloqueo hacia adentro con la palma derecha.' },
  { num:'17', m:'r', yaw:-2*HP, st:'d', t:'alow', a:'r', es:'Girá a la derecha, hacia el inicio: postura atrás y bloqueo bajo con el brazo derecho, acompañado por el puño izquierdo.' },
  { num:'18', m:'r', kick:true, dbl:true, jump:0.45, kl:['뛰어앞차기','Ttwieo ap chagi'], yaw:-2*HP, st:'k', t:'indp', a:'r', pre:['앞차기 + 뛰어앞차기 · 기합 + ', 'Ap chagi + ttwieo ap chagi · kihap + '], es:'Patada frontal izquierda y enseguida patada frontal derecha saltando, con 기합 (kihap). Apoyás en postura larga: bloqueo medio hacia adentro con el brazo derecho y doble golpe, izquierda y derecha.' },
  { num:'19', m:'l', yaw: HP, st:'d', t:'kblock', a:'l', es:'Giro de 270° por la izquierda: postura atrás y bloqueo hacia afuera con la mano izquierda de cuchillo.' },
  { num:'20', m:'l', yaw: HP, st:'k', t:'elbowsolo', a:'r', es:'Adelantás el pie izquierdo a postura larga y golpe circular con el codo derecho; la mano izquierda vuelve a la cadera.' },
  { num:'21', m:null, yaw: HP, st:'k', t:'bfp', a:'r', es:'Sin mover los pies, golpe de revés con el puño derecho y golpe al tronco con el puño izquierdo.' },
  { num:'22', m:'r', yaw:-HP, st:'d', t:'kblock', a:'r', es:'Giro de 180° por la derecha: postura atrás y bloqueo hacia afuera con la mano derecha de cuchillo.' },
  { num:'23', m:'r', yaw:-HP, st:'k', t:'elbowsolo', a:'l', es:'Adelantás el pie derecho a postura larga y golpe circular con el codo izquierdo; la mano derecha vuelve a la cadera.' },
  { num:'24', m:null, yaw:-HP, st:'k', t:'bfp', a:'l', es:'Sin mover los pies, golpe de revés con el puño izquierdo y golpe al tronco con el puño derecho.' }
] };
var V0 = -4 * HP; // mirando al frente en la segunda línea
FORMS[9] = { ko: '고려', ro: 'Koryo', count: 30, ready: 'tong', rows: [[1, 2, 3, 4, 5, 6, 7, 8], [16, 17, 22, 23, 24, 29]], baro: 0, seq: [
  { num:'1', m:'l', yaw: HP, st:'d', t:'kguard', a:'l', es:'Girá a la izquierda: postura atrás y bloqueo de guardia con las dos manos de cuchillo.' },
  { num:'2', m:'r', kick:true, side:true, rep:true, kh:'guard', yaw: HP, st:'k', t:'kout', a:'r', pre:['거듭옆차기 + ', 'Geodeup yeop chagi + '], es:'Patada lateral derecha baja y enseguida alta; apoyás en postura larga y golpe hacia afuera con la mano derecha de cuchillo al cuello.' },
  { num:'3', m:null, yaw: HP, st:'k', t:'punch', a:'l', es:'Sin mover los pies, golpe al tronco con el puño izquierdo.' },
  { num:'4', m:'r', rearMove:true, yaw: HP, st:'d', t:'in', a:'r', es:'El pie derecho va atrás a postura atrás y bloqueo medio hacia adentro con el brazo derecho.' },
  { num:'5', m:'r', yaw:-HP, st:'d', t:'kguard', a:'r', es:'Giro de 180° por la derecha: postura atrás y bloqueo de guardia con las dos manos de cuchillo.' },
  { num:'6', m:'l', kick:true, side:true, rep:true, kh:'guard', yaw:-HP, st:'k', t:'kout', a:'l', pre:['거듭옆차기 + ', 'Geodeup yeop chagi + '], es:'Patada lateral izquierda baja y enseguida alta; apoyás en postura larga y golpe hacia afuera con la mano izquierda de cuchillo al cuello.' },
  { num:'7', m:null, yaw:-HP, st:'k', t:'punch', a:'r', es:'Sin mover los pies, golpe al tronco con el puño derecho.' },
  { num:'8', m:'l', rearMove:true, yaw:-HP, st:'d', t:'in', a:'l', es:'El pie izquierdo va atrás a postura atrás y bloqueo medio hacia adentro con el brazo izquierdo.' },
  { num:'9', m:'l', yaw: 0, st:'k', t:'klarc', a:'l', es:'Girá hacia el frente en postura larga: bloqueo bajo con la mano izquierda de cuchillo y golpe al cuello con la mano derecha en arco.' },
  { num:'10', m:'r', kick:true, yaw: 0, st:'k', t:'klarc', a:'r', es:'Patada frontal derecha y apoyás en postura larga: bloqueo bajo con la mano derecha de cuchillo y golpe al cuello con la mano izquierda en arco.' },
  { num:'11', m:'l', kick:true, yaw: 0, st:'k', t:'klarc', a:'l', pre:['앞차기 + 기합 · ', 'Ap chagi + kihap · '], es:'Patada frontal izquierda y apoyás en postura larga: bloqueo bajo con la mano izquierda de cuchillo y golpe al cuello con la mano derecha en arco. Con 기합 (kihap).' },
  { num:'12', m:'r', kick:true, yaw: 0, st:'k', t:'kbreak', a:'r', es:'Patada frontal derecha y apoyás en postura larga: quiebre de rodilla, la mano derecha toma desde abajo y la izquierda presiona.' },
  { num:'13', m:'l', rearMove:true, yaw:-2*HP, st:'k', t:'wedge', a:'r', es:'Giro de 180° moviendo el pie izquierdo: postura larga y bloqueo medio abriendo los dos brazos.' },
  { num:'14', m:'l', kick:true, yaw:-2*HP, st:'k', t:'kbreak', a:'l', es:'Patada frontal izquierda y apoyás en postura larga: quiebre de rodilla, la mano izquierda toma desde abajo y la derecha presiona.' },
  { num:'15', m:'l', yaw:-2*HP, st:'s', t:'wedge', a:'l', es:'Retirás el pie izquierdo a postura corta y bloqueo medio abriendo los dos brazos.' },
  { num:'16', m:'r', yaw: V0, st:'j', t:'kside', a:'l', look:HP, es:'Girás hacia el frente en postura de jinete, mirando a la izquierda, y bloqueo lateral con la mano izquierda de cuchillo.' },
  { num:'17', m:null, yaw: V0, st:'j', t:'ptarget', a:'r', look:HP, es:'Sin mover los pies, el puño derecho golpea contra la palma izquierda.' },
  { num:'18a', m:'r', yaw: V0, st:'c', t:'same', a:null, look:HP, hold:0.3, koT:['앞꼬아서기','Ap kkoa seogi'], es:'El pie derecho cruza por delante del izquierdo.' },
  { num:'18b', m:'l', rearMove:true, kick:true, side:true, kh:'guard', kickYaw: V0 + HP, yaw: V0 - HP, st:'k', t:'lspear', a:'l', es:'Patada lateral izquierda; girás 180° y apoyás en postura larga hacia el otro lado: punta de dedos baja con la mano izquierda, palma arriba, y la derecha al hombro izquierdo.' },
  { num:'19', m:'r', yaw: V0 - HP, st:'s', t:'low', a:'r', es:'Retirás el pie derecho a postura corta y bloqueo bajo con el brazo derecho.' },
  { num:'20a', m:'l', yaw: V0 - HP, st:'s', t:'press', a:'l', es:'Paso adelante con el pie izquierdo y bloqueo presionando hacia abajo con la palma izquierda.' },
  { num:'20b', m:'r', yaw: V0, st:'j', t:'selbow', a:'r', look:-HP, es:'Paso adelante con el pie derecho girando a postura de jinete: codazo lateral derecho empujado por la mano izquierda.' },
  { num:'21', m:null, yaw: V0, st:'j', t:'kside', a:'r', look:-HP, es:'Sin mover los pies, bloqueo lateral con la mano derecha de cuchillo.' },
  { num:'22', m:null, yaw: V0, st:'j', t:'ptarget', a:'l', look:-HP, es:'Sin mover los pies, el puño izquierdo golpea contra la palma derecha.' },
  { num:'23a', m:'l', yaw: V0, st:'c', t:'same', a:null, look:-HP, hold:0.3, koT:['앞꼬아서기','Ap kkoa seogi'], es:'El pie izquierdo cruza por delante del derecho.' },
  { num:'23b', m:'r', rearMove:true, kick:true, side:true, kh:'guard', kickYaw: V0 - HP, yaw: V0 + HP, st:'k', t:'lspear', a:'r', es:'Patada lateral derecha; girás 180° y apoyás en postura larga hacia el otro lado: punta de dedos baja con la mano derecha, palma arriba, y la izquierda al hombro derecho.' },
  { num:'24', m:'l', yaw: V0 + HP, st:'s', t:'low', a:'l', es:'Retirás el pie izquierdo a postura corta y bloqueo bajo con el brazo izquierdo.' },
  { num:'25a', m:'r', yaw: V0 + HP, st:'s', t:'press', a:'r', es:'Paso adelante con el pie derecho y bloqueo presionando hacia abajo con la palma derecha.' },
  { num:'25b', m:'l', yaw: V0, st:'j', t:'selbow', a:'l', look:HP, es:'Paso adelante con el pie izquierdo girando a postura de jinete: codazo lateral izquierdo empujado por la mano derecha.' },
  { num:'26', m:'r', yaw: V0, st:'m', t:'hamtgt', a:'l', slow:true, es:'Juntás el pie derecho al izquierdo; los brazos suben por encima de la cabeza y bajan despacio hasta que el puño izquierdo golpea la palma derecha.' },
  { num:'27', m:'l', yaw:-2*HP, st:'k', t:'koutklow', a:'l', es:'Giro de 180° por la izquierda en postura larga: golpe hacia afuera con la mano izquierda de cuchillo y bloqueo bajo con la misma mano.' },
  { num:'28', m:'r', yaw:-2*HP, st:'k', t:'kinklow', a:'r', es:'Paso adelante en postura larga: golpe hacia adentro con la mano derecha de cuchillo al cuello y bloqueo bajo con la misma mano.' },
  { num:'29', m:'l', yaw:-2*HP, st:'k', t:'kinklow', a:'l', es:'Paso adelante en postura larga: golpe hacia adentro con la mano izquierda de cuchillo al cuello y bloqueo bajo con la misma mano.' },
  { num:'30', m:'r', yaw:-2*HP, st:'k', t:'arc', a:'r', es:'Paso adelante en postura larga y golpe al cuello con la mano derecha en arco. Con 기합 (kihap).' }
] };
FORMS[10] = { ko: '금강', ro: 'Keumgang', count: 27, rows: [[8, 9, 10]], baro: 0, seq: [
  { m:'l', yaw: 0, st:'k', t:'awedge', a:'l', es:'Paso adelante con el pie izquierdo en postura larga y bloqueo abriendo los dos antebrazos.' },
  { m:'r', yaw: 0, st:'k', t:'pstrike', a:'r', es:'Paso adelante con el pie derecho y golpe al mentón con la palma derecha.' },
  { m:'l', yaw: 0, st:'k', t:'pstrike', a:'l', es:'Paso adelante con el pie izquierdo y golpe al mentón con la palma izquierda.' },
  { m:'r', yaw: 0, st:'k', t:'pstrike', a:'r', es:'Paso adelante con el pie derecho y golpe al mentón con la palma derecha.' },
  { m:'r', rearMove:true, yaw: 0, st:'d', t:'kinb', a:'l', es:'Paso atrás con el pie derecho a postura atrás y bloqueo hacia adentro con la mano izquierda de cuchillo.' },
  { m:'l', rearMove:true, yaw: 0, st:'d', t:'kinb', a:'r', es:'Paso atrás con el pie izquierdo a postura atrás y bloqueo hacia adentro con la mano derecha de cuchillo.' },
  { m:'r', rearMove:true, yaw: 0, st:'d', t:'kinb', a:'l', es:'Paso atrás con el pie derecho a postura atrás y bloqueo hacia adentro con la mano izquierda de cuchillo.' },
  { m:'l', yaw: 0, st:'h', t:'diamond', a:'l', look:HP, slow:true, es:'Mirando a la izquierda, subís despacio el pie izquierdo a la rodilla derecha (postura de grulla) y bloqueo de diamante: izquierda abajo, derecha arriba.' },
  { m:'l', yaw: 0, st:'j', t:'hinge', a:'l', look:HP, es:'Bajás el pie izquierdo hacia la izquierda en postura de jinete y bisagra grande con el codo izquierdo.' },
  { m:null, shift:-0.75, yaw: 4*HP, st:'j', t:'hinge', a:'l', look:HP, es:'Giro completo de 360° por la izquierda, moviendo primero el pie derecho, y otra vez postura de jinete con bisagra grande.' },
  { m:'r', stomp:true, yaw: 5*HP, st:'j', t:'santeul', a:'l', look:HP, pre:['짓찧기 + 기합 · ', 'Jitjjitgi + kihap · '], es:'Pivoteás 90° sobre el pie izquierdo, levantás el derecho y lo pisás fuerte en postura de jinete: bloqueo de montaña. Con 기합 (kihap).' },
  { m:'l', yaw: 3*HP, st:'j', t:'awedge', a:'l', es:'Pivoteás 180° sobre el pie derecho y das un paso a postura de jinete: bloqueo abriendo los dos antebrazos.' },
  { m:'l', yaw: 3*HP, st:'p', t:'openlow', a:'l', es:'Deslizás el pie izquierdo a postura paralela y bloqueo bajo abriendo los dos brazos.' },
  { m:'l', stomp:true, yaw: HP, st:'j', t:'santeul', a:'l', look:HP, pre:['짓찧기 + ', 'Jitjjitgi + '], es:'Pivoteás 180° sobre el pie derecho, levantás el izquierdo y lo pisás fuerte en postura de jinete: bloqueo de montaña.' },
  { m:'r', yaw: 0, st:'h', t:'diamond', a:'r', look:-HP, slow:true, es:'Mirando a la derecha, subís despacio el pie derecho a la rodilla izquierda y bloqueo de diamante: derecha abajo, izquierda arriba.' },
  { m:'r', yaw: 0, st:'j', t:'hinge', a:'r', look:-HP, es:'Bajás el pie derecho hacia la derecha en postura de jinete y bisagra grande con el codo derecho.' },
  { m:null, shift:0.75, yaw:-4*HP, st:'j', t:'hinge', a:'r', look:-HP, es:'Giro completo de 360° por la derecha, moviendo primero el pie izquierdo, y otra vez bisagra grande.' },
  { m:'r', yaw:-4*HP, st:'h', t:'diamond', a:'r', look:-HP, slow:true, es:'Subís despacio el pie derecho a la rodilla izquierda y bloqueo de diamante.' },
  { m:'r', yaw:-4*HP, st:'j', t:'hinge', a:'r', look:-HP, es:'Bajás el pie derecho en postura de jinete y bisagra grande.' },
  { m:null, shift:0.75, yaw:-8*HP, st:'j', t:'hinge', a:'r', look:-HP, es:'Giro completo de 360° por la derecha y otra vez bisagra grande.' },
  { m:'l', stomp:true, yaw:-9*HP, st:'j', t:'santeul', a:'r', look:-HP, pre:['짓찧기 + 기합 · ', 'Jitjjitgi + kihap · '], es:'Pivoteás 90° sobre el pie derecho, levantás el izquierdo y lo pisás fuerte en postura de jinete: bloqueo de montaña. Con 기합 (kihap).' },
  { m:'r', yaw:-7*HP, st:'j', t:'awedge', a:'r', es:'Pivoteás 180° sobre el pie izquierdo y das un paso a postura de jinete: bloqueo abriendo los dos antebrazos.' },
  { m:'r', yaw:-7*HP, st:'p', t:'openlow', a:'r', es:'Deslizás el pie derecho a postura paralela y bloqueo bajo abriendo los dos brazos.' },
  { m:'r', stomp:true, yaw:-5*HP, st:'j', t:'santeul', a:'r', look:-HP, pre:['짓찧기 + ', 'Jitjjitgi + '], es:'Pivoteás 180° sobre el pie izquierdo, levantás el derecho y lo pisás fuerte en postura de jinete: bloqueo de montaña.' },
  { m:'l', yaw:-8*HP, st:'h', t:'diamond', a:'l', look:HP, slow:true, es:'Mirando a la izquierda, subís despacio el pie izquierdo a la rodilla derecha y bloqueo de diamante.' },
  { m:'l', yaw:-8*HP, st:'j', t:'hinge', a:'l', look:HP, es:'Bajás el pie izquierdo hacia la izquierda en postura de jinete y bisagra grande.' },
  { m:null, shift:-0.75, yaw:-4*HP, st:'j', t:'hinge', a:'l', look:HP, es:'Giro completo de 360° por la izquierda y otra vez bisagra grande.' }
] };

export var TECH = { low:['아래막기','Arae makki'], 'in':['몸통안막기','Momtong an makki'], high:['얼굴막기','Eolgul makki'],
  dpunch:['몸통두번지르기','Momtong dubeon jireugi'], lowpunch:['아래막기 + 몸통바로지르기','Arae makki + momtong baro jireugi'],
  kstrike:['손날목치기','Sonnal mok chigi'], kblock:['한손날 몸통바깥막기','Hansonnal momtong bakkat makki'],
  kguard:['손날몸통막기','Sonnal momtong makki'], spear:['편손끝세워찌르기','Pyeonsonkkeut sewo jjireugi'],
  jebi:['제비품목치기','Jebipum mok chigi'], oblock:['몸통바깥막기','Momtong bakkat makki'],
  backfist:['등주먹앞치기','Deungjumeok ap chigi'], guard:['옆차기','Yeop chagi'],
  hammer:['메주먹내려치기','Mejumeok naeryeo chigi'], elbow:['팔굽거들어돌려치기','Palgup geodeureo dollyeo chigi'],
  etarget:['팔굽표적치기','Palgup pyojeok chigi'], inin:['몸통안막기 + 몸통안막기','Momtong an makki + momtong an makki'],
  twist:['한손날비틀어막기','Hansonnal biteureo makki'], palm:['바탕손몸통안막기','Batangson momtong an makki'],
  klow:['손날아래막기','Sonnal arae makki'], apalm:['바탕손거들어안막기','Batangson geodeureo an makki'], bojumeok:['보주먹','Bojumeok'],
  gawi2:['가위막기 + 가위막기','Gawi makki + gawi makki'], wedge:['몸통헤쳐막기','Momtong hecheo makki'],
  uppercut:['두주먹젖혀지르기','Dujumeok jeocheo jireugi'], xlow:['엇걸어아래막기','Eotgeoreo arae makki'],
  oback:['등주먹바깥치기','Deungjumeok bakkat chigi'], setarget:['팔굽표적치기','Palgup pyojeok chigi'],
  kside:['한손날옆막기','Hansonnal yeop makki'], aback:['등주먹앞치기','Deungjumeok ap chigi'],
  aoblock:['거들어몸통바깥막기','Geodeureo momtong bakkat makki'], alow:['거들어아래막기','Geodeureo arae makki'],
  mountain:['외산틀막기','Oesanteul makki'], awedge:['안팔목헤쳐막기','Anpalmok hecheo makki'], pstrike:['바탕손턱치기','Batangson teok chigi'],
  kinb:['손날안막기','Sonnal an makki'], diamond:['금강막기','Geumgang makki'], hinge:['큰돌쩌귀','Keun doljjeogwi'], santeul:['산틀막기','Santeul makki'], kout:['손날바깥치기','Sonnal bakkat chigi'], kin:['손날안치기','Sonnal an chigi'],
  klow1:['손날아래막기','Sonnal arae makki'], arc:['아금손앞치기','Ageumson ap chigi'], kbreak:['무릎꺾기','Mureup kkeokki'],
  ptarget:['표적지르기','Pyojeok jireugi'], lspear:['아래편손끝젖혀찌르기','Arae pyeonsonkkeut jeocheo jjireugi'],
  press:['바탕손눌러막기','Batangson nulleo makki'], selbow:['팔굽옆치기','Palgup yeop chigi'], hamtgt:['메주먹표적치기','Mejumeok pyojeok chigi'],
  klarc:['손날아래막기 + 아금손앞치기','Sonnal arae makki + ageumson ap chigi'], koutklow:['손날바깥치기 + 손날아래막기','Sonnal bakkat chigi + sonnal arae makki'],
  kinklow:['손날안치기 + 손날아래막기','Sonnal an chigi + sonnal arae makki'], elbowsolo:['팔굽돌려치기','Palgup dollyeo chigi'], pupper:['당겨턱지르기','Danggyeo teok jireugi'],
  indp:['몸통안막기 + 두번지르기','Momtong an makki + dubeon jireugi'], bfp:['등주먹앞치기 + 몸통반대지르기','Deungjumeok ap chigi + momtong bandae jireugi'], same:['',''], spunch:['옆지르기','Yeop jireugi'], ohp:['얼굴바깥막기 + 몸통바로지르기','Eolgul bakkat makki + momtong baro jireugi'],
  openlow:['아래헤쳐막기','Arae hecheo makki'], palmp:['바탕손몸통안막기 + 몸통바로지르기','Batangson momtong an makki + momtong baro jireugi'],
  bfin:['등주먹앞치기 + 몸통안막기','Deungjumeok ap chigi + momtong an makki'], lowin:['아래막기 + 몸통안막기','Arae makki + momtong an makki'] };

export var STANCE = { s:['앞서기','Ap seogi'], k:['앞굽이','Ap kubi'], d:['뒷굽이','Dwit kubi'], x:['뒤꼬아서기','Dwi kkoa seogi'], p:['나란히서기','Naranhi seogi'], b:['범서기','Beom seogi'], m:['모아서기','Moa seogi'], j:['주춤서기','Juchum seogi'], c:['앞꼬아서기','Ap kkoa seogi'], h:['학다리서기','Hakdari seogi'] };

// Dibujos de cada paso: [archivo en /img/dibujos, rótulo de la lámina]
export var DIBUJOS = {"1": {"0": [["t1-0.png", "준비"]], "1": [["t1-1.png", "1"]], "2": [["t1-2.png", "2"]], "3": [["t1-3.png", "3"]], "4": [["t1-4.png", "4"]], "5": [["t1-5.png", "5"]], "6": [["t1-6.png", "6"]], "7": [["t1-7.png", "7"]], "8": [["t1-8.png", "8"]], "9": [["t1-9.png", "9"]], "10": [["t1-10.png", "10"]], "11": [["t1-11.png", "11"]], "12": [["t1-12.png", "12"]], "13": [["t1-13.png", "13"]], "14": [["t1-14-patada.png", "14A"], ["t1-14.png", "14B"]], "15": [["t1-15.png", "15"]], "16": [["t1-16-patada.png", "16A"], ["t1-16.png", "16B"]], "17": [["t1-17.png", "17"]], "18": [["t1-18.png", "18"]]}, "2": {"0": [["t2-0.png", "준비"]], "1": [["t2-1.png", "1"]], "2": [["t2-2.png", "2"]], "3": [["t2-3.png", "3"]], "4": [["t2-4.png", "4"]], "5": [["t2-5.png", "5"]], "6": [["t2-6.png", "6"]], "7": [["t2-7.png", "7"]], "8": [["t2-8a.png", "8A"], ["t2-8b.png", "8B"]], "9": [["t2-9.png", "9"]], "10": [["t2-10a.png", "10A"], ["t2-10b.png", "10B"]], "11": [["t2-11.png", "11"]], "12": [["t2-12.png", "12"]], "13": [["t2-13.png", "13"]], "14": [["t2-14.png", "14"]], "15": [["t2-15f.png", "15"]], "16": [["t2-16af.png", "16A"], ["t2-16bf.png", "16B"]], "17": [["t2-17af.png", "17A"], ["t2-17bf.png", "17B"]], "18": [["t2-18af.png", "18A"], ["t2-18bf.png", "18B"]]}, "3": {"0": [["t3-0.png", "준비"]], "1": [["t3-1.png", "1"]], "2": [["t3-2a.png", "2A"], ["t3-2b.png", "2B"], ["t3-2c.png", "2C"]], "3": [["t3-3.png", "3"]], "4": [["t3-4a.png", "4A"], ["t3-4b.png", "4B"], ["t3-4c.png", "4C"]], "5": [["t3-5.png", "5"]], "6": [["t3-6.png", "6"]], "7": [["t3-7.png", "7"]], "8": [["t3-8.png", "8"]], "9": [["t3-9.png", "9"]], "10": [["t3-10.png", "10"]], "11": [["t3-11.png", "11"]], "12": [["t3-12.png", "12"]], "13": [["t3-13.png", "13"]], "14": [["t3-14a.png", "14A"], ["t3-14b.png", "14B"], ["t3-14c.png", "14C"]], "15": [["t3-15.png", "15"]], "16": [["t3-16a.png", "16A"], ["t3-16b.png", "16B"], ["t3-16c.png", "16C"]], "17": [["t3-17a.png", "17A"], ["t3-17b.png", "17B"]], "18": [["t3-18a.png", "18A"], ["t3-18b.png", "18B"]], "19": [["t3-19a.png", "19A"], ["t3-19b.png", "19B"], ["t3-19c.png", "19C"]], "20": [["t3-20a.png", "20A"], ["t3-20b.png", "20B"], ["t3-20c.png", "20C"]]}, "4": {"0": [["t4-0.png", "준비"]], "1": [["t4-1.png", "1"]], "2": [["t4-2.png", "2"]], "3": [["t4-3.png", "3"]], "4": [["t4-4.png", "4"]], "5": [["t4-5.png", "5"]], "6": [["t4-6a.png", "6A"], ["t4-6b.png", "6B"]], "7a": [["t4-7.png", "7"]], "7b": [["t4-8a.png", "8A"], ["t4-8b.png", "8B"]], "8": [["t4-9.png", "9"]], "9": [["t4-10a.png", "10A"], ["t4-10b.png", "10B"]], "10": [["t4-11.png", "11"]], "11": [["t4-12a.png", "12A"], ["t4-12b.png", "12B"]], "12": [["t4-13.png", "13"]], "13": [["t4-14a.png", "14A"], ["t4-14b.png", "14B"]], "14": [["t4-15.png", "15"]], "15": [["t4-16.png", "16"]], "16": [["t4-17.png", "17"]], "17": [["t4-18.png", "18"]], "18": [["t4-19a.png", "19A"]], "19": [["t4-19b.png", "19B"], ["t4-19c.png", "19C"]], "20": [["t4-20a.png", "20A"]], "21": [["t4-20b.png", "20B"], ["t4-20c.png", "20C"]]}, "5": {"0": [["t5-0.png", "준비"]], "1": [["t5-1.png", "1"]], "2": [["t5-2.png", "2"]], "3": [["t5-3.png", "3"]], "4": [["t5-4.png", "4"]], "5": [["t5-5a.png", "5A"], ["t5-5b.png", "5B"]], "6": [["t5-6a.png", "6A"], ["t5-6b.png", "6B"], ["t5-6c.png", "6C"]], "7": [["t5-7a.png", "7A"], ["t5-7b.png", "7B"], ["t5-7c.png", "7C"]], "8": [["t5-8.png", "8"]], "9": [["t5-9.png", "9"]], "10": [["t5-10.png", "10"]], "11": [["t5-11.png", "11"]], "12": [["t5-12.png", "12"]], "13": [["t5-13a.png", "13A"], ["t5-13b.png", "13B"]], "14": [["t5-14a.png", "14A"], ["t5-14b.png", "14B"], ["t5-14c.png", "14C"]], "15": [["t5-15.png", "15"]], "16": [["t5-16a.png", "16A"], ["t5-16b.png", "16B"]], "17": [["t5-17.png", "17"]], "18": [["t5-18a.png", "18A"], ["t5-18b.png", "18B"]], "19": [["t5-19a.png", "19A"], ["t5-19b.png", "19B"]], "20": [["t5-20a.png", "20A"], ["t5-20b.png", "20B"]]}, "6": {"0": [["t6-0.png", "준비"]], "1": [["t6-1.png", "1"]], "2": [["t6-2a.png", "2A"], ["t6-2b.png", "2B"]], "3": [["t6-3.png", "3"]], "4": [["t6-4a.png", "4A"], ["t6-4b.png", "4B"]], "5": [["t6-5.png", "5"]], "6a": [["t6-6.png", "6"]], "6b": [["t6-7a.png", "7A"], ["t6-7b.png", "7B"]], "7": [["t6-8a.png", "8A"], ["t6-8b.png", "8B"]], "8": [["t6-9a.png", "9A"], ["t6-9b.png", "9B"]], "9": [["t6-10a.png", "10A"], ["t6-10b.png", "10B"]], "10": [["t6-11.png", "11"]], "11": [["t6-12.png", "12"]], "12a": [["t6-13.png", "13"]], "12b": [["t6-14.png", "14"]], "13": [["t6-15a.png", "15A"], ["t6-15b.png", "15B"]], "14": [["t6-16.png", "16"]], "15": [["t6-17a.png", "17A"], ["t6-17b.png", "17B"]], "16": [["t6-18.png", "18"]], "17": [["t6-19.png", "19"]], "18": [["t6-20.png", "20"], ["t6-21.png", "21"]], "19": [["t6-22.png", "22"], ["t6-23.png", "23"]]}, "7": {"0": [["t7-0.png", "준비"]], "1": [["t7-1.png", "1"]], "2": [["t7-2a.png", "2A"], ["t7-2b.png", "2B"]], "3": [["t7-3.png", "3"]], "4": [["t7-4a.png", "4A"], ["t7-4b.png", "4B"]], "5": [["t7-5.png", "5"]], "6": [["t7-6.png", "6"]], "7": [["t7-7.png", "7"]], "8": [["t7-8.png", "8"]], "9": [["t7-9.png", "9"]], "10": [["t7-10.png", "10"]], "11": [["t7-11.png", "11"]], "12": [["t7-12a.png", "12A"], ["t7-12b.png", "12B"]], "13": [["t7-13a.png", "13A"], ["t7-13b.png", "13B"]], "14": [["t7-14.png", "14"]], "15": [["t7-15a.png", "15A"], ["t7-15b.png", "15B"]], "16": [["t7-16.png", "16"]], "17": [["t7-17.png", "17"]], "18": [["t7-18a.png", "18A"], ["t7-18b.png", "18B"]], "19": [["t7-19.png", "19"]], "20": [["t7-20.png", "20"]], "21": [["t7-21a.png", "21A"], ["t7-21b.png", "21B"]], "22": [["t7-22.png", "22"]], "23": [["t7-23a.png", "23A"], ["t7-23b.png", "23B"]], "24": [["t7-24.png", "24"]], "25": [["t7-25.png", "25"]]}, "8": {"0": [["t8-0.png", "준비"]], "1a": [["t8-1a.png", "1A"]], "1b": [["t8-1b.png", "1B"]], "2": [["t8-2a.png", "2A"], ["t8-2b.png", "2B"], ["t8-2c.png", "2C"], ["t8-2d.png", "2D"]], "6a": [["t8-6a.png", "6A"]], "6b": [["t8-6b.png", "6B"]], "10a": [["t8-10a.png", "10A"]], "10b": [["t8-10b.png", "10B"]], "12": [["t8-12a.png", "12A"], ["t8-12b.png", "12B"]], "15": [["t8-15a.png", "15A"], ["t8-15b.png", "15B"]], "18": [["t8-18a.png", "18A"], ["t8-18b.png", "18B"], ["t8-18c.png", "18C"], ["t8-18d.png", "18D"]], "21": [["t8-21a.png", "21A"], ["t8-21b.png", "21B"]], "24": [["t8-24a.png", "24A"], ["t8-24b.png", "24B"]], "3": [["t8-3.png", "3"]], "4": [["t8-4.png", "4"]], "5": [["t8-5.png", "5"]], "7": [["t8-7.png", "7"]], "8": [["t8-8.png", "8"]], "9": [["t8-9.png", "9"]], "11": [["t8-11.png", "11"]], "13": [["t8-13.png", "13"]], "14": [["t8-14.png", "14"]], "16": [["t8-16.png", "16"]], "17": [["t8-17.png", "17"]], "19": [["t8-19.png", "19"]], "20": [["t8-20.png", "20"]], "22": [["t8-22.png", "22"]], "23": [["t8-23.png", "23"]]}, "9": {"0": [["t9-0.png", "준비"]], "2": [["t9-2a.png", "2A"], ["t9-2b.png", "2B"], ["t9-3a.png", "3A"]], "3": [["t9-3b.png", "3B"]], "6": [["t9-6a.png", "6A"], ["t9-6b.png", "6B"], ["t9-7a.png", "7A"]], "7": [["t9-7b.png", "7B"]], "9": [["t9-9a.png", "9A"], ["t9-9b.png", "9B"]], "10": [["t9-10a.png", "10A"], ["t9-10b.png", "10B"], ["t9-10c.png", "10C"]], "11": [["t9-11a.png", "11A"], ["t9-11b.png", "11B"], ["t9-11c.png", "11C"]], "12": [["t9-12a.png", "12A"], ["t9-12b.png", "12B"]], "14": [["t9-14a.png", "14A"], ["t9-14b.png", "14B"]], "18a": [["t9-18a.png", "18A"]], "18b": [["t9-18b.png", "18B"], ["t9-18c.png", "18C"]], "20a": [["t9-20a.png", "20A"]], "20b": [["t9-20b.png", "20B"]], "23a": [["t9-23a.png", "23A"]], "23b": [["t9-23b.png", "23B"], ["t9-23c.png", "23C"]], "25a": [["t9-25a.png", "25A"]], "25b": [["t9-25b.png", "25B"]], "27": [["t9-27a.png", "27A"], ["t9-27b.png", "27B"]], "28": [["t9-28a.png", "28A"], ["t9-28b.png", "28B"]], "29": [["t9-29a.png", "29A"], ["t9-29b.png", "29B"]], "1": [["t9-1.png", "1"]], "4": [["t9-4.png", "4"]], "5": [["t9-5.png", "5"]], "8": [["t9-8.png", "8"]], "13": [["t9-13.png", "13"]], "15": [["t9-15.png", "15"]], "16": [["t9-16.png", "16"]], "17": [["t9-17.png", "17"]], "19": [["t9-19.png", "19"]], "21": [["t9-21.png", "21"]], "22": [["t9-22.png", "22"]], "24": [["t9-24.png", "24"]], "26": [["t9-26.png", "26"]], "30": [["t9-30.png", "30"]]}, "10": {"0": [["t10-0.png", "준비"]], "1": [["t10-1.png", "1"]], "2": [["t10-2.png", "2"]], "3": [["t10-3.png", "3"]], "4": [["t10-4.png", "4"]], "5": [["t10-5.png", "5"]], "6": [["t10-6.png", "6"]], "7": [["t10-7.png", "7"]], "8": [["t10-8.png", "8"]], "9": [["t10-9.png", "9"]], "10": [["t10-10a.png", "10A"], ["t10-10b.png", "10B"]], "11": [["t10-11a.png", "11A"], ["t10-11b.png", "11B"]], "12": [["t10-12.png", "12"]], "13": [["t10-13.png", "13"]], "14": [["t10-14a.png", "14A"], ["t10-14b.png", "14B"]], "15": [["t10-15.png", "15"]], "16": [["t10-16.png", "16"]], "17": [["t10-17a.png", "17A"], ["t10-17b.png", "17B"]], "18": [["t10-18.png", "18"]], "19": [["t10-19.png", "19"]], "20": [["t10-20a.png", "20A"], ["t10-20b.png", "20B"]], "21": [["t10-21a.png", "21A"], ["t10-21b.png", "21B"]], "22": [["t10-22.png", "22"]], "23": [["t10-23.png", "23"]], "24": [["t10-24a.png", "24A"], ["t10-24b.png", "24B"]], "25": [["t10-25.png", "25"]], "26": [["t10-26.png", "26"]], "27": [["t10-27a.png", "27A"], ["t10-27b.png", "27B"]]}};

// Nombre en coreano y romanizado de cada movimiento. Lo usan el visor 3D y la lista de la página.
export function pasosDeForma(fid) {
  var front = 'l';
  return FORMS[fid].seq.map(function (s, i) {
    // Qué pie queda adelante: define si el golpe es 바로 (mismo lado) o 반대 (lado contrario)
    if (s.st === 'j') { if (s.m) front = s.m; }
    else if (s.st === 'w' || s.st === 'x') front = s.m;
    else if (s.st === 'h' || s.st === 'c' || s.st === 'm' || s.st === 'p') { /* no cambia */ }
    else if (s.m && s.rearMove) front = s.m === 'l' ? 'r' : 'l';
    else if (s.m) front = s.m;
    else if (s.front) front = s.front;

    var stn = STANCE[s.st] || (s.m === 'l' ? ['왼서기', 'Oen seogi'] : ['오른서기', 'Oreun seogi']);
    var tk;
    if (s.t === 'punch' || s.t === 'hpunch') {
      var lv = s.t === 'punch' ? ['몸통', 'Momtong '] : ['얼굴', 'Eolgul '];
      tk = s.a === front ? [lv[0] + '반대지르기', lv[1] + 'bandae jireugi'] : [lv[0] + '바로지르기', lv[1] + 'baro jireugi'];
    } else tk = TECH[s.t];
    if (s.t === 'same') tk = s.koT || ['', ''];
    return {
      num: String(s.num || i + 1), es: s.es, tKo: tk[0], tRo: tk[1], sKo: stn[0], sRo: stn[1],
      ko: s.t === 'same' ? tk[0] : s.t === 'guard' ? (s.koT ? s.koT[0] : '왼 옆차기') : (s.pre ? s.pre[0] : s.kick ? (s.side ? '옆차기 + ' : '앞차기 + ') : '') + tk[0] + ' · ' + stn[0],
      ro: s.t === 'same' ? tk[1] : s.t === 'guard' ? (s.koT ? s.koT[1] : 'Oen yeop chagi') : (s.pre ? s.pre[1] : s.kick ? (s.side ? 'Yeop chagi + ' : 'Ap chagi + ') : '') + tk[1] + ' · ' + stn[1],
    };
  });
}
