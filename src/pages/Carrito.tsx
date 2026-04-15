import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/carrito.css'

const Carrito: React.FC = () => {
  return (
    <section className="cart-container">
      <h2 className="cart-title">Tu carrito</h2>
      <p className="cart-empty">Todavía no agregaste productos.</p>
      <Link to="/productos" className="cart-cta">Ver catálogo</Link>
    </section>
  )
}

export default Carrito