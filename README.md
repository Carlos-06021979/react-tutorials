# 📚 Tutoriales de React

Bienvenido a esta colección completa de tutoriales de React con comentarios en español. Incluye tanto ejemplos didácticos como **proyectos completos con estructura profesional**.

## 🎯 Descripción

Esta colección contiene:
- **11 tutoriales didácticos** (HTML standalone con JSX inline)
- **2+ proyectos completos** (estructura real con Vite, componentes `.jsx`, imports/exports)

Todos los ejemplos:

- ✅ Están completamente en español (comentarios y contenido)
- ✅ Son autocontenidos (solo necesitas un navegador)
- ✅ Incluyen explicaciones detalladas
- ✅ Contienen ejemplos prácticos e interactivos
- ✅ Están ordenados de forma progresiva (de básico a avanzado)

## 📖 Índice de Tutoriales

### 0️⃣ JSX en Profundidad ⭐
📁 `00-jsx-profundo/`

**Aprenderás:**
- Qué es JSX y cómo funciona
- Expresiones en JSX (variables, funciones, operaciones)
- Atributos en JSX (className, style, eventos)
- Diferencias entre HTML y JSX
- Fragmentos (`<>` y `<React.Fragment>`)
- Comentarios en JSX
- JSX vs React.createElement()
- Casos especiales y buenas prácticas

**Conceptos clave:** JSX, sintaxis, Babel, transformación, expresiones

---

### 1️⃣ Componentes Básicos y JSX
📁 `01-componentes-basicos/`

**Aprenderás:**
- Qué es un componente funcional
- Cómo funciona JSX
- Cómo anidar componentes
- Diferencias entre HTML y JSX

**Conceptos clave:** Componentes, JSX, renderizado básico

---

### 2️⃣ Props
📁 `02-props/`

**Aprenderás:**
- Qué son los props y cómo funcionan
- Cómo pasar datos entre componentes
- Destructuración de props
- Props por defecto
- El prop especial `children`

**Conceptos clave:** Props, flujo de datos unidireccional, comunicación padre-hijo

---

### 3️⃣ State y useState
📁 `03-state-useState/`

**Aprenderás:**
- Qué es el estado (state)
- Cómo usar el hook `useState`
- Actualización de estado
- Inputs controlados
- Manejo de arrays y objetos en el estado

**Conceptos clave:** Estado, useState, re-renderizado, inmutabilidad

---

### 4️⃣ Manejo de Eventos
📁 `04-eventos/`

**Aprenderás:**
- Eventos en React vs eventos del DOM
- onClick, onChange, onSubmit
- Eventos de mouse y teclado
- Pasar parámetros a manejadores de eventos
- Prevenir comportamiento por defecto

**Conceptos clave:** Eventos sintéticos, manejadores de eventos, event handlers

---

### 5️⃣ Listas y Keys
📁 `05-listas-y-keys/`

**Aprenderás:**
- Renderizar listas con `.map()`
- Importancia de las keys
- Keys únicas vs índices
- Filtrado de listas
- Listas anidadas

**Conceptos clave:** map(), keys, renderizado de arrays, filtrado

---

### 6️⃣ Renderizado Condicional
📁 `06-renderizado-condicional/`

**Aprenderás:**
- Operador ternario `? :`
- Operador lógico AND `&&`
- Switch/case para múltiples condiciones
- Manejo de estados de carga
- Valores nulos y undefined

**Conceptos clave:** Renderizado condicional, operadores lógicos, estados

---

### 7️⃣ Formularios
📁 `07-formularios/`

**Aprenderás:**
- Componentes controlados
- Inputs de texto, número, email
- Checkboxes y radio buttons
- Select (dropdowns)
- Textarea
- Validación de formularios

**Conceptos clave:** Formularios controlados, validación, manejo de inputs

---

### 8️⃣ useEffect Hook
📁 `08-useEffect/`

**Aprenderás:**
- Qué es useEffect
- Array de dependencias
- Efectos de limpieza (cleanup)
- Peticiones HTTP
- Timers e intervalos
- Múltiples useEffect

**Conceptos clave:** Efectos secundarios, ciclo de vida, async/await

---

### 9️⃣ Context API
📁 `09-context-api/`

**Aprenderás:**
- Qué es Context y cuándo usarlo
- Crear un Context
- Provider y Consumer
- useContext hook
- Evitar prop drilling
- Múltiples contexts

**Conceptos clave:** Estado global, Context API, Provider, Consumer

---

### 🔟 Custom Hooks
📁 `10-custom-hooks/`

**Aprenderás:**
- Qué son los Custom Hooks
- Cómo crear tus propios hooks
- Reutilización de lógica
- Hooks comunes: useLocalStorage, useFetch, useToggle
- Composición de hooks

**Conceptos clave:** Custom Hooks, reutilización, abstracción

---

## 🚀 Proyectos Reales con React

### 🎯 Proyecto 1: Todo App
📁 `proyecto-01-todo-app/`

**Aplicación completa de gestión de tareas**

