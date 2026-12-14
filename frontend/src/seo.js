// Títulos y descripciones de cada página. Lo usa el navegador (useSeo) y también el backend
// al renderizar en el servidor, así Google ve el mismo texto que el visitante.

import { POOMSAE } from './poomsae/catalogo'

export const RUTAS_PUBLICAS = [
  '/',
  '/historia',
  '/profesor',
  '/galeria',
  '/calendario',
  '/descargas',
  '/poomsae',
  ...POOMSAE.map((p) => `/poomsae/${p.slug}`),
  '/vocabulario',
  '/reglamento',
  '/viaje-historia',
  '/estudiar-historia',
  '/contacto',
]

export function metaDeRuta(pathname, escuela = {}) {
  const nombre = escuela.nombre || 'Ogum Do Taekwondo'
  // "barrio" en escuela.json: es la palabra clave que más pesa en las búsquedas locales
  const zona = escuela.barrio ? `${escuela.barrio}, CABA` : 'CABA'

  const metas = {
    '/': {
      titulo: `Clases de Taekwondo en ${zona} | ${nombre}`,
      descripcion: `Escuela de taekwondo en ${zona}. Clases infantiles y de adultos con un Sabonim 6° Dan y más de 20 años de trayectoria. ¡Tu primera clase es gratis!`,
    },
    '/historia': {
      titulo: `Historia del Taekwondo: orígenes, filosofía y cinturones | ${nombre}`,
      descripcion:
        'De los guerreros Hwarang a los Juegos Olímpicos: los orígenes del taekwondo, sus cinco principios y el significado de cada color de cinturón.',
    },
    '/profesor': {
      titulo: `Nuestro Sabonim: trayectoria y graduaciones | ${nombre}`,
      descripcion: `Conocé al Sabonim de ${nombre}: su camino en el taekwondo, sus graduaciones Dan y sus certificaciones.`,
    },
    '/galeria': {
      titulo: `Fotos de clases, exámenes y torneos | ${nombre}`,
      descripcion: `Galería de ${nombre}: entrenamientos, exámenes de graduación y torneos de taekwondo en ${zona}.`,
    },
    '/calendario': {
      titulo: `Calendario: exámenes, torneos y fechas importantes | ${nombre}`,
      descripcion: `Próximos exámenes de graduación, torneos, seminarios y fechas importantes de ${nombre}.`,
    },
    '/descargas': {
      titulo: `Material de estudio: reglamentos, videos e historia del Taekwondo | ${nombre}`,
      descripcion:
        'Historia del taekwondo, reglamentos de arbitraje, traducciones y terminología coreana, poomsae, videos y más material para descargar.',
    },
    '/poomsae': {
      titulo: `Poomsae en 3D: Taegeuk, Koryo y Keumgang paso a paso | ${nombre}`,
      descripcion:
        'Aprendé los poomsae de taekwondo en 3D: Taegeuk 1 a 8, Koryo y Keumgang, movimiento por movimiento y con los nombres en coreano.',
    },
    ...Object.fromEntries(
      POOMSAE.map((p) => [
        `/poomsae/${p.slug}`,
        {
          titulo: `${p.ro} (${p.ko}) en 3D paso a paso | ${nombre}`,
          descripcion: `${p.ro} (${p.ko}): los ${p.movimientos} movimientos de este poomsae de taekwondo en 3D, con el nombre de cada técnica en coreano y su explicación.`,
        },
      ]),
    ),
    '/vocabulario': {
      titulo: `Vocabulario de taekwondo en coreano: traducciones y juegos | ${nombre}`,
      descripcion:
        'Qué significa cada palabra coreana del taekwondo: técnicas, posiciones, números, competencia y más, con juegos para practicar y un buscador.',
    },
    '/reglamento': {
      titulo: `Reglamento de combate de taekwondo WT: puntos, gam-jeom y round de oro | ${nombre}`,
      descripcion:
        'Cuánto vale cada técnica, qué es gam-jeom, cómo se gana un combate, el round de oro y las voces del árbitro, con juegos para practicar el reglamento WT.',
    },
    '/viaje-historia': {
      titulo: `Historia del taekwondo en juego: de los Hwarang a los Juegos Olímpicos | ${nombre}`,
      descripcion:
        'Un viaje por la historia del taekwondo: los tres reinos de Corea, la ocupación japonesa, Choi Hong Hi, ITF y WTF, el camino olímpico y la llegada a la Argentina, con preguntas y minijuegos.',
    },
    '/estudiar-historia': {
      titulo: `Historia del taekwondo para estudiar: resumen, mapa conceptual y tarjetas | ${nombre}`,
      descripcion:
        'Resumen por unidades, mapa conceptual, tarjetas de repaso, línea de tiempo, diferencias entre ITF y WTF, personajes y torneos de la historia del taekwondo.',
    },
    '/contacto': {
      titulo: `Contacto y horarios – Taekwondo en ${zona} | ${nombre}`,
      descripcion: `Horarios, dirección y contacto de ${nombre}${escuela.direccion ? ` (${escuela.direccion})` : ''}. Reservá tu clase de prueba gratis por WhatsApp o desde la web.`,
    },
    '/login': { titulo: `Acceso alumnos | ${nombre}`, indexar: false },
    '/alumno': { titulo: `Mi panel | ${nombre}`, indexar: false },
    '/admin': { titulo: `Panel de administración | ${nombre}`, indexar: false },
  }

  const meta = metas[pathname] ?? { titulo: `Página no encontrada | ${nombre}`, indexar: false, noEncontrada: true }
  return { indexar: true, descripcion: escuela.descripcion, ...meta }
}
