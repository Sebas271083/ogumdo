import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { useEscuela } from '../context/EscuelaContext'

export const LINKS = [
  ['/', 'Inicio'],
  ['/historia', 'Historia'],
  ['/profesor', 'Sabonim'],
  ['/galeria', 'Galería'],
  ['/calendario', 'Calendario'],
  ['/descargas', 'Material'],
  ['/contacto', 'Contacto'],
]

// Páginas para aprender: van juntas en el desplegable "Aprender"
export const APRENDER = [
  ['/poomsae', 'Poomsae en 3D'],
  ['/vocabulario', 'Vocabulario en coreano'],
  ['/reglamento', 'Reglamento de combate'],
  ['/viaje-historia', 'Viaje por la historia'],
  ['/estudiar-historia', 'Estudiar historia'],
]

export default function Header() {
  const { user } = useAuth()
  const { nombre } = useEscuela()
  const { pathname } = useLocation()
  const [abierto, setAbierto] = useState(false)
  const [scrolleado, setScrolleado] = useState(false)
  const [grupo, setGrupo] = useState(false)
  const refGrupo = useRef(null)

  useEffect(() => {
    const actualizar = () => setScrolleado(window.scrollY > 40)
    window.addEventListener('scroll', actualizar, { passive: true })
    actualizar()
    return () => window.removeEventListener('scroll', actualizar)
  }, [])

  // Cerrar el menú mobile y el desplegable al navegar
  useEffect(() => {
    setAbierto(false)
    setGrupo(false)
  }, [pathname])

  // El desplegable se cierra con Escape o tocando afuera
  useEffect(() => {
    if (!grupo) return
    const afuera = (e) => refGrupo.current && !refGrupo.current.contains(e.target) && setGrupo(false)
    const escape = (e) => e.key === 'Escape' && setGrupo(false)
    document.addEventListener('pointerdown', afuera)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', afuera)
      document.removeEventListener('keydown', escape)
    }
  }, [grupo])

  const enAprender = APRENDER.some(([to]) => pathname === to || pathname.startsWith(to + '/'))

  // En la portada el header arranca transparente sobre el banner
  const solido = pathname !== '/' || scrolleado || abierto

  return (
    <header className={`site-header ${solido ? 'solid' : ''}`}>
      <div className="container header-inner">
        <Link className="logo" to="/">
          <img src="/img/logo.jpg" alt="" />
          {nombre}
        </Link>
        <button
          className="menu-toggle"
          aria-label="Abrir menú"
          aria-expanded={abierto}
          onClick={() => setAbierto((a) => !a)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`nav ${abierto ? 'open' : ''}`}>
          {LINKS.map(([to, texto]) => (
            <span key={to} className="nav-item">
              <NavLink to={to} end={to === '/'}>
                {texto}
              </NavLink>
              {to === '/descargas' && (
                <span ref={refGrupo} className={`nav-grupo ${grupo ? 'abierto' : ''}`}>
                  <button
                    type="button"
                    className={`nav-grupo-btn ${enAprender ? 'active' : ''}`}
                    aria-expanded={grupo}
                    aria-controls="menu-aprender"
                    onClick={() => setGrupo((g) => !g)}
                  >
                    Aprender <span aria-hidden="true">▾</span>
                  </button>
                  <span className="nav-sub" id="menu-aprender">
                    {APRENDER.map(([a, t]) => (
                      <NavLink key={a} to={a}>
                        {t}
                      </NavLink>
                    ))}
                  </span>
                </span>
              )}
            </span>
          ))}
          {user ? (
            <Link className="btn btn-sm" to={user.rol === 'admin' ? '/admin' : '/alumno'}>
              {user.rol === 'admin' ? 'Panel admin' : 'Mi panel'}
            </Link>
          ) : (
            <Link className="btn btn-sm" to="/login">
              Alumnos
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
