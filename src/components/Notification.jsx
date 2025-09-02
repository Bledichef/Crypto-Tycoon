import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react'

const Notification = ({ message, type = 'success', onClose }) => {
  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5" />
      case 'error':
        return <AlertCircle className="w-5 h-5" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />
      case 'info':
        return <Info className="w-5 h-5" />
      default:
        return <CheckCircle className="w-5 h-5" />
    }
  }
  
  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return 'bg-crypto-success text-white border-crypto-success/30'
      case 'error':
        return 'bg-crypto-danger text-white border-crypto-danger/30'
      case 'warning':
        return 'bg-crypto-warning text-white border-crypto-warning/30'
      case 'info':
        return 'bg-crypto-primary text-white border-crypto-primary/30'
      default:
        return 'bg-crypto-success text-white border-crypto-success/30'
    }
  }
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 300, scale: 0.8 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: 300, scale: 0.8 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className={`
          notification ${getTypeStyles()} 
          border rounded-lg shadow-lg p-4 max-w-sm
          flex items-start space-x-3
        `}
      >
        <div className="flex-shrink-0 mt-0.5">
          {getIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-5">
            {message}
          </p>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="flex-shrink-0 ml-3 p-1 rounded-full hover:bg-white/20 transition-colors"
        >
          <X className="w-4 h-4" />
        </motion.button>
      </motion.div>
    </AnimatePresence>
  )
}

export default Notification
