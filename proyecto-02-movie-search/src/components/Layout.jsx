import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

/**
 * Layout principal de la aplicación
 * Incluye la barra de navegación y el contenido de las rutas hijas
 */
function Layout() {
  return (
    <div className="app">
      <Navbar />
      
      <main className="main-content">
        {/* Outlet renderiza el contenido de las rutas hijas */}
        <Outlet />
      </main>

      <footer className="footer">
        <p>
          Datos proporcionados por <strong>TMDB</strong> (The Movie Database)
        </p>
        <p className="footer-note">
          Este proyecto es solo para fines educativos
        </p>
      </footer>
    </div>
  )
}

export default Layout
