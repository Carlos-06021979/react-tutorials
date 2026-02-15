# 🎬 Movie Search - Buscador de Películas y Series

Aplicación completa para buscar películas y series usando la API de The Movie Database (TMDB) **con React Router**. Proyecto perfecto para aprender React con APIs reales, routing profesional y crear algo visualmente impresionante.

## 🎯 Características

- 🧭 **React Router** - Navegación profesional sin recargar la página
- 🔍 Búsqueda de películas y series en tiempo real
- 🔥 Películas en tendencia y populares
- 📝 Detalles completos con sinopsis, rating y géneros
- ❤️ Sistema de favoritos con localStorage
- 🎨 UI moderna estilo Netflix/streaming
- 📱 Completamente responsive
- 🖼️ Posters e imágenes de alta calidad
- ⚡ Navegación fluida entre páginas

## 🧭 Páginas y Rutas

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | `HomePage` | Página principal con trending y popular |
| `/search` | `SearchPage` | Buscador de películas y series |
| `/movie/:id` | `MovieDetailsPage` | Detalles de una película específica |
| `/favorites` | `FavoritesPage` | Películas guardadas en favoritos |

## 📁 Estructura del Proyecto

```
proyecto-02-movie-search/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Barra de navegación con React Router
│   │   ├── Layout.jsx          # Layout principal con Outlet
│   │   ├── SearchBar.jsx       # Barra de búsqueda
│   │   ├── FilterButtons.jsx   # Filtros (Trending, Popular)
│   │   ├── MovieGrid.jsx       # Grid de películas
│   │   ├── MovieCard.jsx       # Tarjeta individual
│   │   ├── Loading.jsx         # Indicador de carga
│   │   └── ErrorMessage.jsx    # Mensajes de error
│   ├── pages/
│   │   ├── HomePage.jsx        # Página principal
│   │   ├── SearchPage.jsx      # Página de búsqueda
│   │   ├── MovieDetailsPage.jsx # Página de detalles
│   │   └── FavoritesPage.jsx   # Página de favoritos
│   ├── services/
│   │   └── tmdbService.js      # Servicio para API de TMDB
│   ├── App.jsx                 # Configuración de rutas
│   ├── App.css                 # Estilos principales
│   ├── main.jsx                # Punto de entrada con BrowserRouter
│   └── index.css               # Estilos globales
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Configuración

### 1. Obtener API Key de TMDB

1. Ve a [The Movie Database (TMDB)](https://www.themoviedb.org/)
2. Crea una cuenta gratuita
3. Ve a Settings → API
4. Solicita una API key (es gratuita e instantánea)
5. Copia tu API key

### 2. Configurar la API Key

Abre `src/services/tmdbService.js` y reemplaza:

```javascript
const API_KEY = 'TU_API_KEY_AQUI'
```

Con tu API key real:

```javascript
const API_KEY = '1a2b3c4d5e6f7g8h9i0j...'
```

### 3. Instalar dependencias

```bash
npm install
```

Esto instalará:
- `react` y `react-dom`
- **`react-router-dom`** - Para el routing
- Vite y plugins

### 4. Ejecutar en desarrollo

```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

### 5. Construir para producción

```bash
npm run build
```

## 📚 Conceptos de React Demostrados

### 1. **React Router - Navegación SPA**

#### Configuración Inicial (`main.jsx`)

```jsx
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
```

#### Definición de Rutas (`App.jsx`)

```jsx
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="movie/:id" element={<MovieDetailsPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
      </Route>
    </Routes>
  )
}
```

#### Navegación con Link

```jsx
import { Link } from 'react-router-dom'

<Link to="/search">Buscar</Link>
<Link to="/favorites">Favoritos</Link>
```

#### Navegación Programática

```jsx
import { useNavigate } from 'react-router-dom'

function HomePage() {
  const navigate = useNavigate()
  
  const handleMovieClick = (movie) => {
    // Navegar a detalles pasando state
    navigate(`/movie/${movie.id}`, { state: { movie } })
  }
}
```

#### Parámetros de Ruta

```jsx
import { useParams, useLocation } from 'react-router-dom'

function MovieDetailsPage() {
  const { id } = useParams()  // Obtener :id de la URL
  const location = useLocation()
  const movie = location.state?.movie  // Obtener datos pasados
  
  return <div>Película ID: {id}</div>
}
```

#### Layout con Outlet

```jsx
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet /> {/* Aquí se renderizan las rutas hijas */}
      </main>
      <Footer />
    </div>
  )
}
```

