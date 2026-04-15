import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import "../styles/navbar.css" 

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50) // cuando baja más de 50px, se achica
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])
        
  return (
    <nav className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}>
      <Link to="/" className="logo">
        <img src="/images/superinfinia.ico" alt="Logo" className="logo-img" />
      </Link>
      <ul className="nav-links">
        <span className = "brand-name">
        <h1>SUPER INFINIA</h1>
        </span>
        
      </ul>
    </nav>
  )
}

export default Navbar