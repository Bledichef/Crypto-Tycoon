import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GameHeader from './components/GameHeader'
import Garage from './components/Garage'
import MiningFarm from './components/MiningFarm'
import Exchange from './components/Exchange'
import Empire from './components/Empire'
import Notification from './components/Notification'
import { useGameStore } from './stores/gameStore.jsx'
import { useGameLoop } from './hooks/useGameLoop'

function App() {
  const [currentView, setCurrentView] = useState('garage')
  const [notifications, setNotifications] = useState([])
  const gameState = useGameStore()
  
  // Boucle de jeu principale
  useGameLoop()
  
  // Gestion des notifications
  const addNotification = (message, type = 'success') => {
    const id = Date.now()
    const notification = { id, message, type }
    setNotifications(prev => [...prev, notification])
    
    // Auto-suppression après 5 secondes
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 5000)
  }
  
  // Déterminer la vue actuelle basée sur le niveau du joueur
  useEffect(() => {
    if (gameState.empireLevel >= 4) {
      setCurrentView('empire')
    } else if (gameState.empireLevel >= 3) {
      setCurrentView('exchange')
    } else if (gameState.empireLevel >= 2) {
      setCurrentView('mining-farm')
    } else {
      setCurrentView('garage')
    }
  }, [gameState.empireLevel])
  
  const renderCurrentView = () => {
    switch (currentView) {
      case 'garage':
        return <Garage onUpgrade={() => addNotification('🚀 Niveau supérieur débloqué !')} />
      case 'mining-farm':
        return <MiningFarm onUpgrade={() => addNotification('🏭 Ferme de mining étendue !')} />
      case 'exchange':
        return <Exchange onUpgrade={() => addNotification('💱 Exchange lancé avec succès !')} />
      case 'empire':
        return <Empire onUpgrade={() => addNotification('👑 Empire crypto établi !')} />
      default:
        return <Garage />
    }
  }
  
  return (
    <div className="min-h-screen bg-crypto-darker">
      {/* Header du jeu */}
      <GameHeader 
        gameState={gameState}
        currentView={currentView}
        onViewChange={setCurrentView}
        updateGameState={gameState.updateGameState}
      />
      
      {/* Contenu principal */}
      <main className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderCurrentView()}
          </motion.div>
        </AnimatePresence>
      </main>
      
      {/* Notifications */}
      <div className="fixed top-20 right-4 z-50 space-y-2">
        {notifications.map(notification => (
          <Notification
            key={notification.id}
            message={notification.message}
            type={notification.type}
            onClose={() => setNotifications(prev => prev.filter(n => n.id !== notification.id))}
          />
        ))}
      </div>
      
      {/* Overlay de chargement si nécessaire */}
      {gameState.isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-crypto-darker/80 flex items-center justify-center z-50"
        >
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-crypto-primary mx-auto mb-4"></div>
            <p className="text-crypto-primary font-crypto text-lg">Chargement...</p>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default App
