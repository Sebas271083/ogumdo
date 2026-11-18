import { Link } from 'react-router'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { POOMSAE } from '../poomsae/catalogo'

function Tarjeta({ p }) {
  return (
    <Reveal as="article" className="forma-card">
      <Link to={`/poomsae/${p.slug}`}>
        <span className="forma-ko">{p.ko}</span>
        <strong>{p.ro}</strong>
        <small>{p.movimientos} movimientos</small>
      </Link>
    </Reveal>
  )
}

export default function Poomsae() {
  return (
    <>
      <PageHero
        eyebrow="Poomsae"
        titulo={
          <>
            Las formas en <span className="accent">3D</span>
          </>
        }
      >
        <p>Practicá cada poomsae movimiento por movimiento, con el nombre de cada técnica en coreano y su explicación.</p>
      </PageHero>

      <section>
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Cinturones de color</span>
            <h2>Taegeuk</h2>
          </Reveal>
          <div className="formas">
            {POOMSAE.filter((p) => p.grupo === 'Taegeuk').map((p) => (
              <Tarjeta key={p.slug} p={p} />
            ))}
          </div>

          <Reveal className="section-head formas-dan">
            <span className="eyebrow">Cinturón negro</span>
            <h2>Yudanja</h2>
          </Reveal>
          <div className="formas">
            {POOMSAE.filter((p) => p.grupo === 'Yudanja').map((p) => (
              <Tarjeta key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
