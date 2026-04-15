// ...existing code...
import React from 'react'
import { motion } from 'framer-motion'
import '../styles/shop.css'

const Shop: React.FC = () => {
  return (
    <motion.div
      className='bottom-image-container'
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
    >
      <img
        src="/images/HOME1.png"
        alt="Imagen inferior"
        className='bottom-image'
      />
    </motion.div>
    
  )
}

export default Shop