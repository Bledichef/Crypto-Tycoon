import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../stores/gameStore.jsx'
import { 
  Cpu, 
  Database, 
  HardDrive, 
  Fan, 
  Zap, 
  Coins, 
  TrendingUp,
  Rocket,
  Sparkles,
  Target,
  Timer,
  Star
} from 'lucide-react'
import DailyChallenges from './DailyChallenges'
import MiniGames from './MiniGames'

const Garage = ({ onUpgrade }) => {
  const gameState = useGameStore()
  const [particles, setParticles] = useState([])
  const [clickCoins, setClickCoins] = useState([])
  const [showAchievement, setShowAchievement] = useState(false)
  const [achievement, setAchievement] = useState(null)
  const [autoClickerLevel, setAutoClickerLevel] = useState(0)
  const [lastClickTime, setLastClickTime] = useState(0)
  const [clickMultiplier, setClickMultiplier] = useState(1)
  const [exchangeAmount, setExchangeAmount] = useState(0)
  const [showChallenges, setShowChallenges] = useState(false)
  
  // Mining manuel - cliquer pour miner des coins
  const handleManualMining = useCallback(() => {
    const now = Date.now()
    const timeSinceLastClick = now - lastClickTime
    
    // Bonus de clic rapide
    let bonus = 1
    if (timeSinceLastClick < 100) {
      bonus = 2 // Double coins pour les clics rapides
    } else if (timeSinceLastClick < 200) {
      bonus = 1.5
    }
    
    const baseCoins = 0.01 * clickMultiplier * bonus
    const coinsEarned = baseCoins + (Math.random() * 0.02)
    
    // Ajouter les coins au store
    gameState.mineCoins(coinsEarned)
    
    // Créer une particule de coin
    const newClickCoin = {
      id: Date.now(),
      x: Math.random() * 100,
      y: 50 + Math.random() * 50,
      value: coinsEarned,
      bonus: bonus > 1
    }
    setClickCoins(prev => [...prev.slice(-3), newClickCoin])
    
    // Mettre à jour le temps du dernier clic
    setLastClickTime(now)
    
    // Vérifier les achievements
    checkAchievements()
  }, [gameState, lastClickTime, clickMultiplier])

  // Auto-clicker (amélioration automatique)
  useEffect(() => {
    if (autoClickerLevel > 0) {
      const interval = setInterval(() => {
        const autoCoins = 0.005 * autoClickerLevel * clickMultiplier
        gameState.mineCoins(autoCoins)
        
        // Particules d'auto-mining
        setParticles(prev => [
          ...prev.slice(-3),
          {
            id: Date.now(),
            x: Math.random() * 100,
            y: 100,
            speed: 1,
            auto: true
          }
        ])
      }, 1000)
      
      return () => clearInterval(interval)
    }
  }, [autoClickerLevel, clickMultiplier, gameState])

  // Générer des particules d'énergie
  useEffect(() => {
    const interval = setInterval(() => {
      if (gameState.energy > 0) {
        setParticles(prev => [
          ...prev.slice(-5),
          {
            id: Date.now(),
            x: Math.random() * 100,
            y: 100,
            speed: Math.random() * 2 + 1
          }
        ])
      }
    }, 200)
    
    return () => clearInterval(interval)
  }, [gameState.energy])

  // Vérifier les achievements
  const checkAchievements = () => {
    const achievements = [
      { id: 'first_coin', condition: () => gameState.coins >= 1, title: 'Premier Coin!', description: 'Vous avez miné votre premier coin!', reward: 25 },
      { id: 'click_master', condition: () => gameState.coins >= 5, title: 'Maître du Clic!', description: '5 coins minés!', reward: 75 },
      { id: 'speed_demon', condition: () => clickMultiplier >= 2, title: 'Démon de la Vitesse!', description: 'Multiplicateur x2 atteint!', reward: 150 },
      { id: 'auto_miner', condition: () => autoClickerLevel >= 1, title: 'Mineur Automatique!', description: 'Premier niveau d\'auto-mining!', reward: 300 }
    ]

    achievements.forEach(achievement => {
      if (achievement.condition() && !gameState.achievements?.includes(achievement.id)) {
        // Donner la récompense
        gameState.updateGameState({ 
          fiat: gameState.fiat + achievement.reward,
          achievements: [...(gameState.achievements || []), achievement.id]
        })
        
        // Afficher l'achievement
        setAchievement(achievement)
        setShowAchievement(true)
        
        setTimeout(() => setShowAchievement(false), 4000)
      }
    })
  }

  const upgrades = [
    {
      id: 'gpu',
      name: 'GPU Gaming',
      description: 'Carte graphique haute performance',
      cost: 500,
      hashRate: 0.5,
      energy: 20,
      icon: Cpu,
      color: 'from-purple-500 to-blue-500'
    },
    {
      id: 'ram',
      name: 'RAM DDR4',
      description: 'Mémoire vive ultra-rapide',
      cost: 300,
      hashRate: 0.3,
      energy: 15,
      icon: Database,
      color: 'from-green-500 to-teal-500'
    },
    {
      id: 'ssd',
      name: 'SSD NVMe',
      description: 'Stockage ultra-rapide',
      cost: 200,
      hashRate: 0.2,
      energy: 10,
      icon: HardDrive,
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'cooling',
      name: 'Système de refroidissement',
      description: 'Refroidissement liquide avancé',
      cost: 400,
      hashRate: 0.4,
      energy: 25,
      icon: Fan,
      color: 'from-cyan-500 to-blue-500'
    }
  ]

  // Upgrades spéciaux pour le gameplay
  const specialUpgrades = [
    {
      id: 'click_multiplier',
      name: 'Multiplicateur de Clic',
      description: 'Double les coins gagnés par clic',
      cost: 50,
      effect: () => setClickMultiplier(prev => prev * 2),
      icon: Target,
      color: 'from-red-500 to-pink-500',
      canAfford: () => gameState.fiat >= 50
    },
    {
      id: 'auto_clicker',
      name: 'Auto-Clicker',
      description: 'Mine automatiquement 1 coin par seconde',
      cost: 100,
      effect: () => setAutoClickerLevel(prev => prev + 1),
      icon: Timer,
      color: 'from-blue-500 to-indigo-500',
      canAfford: () => gameState.fiat >= 100
    }
  ]

  const handleUpgrade = (upgrade) => {
    if (gameState.fiat >= upgrade.cost) {
      gameState.updateGameState({
        fiat: gameState.fiat - upgrade.cost,
        energy: gameState.energy + upgrade.energy
      })
      
      // Mettre à jour le hash rate du PC
      const updatedRigs = gameState.miningRigs.map(rig => 
        rig.id === 1 
          ? { ...rig, hashRate: rig.hashRate + upgrade.hashRate }
          : rig
      )
      
      gameState.updateGameState({ miningRigs: updatedRigs })
      onUpgrade()
      
      // Vérifier si on peut passer au niveau suivant
      const totalHashRate = updatedRigs.reduce((sum, rig) => sum + rig.hashRate, 0)
      if (totalHashRate >= 1.5 && gameState.empireLevel === 1) {
        gameState.updateGameState({ empireLevel: 2 })
      }
    }
  }

  const handleSpecialUpgrade = (upgrade) => {
    if (upgrade.canAfford()) {
      gameState.updateGameState({
        fiat: gameState.fiat - upgrade.cost
      })
      upgrade.effect()
      onUpgrade()
    }
  }

  // Échanger des coins contre du FIAT
  const handleExchange = () => {
    if (exchangeAmount > 0 && exchangeAmount <= gameState.coins) {
      const fiatReceived = exchangeAmount * 0.5 // Taux de change: 1 coin = 0.50€
      
      gameState.updateGameState({
        coins: gameState.coins - exchangeAmount,
        fiat: gameState.fiat + fiatReceived
      })
      
      // Réinitialiser le montant d'échange
      setExchangeAmount(0)
      
      // Notification de succès
      onUpgrade()
    }
  }

  const canAfford = (cost) => gameState.fiat >= cost
  const totalHashRate = gameState.miningRigs.reduce((sum, rig) => sum + rig.hashRate, 0)

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Particules d'énergie */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className={`absolute w-2 h-2 rounded-full opacity-60 ${
              particle.auto ? 'bg-crypto-accent' : 'bg-crypto-primary'
            }`}
            style={{ left: `${particle.x}%` }}
            initial={{ y: particle.y, opacity: 0 }}
            animate={{ 
              y: -20, 
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{ 
              duration: particle.speed,
              ease: "easeOut"
            }}
            onAnimationComplete={() => {
              setParticles(prev => prev.filter(p => p.id !== particle.id))
            }}
          />
        ))}
      </div>

      {/* Particules de coins de clic */}
      <div className="absolute inset-0 pointer-events-none">
        {clickCoins.map(coin => (
          <motion.div
            key={coin.id}
            className={`absolute text-sm font-crypto ${
              coin.bonus ? 'text-crypto-accent text-lg' : 'text-crypto-primary'
            }`}
            style={{ left: `${coin.x}%`, top: `${coin.y}%` }}
            initial={{ opacity: 1, y: 0, scale: 1 }}
            animate={{ 
              opacity: 0, 
              y: -50, 
              scale: 1.5
            }}
            transition={{ duration: 1 }}
            onAnimationComplete={() => {
              setClickCoins(prev => prev.filter(c => c.id !== coin.id))
            }}
          >
            +{coin.value.toFixed(3)}
          </motion.div>
        ))}
      </div>

      {/* Achievement popup */}
      <AnimatePresence>
        {showAchievement && achievement && (
          <motion.div
            className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50"
            initial={{ opacity: 0, y: -50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.8 }}
            transition={{ duration: 0.5 }}
          >
            <div className="crypto-card bg-gradient-to-r from-crypto-accent to-yellow-500 text-white text-center">
              <Star className="w-8 h-8 mx-auto mb-2" />
              <h3 className="text-xl font-crypto mb-1">{achievement.title}</h3>
              <p className="text-sm mb-2">{achievement.description}</p>
              <p className="text-lg font-crypto">+{achievement.reward}€</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header du garage */}
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl md:text-6xl font-crypto text-crypto-primary mb-4 glow-text">
          🚗 GARAGE CRYPTO
        </h1>
        <p className="text-xl text-crypto-light/80 max-w-2xl mx-auto">
          Commencez votre empire crypto avec votre vieux PC dans ce garage abandonné
        </p>
        
        {/* Bouton des défis quotidiens */}
        <motion.button
          onClick={() => setShowChallenges(!showChallenges)}
          className="mt-6 crypto-button bg-crypto-accent hover:bg-crypto-accent/80"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Target className="w-5 h-5 mr-2" />
          {showChallenges ? 'Masquer les Défis' : '🎯 Défis Quotidiens'}
        </motion.button>
            </motion.div>
      
      {/* Défis quotidiens */}
      <AnimatePresence>
        {showChallenges && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden"
          >
            <DailyChallenges />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Stats principales */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="crypto-card text-center group hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-center mb-3">
            <Coins className="w-8 h-8 text-crypto-accent mr-2" />
            <span className="text-2xl font-crypto text-crypto-accent">
              {gameState.coins.toFixed(2)}
            </span>
          </div>
          <p className="text-crypto-light/70">Coins minés</p>
        </div>

        <div className="crypto-card text-center group hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-center mb-3">
            <TrendingUp className="w-8 h-8 text-crypto-primary mr-2" />
            <span className="text-2xl font-crypto text-crypto-primary">
              {totalHashRate.toFixed(2)}
            </span>
          </div>
          <p className="text-crypto-light/70">Hash Rate total</p>
        </div>

        <div className="crypto-card text-center group hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-center mb-3">
            <Zap className="w-8 h-8 text-crypto-secondary mr-2" />
            <span className="text-2xl font-crypto text-crypto-secondary">
              {gameState.energy}
            </span>
          </div>
          <p className="text-crypto-light/70">Énergie disponible</p>
        </div>
      </motion.div>

      {/* PC principal - ZONE DE CLIC INTERACTIVE */}
      <motion.div 
        className="crypto-card max-w-4xl mx-auto mb-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-3xl font-crypto text-crypto-primary mb-2">
            🖥️ VIEUX PC
          </h2>
          <p className="text-crypto-light/70">
            Cliquez pour miner des coins manuellement !
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-crypto-dark/40 rounded-lg">
              <span className="text-crypto-light">Hash Rate:</span>
              <span className="font-crypto text-crypto-primary">
                {totalHashRate.toFixed(2)} coins/min
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-crypto-dark/40 rounded-lg">
              <span className="text-crypto-light">Énergie:</span>
              <span className="font-crypto text-crypto-secondary">
                {gameState.energy} W
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-crypto-dark/40 rounded-lg">
              <span className="text-crypto-light">Multiplicateur:</span>
              <span className="font-crypto text-crypto-accent">
                x{clickMultiplier}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-crypto-dark/40 rounded-lg">
              <span className="text-crypto-light">Auto-Clicker:</span>
              <span className="font-crypto text-crypto-primary">
                Niveau {autoClickerLevel}
              </span>
            </div>
          </div>

          <div className="relative">
            <motion.div 
              className="mining-rig p-6 text-center cursor-pointer select-none"
              onClick={handleManualMining}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ 
                boxShadow: clickMultiplier > 1 ? '0 0 20px #FFD700' : '0 0 10px #00D4AA'
              }}
            >
              <div className="text-6xl mb-4">🖥️</div>
              <p className="text-sm text-crypto-light/70 mb-4">
                Cliquez pour miner ! (Multiplicateur: x{clickMultiplier})
              </p>
              <div className="space-y-2 text-sm">
                <div className="w-full bg-crypto-dark/40 rounded-full h-2">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-crypto-primary to-crypto-secondary rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(totalHashRate / 1.5) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
                <p className="text-sm text-crypto-light/70">
                  Progression vers le niveau suivant: {((totalHashRate / 1.5) * 100).toFixed(1)}%
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Upgrades spéciaux pour le gameplay */}
      <motion.div 
        className="max-w-4xl mx-auto mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <h3 className="text-2xl font-crypto text-crypto-accent text-center mb-6">
          ⚡ UPGRADES SPÉCIAUX
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {specialUpgrades.map((upgrade, index) => {
            const IconComponent = upgrade.icon
            const affordable = upgrade.canAfford()
            
            return (
              <motion.div
                key={upgrade.id}
                className={`crypto-card cursor-pointer group transition-all duration-300 ${
                  affordable 
                    ? 'hover:scale-105 hover:shadow-2xl' 
                    : 'opacity-50 cursor-not-allowed'
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                onClick={() => affordable && handleSpecialUpgrade(upgrade)}
                whileHover={affordable ? { scale: 1.05 } : {}}
                whileTap={affordable ? { scale: 0.95 } : {}}
              >
                <div className="text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${upgrade.color} flex items-center justify-center`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h4 className="font-crypto text-lg text-crypto-accent mb-2">
                    {upgrade.name}
                  </h4>
                  
                  <p className="text-sm text-crypto-light/70 mb-4">
                    {upgrade.description}
                  </p>
                  
                  <div className="mt-4">
                    <span className={`text-lg font-crypto ${
                      affordable ? 'text-crypto-accent' : 'text-crypto-danger'
                    }`}>
                      {upgrade.cost}€
                    </span>
                  </div>
                  
                  {affordable && (
                    <motion.button
                      className="crypto-button w-full mt-4"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Rocket className="w-4 h-4 mr-2 inline" />
                      Acheter
                    </motion.button>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Upgrades matérielles */}
      <motion.div 
        className="max-w-6xl mx-auto mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        <h3 className="text-2xl font-crypto text-crypto-primary text-center mb-6">
          🔧 UPGRADES MATÉRIELLES
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {upgrades.map((upgrade, index) => {
            const IconComponent = upgrade.icon
            const affordable = canAfford(upgrade.cost)
            
            return (
              <motion.div
                key={upgrade.id}
                className={`crypto-card cursor-pointer group transition-all duration-300 ${
                  affordable 
                    ? 'hover:scale-105 hover:shadow-2xl' 
                    : 'opacity-50 cursor-not-allowed'
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                onClick={() => affordable && handleUpgrade(upgrade)}
                whileHover={affordable ? { scale: 1.05 } : {}}
                whileTap={affordable ? { scale: 0.95 } : {}}
              >
                <div className="text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${upgrade.color} flex items-center justify-center`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h4 className="font-crypto text-lg text-crypto-primary mb-2">
                    {upgrade.name}
                  </h4>
                  
                  <p className="text-sm text-crypto-light/70 mb-4">
                    {upgrade.description}
                  </p>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-crypto-light/70">Hash Rate:</span>
                      <span className="text-crypto-primary">+{upgrade.hashRate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-crypto-light/70">Énergie:</span>
                      <span className="text-crypto-secondary">+{upgrade.energy}W</span>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <span className={`text-lg font-crypto ${
                      affordable ? 'text-crypto-accent' : 'text-crypto-danger'
                    }`}>
                      {upgrade.cost}€
                    </span>
                  </div>
                  
                  {affordable && (
                    <motion.button
                      onClick={() => {
                        if (gameState.fiat >= upgrade.cost) {
                          upgrade.effect()
                          gameState.updateGameState({ fiat: gameState.fiat - upgrade.cost })
                          // Bonus de coins pour l'achat d'upgrade
                          gameState.mineCoins(upgrade.cost * 0.1)
                        }
                      }}
                      className="crypto-button w-full mt-4"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Rocket className="w-4 h-4 mr-2 inline" />
                      Acheter ({upgrade.cost}€)
                    </motion.button>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

             {/* Échange Coins → FIAT */}
       <motion.div 
         className="crypto-card max-w-2xl mx-auto mb-8 text-center"
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.6, delay: 1 }}
       >
         <div className="flex items-center justify-center mb-4">
           <Coins className="w-8 h-8 text-crypto-accent mr-3" />
           <h3 className="text-2xl font-crypto text-crypto-accent">
             💱 ÉCHANGE COINS → FIAT
           </h3>
         </div>
         <p className="text-crypto-light/70 mb-4">
           Convertissez vos coins minés en argent réel !
         </p>
         
         <div className="space-y-4">
           <div className="flex items-center justify-between p-3 bg-crypto-dark/40 rounded-lg">
             <span className="text-crypto-light">Coins disponibles:</span>
             <span className="font-crypto text-crypto-accent">
               {gameState.coins.toFixed(2)}
             </span>
           </div>
           
           <div className="flex items-center justify-between p-3 bg-crypto-dark/40 rounded-lg">
             <span className="text-crypto-light">Taux de change:</span>
             <span className="font-crypto text-green-400">
               1 coin = 0.50€
             </span>
           </div>
           
           <div className="flex items-center space-x-2">
             <input
               type="number"
               min="0"
               max={gameState.coins}
               step="0.01"
               value={exchangeAmount}
               onChange={(e) => setExchangeAmount(parseFloat(e.target.value) || 0)}
               className="flex-1 p-2 bg-crypto-dark/60 border border-crypto-primary/30 rounded-lg text-crypto-light focus:outline-none focus:border-crypto-primary"
               placeholder="Montant à échanger"
             />
             <motion.button
               onClick={handleExchange}
               disabled={exchangeAmount <= 0 || exchangeAmount > gameState.coins}
               className="crypto-button px-6 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
               whileHover={exchangeAmount > 0 && exchangeAmount <= gameState.coins ? { scale: 1.05 } : {}}
               whileTap={exchangeAmount > 0 && exchangeAmount <= gameState.coins ? { scale: 0.95 } : {}}
             >
               Échanger
             </motion.button>
           </div>
           
           {exchangeAmount > 0 && (
             <div className="p-3 bg-crypto-dark/40 rounded-lg">
               <span className="text-crypto-light">Vous recevrez: </span>
               <span className="font-crypto text-green-400">
                 {(exchangeAmount * 0.5).toFixed(2)}€
               </span>
             </div>
           )}
         </div>
       </motion.div>

       {/* Mini-jeux pour s'occuper */}
       <motion.div 
         className="crypto-card max-w-4xl mx-auto mb-8"
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.6, delay: 1.1 }}
       >
         <div className="text-center mb-6">
           <div className="flex items-center justify-center mb-4">
             <Star className="w-8 h-8 text-crypto-accent mr-3" />
             <h3 className="text-2xl font-crypto text-crypto-accent">
               🎮 MINI-JEUX PENDANT LE MINING
             </h3>
           </div>
           <p className="text-crypto-light/70 mb-4">
             Passez le temps avec des mini-jeux pendant que vos coins se minent !
           </p>
         </div>
         
         <MiniGames />
       </motion.div>

       {/* Objectif suivant */}
       <motion.div 
         className="crypto-card max-w-2xl mx-auto mt-8 text-center"
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.6, delay: 1.2 }}
       >
        <div className="flex items-center justify-center mb-4">
          <Sparkles className="w-8 h-8 text-crypto-accent mr-3" />
          <h3 className="text-2xl font-crypto text-crypto-accent">
            OBJECTIF SUIVANT
          </h3>
        </div>
        <p className="text-crypto-light/70 mb-4">
          Atteignez un hash rate de <span className="text-crypto-primary font-crypto">0.8</span> pour débloquer la Ferme de Mining !
        </p>
        <div className="w-full bg-crypto-dark/40 rounded-full h-3">
          <motion.div 
            className="h-full bg-gradient-to-r from-crypto-accent to-crypto-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((totalHashRate / 0.8) * 100, 100)}%` }}
            transition={{ duration: 1, delay: 1.2 }}
          />
        </div>
        <p className="text-sm text-crypto-light/60 mt-2">
          {totalHashRate.toFixed(2)} / 0.8 ({((totalHashRate / 0.8) * 100).toFixed(1)}%)
        </p>
      </motion.div>
    </div>
  )
}

export default Garage
