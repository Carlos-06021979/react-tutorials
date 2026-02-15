# 📝 Todo App - Proyecto React Completo

Aplicación completa de gestión de tareas construida con React + Vite, con componentes modulares y buenas prácticas.

## 🎯 Características

- ✅ Agregar tareas
- ✏️ Editar tareas (doble click o botón)
- ✓ Marcar como completadas
- 🗑️ Eliminar tareas individuales
- 🧹 Limpiar todas las completadas
- 📊 Estadísticas en tiempo real
- 📈 Barra de progreso
- 💾 Componentes modulares y reutilizables

## 📁 Estructura del Proyecto

```
proyecto-01-todo-app/
├── src/
│   ├── components/          # Componentes React
│   │   ├── Header.jsx      # Encabezado de la app
│   │   ├── TodoForm.jsx    # Formulario para agregar tareas
│   │   ├── TodoList.jsx    # Lista contenedora
│   │   ├── TodoItem.jsx    # Item individual de tarea
│   │   └── TodoStats.jsx   # Estadísticas y progreso
│   ├── App.jsx             # Componente principal
│   ├── App.css             # Estilos del componente
│   ├── main.jsx            # Punto de entrada
│   └── index.css           # Estilos globales
├── index.html              # HTML base
├── package.json            # Dependencias
├── vite.config.js          # Configuración de Vite
└── README.md              # Este archivo
```

## 🚀 Instalación y Uso

### 1. Instalar dependencias

```bash
npm install
```

### 2. Ejecutar en modo desarrollo

```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

### 3. Construir para producción

```bash
npm run build
```

### 4. Vista previa de producción

```bash
npm run preview
```

## 📚 Conceptos de React Demostrados

### 1. **Componentes Funcionales**
Todos los componentes están escritos como funciones, la forma moderna de React.

```jsx
function Header() {
  return <header>...</header>
}
```

### 2. **Props (Propiedades)**
Paso de datos de padres a hijos.

```jsx
<TodoItem
  todo={todo}
  onToggle={toggleTarea}
  onEliminar={eliminarTarea}
/>
```

### 3. **State (useState)**
Manejo de estado local y global.

```jsx
const [todos, setTodos] = useState([])
const [editando, setEditando] = useState(false)
```

### 4. **Eventos**
Manejo de clicks, cambios, teclado.

```jsx
onClick={guardarEdicion}
onChange={(e) => setTexto(e.target.value)}
onKeyDown={handleKeyDown}
```

### 5. **Listas y Keys**
Renderizado de arrays con keys únicas.

```jsx
{todos.map((todo) => (
  <TodoItem key={todo.id} todo={todo} />
))}
```

### 6. **Renderizado Condicional**
Mostrar u ocultar elementos según condiciones.

```jsx
{editando ? (
  <input />
) : (
  <span>{texto}</span>
)}
```

### 7. **Composición de Componentes**
Un componente puede contener otros componentes.

```jsx
<App>
  <Header />
  <TodoForm />
  <TodoStats />
  <TodoList>
    <TodoItem />
  </TodoList>
</App>
```

### 8. **Callbacks (Funciones como Props)**
Comunicación de hijos a padres.

```jsx
// En el padre:
<TodoForm onAgregar={agregarTarea} />

// En el hijo:
props.onAgregar(nuevaTarea)
```

## 🎨 Características de UI/UX

- 🎨 Diseño moderno con gradientes
- 📱 Completamente responsive
- ✨ Animaciones suaves
- 🎯 Feedback visual inmediato
- ⌨️ Atajos de teclado (Enter, Escape)
- 🖱️ Edición con doble click

## 🔧 Tecnologías Utilizadas

- **React 18** - Biblioteca de UI
- **Vite** - Build tool rápido y moderno
- **CSS3** - Estilos (sin frameworks)
- **ES6+** - JavaScript moderno

## 💡 Buenas Prácticas Implementadas

1. ✅ **Componentes pequeños y reutilizables**
2. ✅ **Un componente por archivo**
3. ✅ **Nombres descriptivos en PascalCase**
4. ✅ **Comentarios JSDoc en funciones**
5. ✅ **Props destructuradas**
6. ✅ **Keys únicas en listas**
7. ✅ **Validación de inputs**
8. ✅ **Código limpio y legible**

## 📖 Aprendizaje

Este proyecto es perfecto para aprender:

- ✅ Cómo estructurar un proyecto React real
- ✅ Cómo dividir la UI en componentes
- ✅ Cómo manejar estado en múltiples niveles
- ✅ Cómo comunicar componentes entre sí
- ✅ Cómo usar eventos y formularios
- ✅ Cómo renderizar listas dinámicas
- ✅ Cómo aplicar renderizado condicional

## 🎓 Ejercicios Sugeridos

1. **Agregar persistencia**: Guarda las tareas en `localStorage`
2. **Agregar filtros**: Mostrar todas/activas/completadas
3. **Agregar categorías**: Organiza tareas por categorías
4. **Agregar fechas**: Agrega fecha de vencimiento
5. **Agregar búsqueda**: Filtra tareas por texto
6. **Agregar drag & drop**: Reordena tareas arrastrando
7. **Agregar modo oscuro**: Implementa tema claro/oscuro
8. **Agregar prioridades**: Tareas con alta/media/baja prioridad

## 📝 Notas

- Este proyecto usa Vite en lugar de Create React App por ser más rápido
- Los componentes están en archivos `.jsx` separados
- Se usan imports/exports de ES6 modules
- Los estilos están separados por componente
- El código está completamente comentado en español

## 🤝 Contribuciones

Este es un proyecto educativo. Siéntete libre de:

- Agregar nuevas características
- Mejorar el diseño
- Optimizar el código
- Agregar más comentarios

---

**¡Feliz aprendizaje con React! 🚀**
