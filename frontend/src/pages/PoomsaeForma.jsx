import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useDatosIniciales } from '../context/DatosContext'
import { POOMSAE, poomsaePorSlug } from '../poomsae/catalogo'
import NoEncontrada from './NoEncontrada'

// Escenario 3D. El visor y three.js se descargan recién al entrar a una forma.
function Visor({ forma }) {
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelado = false
    let desmontar = null
    Promise.all([import('three'), import('../poomsae/visor')])
      .then(([THREE, { montarVisor }]) => {
        if (!cancelado) desmontar = montarVisor(THREE, forma.id)
      })
      .catch((err) => {
        console.error(err)
        if (!cancelado) setError(true)
      })
    return () => {
      cancelado = true
      desmontar?.()
    }
  }, [forma.id])

  if (error) return <div className="empty">No se pudo abrir el visor 3D en este dispositivo. Abajo tenés todos los movimientos.</div>

  return (
    <>
      <div id="stage">
        <div className="tl" id="lab1" />
        <div className="tl" id="lab2" />
        <div className="tl k" id="lab3" />
        <div id="pic" aria-hidden="true">
          <div id="picImgs" />
          <div id="picNum" />
        </div>
      </div>

      <div className="visor-info" aria-live="polite">
        <div className="visor-paso" id="paso" />
        <div className="visor-ko" id="ko" />
        <div className="visor-ro" id="ro" />
        <div className="visor-es" id="es" />
      </div>

      <div className="visor-fila" id="chips" aria-label="Elegir movimiento" />
      <div className="visor-fila">
        <button id="bPlay">Pausar</button>
        <button id="bSlow">Cámara lenta</button>
        <button id="bSpin">Girar cámara</button>
      </div>
      <p className="muted visor-ayuda">Arrastrá sobre la figura para mirarla desde otro ángulo.</p>
    </>
  )
}

export default function PoomsaeForma() {
  const { slug } = useParams()
  const forma = poomsaePorSlug(slug)
  const { poomsae } = useDatosIniciales()
  // En la primera carga los movimientos vienen del servidor; al navegar se piden aparte
  const iniciales = poomsae?.slug === slug ? poomsae.pasos : null
  const [cargados, setCargados] = useState({ slug: null, pasos: null })
  const pasos = iniciales ?? (cargados.slug === slug ? cargados.pasos : null)

  useEffect(() => {
    if (!forma || iniciales) return
    let cancelado = false
    import('../poomsae/formas').then(({ pasosDeForma }) => {
      if (!cancelado) setCargados({ slug, pasos: pasosDeForma(forma.id) })
    })
    return () => {
      cancelado = true
    }
  }, [forma, iniciales, slug])

  if (!forma) return <NoEncontrada />

  return (
    <>
      <div className="page-hero poomsae-hero">
        <div className="container">
          <Link className="volver" to="/poomsae">
            ← Todas las formas
          </Link>
          <h1>
            {forma.ro} <span className="accent">{forma.ko}</span>
          </h1>
          <p>
            Los {forma.movimientos} movimientos, con el nombre de cada técnica y postura en coreano. Las líneas blancas del
            tatami marcan el recorrido.
          </p>
          <nav className="formas-nav" aria-label="Elegir forma">
            {POOMSAE.map((p) => (
              <Link key={p.slug} to={`/poomsae/${p.slug}`} className={p.slug === slug ? 'on' : ''}>
                {p.ko}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <section className="poomsae-visor">
        <div className="container angosto-visor">
          {/* key: cada forma arma su escena desde cero */}
          <Visor key={forma.id} forma={forma} />

          <h2 className="pasos-titulo">Movimiento por movimiento</h2>
          <ol className="pasos-lista">
            {pasos?.map((p) => (
              <li key={p.num}>
                <span className="pasos-num">{p.num}</span>
                <div>
                  <strong lang="ko">{p.ko}</strong>
                  <small>{p.ro}</small>
                  <p>{p.es}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
