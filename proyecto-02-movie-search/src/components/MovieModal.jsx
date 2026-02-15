import { useEffect } from 'react'

/**
 * Componente MovieModal
 * Modal que muestra los detalles completos de una película/serie
 * 
 * @param {Object} props
 * @param {Object} props.movie - Datos de la película
 * @param {Function} props.onClose - Callback para cerrar el modal
 */
function MovieModal({ movie, onClose }) {
  const {
    title,
    poster,
    backdrop,
    year,
    rating,
    overview,
    genres,
    type,
    originalTitle
  } = movie

  // Cerrar con tecla Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    // Prevenir scroll del body cuando el modal está abierto
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Botón cerrar */}
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        {/* Backdrop image */}
        {backdrop && (
          <div 
            className="modal-backdrop"
            style={{ backgroundImage: `url(${backdrop})` }}
          >
            <div className="modal-backdrop-gradient"></div>
          </div>
        )}

        {/* Contenido */}
        <div className="modal-body">
          <div className="modal-header">
            {/* Poster */}
            {poster && (
              <div className="modal-poster">
                <img src={poster} alt={title} />
              </div>
            )}

            {/* Info principal */}
            <div className="modal-info">
              <div className="modal-type-badge">
                {type === 'movie' ? '🎬 Película' : '📺 Serie'}
              </div>
              
              <h2 className="modal-title">{title}</h2>
              
              {originalTitle !== title && (
                <p className="modal-original-title">{originalTitle}</p>
              )}

              <div className="modal-meta">
                {year && <span className="meta-item">📅 {year}</span>}
                {rating > 0 && (
                  <span className="meta-item">
                    ⭐ {rating.toFixed(1)}/10
                  </span>
                )}
              </div>

              {/* Géneros */}
              {genres && genres.length > 0 && (
                <div className="modal-genres">
                  {genres.map((genre, index) => (
                    <span key={index} className="genre-tag">
                      {genre}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sinopsis */}
          {overview && (
            <div className="modal-overview">
              <h3>📝 Sinopsis</h3>
              <p>{overview}</p>
            </div>
          )}

          {!overview && (
            <div className="modal-overview">
              <p style={{ color: '#999', fontStyle: 'italic' }}>
                No hay sinopsis disponible
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MovieModal
