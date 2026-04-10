const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes    = require('./routes/auth');
const petsRoutes    = require('./routes/pets');
const adocoesRoutes = require('./routes/adocoes');

const app = express();
const PORTA = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.use('/auth',    authRoutes);
app.use('/pets',    petsRoutes);
app.use('/adocoes', adocoesRoutes);

app.get('/', (req, res) => {
  res.json({ mensagem: 'API ONG Pets funcionando!' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ erro: err.message || 'Erro interno no servidor.' });
});

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
