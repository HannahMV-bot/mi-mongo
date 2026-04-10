const express = require('express');
const router = express.Router();
const {
    getUsers,
    createUser, // Esta es la función que registra
    updateUser,
    deleteUser
} = require('../Controllers/user.controller.js');

/**
 * DEFINICIÓN DE RUTAS (Endpoints)
 */

// GET -> http://localhost:5000/api/users
router.get('/', getUsers);

// ✅ CAMBIO AQUÍ: Ahora la ruta es http://localhost:5000/api/users/register
router.post('/register', createUser);

// PUT -> http://localhost:5000/api/users/:id
router.put('/:id', updateUser);

// DELETE -> http://localhost:5000/api/users/:id
router.delete('/:id', deleteUser);

module.exports = router;