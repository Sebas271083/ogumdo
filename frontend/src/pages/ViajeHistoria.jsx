import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import PageHero from '../components/PageHero'
import { useAuth } from '../context/AuthContext'
import { EV, NOTAS } from '../historia/datos'

// El juego (camino de paradas, minijuegos, sonidos) se descarga recién con la página abierta
function Juego() {
  const raiz = useRef(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelado = false
    let desmontar = null
    import('../historia/juego')
      .then(({ montarHistoria }) => {
        if (!cancelado) desmontar = montarHistoria(raiz.current)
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

  if (error) return <div className="empty">No se pudo abrir el juego. Abajo tenés las fechas clave.</div>
  return <div className="voc hist" ref={raiz} />
}

export default function ViajeHistoria() {
  const { user } = useAuth()
  // Las notas sobre el apunte las ve solo el profesor (no van en el HTML del servidor)
  const profesor = user?.rol === 'admin'

  return (
    <>
      <PageHero
        eyebrow="Historia"
        titulo={
          <>
            Viaje por la historia del <span className="accent">taekwondo</span>
          </>
        }
      >
        <p>
          De los tres reinos de Corea a los Juegos Olímpicos y la llegada a la Argentina. Más detalles en la página de{' '}
          <Link to="/historia">historia</Link>.
        </p>
      </PageHero>

      <section className="voc-seccion">
        <div className="container">
          <Juego />

          <Link className="acceso-poomsae acceso-historia" to="/estudiar-historia">
            <span aria-hidden="true">史</span>
            <div>
              <strong>¿Querés estudiar el tema?</strong>
              <small>Resumen, mapa conceptual, tarjetas de repaso y línea de tiempo</small>
            </div>
            <span aria-hidden="true">→</span>
          </Link>

          <h2 className="glosario-titulo">Fechas clave</h2>
          <ol className="hist-fechas">
            {EV.map(([orden, anio, hecho]) => (
              <li key={orden}>
                <strong>{anio}</strong>
                <span>{hecho}</span>
              </li>
            ))}
          </ol>

          {profesor && (
            <aside className="hist-notas">
              <h2>Notas para el profesor</h2>
              <p className="muted">Datos del apunte que se corrigieron en el juego. Solo los ves vos, con tu sesión iniciada.</p>
              <ul>
                {NOTAS.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </section>
    </>
  )
}
