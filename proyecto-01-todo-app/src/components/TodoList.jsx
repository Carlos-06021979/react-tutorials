import TodoItem from './TodoItem'

/**
 * Componente TodoList
 * Renderiza la lista completa de tareas
 * 
 * @param {Object} props
 * @param {Array} props.todos - Array de tareas
 * @param {Function} props.onToggle - Callback para marcar como completada
 * @param {Function} props.onEliminar - Callback para eliminar tarea
 * @param {Function} props.onEditar - Callback para editar tarea
 */
function TodoList({ todos, onToggle, onEliminar, onEditar }) {
  // Si no hay tareas, mostrar mensaje
  if (todos.length === 0) {
    return (
      <div className="todo-list-empty">
        <p>🎉 ¡No hay tareas pendientes!</p>
        <p>Agrega una nueva tarea arriba</p>
      </div>
    )
  }

  return (
    <div className="todo-list">
      {/* Mapear el array de tareas a componentes TodoItem */}
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}  // Key único para cada elemento
          todo={todo}
          onToggle={onToggle}
          onEliminar={onEliminar}
          onEditar={onEditar}
        />
      ))}
    </div>
  )
}

export default TodoList
