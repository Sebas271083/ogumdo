// Material de estudio de la historia del taekwondo (página /estudiar-historia).
// Sale del apunte de historia, con los mismos datos corregidos que el juego (ver NOTAS en datos.js).
// **texto** se muestra en negrita.

// Resumen por unidad: las mismas siete paradas del juego (id = id de la parada en datos.js)
export const UNIDADES = [
  {
    id: 'antigua',
    puntos: [
      'Las tribus de la península practicaban **danzas, ritos religiosos y ejercicios para la salud**; después los usaron para defenderse de tribus rivales.',
      'Copiaron posturas de ataque y defensa de animales como el **tigre** y el **oso**. Lo sabemos por **pinturas en cuevas** y **murales en tumbas**.',
      'Los **tres reinos**: **Silla** (57 a. C.), **Koguryo** (37 a. C.) y **Paekche** (18 a. C.).',
      'Ubicación: **Koguryo al norte**, **Paekche al suroeste** y **Silla al sureste**.',
      'Los **Hwarang** eran jóvenes guerreros de **Silla**, famosos por su **disciplina** y su **ferocidad**. Entrenaban en montañas y orillas de ríos porque los consideraban sagrados.',
      'Gracias a los Hwarang, **Silla unificó la península en el 668 d. C.**',
      'Artes marciales antiguas, de la más antigua a la más reciente: **Soobak-Do → Taekkyon → Tang Su Do**.',
    ],
  },
  {
    id: 'ocupacion',
    puntos: [
      'En **1910** Japón ocupó Corea y prohibió toda manifestación cultural, social y deportiva que no fuera japonesa.',
      'Solo la **policía coreana** podía practicar **karate**, para colaborar con el orden.',
      'Las artes coreanas sobrevivieron **en el exilio** (por ejemplo, en China) y **a escondidas en las familias**: los padres enseñaban a los hijos.',
      'En **1945**, con el fin de la Segunda Guerra Mundial, terminaron **35 años** de dominio japonés. Volvieron el Taekkyon, el Tang Su Do y otras artes.',
      'La influencia del karate duró años. El estilo coreano, **veloz y ágil**, se fue diferenciando del japonés, **fuerte, duro y trabado**.',
    ],
  },
  {
    id: 'nace',
    puntos: [
      '**Choi Hong Hi** era un militar coreano. Estuvo **preso por los japoneses en Pyongyang** por participar en el movimiento por la independencia; la liberación de 1945 lo dejó libre y llegó a **general**.',
      'Le encargaron reorganizar un cuerpo del ejército y buscó maestros de artes marciales para entrenar a los soldados en **combate cuerpo a cuerpo**.',
      'Combinó lo mejor de distintas artes, **incluido el karate** que él practicaba.',
      'En **1955**, diez años después del fin de la guerra, se adoptó el nombre **TAEKWONDO**.',
      '**Tae** = pie · **Kwon** = puño · **Do** = camino: **el camino de los pies y los puños**.',
    ],
  },
  {
    id: 'division',
    puntos: [
      'Como presidente de la Asociación Coreana de Taekwondo, Choi fundó la **ITF** (International Taekwondo Federation) en **1966**.',
      'Por sus conflictos con el gobierno de Corea del Sur se fue a vivir a **Canadá**.',
      'Para Corea, el taekwondo era de todo el país y no de una persona: en **1972** se inauguró el **Kukkiwon** y en **1973** se creó la **WTF** (World Taekwondo Federation), con sede en **Seúl**.',
      '**ITF**: protectores de manos y pies, combate **a marcar** (sin contacto pleno) y mantuvo sus formas (**hyong**).',
      '**WTF**: siguió con contacto pleno y peto, y sumó **cabezal, inguinal, canilleras y antebrazos**. Cambió los hyong por los **poomsae**.',
      'Choi murió en **junio de 2002** y la ITF se dividió en varias facciones.',
    ],
  },
  {
    id: 'olimpico',
    puntos: [
      '**Juegos Olímpicos**: se hacen **cada 4 años**. **Olimpíada**: el período entre dos Juegos.',
      'El **COI** reconoció a la WTF en **1980**.',
      '**Deporte de demostración** en **Seúl 1988** y **Barcelona 1992**; no estuvo en **Atlanta 1996**.',
      'En **1994** se confirmó como deporte olímpico oficial desde **Sídney 2000**, para que todos los países llegaran preparados en igualdad de condiciones: esa espera es el **período de carencia**.',
      'Requisito olímpico: que el público pudiera seguir el resultado en todo momento. Se logró con los **tableros electrónicos**.',
      'Los **Mundiales** se hacen **cada 2 años**, desde **Seúl 1973**.',
      '**Panamericanos**: el taekwondo debutó en **Indianápolis 1987**. En 1995 se hicieron en **Mar del Plata**.',
    ],
  },
  {
    id: 'argentina',
    puntos: [
      'En **1967** llegaron tres maestros coreanos: **Han Chang Kim**, **Nam Sung Choi** y **Kwan Duk Chung**. Más tarde se sumó **Chong Soo Lee**.',
      'En los años 70, Corea ordenó pasar a la WTF: **Han Chang Kim** y **Nam Sung Choi** aceptaron; **Kwan Duk Chung** no. Algunos de sus alumnos siguieron en la ITF.',
      'En los 70 uno de los grupos más fuertes fue el de **Kwan Duk Chung**, hasta que dejó el país.',
      'En **1980** había tres grupos fuertes: la **Asociación Han Chang Kim**, la **Asociación Alumnos de Nam Sung Choi** y la **Moo Duk Kwan** (maestro Chong Soo Lee).',
      'Juegos Olímpicos: **Sídney 2000**: Gabriel **Taraborelli** (diploma olímpico) y Alejandro **Hernando**. **Atenas 2004**: Alejandro Hernando y Vanina **Sánchez Verón**.',
    ],
  },
  {
    id: 'hoy',
    puntos: [
      'En **Londres 2012**, **Sebastián Crismanich** ganó la **medalla de oro** en **-80 kg**: el primer oro olímpico de la Argentina en taekwondo.',
      'En **2017** la WTF cambió su nombre a **World Taekwondo (WT)**.',
      'Hoy los combates se puntúan con el **PSS** (Protection Scoring System): peto, cabezal y empeineras con sensores que marcan los puntos.',
    ],
  },
]

