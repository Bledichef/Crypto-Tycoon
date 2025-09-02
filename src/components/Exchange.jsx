import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Coins,
  BarChart3,
  ArrowUpDown,
  Plus,
  Minus,
  Activity
} from 'lucide-react'
import { useGameStore } from '../stores/gameStore'

const Exchange = ({ onUpgrade }) => {
  const { 
    coins, 
    fiat, 
    cryptos, 
    buyCrypto, 
    sellCrypto,
    updateGameState,
    calculateTotalValue,
    marketData,
    empireLevel
  } = useGameStore()
  
  const [selectedCrypto, setSelectedCrypto] = useState(null)
  const [tradeAmount, setTradeAmount] = useState('')
  const [tradeType, setTradeType] = useState('buy') // 'buy' ou 'sell'
  
  // Variable supprimée car redondante
  
  const handleTrade = () => {
    if (!selectedCrypto || !tradeAmount || tradeAmount <= 0) {
      return
    }
    
    const amount = parseFloat(tradeAmount)
    const cost = amount * selectedCrypto.price
    
    if (tradeType === 'buy') {
      if (fiat >= cost) {
        buyCrypto(selectedCrypto.id, amount, cost)
        setTradeAmount('')
      }
    } else {
      if (selectedCrypto.amount >= amount) {
        const revenue = amount * selectedCrypto.price
        sellCrypto(selectedCrypto.id, amount, revenue)
        setTradeAmount('')
      }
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
  
  const getPriceChangeColor = (crypto) => {
    // Simulation de changement de prix pour l'effet visuel
    const change = Math.random() > 0.5 ? 1 : -1
    return change > 0 ? 'text-crypto-success' : 'text-crypto-danger'
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Titre et description */}
      <div className="text-center">
        <h1 className="text-4xl font-crypto text-crypto-primary mb-4">
          💱 Ton Exchange Crypto
        </h1>
        <p className="text-xl text-crypto-light/80 max-w-2xl mx-auto">
          Gère ton portefeuille crypto ! Achète, vends et trade tes cryptos 
          pour maximiser tes profits.
        </p>
      </div>
      
             {/* Indicateur de tendance du marché */}
       <div className="crypto-card text-center">
         <h3 className="text-lg font-semibold mb-3">📈 Tendance du Marché</h3>
         <div className="flex items-center justify-center space-x-4">
           <div className={`text-2xl ${
             marketData?.marketTrend === 'bull' ? 'text-crypto-success' :
             marketData?.marketTrend === 'bear' ? 'text-crypto-danger' :
             'text-crypto-secondary'
           }`}>
             {marketData?.marketTrend === 'bull' ? '🚀 Bull' :
              marketData?.marketTrend === 'bear' ? '📉 Bear' :
              '📊 Neutre'}
           </div>
           <div className="text-sm text-crypto-light/70">
             Volatilité: {(marketData?.volumeMultiplier || 1).toFixed(2)}x
           </div>
         </div>
         
         {/* Indicateur de panique */}
         {marketData?.panicLevel > 0 && (
           <div className="mt-3 p-2 bg-red-500/20 border border-red-500/30 rounded-lg">
             <div className="text-sm text-red-400 font-semibold mb-1">
               🚨 Niveau de Panique: {marketData.panicLevel}%
             </div>
             <div className="w-full bg-red-500/30 rounded-full h-2">
               <div 
                 className="bg-red-500 h-2 rounded-full transition-all duration-300"
                 style={{ width: `${marketData.panicLevel}%` }}
               ></div>
             </div>
             <div className="text-xs text-red-400/70 mt-1">
               Chutes consécutives: {marketData.consecutiveDrops}
             </div>
           </div>
         )}
                   <p className="text-xs text-crypto-light/60 mt-2">
            Les prix se mettent à jour toutes les minutes
          </p>
                   <div className="flex space-x-3 mt-3">
            <motion.button
              onClick={() => {
                const { triggerMarketEvent } = useGameStore.getState()
                triggerMarketEvent()
              }}
              className="px-4 py-2 bg-crypto-accent text-white rounded-lg text-sm hover:bg-crypto-accent/80 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🎲 Événement de Marché
            </motion.button>
            
            <motion.button
              onClick={() => {
                const { resetCryptoPrices } = useGameStore.getState()
                resetCryptoPrices()
              }}
              className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🔄 Reset Prix
            </motion.button>
            
            <motion.button
              onClick={() => {
                const { checkLevelUp } = useGameStore.getState()
                checkLevelUp()
              }}
              className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm hover:bg-green-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🎯 Vérifier Level Up
            </motion.button>
            
            <motion.button
              onClick={() => {
                const { sellCrypto } = useGameStore.getState()
                const btc = cryptos.find(c => c.id === 'bitcoin')
                if (btc && btc.amount > 0) {
                  const amountToSell = Math.min(1000, btc.amount)
                  const revenue = amountToSell * btc.price
                  sellCrypto('bitcoin', amountToSell, revenue)
                }
              }}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🧪 Test Vente BTC
            </motion.button>
            
            <motion.button
              onClick={() => {
                const { updateGameState } = useGameStore.getState()
                updateGameState({
                  cryptos: [
                    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', amount: 0, price: 45000, volatility: 0.15, isStable: false },
                    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', amount: 0, price: 2800, volatility: 0.12, isStable: false }
                  ]
                })
              }}
              className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🚨 Reset Urgence
            </motion.button>
            
            <motion.button
              onClick={() => {
                const { updateGameState } = useGameStore.getState()
                updateGameState({
                  empireLevel: 2,
                  fiat: 10000 // Donner un peu de FIAT pour commencer
                })
              }}
              className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🚀 Forcer Niveau 2
            </motion.button>
          </div>
       </div>
       
       {/* Stats principales */}
       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="crypto-card text-center"
        >
          <Coins className="w-12 h-12 text-crypto-accent mx-auto mb-3" />
          <h3 className="text-xl font-semibold mb-2">Coins Minés</h3>
          <p className="text-3xl font-crypto text-crypto-accent">
            {formatNumber(coins)}
          </p>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="crypto-card text-center"
        >
          <DollarSign className="w-12 h-12 text-crypto-success mx-auto mb-3" />
          <h3 className="text-xl font-semibold mb-2">Argent FIAT</h3>
          <p className="text-3xl font-crypto text-crypto-success">
            {formatCurrency(fiat)}
          </p>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="crypto-card text-center"
        >
          <TrendingUp className="w-12 h-12 text-crypto-primary mx-auto mb-3" />
          <h3 className="text-xl font-semibold mb-2">Valeur Totale</h3>
          <p className="text-3xl font-crypto text-crypto-primary">
            {formatCurrency(calculateTotalValue())}
          </p>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="crypto-card text-center"
        >
          <BarChart3 className="w-12 h-12 text-crypto-primary mx-auto mb-3" />
          <h3 className="text-xl font-semibold mb-2">Niveau Empire</h3>
          <p className="text-3xl font-crypto text-crypto-primary">
            {empireLevel || 1}
          </p>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="crypto-card text-center"
        >
          <Activity className="w-12 h-12 text-crypto-secondary mx-auto mb-3" />
          <h3 className="text-xl font-semibold mb-2">Cryptos</h3>
          <p className="text-3xl font-crypto text-crypto-secondary">
            {cryptos.length}
          </p>
        </motion.div>
      </div>
      
      {/* Portefeuille crypto */}
      <div className="crypto-card">
        <h2 className="text-2xl font-semibold mb-6 flex items-center">
          <BarChart3 className="w-6 h-6 mr-3 text-crypto-primary" />
          Ton Portefeuille
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cryptos.map((crypto) => (
            <motion.div
              key={crypto.id}
              whileHover={{ scale: 1.05 }}
              className="mining-rig cursor-pointer"
              onClick={() => setSelectedCrypto(crypto)}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-crypto-primary">{crypto.name}</h3>
                <span className="text-xs bg-crypto-primary/20 text-crypto-primary px-2 py-1 rounded">
                  {crypto.symbol}
                </span>
              </div>
              
                             <div className="space-y-2 text-sm">
                 <div className="flex justify-between">
                   <span>Prix:</span>
                   <span className="text-crypto-accent font-crypto">
                     {formatCurrency(crypto.price)}
                   </span>
                 </div>
                 <div className="flex justify-between">
                   <span>Quantité:</span>
                   <span className="text-crypto-primary">
                     {formatNumber(crypto.amount)}
                   </span>
                 </div>
                 <div className="flex justify-between">
                   <span>Valeur:</span>
                   <span className="text-crypto-success">
                     {formatCurrency(crypto.amount * crypto.price)}
                   </span>
                 </div>
                 <div className="flex justify-between">
                   <span>Volatilité:</span>
                   <span className="text-crypto-warning">
                     {(crypto.volatility * 100).toFixed(1)}%
                   </span>
                 </div>
                 
                 {/* Indicateur de changement de prix */}
                 <div className="mt-2 p-2 bg-crypto-dark/40 rounded text-center">
                   <div className="text-xs text-crypto-light/60 mb-1">Prix en temps réel</div>
                   <div className="text-sm font-crypto text-crypto-accent">
                     💱 Marché {marketData?.marketTrend || 'neutre'}
                   </div>
                 </div>
               </div>
              
              {/* Indicateur de prix */}
              <div className="mt-3 flex items-center justify-center">
                <span className={`text-lg ${getPriceChangeColor(crypto)}`}>
                  {Math.random() > 0.5 ? <TrendingUp /> : <TrendingDown />}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Trading */}
      {selectedCrypto && (
        <div className="crypto-card">
          <h2 className="text-2xl font-semibold mb-6 flex items-center">
            <ArrowUpDown className="w-6 h-6 mr-3 text-crypto-primary" />
            Trader {selectedCrypto.name} ({selectedCrypto.symbol})
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Achat */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-crypto-success flex items-center">
                <Plus className="w-5 h-5 mr-2" />
                Acheter
              </h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Quantité à acheter
                  </label>
                  <input
                    type="number"
                    value={tradeType === 'buy' ? tradeAmount : ''}
                    onChange={(e) => {
                      setTradeType('buy')
                      setTradeAmount(e.target.value)
                    }}
                    className="w-full px-3 py-2 bg-crypto-dark/60 border border-crypto-primary/30 rounded-lg text-crypto-light focus:border-crypto-primary focus:outline-none"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                  />
                </div>
                
                <div className="text-sm text-crypto-light/70">
                  <div className="flex justify-between">
                    <span>Prix unitaire:</span>
                    <span>{formatCurrency(selectedCrypto.price)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Coût total:</span>
                    <span className="text-crypto-success">
                      {tradeAmount && tradeType === 'buy' 
                        ? formatCurrency(parseFloat(tradeAmount) * selectedCrypto.price)
                        : '€0.00'
                      }
                    </span>
                  </div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setTradeType('buy')
                    handleTrade()
                  }}
                  disabled={!tradeAmount || tradeAmount <= 0 || fiat < (parseFloat(tradeAmount) * selectedCrypto.price)}
                  className="w-full py-3 px-4 bg-crypto-success text-white font-semibold rounded-lg hover:bg-crypto-success/80 disabled:bg-crypto-dark/60 disabled:text-crypto-dark/40 disabled:cursor-not-allowed transition-all duration-300"
                >
                  Acheter {selectedCrypto.symbol}
                </motion.button>
              </div>
            </div>
            
            {/* Vente */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-crypto-danger flex items-center">
                <Minus className="w-5 h-5 mr-2" />
                Vendre
              </h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Quantité à vendre
                  </label>
                  <input
                    type="number"
                    value={tradeType === 'sell' ? tradeAmount : ''}
                    onChange={(e) => {
                      setTradeType('sell')
                      setTradeAmount(e.target.value)
                    }}
                    className="w-full px-3 py-2 bg-crypto-dark/60 border border-crypto-primary/30 rounded-lg text-crypto-light focus:border-crypto-primary focus:outline-none"
                    placeholder="0.00"
                    min="0"
                    max={selectedCrypto.amount}
                    step="0.01"
                  />
                </div>
                
                <div className="text-sm text-crypto-light/70">
                  <div className="flex justify-between">
                    <span>Prix unitaire:</span>
                    <span>{formatCurrency(selectedCrypto.price)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Revenus totaux:</span>
                    <span className="text-crypto-danger">
                      {tradeAmount && tradeType === 'sell' 
                        ? formatCurrency(parseFloat(tradeAmount) * selectedCrypto.price)
                        : '€0.00'
                      }
                    </span>
                  </div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setTradeType('sell')
                    handleTrade()
                  }}
                  disabled={!tradeAmount || tradeAmount <= 0 || selectedCrypto.amount < parseFloat(tradeAmount)}
                  className="w-full py-3 px-4 bg-crypto-danger text-white font-semibold rounded-lg hover:bg-crypto-danger/80 disabled:bg-crypto-dark/60 disabled:text-crypto-dark/40 disabled:cursor-not-allowed transition-all duration-300"
                >
                  Vendre {selectedCrypto.symbol}
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Prochain objectif */}
      <div className="crypto-card text-center">
        <h2 className="text-2xl font-semibold mb-4 text-crypto-secondary">
          🎯 Prochain Objectif
        </h2>
        <p className="text-lg text-crypto-light/80 mb-4">
          Atteins une valeur totale de <span className="text-crypto-accent font-crypto">100,000€</span> 
          pour débloquer ton empire crypto !
        </p>
        
        <div className="w-full bg-crypto-dark/40 rounded-full h-4 mb-4">
          <div 
            className="progress-fill h-full rounded-full"
            style={{ 
              width: `${Math.min((calculateTotalValue() / 100000) * 100, 100)}%` 
            }}
          ></div>
        </div>
        
        <p className="text-sm text-crypto-light/60">
          Progression: {formatCurrency(calculateTotalValue())} / 100,000€
        </p>
      </div>
    </motion.div>
  )
}

export default Exchange
