import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

/**
 * Barra de navegación principal
 * Usa React Router para la navegación sin recargar la página
 */
function Navbar() {
  const location = useLocation()

  // Función para determinar si un link está activo
  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-logo">
          🎬 Movie Search
        </Link>

        <div className="navbar-links">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            🏠 Inicio
          </Link>
          
          <Link 
            to="/search" 
            className={`nav-link ${isActive('/search') ? 'active' : ''}`}
          >
            🔍 Buscar
          </Link>
          
          <Link 
            to="/favorites" 
            className={`nav-link ${isActive('/favorites') ? 'active' : ''}`}
          >
            ❤️ Favoritos
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
