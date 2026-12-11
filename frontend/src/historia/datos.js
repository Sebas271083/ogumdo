// Historia del taekwondo, tal cual el juego original.
// ST: paradas del viaje {id, t: título, yr: años, c: color, p: párrafos (HTML fijo), note, upd, q: preguntas [pregunta, opciones (la 1.ª es la correcta), explicación]}
// EV: hechos para "Ordená la historia" [año para ordenar, año escrito, hecho]
// WHO: personajes de "¿Quién soy?" [nombre, tres pistas]
/* eslint-disable */
export const ST=[
{id:'antigua',t:'Corea antigua',yr:'Hasta el 668 d. C.',c:'#2e7d5b',p:[
'Las tribus que vivían en la península coreana practicaban danzas, ritos religiosos y ejercicios para la salud. Con el tiempo los usaron para defenderse de tribus rivales, copiando posturas de ataque y defensa de animales como el <b>tigre</b> y el <b>oso</b>. Lo sabemos por pinturas en techos de cuevas y murales en tumbas.',
'Hacia el siglo I a. C. nacieron <b>tres reinos</b>: <b>Koguryo</b> al norte, <b>Paekche</b> al suroeste y <b>Silla</b> al sureste. En los tres se practicaban artes marciales rudimentarias.',
'En Silla se destacaron los <b>Hwarang</b>: jóvenes guerreros famosos por su disciplina y su ferocidad, que entrenaban en montañas y orillas de ríos porque los consideraban sagrados. Gracias a ellos, <b>Silla unificó la península en el 668 d. C.</b>',
'Entre las artes antiguas se destaca el <b>Soobak-Do</b>; más adelante vino el <b>Taekkyon</b>, y la más reciente antes del taekwondo fue el <b>Tang Su Do</b>.'],
q:[['¿De qué animales se copiaron posturas de ataque y defensa?',['Del tigre y el oso','Del dragón y la grulla','Del águila y la serpiente','Del caballo y el toro'],'Posturas de tigres y osos, como los nombres de posiciones que usamos hoy (bom, ogum).'],
['¿Qué reino estaba al norte de la península?',['Koguryo','Silla','Paekche','Koryo'],'Koguryo estaba al norte; Paekche al suroeste y Silla al sureste.'],
['¿Quiénes eran los Hwarang?',['Jóvenes guerreros del reino de Silla','Monjes budistas de Paekche','La policía durante la ocupación japonesa','Los primeros maestros en Argentina'],'Eran la élite guerrera de Silla, famosa por su disciplina.'],
['¿En qué año Silla unificó la península?',['668 d. C.','427 d. C.','57 a. C.','1910'],'Silla unificó los tres reinos en el 668 d. C.']]},
{id:'ocupacion',t:'La ocupación japonesa',yr:'1910 – 1945',c:'#46506a',p:[
'En <b>1910</b> Japón ocupó Corea y prohibió toda manifestación cultural, social y deportiva que no fuera japonesa. Solo la policía coreana podía practicar <b>karate</b>, para colaborar con el orden.',
'Las artes coreanas sobrevivieron gracias a los coreanos <b>en el exilio</b> (por ejemplo, en China) y a quienes practicaban <b>a escondidas en las familias</b>, donde los padres enseñaban a los hijos.',
'En <b>1945</b>, con el fin de la Segunda Guerra Mundial, terminaron <b>35 años</b> de dominio japonés. Se retomó la práctica del Taekkyon, el Tang Su Do y otras artes. La influencia del karate se notó durante años, hasta que el estilo coreano, <b>veloz y ágil</b>, se fue diferenciando del japonés, más fuerte y trabado.'],
q:[['¿En qué año Japón ocupó Corea?',['1910','1945','1955','1868'],'La ocupación empezó en 1910.'],
['¿Cuántos años duró el dominio japonés?',['35 años','10 años','50 años','100 años'],'De 1910 a 1945: 35 años.'],
['¿Qué arte marcial se le permitía practicar a la policía coreana?',['Karate','Taekkyon','Tang Su Do','Judo coreano'],'Solo el karate japonés, para colaborar con el orden.'],
['¿Cómo se conservaron las artes coreanas durante la ocupación?',['En el exilio y a escondidas en las familias','En escuelas oficiales','En el ejército japonés','En torneos internacionales'],'Se transmitieron de padres a hijos y entre coreanos exiliados.']]},
{id:'nace',t:'Nace el taekwondo',yr:'1945 – 1955',c:'#cd2e3a',p:[
'<b>Choi Hong Hi</b> era un militar coreano que estuvo preso por los japoneses en Pyongyang por participar en el movimiento por la independencia. La liberación de 1945 lo dejó libre y más tarde llegó a <b>general</b>.',
'Encargado de reorganizar un cuerpo del ejército, buscó maestros de artes marciales para entrenar a los soldados en el combate cuerpo a cuerpo, y combinó lo mejor de distintas artes, incluido el karate que él practicaba.',
'En <b>1955</b>, diez años después del fin de la guerra, se adoptó el nombre <b>TAEKWONDO</b>: <b>Tae</b> = pie, <b>Kwon</b> = puño, <b>Do</b> = camino. Es decir, <b>el camino de los pies y los puños</b>.'],
note:'Dato corregido: el apunte dice que Choi estaba condenado a muerte en Japón; las fuentes indican que estuvo preso en Pyongyang.',
q:[['¿En qué año se adoptó el nombre Taekwondo?',['1955','1945','1966','1973'],'En 1955, diez años después del fin de la guerra.'],
['¿Qué significa Taekwondo?',['El camino de los pies y los puños','El arte de la mano vacía','La lucha del tigre','El camino de la espada'],'Tae = pie, Kwon = puño, Do = camino.'],
['¿Quién impulsó la creación del taekwondo?',['El general Choi Hong Hi','Han Chang Kim','Los Hwarang','Kwan Duk Chung'],'El general Choi Hong Hi.'],
['¿Para qué buscaba Choi maestros de artes marciales?',['Para entrenar a los soldados en combate cuerpo a cuerpo','Para abrir escuelas en Japón','Para competir en los Juegos Olímpicos','Para formar la policía'],'Quería el mejor combate cuerpo a cuerpo para sus soldados.']]},
{id:'division',t:'ITF y WTF',yr:'1966 – 2002',c:'#0047a0',p:[
'Como presidente de la Asociación Coreana de Taekwondo, Choi fundó en <b>1966</b> la <b>ITF</b> (International Taekwondo Federation). Por sus conflictos con el gobierno de Corea del Sur se fue a vivir a <b>Canadá</b>.',
'Las autoridades coreanas sostuvieron que el taekwondo era de todo el país y no de una persona: en 1972 se inauguró el <b>Kukkiwon</b> y en <b>1973</b> se creó la <b>WTF</b> (World Taekwondo Federation), con sede en <b>Seúl</b>.',
'Los estilos se separaron. La <b>ITF</b> adoptó protectores de manos y pies y combate <b>a marcar</b>, sin contacto pleno, y mantuvo sus formas. La <b>WTF</b> mantuvo el contacto con peto y sumó cabezal, inguinal, canilleras y antebrazos; además cambió las formas (<b>hyong</b>) por los <b>poomsae</b>.',
'El general Choi murió en <b>junio de 2002</b> y la ITF se dividió en varias facciones.'],
note:'Dato corregido: el apunte dice que la WTF se creó en 1970; fue en 1973.',
q:[['¿En qué año se fundó la ITF?',['1966','1955','1973','1980'],'Choi fundó la ITF en 1966.'],
['¿En qué año se creó la WTF?',['1973','1966','1970','1988'],'La WTF se creó en 1973, con sede en Seúl.'],
['¿Cómo es el combate en la ITF?',['A marcar, con protectores de manos y pies','Con contacto pleno y peto electrónico','Sin ningún protector','Solo con formas, sin combate'],'La ITF combate a marcar, sin contacto pleno.'],
['¿Qué formas adoptó la WTF en lugar de los hyong?',['Los poomsae','Los kata','Los tul','Los kibon'],'La WTF reemplazó los hyong por los poomsae.']]},
{id:'olimpico',t:'Camino olímpico',yr:'1973 – 2000',c:'#e0a800',p:[
'El <b>Comité Olímpico Internacional</b> reconoció a la WTF en <b>1980</b>. El taekwondo fue <b>deporte de demostración</b> en <b>Seúl 1988</b> y <b>Barcelona 1992</b>, y no estuvo en <b>Atlanta 1996</b>.',
'En <b>1994</b> se confirmó como deporte olímpico oficial a partir de <b>Sídney 2000</b>, para que todos los países llegaran preparados en igualdad de condiciones. A esa espera se la llamó <b>período de carencia</b>.',
'Un requisito olímpico era que el público pudiera seguir el resultado en todo momento: se logró con los <b>tableros electrónicos</b>.',
'Los <b>Juegos Olímpicos</b> se hacen cada 4 años; la <b>olimpíada</b> es el período entre dos juegos. Los <b>Mundiales</b> se hacen cada 2 años desde <b>Seúl 1973</b>. En los <b>Panamericanos</b>, el taekwondo debutó en <b>Indianápolis 1987</b>.'],
note:'Dato corregido: el apunte dice que el taekwondo está en los Panamericanos desde 1977; debutó en 1987.',
q:[['¿En qué Juegos Olímpicos fue deporte oficial por primera vez?',['Sídney 2000','Seúl 1988','Barcelona 1992','Atlanta 1996'],'En Seúl 1988 y Barcelona 1992 fue deporte de demostración.'],
['¿Qué es una olimpíada?',['El período de 4 años entre dos Juegos Olímpicos','Los Juegos Olímpicos mismos','Un torneo de taekwondo','La ceremonia de apertura'],'Es el período entre dos Juegos Olímpicos.'],
['¿Cada cuánto se hacen los Mundiales de taekwondo?',['Cada 2 años','Cada 4 años','Todos los años','Cada 3 años'],'Cada 2 años, desde Seúl 1973.'],
['¿Cuándo debutó el taekwondo en los Juegos Panamericanos?',['Indianápolis 1987','1977','Mar del Plata 1995','Sídney 2000'],'Debutó en Indianápolis 1987.']]},
{id:'argentina',t:'Taekwondo en Argentina',yr:'1967 – 2004',c:'#4aa3df',p:[
'En <b>1967</b> llegaron a la Argentina tres maestros coreanos: <b>Han Chang Kim</b>, <b>Nam Sung Choi</b> y <b>Kwan Duk Chung</b>. Más tarde se sumó <b>Chong Soo Lee</b>.',
'En la década del 70, Corea ordenó pasar a la WTF: <b>Han Chang Kim</b> y <b>Nam Sung Choi</b> aceptaron, y <b>Kwan Duk Chung</b> no. Algunos de sus alumnos siguieron en la ITF.',
'En <b>1980</b> había tres grupos fuertes: la Asociación Han Chang Kim, la Asociación Alumnos de Nam Sung Choi y la <b>Moo Duk Kwan</b>, dirigida por Chong Soo Lee.',
'En los Juegos Olímpicos representaron al país <b>Gabriel Taraborelli</b> (diploma olímpico) y <b>Alejandro Hernando</b> en <b>Sídney 2000</b>, y Alejandro Hernando y Vanina Sánchez Verón en <b>Atenas 2004</b>.'],
q:[['¿En qué año llegaron los primeros maestros coreanos a la Argentina?',['1967','1955','1973','1980'],'Llegaron en 1967.'],
['¿Qué maestro no aceptó pasar a la WTF?',['Kwan Duk Chung','Han Chang Kim','Nam Sung Choi','Chong Soo Lee'],'Kwan Duk Chung no aceptó; los otros dos fundadores sí.'],
['¿Quién dirigía la Moo Duk Kwan en 1980?',['Chong Soo Lee','Han Chang Kim','Nam Sung Choi','Kwan Duk Chung'],'La dirigía el maestro Chong Soo Lee.'],
['¿Quiénes representaron a la Argentina en Sídney 2000?',['Gabriel Taraborelli y Alejandro Hernando','Sebastián Crismanich y Vanina Sánchez','Han Chang Kim y Nam Sung Choi','Nadie: no hubo taekwondo'],'Gabriel Taraborelli y Alejandro Hernando.']]},
{id:'hoy',t:'Actualización: hasta hoy',yr:'2005 – hoy',c:'#b8860b',upd:true,p:[
'Esta parada no está en el apunte: suma hechos importantes posteriores a 2005.',
'En <b>Londres 2012</b>, <b>Sebastián Crismanich</b> ganó la <b>medalla de oro</b> en la categoría de <b>-80 kg</b>: el primer oro olímpico de la Argentina en taekwondo.',
'En <b>2017</b>, la WTF cambió su nombre a <b>World Taekwondo (WT)</b>, que es como se la conoce hoy.',
'Hoy los combates se puntúan con el <b>PSS</b> (Protection Scoring System): peto, cabezal y empeineras con sensores que marcan los puntos de forma electrónica.'],
q:[['¿Quién ganó el primer oro olímpico argentino en taekwondo?',['Sebastián Crismanich','Gabriel Taraborelli','Alejandro Hernando','Han Chang Kim'],'Sebastián Crismanich, en Londres 2012.'],
['¿En qué Juegos Olímpicos ganó ese oro?',['Londres 2012','Sídney 2000','Atenas 2004','Río 2016'],'Fue en Londres 2012, en -80 kg.'],
['¿Cómo se llama hoy la WTF?',['World Taekwondo (WT)','International Taekwondo Federation','Kukkiwon','Federación Coreana'],'Cambió su nombre en 2017.'],
['¿Qué es el PSS?',['El sistema electrónico de puntuación con sensores','Un tipo de patada con giro','Una sanción del árbitro','El uniforme oficial'],'Protection Scoring System: los protectores con sensores marcan los puntos.']]}];

