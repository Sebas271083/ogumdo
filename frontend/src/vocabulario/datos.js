// Vocabulario del apunte de la escuela, tal cual (coreano escrito "a la española"), agrupado por tema.
// T: lista de palabras { id, ko, es, c }. BELTS: niveles del juego [nombre, puntos, color].
/* eslint-disable */
export const CATS={dir:'Direcciones',mov:'Movimientos',cue:'Cuerpo',tec:'Técnicas y posiciones',doj:'Dojang y grados',pum:'Formas (poomsae)',com:'Competencia',num:'Números',ord:'Ordinales',var:'Varios'};
export const RAW={
dir:'AN=Adentro|BAKAT=Afuera|BARO=Lado contrario|BANDE=Mismo lado|ARE=Abajo|NULO=Abajo|MOMTONG=Medio|OLGUL=Alto|AP/APE=Adelante / frente|TUIT/TT/DIT=Atrás|YOP=Lateral / costado|UEN=Izquierdo|ORUM=Derecho',
mov:'TIO=Salto|DOLIO=Circular / redondo|BANDAL=Media luna|NETIKO=Vuelta|NAKO=Gancho|CHIGO=Descendente|NERYO=Descendente|OLIO=Ascendente|FURIO=Abanico|OKGORO=Cruzar|COA=Cruzar|MOA=Juntar|GECHO=Abrir|CHECHO=Dar vuelta|CHECHIN=Dar vuelta|GODEERO=Ayudar|DANGIO=Agarrar|MIL/MILO/MILGUI=Empujar|KOQUI=Quebrar|DOL=Picar',
cue:'BAL=Pie|BATANG=Palma|BO=Boca|CHUMOK=Puño|DARI=Pierna|MOM=Cuerpo|MOK=Cuello|MORUP=Rodilla|KUT=Dedos|SON=Mano|PALKUP=Codo|PALMOK=Antebrazo|TOK=Mentón|NAL=Canto|DUNG=Dorso|PION=Punta|ME=Martillo|CAL=Cuchillo|GAWI=Tijera',
tec:'CHAGUI=Patada|CHIGI=Golpe|CHIRIGUI=Puñetazo|MAKI=Defensa|KUBI=Flexionado|SOGUI=Posición|PIONJI=Cómodo|NARANJI=Paralelo|CHUCHUM=Jinete|JACTARI=Cigüeña|YEBI=Golondrina|BOM=Tigre|OGUM=Oso|MOMDUM BAL=Con ambos pies|DUBAL=Dos pies|DUBON=Dos veces|DU=Dos / doble',
doj:'PUM=Forma|KIHAP/KIAB=Grito|SA=Cuarto maestro|BON=Paso ejemplar|SABON=Maestro ejemplar|NIM=Señor|SABON NIM=Sr. maestro ejemplar|YAN=Maestro mayor|KWAN YAN NIM=Maestro mayor de escuela|TI=Cinturón|KWAN=Escuela|SENG=Práctica|DO=Camino',
pum:'TONG=Árbol|JANSU=Agua|CHITAE=Tierra|CHUNKWON=Cielo|SANTUL=Montaña|PYONGWON=Llanura|CHOGUI=Piedra|KUMGANG=Diamante|KORYO=Korea|TAE=Grandeza|GUK=Eternidad|ILILLO=Unidad|SIPCHIN=Decimal|UE=Impar',
com:'CHARIOT=Atención|KIOGNET=Saludo|CHUMBI=Preparado|SISHAK=Comenzar|KALIO=Separarse|KESOK=Continuar|KUMAN=Detenerse|KIORUGUI=Lucha|GAMJEON=Deducción|KYIONGO=Falta|JEOM=Round|DEUK JEOM=Punto a favor|SHIGAN=Tiempo|KESHY=Tiempo médico|SEOK=Descanso|CHONG=Azul|HONG=Rojo|SUN=Vencedor',
num:'HANA/HAN=Uno|DUL=Dos|SET=Tres|NET=Cuatro|DASOT=Cinco|IOSOT=Seis|ILGOP=Siete|IODOL=Ocho|AJOP=Nueve|YOL=Diez',
ord:'IL=Primero|I=Segundo|SAM=Tercero|SA=Cuarto|OH=Quinto|YUP=Sexto|CHIL=Séptimo|PAL=Octavo|KU=Noveno|SHIP=Décimo',
var:'KUK=Bandera|KUKKI=Bandera nacional|PIOYOK=Blanco|CHOGUN=Chico|CUN=Grande'};
export const T=[];for(const c in RAW)for(const p of RAW[c].split('|')){const[ko,es]=p.split('=');T.push({id:T.length,ko,es,c})}
export const BELTS=[['Blanco',0,'#f4f4f4'],['Amarillo',30,'#f5c400'],['Verde',80,'#2e9e4f'],['Azul',160,'#1f5fbf'],['Rojo',280,'#cd2e3a'],['Negro',450,'#111']];

// Para buscar sin importar mayúsculas ni tildes
export const norm = (s) => s.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Z]/g, '')
