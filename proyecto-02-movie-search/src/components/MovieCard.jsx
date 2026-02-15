/**
 * Componente MovieCard
 * Tarjeta individual para cada película/serie
 * 
 * @param {Object} props
 * @param {Object} props.movie - Datos de la película
 * @param {Function} props.onClick - Callback al hacer click
 */
function MovieCard({ movie, onClick }) {
  const {
    title,
    poster,
    year,
    rating,
    type
  } = movie

  return (
    <div className="movie-card" onClick={onClick}>
      {/* Poster de la película */}
      <div className="movie-poster">
        {poster ? (
          <img 
            src={poster} 
            alt={title}
            loading="lazy"
          />
        ) : (
          <div className="no-poster">
            <span>🎬</span>
            <p>Sin imagen</p>
          </div>
        )}
        
        {/* Badge de tipo (película/serie) */}
        <div className="movie-type-badge">
          {type === 'movie' ? '🎬 Película' : '📺 Serie'}
        </div>

        {/* Rating */}
        {rating > 0 && (
          <div className="movie-rating">
            ⭐ {rating.toFixed(1)}
          </div>
        )}
      </div>

      {/* Información */}
      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        {year && <p className="movie-year">{year}</p>}
      </div>

      {/* Overlay de hover */}
      <div className="movie-overlay">
        <span className="view-details">Ver detalles</span>
      </div>
    </div>
  )
}

export default MovieCard