export const EV=[[-57,'57 a. C.','Se funda el reino de Silla'],[-37,'37 a. C.','Se funda el reino de Koguryo'],[-18,'18 a. C.','Se funda el reino de Paekche'],[668,'668','Silla unifica la península'],[1910,'1910','Japón ocupa Corea'],[1945,'1945','Termina la ocupación japonesa'],[1955,'1955','Se adopta el nombre Taekwondo'],[1966,'1966','Choi Hong Hi funda la ITF'],[1967,'1967','Llegan los maestros coreanos a la Argentina'],[1972,'1972','Se inaugura el Kukkiwon'],[1973,'1973','Se crea la WTF y se hace el primer Mundial en Seúl'],[1980,'1980','El COI reconoce a la WTF'],[1987,'1987','Debut en los Panamericanos (Indianápolis)'],[1988,'1988','Deporte de demostración en Seúl'],[1994,'1994','Se confirma como deporte olímpico oficial'],[2000,'2000','Debut olímpico oficial en Sídney'],[2002,'2002','Muere el general Choi Hong Hi'],[2012,'2012','Crismanich gana el oro en Londres'],[2017,'2017','La WTF pasa a llamarse World Taekwondo']];

export const WHO=[['El general Choi Hong Hi',['Fui militar y llegué a general.','Estuve preso durante la ocupación japonesa.','Impulsé el nombre Taekwondo en 1955 y fundé la ITF en 1966.']],
['Los Hwarang',['Fuimos jóvenes guerreros famosos por nuestra disciplina.','Entrenábamos en montañas y ríos porque los considerábamos sagrados.','Ayudamos al reino de Silla a unificar la península.']],
['Han Chang Kim',['Llegué a la Argentina en 1967.','Fui uno de los tres primeros maestros coreanos del país.','Acepté pasar a la WTF y en 1980 una asociación llevaba mi nombre.']],
['Nam Sung Choi',['Llegué a la Argentina en 1967.','Acepté pasar a la WTF en la década del 70.','En 1980 una asociación se llamaba "Alumnos de" mi nombre.']],
['Kwan Duk Chung',['Llegué a la Argentina en 1967.','No acepté pasar a la WTF.','En los 70 mi grupo era de los más fuertes, hasta que dejé el país.']],
['Chong Soo Lee',['Me sumé después de los tres primeros maestros coreanos.','No fui de los que llegaron en 1967.','En 1980 dirigía la Moo Duk Kwan.']],
['Sebastián Crismanich',['Soy taekwondista argentino.','Competí en la categoría de -80 kg.','Gané la medalla de oro en Londres 2012.']],
['Gabriel Taraborelli',['Representé a la Argentina en el debut olímpico oficial del taekwondo.','Competí en Sídney 2000.','Obtuve un diploma olímpico.']]];

// Notas para el profesor: datos del apunte que se corrigieron. La página las muestra solo con sesión de admin.
export const NOTAS = [
  "Koguryo estaba al norte de la península; Paekche al suroeste y Silla al sureste (el apunte los ubica al revés).",
  "Silla unificó la península en el 668 d. C., no en el 427 (en el 427 Koguryo trasladó su capital a Pyongyang).",
  "Choi Hong Hi estuvo preso por los japoneses en Pyongyang y la liberación de 1945 lo dejó libre; las fuentes no registran una condena a muerte en Japón.",
  "La WTF se fundó en 1973 (el Kukkiwon se inauguró en 1972), no en 1970.",
  "El taekwondo debutó en los Juegos Panamericanos en Indianápolis 1987, no en 1977.",
  "El Mundial 2003 se hizo en Garmisch-Partenkirchen (Alemania), no en Sindelfingen.",
  "El apellido del representante de Sídney 2000 se escribe Taraborelli.",
  "La parada 7 (después de 2005) no está en el apunte: se agregó como actualización."
]
