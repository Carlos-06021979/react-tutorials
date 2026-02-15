import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import TodoStats from './components/TodoStats'

/**
 * Componente principal de la aplicación
 * Maneja el estado global de las tareas y coordina los componentes
 */
function App() {
  // Estado para almacenar todas las tareas
  const [todos, setTodos] = useState([
    { id: 1, texto: 'Aprender React', completada: false },
    { id: 2, texto: 'Crear componentes', completada: false },
    { id: 3, texto: 'Usar props y state', completada: false }
  ])

  /**
   * Agrega una nueva tarea a la lista
   * @param {string} texto - El texto de la nueva tarea
   */
  const agregarTarea = (texto) => {
    const nuevaTarea = {
      id: Date.now(), // ID único basado en timestamp
      texto: texto,
      completada: false
    }
    setTodos([...todos, nuevaTarea])
  }

  /**
   * Elimina una tarea de la lista
   * @param {number} id - El ID de la tarea a eliminar
   */
  const eliminarTarea = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  /**
   * Cambia el estado de completada de una tarea
   * @param {number} id - El ID de la tarea a modificar
   */
  const toggleTarea = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id
        ? { ...todo, completada: !todo.completada }
        : todo
    ))
  }

  /**
   * Edita el texto de una tarea existente
   * @param {number} id - El ID de la tarea a editar
   * @param {string} nuevoTexto - El nuevo texto de la tarea
   */
  const editarTarea = (id, nuevoTexto) => {
    setTodos(todos.map(todo =>
      todo.id === id
        ? { ...todo, texto: nuevoTexto }
        : todo
    ))
  }

  /**
   * Elimina todas las tareas completadas
   */
  const limpiarCompletadas = () => {
    setTodos(todos.filter(todo => !todo.completada))
  }

  return (
    <div className="app">
      {/* Componente de encabezado */}
      <Header />

      <div className="container">
        {/* Formulario para agregar nuevas tareas */}
        <TodoForm onAgregar={agregarTarea} />

        {/* Estadísticas de las tareas */}
        <TodoStats 
          todos={todos}
          onLimpiarCompletadas={limpiarCompletadas}
        />

        {/* Lista de todas las tareas */}
        <TodoList
          todos={todos}
          onToggle={toggleTarea}
          onEliminar={eliminarTarea}
          onEditar={editarTarea}
        />
      </div>
    </div>
  )
}

export default App
