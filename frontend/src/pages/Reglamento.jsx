import { useEffect, useRef, useState } from 'react'
import PageHero from '../components/PageHero'
import { RESUMEN_HTML } from '../reglamento/datos'

// El juego (escena animada, minijuegos, sonidos) se descarga recién con la página abierta
function Juego() {
  const raiz = useRef(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelado = false
    let desmontar = null
    import('../reglamento/juego')
      .then(({ montarReglamento }) => {
        if (!cancelado) desmontar = montarReglamento(raiz.current)
      })
      .catch((err) => {
        console.error(err)
        if (!cancelado) setError(true)
      })
    return () => {
      cancelado = true
      desmontar?.()
    }
  }, [])

  if (error) return <div className="empty">No se pudo abrir el juego. Abajo tenés el resumen del reglamento.</div>
  return <div className="voc regl" ref={raiz} />
}

export default function Reglamento() {
  return (
    <>
      <PageHero
        eyebrow="Reglamento"
        titulo={
          <>
            Aprendé el reglamento de <span className="accent">combate</span> jugando
          </>
        }
      >
        <p>Basado en el resumen de arbitraje WT 2026. Cada acierto suma para tu licencia de árbitro.</p>
      </PageHero>

      <section className="voc-seccion">
        <div className="container">
          <Juego />

          <h2 className="glosario-titulo">Resumen del reglamento</h2>
          {/* Texto fijo de reglamento/datos.js: va en el HTML del servidor para que lo lea Google */}
          <div className="regl-resumen" dangerouslySetInnerHTML={{ __html: RESUMEN_HTML }} />
        </div>
      </section>
    </>
  )
}
