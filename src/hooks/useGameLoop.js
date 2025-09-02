import { useEffect, useRef } from 'react'
import { useGameStore } from '../stores/gameStore'

export const useGameLoop = () => {
  const {
    mineCoins,
    updateCryptoPrices,
    triggerMarketEvent,
    updateGameState,
    calculateTotalHashRate,
    checkLevelUp,
    saveGame
  } = useGameStore()
  
  const lastUpdate = useRef(Date.now())
  const lastSave = useRef(Date.now())
  const lastPriceUpdate = useRef(Date.now())
  
  useEffect(() => {
    const gameLoop = setInterval(() => {
      const now = Date.now()
      const deltaTime = (now - lastUpdate.current) / 1000 // en secondes
      
      // Mining automatique
      const totalHashRate = calculateTotalHashRate()
      const coinsPerSecond = totalHashRate / 60 // conversion de coins/minute vers coins/seconde
      const coinsMined = coinsPerSecond * deltaTime
      
      if (coinsMined > 0) {
        mineCoins(coinsMined)
      }
      
             // Mise à jour des prix des cryptos (toutes les minutes)
       if (now - lastPriceUpdate.current >= 60000) {
         console.log('🔄 Mise à jour des prix des cryptos...')
         updateCryptoPrices()
         lastPriceUpdate.current = now
         
         // 2% de chance d'un événement de marché (très rare)
         if (Math.random() < 0.02) {
           console.log('🎲 Déclenchement d\'un événement de marché !')
           triggerMarketEvent()
         }
       }
      
             // Mise à jour du temps de jeu
       const currentState = useGameStore.getState()
       updateGameState({
         playTime: (currentState.playTime || 0) + deltaTime
       })
       
       // Vérifier le level up toutes les 5 secondes
       if (now - lastUpdate.current >= 5000 && checkLevelUp) {
         checkLevelUp()
       }
       
       // Sauvegarde automatique toutes les 30 secondes
       if (now - lastSave.current >= 30000) {
         saveGame()
         lastSave.current = now
       }
      
      lastUpdate.current = now
    }, 100) // 10 FPS pour une expérience fluide
    
    return () => clearInterval(gameLoop)
  }, [])
  
  // Boucle pour les événements aléatoires
  useEffect(() => {
    const eventLoop = setInterval(() => {
      const random = Math.random()
      
      // 5% de chance d'un événement par minute
      if (random < 0.05) {
        const events = [
          {
            id: Date.now(),
            type: 'market-crash',
            title: '💥 Crash du Marché !',
            description: 'Les prix des cryptos chutent de 20% !',
            duration: 60000, // 1 minute
            effect: 'prices-down'
          },
          {
            id: Date.now(),
            type: 'bull-run',
            title: '🚀 Bull Run !',
            description: 'Les prix des cryptos montent de 30% !',
            duration: 60000,
            effect: 'prices-up'
          },
          {
            id: Date.now(),
            type: 'hack',
            title: '🦹 Hack !',
            description: 'Un de tes rigs a été hacké !',
            duration: 30000,
            effect: 'mining-down'
          },
          {
            id: Date.now(),
            type: 'halving',
            title: '⛏️ Halving !',
            description: 'Récompense de mining réduite de moitié !',
            duration: 120000,
            effect: 'mining-halved'
          }
        ]
        
        const randomEvent = events[Math.floor(Math.random() * events.length)]
        useGameStore.getState().triggerEvent(randomEvent)
        
        // Appliquer l'effet de l'événement
        applyEventEffect(randomEvent)
      }
    }, 60000) // Vérification toutes les minutes
    
    return () => clearInterval(eventLoop)
  }, [])
  
  const applyEventEffect = (event) => {
    switch (event.effect) {
      case 'prices-down':
        useGameStore.getState().updateGameState({
          marketCrash: true
        })
        // Réduire les prix de 20%
        useGameStore.getState().cryptos.forEach(crypto => {
          crypto.price *= 0.8
        })
        break
        
      case 'prices-up':
        useGameStore.getState().updateGameState({
          bullRun: true
        })
        // Augmenter les prix de 30%
        useGameStore.getState().cryptos.forEach(crypto => {
          crypto.price *= 1.3
        })
        break
        
      case 'mining-down':
        // Réduire temporairement le hash rate
        useGameStore.getState().updateGameState({
          miningRigs: useGameStore.getState().miningRigs.map(rig => ({
            ...rig,
            hashRate: rig.hashRate * 0.5
          }))
        })
        break
        
      case 'mining-halved':
        // Réduire le hash rate de moitié
        useGameStore.getState().updateGameState({
          miningRigs: useGameStore.getState().miningRigs.map(rig => ({
            ...rig,
            hashRate: rig.hashRate * 0.5
          }))
        })
        break
    }
    
    // Nettoyer l'effet après la durée de l'événement
    setTimeout(() => {
      clearEventEffect(event)
    }, event.duration)
  }
  
  const clearEventEffect = (event) => {
    switch (event.effect) {
      case 'prices-down':
        useGameStore.getState().updateGameState({
          marketCrash: false
        })
        break
        
      case 'prices-up':
        useGameStore.getState().updateGameState({
          bullRun: false
        })
        break
        
      case 'mining-down':
        // Restaurer le hash rate original
        useGameStore.getState().updateGameState({
          miningRigs: useGameStore.getState().miningRigs.map(rig => ({
            ...rig,
            hashRate: rig.hashRate * 2
          }))
        })
        break
        
      case 'mining-halved':
        // L'effet du halving est permanent
        break
    }
  }
}