// Mapa conceptual: del centro (taekwondo) salen seis ramas
export const MAPA = [
  {
    titulo: 'Orígenes',
    yr: 'Hasta el 668 d. C.',
    color: 'verde',
    nodos: [
      ['Tribus', 'Danzas, ritos y ejercicios → defensa. Posturas del tigre y el oso'],
      ['Tres reinos', 'Koguryo (norte) · Paekche (suroeste) · Silla (sureste)'],
      ['Hwarang', 'Guerreros de Silla → unificación en el 668'],
      ['Artes antiguas', 'Soobak-Do → Taekkyon → Tang Su Do'],
    ],
  },
  {
    titulo: 'Ocupación japonesa',
    yr: '1910 – 1945',
    color: 'gris',
    nodos: [
      ['Prohibición', 'Nada que no fuera japonés'],
      ['Karate', 'Solo para la policía coreana'],
      ['Resistencia', 'Exilio y práctica a escondidas en las familias'],
      ['1945', 'Fin del dominio: 35 años'],
    ],
  },
  {
    titulo: 'Nace el taekwondo',
    yr: '1955',
    color: 'rojo',
    nodos: [
      ['Choi Hong Hi', 'Militar, preso de los japoneses, después general'],
      ['Para el ejército', 'Combate cuerpo a cuerpo, mezcla de artes (incluido el karate)'],
      ['Tae · Kwon · Do', 'Pie · puño · camino'],
    ],
  },
  {
    titulo: 'Dos estilos',
    yr: '1966 – 2002',
    color: 'azul',
    nodos: [
      ['ITF · 1966', 'Choi · Canadá · combate a marcar · hyong'],
      ['WTF · 1973', 'Seúl · Kukkiwon (1972) · contacto pleno · poomsae'],
      ['2002', 'Muere Choi; la ITF se divide'],
      ['2017', 'La WTF pasa a llamarse World Taekwondo (WT)'],
    ],
  },
  {
    titulo: 'Deporte olímpico',
    yr: '1980 – hoy',
    color: 'oro',
    nodos: [
      ['COI · 1980', 'Reconoce a la WTF'],
      ['Demostración', 'Seúl 1988 y Barcelona 1992'],
      ['Período de carencia', 'Sin Atlanta 1996 → oficial en Sídney 2000'],
      ['Tecnología', 'Tableros electrónicos y PSS'],
    ],
  },
  {
    titulo: 'Argentina',
    yr: '1967 – hoy',
    color: 'celeste',
    nodos: [
      ['1967', 'Han Chang Kim, Nam Sung Choi y Kwan Duk Chung'],
      ['Años 70', 'Kim y Choi pasan a la WTF; Chung no'],
      ['1980', 'Han Chang Kim · Alumnos de Nam Sung Choi · Moo Duk Kwan'],
      ['Londres 2012', 'Crismanich: primer oro olímpico'],
    ],
  },
]

