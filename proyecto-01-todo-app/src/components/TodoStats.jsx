/**
 * Componente TodoStats
 * Muestra estadísticas de las tareas
 * 
 * @param {Object} props
 * @param {Array} props.todos - Array de tareas
 * @param {Function} props.onLimpiarCompletadas - Callback para limpiar completadas
 */
function TodoStats({ todos, onLimpiarCompletadas }) {
  // Calcular estadísticas
  const total = todos.length
  const completadas = todos.filter(todo => todo.completada).length
  const pendientes = total - completadas
  const porcentaje = total > 0 ? Math.round((completadas / total) * 100) : 0

  return (
    <div className="todo-stats">
      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-label">Total:</span>
          <span className="stat-value">{total}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Pendientes:</span>
          <span className="stat-value stat-pendientes">{pendientes}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Completadas:</span>
          <span className="stat-value stat-completadas">{completadas}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Progreso:</span>
          <span className="stat-value">{porcentaje}%</span>
        </div>
      </div>

      {/* Barra de progreso visual */}
      <div className="progress-bar">
        <div 
          className="progress-fill"
          style={{ width: `${porcentaje}%` }}
        />
      </div>

      {/* Botón para limpiar completadas (solo si hay alguna) */}
      {completadas > 0 && (
        <button
          className="btn btn-secondary"
          onClick={onLimpiarCompletadas}
        >
          🧹 Limpiar Completadas ({completadas})
        </button>
      )}
    </div>
  )
}

export default TodoStats
