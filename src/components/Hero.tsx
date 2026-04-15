import React from "react"
import { motion } from "framer-motion"
import '../styles/hero.css'
const Hero: React.FC = () => {
  const images = [
    "/img/remera1.jpg",
    "/img/buzo2.jpg",
    "/img/gorra3.jpg",
    "/img/pantalon4.jpg",
  ]

  return (
    <section className="hero-section">
      <h1 className="hero-title">Nuestra Colección</h1>
      <div className="image-grid">
        {images.map((src, index) => (
          <motion.img
            key={index}
            src={src}
            alt={`Imagen ${index + 1}`}
            className="brand-image"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero