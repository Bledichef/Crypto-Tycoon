import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Gamepad2, 
  Trophy, 
  Zap, 
  Clock, 
  Star,
  Target,
  Brain,
  Timer
} from 'lucide-react'
import { useGameStore } from '../stores/gameStore.jsx'
import CryptoClicker from './miniGames/CryptoClicker'
import MemoryGame from './miniGames/MemoryGame'
import SpeedMining from './miniGames/SpeedMining'

const MiniGames = () => {
  const gameState = useGameStore()
  const [selectedGame, setSelectedGame] = useState(null)
  const [showGames, setShowGames] = useState(false)

  const games = [
    {
      id: 'cryptoClicker',
      name: 'Crypto Clicker',
      description: 'Cliquez le plus vite possible pour gagner des bonus !',
      icon: Target,
      color: 'from-red-500 to-pink-500',
      cooldown: 30000, // 30 secondes
      reward: 'Hash Rate x2 pendant 2 minutes'
    },
    {
      id: 'memoryGame',
      name: 'Memory Crypto',
      description: 'Retrouvez les paires de cryptos cachées !',
      icon: Brain,
      color: 'from-blue-500 to-indigo-500',
      cooldown: 60000, // 1 minute
      reward: 'Coins x3 pendant 3 minutes'
    },
    {
      id: 'speedMining',
      name: 'Speed Mining',
      description: 'Réagissez vite aux signaux pour doubler la production !',
      icon: Timer,
      color: 'from-green-500 to-teal-500',
      cooldown: 45000, // 45 secondes
      reward: 'Production x2.5 pendant 4 minutes'
    }
  ]

  const getGameStatus = (gameId) => {
    const cooldown = gameState.miniGameCooldowns[gameId]
    const now = Date.now()
    
    if (cooldown > now) {
      const timeLeft = Math.ceil((cooldown - now) / 1000)
      return { available: false, timeLeft }
    }
    return { available: true, timeLeft: 0 }
  }

  const getActiveBoosts = () => {
    const now = Date.now()
    return gameState.activeBoosts.filter(boost => boost.endTime > now)
  }

  const renderGameContent = () => {
    switch (selectedGame) {
      case 'cryptoClicker':
        return <CryptoClicker onClose={() => setSelectedGame(null)} />
      case 'memoryGame':
        return <MemoryGame onClose={() => setSelectedGame(null)} />
      case 'speedMining':
        return <SpeedMining onClose={() => setSelectedGame(null)} />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* En-tête des mini-jeux */}
      <motion.div 
        className="crypto-card text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-center mb-4">
          <Gamepad2 className="w-8 h-8 text-crypto-accent mr-3" />
          <h2 className="text-2xl font-crypto text-crypto-accent">
            🎮 MINI-JEUX
          </h2>
        </div>
        
        <p className="text-crypto-light/80 mb-4">
          Amusez-vous et gagnez des bonus temporaires pour booster votre production !
        </p>
        
        {/* Bouton pour afficher/masquer les mini-jeux */}
        <motion.button
          onClick={() => setShowGames(!showGames)}
          className="crypto-button bg-crypto-primary hover:bg-crypto-primary/80"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {showGames ? 'Masquer les Jeux' : '🎮 Jouer aux Mini-Jeux'}
        </motion.button>
      </motion.div>

      {/* Affichage conditionnel des mini-jeux */}
      <AnimatePresence>
        {showGames && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden"
          >
            {/* Si un jeu est sélectionné, l'afficher */}
            {selectedGame ? (
              <div className="crypto-card">
                {renderGameContent()}
              </div>
            ) : (
              /* Sinon, afficher la liste des jeux */
              <div className="space-y-6">
                {/* Boosts actifs */}
                {getActiveBoosts().length > 0 && (
                  <div className="crypto-card">
                    <h3 className="text-xl font-semibold mb-4 flex items-center">
                      <Zap className="w-6 h-6 text-yellow-400 mr-2" />
                      🚀 Boosts Actifs
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {getActiveBoosts().map((boost) => {
                        const timeLeft = Math.ceil((boost.endTime - Date.now()) / 1000)
                        const percentage = ((boost.endTime - Date.now()) / boost.duration) * 100
                        
                        return (
                          <motion.div
                            key={boost.id}
                            className="p-4 bg-crypto-dark/40 rounded-lg border border-crypto-accent/30"
                            whileHover={{ scale: 1.02 }}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-semibold text-crypto-accent">
                                {boost.name}
                              </span>
                              <span className="text-sm text-crypto-light/60">
                                {timeLeft}s
                              </span>
                            </div>
                            <p className="text-sm text-crypto-light/70 mb-3">
                              {boost.description}
                            </p>
                            <div className="w-full bg-crypto-dark/60 rounded-full h-2">
                              <motion.div
                                className="h-full bg-gradient-to-r from-crypto-accent to-crypto-primary rounded-full"
                                initial={{ width: `${percentage}%` }}
                                animate={{ width: `${percentage}%` }}
                                transition={{ duration: 1 }}
                              />
                            </div>
                          </motion.div>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* Liste des jeux disponibles */}
                <div className="crypto-card">
                  <h3 className="text-xl font-semibold mb-6 flex items-center">
                    <Trophy className="w-6 h-6 text-yellow-400 mr-2" />
                    🎯 Jeux Disponibles
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {games.map((game) => {
                      const IconComponent = game.icon
                      const status = getGameStatus(game.id)
                      const stats = gameState.miniGameStats[game.id]
                      
                      return (
                        <motion.div
                          key={game.id}
                          className={`crypto-card cursor-pointer group transition-all duration-300 ${
                            status.available ? 'hover:scale-105' : 'opacity-60 cursor-not-allowed'
                          }`}
                          whileHover={status.available ? { scale: 1.05 } : {}}
                          whileTap={status.available ? { scale: 0.95 } : {}}
                          onClick={() => status.available && setSelectedGame(game.id)}
                        >
                          <div className="text-center">
                            <div className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br ${game.color} flex items-center justify-center`}>
                              <IconComponent className="w-10 h-10 text-white" />
                            </div>
                            
                            <h4 className="font-crypto text-lg text-crypto-accent mb-2">
                              {game.name}
                            </h4>
                            
                            <p className="text-sm text-crypto-light/70 mb-4">
                              {game.description}
                            </p>
                            
                            <div className="space-y-2 text-sm mb-4">
                              <div className="flex justify-between">
                                <span className="text-crypto-light/70">Meilleur score:</span>
                                <span className="text-crypto-primary">{stats.highScore}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-crypto-light/70">Parties jouées:</span>
                                <span className="text-crypto-secondary">{stats.totalGames}</span>
                              </div>
                            </div>
                            
                            <div className="mb-4 p-3 bg-crypto-dark/40 rounded-lg">
                              <h5 className="text-sm font-semibold text-crypto-success mb-1">
                                🎁 Récompense
                              </h5>
                              <p className="text-xs text-crypto-light/70">
                                {game.reward}
                              </p>
                            </div>
                            
                            {status.available ? (
                              <motion.button
                                className="crypto-button w-full"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                <Star className="w-4 h-4 mr-2 inline" />
                                Jouer
                              </motion.button>
                            ) : (
                              <div className="flex items-center justify-center text-sm text-crypto-light/60">
                                <Clock className="w-4 h-4 mr-2" />
                                {status.timeLeft}s
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default MiniGames
