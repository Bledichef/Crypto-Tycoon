import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Server, 
  Zap, 
  TrendingUp, 
  Coins,
  Building,
  Cpu,
  Plus,
  Minus,
  Trash2,
  Target
} from 'lucide-react'
import { useGameStore } from '../stores/gameStore.jsx'
import DailyChallenges from './DailyChallenges'
import MiniGames from './MiniGames'

const MiningFarm = ({ onUpgrade }) => {
  const gameState = useGameStore()
  const [showChallenges, setShowChallenges] = useState(false)
  const [showMiniGames, setShowMiniGames] = useState(false)
  
  const totalHashRate = gameState.calculateTotalHashRate()
  
  // Racks disponibles à acheter
  const availableRacks = [
    {
      id: 'basic-rack',
      name: 'Rack Basique',
      description: '4 slots pour serveurs, hash rate +0.5/min',
      cost: 2500,
      hashRate: 0.5,
      energyConsumption: 50,
      slots: 4
    },
    {
      id: 'advanced-rack',
      name: 'Rack Avancé',
      description: '8 slots haute performance, hash rate +1.2/min',
      cost: 8000,
      hashRate: 1.2,
      energyConsumption: 120,
      slots: 8
    },
    {
      id: 'premium-rack',
      name: 'Rack Premium',
      description: '16 slots ultra-rapides, hash rate +3.0/min',
      cost: 25000,
      hashRate: 3.0,
      energyConsumption: 300,
      slots: 16
    }
  ]
  
  // Types de serveurs disponibles
  const serverTypes = [
    {
      id: 'basic-server',
      name: 'Serveur Basique',
      description: 'Hash rate +0.1/min, énergie +10/min',
      cost: 500,
      hashRate: 0.1,
      energyConsumption: 10
    },
    {
      id: 'gaming-server',
      name: 'Serveur Gaming',
      description: 'Hash rate +0.3/min, énergie +25/min',
      cost: 1500,
      hashRate: 0.3,
      energyConsumption: 25
    },
    {
      id: 'workstation-server',
      name: 'Serveur Workstation',
      description: 'Hash rate +0.5/min, énergie +40/min',
      cost: 3000,
      hashRate: 0.5,
      energyConsumption: 40
    }
  ]
  
  // Acheter un rack
  const buyRack = (rack) => {
    if (gameState.fiat >= rack.cost) {
      const newRack = {
        ...rack,
        id: `rack-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        servers: [],
        isActive: true
      }
      
      gameState.addMiningRig(newRack)
      gameState.updateGameState({ fiat: gameState.fiat - rack.cost })
      
      // Vérifier si on peut passer au niveau suivant
      if (totalHashRate + rack.hashRate >= 5.0) {
        gameState.updateGameState({ empireLevel: 3 })
        onUpgrade()
      }
    } else {
      alert('❌ Pas assez de FIAT !')
    }
  }
  
  // Ajouter un serveur à un rack
  const addServer = (rackId, serverType) => {
    const rack = gameState.miningRigs.find(r => r.id === rackId)
    if (!rack) return
    
    const server = serverTypes.find(s => s.id === serverType)
    if (!server) return
    
    // S'assurer que rack.servers existe
    if (!rack.servers) {
      rack.servers = []
    }
    
    // Vérifier si le rack a des slots disponibles
    if (rack.servers.length >= (rack.slots || 0)) {
      alert('❌ Ce rack est plein !')
      return
    }
    
    // Vérifier si on a assez de FIAT
    if (gameState.fiat < server.cost) {
      alert('❌ Pas assez de FIAT !')
      return
    }
    
    // Ajouter le serveur
    const newServer = {
      ...server,
      id: `server-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      slots: 1,
      isActive: true
    }
    
    rack.servers.push(newServer)
    
    gameState.updateGameState({
      fiat: gameState.fiat - server.cost,
      miningRigs: [...gameState.miningRigs]
    })
  }
  
  // Supprimer un serveur
  const removeServer = (rackId, serverId) => {
    const rack = gameState.miningRigs.find(r => r.id === rackId)
    if (!rack) return
    
    // S'assurer que rack.servers existe
    if (!rack.servers) {
      rack.servers = []
      return
    }
    
    rack.servers = rack.servers.filter(s => s.id !== serverId)
    
    gameState.updateGameState({
      miningRigs: [...gameState.miningRigs]
    })
  }
  
  // Ajuster les slots d'un serveur
  const adjustServerSlots = (rackId, serverId, newSlots) => {
    const rack = gameState.miningRigs.find(r => r.id === rackId)
    if (!rack) return
    
    // S'assurer que rack.servers existe
    if (!rack.servers) {
      rack.servers = []
      return
    }
    
    const server = rack.servers.find(s => s.id === serverId)
    if (!server) return
    
    const oldSlots = server.slots || 1
    const slotsDifference = newSlots - oldSlots
    
    // Vérifier si on a assez de slots disponibles
    if (slotsDifference > 0) {
      const usedSlots = rack.servers.reduce((total, s) => total + (s.slots || 1), 0)
      const availableSlots = (rack.slots || 0) - usedSlots
      
      if (availableSlots < slotsDifference) {
        alert(`❌ Pas assez de slots disponibles ! (${availableSlots} libres)`)
        return
      }
    }
    
    // Calculer le coût si augmentation
    if (slotsDifference > 0) {
      const cost = (server.cost || 0) * slotsDifference
      
      if (gameState.fiat < cost) {
        alert(`❌ Pas assez de FIAT ! Coût: ${formatCurrency(cost)}`)
        return
      }
      
      gameState.updateGameState({ fiat: gameState.fiat - cost })
    }
    
    // Mettre à jour le serveur
    server.slots = newSlots
    
    gameState.updateGameState({
      miningRigs: [...gameState.miningRigs]
    })
  }
  
  // Calculer le hash rate total d'un rack
  const getRackHashRate = (rack) => {
    const rackHashRate = rack.hashRate || 0
    const serversHashRate = (rack.servers || []).reduce((total, server) => {
      const serverHashRate = server.hashRate || 0
      const serverSlots = server.slots || 1
      return total + (serverHashRate * serverSlots)
    }, 0)
    return rackHashRate + serversHashRate
  }
  
  // Calculer l'énergie totale d'un rack
  const getRackEnergy = (rack) => {
    const rackEnergy = rack.energyConsumption || 0
    const serversEnergy = (rack.servers || []).reduce((total, server) => {
      const serverEnergy = server.energyConsumption || 0
      const serverSlots = server.slots || 1
      return total + (serverEnergy * serverSlots)
    }, 0)
    return rackEnergy + serversEnergy
  }
  
  // Calculer les slots utilisés d'un rack
  const getRackUsedSlots = (rack) => {
    return (rack.servers || []).reduce((total, server) => {
      const serverSlots = server.slots || 1
      return total + serverSlots
    }, 0)
  }
  
  // Échanger des coins contre du FIAT
  const exchangeCoins = () => {
    const exchangeAmount = prompt('Combien de coins veux-tu échanger ?')
    const amount = parseFloat(exchangeAmount)
    
    if (amount > 0 && amount <= gameState.coins) {
      const fiatReceived = amount * 0.5 // 1 coin = 0.50€
      
      gameState.updateGameState({
        coins: gameState.coins - amount,
        fiat: gameState.fiat + fiatReceived
      })
      
      alert(`✅ ${amount} coins échangés contre ${fiatReceived.toFixed(2)}€`)
    }
  }
  
  const formatNumber = (num) => {
    if (num >= 1e9) return (num / 1e9).toFixed(3) + 'B'
    if (num >= 1e6) return (num / 1e6).toFixed(3) + 'M'
    if (num >= 1e3) return (num / 1e3).toFixed(3) + 'K'
    return num.toFixed(3)
  }
  
  const formatCurrency = (num) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(num)
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Titre et activités */}
      <div className="text-center">
        <h1 className="text-4xl font-crypto text-crypto-primary mb-4">
          🏭 Ta Ferme de Mining
        </h1>
        <p className="text-xl text-crypto-light/80 max-w-2xl mx-auto">
          Construis ta ferme de mining ! Achète des racks et installe des serveurs pour augmenter ton hash rate.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center">
          <motion.button
            onClick={() => setShowChallenges(!showChallenges)}
            className="crypto-button bg-crypto-accent hover:bg-crypto-accent/80"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Target className="w-5 h-5 mr-2" />
            {showChallenges ? 'Masquer les Défis' : '🎯 Défis Quotidiens'}
          </motion.button>
          
          <motion.button
            onClick={() => setShowMiniGames(!showMiniGames)}
            className="crypto-button bg-crypto-primary hover:bg-crypto-primary/80"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Target className="w-5 h-5 mr-2" />
            {showMiniGames ? 'Masquer les Jeux' : '🎮 Mini-Jeux'}
          </motion.button>
          
          <motion.button
            onClick={exchangeCoins}
            className="crypto-button bg-crypto-success hover:bg-crypto-success/80"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Coins className="w-5 h-5 mr-2" />
            💱 Échanger Coins → FIAT
          </motion.button>
        </div>
      </div>
      
      {/* Défis quotidiens */}
      {showChallenges && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="overflow-hidden"
        >
          <DailyChallenges />
        </motion.div>
      )}
      
      {/* Mini-jeux */}
      {showMiniGames && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="overflow-hidden"
        >
          <MiniGames />
        </motion.div>
      )}
      
      {/* Stats principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="crypto-card text-center"
        >
          <Coins className="w-12 h-12 text-crypto-accent mx-auto mb-3" />
          <h3 className="text-xl font-semibold mb-2">Coins</h3>
          <p className="text-3xl font-crypto text-crypto-accent">
            {formatNumber(gameState.coins)}
          </p>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="crypto-card text-center"
        >
          <TrendingUp className="w-12 h-12 text-crypto-primary mx-auto mb-3" />
          <h3 className="text-xl font-semibold mb-2">Hash Rate Total</h3>
          <p className="text-3xl font-crypto text-crypto-primary">
            {formatNumber(totalHashRate)}/min
          </p>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="crypto-card text-center"
        >
          <Zap className="w-12 h-12 text-crypto-warning mx-auto mb-3" />
          <h3 className="text-xl font-semibold mb-2">Énergie</h3>
          <p className="text-3xl font-crypto text-crypto-warning">
            {formatNumber(gameState.energy)}
          </p>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="crypto-card text-center"
        >
          <Server className="w-12 h-12 text-crypto-secondary mx-auto mb-3" />
          <h3 className="text-xl font-semibold mb-2">Racks</h3>
          <p className="text-3xl font-crypto text-crypto-secondary">
            {gameState.miningRigs.filter(r => r.slots).length}
          </p>
        </motion.div>
      </div>
      
      {/* Racks existants */}
      <div className="crypto-card">
        <h2 className="text-2xl font-semibold mb-6 flex items-center">
          <Building className="w-6 h-6 mr-3 text-crypto-primary" />
          Tes Racks de Mining
        </h2>
        
        {gameState.miningRigs.filter(r => r.slots).length === 0 ? (
          <div className="text-center py-12 text-crypto-light/60">
            <Server className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg">Aucun rack de mining construit</p>
            <p className="text-sm">Achète ton premier rack pour commencer !</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gameState.miningRigs.filter(r => r.slots).map((rack) => (
              <motion.div
                key={rack.id}
                whileHover={{ scale: 1.02 }}
                className="mining-rig border-2 border-crypto-primary/20"
              >
                {/* En-tête du rack */}
                <div className="flex items-center justify-between mb-4 p-4 bg-crypto-primary/10 rounded-t-lg">
                  <div>
                    <h3 className="font-semibold text-crypto-primary text-lg">{rack.name}</h3>
                    <p className="text-sm text-crypto-light/60">
                      {getRackUsedSlots(rack)}/{rack.slots} slots utilisés
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-crypto text-crypto-accent">
                      {formatNumber(getRackHashRate(rack))}/min
                    </div>
                    <div className="text-sm text-crypto-light/60">Hash Rate</div>
                  </div>
                </div>
                
                {/* Barre de progression des slots */}
                <div className="px-4 mb-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span>Slots utilisés</span>
                    <span>{getRackUsedSlots(rack)}/{rack.slots}</span>
                  </div>
                  <div className="w-full bg-crypto-dark/40 rounded-full h-2">
                    <div 
                      className="bg-crypto-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(getRackUsedSlots(rack) / rack.slots) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                {/* Serveurs installés */}
                <div className="px-4 mb-4 space-y-2">
                  {(!rack.servers || rack.servers.length === 0) ? (
                    <div className="text-center py-4 text-crypto-light/40">
                      <Cpu className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Aucun serveur</p>
                    </div>
                  ) : (
                    rack.servers.map((server) => (
                      <div key={server.id} className="flex items-center justify-between p-2 bg-crypto-dark/40 rounded">
                        <div className="flex-1">
                          <div className="font-semibold text-crypto-light text-sm">{server.name}</div>
                          <div className="text-xs text-crypto-light/60">
                            {formatNumber((server.hashRate || 0) * (server.slots || 1))}/min | {server.slots || 1} slots
                          </div>
                        </div>
                        
                        {/* Contrôle des slots */}
                        <div className="flex items-center space-x-1 ml-2">
                          <motion.button
                            onClick={() => adjustServerSlots(rack.id, server.id, Math.max(1, (server.slots || 1) - 1))}
                            className="w-6 h-6 rounded bg-crypto-dark/60 hover:bg-crypto-dark/80 text-crypto-light flex items-center justify-center text-xs"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Minus className="w-3 h-3" />
                          </motion.button>
                          
                          <span className="text-xs text-crypto-primary font-semibold min-w-[2rem] text-center">
                            {server.slots || 1}
                          </span>
                          
                          <motion.button
                            onClick={() => adjustServerSlots(rack.id, server.id, (server.slots || 1) + 1)}
                            className="w-6 h-6 rounded bg-crypto-accent/20 hover:bg-crypto-accent/30 text-crypto-accent flex items-center justify-center text-xs"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Plus className="w-3 h-3" />
                          </motion.button>
                          
                          <motion.button
                            onClick={() => removeServer(rack.id, server.id)}
                            className="w-6 h-6 rounded bg-red-500/20 hover:bg-red-500/30 text-red-400 flex items-center justify-center text-xs ml-1"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Trash2 className="w-3 h-3" />
                          </motion.button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                
                {/* Ajouter un serveur */}
                {getRackUsedSlots(rack) < (rack.slots || 0) && (
                  <div className="px-4 pb-4">
                    <div className="text-sm text-crypto-light/70 mb-2">Ajouter un serveur :</div>
                    <div className="grid grid-cols-1 gap-2">
                      {serverTypes.map((serverType) => {
                        const canAfford = gameState.fiat >= serverType.cost
                        
                        return (
                          <motion.button
                            key={serverType.id}
                            onClick={() => addServer(rack.id, serverType.id)}
                            disabled={!canAfford}
                            className={`p-2 rounded text-sm transition-all duration-300 ${
                              canAfford
                                ? 'bg-crypto-accent/20 hover:bg-crypto-accent/30 text-crypto-accent border border-crypto-accent/30'
                                : 'bg-crypto-dark/60 text-crypto-dark/40 cursor-not-allowed'
                            }`}
                            whileHover={canAfford ? { scale: 1.02 } : {}}
                            whileTap={canAfford ? { scale: 0.98 } : {}}
                          >
                            <div className="flex items-center justify-between">
                              <span>{serverType.name}</span>
                              <span className="text-xs">{formatCurrency(serverType.cost)}</span>
                            </div>
                          </motion.button>
                        )
                      })}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
      
      {/* Acheter de nouveaux racks */}
      <div className="crypto-card">
        <h2 className="text-2xl font-semibold mb-6 flex items-center">
          <Plus className="w-6 h-6 mr-3 text-crypto-primary" />
          Acheter des Racks
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {availableRacks.map((rack) => {
            const canAfford = gameState.fiat >= rack.cost
            
            return (
              <motion.div
                key={rack.id}
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                  canAfford
                    ? 'border-crypto-primary/40 bg-crypto-dark/40 hover:border-crypto-primary/60'
                    : 'border-crypto-dark/40 bg-crypto-dark/20'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-crypto-primary">{rack.name}</h3>
                  <span className="text-crypto-accent font-semibold">
                    {formatCurrency(rack.cost)}
                  </span>
                </div>
                
                <p className="text-crypto-light/70 text-sm mb-4">
                  {rack.description}
                </p>
                
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span>Hash Rate:</span>
                    <span className="text-crypto-accent">+{rack.hashRate}/min</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Énergie:</span>
                    <span className="text-crypto-warning">+{rack.energyConsumption}/min</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Slots:</span>
                    <span className="text-crypto-primary">{rack.slots}</span>
                  </div>
                </div>
                
                <motion.button
                  whileHover={canAfford ? { scale: 1.05 } : {}}
                  whileTap={canAfford ? { scale: 0.95 } : {}}
                  onClick={() => buyRack(rack)}
                  disabled={!canAfford}
                  className={`
                    w-full py-2 px-4 rounded-lg font-semibold transition-all duration-300
                    ${canAfford
                      ? 'bg-crypto-primary text-white hover:bg-crypto-primary/80'
                      : 'bg-crypto-dark/60 text-crypto-dark/40 cursor-not-allowed'
                    }
                  `}
                >
                  {canAfford ? 'Acheter le Rack' : 'Fonds insuffisants'}
                </motion.button>
              </motion.div>
            )
          })}
        </div>
      </div>
      
      {/* Prochain objectif */}
      <div className="crypto-card text-center">
        <h2 className="text-2xl font-semibold mb-4 text-crypto-secondary">
          🎯 Prochain Objectif
        </h2>
        <p className="text-lg text-crypto-light/80 mb-4">
          Atteins un hash rate de <span className="text-crypto-accent font-crypto">5.0 coins/minute</span> 
          pour débloquer ton exchange crypto !
        </p>
        
        <div className="w-full bg-crypto-dark/40 rounded-full h-4 mb-4">
          <div 
            className="progress-fill h-full rounded-full"
            style={{ 
              width: `${Math.min((totalHashRate / 5.0) * 100, 100)}%` 
            }}
          ></div>
        </div>
        
        <p className="text-sm text-crypto-light/60">
          Progression: {formatNumber(totalHashRate)} / 5.0 coins/minute
        </p>
      </div>
    </motion.div>
  )
}

export default MiningFarm
