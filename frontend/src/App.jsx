import { useState, useRef, useCallback } from 'react'
import './App.css'

const MAPS = [
  {
    key: 'terminus',
    label: 'Terminus',
    src: '/maps/terminus_easter_egg_guide_bo6.html',
    steps: [
      { num: '0', name: 'Setup' },
      { num: '1', name: 'DRI-11' },
      { num: '2', name: 'Trappola' },
      { num: '3', name: 'Codice' },
      { num: '4', name: 'Connettori' },
      { num: '5', name: 'Boe' },
      { num: '6', name: 'Boss' },
    ],
  },
  {
    key: 'tomb',
    label: 'The Tomb',
    src: '/maps/Easter_Egg_The_Tomb.html',
    steps: [
      { num: '0', name: 'Setup' },
      { num: 'I', name: 'Wonder W.' },
      { num: 'II', name: 'Sigilli' },
      { num: 'III', name: 'Proiezione' },
      { num: 'IV', name: 'Convergenza' },
      { num: 'V', name: 'Camere' },
      { num: 'VI', name: 'Boss' },
    ],
  },
  {
    key: 'citadelle',
    label: 'Citadelle',
    src: '/maps/citadelle_easter_egg.html',
    steps: [
      { num: 'I', name: 'Spade Elementali' },
      { num: 'II', name: 'Incantesimi' },
      { num: 'III', name: 'Simboli Segreti' },
      { num: 'IV', name: 'Pagine & Trappole' },
      { num: 'V', name: 'Saluto Cavalieri' },
      { num: 'VI', name: 'Sfera Mistica' },
      { num: 'VII', name: 'Boss' },
    ],
  },
]

function App() {
  const [active, setActive] = useState(null)
  const [transitioning, setTransitioning] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
  const iframeRef = useRef(null)

  const handleMapClick = useCallback((mapKey) => {
    if (active === mapKey) return
    setTransitioning(true)
    setActive(mapKey)
    setActiveStep(0)
    setTimeout(() => setTransitioning(false), 500)
  }, [active])

  const handleBack = useCallback(() => {
    setActive(null)
    setTransitioning(false)
    setActiveStep(0)
  }, [])

  const handleStepClick = useCallback((idx) => {
    setActiveStep(idx)
    const iframe = iframeRef.current
    if (!iframe) return

    try {
      const win = iframe.contentWindow
      const activeMap = MAPS.find((m) => m.key === active)

      if (activeMap.key === 'citadelle') {
        const cards = win.document.querySelectorAll('.step-card')
        if (cards[idx]) {
          cards[idx].scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      } else {
        if (win.showPanel) {
          win.showPanel(idx)
        }
      }
    } catch (e) {
      // cross-origin safety
    }
  }, [active])

  const handleIframeLoad = useCallback(() => {
    const iframe = iframeRef.current
    if (!iframe) return

    try {
      const doc = iframe.contentWindow.document
      const activeMap = MAPS.find((m) => m.key === active)

      if (activeMap && activeMap.key !== 'citadelle') {
        const nav = doc.getElementById('nav')
        if (nav) nav.style.display = 'none'
      }
    } catch (e) {
      // cross-origin safety
    }
  }, [active])

  const currentMap = MAPS.find((m) => m.key === active)
  const isOpen = active !== null

  return (
    <div className={`hub ${isOpen ? 'hub--open' : ''}`}>
      <nav className={`hub-topbar ${isOpen ? 'hub-topbar--open' : ''}`}>
        {isOpen && (
          <button className="hub-back-btn" onClick={handleBack} title="Torna alla home">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>HOME</span>
          </button>
        )}

        <div className={`hub-map-buttons ${isOpen ? 'hub-map-buttons--top' : 'hub-map-buttons--center'}`}>
          {MAPS.map((map) => (
            <button
              key={map.key}
              className={`hub-btn ${active === map.key ? 'hub-btn--active' : ''}`}
              onClick={() => handleMapClick(map.key)}
            >
              {map.label}
            </button>
          ))}
        </div>
      </nav>

      {!isOpen && (
        <div className="hub-hero">
          <span className="hub-hero__title">BLACK OPS 6 // ZOMBIES</span>
          <span className="hub-hero__sub">
            // SELEZIONA UNA MAPPA //<span className="hub-hero__cursor" />
          </span>
        </div>
      )}

      {isOpen && (
        <div className="hub-body">
          <aside className="hub-sidebar">
            <div className="hub-sidebar__map-name">{currentMap.label}</div>
            <div className="hub-sidebar__steps">
              {currentMap.steps.map((step, idx) => (
                <button
                  key={idx}
                  className={`hub-step-btn ${activeStep === idx ? 'hub-step-btn--active' : ''}`}
                  onClick={() => handleStepClick(idx)}
                >
                  <span className="hub-step-btn__num">{step.num}</span>
                  <span className="hub-step-btn__name">{step.name}</span>
                </button>
              ))}
            </div>
          </aside>

          <main className="hub-content">
            <iframe
              ref={iframeRef}
              key={active}
              className="hub-frame"
              src={currentMap.src}
              title={`Guida ${active}`}
              onLoad={handleIframeLoad}
            />
          </main>
        </div>
      )}
    </div>
  )
}

export default App