import { useState } from 'react'
import { Link } from 'react-router'
import PageHero from '../components/PageHero'
import { EV, ST } from '../historia/datos'
import { COMPARA, MAPA, MUNDIALES, OLIMPICOS, PERSONAJES, TARJETAS_EXTRA, UNIDADES } from '../historia/estudio'

// **texto** → negrita
const negrita = (s) => s.split('**').map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t))

const PARADA = Object.fromEntries(ST.map((s, i) => [s.id, { ...s, n: i + 1 }]))

// Tarjetas: las preguntas de cada parada del juego más las de estudio.js, agrupadas por unidad
const TARJETAS = ST.flatMap((s) => [
  ...s.q.map((q) => ({ u: s.id, p: q[0], r: q[1][0], x: q[2] })),
  ...TARJETAS_EXTRA.filter(([u]) => u === s.id).map(([u, p, r]) => ({ u, p, r })),
])

const PESTANAS = [
  ['resumen', 'Resumen'],
  ['mapa', 'Mapa conceptual'],
  ['tarjetas', 'Tarjetas'],
  ['linea', 'Línea de tiempo'],
  ['estilos', 'ITF y WTF'],
  ['personajes', 'Personajes'],
  ['torneos', 'Torneos'],
]

function Resumen() {
  return (
    <div className="est-unidades">
      {UNIDADES.map((u) => {
        const p = PARADA[u.id]
        return (
          <article className="est-unidad" key={u.id}>
            <span className="est-yr">
              Unidad {p.n} · {p.yr}
            </span>
            <h3>{p.t}</h3>
            <ul>
              {u.puntos.map((t) => (
                <li key={t}>{negrita(t)}</li>
              ))}
            </ul>
          </article>
        )
      })}
    </div>
  )
}

