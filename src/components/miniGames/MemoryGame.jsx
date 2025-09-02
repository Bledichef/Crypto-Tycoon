import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Brain, 
  Trophy, 
  Clock, 
  X,
  Star,
  CheckCircle
} from 'lucide-react'
import { useGameStore } from '../../stores/gameStore.jsx'

const MemoryGame = ({ onClose }) => {
  const gameState = useGameStore()
  const [gameState_local, setGameState_local] = useState('ready') // ready, playing, finished
  const [timeLeft, setTimeLeft] = useState(60) // 60 secondes
  const [score, setScore] = useState(0)
  const [moves, setMoves] = useState(0)
  const [flippedCards, setFlippedCards] = useState([])
  const [matchedPairs, setMatchedPairs] = useState([])
  const [showResults, setShowResults] = useState(false)

  // Symboles crypto pour le jeu
  const cryptoSymbols = ['₿', 'Ξ', 'Ł', '◈', '⚡', '💎', '🚀', '🌙', '🔥', '⭐', '💫', '🌟']
  
  // Créer le plateau de jeu
  const [board, setBoard] = useState([])

  const initializeBoard = useCallback(() => {
    const symbols = [...cryptoSymbols, ...cryptoSymbols] // Doubler pour les paires
    const shuffled = symbols.sort(() => Math.random() - 0.5)
    
    const newBoard = shuffled.map((symbol, index) => ({
      id: index,
      symbol,
      isFlipped: false,
      isMatched: false
    }))
    
    setBoard(newBoard)
    setFlippedCards([])
    setMatchedPairs([])
    setMoves(0)
    setScore(0)
  }, [])

  const startGame = useCallback(() => {
    setGameState_local('playing')
    initializeBoard()
    setTimeLeft(60)
    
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
    
    return () => clearInterval(timer)
  }, [initializeBoard])

  const handleCardClick = useCallback((cardId) => {
    if (gameState_local !== 'playing') return
    
    const card = board.find(c => c.id === cardId)
    if (!card || card.isFlipped || card.isMatched) return
    
    // Retourner la carte
    const newBoard = board.map(c => 
      c.id === cardId ? { ...c, isFlipped: true } : c
    )
    setBoard(newBoard)
    
    const newFlippedCards = [...flippedCards, cardId]
    setFlippedCards(newFlippedCards)
    
    // Si deux cartes sont retournées, vérifier la correspondance
    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1)
      
      const [firstId, secondId] = newFlippedCards
      const firstCard = board.find(c => c.id === firstId)
      const secondCard = board.find(c => c.id === secondId)
      
      if (firstCard.symbol === secondCard.symbol) {
        // Match trouvé !
        setTimeout(() => {
          const updatedBoard = board.map(c => 
            c.id === firstId || c.id === secondId 
              ? { ...c, isMatched: true }
              : c
          )
          setBoard(updatedBoard)
          setMatchedPairs(prev => [...prev, firstCard.symbol])
          setScore(prev => prev + 100 + Math.max(0, 60 - timeLeft) * 2)
          setFlippedCards([])
          
          // Vérifier si le jeu est terminé
          if (matchedPairs.length + 1 === cryptoSymbols.length) {
            setGameState_local('finished')
          }
        }, 500)
      } else {
        // Pas de match, retourner les cartes
        setTimeout(() => {
          const updatedBoard = board.map(c => 
            c.id === firstId || c.id === secondId 
              ? { ...c, isFlipped: false }
              : c
          )
          setBoard(updatedBoard)
          setFlippedCards([])
        }, 1000)
      }
    }
  }, [gameState_local, board, flippedCards, matchedPairs, timeLeft])

  const finishGame = useCallback(() => {
    // Calculer la récompense finale
    const finalScore = score + (matchedPairs.length * 50) + Math.max(0, 60 - timeLeft) * 5
    setScore(finalScore)
    
    // Déterminer le niveau de récompense
    let reward = { fiat: 0, coins: 0, boost: null }
    
    if (finalScore >= 800) {
      reward = {
        fiat: 400,
        coins: 80,
        boost: {
          type: 'coins',
          name: 'Boost Coins',
          description: 'Coins x3 pendant 3 minutes',
          multiplier: 3,
          duration: 180000 // 3 minutes
        }
      }
    } else if (finalScore >= 500) {
      reward = {
        fiat: 250,
        coins: 50,
        boost: {
          type: 'coins',
          name: 'Boost Coins',
          description: 'Coins x2 pendant 2 minutes',
          multiplier: 2,
          duration: 120000 // 2 minutes
        }
      }
    } else if (finalScore >= 200) {
      reward = {
        fiat: 100,
        coins: 25,
        boost: {
          type: 'coins',
          name: 'Boost Coins',
          description: 'Coins x1.5 pendant 1 minute',
          multiplier: 1.5,
          duration: 60000 // 1 minute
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
    gameState.updateMiniGameStats('memoryGame', finalScore, reward.fiat + reward.coins)
    
    // Définir le cooldown
    gameState.setMiniGameCooldown('memoryGame', Date.now() + 60000) // 1 minute
    
    setShowResults(true)
  }, [score, matchedPairs, timeLeft, gameState])

  useEffect(() => {
    if (gameState_local === 'finished') {
      finishGame()
    }
  }, [gameState_local, finishGame])

  const getScoreColor = () => {
    if (score >= 800) return 'text-yellow-400'
    if (score >= 500) return 'text-crypto-accent'
    if (score >= 200) return 'text-crypto-primary'
    return 'text-crypto-light'
  }

  const getScoreEmoji = () => {
    if (score >= 800) return '🏆'
    if (score >= 500) return '🥇'
    if (score >= 200) return '🥈'
    return '🎯'
  }

  return (
    <div className="relative min-h-[600px]">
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
          🧠 MEMORY CRYPTO
        </h2>

        {gameState_local === 'ready' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
                    <p className="text-crypto-light/80 text-lg mb-4">
          Retrouvez toutes les paires de cryptos en 60 secondes !
        </p>
        
        {/* Instructions visuelles */}
        <div className="bg-crypto-dark/40 p-4 rounded-lg mb-6">
          <h4 className="font-semibold mb-3 text-center">🎯 Comment jouer :</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-crypto-dark/60 rounded border-2 border-crypto-dark/40 flex items-center justify-center text-xs">❓</div>
                <span>Carte cachée - Cliquez pour la retourner</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-crypto-primary rounded flex items-center justify-center text-xs">₿</div>
                <span>Carte retournée - Cherchez sa paire</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-crypto-success rounded flex items-center justify-center text-xs">✓</div>
                <span>Paire trouvée - Plus besoin de cliquer</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="text-crypto-accent">💡</span>
                <span>Cliquez sur 2 cartes pour former une paire</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-crypto-accent">⚡</span>
                <span>Plus vous êtes rapides, plus vous gagnez de points</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-crypto-accent">🎯</span>
                <span>Retrouvez toutes les paires avant la fin du temps</span>
              </div>
            </div>
          </div>
        </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-4 text-sm text-crypto-light/60">
                <div className="flex items-center">
                  <Trophy className="w-4 h-4 mr-2 text-yellow-400" />
                  <span>Score ≥ 800: Coins x3 (3min)</span>
                </div>
                <div className="flex items-center">
                  <Star className="w-4 h-4 mr-2 text-crypto-accent" />
                  <span>Score ≥ 500: Coins x2 (2min)</span>
                </div>
              </div>
            </div>
            
            <motion.button
              onClick={startGame}
              className="crypto-button bg-crypto-accent hover:bg-crypto-accent/80 text-xl px-8 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Brain className="w-6 h-6 mr-2" />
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
            <div className="flex justify-between items-center max-w-2xl mx-auto mb-6">
              <div className="text-center p-3 bg-crypto-dark/40 rounded-lg min-w-[80px]">
                <div className="text-3xl font-crypto text-crypto-primary mb-1">
                  {timeLeft}
                </div>
                <p className="text-crypto-light/60 text-xs">secondes</p>
              </div>
              
              <div className="text-center p-3 bg-crypto-dark/40 rounded-lg min-w-[80px]">
                <div className="text-3xl font-crypto text-crypto-accent mb-1">
                  {moves}
                </div>
                <p className="text-crypto-light/60 text-xs">coups</p>
              </div>
              
              <div className="text-center p-3 bg-crypto-dark/40 rounded-lg min-w-[80px]">
                <div className="text-3xl font-crypto text-crypto-success mb-1">
                  {matchedPairs.length}/{cryptoSymbols.length}
                </div>
                <p className="text-crypto-light/60 text-xs">paires</p>
              </div>
            </div>

                         {/* Plateau de jeu */}
             <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto">
               {board.map((card) => (
                 <motion.div
                   key={card.id}
                   className={`relative w-20 h-20 md:w-24 md:h-24 rounded-xl cursor-pointer flex items-center justify-center text-3xl md:text-4xl font-bold transition-all duration-300 shadow-lg ${
                     card.isMatched
                       ? 'bg-crypto-success text-white shadow-green-500/50'
                       : card.isFlipped
                       ? 'bg-crypto-primary text-white shadow-blue-500/50'
                       : 'bg-crypto-dark/60 text-transparent hover:bg-crypto-dark/80 hover:shadow-crypto-accent/30 border-2 border-crypto-dark/40 hover:border-crypto-accent/50'
                   }`}
                   onClick={() => handleCardClick(card.id)}
                   whileHover={!card.isFlipped && !card.isMatched ? { scale: 1.1, y: -5 } : {}}
                   whileTap={!card.isFlipped && !card.isMatched ? { scale: 0.95 } : {}}
                   animate={{
                     rotateY: card.isFlipped || card.isMatched ? 0 : 180
                   }}
                 >
                   {card.isFlipped || card.isMatched ? card.symbol : '❓'}
                   
                   {/* Indicateur de sélection */}
                   {flippedCards.includes(card.id) && !card.isMatched && (
                     <motion.div
                       className="absolute -top-2 -right-2 w-6 h-6 bg-crypto-accent rounded-full flex items-center justify-center text-white text-xs font-bold"
                       initial={{ scale: 0 }}
                       animate={{ scale: 1 }}
                       exit={{ scale: 0 }}
                     >
                       👁️
                     </motion.div>
                   )}
                 </motion.div>
               ))}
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
                  
                  <div className="text-center">
                    <div className="text-2xl font-crypto text-crypto-primary">
                      <CheckCircle className="w-6 h-6 inline mr-2" />
                      {matchedPairs.length} paires trouvées
                    </div>
                    <p className="text-crypto-light/60">sur {cryptoSymbols.length}</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-xl font-crypto text-crypto-accent">
                      ⚡ {moves} coups
                    </div>
                    <p className="text-crypto-light/60">en {60 - timeLeft} secondes</p>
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

export default MemoryGame
