# 🚀 Proyectos Reales con React

Esta carpeta contiene proyectos completos de React con estructura profesional, listos para ser usados como referencia o base para tus propios proyectos.

## 🎯 Diferencias con los Tutoriales Didácticos

| Característica | Tutoriales (00-10) | Proyectos Reales |
|---|---|---|
| **Archivos** | Un solo HTML | Múltiples archivos `.jsx` |
| **Estructura** | Flat (todo junto) | Organizada en carpetas |
| **Imports** | No hay | ES6 modules |
| **Build tool** | Ninguno (Babel en navegador) | Vite |
| **Instalación** | No requiere | npm install |
| **Componentes** | En un archivo | Un archivo por componente |
| **Propósito** | Aprendizaje de conceptos | Proyectos reales |
| **Para producción** | ❌ No | ✅ Sí |

## 📁 Proyectos Disponibles

### 1. 📝 Todo App
**Carpeta:** `proyecto-01-todo-app/`

Una aplicación completa de gestión de tareas que demuestra:
- Arquitectura de componentes
- State management
- CRUD operations
- Edición inline
- Estadísticas en tiempo real

**Nivel:** Intermedio  
**Conceptos:** Props, State, Events, Lists, Conditional Rendering

---

### 2. 🎬 Movie Search
**Carpeta:** `proyecto-02-movie-search/`

Buscador de películas y series con TMDB API:
- Búsqueda en tiempo real
- Modal interactivo con detalles
- Filtros (Trending, Popular)
- UI estilo streaming moderno
- Manejo completo de estados asíncronos

**Nivel:** Intermedio-Avanzado  
**Conceptos:** API calls, Async, Services, Modal, useEffect cleanup, Event listeners

---

## 🚀 Cómo Empezar

### Requisitos Previos

- **Node.js** (versión 16 o superior)
- **npm** o **yarn**
- Editor de código (VS Code recomendado)

### Instalación

```bash
# 1. Navega al proyecto que quieras usar
cd proyecto-01-todo-app

# 2. Instala las dependencias
npm install

# 3. Ejecuta en modo desarrollo
npm run dev

# 4. Abre en tu navegador
# Por defecto: http://localhost:5173
```

### Comandos Disponibles

En cada proyecto puedes ejecutar:

```bash
# Modo desarrollo (con hot reload)
npm run dev

# Construir para producción
npm run build

# Vista previa de la build de producción
npm run preview
```

## 📚 Estructura de un Proyecto React Real

```
proyecto-nombre/
├── node_modules/          # Dependencias (git ignore)
├── public/               # Archivos públicos estáticos
├── src/                  # Código fuente
│   ├── components/       # Componentes React
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── ...
│   ├── services/         # Lógica de negocio, API calls
│   │   └── api.js
│   ├── hooks/            # Custom Hooks (opcional)
│   │   └── useCustom.js
│   ├── context/          # Context API (opcional)
│   │   └── AppContext.jsx
│   ├── utils/            # Utilidades (opcional)
│   │   └── helpers.js
│   ├── App.jsx           # Componente principal
│   ├── App.css           # Estilos del App
│   ├── main.jsx          # Punto de entrada
│   └── index.css         # Estilos globales
├── .gitignore           # Archivos a ignorar en git
├── index.html           # HTML base
├── package.json         # Dependencias y scripts
├── vite.config.js       # Configuración de Vite
└── README.md           # Documentación del proyecto
```

## 💡 Mejores Prácticas Implementadas

### 1. **Un Componente por Archivo**
```
✅ src/components/Header.jsx
✅ src/components/TodoItem.jsx
❌ src/components.jsx (todos juntos)
```

### 2. **Nombres en PascalCase**
```jsx
✅ function TodoItem() {}
✅ function WeatherCard() {}
❌ function todoitem() {}
```

### 3. **Separación de Responsabilidades**
```
components/    → UI y presentación
services/      → Lógica de negocio, APIs
hooks/         → Lógica reutilizable
context/       → Estado global
utils/         → Funciones helper
```

### 4. **Props Destructuradas**
```jsx
// ✅ Bueno
function TodoItem({ todo, onDelete }) {
  return <div>{todo.text}</div>
}

// ❌ Evitar
function TodoItem(props) {
  return <div>{props.todo.text}</div>
}
```

