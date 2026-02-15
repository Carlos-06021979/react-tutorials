/**
 * Servicio para consumir The Movie Database (TMDB) API
 * API gratuita para obtener información de películas y series
 * 
 * Obtén tu API key gratis en: https://www.themoviedb.org/settings/api
 */

// IMPORTANTE: Reemplaza con tu propia API key
// Obtén una gratis en: https://www.themoviedb.org/settings/api
const API_KEY = '8a7a357c8735e006269212ab09045369'
const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p'

/**
 * Busca películas y series por término de búsqueda
 * @param {string} query - Término de búsqueda
 * @returns {Promise<Array>} - Array de resultados formateados
 */
export async function searchMovies(query) {
  try {
    const response = await fetch(
      `${BASE_URL}/search/multi?api_key=${API_KEY}&language=es-ES&query=${encodeURIComponent(query)}&page=1`
    )

    if (!response.ok) {
      throw new Error('Error en la búsqueda')
    }

    const data = await response.json()
    
    // Filtrar solo películas y series, formatear resultados
    const results = data.results
      .filter(item => item.media_type === 'movie' || item.media_type === 'tv')
      .map(item => formatMediaItem(item))

    return results
  } catch (error) {
    console.error('Error en searchMovies:', error)
    throw error
  }
}

/**
 * Obtiene películas y series en tendencia
 * @returns {Promise<Array>} - Array de películas/series trending
 */
export async function getTrending() {
  try {
    const response = await fetch(
      `${BASE_URL}/trending/all/week?api_key=${API_KEY}&language=es-ES`
    )

    if (!response.ok) {
      throw new Error('Error al obtener tendencias')
    }

    const data = await response.json()
    return data.results.map(item => formatMediaItem(item))
  } catch (error) {
    console.error('Error en getTrending:', error)
    throw error
  }
}

/**
 * Obtiene películas populares
 * @returns {Promise<Array>} - Array de películas populares
 */
export async function getPopular() {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=es-ES&page=1`
    )

    if (!response.ok) {
      throw new Error('Error al obtener películas populares')
    }

    const data = await response.json()
    return data.results.map(item => formatMediaItem(item))
  } catch (error) {
    console.error('Error en getPopular:', error)
    throw error
  }
}

/**
 * Formatea un item de película/serie de la API
 * @param {Object} item - Item raw de la API
 * @returns {Object} - Item formateado
 */
function formatMediaItem(item) {
  const isMovie = item.media_type === 'movie' || item.title !== undefined
  
  return {
    id: item.id,
    title: isMovie ? item.title : item.name,
    originalTitle: isMovie ? item.original_title : item.original_name,
    poster: item.poster_path 
      ? `${IMAGE_BASE_URL}/w500${item.poster_path}`
      : null,
    backdrop: item.backdrop_path
      ? `${IMAGE_BASE_URL}/original${item.backdrop_path}`
      : null,
    overview: item.overview || 'No hay sinopsis disponible',
    rating: item.vote_average || 0,
    year: extractYear(isMovie ? item.release_date : item.first_air_date),
    type: isMovie ? 'movie' : 'tv',
    genres: item.genre_ids ? mapGenreIds(item.genre_ids) : []
  }
}

/**
 * Extrae el año de una fecha
 * @param {string} dateString - Fecha en formato YYYY-MM-DD
 * @returns {string} - Año
 */
function extractYear(dateString) {
  if (!dateString) return ''
  return dateString.split('-')[0]
}

/**
 * Mapea IDs de géneros a nombres
 * @param {Array<number>} genreIds - Array de IDs de géneros
 * @returns {Array<string>} - Array de nombres de géneros
 */
function mapGenreIds(genreIds) {
  const genreMap = {
    28: 'Acción',
    12: 'Aventura',
    16: 'Animación',
    35: 'Comedia',
    80: 'Crimen',
    99: 'Documental',
    18: 'Drama',
    10751: 'Familiar',
    14: 'Fantasía',
    36: 'Historia',
    27: 'Terror',
    10402: 'Música',
    9648: 'Misterio',
    10749: 'Romance',
    878: 'Ciencia Ficción',
    10770: 'Película de TV',
    53: 'Thriller',
    10752: 'Bélica',
    37: 'Western',
    // Géneros de TV
    10759: 'Acción y Aventura',
    10762: 'Niños',
    10763: 'Noticias',
    10764: 'Reality',
    10765: 'Sci-Fi y Fantasía',
    10766: 'Soap',
    10767: 'Talk Show',
    10768: 'Guerra y Política'
  }

  return genreIds
    .map(id => genreMap[id])
    .filter(Boolean)
    .slice(0, 3) // Máximo 3 géneros
}
