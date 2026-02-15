import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import MovieGrid from '../components/MovieGrid'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import { searchMovies } from '../services/tmdbService'
import './SearchPage.css'

/**
 * Página de búsqueda de películas y series
 * Permite buscar contenido usando la API de TMDB
 */
function SearchPage() {
  const navigate = useNavigate()
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [hasSearched, setHasSearched] = useState(false)

  /**
   * Busca películas/series según el término
   */
  const handleSearch = async (query) => {
    try {
      setLoading(true)
      setError(null)
      setSearchTerm(query)
      setHasSearched(true)

      const results = await searchMovies(query)
      setMovies(results)

      if (results.length === 0) {
        setError(`No se encontraron resultados para "${query}"`)
      }
    } catch (err) {
      console.error('Error en búsqueda:', err)
      setError('Error al buscar. Por favor intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  /**
   * Navega a los detalles de la película
   */
  const handleMovieClick = (movie) => {
    navigate(`/movie/${movie.id}`, { state: { movie } })
  }

  return (
    <div className="container">
      <div className="search-header">
        <h1>🔍 Buscar Películas y Series</h1>
        <p>Encuentra tu contenido favorito</p>
      </div>

      {/* Barra de búsqueda */}
      <SearchBar 
        onSearch={handleSearch} 
        loading={loading}
        searchTerm={searchTerm}
      />

      {/* Estados de carga y error */}
      {loading && <Loading />}
      {error && <ErrorMessage mensaje={error} />}

      {/* Resultados de búsqueda */}
      {!loading && !error && movies.length > 0 && (
        <>
          <div className="search-results-header">
            <h2>Resultados para "{searchTerm}"</h2>
            <span className="results-count">{movies.length} resultados</span>
          </div>
          <MovieGrid 
            movies={movies}
            onMovieClick={handleMovieClick}
          />
        </>
      )}

      {/* Mensaje inicial */}
      {!hasSearched && !loading && (
        <div className="search-placeholder">
          <div className="search-icon">🎬</div>
          <h2>¿Qué te gustaría ver?</h2>
          <p>Busca películas, series, actores y más...</p>
          <div className="search-suggestions">
            <p><strong>Intenta buscar:</strong></p>
            <div className="suggestion-tags">
              <span onClick={() => handleSearch('Matrix')}>Matrix</span>
              <span onClick={() => handleSearch('Breaking Bad')}>Breaking Bad</span>
              <span onClick={() => handleSearch('Inception')}>Inception</span>
              <span onClick={() => handleSearch('Stranger Things')}>Stranger Things</span>
              <span onClick={() => handleSearch('Interstellar')}>Interstellar</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SearchPage