// Cuadro comparativo ITF / WTF
export const COMPARA = [
  ['Fundación', '1966, por el general Choi Hong Hi', '1973, por las autoridades de Corea del Sur'],
  ['Sede', 'Choi se fue a Canadá', 'Seúl (Kukkiwon, inaugurado en 1972)'],
  ['Combate', 'A marcar, sin contacto pleno', 'Contacto pleno'],
  ['Protecciones', 'De manos y pies', 'Peto, cabezal, inguinal, canilleras y antebrazos'],
  ['Formas', 'Mantuvo las formas tradicionales (hyong)', 'Cambió los hyong por los poomsae'],
  ['Juegos Olímpicos', 'No', 'Sí: oficial desde Sídney 2000'],
  ['Hoy', 'Dividida en facciones desde la muerte de Choi (2002)', 'Se llama World Taekwondo (WT) desde 2017'],
]

// Personajes
export const PERSONAJES = [
  ['General Choi Hong Hi', 'Militar coreano, preso por los japoneses en Pyongyang. Impulsó el nombre Taekwondo (1955), fundó la ITF (1966) y se fue a Canadá. Murió en junio de 2002.'],
  ['Los Hwarang', 'Jóvenes guerreros del reino de Silla, famosos por su disciplina. Ayudaron a unificar la península en el 668 d. C.'],
  ['Han Chang Kim', 'Uno de los tres maestros que llegaron a la Argentina en 1967. Pasó a la WTF; en 1980 dirigía la Asociación Han Chang Kim.'],
  ['Nam Sung Choi', 'Llegó a la Argentina en 1967 y pasó a la WTF. En 1980 existía la Asociación Alumnos de Nam Sung Choi.'],
  ['Kwan Duk Chung', 'Llegó en 1967 y no aceptó pasar a la WTF. Su grupo fue de los más fuertes en los 70, hasta que dejó el país.'],
  ['Chong Soo Lee', 'Se sumó después de los tres primeros maestros. En 1980 dirigía la Moo Duk Kwan.'],
  ['Gabriel Taraborelli', 'Representó a la Argentina en Sídney 2000, el debut olímpico oficial, y obtuvo un diploma olímpico.'],
  ['Alejandro Hernando', 'Representó a la Argentina en Sídney 2000 y Atenas 2004.'],
  ['Vanina Sánchez Verón', 'Representó a la Argentina en Atenas 2004.'],
  ['Sebastián Crismanich', 'Ganó el oro en Londres 2012 (-80 kg): el primer oro olímpico argentino en taekwondo.'],
]

