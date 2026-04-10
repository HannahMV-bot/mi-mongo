const User = require('../Models/user.model'); 

/**
 * OBTENER USUARIOS (READ)
 * Responde a: GET /api/users
 */
const getUsers = async (req, res) => {
  try {
    // .find() sin argumentos trae todos los documentos de la colección
    const users = await User.find();
    res.json(users); // Enviamos la lista al cliente en formato JSON
  } catch (error) {
    // Error 500: Error interno del servidor
    res.status(500).json({ message: error.message });
  }
};

/**
 * CREAR USUARIO (CREATE)
 * Responde a: POST /api/users
 */
const createUser = async (req, res) => {
  // Desestructuramos los datos que vienen en el cuerpo de la petición (body)
  const { name, email } = req.body;
  try {
    // Creamos una nueva instancia del modelo User
    const newUser = new User({ name, email });
    // Guardamos en la base de datos de forma asíncrona
    await newUser.save();
    // Error 201: Creado con éxito
    res.status(201).json(newUser);
  } catch (error) {
    // Error 400: Bad Request (ej. faltan datos o email duplicado)
    res.status(400).json({ message: error.message });
  }
};

/**
 * ACTUALIZAR USUARIO (UPDATE)
 * Responde a: PUT /api/users/:id
 */
const updateUser = async (req, res) => {
  const { id } = req.params; // Extraemos el ID de la URL
  const { name, email } = req.body; // Extraemos los nuevos datos

  try {
    // findByIdAndUpdate busca por ID y aplica los cambios
    // { new: true } sirve para que la función devuelva el usuario YA actualizado
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email },
      { new: true }
    );

    // Validamos si el ID existía
    if (!updatedUser) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * ELIMINAR USUARIO (DELETE)
 * Responde a: DELETE /api/users/:id
 */
const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedUser = await User.findByIdAndDelete(id);

    // Validamos si el usuario existía antes de intentar borrarlo
    if (!deletedUser) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json({ message: 'Usuario eliminado correctamente' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Exportamos todas las funciones para que el archivo de rutas las pueda usar
module.exports = {
  getUsers,
  createUser,
  updateUser,
  deleteUser
};