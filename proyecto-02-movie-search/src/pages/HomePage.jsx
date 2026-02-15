import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import MovieGrid from '../components/MovieGrid'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import FilterButtons from '../components/FilterButtons'
import { getTrending, getPopular } from '../services/tmdbService'
import './HomePage.css'

/**
 * Página principal - Muestra películas trending y populares
 * Usa React Router para navegar a los detalles de las películas
 */
function HomePage() {
  const navigate = useNavigate()
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [activeFilter, setActiveFilter] = useState('trending')

  /**
   * Carga películas según el filtro seleccionado
   */
  const loadMovies = async (filter) => {
    try {
      setLoading(true)
      setError(null)
      setActiveFilter(filter)

      let results = []
      if (filter === 'trending') {
        results = await getTrending()
      } else if (filter === 'popular') {
        results = await getPopular()
      }

      setMovies(results)
    } catch (err) {
      console.error('Error al cargar películas:', err)
      setError('Error al cargar películas. Por favor intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  // Cargar películas trending al montar el componente
  useEffect(() => {
    loadMovies('trending')
  }, [])

  /**
   * Navega a la página de detalles de una película
   * Usa React Router para la navegación sin recargar
   */
  const handleMovieClick = (movie) => {
    // Navegar a /movie/:id usando el ID de la película
    navigate(`/movie/${movie.id}`, { state: { movie } })
  }

  return (
    <div className="container">
      <header className="page-header">
        <h1>🎥 Descubre Películas y Series</h1>
        <p>Explora lo más popular y en tendencia</p>
      </header>

      {/* Filtros */}
      <FilterButtons 
        activeFilter={activeFilter}
        onFilterChange={loadMovies}
        disabled={loading}
      />

      {/* Estados de carga y error */}
      {loading && <Loading />}
      {error && <ErrorMessage mensaje={error} />}

      {/* Grid de películas */}
      {!loading && !error && movies.length > 0 && (
        <MovieGrid 
          movies={movies}
          onMovieClick={handleMovieClick}
        />
      )}
    </div>
  )
}

export default HomePage