**Características:**
- ✅ CRUD completo (Crear, Leer, Actualizar, Eliminar)
- 📊 Estadísticas en tiempo real
- 📈 Barra de progreso
- ✏️ Edición inline con doble click
- 🧹 Limpieza de tareas completadas
- 💾 Componentes modulares

**Estructura:**
```
src/
├── components/
│   ├── Header.jsx
│   ├── TodoForm.jsx
│   ├── TodoList.jsx
│   ├── TodoItem.jsx
│   └── TodoStats.jsx
├── App.jsx
└── main.jsx
```

**Conceptos demostrados:**
- State management con useState
- Props y callbacks
- Composición de componentes
- Listas y keys
- Eventos y formularios
- Renderizado condicional

**Instalar y ejecutar:**
```bash
cd proyecto-01-todo-app
npm install
npm run dev
```

---

### 🎬 Proyecto 2: Movie Search
📁 `proyecto-02-movie-search/`

**Buscador de películas y series con API de TMDB**

**Características:**
- 🔍 Búsqueda en tiempo real
- 🔥 Películas en tendencia y populares
- 📝 Modal con detalles completos
- 🎨 UI estilo Netflix/streaming
- ⭐ Ratings, géneros y sinopsis
- 🖼️ Posters e imágenes HD
- ⚡ Estados de carga y errores

**Estructura:**
```
src/
├── components/
│   ├── SearchBar.jsx
│   ├── FilterButtons.jsx
│   ├── MovieGrid.jsx
│   ├── MovieCard.jsx
│   ├── MovieModal.jsx
│   ├── Loading.jsx
│   └── ErrorMessage.jsx
├── services/
│   └── tmdbService.js
├── App.jsx
└── main.jsx
```

**Conceptos demostrados:**
- Async/Await y Promesas
- Consumo de APIs REST
- Manejo de estados asíncronos
- Try/Catch para errores
- Separación de lógica (services)
- Modal interactivo
- useEffect con cleanup
- Event listeners y keyboard shortcuts

**Instalar y ejecutar:**
```bash
cd proyecto-02-movie-search
npm install
# Agrega tu API key en src/services/tmdbService.js
npm run dev
```

