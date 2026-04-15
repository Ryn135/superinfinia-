import React from 'react'
import { motion } from 'framer-motion'
import '../styles/footer.css'
const Footer: React.FC = () => {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="footer-content">
        <h3 className="footer-logo">Super Infinia</h3>
        <p className="footer-text">
          © {new Date().getFullYear()} Superinfinia. Todos los derechos reservados.
        </p>

        <div className="footer-socials">
        
          <a href="https://www.instagram.com/superinfinia/?hl=es-la" target="_blank" rel="noopener noreferrer"
          >
            <img src="/images/Ig.jpg" alt="Instagram" className="social-icon" />
          </a>
        
        </div>
      </div>
    </motion.footer>
  )
}

export default Footer