import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import Raiz from './Raiz'
import { poomsaePorSlug } from './poomsae/catalogo'
import { pasosDeForma } from './poomsae/formas'

export { metaDeRuta, RUTAS_PUBLICAS } from './seo'

// Movimientos de la forma de esta URL, para que lleguen en el HTML de la página
export function pasosPoomsae(pathname) {
  const slug = pathname.match(/^\/poomsae\/([^/]+)$/)?.[1]
  const forma = poomsaePorSlug(slug)
  return forma ? { slug, pasos: pasosDeForma(forma.id) } : null
}

// Lo usa el backend (npm run build genera dist-server/entry-server.js)
export function render(url, datos) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <Raiz datos={datos} />
      </StaticRouter>
    </StrictMode>,
  )
}