**Obtén tu API key gratis:** [TMDB API](https://www.themoviedb.org/settings/api)

---

## 📚 Tutoriales Didácticos (HTML Standalone)

## 🚀 Cómo Usar estos Tutoriales

### Para los Tutoriales Didácticos (00-10)

**Opción 1: Abrir directamente en el navegador**

1. Navega a cualquier carpeta (por ejemplo, `00-jsx-profundo/` o `01-componentes-basicos/`)
2. Abre el archivo `index.html` en tu navegador favorito
3. ¡Listo! El ejemplo funcionará inmediatamente

**Opción 2: Usar un servidor local (recomendado)**

Si tienes Python instalado:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Luego abre `http://localhost:8000` en tu navegador.

Si tienes Node.js instalado:

```bash
# Instalar http-server globalmente
npm install -g http-server

# Ejecutar servidor
http-server

# O con npx (sin instalar)
npx http-server
```

**Opción 3: Live Server (VS Code)**

1. Instala la extensión "Live Server" en VS Code
2. Click derecho en cualquier `index.html`
3. Selecciona "Open with Live Server"

---

### Para los Proyectos Reales (proyecto-01, proyecto-02)

Estos proyectos requieren Node.js y npm instalados.

**Pasos:**

```bash
# 1. Navega al proyecto
cd proyecto-01-todo-app  # o proyecto-02-weather-app

# 2. Instala las dependencias
npm install

# 3. Ejecuta en modo desarrollo
npm run dev

# 4. Abre en tu navegador
# Por defecto: http://localhost:5173
```

**Comandos disponibles:**

- `npm run dev` - Servidor de desarrollo con hot reload
- `npm run build` - Construye para producción
- `npm run preview` - Vista previa de la build de producción

---

## 📋 Orden de Aprendizaje Recomendado

### Ruta de Aprendizaje Completa

#### Fase 1: Fundamentos
1. **JSX Profundo** (00): Comprende JSX antes de todo lo demás ⭐
2. **Componentes Básicos** (01): Tu primer componente
3. **Props** (02): Comunicación entre componentes
4. **State y useState** (03): Datos que cambian

#### Fase 2: Interactividad
5. **Eventos** (04): Click, onChange, formularios
6. **Listas y Keys** (05): Renderizar arrays
7. **Renderizado Condicional** (06): Mostrar/ocultar

#### Fase 3: Práctica Intermedia
8. **Formularios** (07): Inputs controlados y validación
9. **👉 PROYECTO 1: Todo App** - Aplica todo lo aprendido

#### Fase 4: Conceptos Avanzados
10. **useEffect** (08): Efectos secundarios y ciclo de vida
11. **Context API** (09): Estado global
12. **Custom Hooks** (10): Reutilización de lógica
13. **👉 PROYECTO 2: Movie Search** - APIs, async/await, modal interactivo

#### Fase 5: Proyectos Propios
14. Crea tus propios proyectos combinando todos los conceptos

---

## 🎓 Para Profesores/Instructores

### Estructura de cada ejemplo:

- 📝 **Comentarios extensos**: Cada línea importante está explicada
- 🎨 **UI atractiva**: Ejemplos visuales y fáciles de entender
- 🔧 **Código interactivo**: Los estudiantes pueden experimentar
- 💡 **Puntos clave**: Resúmenes al final de cada ejemplo
- ⚠️ **Advertencias**: Errores comunes y mejores prácticas

### Sugerencias de uso:

1. **Demostración en vivo**: Proyecta el ejemplo y explica el código
2. **Ejercicio práctico**: Los estudiantes modifican el código
3. **Retos**: Pide a los estudiantes agregar nuevas funcionalidades
4. **Revisión de código**: Analiza el código comentado en grupo

---

## 🛠️ Tecnologías Utilizadas

### Tutoriales Didácticos (00-10):
- **React 18** (via CDN)
- **Babel Standalone** (transforma JSX en el navegador)
- **CSS vanilla** (sin frameworks)
- No requiere instalación

### Proyectos Reales (proyecto-01, proyecto-02):
- **React 18** (instalado via npm)
- **Vite** (build tool moderno y rápido)
- **ES6 Modules** (imports/exports)
- **CSS3** (estilos modulares)
- Estructura profesional de proyecto

---

## 🌟 Características de los Ejemplos

### 📖 Tutoriales Didácticos (00-10)

**✅ Ventajas:**
- **Sin configuración**: Solo abre en el navegador
- **Enfoque en React**: Sin distracciones de build tools
- **Fácil de modificar**: Edita y recarga
- **Portable**: Funciona en cualquier computadora
- **Perfecto para aprender**: Conceptos aislados

**⚠️ Limitaciones:**
- Solo para aprendizaje (no para producción)
- Babel en el navegador (lento pero OK para tutoriales)
- Sin módulos ES6
- Todo en un archivo HTML

### 🚀 Proyectos Reales (proyecto-01, proyecto-02)

**✅ Ventajas:**
- **Estructura profesional**: Como proyectos reales
- **Componentes separados**: Un archivo por componente
- **Build optimizado**: Vite es ultra rápido
- **Hot Module Replacement**: Cambios instantáneos
- **Imports/Exports**: ES6 modules
- **Listo para producción**: npm run build

**📋 Ideal para:**
- Entender proyectos reales
- Portfolio personal
- Aprender arquitectura de aplicaciones
- Transición a trabajo profesional

---

## 📚 Recursos Adicionales

### Documentación oficial:
- [React Docs (español)](https://es.react.dev/)
- [React Beta Docs](https://react.dev/)

### Aprendizaje:
- [React Tutorial oficial](https://react.dev/learn)
- [FreeCodeCamp React](https://www.freecodecamp.org/learn/front-end-development-libraries/)

### Comunidad:
- [Reactiflux Discord](https://www.reactiflux.com/)
- [Stack Overflow - React](https://stackoverflow.com/questions/tagged/reactjs)

---

## 🤝 Contribuciones

Si encuentras errores, typos o tienes sugerencias para mejorar estos tutoriales:

1. Revisa el código
2. Sugiere mejoras
3. Comparte feedback

---

## 📝 Notas para Estudiantes

### Antes de empezar:

- 📌 Conocimientos básicos de HTML, CSS y JavaScript
- 📌 Entender funciones de JavaScript
- 📌 Familiaridad con ES6 (arrow functions, destructuring)

### Consejos de aprendizaje:

1. **No te apures**: Toma el tiempo necesario en cada ejemplo
2. **Experimenta**: Modifica el código y ve qué pasa
3. **Lee los comentarios**: Contienen información valiosa
4. **Practica**: Intenta recrear los ejemplos sin mirar
5. **Pregunta**: Si algo no tiene sentido, investiga o pregunta

### Ejercicios sugeridos:

Para cada ejemplo, intenta:

1. **Modificar**: Cambia colores, textos, comportamientos
2. **Expandir**: Agrega nuevas funcionalidades
3. **Combinar**: Usa conceptos de múltiples ejemplos
4. **Crear**: Construye algo nuevo desde cero

---

## 🎯 Próximos Pasos

Después de completar estos tutoriales, considera:

1. **React Router**: Navegación entre páginas
2. **Estado global avanzado**: Redux, Zustand, Jotai
3. **TypeScript**: Añadir tipos a tu código React
4. **Next.js**: Framework de React para producción
5. **Testing**: React Testing Library, Jest
6. **Performance**: Optimización, memo, useMemo, useCallback

---

## 📄 Licencia

Estos tutoriales son de código abierto y están disponibles para uso educativo.

---

## ✨ ¡Feliz Aprendizaje!

React es una biblioteca poderosa y divertida. Con práctica y paciencia, dominarás estos conceptos y podrás crear aplicaciones web increíbles.

**¡Mucha suerte en tu viaje de aprendizaje de React! 🚀**

---

<div align="center">

**Hecho con ❤️ para estudiantes y profesores**

</div>
