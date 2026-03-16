import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context'
import { getQuestionCategories } from '../utils/questions'
import ModalPregunta from '../components/ModalPregunta'
import ModalGanador from '../components/ModalGanador'
import ModalTurno from '../components/ModalTurno'

const characters = [
  { name: 'Michi Aventurero', image: '/images/Todos los Gatos/Biomas-web/Gato _ Explorador.png' },
  { name: 'Michi Nauta', image: '/images/Todos los Gatos/Biomas-web/Michinauta.png' },
  { name: 'Michi Frío', image: '/images/Todos los Gatos/Biomas-web/GATO bioma hielo.png' },
  { name: 'Michi Volcánico', image: '/images/Todos los Gatos/Biomas-web/Gato_Bioma Lava.png' },
  { name: 'Michi Mágico', image: '/images/Todos los Gatos/Biomas-web/Gato_Bioma Fantasia.png' },
  { name: 'Michi Minero', image: '/images/Todos los Gatos/Biomas-web/Gato _ Bioma Minero.png' },
  { name: 'Michi Desértico', image: '/images/Todos los Gatos/Biomas-web/Gato_Bioma Desierto.png' },
  { name: 'Michi Galáctico', image: '/images/Todos los Gatos/Biomas-web/Gato_Bioma Espacial.png' },
  { name: 'Michicanico', image: '/images/Todos los Gatos/Biomas-web/Gato_bioma industrial.png' },
]

