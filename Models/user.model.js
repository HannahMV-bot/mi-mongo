const mongoose = require('mongoose'); // Importamos mongoose para definir la estructura de los datos

/**
 * Definición del esquema (Schema) para el usuario.
 * El esquema determina qué campos tendrá cada documento en la colección de MongoDB.
 */
const userSchema = new mongoose.Schema({
  // Campo 'name': debe ser una cadena de texto y es obligatorio (required)
  name: { type: String, required: true },
  
  // Campo 'email': cadena de texto, obligatorio y no permite duplicados (unique)
  email: { type: String, required: true, unique: true }
}, {
  // Opción timestamps: crea automáticamente los campos 'createdAt' y 'updatedAt'
  timestamps: true
});

/**
 * Exportación del modelo. 
 * 'User' es el nombre del modelo (Mongoose lo convertirá a 'users' en la DB).
 * Se vincula con el esquema 'userSchema' definido arriba.
 */
module.exports = mongoose.model('User', userSchema);