function Mapa() {
  return (
    <div className="est-mapa">
      <div className="est-centro">
        <span className="est-hangul" lang="ko">
          태권도
        </span>
        <strong>Taekwondo</strong>
        <small>El camino de los pies y los puños</small>
      </div>
      {/* En la compu: tres filas (1 y 4, 2 y 5, 3 y 6) unidas al centro. En el celular: una columna en orden */}
      {[0, 1, 2].map((f) => (
        <div className="est-fila" key={f}>
          {[f, f + 3].map((i) => {
            const r = MAPA[i]
            return (
              <section className={`est-rama est-${r.color} ${i < 3 ? 'izq' : 'der'} o${i + 1}`} key={r.titulo}>
                <header>
                  <b>{i + 1}</b>
                  <div>
                    <strong>{r.titulo}</strong>
                    <small>{r.yr}</small>
                  </div>
                </header>
                <ul>
                  {r.nodos.map(([a, b]) => (
                    <li key={a}>
                      <strong>{a}</strong>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      ))}
    </div>
  )
}

function armar(unidad, mezclar) {
  const ids = TARJETAS.map((t, i) => (unidad === 'todas' || t.u === unidad ? i : -1)).filter((i) => i >= 0)
  if (mezclar) {
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[ids[i], ids[j]] = [ids[j], ids[i]]
    }
  }
  return ids
}

function Tarjetas() {
  const [unidad, setUnidad] = useState('todas')
  const [mazo, setMazo] = useState(() => armar('todas', false))
  const [vuelta, setVuelta] = useState(false)
  const [sabidas, setSabidas] = useState(0)

  const empezar = (u, mezclar) => {
    setUnidad(u)
    setMazo(armar(u, mezclar))
    setVuelta(false)
    setSabidas(0)
  }
  const laSe = () => {
    setMazo((m) => m.slice(1))
    setSabidas((s) => s + 1)
    setVuelta(false)
  }
  // La tarjeta vuelve al mazo unas cartas más adelante
  const otraVez = () => {
    setMazo(([a, ...resto]) => [...resto.slice(0, 3), a, ...resto.slice(3)])
    setVuelta(false)
  }

  const t = TARJETAS[mazo[0]]
  const total = sabidas + mazo.length

  return (
    <div className="est-tarjetas">
      <div className="est-filtro" role="group" aria-label="Elegí qué unidad repasar">
        {[['todas', 'Todas'], ...ST.map((s) => [s.id, s.t])].map(([id, nombre]) => (
          <button
            key={id}
            type="button"
            className="est-chip"
            aria-pressed={unidad === id}
            onClick={() => empezar(id, false)}
          >
            {nombre}
          </button>
        ))}
      </div>

      <p className="est-cuenta" aria-live="polite">
        Sabés <strong>{sabidas}</strong> de {total} · quedan {mazo.length}
      </p>
      {/* <progress> y no un ancho en línea: la CSP no deja estilos escritos en el HTML del servidor */}
      <progress className="est-barra" max={total || 1} value={sabidas} aria-hidden="true" />

      {t ? (
        <>
          {/* key: al pasar de tarjeta se arma de nuevo, sin verse girar la respuesta de la siguiente */}
          <button
            key={mazo[0]}
            type="button"
            className={`est-carta ${vuelta ? 'girada' : ''}`}
            onClick={() => setVuelta((v) => !v)}
            aria-label={vuelta ? 'Ver la pregunta' : 'Ver la respuesta'}
          >
            <span className="est-cara frente" aria-hidden={vuelta}>
              <small>{PARADA[t.u].t}</small>
              <span className="est-preg">{t.p}</span>
              <em>Tocá para ver la respuesta</em>
            </span>
            <span className="est-cara dorso" aria-hidden={!vuelta}>
              <small>Respuesta</small>
              <span className="est-resp">{t.r}</span>
              {t.x && t.x !== t.r && <span className="est-expl">{t.x}</span>}
            </span>
          </button>
          <div className="est-acciones">
            {vuelta ? (
              <>
                <button type="button" className="btn btn-dark" onClick={otraVez}>
                  Otra vez
                </button>
                <button type="button" className="btn" onClick={laSe}>
                  La sé ✓
                </button>
              </>
            ) : (
              <button type="button" className="btn" onClick={() => setVuelta(true)}>
                Ver respuesta
              </button>
            )}
            <button type="button" className="btn btn-ghost" onClick={() => empezar(unidad, true)}>
              Mezclar
            </button>
          </div>
        </>
      ) : (
        <div className="est-listo">
          <strong>¡Repasaste todas las tarjetas!</strong>
          <p className="muted">Podés volver a empezar mezcladas o elegir otra unidad.</p>
          <button type="button" className="btn" onClick={() => empezar(unidad, true)}>
            Empezar de nuevo
          </button>
        </div>
      )}
    </div>
  )
}

function Linea() {
  return (
    <ol className="est-linea">
      {EV.map(([orden, anio, hecho]) => (
        <li key={orden}>
          <strong>{anio}</strong>
          <span>{hecho}</span>
        </li>
      ))}
    </ol>
  )
}

function Estilos() {
  return (
    <div className="est-tabla">
      <table>
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">Tema</span>
            </th>
            <th scope="col" className="est-itf">
              ITF
            </th>
            <th scope="col" className="est-wtf">
              WTF / WT
            </th>
          </tr>
        </thead>
        <tbody>
          {COMPARA.map(([tema, itf, wtf]) => (
            <tr key={tema}>
              <th scope="row">{tema}</th>
              <td>{itf}</td>
              <td>{wtf}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Personajes() {
  return (
    <div className="est-personajes">
      {PERSONAJES.map(([nombre, texto]) => (
        <article key={nombre}>
          <h3>{nombre}</h3>
          <p>{texto}</p>
        </article>
      ))}
    </div>
  )
}

function Torneos() {
  return (
    <div className="est-torneos">
      <div>
        <h3>Juegos Olímpicos</h3>
        <p className="muted">Cada 4 años. La olimpíada es el período entre dos Juegos.</p>
        <table>
          <tbody>
            {OLIMPICOS.map(([anio, lugar, nota]) => (
              <tr key={anio}>
                <th scope="row">{anio}</th>
                <td>
                  <strong>{lugar}</strong>
                  <br />
                  <span className="muted">{nota}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3>Juegos Panamericanos</h3>
        <p className="muted">
          El taekwondo debutó en <strong>Indianápolis 1987</strong>. En 1995 se hicieron en <strong>Mar del Plata</strong>.
        </p>
      </div>
      <div>
        <h3>Mundiales</h3>
        <p className="muted">Cada 2 años, desde Seúl 1973.</p>
        <ul className="est-mundiales">
          {MUNDIALES.map(([anio, lugar]) => (
            <li key={anio}>
              <strong>{anio}</strong> {lugar}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const PANELES = { resumen: Resumen, mapa: Mapa, tarjetas: Tarjetas, linea: Linea, estilos: Estilos, personajes: Personajes, torneos: Torneos }

export default function EstudiarHistoria() {
  const [activa, setActiva] = useState('resumen')

  // Flechas del teclado entre pestañas
  const teclas = (e) => {
    const i = PESTANAS.findIndex(([id]) => id === activa)
    const paso = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!paso) return
    e.preventDefault()
    const sig = PESTANAS[(i + paso + PESTANAS.length) % PESTANAS.length][0]
    setActiva(sig)
    document.getElementById(`pest-${sig}`)?.focus()
  }

  return (
    <>
      <PageHero
        eyebrow="Historia"
        titulo={
          <>
            Estudiá la historia del <span className="accent">taekwondo</span>
          </>
        }
      >
        <p>
          El apunte de historia ordenado para estudiar: resumen, mapa conceptual, tarjetas para repasar y más. Para
          practicar jugando está el <Link to="/viaje-historia">viaje por la historia</Link>.
        </p>
      </PageHero>

      <section className="est-seccion">
        <div className="container">
          <div className="est-barra-sup">
            <div className="est-pestanas" role="tablist" aria-label="Material de estudio" onKeyDown={teclas}>
              {PESTANAS.map(([id, nombre]) => (
                <button
                  key={id}
                  id={`pest-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={activa === id}
                  aria-controls={`panel-${id}`}
                  tabIndex={activa === id ? 0 : -1}
                  onClick={() => setActiva(id)}
                >
                  {nombre}
                </button>
              ))}
            </div>
            <button type="button" className="btn btn-sm btn-dark est-imprimir" onClick={() => window.print()}>
              Imprimir resumen
            </button>
          </div>

          {PESTANAS.map(([id, nombre]) => {
            const Panel = PANELES[id]
            return (
              <div
                key={id}
                id={`panel-${id}`}
                role="tabpanel"
                aria-labelledby={`pest-${id}`}
                className={`est-panel est-panel-${id}`}
                hidden={activa !== id}
              >
                <h2 className="est-tit">{nombre}</h2>
                <Panel />
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