### 2. **Manejo de Estado Complejo**

```jsx
const [movies, setMovies] = useState([])
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)
```

### 3. **Async/Await y Promises**

```jsx
const handleSearch = async (query) => {
  try {
    setLoading(true)
    const results = await searchMovies(query)
    setMovies(results)
  } catch (err) {
    setError(err.message)
  } finally {
    setLoading(false)
  }
}
```

### 4. **localStorage para Favoritos**

```jsx
// Guardar favorito
const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
favorites.push(movie)
localStorage.setItem('favorites', JSON.stringify(favorites))

// Leer favoritos
const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
```

### 5. **useEffect para Side Effects**

```jsx
useEffect(() => {
  const loadFavorites = () => {
    const saved = JSON.parse(localStorage.getItem('favorites') || '[]')
    setFavorites(saved)
  }
  loadFavorites()
}, [])
```

### 6. **Separación de Lógica (Services)**

Todo el código de API está en `tmdbService.js`:

```javascript
export async function searchMovies(query) {
  const response = await fetch(url)
  const data = await response.json()
  return formatData(data)
}
```

## 🧭 Hooks de React Router Utilizados

### `useNavigate()`
Navega programáticamente entre rutas.

```jsx
const navigate = useNavigate()
navigate('/search')
navigate(`/movie/${id}`, { state: { movie } })
navigate(-1) // Volver atrás
```

### `useParams()`
Obtiene parámetros de la URL.

```jsx
const { id } = useParams() // De /movie/:id
```

### `useLocation()`
Obtiene información de la ubicación actual.

```jsx
const location = useLocation()
const movie = location.state?.movie // Datos pasados en navigate
const pathname = location.pathname
```

### `<Link>` vs `<a>`
```jsx
// ✅ Correcto - No recarga la página
<Link to="/search">Buscar</Link>

// ❌ Incorrecto - Recarga toda la app
<a href="/search">Buscar</a>
```

### `<Outlet />`
Renderiza componentes hijos en rutas anidadas.

```jsx
<Route path="/" element={<Layout />}>
  <Route index element={<Home />} /> {/* Se renderiza en <Outlet /> */}
</Route>
```

## 🎨 Características de UI/UX

- 🌈 Gradientes modernos 
- 🎬 Diseño estilo plataformas de streaming
- 💫 Animaciones suaves en hover
- 📱 Grid responsive
- 🖼️ Lazy loading de imágenes
- 🎯 Feedback visual claro
- 🔍 Navegación intuitiva
- ❤️ Sistema de favoritos visual

## 🌐 API de TMDB

### Endpoints Utilizados

1. **Búsqueda Multi** (películas y series):
```
GET /search/multi?query={term}
```

2. **Tendencias de la Semana**:
```
GET /trending/all/week
```

3. **Películas Populares**:
```
GET /movie/popular
```

### Datos Obtenidos

- Título y título original
- Pósters (varios tamaños)
- Backdrop images
- Rating (vote_average)
- Sinopsis (overview)
- Fecha de lanzamiento
- Géneros
- Tipo (película o serie)

## 💡 Características Avanzadas

### 1. **Navegación con Estado**

Pasar datos entre páginas sin nueva petición a la API:

```jsx
// Desde HomePage
navigate(`/movie/${movie.id}`, { 
  state: { movie } // Pasar toda la info
})

// En MovieDetailsPage
const location = useLocation()
const movie = location.state?.movie
```

### 2. **Sistema de Favoritos**

Persistencia con localStorage:

```jsx
const toggleFavorite = () => {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
  
  if (isFavorite) {
    const newFavorites = favorites.filter(fav => fav.id !== movie.id)
    localStorage.setItem('favorites', JSON.stringify(newFavorites))
  } else {
    favorites.push(movie)
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }
}
```

### 3. **Link Activo**

Resaltar el link de la página actual:

```jsx
const location = useLocation()

<Link 
  to="/search"
  className={location.pathname === '/search' ? 'active' : ''}
>
  Buscar
</Link>
```

### 4. **Lazy Loading de Imágenes**

```jsx
<img src={poster} alt={title} loading="lazy" />
```

### 5. **Manejo de Imágenes Faltantes**

```jsx
const imageUrl = movie.poster_path
  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
  : 'https://via.placeholder.com/300x450?text=Sin+Imagen'
```

## 🎓 Ejercicios Sugeridos

### Básicos
1. **Búsquedas recientes**: Guarda y muestra búsquedas recientes
2. **Más filtros**: Top rated, upcoming, now playing
3. **Vista de cuadrícula/lista**: Toggle entre vistas

