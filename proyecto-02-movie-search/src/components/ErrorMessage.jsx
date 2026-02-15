/**
 * Componente ErrorMessage
 * Muestra mensajes de error de forma amigable
 * 
 * @param {Object} props
 * @param {string} props.mensaje - Mensaje de error a mostrar
 */
function ErrorMessage({ mensaje }) {
  return (
    <div className="error-message">
      <div className="error-icon">⚠️</div>
      <div className="error-content">
        <h3>Oops! Algo salió mal</h3>
        <p>{mensaje}</p>
      </div>
    </div>
  )
}

export default ErrorMessage
