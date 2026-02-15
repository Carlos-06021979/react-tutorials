import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import MovieGrid from '../components/MovieGrid'
import './FavoritesPage.css'

/**
 * Página de favoritos
 * Muestra las películas guardadas en localStorage
 */
function FavoritesPage() {
  const navigate = useNavigate()
  const [favorites, setFavorites] = useState([])

  // Cargar favoritos desde localStorage
  useEffect(() => {
    const loadFavorites = () => {
      const saved = JSON.parse(localStorage.getItem('favorites') || '[]')
      setFavorites(saved)
    }

    loadFavorites()

    // Escuchar cambios en favoritos (para actualizar en tiempo real)
    window.addEventListener('storage', loadFavorites)
    return () => window.removeEventListener('storage', loadFavorites)
  }, [])

  const handleMovieClick = (movie) => {
    navigate(`/movie/${movie.id}`, { state: { movie } })
  }

  const clearAllFavorites = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar todos tus favoritos?')) {
      localStorage.setItem('favorites', '[]')
      setFavorites([])
    }
  }

  return (
    <div className="container">
      <div className="favorites-header">
        <div className="header-content">
          <h1>❤️ Mis Favoritos</h1>
          <p>Películas y series que te encantan</p>
        </div>
        
        {favorites.length > 0 && (
          <button 
            className="clear-button"
            onClick={clearAllFavorites}
          >
            🗑️ Limpiar todo
          </button>
        )}
      </div>

      {favorites.length > 0 ? (
        <>
          <div className="favorites-count">
            <span>{favorites.length} {favorites.length === 1 ? 'favorito' : 'favoritos'}</span>
          </div>
          <MovieGrid 
            movies={favorites}
            onMovieClick={handleMovieClick}
          />
        </>
      ) : (
        <div className="empty-favorites">
          <div className="empty-icon">💔</div>
          <h2>No tienes favoritos aún</h2>
          <p>Explora películas y series para agregarlas a tus favoritos</p>
          <div className="empty-actions">
            <button onClick={() => navigate('/')}>
              🏠 Ir al Inicio
            </button>
            <button onClick={() => navigate('/search')}>
              🔍 Buscar Películas
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default FavoritesPage
