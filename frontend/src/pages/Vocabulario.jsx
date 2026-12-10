import { useEffect, useRef, useState } from 'react'
import PageHero from '../components/PageHero'
import { CATS, T, norm } from '../vocabulario/datos'

// El juego (pantallas, combate, sonidos) se descarga recién con la página abierta
function Juego() {
  const raiz = useRef(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelado = false
    let desmontar = null
    import('../vocabulario/juego')
      .then(({ montarJuego }) => {
        if (!cancelado) desmontar = montarJuego(raiz.current)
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

  if (error) return <div className="empty">No se pudo abrir el juego. Abajo tenés todo el vocabulario.</div>
  return <div className="voc" ref={raiz} />
}

function Glosario() {
  const [busqueda, setBusqueda] = useState('')
  const n = norm(busqueda)
  const temas = Object.entries(CATS)
    .map(([c, nombre]) => ({
      c,
      nombre,
      palabras: T.filter((t) => t.c === c && (!n || norm(t.ko).includes(n) || norm(t.es).includes(n))),
    }))
    .filter((t) => t.palabras.length)

  return (
    <>
      <input
        className="glosario-buscar"
        type="search"
        placeholder="Buscar en coreano o castellano"
        aria-label="Buscar palabra"
        value={busqueda}
        onChange={(ev) => setBusqueda(ev.target.value)}
      />
      {temas.length === 0 && <p className="muted">No encontré esa palabra.</p>}
      <div className="glosario">
        {temas.map((t) => (
          <div key={t.c}>
            <h3>{t.nombre}</h3>
            <table>
              <tbody>
                {t.palabras.map((p) => (
                  <tr key={p.id}>
                    <td>{p.ko}</td>
                    <td>{p.es}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </>
  )
}

export default function Vocabulario() {
  return (
    <>
      <PageHero
        eyebrow="Vocabulario"
        titulo={
          <>
            Aprendé el coreano del <span className="accent">taekwondo</span> jugando
          </>
        }
      >
        <p>Las {T.length} palabras del apunte de la escuela en cuatro juegos. Cada acierto suma puntos para subir de cinturón.</p>
      </PageHero>

      <section className="voc-seccion">
        <div className="container">
          <Juego />

          <h2 className="glosario-titulo">Todo el vocabulario</h2>
          <Glosario />
        </div>
      </section>
    </>
  )
}
