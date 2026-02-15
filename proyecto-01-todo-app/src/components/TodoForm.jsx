import { useState } from 'react'

/**
 * Componente TodoForm
 * Formulario para agregar nuevas tareas
 * 
 * @param {Object} props
 * @param {Function} props.onAgregar - Callback para agregar una tarea
 */
function TodoForm({ onAgregar }) {
  // Estado local para el input del formulario
  const [input, setInput] = useState('')

  /**
   * Maneja el envío del formulario
   */
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validar que el input no esté vacío
    if (input.trim() === '') {
      alert('Por favor escribe una tarea')
      return
    }

    // Llamar al callback del padre para agregar la tarea
    onAgregar(input)
    
    // Limpiar el input
    setInput('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="Escribe una nueva tarea..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit" className="btn btn-primary">
        ➕ Agregar
      </button>
    </form>
  )
}

export default TodoForm
