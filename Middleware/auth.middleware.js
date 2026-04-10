/**
 * Middleware de autenticación básica
 * Se encarga de interceptar la petición antes de que llegue al controlador.
 */
const authMiddleware = (req, res, next) => {
  // Extrae el valor enviado en el encabezado 'authorization' de la petición HTTP
  const token = req.headers.authorization;

  // Compara si el token recibido es idéntico al valor esperado
  if (token !== 'mi_token_secreto') {
    // Si el token es incorrecto o no existe, responde con status 401 (No autorizado)
    // El return es clave para que la ejecución se detenga aquí
    return res.status(401).json({ message: 'No autorizado' });
  }

  // Si la validación es exitosa, se ejecuta next()
  // Esto permite que la petición continúe hacia la siguiente función o ruta
  next();
};

// Exportación del módulo para ser utilizado en el archivo de rutas (Routes)
module.exports = authMiddleware;