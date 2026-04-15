import React, { useState } from "react"
import { motion } from "framer-motion"
import type { Product } from "../data/product"
import "../styles/catalog.css"

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [showBack, setShowBack] = useState(false)
  const price = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(product.price)

  const currentSrc = showBack && product.backImage ? product.backImage : product.image

  return (
    <motion.div
      className="product-card"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setShowBack(true)}
      onMouseLeave={() => setShowBack(false)}
      onClick={() => setShowBack(prev => !prev)}
    >
      <img src={currentSrc} alt={product.name} className="product-image" />
      <h3 className="product-name">{product.name}</h3>
      {product.description && <p>{product.description}</p>}
      <span className="price">{price}</span>
    </motion.div>
  )
}

export default ProductCard;