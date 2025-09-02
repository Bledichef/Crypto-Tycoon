import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Target, 
  Trophy, 
  Clock, 
  X,
  Zap,
  Star
} from 'lucide-react'
import { useGameStore } from '../../stores/gameStore.jsx'

const CryptoClicker = ({ onClose }) => {
  const gameState = useGameStore()
  const [gameState_local, setGameState_local] = useState('ready') // ready, playing, finished
  const [timeLeft, setTimeLeft] = useState(10) // 10 secondes
  const [clicks, setClicks] = useState(0)
  const [score, setScore] = useState(0)
  const [particles, setParticles] = useState([])
  const [showResults, setShowResults] = useState(false)
  const [clickCounter, setClickCounter] = useState(0) // Compteur unique pour les clés
  
  // Référence pour un compteur global unique
  const globalCounterRef = React.useRef(0)

  const startGame = useCallback(() => {
    // Réinitialiser complètement l'état
    setClicks(0)
    setScore(0)
    setTimeLeft(10)
    setShowResults(false)
    setParticles([])
    setClickCounter(0) // Réinitialiser le compteur de clés
    globalCounterRef.current = 0 // Réinitialiser le compteur global
    setGameState_local('playing')
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          setGameState_local('finished')
          return 0
        }
        return prev - 1
      })
    }, 1000)
    
    return () => clearInterval(timer)
  }, [])

  const handleClick = useCallback(() => {
    if (gameState_local !== 'playing') return
    
    setClicks(prevClicks => {
      const newClicks = prevClicks + 1
      
      // Incrémenter le compteur de clés unique
      setClickCounter(prev => prev + 1)
      
      // Incrémenter le compteur global unique
      globalCounterRef.current += 1
      
      // Calculer le score basé sur la vitesse de clic
      const timeElapsed = 10 - timeLeft
      const clicksPerSecond = newClicks / (timeElapsed || 1)
      const newScore = Math.floor(newClicks * clicksPerSecond * 10)
      setScore(newScore)
      
      // Créer une particule d'effet avec un ID unique
      const newParticle = {
        id: globalCounterRef.current, // Utiliser le compteur global au lieu de Date.now()
        x: Math.random() * 100,
        y: Math.random() * 100,
        value: clicksPerSecond > 5 ? '🔥' : '⚡'
      }
      setParticles(prev => [...prev.slice(-5), newParticle])
      
      // Supprimer la particule après animation
      setTimeout(() => {
        setParticles(prev => prev.filter(p => p.id !== newParticle.id))
      }, 1000)
      
      return newClicks
    })
  }, [gameState_local, timeLeft])

  const finishGame = useCallback(() => {
    // Éviter les appels multiples
    if (showResults) return
    
    // Utiliser la valeur actuelle des clics
    setClicks(currentClicks => {
      // Calculer la récompense finale basée sur les clics réels
      const finalScore = Math.floor(currentClicks * (currentClicks / 10) * 10)
      setScore(finalScore)
      
      // Déterminer le niveau de récompense
      let reward = { fiat: 0, coins: 0, boost: null }
      
      if (finalScore >= 1000) {
        reward = {
          fiat: 500,
          coins: 100,
          boost: {
            type: 'hashRate',
            name: 'Boost Hash Rate',
            description: 'Hash Rate x2 pendant 2 minutes',
            multiplier: 2,
            duration: 120000 // 2 minutes
          }
        }
      } else if (finalScore >= 500) {
        reward = {
          fiat: 250,
          coins: 50,
          boost: {
            type: 'hashRate',
            name: 'Boost Hash Rate',
            description: 'Hash Rate x1.5 pendant 1 minute',
            multiplier: 1.5,
            duration: 60000 // 1 minute
          }
        }
      } else if (finalScore >= 100) {
        reward = {
          fiat: 100,
          coins: 25,
          boost: {
            type: 'hashRate',
            name: 'Boost Hash Rate',
            description: 'Hash Rate x1.2 pendant 30 secondes',
            multiplier: 1.2,
            duration: 30000 // 30 secondes
          }
        }
      }
      
      // Appliquer les récompenses
      if (reward.fiat > 0 || reward.coins > 0) {
        gameState.updateGameState({
          fiat: gameState.fiat + reward.fiat,
          coins: gameState.coins + reward.coins
        })
      }
      
      if (reward.boost) {
        gameState.addBoost(reward.boost)
      }
      
      // Mettre à jour les statistiques
      gameState.updateMiniGameStats('cryptoClicker', finalScore, reward.fiat + reward.coins)
      
      // Définir le cooldown
      gameState.setMiniGameCooldown('cryptoClicker', Date.now() + 30000) // 30 secondes
      
      setShowResults(true)
      
      return currentClicks
    })
  }, [showResults, gameState])

  useEffect(() => {
    if (gameState_local === 'finished' && !showResults) {
      finishGame()
    }
  }, [gameState_local, showResults, finishGame])

  const getScoreColor = () => {
    if (score >= 1000) return 'text-yellow-400'
    if (score >= 500) return 'text-crypto-accent'
    if (score >= 100) return 'text-crypto-primary'
    return 'text-crypto-light'
  }

  const getScoreEmoji = () => {
    if (score >= 1000) return '🏆'
    if (score >= 500) return '🥇'
    if (score >= 100) return '🥈'
    return '🎯'
  }

  return (
    <div className="relative min-h-[500px]">
      {/* Bouton de fermeture */}
      <motion.button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-full bg-crypto-dark/60 hover:bg-crypto-dark/80 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <X className="w-5 h-5 text-crypto-light" />
      </motion.button>

      {/* Particules d'effet */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="absolute text-2xl"
            style={{ left: `${particle.x}%`, top: `${particle.y}%` }}
            initial={{ opacity: 1, scale: 0, y: 0 }}
            animate={{ 
              opacity: 0, 
              scale: 1.5, 
              y: -50 
            }}
            transition={{ duration: 1 }}
          />
        ))}
      </div>

      {/* Contenu du jeu */}
      <div className="text-center">
        <h2 className="text-3xl font-crypto text-crypto-accent mb-6">
          🎯 CRYPTO CLICKER
        </h2>

        {gameState_local === 'ready' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <p className="text-crypto-light/80 text-lg">
              Cliquez le plus vite possible pendant 10 secondes !
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-4 text-sm text-crypto-light/60">
                <div className="flex items-center">
                  <Trophy className="w-4 h-4 mr-2 text-yellow-400" />
                  <span>Score ≥ 1000: Hash Rate x2 (2min)</span>
                </div>
                <div className="flex items-center">
                  <Star className="w-4 h-4 mr-2 text-crypto-accent" />
                  <span>Score ≥ 500: Hash Rate x1.5 (1min)</span>
                </div>
              </div>
            </div>
            
            <motion.button
              onClick={startGame}
              className="crypto-button bg-crypto-accent hover:bg-crypto-accent/80 text-xl px-8 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Target className="w-6 h-6 mr-2" />
              Commencer le Jeu !
            </motion.button>
          </motion.div>
        )}

        {gameState_local === 'playing' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            {/* Timer */}
            <div className="text-center">
              <div className="text-6xl font-crypto text-crypto-primary mb-2">
                {timeLeft}
              </div>
              <p className="text-crypto-light/60">secondes restantes</p>
            </div>

            {/* Zone de clic */}
            <motion.div
              className="w-48 h-48 mx-auto bg-gradient-to-br from-crypto-accent to-crypto-primary rounded-full cursor-pointer flex items-center justify-center shadow-2xl relative overflow-hidden"
              onClick={handleClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ 
                boxShadow: clicks > 0 ? '0 0 30px #FFD700' : '0 0 20px #00D4AA'
              }}
            >
              {/* Effet de pulsation lors du clic */}
              {clicks > 0 && (
                <motion.div
                  className="absolute inset-0 bg-white/20 rounded-full"
                  initial={{ scale: 0, opacity: 0.8 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  key={`pulse-${globalCounterRef.current}`} // Clé unique avec compteur global
                />
              )}
              
              <div className="text-center text-white relative z-10">
                <div className="text-4xl mb-2">🎯</div>
                <div className="text-2xl font-crypto font-bold">{clicks}</div>
                <div className="text-sm opacity-80">clics</div>
              </div>
              
              {/* Indicateur de clic réussi */}
              {clicks > 0 && (
                <motion.div
                  className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  key={`indicator-${globalCounterRef.current}`} // Clé unique avec compteur global
                >
                  +1
                </motion.div>
              )}
            </motion.div>

            {/* Score actuel */}
            <div className="text-center">
              <div className={`text-3xl font-crypto ${getScoreColor()}`}>
                {getScoreEmoji()} {score}
              </div>
              <p className="text-crypto-light/60">points</p>
            </div>
            
            {/* Statistiques en temps réel */}
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
              <div className="bg-crypto-dark/40 rounded-lg p-3">
                <div className="text-2xl font-crypto text-crypto-accent">
                  {clicks > 0 ? (clicks / (10 - timeLeft || 1)).toFixed(1) : '0.0'}
                </div>
                <div className="text-xs text-crypto-light/60">clics/sec</div>
              </div>
              <div className="bg-crypto-dark/40 rounded-lg p-3">
                <div className="text-2xl font-crypto text-crypto-primary">
                  {clicks}
                </div>
                <div className="text-xs text-crypto-light/60">total clics</div>
              </div>
            </div>
            
            {/* Debug - À retirer plus tard */}
            <div className="text-xs text-crypto-light/40 bg-crypto-dark/20 rounded p-2 max-w-md mx-auto">
              <div>Debug: Clics = {clicks}</div>
              <div>Temps restant = {timeLeft}s</div>
              <div>Score = {score}</div>
              <div>État = {gameState_local}</div>
              <div>Compteur de clés = {clickCounter}</div>
              <div>Compteur global = {globalCounterRef.current}</div>
            </div>
          </motion.div>
        )}

        {/* Résultats */}
        <AnimatePresence>
          {showResults && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="space-y-6"
            >
              <div className="text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-crypto text-crypto-accent mb-4">
                  Jeu Terminé !
                </h3>
                
                <div className="space-y-4">
                  <div className="text-center">
                    <div className={`text-4xl font-crypto ${getScoreColor()}`}>
                      {getScoreEmoji()} Score Final: {score}
                    </div>
                    <p className="text-crypto-light/60">points</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-crypto text-crypto-primary">
                      ⚡ {clicks} clics
                    </div>
                    <p className="text-crypto-light/60">en 10 secondes</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-xl font-crypto text-crypto-accent">
                      🚀 {Math.round(clicks / 10 * 10) / 10} clics/seconde
                    </div>
                    <p className="text-crypto-light/60">vitesse moyenne</p>
                  </div>
                </div>
                
                <motion.button
                  onClick={onClose}
                  className="crypto-button mt-6"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Trophy className="w-5 h-5 mr-2" />
                  Retour aux Mini-Jeux
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default CryptoClicker
