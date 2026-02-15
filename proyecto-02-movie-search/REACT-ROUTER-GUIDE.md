# 🧭 Guía de React Router en Movie Search

Este documento explica cómo se implementó React Router en el proyecto y cómo funciona cada parte.

## 📦 1. Instalación de React Router

### En package.json

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0"  // ← Añadido
  }
}
```

### Instalar la dependencia

```bash
npm install
```

Esto instalará `react-router-dom` que es la librería estándar para routing en React.

---

## 🔧 2. Configuración Inicial

### main.jsx - Envolver con BrowserRouter

```jsx
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
```

**¿Por qué?** `BrowserRouter` debe envolver toda la aplicación para que todos los componentes puedan usar los hooks de routing.

---

## 🛣️ 3. Definir Rutas

### App.jsx - Estructura de rutas

```jsx
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import MovieDetailsPage from './pages/MovieDetailsPage'
import FavoritesPage from './pages/FavoritesPage'

function App() {
  return (
    <Routes>
      {/* Layout es el componente padre que envuelve todas las páginas */}
      <Route path="/" element={<Layout />}>
        {/* index = ruta raíz "/" */}
        <Route index element={<HomePage />} />
        
        {/* /search */}
        <Route path="search" element={<SearchPage />} />
        
        {/* /movie/:id - Ruta dinámica con parámetro */}
        <Route path="movie/:id" element={<MovieDetailsPage />} />
        
        {/* /favorites */}
        <Route path="favorites" element={<FavoritesPage />} />
        
        {/* 404 - Cualquier ruta no definida */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
```

**Conceptos clave:**
- `<Routes>`: Contenedor de todas las rutas
- `<Route>`: Define una ruta específica
- `path`: URL de la ruta
- `element`: Componente que se renderiza
- `index`: Ruta por defecto del padre
- `:id`: Parámetro dinámico

---

## 🎨 4. Layout con Outlet

### Layout.jsx

```jsx
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

function Layout() {
  return (
    <div className="app">
      {/* Navbar se muestra en todas las páginas */}
      <Navbar />
      
      <main className="main-content">
        {/* Outlet renderiza el contenido de las rutas hijas */}
        <Outlet />
      </main>

      {/* Footer se muestra en todas las páginas */}
      <footer className="footer">
        ...
      </footer>
    </div>
  )
}
```

**¿Qué hace Outlet?**
- Es un placeholder donde se renderizan las páginas hijas
- Permite tener componentes compartidos (Navbar, Footer)
- Solo cambia el contenido de `<Outlet />` al navegar

---

## 🔗 5. Navegación con Link

### Navbar.jsx

```jsx
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()

  return (
    <nav>
      <Link 
        to="/" 
        className={location.pathname === '/' ? 'active' : ''}
      >
        🏠 Inicio
      </Link>
      
      <Link to="/search">
        🔍 Buscar
      </Link>
      
      <Link to="/favorites">
        ❤️ Favoritos
      </Link>
    </nav>
  )
}
```

**¿Por qué Link y no <a>?**
- `<Link>` navega SIN recargar la página
- `<a>` recarga toda la aplicación (malo para SPAs)

---

## 🚀 6. Navegación Programática

### HomePage.jsx - useNavigate

```jsx
import { useNavigate } from 'react-router-dom'

function HomePage() {
  const navigate = useNavigate()

  const handleMovieClick = (movie) => {
    // Navegar a otra ruta desde código
    navigate(`/movie/${movie.id}`, { 
      state: { movie } // Pasar datos a la siguiente página
    })
  }

  return (
    <MovieGrid onMovieClick={handleMovieClick} />
  )
}
```

**Cuándo usar navigate:**
- Después de un evento (click, submit)
- Después de una operación async
- Redirecciones condicionales

---

## 📍 7. Parámetros de Ruta

### MovieDetailsPage.jsx - useParams

```jsx
import { useParams, useLocation, useNavigate } from 'react-router-dom'

function MovieDetailsPage() {
  const { id } = useParams()        // Obtener :id de la URL
  const location = useLocation()    // Info de la ubicación
  const navigate = useNavigate()    // Para navegar
  
  // Obtener datos pasados en navigate
  const movie = location.state?.movie

  return (
    <div>
      <button onClick={() => navigate(-1)}>
        ← Volver
      </button>
      
      <h1>Película ID: {id}</h1>
      <p>{movie?.title}</p>
    </div>
  )
}
```

**useParams:**
- Obtiene parámetros de la URL
- Ejemplo: `/movie/123` → `{ id: '123' }`

**useLocation:**
- Obtiene información de la ubicación actual
- `pathname`: ruta actual
- `state`: datos pasados en navigate
- `search`: query params

---

## 📄 8. Estructura de Páginas

### Antes (Todo en App.jsx)

```jsx
// Todo el código en un solo archivo
function App() {
  const [movies, setMovies] = useState([])
  const [selectedMovie, setSelectedMovie] = useState(null)
  // ... 200 líneas más
}
```

### Después (Organizado en páginas)

```
src/
├── pages/
│   ├── HomePage.jsx          # Lógica de inicio
│   ├── SearchPage.jsx        # Lógica de búsqueda
│   ├── MovieDetailsPage.jsx  # Lógica de detalles
│   └── FavoritesPage.jsx     # Lógica de favoritos
├── components/
│   ├── Layout.jsx            # Layout compartido
│   └── Navbar.jsx            # Navegación
└── App.jsx                   # Solo rutas
```

---

## 💾 9. Persistencia con localStorage

### FavoritesPage.jsx

```jsx
function FavoritesPage() {
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    // Cargar favoritos al montar
    const saved = JSON.parse(localStorage.getItem('favorites') || '[]')
    setFavorites(saved)
  }, [])

  const clearAll = () => {
    localStorage.setItem('favorites', '[]')
    setFavorites([])
  }

  return (
    <div>
      {favorites.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}
```

### MovieDetailsPage.jsx - Agregar a favoritos

```jsx
const toggleFavorite = () => {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
  
  if (isFavorite) {
    // Quitar
    const newFavorites = favorites.filter(fav => fav.id !== movie.id)
    localStorage.setItem('favorites', JSON.stringify(newFavorites))
  } else {
    // Agregar
    favorites.push(movie)
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }
  
  setIsFavorite(!isFavorite)
}
```

---

## 🎯 10. Hooks de React Router - Resumen

| Hook | Propósito | Ejemplo |
|------|-----------|---------|
| `useNavigate()` | Navegar programáticamente | `navigate('/search')` |
| `useParams()` | Obtener parámetros de URL | `const { id } = useParams()` |
| `useLocation()` | Info de ubicación actual | `location.pathname` |
| `useSearchParams()` | Query params | `const [params] = useSearchParams()` |

---

## ✨ 11. Ventajas del Nuevo Diseño

### Antes (Sin Router)
❌ Todo en un archivo gigante  
❌ Modal para detalles  
❌ No hay URL para compartir películas  
❌ No hay historial de navegación  
❌ Difícil de mantener  

### Después (Con Router)
✅ Código organizado por páginas  
✅ Página dedicada para detalles  
✅ URLs compartibles (`/movie/123`)  
✅ Botón back del navegador funciona  
✅ Fácil de mantener y extender  
✅ Sistema de favoritos persistente  
✅ Navegación profesional  

---

## 🚀 12. Cómo Probar

1. **Instalar dependencias**
```bash
cd proyecto-02-movie-search
npm install
```

2. **Configurar API Key**
- Edita `src/services/tmdbService.js`
- Añade tu API key de TMDB

3. **Ejecutar**
```bash
npm run dev
```

4. **Probar las rutas**
- `/` - Inicio con trending/popular
- `/search` - Buscador
- Click en una película → `/movie/123` - Detalles
- `/favorites` - Favoritos

---

## 📚 13. Recursos para Aprender Más

### Documentación Oficial
- [React Router Docs](https://reactrouter.com/)
- [Tutorial Oficial](https://reactrouter.com/en/main/start/tutorial)

### Tutoriales
- [React Router v6 Tutorial](https://github.com/remix-run/react-router/blob/main/docs/getting-started/tutorial.md)
- [useNavigate Hook](https://reactrouter.com/en/main/hooks/use-navigate)
- [useParams Hook](https://reactrouter.com/en/main/hooks/use-params)

---

## 🎓 14. Próximos Pasos

### Ejercicios Sugeridos
1. **Query Params**: Usa search params para filtros (`/search?q=matrix`)
2. **Lazy Loading**: Carga páginas con `React.lazy()`
3. **Scroll to Top**: Al cambiar de página
4. **Breadcrumbs**: Rutas de navegación
5. **404 Personalizado**: Página de error con diseño

### Características Avanzadas
- Rutas protegidas con autenticación
- Nested routes más complejas
- Code splitting por ruta
- Prefetching de datos
- Route loaders (React Router 6.4+)

---

## 💡 15. Tips Importantes

### ✅ Buenas Prácticas
- Siempre envolver con `<BrowserRouter>`
- Usar `<Link>` en lugar de `<a>`
- Organizar rutas en `App.jsx`
- Separar páginas en carpeta `pages/`
- Usar `useNavigate` para navegación programática

### ❌ Errores Comunes
- Olvidar `<BrowserRouter>` en main.jsx
- Usar `<a>` (recarga la página)
- No usar `<Outlet />` en layouts
- Intentar usar hooks fuera de BrowserRouter
- No manejar la ruta 404

---

## 🎬 ¡Listo!

Ahora tienes una aplicación completa con:
- ✅ React Router configurado
- ✅ Múltiples páginas
- ✅ Navegación profesional
- ✅ Sistema de favoritos
- ✅ URLs compartibles
- ✅ Código organizado

**Este es un ejemplo perfecto de cómo se usa React Router en aplicaciones reales.**

---

*¿Preguntas? Revisa el código fuente y los comentarios explicativos en cada archivo.*
