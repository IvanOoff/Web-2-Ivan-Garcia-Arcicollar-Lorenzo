// Middleware para rutas no encontradas
export function notFound(req, res, next) {
  res.status(404).json({ error: 'Ruta no encontrada' });
}

// Middleware para manejo de errores generales
export function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
}
