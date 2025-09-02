import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// État initial du jeu
const initialState = {
  // Ressources de base
  coins: 0,
  fiat: 1000,
  energy: 100,
  influence: 0,
  
  // Niveau de l'empire
  empireLevel: 1,
  
  // Mining
  miningRigs: [
    {
      id: 1,
      name: 'Vieux PC',
      hashRate: 0.01,
      cost: 0,
      energyConsumption: 10,
      isActive: true,
      level: 1
    }
  ],
  
  // Cryptos détenues
  cryptos: [
    {
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'BTC',
      amount: 0,
      price: 45000,
      volatility: 0.15,
      isStable: false
    },
    {
      id: 'ethereum',
      name: 'Ethereum',
      symbol: 'ETH',
      amount: 0,
      price: 2800,
      volatility: 0.12,
      isStable: false
    }
  ],
  
  // Infrastructure
  powerPlants: [],
  dataCenters: [],
  offices: [],
  
  // Employés
  employees: [],
  
  // Statistiques
  totalMined: 0,
  totalEarned: 0,
  playTime: 0,
  lastSave: Date.now(),
  
  // Événements
  currentEvents: [],
  marketCrash: false,
  bullRun: false,
  
  // Prestige
  prestigeLevel: 0,
  permanentHashBonus: 1,
  
  // Fonctionnalités débloquées
  tradingAdvancedUnlocked: false,
  
  // UI
  isLoading: false,
  notifications: [],
  
  // Achievements et événements
  achievements: [],
  lastEventTime: Date.now(),
  eventCooldown: 30000,
  clickCount: 0,
  totalClicks: 0,
  
  // Défis quotidiens
  dailyChallenges: [],
  lastChallengeReset: Date.now(),
  completedChallenges: [],
  challengeStreak: 0,
  
  // Mini-jeux
  activeBoosts: [],
  miniGameCooldowns: {
    cryptoClicker: 0,
    memoryGame: 0,
    speedMining: 0
  },
  miniGameStats: {
    cryptoClicker: { highScore: 0, totalGames: 0, totalRewards: 0 },
    memoryGame: { highScore: 0, totalGames: 0, totalRewards: 0 },
    speedMining: { highScore: 0, totalGames: 0, totalRewards: 0 }
  },
  
     // Marché crypto dynamique
   marketData: {
     lastUpdate: Date.now(),
     priceUpdateInterval: 60000, // 1 minute (plus stable)
     marketTrend: 'neutral', // 'bull', 'bear', 'neutral'
     volumeMultiplier: 1.0,
     panicLevel: 0, // 0-100, déclenche des chutes en cascade
     consecutiveDrops: 0 // Compteur de chutes consécutives
   }
}