### 5. **Imports Organizados**
```jsx
// 1. Librerías externas
import React, { useState } from 'react'

// 2. Componentes
import Header from './components/Header'
import TodoList from './components/TodoList'

// 3. Estilos
import './App.css'
```

### 6. **Comentarios JSDoc**
```jsx
/**
 * Componente que muestra un item de tarea
 * @param {Object} props
 * @param {Object} props.todo - Datos de la tarea
 * @param {Function} props.onDelete - Callback al eliminar
 */
function TodoItem({ todo, onDelete }) {
  // ...
}
```

## 🎓 Aprendizaje Progresivo

### Nivel 1: Examinar el Código
1. Lee el README del proyecto
2. Explora la estructura de carpetas
3. Abre los archivos .jsx
4. Lee los comentarios

### Nivel 2: Ejecutar y Modificar
1. Instala el proyecto
2. Ejecuta en modo desarrollo
3. Haz cambios pequeños
4. Observa el hot reload

### Nivel 3: Extender Funcionalidad
1. Agrega nuevas características
2. Crea nuevos componentes
3. Modifica estilos
4. Experimenta con la lógica

### Nivel 4: Crear desde Cero
1. Usa el proyecto como referencia
2. Crea tu propio proyecto similar
3. Aplica los mismos patrones
4. Agrega tus propias ideas

## 🔧 Personalización

### Cambiar el Puerto

Edita `vite.config.js`:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000  // Tu puerto personalizado
  }
})
```

### Agregar Nuevos Componentes

```bash
# Crea un nuevo archivo en src/components/
touch src/components/MiComponente.jsx
```

```jsx
// src/components/MiComponente.jsx
function MiComponente() {
  return (
    <div>
      <h2>Mi Nuevo Componente</h2>
    </div>
  )
}

export default MiComponente
```

```jsx
// Importa en App.jsx
import MiComponente from './components/MiComponente'
```

### Agregar Librerías

```bash
# Instalar una nueva librería
npm install nombre-libreria

# Ejemplo: React Router
npm install react-router-dom

# Ejemplo: Axios para HTTP
npm install axios
```

## 🐛 Solución de Problemas Comunes

### Error: "Cannot find module"
```bash
# Reinstala las dependencias
rm -rf node_modules
npm install
```

### Puerto en uso
```bash
# Usa otro puerto
npm run dev -- --port 3001
```

### Cambios no se reflejan
```bash
# Detén el servidor (Ctrl+C) y reinicia
npm run dev
```

### Build falla
```bash
# Limpia y reconstruye
rm -rf dist
npm run build
```

## 📖 Recursos Adicionales

### Vite
- [Documentación oficial de Vite](https://vitejs.dev/)
- [Guía de Vite + React](https://vitejs.dev/guide/)

### Estructura de Proyectos
- [React File Structure](https://react.dev/learn/thinking-in-react)
- [Project Structure Best Practices](https://react.dev/learn/start-a-new-react-project)

### Herramientas
- [React Developer Tools](https://chrome.google.com/webstore/detail/react-developer-tools)
- [Vite Plugin Ecosystem](https://vitejs.dev/plugins/)

## 🎯 Próximos Pasos

Después de dominar estos proyectos, considera:

1. **React Router** - Navegación entre páginas
2. **State Management** - Redux, Zustand, Jotai
3. **TypeScript** - Tipado estático
4. **Testing** - Jest, React Testing Library
5. **Styling** - Styled Components, Tailwind CSS
6. **Next.js** - Framework de React para producción
7. **Deployment** - Vercel, Netlify, GitHub Pages

## 🤝 Contribuir

Estos proyectos son educativos y están diseñados para ser modificados.

**Ideas de mejoras:**
- Agregar nuevas características
- Mejorar estilos
- Optimizar rendimiento
- Agregar tests
- Mejorar accesibilidad
- Agregar documentación

---

## 🌟 Proyectos Futuros

Planeamos agregar más proyectos:
- 🛒 E-commerce con carrito
- 🔐 Sistema de autenticación
- 📱 App con React Router
- 💬 Chat en tiempo real
- 📊 Dashboard con gráficos
- 🎮 Juego interactivo

---

**¡Feliz codificación! 🚀**

*Estos proyectos son el puente entre aprender React y construir aplicaciones reales.*
