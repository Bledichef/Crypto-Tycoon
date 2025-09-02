import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Timer, 
  Trophy, 
  Clock, 
  X,
  Star,
  Zap
} from 'lucide-react'
import { useGameStore } from '../../stores/gameStore.jsx'

const SpeedMining = ({ onClose }) => {
  const gameState = useGameStore()
  const [gameState_local, setGameState_local] = useState('ready') // ready, playing, finished
  const [timeLeft, setTimeLeft] = useState(30) // 30 secondes
  const [score, setScore] = useState(0)
  const [hits, setHits] = useState(0)
  const [misses, setMisses] = useState(0)
  const [accuracy, setAccuracy] = useState(0)
  const [currentSignal, setCurrentSignal] = useState(null)
  const [showResults, setShowResults] = useState(false)

  const startGame = useCallback(() => {
    setGameState_local('playing')
    setScore(0)
    setHits(0)
    setMisses(0)
    setAccuracy(0)
    setTimeLeft(30)
    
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
    
    // Générer des signaux aléatoires
    const signalInterval = setInterval(() => {
      if (gameState_local === 'playing') {
        const randomDelay = Math.random() * 2000 + 1000 // 1-3 secondes
        setTimeout(() => {
          if (gameState_local === 'playing') {
            setCurrentSignal({
              id: Date.now(),
              type: Math.random() > 0.5 ? 'green' : 'red',
              duration: Math.random() * 1000 + 500 // 0.5-1.5 secondes
            })
            
            // Supprimer le signal après sa durée
            setTimeout(() => {
              setCurrentSignal(null)
              // Si le signal n'a pas été cliqué, c'est un miss
              if (currentSignal && currentSignal.id === Date.now()) {
                setMisses(prev => prev + 1)
              }
            }, currentSignal.duration)
          }
        }, randomDelay)
      }
    }, 2000)
    
    return () => {
      clearInterval(timer)
      clearInterval(signalInterval)
    }
  }, [gameState_local])

  const handleSignalClick = useCallback((signalType) => {
    if (gameState_local !== 'playing' || !currentSignal) return
    
    if (signalType === currentSignal.type) {
      // Hit ! Calculer le score basé sur la vitesse de réaction
      const reactionTime = Date.now() - currentSignal.id
      const speedBonus = Math.max(0, 1000 - reactionTime) / 10
      const newScore = Math.floor(100 + speedBonus)
      
      setScore(prev => prev + newScore)
      setHits(prev => prev + 1)
      setCurrentSignal(null)
      
      // Mettre à jour la précision
      const totalAttempts = hits + misses + 1
      setAccuracy(Math.round((hits + 1) / totalAttempts * 100))
    } else {
      // Miss !
      setMisses(prev => prev + 1)
      setCurrentSignal(null)
      
      // Mettre à jour la précision
      const totalAttempts = hits + misses + 1
      setAccuracy(Math.round(hits / totalAttempts * 100))
    }
  }, [gameState_local, currentSignal, hits, misses])

  const finishGame = useCallback(() => {
    // Calculer la récompense finale
    const finalScore = score + (hits * 50) + Math.round(accuracy * 2)
    setScore(finalScore)
    
    // Déterminer le niveau de récompense
    let reward = { fiat: 0, coins: 0, boost: null }
    
    if (finalScore >= 600) {
      reward = {
        fiat: 300,
        coins: 60,
        boost: {
          type: 'production',
          name: 'Boost Production',
          description: 'Production x2.5 pendant 4 minutes',
          multiplier: 2.5,
          duration: 240000 // 4 minutes
        }
      }
    } else if (finalScore >= 400) {
      reward = {
        fiat: 200,
        coins: 40,
        boost: {
          type: 'production',
          name: 'Boost Production',
          description: 'Production x2 pendant 3 minutes',
          multiplier: 2,
          duration: 180000 // 3 minutes
        }
      }
    } else if (finalScore >= 200) {
      reward = {
        fiat: 100,
        coins: 20,
        boost: {
          type: 'production',
          name: 'Boost Production',
          description: 'Production x1.5 pendant 2 minutes',
          multiplier: 1.5,
          duration: 120000 // 2 minutes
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
    gameState.updateMiniGameStats('speedMining', finalScore, reward.fiat + reward.coins)
    
    // Définir le cooldown
    gameState.setMiniGameCooldown('speedMining', Date.now() + 45000) // 45 secondes
    
    setShowResults(true)
  }, [score, hits, accuracy, gameState])

  useEffect(() => {
    if (gameState_local === 'finished') {
      finishGame()
    }
  }, [gameState_local, finishGame])

  const getScoreColor = () => {
    if (score >= 600) return 'text-yellow-400'
    if (score >= 400) return 'text-crypto-accent'
    if (score >= 200) return 'text-crypto-primary'
    return 'text-crypto-light'
  }

  const getScoreEmoji = () => {
    if (score >= 600) return '🏆'
    if (score >= 400) return '🥇'
    if (score >= 200) return '🥈'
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

      {/* Contenu du jeu */}
      <div className="text-center">
        <h2 className="text-3xl font-crypto text-crypto-accent mb-6">
          ⚡ SPEED MINING
        </h2>

        {gameState_local === 'ready' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <p className="text-crypto-light/80 text-lg">
              Réagissez vite aux signaux pour doubler votre production !
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-4 text-sm text-crypto-light/60">
                <div className="flex items-center">
                  <Trophy className="w-4 h-4 mr-2 text-yellow-400" />
                  <span>Score ≥ 600: Production x2.5 (4min)</span>
                </div>
                <div className="flex items-center">
                  <Star className="w-4 h-4 mr-2 text-crypto-accent" />
                  <span>Score ≥ 400: Production x2 (3min)</span>
                </div>
              </div>
              
              <div className="bg-crypto-dark/40 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">🎯 Instructions :</h4>
                <ul className="text-sm text-crypto-light/70 space-y-1 text-left">
                  <li>• <span className="text-green-400">🟢 Vert</span> : Cliquez rapidement pour gagner des points</li>
                  <li>• <span className="text-red-400">🔴 Rouge</span> : Cliquez rapidement pour gagner des points</li>
                  <li>• Plus vous réagissez vite, plus vous gagnez de points !</li>
                  <li>• Précision et vitesse sont récompensées</li>
                </ul>
              </div>
            </div>
            
            <motion.button
              onClick={startGame}
              className="crypto-button bg-crypto-accent hover:bg-crypto-accent/80 text-xl px-8 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Timer className="w-6 h-6 mr-2" />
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
            {/* Stats du jeu */}
            <div className="flex justify-between items-center max-w-md mx-auto">
              <div className="text-center">
                <div className="text-2xl font-crypto text-crypto-primary">
                  {timeLeft}
                </div>
                <p className="text-crypto-light/60 text-sm">secondes</p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-crypto text-crypto-success">
                  {hits}
                </div>
                <p className="text-crypto-light/60 text-sm">hits</p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-crypto text-crypto-accent">
                  {accuracy}%
                </div>
                <p className="text-crypto-light/60 text-sm">précision</p>
              </div>
            </div>

            {/* Zone de jeu */}
            <div className="relative w-64 h-64 mx-auto bg-crypto-dark/40 rounded-full border-2 border-dashed border-crypto-light/30 flex items-center justify-center">
              {currentSignal ? (
                <motion.div
                  className={`w-32 h-32 rounded-full cursor-pointer flex items-center justify-center text-4xl font-bold ${
                    currentSignal.type === 'green' 
                      ? 'bg-green-500 text-white' 
                      : 'bg-red-500 text-white'
                  }`}
                  onClick={() => handleSignalClick(currentSignal.type)}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {currentSignal.type === 'green' ? '🟢' : '🔴'}
                </motion.div>
              ) : (
                <div className="text-center text-crypto-light/40">
                  <div className="text-2xl mb-2">⏳</div>
                  <div className="text-sm">Attendez le signal...</div>
                </div>
              )}
            </div>

            {/* Score actuel */}
            <div className="text-center">
              <div className={`text-3xl font-crypto ${getScoreColor()}`}>
                {getScoreEmoji()} {score}
              </div>
              <p className="text-crypto-light/60">points</p>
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
                  
                  <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                    <div className="text-center">
                      <div className="text-2xl font-crypto text-crypto-success">
                        <Zap className="w-6 h-6 inline mr-2" />
                        {hits}
                      </div>
                      <p className="text-crypto-light/60 text-sm">hits</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-2xl font-crypto text-crypto-accent">
                        {accuracy}%
                      </div>
                      <p className="text-crypto-light/60 text-sm">précision</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-2xl font-crypto text-crypto-primary">
                        {hits + misses}
                      </div>
                      <p className="text-crypto-light/60 text-sm">total</p>
                    </div>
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

export default SpeedMining
