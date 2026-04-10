const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { autenticar } = require('../middleware/auth');
const { listarPets, buscarPet, criarPet, atualizarPet, deletarPet } = require('../controllers/petsController');

const armazenamento = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const nomeUnico = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, nomeUnico + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: armazenamento,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const tiposPermitidos = /jpeg|jpg|png|webp/;
    if (tiposPermitidos.test(path.extname(file.originalname).toLowerCase())) {
      cb(null, true);
    } else {
      cb(new Error('Apenas imagens JPG, PNG ou WebP são permitidas.'));
    }
  }
});

router.get('/', listarPets);
router.get('/:id', buscarPet);
router.post('/', autenticar, upload.single('foto'), criarPet);
router.put('/:id', autenticar, upload.single('foto'), atualizarPet);
router.delete('/:id', autenticar, deletarPet);

module.exports = router;
