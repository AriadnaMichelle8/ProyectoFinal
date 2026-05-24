require('dotenv').config();
const express = require('express');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

// Conectamos las rutas
const bicitaxiRoutes = require('./src/routes/bicitaxiRoutes');
app.use('/api/bicitaxis', bicitaxiRoutes);

// Iniciamos el servidor en el puerto configurado
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose correctamente en http://localhost:${PORT}`);
});
