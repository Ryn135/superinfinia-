import React from 'react'
// import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Home.css'

const Home: React.FC = () => {
  // Generar posiciones aleatorias para las imágenes
  const generateImages = () => {
    const images = []
    const imageCount = 40
    
    for (let i = 0; i < imageCount; i++) {
      const isLol = Math.random() > 0.5
      const randomX = Math.random() * 95
      const randomDelay = Math.random() * 3
      const randomDuration = 4 + Math.random() * 3
      const randomSize = 60 + Math.random() * 80
      const randomRotation = Math.random() * 720 - 360
      
      images.push({
        id: i,
        src: isLol ? 'images/LOL3.png' : 'images/Trollface3.png',
        x: randomX,
        delay: randomDelay,
        duration: randomDuration,
        size: randomSize,
        rotation: randomRotation
      })
    }
    return images
  }

  const fallingImages = generateImages()

  return (
    <motion.section 
      className="home"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Animación de imágenes cayendo */}
      <div className="falling-images-container">
        {fallingImages.map((img) => (
          <motion.img
            key={img.id}
            src={img.src}
            className="falling-image"
            style={{
              left: `${img.x}%`,
              width: `${img.size}px`,
              height: `${img.size}px`,
            }}
            initial={{ y: -200, rotate: 0, opacity: 0.8 }}
            animate={{ y: '120vh', rotate: img.rotation, opacity: [0.8, 1, 0.8, 0] }}
            transition={{ duration: img.duration, delay: img.delay, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </div>

      {/* Nombre gigante de la marca con imagen a la izquierda */}
      <motion.div 
        className="brand-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* <img 
          src="/images/MTN.JPG"
          alt="Logo"
          className="brand-logo-left"
        /> */}
        <h1 className="brand-name">LA ROPA MÁS CANCHERA DE ARG.</h1>
        {/* <Link to="/productos" className="cta-btn">Ver catálogo</Link> */}
      </motion.div>
      
    </motion.section>
  )
}

export default Home