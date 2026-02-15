import { useState } from 'react'

/**
 * Componente TodoItem
 * Representa una tarea individual con sus acciones
 * 
 * @param {Object} props
 * @param {Object} props.todo - Objeto con los datos de la tarea
 * @param {Function} props.onToggle - Callback para marcar como completada
 * @param {Function} props.onEliminar - Callback para eliminar
 * @param {Function} props.onEditar - Callback para editar
 */
function TodoItem({ todo, onToggle, onEliminar, onEditar }) {
  // Estado para controlar si estamos editando
  const [editando, setEditando] = useState(false)
  const [textoEditado, setTextoEditado] = useState(todo.texto)

  /**
   * Guarda los cambios de la edición
   */
  const guardarEdicion = () => {
    if (textoEditado.trim() === '') {
      alert('La tarea no puede estar vacía')
      return
    }
    onEditar(todo.id, textoEditado)
    setEditando(false)
  }

  /**
   * Cancela la edición y restaura el texto original
   */
  const cancelarEdicion = () => {
    setTextoEditado(todo.texto)
    setEditando(false)
  }

  /**
   * Maneja la tecla Enter para guardar y Escape para cancelar
   */
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      guardarEdicion()
    } else if (e.key === 'Escape') {
      cancelarEdicion()
    }
  }

  return (
    <div className={`todo-item ${todo.completada ? 'completada' : ''}`}>
      {/* Checkbox para marcar como completada */}
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completada}
        onChange={() => onToggle(todo.id)}
      />

      {/* Mostrar input o texto según si estamos editando */}
      {editando ? (
        <input
          type="text"
          className="todo-edit-input"
          value={textoEditado}
          onChange={(e) => setTextoEditado(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span 
          className="todo-texto"
          onDoubleClick={() => setEditando(true)}
        >
          {todo.texto}
        </span>
      )}

      {/* Botones de acción */}
      <div className="todo-actions">
        {editando ? (
          <>
            <button
              className="btn btn-success btn-small"
              onClick={guardarEdicion}
              title="Guardar (Enter)"
            >
              ✓
            </button>
            <button
              className="btn btn-secondary btn-small"
              onClick={cancelarEdicion}
              title="Cancelar (Esc)"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              className="btn btn-info btn-small"
              onClick={() => setEditando(true)}
              title="Editar (doble click)"
            >
              ✏️
            </button>
            <button
              className="btn btn-danger btn-small"
              onClick={() => onEliminar(todo.id)}
              title="Eliminar"
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default TodoItem
