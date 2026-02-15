import MovieCard from './MovieCard'

/**
 * Componente MovieGrid
 * Grid responsive que muestra todas las películas/series
 * 
 * @param {Object} props
 * @param {Array} props.movies - Array de películas/series
 * @param {Function} props.onMovieClick - Callback al hacer click en una película
 */
function MovieGrid({ movies, onMovieClick }) {
  return (
    <div className="movie-grid">
      {movies.map(movie => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onClick={() => onMovieClick(movie)}
        />
      ))}
    </div>
  )
}

export default MovieGrid
