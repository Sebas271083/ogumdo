import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getAvisos, getEventos, getPerfil } from '../api/client'
import Evento from '../components/Evento'
import { MensajeApto } from '../components/EstadoApto'
import AppYNotificaciones from '../components/AppYNotificaciones'
import Avisos from '../components/Avisos'
import ProximasClases from '../components/ProximasClases'
import { CINTURONES, indiceCinturon, nombreCinturon } from '../utils/cinturones'
import { antiguedad, fecha, iniciales } from '../utils/format'
import CambiarPassword from '../components/CambiarPassword'
import Cinturon from '../components/Cinturon'
import RegistrosTabs from '../components/RegistrosTabs'

export default function PanelAlumno() {
  const [datos, setDatos] = useState(null)
  const [error, setError] = useState(null)
  const [avisos, setAvisos] = useState([])
  const [eventos, setEventos] = useState([])

  useEffect(() => {
    getEventos()
      .then(({ hoy, eventos }) => setEventos(eventos.filter((e) => (e.fecha_fin || e.fecha) >= hoy).slice(0, 3)))
      .catch(() => {})
    getPerfil()
      .then(setDatos)
      .catch((err) => setError(err.message))
    getAvisos()
      .then(setAvisos)
      .catch(() => {})
  }, [])

  if (error) return <div className="cargando">{error}</div>
  if (!datos) return <div className="cargando">Cargando…</div>

  const { user: u, registros } = datos
  const cuenta = (tipo) => registros.filter((r) => r.tipo === tipo).length
  const kpis = [
    [antiguedad(u.fecha_ingreso), 'Entrenando'],
    [cuenta('graduacion'), 'Graduaciones'],
    [cuenta('titulo') + cuenta('capacitacion'), 'Títulos y capacitaciones'],
    [cuenta('logro'), 'Logros y medallas'],
  ]
  // Todos los Gup y, si ya es cinturón negro, hasta su Dan actual
  const actual = indiceCinturon(u.cinturon_actual)
  const progreso = CINTURONES.slice(0, Math.max(actual, 10) + 1)

  return (
    <>
      <div className="page-hero">
        <div className="container dash-hero">
          <div className="avatar">{iniciales(u.nombre)}</div>
          <div>
            <span className="eyebrow">Mi panel</span>
            <h1>{u.nombre}</h1>
            {u.fecha_ingreso && <span className="muted">Alumno desde {fecha(u.fecha_ingreso)}</span>}
          </div>
          <div className="belt-box">
            <Cinturon id={u.cinturon_actual} grande />
            <small>{nombreCinturon(u.cinturon_actual)}</small>
          </div>
        </div>
      </div>

      <section className="sin-padding-top">
        <div className="container">
          <AppYNotificaciones />

          {datos.apto && (
            <div className="panel">
              <h2>Apto físico</h2>
              <MensajeApto apto={datos.apto} vos />
            </div>
          )}

          <div className="panel">
            <h2>Próximas clases</h2>
            <p className="muted">Avisá si venís: así el Sabonim y tus compañeros saben quién entrena.</p>
            <ProximasClases />
          </div>

          {eventos.length > 0 && (
            <div className="panel">
              <div className="panel-titulo">
                <h2>Próximas fechas</h2>
                <Link to="/calendario">Ver calendario →</Link>
              </div>
              <div className="eventos">
                {eventos.map((e) => (
                  <Evento key={e.id} e={e} />
                ))}
              </div>
            </div>
          )}

          {avisos.length > 0 && (
            <div className="panel">
              <h2>Avisos del Sabonim</h2>
              <Avisos avisos={avisos.slice(0, 5)} />
            </div>
          )}

          <Link className="acceso-poomsae en-panel" to="/poomsae">
            <span aria-hidden="true">🥋</span>
            <div>
              <strong>Poomsae en 3D</strong>
              <small>Taegeuk 1 a 8, Koryo y Keumgang, movimiento por movimiento</small>
            </div>
            <span aria-hidden="true">→</span>
          </Link>
          <Link className="acceso-poomsae en-panel" to="/vocabulario">
            <span aria-hidden="true">태</span>
            <div>
              <strong>Vocabulario en coreano</strong>
              <small>Las palabras del apunte, con juegos para practicar</small>
            </div>
            <span aria-hidden="true">→</span>
          </Link>
          <Link className="acceso-poomsae en-panel" to="/reglamento">
            <span aria-hidden="true">심</span>
            <div>
              <strong>Reglamento de combate</strong>
              <small>Puntos, gam-jeom y round de oro, con juegos para hacer de árbitro</small>
            </div>
            <span aria-hidden="true">→</span>
          </Link>
          <Link className="acceso-poomsae en-panel" to="/viaje-historia">
            <span aria-hidden="true">역</span>
            <div>
              <strong>Viaje por la historia</strong>
              <small>De los tres reinos de Corea a los Juegos Olímpicos, con preguntas y minijuegos</small>
            </div>
            <span aria-hidden="true">→</span>
          </Link>
          <Link className="acceso-poomsae en-panel" to="/estudiar-historia">
            <span aria-hidden="true">史</span>
            <div>
              <strong>Estudiar historia</strong>
              <small>Resumen, mapa conceptual, tarjetas de repaso y línea de tiempo</small>
            </div>
            <span aria-hidden="true">→</span>
          </Link>

          <div className="kpis">
            {kpis.map(([valor, etiqueta]) => (
              <div className="kpi" key={etiqueta}>
                <strong>{valor}</strong>
                <span>{etiqueta}</span>
              </div>
            ))}
          </div>

          <div className="panel">
            <h2>Mi progreso</h2>
            <p className="muted">Cinturones que ya alcanzaste en tu camino.</p>
            <div className="belt-progress">
              {progreso.map((c, i) => (
                <Cinturon key={c.id} id={c.id} className={`${i <= actual ? 'done' : ''} ${i === actual ? 'current' : ''}`} />
              ))}
            </div>
          </div>

          <div className="panel">
            <h2>Mi historial</h2>
            <RegistrosTabs registros={registros} />
          </div>

          <div className="panel">
            <h2>Cambiar contraseña</h2>
            <CambiarPassword />
          </div>
        </div>
      </section>
    </>
  )
}
