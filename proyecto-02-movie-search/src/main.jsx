import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

/**
 * Punto de entrada de la aplicación
 * 
 * IMPORTACIÓN DE REACT ROUTER:
 * import { BrowserRouter } from 'react-router-dom'
 * 
 * BrowserRouter debe envolver toda la aplicación para que
 * los componentes puedan usar hooks de routing como:
 * - useNavigate()
 * - useParams()
 * - useLocation()
 * - Link, Routes, Route, etc.
 */

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 
      BrowserRouter proporciona el contexto de routing a toda la app.
      Debe estar en el nivel más alto, envolviendo <App />
    */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
