import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Target, 
  Trophy, 
  Clock, 
  Star,
  CheckCircle,
  PlayCircle,
  Zap
} from 'lucide-react'
import { useGameStore } from '../stores/gameStore.jsx'

const DailyChallenges = () => {
  const gameState = useGameStore()
  const [showRewards, setShowRewards] = useState(false)
  const [lastReward, setLastReward] = useState(null)

  // Vérifier le reset quotidien et générer des défis si nécessaire
  useEffect(() => {
    if (gameState.dailyChallenges.length === 0) {
      gameState.generateDailyChallenges()
    } else {
      gameState.checkDailyReset()
    }
  }, [])

  // Mettre à jour la progression des défis
  useEffect(() => {
    const updateProgress = () => {
      const currentState = gameState
      currentState.dailyChallenges.forEach(challenge => {
        let progress = 0
        
        switch (challenge.id) {
          case 'mine_coins':
            progress = Math.floor(currentState.totalMined / 100) * 100
            break
          case 'buy_racks':
            progress = currentState.miningRigs.filter(r => r.slots).length
            break
          case 'exchange_coins':
            // Ce défi sera mis à jour lors de l'échange
            break
          case 'click_bonus':
            progress = currentState.clickCount
            break
          case 'energy_management':
            progress = currentState.energy
            break
        }
        
        if (progress > challenge.progress) {
          currentState.updateChallengeProgress(challenge.id, progress)
        }
      })
    }

    // Mise à jour initiale
    updateProgress()
    
    // Mise à jour toutes les 5 secondes
    const interval = setInterval(updateProgress, 5000)
    
    return () => clearInterval(interval)
  }, []) // Dépendances vides pour éviter la boucle infinie

  const handleCompleteChallenge = (challenge) => {
    if (gameState.completeChallenge(challenge.id)) {
      setLastReward(challenge.reward)
      setShowRewards(true)
      
      // Masquer les récompenses après 3 secondes
      setTimeout(() => setShowRewards(false), 3000)
    }
  }

  const formatTimeUntilReset = () => {
    const now = Date.now()
    const resetTime = gameState.lastChallengeReset + (24 * 60 * 60 * 1000)
    const timeLeft = resetTime - now
    
    if (timeLeft <= 0) return "Renouvellement imminent"
    
    const hours = Math.floor(timeLeft / (1000 * 60 * 60))
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60))
    
    return `${hours}h ${minutes}m`
  }

  const getChallengeIcon = (type) => {
    switch (type) {
      case 'mining': return '⛏️'
      case 'construction': return '🏗️'
      case 'trading': return '💱'
      case 'clicking': return '⚡'
      case 'energy': return '⚡'
      default: return '🎯'
    }
  }

  const getProgressColor = (progress, target) => {
    const percentage = (progress / target) * 100
    if (percentage >= 100) return 'text-crypto-success'
    if (percentage >= 75) return 'text-crypto-warning'
    if (percentage >= 50) return 'text-crypto-accent'
    return 'text-crypto-light/60'
  }

  return (
    <div className="space-y-6">
      {/* En-tête des défis */}
      <motion.div 
        className="crypto-card text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-center mb-4">
          <Target className="w-8 h-8 text-crypto-accent mr-3" />
          <h2 className="text-2xl font-crypto text-crypto-accent">
            🎯 DÉFIS QUOTIDIENS
          </h2>
        </div>
        
        <div className="flex items-center justify-center space-x-6 text-sm">
          <div className="flex items-center">
            <Trophy className="w-5 h-5 text-yellow-400 mr-2" />
            <span className="text-crypto-light">
              Série: {gameState.challengeStreak} jours
            </span>
          </div>
          
          <div className="flex items-center">
            <Clock className="w-5 h-5 text-crypto-primary mr-2" />
            <span className="text-crypto-light">
              Renouvellement: {formatTimeUntilReset()}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Liste des défis */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gameState.dailyChallenges.map((challenge, index) => {
          const isCompleted = gameState.completedChallenges.includes(challenge.id)
          const progress = Math.min(challenge.progress, challenge.target)
          const percentage = (progress / challenge.target) * 100
          
          return (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`crypto-card relative overflow-hidden ${
                isCompleted ? 'ring-2 ring-crypto-success/50' : ''
              }`}
            >
              {/* Badge de complétion */}
              {isCompleted && (
                <div className="absolute top-2 right-2">
                  <CheckCircle className="w-6 h-6 text-crypto-success" />
                </div>
              )}
              
              {/* En-tête du défi */}
              <div className="flex items-center mb-3">
                <span className="text-2xl mr-3">
                  {getChallengeIcon(challenge.type)}
                </span>
                <div>
                  <h3 className="font-semibold text-crypto-primary">
                    {challenge.title}
                  </h3>
                  <p className="text-sm text-crypto-light/70">
                    {challenge.description.replace('{target}', challenge.target)}
                  </p>
                </div>
              </div>
              
              {/* Barre de progression */}
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-crypto-light">Progression</span>
                  <span className={getProgressColor(progress, challenge.target)}>
                    {progress} / {challenge.target}
                  </span>
                </div>
                <div className="w-full bg-crypto-dark/40 rounded-full h-2">
                  <motion.div
                    className="h-full bg-gradient-to-r from-crypto-accent to-crypto-primary rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
              </div>
              
              {/* Récompenses */}
              <div className="mb-4 p-3 bg-crypto-dark/40 rounded-lg">
                <h4 className="text-sm font-semibold text-crypto-accent mb-2">
                  🎁 Récompenses
                </h4>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-crypto-light">
                    +{challenge.reward.fiat}€
                  </span>
                  <span className="text-crypto-accent">
                    +{challenge.reward.coins} coins
                  </span>
                </div>
              </div>
              
              {/* Bouton d'action */}
              {!isCompleted && percentage >= 100 ? (
                <motion.button
                  onClick={() => handleCompleteChallenge(challenge)}
                  className="w-full crypto-button bg-crypto-success hover:bg-crypto-success/80"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Trophy className="w-5 h-5 mr-2" />
                  Récupérer Récompense
                </motion.button>
              ) : (
                <div className="text-center text-sm text-crypto-light/60">
                  {isCompleted ? (
                    <span className="text-crypto-success">✅ Défi accompli !</span>
                  ) : (
                    <span>Continuez à jouer pour accomplir ce défi</span>
                  )}
                </div>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Popup de récompenses */}
      <AnimatePresence>
        {showRewards && lastReward && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 flex items-center justify-center z-50"
          >
            <div className="absolute inset-0 bg-black/50" />
            <motion.div
              className="crypto-card max-w-md mx-4 text-center relative z-10"
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              exit={{ y: 50 }}
            >
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-crypto text-crypto-accent mb-4">
                Défi Accompli !
              </h3>
              <div className="space-y-2 mb-6">
                <div className="flex items-center justify-center">
                  <span className="text-crypto-light mr-2">+{lastReward.fiat}€</span>
                  <span className="text-green-400">💵</span>
                </div>
                <div className="flex items-center justify-center">
                  <span className="text-crypto-light mr-2">+{lastReward.coins} coins</span>
                  <span className="text-yellow-400">🪙</span>
                </div>
              </div>
              <motion.button
                onClick={() => setShowRewards(false)}
                className="crypto-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Super ! 🚀
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default DailyChallenges