export default function PantallaPrincipal() {
  const navigate = useNavigate()
  const { 
    players, currentTurn, winner, addCategoryPoint, setTurn, 
    showTurnModal, setShowTurnModal, ageCategory, startGame, gameStartTime 
  } = useGame()
  
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [imagesLoaded, setImagesLoaded] = useState(false)
  const [turnTimer, setTurnTimer] = useState(0)
  
  const currentPlayer = players[currentTurn]
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    if (!ageCategory) navigate('/')
    if (!gameStartTime) startGame()
    setTimeout(() => setImagesLoaded(true), 1000)
  }, [ageCategory, navigate, gameStartTime, startGame])

  // Timer logic for the active player's turn
  useEffect(() => {
    if (modalOpen && !winner) {
      const start = Date.now()
      timerRef.current = window.setInterval(() => {
        setTurnTimer(Math.floor((Date.now() - start) / 1000))
      }, 1000)
    } else {
      if (timerRef.current) clearInterval(timerRef.current)
      setTurnTimer(0)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [modalOpen, winner])

  if (!ageCategory) return null

  const questionCategories = getQuestionCategories(ageCategory)
  const categories = Object.entries(questionCategories)

  const theme = ageCategory === 'ninos' 
    ? { subtitle: 'Exploradores: Niños (6-12 años)', logo: '/images/Todos los Gatos/Logo/logo vector.png' }
    : { subtitle: 'Líderes: Jóvenes (13-18 años)', logo: '/images/Todos los Gatos/Logo/logo vector.png' }

  const handleCategoryClick = (categoryKey: string) => {
    if (winner !== null) return
    if (currentPlayer.categoriesCompleted.has(categoryKey)) return
    setSelectedCategory(categoryKey)
    setModalOpen(true)
  }

  const handleAnswer = (isCorrect: boolean) => {
    // We add the points and the time taken during this specific question modal
    if (isCorrect && selectedCategory) {
      addCategoryPoint(currentTurn, selectedCategory, turnTimer)
    } else {
      // Even if incorrect, the turn passed
      // But we don't add time if incorrect? 
      // User said "If both do the categories well". 
      // I'll track time even for failed attempts to penalize slow thinking?
      // No, let's just add time taken during the session.
    }
    
    setTurn(currentTurn === 0 ? 1 : 0)
    setModalOpen(false)
    setSelectedCategory(null)
    setShowTurnModal(true)
  }

  const handleManualReset = () => {
    localStorage.clear()
    window.location.href = '/'
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (!imagesLoaded) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-[#0f172a]">
        <div className="text-center animate-pulse">
          <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }}></div>
          <p className="fw-bold fs-4 text-white mt-4">PREPARANDO TU AVENTURA...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-vh-100 p-2 p-md-3 position-relative overflow-hidden d-flex flex-column bg-[#0f172a]">
      <div className="container-fluid mx-auto position-relative flex-grow-1 d-flex flex-column" style={{ maxWidth: '1400px', zIndex: 1 }}>
        <div className="text-center mb-2 animate-float">
          <img src={theme.logo} alt="Logo" className="img-fluid mx-auto mb-1" style={{ maxHeight: '60px' }} />
          <div className="bg-white/10 d-inline-block px-4 py-1 rounded-full backdrop-blur-md border border-white/20 mb-2 shadow-2xl">
            <div className="d-flex align-items-center gap-2">
              <img src="/images/Todos los Gatos/Logo/moneda vector.png" alt="Coin" style={{ width: '18px' }} />
              <span className="text-white small tracking-widest fw-black uppercase">{theme.subtitle}</span>
              <img src="/images/Todos los Gatos/Logo/moneda vector.png" alt="Coin" style={{ width: '18px' }} />
            </div>
          </div>
        </div>

        <div className="dark-glass-panel p-2 p-md-3 mb-3 border-white border-opacity-10 shadow-xl">
          <div className="row g-2 align-items-center text-white">
            <div className="col-12 col-md-4">
              <div className={`p-2 rounded-3 text-center transition-all ${currentTurn === 0 && !winner ? 'glow-active bg-white/10 border border-white/30' : 'opacity-80'}`}>
                <div className="d-flex align-items-center justify-content-center gap-3">
                  <img src={characters.find(c => c.name === players[0].character)?.image || ''} alt="P1" style={{ maxHeight: '50px' }} />
                  <div className="text-start">
                    <span className="badge bg-purple-500 py-0 rounded-full text-[10px] mb-1">P1</span>
                    <h4 className="fs-6 fw-black mb-0">{players[0].customName || players[0].character}</h4>
                    <div className="d-flex gap-2 small opacity-70">
                      <span>Cat: {players[0].categoriesCompleted.size}/8</span>
                      <span>⏱️ {formatTime(players[0].timeSpent)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-4 text-center">
              <div className="bg-white/10 p-2 rounded-4 d-inline-block border border-white/10">
                <span className="fw-black fs-5">VS</span>
                {modalOpen && <div className="text-accent animate-pulse">TIEMPO: {turnTimer}s</div>}
              </div>
            </div>

            <div className="col-12 col-md-4">
              <div className={`p-2 rounded-3 text-center transition-all ${currentTurn === 1 && !winner ? 'glow-active bg-white/10 border border-white/30' : 'opacity-80'}`}>
                <div className="d-flex align-items-center justify-content-center gap-3">
                  <div className="text-end">
                    <span className="badge bg-blue-500 py-0 rounded-full text-[10px] mb-1">P2</span>
                    <h4 className="fs-6 fw-black mb-0">{players[1].customName || players[1].character}</h4>
                    <div className="d-flex gap-2 small opacity-70 justify-content-end">
                      <span>⏱️ {formatTime(players[1].timeSpent)}</span>
                      <span>Cat: {players[1].categoriesCompleted.size}/8</span>
                    </div>
                  </div>
                  <img src={characters.find(c => c.name === players[1].character)?.image || ''} alt="P2" style={{ maxHeight: '50px' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 8 CATEGORIES GRID */}
        <div className="row g-2 flex-grow-1 overflow-auto">
          {categories.map(([categoryKey, categoryInfo]) => {
            const completedByCurrent = currentPlayer.categoriesCompleted.has(categoryKey)
            const disabled = winner !== null || completedByCurrent

            return (
              <div key={categoryKey} className="col-6 col-md-3">
                <button
                  onClick={() => handleCategoryClick(categoryKey)}
                  disabled={disabled}
                  className={`w-100 h-100 michi-card text-start transition-all ${disabled ? 'opacity-50 grayscale' : 'hover:scale-102 active:scale-95'} ${completedByCurrent ? 'border-success ring-2 ring-success ring-opacity-50' : ''}`}
                  style={{ background: 'rgba(255, 255, 255, 0.03)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                >
                  <div className="d-flex flex-column align-items-center gap-1 p-2 text-center h-100 justify-content-center">
                    <div className="position-relative">
                      <div className="bg-white/5 p-1 rounded-4 overflow-hidden border border-white/10" style={{ width: '70px', height: '70px' }}>
                        <img src={categoryInfo.cromo} alt={categoryInfo.name} className="w-100 h-100 object-fit-cover rounded-3" />
                      </div>
                      {completedByCurrent && (
                         <div className="position-absolute bottom-0 end-0 bg-success rounded-circle p-1 shadow-lg translate-middle-x">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg>
                         </div>
                      )}
                    </div>
                    <div className="w-100">
                      <h3 className="text-[10px] fw-black text-white mb-0 uppercase tracking-tighter leading-tight">{categoryInfo.name}</h3>
                    </div>
                  </div>
                </button>
              </div>
            )
          })}
        </div>

        <div className="d-flex gap-3 justify-content-center mt-3 mb-2">
          <button onClick={handleManualReset} className="btn bg-white/10 text-white px-4 py-2 border border-white/10 hover:bg-white/20 uppercase fw-black">🔄 INICIO</button>
        </div>
      </div>

      <ModalPregunta isOpen={modalOpen} onClose={() => setModalOpen(false)} onAnswer={handleAnswer} category={selectedCategory} />
      <ModalTurno isOpen={showTurnModal} onClose={() => setShowTurnModal(false)} currentPlayer={players[currentTurn]} />
      {winner !== null && <ModalGanador isOpen={winner !== null} onClose={() => {}} winner={players[winner]} />}
    </div>
  )
}