### Intermedios
4. **Paginación**: Implementa paginación en resultados
5. **Filtro por género**: Crea una página para filtrar por género
6. **Ordenamiento**: Por fecha, rating, popularidad
7. **Breadcrumbs**: Rutas de navegación

### Avanzados
8. **Lazy loading de rutas**: Code splitting con React.lazy()
9. **Rutas protegidas**: Simula autenticación
10. **Query params**: Usa search params para filtros (`/search?q=matrix`)
11. **Scroll to top**: Al cambiar de página
12. **404 personalizado**: Página de error mejorada

## 📝 Ejemplo Completo de Routing

```jsx
// main.jsx - Configuración inicial
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)

// App.jsx - Definición de rutas
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="movie/:id" element={<MovieDetailsPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

// HomePage.jsx - Navegación programática
import { useNavigate } from 'react-router-dom'

function HomePage() {
  const navigate = useNavigate()
  
  const handleMovieClick = (movie) => {
    navigate(`/movie/${movie.id}`, { state: { movie } })
  }
  
  return <MovieGrid onMovieClick={handleMovieClick} />
}

// MovieDetailsPage.jsx - Usar parámetros
import { useParams, useLocation } from 'react-router-dom'

function MovieDetailsPage() {
  const { id } = useParams()
  const location = useLocation()
  const movie = location.state?.movie
  
  return <div>Detalles de película {id}</div>
}

// Navbar.jsx - Links de navegación
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  
  return (
    <nav>
      <Link 
        to="/" 
        className={location.pathname === '/' ? 'active' : ''}
      >
        Inicio
      </Link>
      <Link to="/search">Buscar</Link>
      <Link to="/favorites">Favoritos</Link>
    </nav>
  )
}
```

## 🔒 Seguridad y Mejores Prácticas

### Variables de Entorno

Para producción, usa variables de entorno:

Crea `.env`:

```
VITE_TMDB_API_KEY=tu_api_key_aqui
```

Usa en el código:

```javascript
const API_KEY = import.meta.env.VITE_TMDB_API_KEY
```

### Límites de Rate

TMDB tiene límites de requests:
- 40 requests cada 10 segundos
- Considera implementar debouncing para búsquedas

## 🐛 Solución de Problemas

### API Key inválida
- Verifica que copiaste bien la key
- Espera unos minutos (keys nuevas tardan en activarse)
- Revisa que estés usando la v3 API key

### Routing no funciona en producción
- Configura tu servidor para devolver `index.html` en todas las rutas
- En Netlify: crea `_redirects` con `/*  /index.html  200`
- En Vercel: crea `vercel.json` con rewrites

### No aparecen imágenes
- Verifica tu conexión a internet
- Las imágenes vienen de: `https://image.tmdb.org/t/p/`
- Algunos items no tienen imágenes (manejado con placeholder)

## 📖 Recursos

### React Router
- [Documentación oficial](https://reactrouter.com/)
- [Tutorial oficial](https://reactrouter.com/en/main/start/tutorial)
- [Hooks API](https://reactrouter.com/en/main/hooks/use-navigate)

### TMDB API
- [Documentación oficial](https://developers.themoviedb.org/3)
- [API Getting Started](https://www.themoviedb.org/documentation/api)

### React
- [React Docs](https://react.dev/)
- [useEffect Hook](https://react.dev/reference/react/useEffect)

## 🌟 Lo que Aprenderás

✅ Cómo instalar e importar React Router como módulo npm  
✅ Configurar BrowserRouter en el punto de entrada  
✅ Definir rutas con Routes y Route  
✅ Crear navegación con Link y useNavigate  
✅ Usar parámetros dinámicos con useParams  
✅ Pasar estado entre rutas con useLocation  
✅ Implementar layouts compartidos con Outlet  
✅ Consumir APIs reales con async/await  
✅ Manejar estado complejo en React  
✅ Usar localStorage para persistencia  
✅ Crear una UI profesional y responsive  

## 🎬 ¡A Disfrutar!

Este proyecto demuestra cómo:
- 🧭 **Usar React Router profesionalmente**
- 🌐 Consumir APIs reales
- 💾 Persistir datos con localStorage
- 🎨 Crear una UI moderna
- 📱 Hacer una SPA completa

Perfecto para tu portfolio y para dominar React + React Router.

---

**¡Feliz búsqueda de películas! 🍿**

*Creado con ❤️ para aprender React y React Router*
