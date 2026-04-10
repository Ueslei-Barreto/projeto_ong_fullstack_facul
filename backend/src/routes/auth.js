const express = require('express');
const router = express.Router();
const { login, cadastro } = require('../controllers/authController');
const { autenticar } = require('../middleware/auth');

router.post('/login', login);
router.post('/cadastro', autenticar, cadastro);

module.exports = router;
