import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Crown, 
  Building2, 
  TrendingUp, 
  Coins,
  Target,
  Trophy,
  Star,
  Zap,
  Globe,
  Users
} from 'lucide-react'
import { useGameStore } from '../stores/gameStore.jsx'
import DailyChallenges from './DailyChallenges'

const Empire = ({ onUpgrade }) => {
  const gameState = useGameStore()
  const [showChallenges, setShowChallenges] = useState(false)
  const [selectedTab, setSelectedTab] = useState('overview')
  const [exchangeAmount, setExchangeAmount] = useState(0)

  const totalHashRate = gameState.calculateTotalHashRate()
  const totalValue = gameState.calculateTotalValue()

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
      if (onUpgrade) onUpgrade()
    }
  }

  const tabs = [
    { id: 'overview', name: 'Vue d\'ensemble', icon: Globe },
    { id: 'trading', name: 'Trading', icon: TrendingUp },
    { id: 'employees', name: 'Employés', icon: Users },
    { id: 'analytics', name: 'Analytics', icon: Star }
  ]

  const renderTabContent = () => {
    switch (selectedTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Stats de l'empire */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="crypto-card text-center"
              >
                <Crown className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
                <h3 className="text-xl font-semibold mb-2">Niveau Empire</h3>
                <p className="text-3xl font-crypto text-yellow-400">
                  {gameState.empireLevel}
                </p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="crypto-card text-center"
              >
                <Coins className="w-12 h-12 text-crypto-accent mx-auto mb-3" />
                <h3 className="text-xl font-semibold mb-2">Valeur Totale</h3>
                <p className="text-3xl font-crypto text-crypto-accent">
                  {totalValue.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                </p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="crypto-card text-center"
              >
                <TrendingUp className="w-12 h-12 text-crypto-primary mx-auto mb-3" />
                <h3 className="text-xl font-semibold mb-2">Hash Rate</h3>
                <p className="text-3xl font-crypto text-crypto-primary">
                  {totalHashRate.toFixed(2)}/min
                </p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="crypto-card text-center"
              >
                <Trophy className="w-12 h-12 text-crypto-success mx-auto mb-3" />
                <h3 className="text-xl font-semibold mb-2">Prestige</h3>
                <p className="text-3xl font-crypto text-crypto-success">
                  {gameState.prestigeLevel}
                </p>
              </motion.div>
            </div>

                         {/* Objectifs et progression */}
             <div className="space-y-6">
               {/* Objectif principal */}
               <div className="crypto-card text-center">
                 <h2 className="text-2xl font-semibold mb-4 text-crypto-secondary">
                   🎯 Objectif Principal : Débloquer le Trading Avancé
                 </h2>
                 <p className="text-lg text-crypto-light/80 mb-4">
                   Atteins un hash rate de <span className="text-crypto-accent font-crypto">10.0 coins/minute</span> 
                   pour débloquer le système de trading avancé !
                 </p>
                 
                 <div className="w-full bg-crypto-dark/40 rounded-full h-4 mb-4">
                   <div 
                     className="progress-fill h-full rounded-full"
                     style={{ 
                       width: `${Math.min((totalHashRate / 10.0) * 100, 100)}%` 
                     }}
                   ></div>
                 </div>
                 
                 <p className="text-sm text-crypto-light/60">
                   Progression: {totalHashRate.toFixed(2)} / 10.0 coins/minute
                 </p>
               </div>

               {/* Info échange de coins */}
               <div className="crypto-card bg-crypto-accent/10 border border-crypto-accent/30">
                 <h3 className="text-xl font-semibold mb-3 text-crypto-accent text-center">
                   💡 Échange de Coins Disponible !
                 </h3>
                 <p className="text-crypto-light/80 text-center mb-4">
                   Tu peux échanger tes coins contre du FIAT dans l'onglet <span className="font-semibold">Trading</span> 
                   ou retourner au niveau 2 (Ferme de Mining) pour plus d'options.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-3 justify-center">
                   <motion.button
                     onClick={() => setSelectedTab('trading')}
                     className="crypto-button bg-crypto-accent hover:bg-crypto-accent/80"
                     whileHover={{ scale: 1.05 }}
                     whileTap={{ scale: 0.95 }}
                   >
                     <TrendingUp className="w-4 h-4 mr-2" />
                     Aller au Trading
                   </motion.button>
                   <motion.button
                     onClick={() => onUpgrade && onUpgrade(2)}
                     className="crypto-button bg-crypto-primary hover:bg-crypto-primary/80"
                     whileHover={{ scale: 1.05 }}
                     whileTap={{ scale: 0.95 }}
                   >
                     <Building2 className="w-4 h-4 mr-2" />
                     Retour à la Ferme
                   </motion.button>
                 </div>
               </div>

              {/* Objectifs secondaires */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Objectif Prestige */}
                <div className="crypto-card text-center">
                  <h3 className="text-xl font-semibold mb-3 text-crypto-accent">
                    👑 Prestige Empire
                  </h3>
                  <p className="text-crypto-light/70 mb-3">
                    Atteins le niveau 5 pour débloquer les employés
                  </p>
                  <div className="w-full bg-crypto-dark/40 rounded-full h-3 mb-2">
                    <div 
                      className="bg-crypto-accent h-full rounded-full"
                      style={{ 
                        width: `${Math.min((gameState.prestigeLevel / 5) * 100, 100)}%` 
                      }}
                    ></div>
                  </div>
                  <p className="text-sm text-crypto-light/60">
                    Niveau {gameState.prestigeLevel} / 5
                  </p>
                </div>

                {/* Objectif Valeur */}
                <div className="crypto-card text-center">
                  <h3 className="text-xl font-semibold mb-3 text-crypto-primary">
                    💰 Valeur Totale
                  </h3>
                  <p className="text-crypto-light/70 mb-3">
                    Atteins 100K€ pour débloquer les analytics
                  </p>
                  <div className="w-full bg-crypto-dark/40 rounded-full h-3 mb-2">
                    <div 
                      className="bg-crypto-primary h-full rounded-full"
                      style={{ 
                        width: `${Math.min((totalValue / 100000) * 100, 100)}%` 
                      }}
                    ></div>
                  </div>
                  <p className="text-sm text-crypto-light/60">
                    {totalValue.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })} / 100K€
                  </p>
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'trading':
        return (
          <div className="space-y-6">
            {/* Échange de coins - Toujours disponible */}
            <div className="crypto-card">
              <h2 className="text-2xl font-semibold mb-6 flex items-center">
                <Coins className="w-6 h-6 mr-3 text-crypto-accent" />
                💱 Échange Coins → FIAT
              </h2>
              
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
            </div>

            {/* État du trading avancé */}
            {(totalHashRate >= 10.0 || gameState.tradingAdvancedUnlocked) ? (
              <div className="crypto-card text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-semibold mb-4 text-crypto-success">
                  🚀 Trading Avancé Débloqué !
                </h2>
                <p className="text-crypto-light/70 mb-6">
                  Félicitations ! Tu as débloqué le système de trading avancé.
                  Cette fonctionnalité sera bientôt disponible.
                </p>
                <div className="bg-crypto-success/20 p-4 rounded-lg">
                  <h3 className="font-semibold text-crypto-success mb-2">
                    🎯 Prochain objectif : Prestige 5
                  </h3>
                  <p className="text-sm text-crypto-light/70">
                    Continue à miner pour augmenter ton prestige et débloquer les employés !
                  </p>
                </div>
              </div>
            ) : totalHashRate >= 9.5 ? (
              <div className="crypto-card text-center">
                <div className="text-6xl mb-4">🎯</div>
                <h2 className="text-2xl font-semibold mb-4 text-crypto-accent">
                  🚀 Trading Avancé Presque Débloqué !
                </h2>
                <p className="text-crypto-light/70 mb-6">
                  Tu es très proche ! Ton hash rate de <span className="text-crypto-accent font-semibold">{totalHashRate.toFixed(2)}/min</span> 
                  est presque suffisant pour débloquer le trading avancé.
                </p>
                
                {/* Barre de progression */}
                <div className="w-full bg-crypto-dark/40 rounded-full h-4 mb-4">
                  <div 
                    className="bg-crypto-accent h-full rounded-full transition-all duration-500"
                    style={{ 
                      width: `${Math.min((totalHashRate / 10.0) * 100, 100)}%` 
                    }}
                  ></div>
                </div>
                
                <p className="text-sm text-crypto-light/60 mb-4">
                  Progression: {totalHashRate.toFixed(2)} / 10.0 coins/minute
                </p>

                {/* Bouton de déblocage manuel */}
                <motion.button
                  onClick={() => {
                    if (confirm('🎉 Félicitations ! Tu as atteint l\'objectif ! Veux-tu débloquer le Trading Avancé maintenant ?')) {
                      gameState.updateGameState({ 
                        tradingAdvancedUnlocked: true,
                        fiat: gameState.fiat + 50000 // Bonus de déblocage !
                      })
                      alert('🚀 Trading Avancé débloqué ! +50,000€ bonus !')
                    }
                  }}
                  className="crypto-button bg-crypto-success hover:bg-crypto-success/80 text-lg px-8 py-3"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  🎉 Débloquer le Trading Avancé !
                </motion.button>
              </div>
            ) : (
              <div className="crypto-card text-center">
                <div className="text-6xl mb-4">🔒</div>
                <h2 className="text-2xl font-semibold mb-4 text-crypto-warning">
                  🔒 Trading Avancé Verrouillé
                </h2>
                <p className="text-crypto-light/70 mb-6">
                  Tu dois atteindre un hash rate de <span className="text-crypto-accent font-semibold">10.0 coins/minute</span> 
                  pour débloquer le trading avancé.
                </p>
                
                {/* Barre de progression */}
                <div className="w-full bg-crypto-dark/40 rounded-full h-4 mb-4">
                  <div 
                    className="bg-crypto-accent h-full rounded-full transition-all duration-500"
                    style={{ 
                      width: `${Math.min((totalHashRate / 10.0) * 100, 100)}%` 
                    }}
                  ></div>
                </div>
                
                <p className="text-sm text-crypto-light/60 mb-4">
                  Progression: {totalHashRate.toFixed(2)} / 10.0 coins/minute
                </p>

                {/* Conseils pour progresser */}
                <div className="bg-crypto-dark/40 p-4 rounded-lg text-left">
                  <h3 className="font-semibold mb-3 text-crypto-accent">
                    💡 Comment progresser :
                  </h3>
                  <ul className="space-y-2 text-sm text-crypto-light/70">
                    <li>• Retourne au niveau 2 pour acheter plus de racks de mining</li>
                    <li>• Optimise tes serveurs existants</li>
                    <li>• Utilise les mini-jeux pour gagner des boosts</li>
                    <li>• Complète les défis quotidiens pour des récompenses</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        )
      
      case 'employees':
        return (
          <div className="space-y-6">
            {/* État des employés */}
            {gameState.prestigeLevel >= 5 ? (
              <div className="crypto-card text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-semibold mb-4 text-crypto-success">
                  👥 Employés Débloqués !
                </h2>
                <p className="text-crypto-light/70 mb-6">
                  Félicitations ! Tu as atteint le prestige 5 et peux maintenant 
                  recruter des employés pour automatiser ton empire.
                </p>
                <div className="bg-crypto-success/20 p-4 rounded-lg">
                  <h3 className="font-semibold text-crypto-success mb-2">
                    🎯 Prochain objectif : Valeur 100K€
                  </h3>
                  <p className="text-sm text-crypto-light/70">
                    Continue à miner pour atteindre 100K€ et débloquer les analytics !
                  </p>
                </div>
              </div>
            ) : (
              <div className="crypto-card text-center">
                <div className="text-6xl mb-4">🔒</div>
                <h2 className="text-2xl font-semibold mb-6">
                  🔒 Employés Verrouillés
                </h2>
                <p className="text-crypto-light/70 mb-6">
                  Tu dois atteindre le <span className="text-crypto-accent font-semibold">niveau de prestige 5</span> 
                  pour débloquer la gestion des employés.
                </p>
                
                {/* Barre de progression du prestige */}
                <div className="w-full bg-crypto-dark/40 rounded-full h-4 mb-4">
                  <div 
                    className="bg-crypto-accent h-full rounded-full transition-all duration-500"
                    style={{ 
                      width: `${Math.min((gameState.prestigeLevel / 5) * 100, 100)}%` 
                    }}
                  ></div>
                </div>
                
                <p className="text-sm text-crypto-light/60 mb-4">
                  Prestige actuel: {gameState.prestigeLevel} / 5
                </p>

                {/* Comment augmenter le prestige */}
                <div className="bg-crypto-dark/40 p-4 rounded-lg text-left">
                  <h3 className="font-semibold mb-3 text-crypto-accent">
                    💡 Comment augmenter ton prestige :
                  </h3>
                  <ul className="space-y-2 text-sm text-crypto-light/70">
                    <li>• Mine plus de coins pour augmenter ton niveau</li>
                    <li>• Complète des défis quotidiens</li>
                    <li>• Gagne des mini-jeux</li>
                    <li>• Construis plus d'infrastructure</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        )
      
      case 'analytics':
        return (
          <div className="space-y-6">
            {/* État des analytics */}
            {totalValue >= 100000 ? (
              <div className="crypto-card text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-semibold mb-4 text-crypto-success">
                  📊 Analytics Débloqués !
                </h2>
                <p className="text-crypto-light/70 mb-6">
                  Félicitations ! Tu as atteint une valeur de 100K€ et peux maintenant 
                  accéder aux analytics détaillés de ton empire.
                </p>
                <div className="bg-crypto-success/20 p-4 rounded-lg">
                  <h3 className="font-semibold text-crypto-success mb-2">
                    🎯 Tu as atteint le niveau maximum !
                  </h3>
                  <p className="text-sm text-crypto-light/70">
                    Continue à étendre ton empire et à battre tes records !
                  </p>
                </div>
              </div>
            ) : (
              <div className="crypto-card text-center">
                <div className="text-6xl mb-4">🔒</div>
                <h2 className="text-2xl font-semibold mb-6">
                  🔒 Analytics Verrouillés
                </h2>
                <p className="text-crypto-light/70 mb-6">
                  Tu dois atteindre une <span className="text-crypto-primary font-semibold">valeur totale de 100K€</span> 
                  pour débloquer les analytics détaillés.
                </p>
                
                {/* Barre de progression de la valeur */}
                <div className="w-full bg-crypto-dark/40 rounded-full h-4 mb-4">
                  <div 
                    className="bg-crypto-primary h-full rounded-full transition-all duration-500"
                    style={{ 
                      width: `${Math.min((totalValue / 100000) * 100, 100)}%` 
                    }}
                  ></div>
                </div>
                
                <p className="text-sm text-crypto-light/60 mb-4">
                  Valeur actuelle: {totalValue.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })} / 100K€
                </p>

                {/* Comment augmenter la valeur */}
                <div className="bg-crypto-dark/40 p-4 rounded-lg text-left">
                  <h3 className="font-semibold mb-3 text-crypto-primary">
                    💡 Comment augmenter ta valeur :
                  </h3>
                  <ul className="space-y-2 text-sm text-crypto-light/70">
                    <li>• Construis plus de racks de mining</li>
                    <li>• Optimise tes serveurs existants</li>
                    <li>• Échange tes coins contre du FIAT</li>
                    <li>• Complète des défis quotidiens</li>
                    <li>• Gagne des mini-jeux pour des boosts</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="space-y-8">
      {/* En-tête de l'empire */}
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl font-crypto text-yellow-400 mb-4 glow-text">
          👑 EMPIRE CRYPTO
        </h1>
        <p className="text-xl text-crypto-light/80 max-w-3xl mx-auto mb-4">
          Bienvenue dans ton empire crypto ! Tu as réussi à construire une véritable 
          machine de mining. Continue à étendre ton influence et ton pouvoir.
        </p>
        <p className="text-lg text-crypto-accent/80 max-w-2xl mx-auto">
          💡 <strong>Astuce :</strong> Tu peux échanger tes coins contre du FIAT dans l'onglet Trading 
          ou retourner au niveau 2 pour plus d'options d'échange !
        </p>
        
        {/* Boutons d'action */}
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
            onClick={() => onUpgrade && onUpgrade(2)} // Retour au niveau 2
            className="crypto-button bg-crypto-primary hover:bg-crypto-primary/80"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Building2 className="w-5 h-5 mr-2" />
            🏭 Retour à la Ferme de Mining
          </motion.button>
        </div>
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

      {/* Navigation par onglets */}
      <motion.div 
        className="crypto-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => {
            const IconComponent = tab.icon
            const isActive = selectedTab === tab.id
            
            return (
              <motion.button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`flex items-center px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-crypto-primary text-white'
                    : 'bg-crypto-dark/40 text-crypto-light hover:bg-crypto-dark/60'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <IconComponent className="w-5 h-5 mr-2" />
                {tab.name}
              </motion.button>
            )
          })}
        </div>

        {/* Contenu de l'onglet */}
        <div className="min-h-[400px]">
          {renderTabContent()}
        </div>
      </motion.div>
    </div>
  )
}

export default Empire