// Actions du jeu
const gameActions = (set, get) => ({
  // Actions de base
  updateGameState: (updates) => {
    set((state) => ({ ...state, ...updates }))
  },
  
  // Mining
  mineCoins: (amount) => {
    set((state) => ({
      coins: state.coins + amount,
      totalMined: state.totalMined + amount,
      clickCount: state.clickCount + 1,
      totalClicks: state.totalClicks + 1
    }))
  },
  
  addMiningRig: (rig) => {
    set((state) => ({
      miningRigs: [...state.miningRigs, rig],
      fiat: state.fiat - rig.cost
    }))
  },
  
  upgradeMiningRig: (rigId, upgrade) => {
    set((state) => ({
      miningRigs: state.miningRigs.map(rig => 
        rig.id === rigId 
          ? { ...rig, ...upgrade }
          : rig
      )
    }))
  },
  
  // Trading
  buyCrypto: (cryptoId, amount, cost) => {
    set((state) => {
      const crypto = state.cryptos.find(c => c.id === cryptoId)
      
      if (state.fiat >= cost) {
        const newAmount = crypto.amount + amount
        console.log(`Achat ${cryptoId}: +${amount} (nouveau total: ${newAmount})`)
        console.log(`💰 FIAT avant: ${state.fiat}€, après: ${state.fiat - cost}€`)
        
        return {
          ...state, // Garder tout l'état existant
          fiat: state.fiat - cost,
          cryptos: state.cryptos.map(c => 
            c.id === cryptoId 
              ? { ...c, amount: newAmount }
              : c
          )
        }
      }
      return state
    })
  },
  
  sellCrypto: (cryptoId, amount, revenue) => {
    set((state) => {
      const crypto = state.cryptos.find(c => c.id === cryptoId)
      
      if (crypto && crypto.amount >= amount) {
        const newAmount = crypto.amount - amount
        console.log(`Vente ${cryptoId}: -${amount} (nouveau total: ${newAmount})`)
        console.log(`💰 FIAT avant: ${state.fiat}€, après: ${state.fiat + revenue}€`)
        
        return {
          ...state, // Garder tout l'état existant
          fiat: state.fiat + revenue,
          cryptos: state.cryptos.map(c => 
            c.id === cryptoId 
              ? { ...c, amount: newAmount }
              : c
          )
        }
      }
      return state
    })
  },
  
  // Infrastructure
  buildPowerPlant: (plant) => {
    set((state) => ({
      powerPlants: [...state.powerPlants, plant],
      fiat: state.fiat - plant.cost
    }))
  },
  
  buildDataCenter: (center) => {
    set((state) => ({
      dataCenters: [...state.dataCenters, center],
      fiat: state.fiat - center.cost
    }))
  },
  
  // Employés
  hireEmployee: (employee) => {
    set((state) => ({
      employees: [...state.employees, employee],
      fiat: state.fiat - employee.hiringCost
    }))
  },
  
  // Événements
  triggerEvent: (event) => {
    set((state) => ({
      currentEvents: [...state.currentEvents, event]
    }))
  },

  // Nouveau système d'événements aléatoires
  triggerRandomEvent: () => {
    const events = [
      {
        id: 'market_crash',
        name: '💥 Crash du Marché',
        description: 'Les prix des cryptos chutent de 30% !',
        effect: (state) => ({
          cryptos: state.cryptos.map(crypto => ({
            ...crypto,
            price: crypto.price * 0.7
          }))
        }),
        duration: 30000,
        color: 'danger'
      },
      {
        id: 'bull_run',
        name: '🚀 Bull Run',
        description: 'Les prix des cryptos montent de 50% !',
        effect: (state) => ({
          cryptos: state.cryptos.map(crypto => ({
            ...crypto,
            price: crypto.price * 1.5
          }))
        }),
        duration: 30000,
        color: 'success'
      },
      {
        id: 'energy_surge',
        name: '⚡ Surge d\'Énergie',
        description: 'Votre énergie est doublée pendant 1 minute !',
        effect: (state) => ({ energy: state.energy * 2 }),
        duration: 60000,
        color: 'warning'
      },
      {
        id: 'hack_attempt',
        name: '🕵️ Tentative de Hack',
        description: 'Un hacker tente de voler vos coins !',
        effect: (state) => ({
          coins: Math.max(0, state.coins * 0.9)
        }),
        duration: 0,
        color: 'danger'
      },
      {
        id: 'lucky_mining',
        name: '🍀 Mining Chanceux',
        description: 'Vous trouvez un bloc rare ! +100 coins !',
        effect: (state) => ({
          coins: state.coins + 100
        }),
        duration: 0,
        color: 'success'
      }
    ]

    const randomEvent = events[Math.floor(Math.random() * events.length)]
    const state = get()
    
    // Appliquer l'effet de l'événement
    const updates = randomEvent.effect(state)
    
    // Ajouter l'événement à la liste et appliquer les mises à jour
    set((state) => ({
      ...state,
      ...updates,
      currentEvents: [...state.currentEvents, {
        ...randomEvent,
        startTime: Date.now(),
        endTime: randomEvent.duration > 0 ? Date.now() + randomEvent.duration : null
      }]
    }))

    return randomEvent
  },

  // Gestion des achievements
  unlockAchievement: (achievementId) => {
    const state = get()
    if (!state.achievements.includes(achievementId)) {
      set((state) => ({
        achievements: [...state.achievements, achievementId]
      }))
      return true
    }
    return false
  },

  // Vérifier et débloquer les achievements
  checkAchievements: () => {
    const state = get()
    const achievements = [
      {
        id: 'first_coin',
        condition: () => state.coins >= 1,
        title: 'Premier Coin!',
        description: 'Vous avez miné votre premier coin!',
        reward: 10
      },
      {
        id: 'click_master',
        condition: () => state.coins >= 10,
        title: 'Maître du Clic!',
        description: '10 coins minés!',
        reward: 50
      },
      {
        id: 'speed_demon',
        condition: () => state.clickCount >= 100,
        title: 'Démon de la Vitesse!',
        description: '100 clics effectués!',
        reward: 100
      },
      {
        id: 'rich_miner',
        condition: () => state.fiat >= 5000,
        title: 'Mineur Riche!',
        description: '5000€ accumulés!',
        reward: 200
      },
      {
        id: 'empire_builder',
        condition: () => state.empireLevel >= 2,
        title: 'Constructeur d\'Empire!',
        description: 'Ferme de mining débloquée!',
        reward: 500
      }
    ]

    achievements.forEach(achievement => {
      if (achievement.condition() && !state.achievements.includes(achievement.id)) {
        // Débloquer l'achievement
        set((state) => ({
          achievements: [...state.achievements, achievement.id],
          fiat: state.fiat + achievement.reward
        }))
      }
    })
  },
  
  // Défis quotidiens
  generateDailyChallenges: () => {
    const challenges = [
      {
        id: 'mine_coins',
        title: '⛏️ Mineur Assidu',
        description: 'Mine {target} coins aujourd\'hui',
        target: 100,
        progress: 0,
        reward: { fiat: 200, coins: 50 },
        type: 'mining'
      },
      {
        id: 'buy_racks',
        title: '🏗️ Constructeur',
        description: 'Achète {target} racks de mining',
        target: 2,
        progress: 0,
        reward: { fiat: 300, coins: 100 },
        type: 'construction'
      },
      {
        id: 'exchange_coins',
        title: '💱 Trader',
        description: 'Échange {target} coins contre du FIAT',
        target: 50,
        progress: 0,
        reward: { fiat: 150, coins: 25 },
        type: 'trading'
      },
      {
        id: 'click_bonus',
        title: '⚡ Clic Rapide',
        description: 'Clique {target} fois sur le PC',
        target: 50,
        progress: 0,
        reward: { fiat: 100, coins: 30 },
        type: 'clicking'
      },
      {
        id: 'energy_management',
        title: '⚡ Gestionnaire d\'Énergie',
        description: 'Maintiens ton énergie au-dessus de {target}',
        target: 80,
        progress: 0,
        reward: { fiat: 250, coins: 75 },
        type: 'energy'
      }
    ]
    
    // Sélectionner 3 défis aléatoires
    const shuffled = challenges.sort(() => 0.5 - Math.random())
    const selectedChallenges = shuffled.slice(0, 3)
    
    set((state) => ({
      dailyChallenges: selectedChallenges,
      lastChallengeReset: Date.now()
    }))
  },
  
  updateChallengeProgress: (challengeId, progress) => {
    set((state) => ({
      dailyChallenges: state.dailyChallenges.map(challenge => 
        challenge.id === challengeId 
          ? { ...challenge, progress: Math.min(progress, challenge.target) }
          : challenge
      )
    }))
  },
  
  completeChallenge: (challengeId) => {
    const state = get()
    const challenge = state.dailyChallenges.find(c => c.id === challengeId)
    
    if (challenge && challenge.progress >= challenge.target) {
      // Donner les récompenses
      set((state) => ({
        fiat: state.fiat + challenge.reward.fiat,
        coins: state.coins + challenge.reward.coins,
        completedChallenges: [...state.completedChallenges, challengeId],
        challengeStreak: state.challengeStreak + 1
      }))
      
      return true
    }
    return false
  },
  
  checkDailyReset: () => {
    const state = get()
    const now = Date.now()
    const oneDay = 24 * 60 * 60 * 1000
    
    if (now - state.lastChallengeReset >= oneDay) {
      set((state) => ({
        dailyChallenges: [],
        completedChallenges: [],
        lastChallengeReset: now
      }))
      
      // Générer de nouveaux défis
      get().generateDailyChallenges()
    }
  },
  
  // Mini-jeux
  addBoost: (boost) => {
    set((state) => ({
      activeBoosts: [...state.activeBoosts, {
        ...boost,
        id: Date.now(),
        startTime: Date.now(),
        endTime: Date.now() + boost.duration
      }]
    }))
  },
  
  removeExpiredBoosts: () => {
    const now = Date.now()
    set((state) => ({
      activeBoosts: state.activeBoosts.filter(boost => boost.endTime > now)
    }))
  },
  
  getActiveBoostMultiplier: (type) => {
    const state = get()
    const now = Date.now()
    const activeBoost = state.activeBoosts.find(boost => 
      boost.type === type && boost.endTime > now
    )
    return activeBoost ? activeBoost.multiplier : 1
  },
  
  updateMiniGameStats: (gameType, score, reward) => {
    set((state) => ({
      miniGameStats: {
        ...state.miniGameStats,
        [gameType]: {
          ...state.miniGameStats[gameType],
          highScore: Math.max(state.miniGameStats[gameType].highScore, score),
          totalGames: state.miniGameStats[gameType].totalGames + 1,
          totalRewards: state.miniGameStats[gameType].totalRewards + reward
        }
      }
    }))
  },
  
  setMiniGameCooldown: (gameType, cooldown) => {
    set((state) => ({
      miniGameCooldowns: {
        ...state.miniGameCooldowns,
        [gameType]: cooldown
      }
    }))
  },
  
  // Marché crypto dynamique
  updateCryptoPrices: () => {
    console.log('📊 updateCryptoPrices appelé !')
    set((state) => {
      const now = Date.now()
      console.log(`⏰ Dernière mise à jour: ${now - state.marketData.lastUpdate}ms, interval: ${state.marketData.priceUpdateInterval}ms`)
      if (now - state.marketData.lastUpdate < state.marketData.priceUpdateInterval) {
        console.log('⏳ Trop tôt pour mettre à jour les prix')
        return state
      }
      
      // Déterminer la tendance du marché
      let newTrend = state.marketData.marketTrend
      const trendChange = Math.random()
      
      if (trendChange < 0.15) { // 15% chance de changement de tendance
        newTrend = ['bull', 'bear', 'neutral'][Math.floor(Math.random() * 3)]
      }
      
                     // Calculer le multiplicateur de prix basé sur la tendance
        let priceMultiplier = 1.0
        const baseVolatility = 0.005 // 0.5% de volatilité de base (très faible)
        
        switch (newTrend) {
          case 'bull':
            // Bull market: +0.25% à +0.5%
            priceMultiplier = 1 + (baseVolatility * (0.5 + Math.random() * 0.5))
            break
          case 'bear':
            // Bear market: -0.25% à -0.5% (chutes très modérées)
            priceMultiplier = 1 - (baseVolatility * (0.5 + Math.random() * 0.5))
            break
          default:
            // Marché neutre: -0.125% à +0.125%
            priceMultiplier = 1 + (baseVolatility * (Math.random() - 0.5) * 0.25)
        }
      
                     // Appliquer l'effet de volume (plus de trades = plus de volatilité)
        const totalVolume = state.cryptos.reduce((sum, crypto) => sum + crypto.amount, 0)
        const volumeEffect = Math.min(1.1, 1 + (totalVolume * 0.001)) // Effet volume très faible
      
      // Calculer le niveau de panique basé sur les chutes consécutives
      let panicLevel = state.marketData.panicLevel
      let consecutiveDrops = state.marketData.consecutiveDrops
      
             if (newTrend === 'bear') {
         consecutiveDrops += 1
         panicLevel = Math.min(100, panicLevel + (consecutiveDrops * 2)) // Panique plus lente
       } else {
         consecutiveDrops = Math.max(0, consecutiveDrops - 1)
         panicLevel = Math.max(0, panicLevel - 3) // Récupération plus rapide
       }
       
               // Effet de panique : plus de panique = plus de chutes (mais modéré)
        const panicMultiplier = 1 + (panicLevel / 100) * 0.05 // Effet panique très faible
      
             // Mettre à jour les prix des cryptos
       console.log('💰 Prix avant mise à jour:', state.cryptos.map(c => `${c.symbol}: ${c.price}€`))
       
               const updatedCryptos = state.cryptos.map(crypto => {
          const baseChange = priceMultiplier * volumeEffect * panicMultiplier
          const randomFactor = 1 + (Math.random() - 0.5) * 0.005 // ±0.25% aléatoire
         
         let newPrice = crypto.price * baseChange * randomFactor
         
                   // Si panique élevée, permettre des chutes plus extrêmes mais pas à zéro
          const minMultiplier = panicLevel > 50 ? 0.9 : 0.95 // Limite minimale très élevée
          newPrice = Math.max(crypto.price * minMultiplier, Math.min(crypto.price * 1.1, newPrice))
         
         console.log(`📈 ${crypto.symbol}: ${crypto.price}€ → ${newPrice.toFixed(2)}€ (multiplicateur: ${baseChange.toFixed(3)})`)
         
         return {
           ...crypto,
           price: Math.round(newPrice * 100) / 100 // Arrondir à 2 décimales
         }
       })
      
             console.log(`Marché ${newTrend}: Prix mis à jour (multiplicateur: ${priceMultiplier.toFixed(3)}, volume: ${volumeEffect.toFixed(2)}x)`)
       console.log('💰 Prix après mise à jour:', updatedCryptos.map(c => `${c.symbol}: ${c.price}€`))
       
       return {
         cryptos: updatedCryptos,
         marketData: {
           ...state.marketData,
           lastUpdate: now,
           marketTrend: newTrend,
           volumeMultiplier: volumeEffect,
           panicLevel: panicLevel,
           consecutiveDrops: consecutiveDrops
         }
       }
    })
  },
  
  // Déclencher des événements de marché
  triggerMarketEvent: () => {
    const events = [
      {
        id: 'pump',
        name: '🚀 Pump Soudain',
        description: 'Les prix montent légèrement !',
        effect: (cryptos) => cryptos.map(c => ({ ...c, price: c.price * (1.05 + Math.random() * 0.05) }))
      },
      {
        id: 'dump',
        name: '📉 Dump Soudain',
        description: 'Les prix baissent légèrement !',
        effect: (cryptos) => cryptos.map(c => ({ ...c, price: c.price * (0.95 + Math.random() * 0.05) }))
      },
      {
        id: 'flash_crash',
        name: '💥 Flash Crash',
        description: 'Chute modérée des prix !',
        effect: (cryptos) => cryptos.map(c => ({ ...c, price: c.price * (0.9 + Math.random() * 0.1) }))
      },
      {
        id: 'consolidation',
        name: '📊 Consolidation',
        description: 'Les prix se stabilisent',
        effect: (cryptos) => cryptos.map(c => ({ ...c, price: c.price * (0.98 + Math.random() * 0.04) }))
      },
      {
        id: 'volatility_spike',
        name: '⚡ Pic de Volatilité',
        description: 'Marché légèrement volatile !',
        effect: (cryptos) => cryptos.map(c => {
          const direction = Math.random() > 0.5 ? 1 : -1
          const intensity = 0.1 + Math.random() * 0.1
          return { ...c, price: c.price * (1 + direction * intensity) }
        })
      }
    ]
    
    const event = events[Math.floor(Math.random() * events.length)]
    
    set((state) => {
      const updatedCryptos = event.effect(state.cryptos)
      console.log(`Événement de marché: ${event.name}`)
      
      return {
        cryptos: updatedCryptos,
        currentEvents: [...state.currentEvents, {
          ...event,
          startTime: Date.now(),
          endTime: Date.now() + 60000 // 1 minute
        }]
      }
    })
  },
  
  // Prestige
  prestige: () => {
    const state = get()
    const newPrestigeLevel = state.prestigeLevel + 1
    const newHashBonus = state.permanentHashBonus * 1.5
    
    set({
      ...initialState,
      prestigeLevel: newPrestigeLevel,
      permanentHashBonus: newHashBonus,
      empireLevel: 1
    })
  },
  
  // Utilitaires
  calculateTotalHashRate: () => {
    const state = get()
    const baseHashRate = state.miningRigs.reduce((total, rig) => {
      let rigHashRate = 0
      
      // Hash rate du rack lui-même
      if (rig.isActive) {
        rigHashRate += rig.hashRate || 0
        
        // Hash rate des serveurs installés dans le rack
        if (rig.servers && Array.isArray(rig.servers)) {
          rigHashRate += rig.servers.reduce((serverTotal, server) => {
            return serverTotal + (server.hashRate || 0)
          }, 0)
        }
      }
      
      return total + rigHashRate
    }, 0)
    
    return baseHashRate * state.permanentHashBonus
  },
  
  calculateTotalValue: () => {
    const state = get()
    const cryptoValue = state.cryptos.reduce((total, crypto) => {
      return total + (crypto.amount * crypto.price)
    }, 0)
    
    const totalValue = state.fiat + cryptoValue
    
    // Vérifier si la valeur est déraisonnable
    if (cryptoValue > 1e12) { // Plus de 1 trillion
      console.log('🚨 VALEUR CRYPTO DÉRAISONNABLE DÉTECTÉE !')
      console.log('🚨 Réinitialisation des cryptos...')
      
      // Réinitialiser les cryptos
      set((state) => ({
        ...state,
        cryptos: state.cryptos.map(crypto => ({
          ...crypto,
          amount: 0
        }))
      }))
      
      return state.fiat // Retourner seulement le FIAT
    }
    
    // Log supprimé pour éviter le spam
    return totalValue
  },
  
  // Vérifier et effectuer le level up
  checkLevelUp: () => {
    const state = get()
    const totalValue = state.calculateTotalValue()
    
    if (state.empireLevel === 1 && totalValue >= 10000) {
      set((state) => ({
        empireLevel: 2,
        fiat: state.fiat + 5000 // Bonus de level up
      }))
      return true
    } else if (state.empireLevel === 2 && totalValue >= 50000) {
      set((state) => ({
        empireLevel: 3,
        fiat: state.fiat + 10000 // Bonus de level up
      }))
      return true
    } else if (state.empireLevel === 3 && totalValue >= 200000) {
      set((state) => ({
        empireLevel: 4,
        fiat: state.fiat + 25000 // Bonus de level up
      }))
      return true
    }
    
    return false
  },
  
  // Sauvegarde/Chargement
  saveGame: () => {
    const state = get()
    localStorage.setItem('crypto-tycoon-save', JSON.stringify({
      ...state,
      lastSave: Date.now()
    }))
  },
  
  loadGame: () => {
    const saved = localStorage.getItem('crypto-tycoon-save')
    if (saved) {
      try {
        const gameData = JSON.parse(saved)
        
        // Vérifier et corriger les prix des cryptos
        const correctedGameData = {
          ...gameData,
          cryptos: gameData.cryptos.map(crypto => {
            if (crypto.id === 'bitcoin' && crypto.price <= 0) {
              return { ...crypto, price: 45000 }
            } else if (crypto.id === 'ethereum' && crypto.price <= 0) {
              return { ...crypto, price: 2800 }
            }
            return crypto
          })
        }
        
        set(correctedGameData)
        // Log supprimé pour éviter le spam
      } catch (error) {
        console.error('Erreur lors du chargement de la sauvegarde:', error)
      }
    }
  },
  
  // Reset complet
  resetGame: () => {
    set(initialState)
    localStorage.removeItem('crypto-tycoon-save')
  },
  
  // Réinitialiser les prix des cryptos
  resetCryptoPrices: () => {
    set((state) => ({
      cryptos: state.cryptos.map(crypto => {
        if (crypto.id === 'bitcoin') {
          return { ...crypto, price: 45000 }
        } else if (crypto.id === 'ethereum') {
          return { ...crypto, price: 2800 }
        }
        return crypto
      })
    }))
  }
})

// Store principal
export const useGameStore = create(
  persist(
    (set, get) => {
      const store = {
        ...initialState,
        ...gameActions(set, get)
      }
      
      // Initialiser automatiquement les prix si nécessaire
      const initStore = () => {
        const state = get()
        if (state.cryptos.some(c => c.price <= 0)) {
          console.log('🚨 Prix détectés à zéro, réinitialisation...')
          store.resetCryptoPrices()
        }
      }
      
      // Appeler l'initialisation après un court délai
      setTimeout(initStore, 1000)
      
      return store
    },
    {
      name: 'crypto-tycoon-storage',
      partialize: (state) => {
        // Ne pas sauvegarder certains états temporaires
        const { isLoading, notifications, ...persistentState } = state
        return persistentState
      }
    }
  )
)
