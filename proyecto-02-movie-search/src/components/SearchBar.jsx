import { useState } from 'react'

/**
 * Componente SearchBar
 * Barra de búsqueda para películas y series
 * 
 * @param {Object} props
 * @param {Function} props.onSearch - Callback cuando se realiza una búsqueda
 * @param {boolean} props.loading - Indica si está cargando
 * @param {string} props.searchTerm - Término de búsqueda actual
 */
function SearchBar({ onSearch, loading, searchTerm: initialTerm = '' }) {
  const [query, setQuery] = useState(initialTerm)

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (query.trim() === '') {
      alert('Por favor escribe algo para buscar')
      return
    }

    onSearch(query.trim())
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder="Buscar películas, series, actores..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={loading}
        />
        <button 
          type="submit" 
          className="search-button"
          disabled={loading || query.trim() === ''}
        >
          {loading ? '🔄' : '🔍'}
        </button>
      </div>
    </form>
  )
}

export default SearchBar
