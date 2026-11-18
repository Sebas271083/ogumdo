// Lista liviana de las formas para el índice, el menú y el SEO (sin los movimientos ni el 3D)
export const POOMSAE = [
  { id: 1, slug: 'taegeuk-1', ko: '태극 1장', ro: 'Taegeuk Il Jang', movimientos: 18, grupo: 'Taegeuk' },
  { id: 2, slug: 'taegeuk-2', ko: '태극 2장', ro: 'Taegeuk I Jang', movimientos: 18, grupo: 'Taegeuk' },
  { id: 3, slug: 'taegeuk-3', ko: '태극 3장', ro: 'Taegeuk Sam Jang', movimientos: 20, grupo: 'Taegeuk' },
  { id: 4, slug: 'taegeuk-4', ko: '태극 4장', ro: 'Taegeuk Sa Jang', movimientos: 21, grupo: 'Taegeuk' },
  { id: 5, slug: 'taegeuk-5', ko: '태극 5장', ro: 'Taegeuk O Jang', movimientos: 20, grupo: 'Taegeuk' },
  { id: 6, slug: 'taegeuk-6', ko: '태극 6장', ro: 'Taegeuk Yuk Jang', movimientos: 19, grupo: 'Taegeuk' },
  { id: 7, slug: 'taegeuk-7', ko: '태극 7장', ro: 'Taegeuk Chil Jang', movimientos: 25, grupo: 'Taegeuk' },
  { id: 8, slug: 'taegeuk-8', ko: '태극 8장', ro: 'Taegeuk Pal Jang', movimientos: 24, grupo: 'Taegeuk' },
  { id: 9, slug: 'koryo', ko: '고려', ro: 'Koryo', movimientos: 30, grupo: 'Yudanja' },
  { id: 10, slug: 'keumgang', ko: '금강', ro: 'Keumgang', movimientos: 27, grupo: 'Yudanja' },
]

export const poomsaePorSlug = (slug) => POOMSAE.find((p) => p.slug === slug)