// Juegos Olímpicos
export const OLIMPICOS = [
  ['1988', 'Seúl (Corea)', 'Deporte de demostración'],
  ['1992', 'Barcelona (España)', 'Deporte de demostración'],
  ['1996', 'Atlanta (EE. UU.)', 'No participa'],
  ['2000', 'Sídney (Australia)', 'Deporte oficial. Argentina: Gabriel Taraborelli y Alejandro Hernando'],
  ['2004', 'Atenas (Grecia)', 'Deporte oficial. Argentina: Alejandro Hernando y Vanina Sánchez Verón'],
  ['2012', 'Londres (Reino Unido)', 'Sebastián Crismanich, oro en -80 kg'],
]

// Mundiales (cada 2 años)
export const MUNDIALES = [
  ['1973', 'Seúl (Corea)'],
  ['1975', 'Seúl (Corea)'],
  ['1977', 'Chicago (EE. UU.)'],
  ['1979', 'Stuttgart (Alemania)'],
  ['1981', 'Guayaquil (Ecuador)'],
  ['1983', 'Copenhague (Dinamarca)'],
  ['1985', 'Seúl (Corea)'],
  ['1987', 'Barcelona (España)'],
  ['1989', 'Seúl (Corea)'],
  ['1991', 'Atenas (Grecia)'],
  ['1993', 'Nueva York (EE. UU.)'],
  ['1995', 'Manila (Filipinas)'],
  ['1997', 'Hong Kong'],
  ['1999', 'Edmonton (Canadá)'],
  ['2001', 'Jeju (Corea)'],
  ['2003', 'Garmisch-Partenkirchen (Alemania)'],
  ['2005', 'Madrid (España)'],
]

// Tarjetas de repaso que se suman a las preguntas de las paradas [unidad, pregunta, respuesta]
export const TARJETAS_EXTRA = [
  ['antigua', '¿Qué artes marciales antiguas se destacan, de la más antigua a la más reciente?', 'Soobak-Do, Taekkyon y Tang Su Do.'],
  ['antigua', '¿Dónde entrenaban los Hwarang y por qué?', 'En montañas y orillas de ríos, porque los consideraban sagrados.'],
  ['antigua', '¿Cómo sabemos que en la Corea antigua se practicaban artes marciales?', 'Por pinturas en techos de cuevas y murales en tumbas.'],
  ['ocupacion', '¿En qué se diferenciaba el estilo coreano del japonés?', 'El coreano es veloz y ágil; el japonés, fuerte, duro y trabado.'],
  ['nace', '¿Dónde estuvo preso Choi Hong Hi?', 'En Pyongyang, preso de los japoneses por participar en el movimiento por la independencia.'],
  ['division', '¿Por qué Choi se fue a vivir a Canadá?', 'Por sus conflictos con el gobierno de Corea del Sur.'],
  ['division', '¿Qué se inauguró en Seúl en 1972?', 'El Kukkiwon.'],
  ['division', '¿Qué protecciones sumó la WTF además del peto?', 'Cabezal, inguinal, canilleras y antebrazos.'],
  ['division', '¿Qué pasó con la ITF después de la muerte de Choi (2002)?', 'Se dividió en varias facciones.'],
  ['olimpico', '¿Qué es el período de carencia?', 'La espera hasta Sídney 2000 (en lugar de Atlanta 1996) para que todos los países llegaran preparados en igualdad de condiciones.'],
  ['olimpico', '¿En qué año el COI reconoció a la WTF?', 'En 1980.'],
  ['olimpico', '¿Qué requisito olímpico se cumplió con los tableros electrónicos?', 'Que el público pudiera seguir el resultado del combate en todo momento.'],
  ['olimpico', '¿Dónde se hicieron los Juegos Panamericanos de 1995?', 'En Mar del Plata.'],
  ['argentina', '¿Cuáles eran los tres grupos fuertes en la Argentina en 1980?', 'La Asociación Han Chang Kim, la Asociación Alumnos de Nam Sung Choi y la Moo Duk Kwan (Chong Soo Lee).'],
  ['argentina', '¿Quiénes representaron a la Argentina en Atenas 2004?', 'Alejandro Hernando y Vanina Sánchez Verón.'],
]
