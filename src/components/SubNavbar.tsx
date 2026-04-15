import React, { useState } from "react"
import { Link } from "react-router-dom"
import { ShoppingCart, Shirt, Brush, Home } from "lucide-react"
import "../styles/subnavbar.css"

const SubNavbar: React.FC = () => {
  const [showDropdown, setShowDropdown] = useState(false)
  const [showRemerasSubmenu, setShowRemerasSubmenu] = useState(false)

  return (
    <nav className="sub-navbar">
      <ul className="subnav-links">
        <li>
          <Link to="/" className="subnav-link">
            <Home size={20} /> <span>Inicio</span>
          </Link>
        </li>

        <li
          className="dropdown"
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => {
            setShowDropdown(false)
            setShowRemerasSubmenu(false)
          }}
        >
          <span className="subnav-link dropdown-title">
            <Shirt size={20} /> <span>Productos ▾</span>
          </span>

          {showDropdown && (
            <ul className="dropdown-menu">
              <li
                className="submenu"
                onMouseEnter={() => setShowRemerasSubmenu(true)}
                onMouseLeave={() => setShowRemerasSubmenu(false)}
              >
                <span className="submenu-title">Remeras ▸</span>
                {showRemerasSubmenu && (
                  <ul className="dropdown-submenu">
                    <li>
                      <Link to="/productos/remeras/aura" className="dropdown-link">Remeras con Aura</Link>
                    </li>
                    <li>
                      <Link to="/productos/remeras/nostalgicas" className="dropdown-link">Remeras Nostalgicas</Link>
                    </li>
                  </ul>
                )}
              </li>
              <li>
                <Link to="/productos/buzos" className="dropdown-link">Buzos</Link>
              </li>
              <li>
                <Link to="/productos/collares" className="dropdown-link">Collares</Link>
              </li>
            </ul>
          )}
        </li>

        <li>
          <Link to="/custom" className="subnav-link">
            <Brush size={20} /> <span>Personalizar</span>
          </Link>
        </li>
        <li>
          <Link to="/carrito" className="subnav-link">
            <ShoppingCart size={20} /> <span>Carrito</span>
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default SubNavbar