const express = require('express');
const router = express.Router();
const bicitaxiController = require('../controllers/bicitaxiController');

router.get('/', bicitaxiController.obtenerBicitaxis);
router.post('/', bicitaxiController.crearBicitaxi);
router.put('/:id', bicitaxiController.actualizarBicitaxi);
router.delete('/:id', bicitaxiController.eliminarBicitaxi);

module.exports = router;