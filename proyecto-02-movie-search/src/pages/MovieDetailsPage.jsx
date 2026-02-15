import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './MovieDetailsPage.css'

/**
 * Página de detalles de una película/serie
 * Usa useParams para obtener el ID de la URL
 * Usa useLocation para recibir datos desde la navegación
 */
function MovieDetailsPage() {
  const { id } = useParams() // Obtener ID de la URL
  const location = useLocation() // Obtener state pasado en la navegación
  const navigate = useNavigate()
  const movie = location.state?.movie // Película pasada como state

  const [isFavorite, setIsFavorite] = useState(false)

  // Verificar si la película está en favoritos
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    setIsFavorite(favorites.some(fav => fav.id === parseInt(id)))
  }, [id])

  // Agregar/quitar de favoritos
  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    
    if (isFavorite) {
      // Quitar de favoritos
      const newFavorites = favorites.filter(fav => fav.id !== movie.id)
      localStorage.setItem('favorites', JSON.stringify(newFavorites))
      setIsFavorite(false)
    } else {
      // Agregar a favoritos
      favorites.push(movie)
      localStorage.setItem('favorites', JSON.stringify(favorites))
      setIsFavorite(true)
    }
  }

  if (!movie) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>❌ Película no encontrada</h2>
          <p>No se pudo cargar la información de la película.</p>
          <button onClick={() => navigate('/')}>
            ← Volver al inicio
          </button>
        </div>
      </div>
    )
  }

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/300x450?text=Sin+Imagen'

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null

  return (
    <div className="movie-details-page">
      {/* Backdrop de fondo */}
      {backdropUrl && (
        <div 
          className="backdrop"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        >
          <div className="backdrop-overlay"></div>
        </div>
      )}

      <div className="container">
        {/* Botón de volver */}
        <button 
          className="back-button"
          onClick={() => navigate(-1)}
        >
          ← Volver
        </button>

        {/* Contenido principal */}
        <div className="details-content">
          {/* Poster */}
          <div className="poster-section">
            <img 
              src={imageUrl} 
              alt={movie.title || movie.name}
              className="details-poster"
            />
            
            {/* Botón de favoritos */}
            <button 
              className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`}
              onClick={toggleFavorite}
            >
              {isFavorite ? '❤️ En Favoritos' : '🤍 Agregar a Favoritos'}
            </button>
          </div>

          {/* Información */}
          <div className="info-section">
            <h1 className="details-title">
              {movie.title || movie.name}
            </h1>

            {movie.tagline && (
              <p className="tagline">"{movie.tagline}"</p>
            )}

            <div className="meta-info">
              <span className="rating">
                ⭐ {movie.vote_average?.toFixed(1) || 'N/A'}/10
              </span>
              {movie.release_date && (
                <span className="release-date">
                  📅 {new Date(movie.release_date).getFullYear()}
                </span>
              )}
              {movie.first_air_date && (
                <span className="release-date">
                  📅 {new Date(movie.first_air_date).getFullYear()}
                </span>
              )}
            </div>

            <div className="overview-section">
              <h2>Sinopsis</h2>
              <p className="overview">
                {movie.overview || 'No hay sinopsis disponible.'}
              </p>
            </div>

            {movie.genres && movie.genres.length > 0 && (
              <div className="genres-section">
                <h3>Géneros</h3>
                <div className="genres">
                  {movie.genres.map(genre => (
                    <span key={genre.id} className="genre-tag">
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="additional-info">
              {movie.vote_count && (
                <div className="info-item">
                  <strong>Votos:</strong> {movie.vote_count.toLocaleString()}
                </div>
              )}
              {movie.original_language && (
                <div className="info-item">
                  <strong>Idioma original:</strong> {movie.original_language.toUpperCase()}
                </div>
              )}
              {movie.popularity && (
                <div className="info-item">
                  <strong>Popularidad:</strong> {movie.popularity.toFixed(0)}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetailsPage
