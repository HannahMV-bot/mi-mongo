// Importación de dependencias externas
const express = require('express'); // Framework principal para crear el servidor y las rutas
const cors = require('cors');       // Middleware para permitir peticiones desde otros dominios (Frontend)
const dotenv = require('dotenv');   // Librería para manejar variables de entorno (archivo .env)

// Importación de configuraciones y rutas locales
const connectDB = require('./Config/db');           // Función personalizada para conectar a MongoDB
const userRoutes = require('./Routes/user.routes'); // Archivo que contiene las rutas de usuarios

// Inicialización de configuraciones
dotenv.config(); // Carga las variables del archivo .env en process.env
connectDB();     // Ejecuta la conexión a la base de datos

// Inicialización de la aplicación Express
const app = express();

/**
 * Middlewares
 */
app.use(cors());           // Habilita el intercambio de recursos de origen cruzado (CORS)
app.use(express.json());   // Permite que el servidor entienda y procese datos en formato JSON

/**
 * Definición de Rutas
 */
// Todas las rutas definidas en userRoutes comenzarán con el prefijo /api/users
app.use('/api/users', userRoutes);

/**
 * Configuración del Servidor
 */
// Define el puerto usando la variable de entorno o usa el 5000 por defecto
const PORT = process.env.PORT || 5000;

// Arranca el servidor y escucha las peticiones entrantes
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
});

