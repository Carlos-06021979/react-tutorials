import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import MovieDetailsPage from './pages/MovieDetailsPage'
import FavoritesPage from './pages/FavoritesPage'
import './App.css'

/**
 * Componente principal de la aplicación
 * Usa React Router para manejar la navegación entre páginas
 * 
 * CONCEPTOS DE REACT ROUTER:
 * - <Routes>: Contenedor para todas las rutas
 * - <Route>: Define una ruta específica
 * - path: URL de la ruta
 * - element: Componente que se renderiza
 * - Layout con <Outlet>: Componente compartido que envuelve todas las páginas
 */
function App() {
  return (
    <Routes>
      {/* 
        Layout es el componente padre que contiene:
        - Navbar (barra de navegación)
        - <Outlet /> (donde se renderizan las páginas hijas)
        - Footer
      */}
      <Route path="/" element={<Layout />}>
        {/* Ruta principal - Página de inicio */}
        <Route index element={<HomePage />} />
        
        {/* Ruta de búsqueda */}
        <Route path="search" element={<SearchPage />} />
        
        {/* Ruta dinámica - Detalles de película 
            :id es un parámetro que se obtiene con useParams() */}
        <Route path="movie/:id" element={<MovieDetailsPage />} />
        
        {/* Ruta de favoritos */}
        <Route path="favorites" element={<FavoritesPage />} />
        
        {/* Ruta 404 - Cualquier ruta no definida */}
        <Route path="*" element={
          <div className="container" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <h1>❌ 404 - Página no encontrada</h1>
            <p>La página que buscas no existe.</p>
          </div>
        } />
      </Route>
    </Routes>
  )
}

export default App
