import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Coins, 
  Euro, 
  Zap, 
  TrendingUp, 
  Crown, 
  Save, 
  RotateCcw,
  ChevronRight,
  Home,
  Server,
  Building,
  Globe
} from 'lucide-react'
import { useGameStore } from '../stores/gameStore.jsx'

const GameHeader = ({ currentView, onViewChange, updateGameState }) => {
  const gameState = useGameStore()
  const [showStats, setShowStats] = useState(false)
  
  const views = [
    { id: 'garage', name: 'Garage', icon: Home, color: 'from-gray-600 to-gray-800' },
    { id: 'mining-farm', name: 'Ferme', icon: Server, color: 'from-green-600 to-green-800' },
    { id: 'exchange', name: 'Exchange', icon: Building, color: 'from-blue-600 to-blue-800' },
    { id: 'empire', name: 'Empire', icon: Globe, color: 'from-purple-600 to-purple-800' }
  ]

  const currentViewData = views.find(v => v.id === currentView)
  const totalValue = gameState.calculateTotalValue ? gameState.calculateTotalValue() : (gameState.fiat || 0)

  const formatNumber = (num) => {
    if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B'
    if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M'
    if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K'
    return num.toFixed(2)
  }

  const handleViewChange = (viewId) => {
    if (viewId !== currentView) {
      onViewChange(viewId)
    }
  }

  const handleSave = () => {
    if (gameState.saveGame) {
      gameState.saveGame()
    }
  }

  const handleReset = () => {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser le jeu ? Toutes les données seront perdues.')) {
      if (gameState.resetGame) {
        gameState.resetGame()
      }
    }
  }

  return (
    <motion.header 
      className="bg-crypto-dark/90 backdrop-blur-md border-b border-crypto-primary/20 sticky top-0 z-40"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-4">
        {/* Ligne principale */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Logo et titre */}
          <motion.div 
            className="flex items-center space-x-4"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-crypto-primary to-crypto-secondary rounded-xl flex items-center justify-center">
              <span className="text-2xl">🚀</span>
            </div>
            <div>
              <h1 className="text-2xl font-crypto text-crypto-primary">CRYPTO TYCOON</h1>
              <p className="text-sm text-crypto-light/70">Construisez votre empire crypto</p>
            </div>
          </motion.div>

          {/* Navigation des vues */}
          <div className="flex items-center space-x-2">
            {views.map((view, index) => {
              const IconComponent = view.icon
              const isActive = currentView === view.id
              const isUnlocked = gameState.empireLevel >= index + 1
              
              return (
                <motion.button
                  key={view.id}
                  className={`relative group p-3 rounded-lg transition-all duration-300 ${
                    isActive 
                      ? 'bg-gradient-to-br from-crypto-primary to-crypto-secondary text-white shadow-lg' 
                      : isUnlocked
                        ? 'bg-crypto-dark/60 hover:bg-crypto-dark/80 text-crypto-light hover:text-white'
                        : 'bg-crypto-dark/40 text-crypto-dark/60 cursor-not-allowed'
                  }`}
                  onClick={() => isUnlocked && handleViewChange(view.id)}
                  disabled={!isUnlocked}
                  whileHover={isUnlocked && !isActive ? { scale: 1.05 } : {}}
                  whileTap={isUnlocked ? { scale: 0.95 } : {}}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <IconComponent className="w-5 h-5" />
                  <span className="hidden sm:block ml-2 text-sm font-medium">
                    {view.name}
                  </span>
                  
                  {/* Indicateur de verrouillage */}
                  {!isUnlocked && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-crypto-dark/80 rounded-full flex items-center justify-center">
                      <span className="text-xs">🔒</span>
                    </div>
                  )}
                  
                  {/* Indicateur actif */}
                  {isActive && (
                    <motion.div
                      className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-crypto-accent rounded-full"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.button>
              )
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <motion.button
              onClick={handleSave}
              className="crypto-button-secondary flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Save className="w-4 h-4" />
              <span className="hidden sm:block">Sauvegarder</span>
            </motion.button>
            
            <motion.button
              onClick={handleReset}
              className="bg-crypto-danger/20 hover:bg-crypto-danger/30 text-crypto-danger border border-crypto-danger/40 px-4 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:block">Reset</span>
            </motion.button>
            
            <motion.button
              onClick={() => {
                if (gameState.checkLevelUp) {
                  const totalValue = gameState.calculateTotalValue()
                  console.log(`💰 Valeur totale actuelle: ${totalValue.toFixed(2)}€`)
                  gameState.checkLevelUp()
                }
              }}
              className="bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/40 px-4 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Crown className="w-4 h-4" />
              <span className="hidden sm:block">Level Up</span>
            </motion.button>
          </div>
        </div>

        {/* Ligne des ressources */}
        <motion.div 
          className="mt-4 pt-4 border-t border-crypto-primary/20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Ressources principales */}
            <div className="flex flex-wrap items-center gap-6">
              {/* Coins */}
              <motion.div 
                className="flex items-center space-x-2 group cursor-pointer"
                onClick={() => setShowStats(!showStats)}
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-crypto-accent to-yellow-500 rounded-full flex items-center justify-center">
                  <Coins className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-crypto-light/70">Coins</p>
                  <p className="font-crypto text-lg text-crypto-accent">
                    {formatNumber(gameState.coins)}
                  </p>
                </div>
              </motion.div>

              {/* FIAT */}
              <motion.div 
                className="flex items-center space-x-2 group cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <Euro className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-crypto-light/70">FIAT</p>
                  <p className="font-crypto text-lg text-green-400">
                    {formatNumber(gameState.fiat)}€
                  </p>
                </div>
              </motion.div>
              
              {/* Valeur Totale */}
              <motion.div 
                className="flex items-center space-x-2 group cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-crypto-primary to-crypto-secondary rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-crypto-light/70">Valeur Totale</p>
                  <p className="font-crypto text-lg text-crypto-primary">
                    {formatNumber(gameState.calculateTotalValue())}€
                  </p>
                </div>
              </motion.div>
              
              {/* Niveau Empire */}
              <motion.div 
                className="flex items-center space-x-2 group cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                  <Crown className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-crypto-light/70">Niveau Empire</p>
                  <p className="font-crypto text-lg text-yellow-400">
                    {gameState.empireLevel}
                  </p>
                </div>
              </motion.div>

              {/* Énergie */}
              <motion.div 
                className="flex items-center space-x-2 group cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-crypto-secondary to-orange-500 rounded-full flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-crypto-light/70">Énergie</p>
                  <p className="font-crypto text-lg text-crypto-secondary">
                    {gameState.energy}W
                  </p>
                </div>
              </motion.div>

              {/* Influence */}
              <motion.div 
                className="flex items-center space-x-2 group cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-crypto-primary to-blue-500 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-crypto-light/70">Influence</p>
                  <p className="font-crypto text-lg text-crypto-primary">
                    {formatNumber(gameState.influence)}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Stats avancées */}
            <div className="flex items-center space-x-6">
              {/* Valeur totale */}
              <motion.div 
                className="text-center group cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                <p className="text-sm text-crypto-light/70">Valeur Totale</p>
                <p className="font-crypto text-xl text-crypto-accent">
                  {formatNumber(totalValue)}€
                </p>
              </motion.div>

              {/* Niveau Empire */}
              <motion.div 
                className="text-center group cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                <p className="text-sm text-crypto-light/70">Niveau Empire</p>
                <div className="flex items-center space-x-2">
                  <Crown className="w-5 h-5 text-crypto-accent" />
                  <span className="font-crypto text-xl text-crypto-accent">
                    {gameState.empireLevel}
                  </span>
                </div>
              </motion.div>

              {/* Prestige */}
              {gameState.prestigeLevel > 0 && (
                <motion.div 
                  className="text-center group cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                >
                  <p className="text-sm text-crypto-light/70">Prestige</p>
                  <p className="font-crypto text-xl text-purple-400">
                    {gameState.prestigeLevel}
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Indicateur de progression */}
        <motion.div 
          className="mt-4"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="w-full bg-crypto-dark/40 rounded-full h-2">
            <motion.div 
              className="h-full bg-gradient-to-r from-crypto-primary to-crypto-secondary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(gameState.empireLevel / 4) * 100}%` }}
              transition={{ duration: 1, delay: 0.6 }}
            />
          </div>
          <div className="flex justify-between text-xs text-crypto-light/60 mt-1">
            <span>Garage</span>
            <span>Ferme</span>
            <span>Exchange</span>
            <span>Empire</span>
          </div>
        </motion.div>
      </div>
    </motion.header>
  )
}

export default GameHeader
