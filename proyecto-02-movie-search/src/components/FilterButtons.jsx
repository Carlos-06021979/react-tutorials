/**
 * Componente FilterButtons
 * Botones para filtrar películas por categoría
 * 
 * @param {Object} props
 * @param {string} props.activeFilter - Filtro actualmente activo
 * @param {Function} props.onFilterChange - Callback al cambiar filtro
 * @param {boolean} props.disabled - Si los botones están deshabilitados
 */
function FilterButtons({ activeFilter, onFilterChange, disabled }) {
  const filters = [
    { id: 'trending', label: '🔥 En Tendencia', icon: '🔥' },
    { id: 'popular', label: '⭐ Populares', icon: '⭐' }
  ]

  return (
    <div className="filter-buttons">
      {filters.map(filter => (
        <button
          key={filter.id}
          className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
          onClick={() => onFilterChange(filter.id)}
          disabled={disabled}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}

export default FilterButtons
