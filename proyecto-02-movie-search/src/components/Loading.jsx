/**
 * Componente Loading
 * Muestra un indicador de carga con animación
 */
function Loading() {
  return (
    <div className="loading">
      <div className="loading-spinner">
        <div className="spinner"></div>
        <div className="spinner-text">🎬</div>
      </div>
      <p>Cargando películas...</p>
    </div>
  )
}

export default Loading
