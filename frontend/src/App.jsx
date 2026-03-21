import { useState } from 'react'
import './App.css'

const MAPS = [
  { key: 'terminus',  label: 'Terminus',  src: '/maps/terminus_easter_egg_guide_bo6.html' },
  { key: 'tomb',      label: 'The Tomb',  src: '/maps/Easter_Egg_The_Tomb.html' },
  { key: 'citadelle', label: 'Citadelle', src: '/maps/citadelle_easter_egg.html' },
]

function App() {
  const [active, setActive] = useState(null)

  return (
    <div className="hub">
      <nav className="hub-nav">
        <span className="hub-nav__brand">BLACK OPS 6 // ZOMBIES</span>
        <div className="hub-nav__buttons">
          {MAPS.map((map) => (
            <button
              key={map.key}
              className={`hub-btn${active === map.key ? ' hub-btn--active' : ''}`}
              onClick={() => setActive(map.key)}
            >
              {map.label}
            </button>
          ))}
        </div>
      </nav>

      {active === null ? (
        <div className="hub-placeholder">
          <span className="hub-placeholder__text">
            // SELEZIONA UNA MAPPA //<span className="hub-placeholder__cursor" />
          </span>
          <span className="hub-placeholder__sub">scegli una guida dal menu in alto</span>
        </div>
      ) : (
        <iframe
          key={active}
          className="hub-frame"
          src={MAPS.find((m) => m.key === active).src}
          title={`Guida ${active}`}
        />
      )}
    </div>
  )
}

export default App