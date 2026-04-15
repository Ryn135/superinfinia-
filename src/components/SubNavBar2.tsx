import React, {useState} from "react";
import { Link } from "react-router-dom";
import "../styles/custom.css";

const SubNavbar2: React.FC = () => {

    const [showDropdown, setShowDropdown]  = useState(false)

    return (
        <nav className="subnavbar2">
            <ul className="subnav2-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to= "/custom">Personalizar</Link></li>

                <li 
                className="dropdown2"
                onMouseEnter={()=>setShowDropdown(true)}
                onMouseLeave={()=>setShowDropdown (false)}
                >
                <span className="dropdown2-title">Productos▾</span>

                {showDropdown && (
                    <ul className="dropdown2-menu">
                        <li className="submenu2">
                            <span>Remeras</span>
                            <ul className="dropdown2-submenu">
                                <li><Link to="/productos/remeras/aura">Remeras con Aura</Link></li>
                                <li><Link to="/productos/remeras/nostalgicas">Remeras Nostalgicas</Link></li>
                            </ul>
                        </li>
                    </ul>
                )}
                </li>

                <li><Link to="/carrito">Carrito</Link></li>

//             </ul>
//         </nav>
    )
}

export default SubNavbar2