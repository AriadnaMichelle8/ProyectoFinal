const mysql = require('mysql2/promise');
const pool = require('../config/db'); 

// 1. Obtener todos los bicitaxis
const obtenerBicitaxis = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM bicitaxis');
        res.json(rows);
    } catch (error) {
        console.error("ERROR AL OBTENER:", error);
        res.status(500).json({ error: error.message });
    }
};

// 2. Agregar un nuevo bicitaxi
const crearBicitaxi = async (req, res) => {
    const { numero_unidad, codigo_operador, nombre_chofer, zona_patrullaje, estado } = req.body;
    
    try {
        const [result] = await pool.query(
            'INSERT INTO bicitaxis (numero_unidad, codigo_operador, nombre_chofer, zona_patrullaje, estado) VALUES (?, ?, ?, ?, ?)',
            [numero_unidad, codigo_operador, nombre_chofer, zona_patrullaje, estado || 'Activo']
        );
        res.status(201).json({ 
            mensaje: 'Bicitaxi registrado con éxito', 
            id: result.insertId 
        });
    } catch (error) {
        console.error("--- ERROR AL INSERTAR EN LA BASE DE DATOS ---");
        console.error(error);
        res.status(500).json({ error: 'Error al insertar en la base de datos' });
    }
};

const actualizarBicitaxi = async (req, res) => {
    const { id } = req.params;
    const { numero_unidad, codigo_operador, nombre_chofer, zona_patrullaje, estado } = req.body;
    try {
        const resultado = await pool.query(
            'UPDATE bicitaxis SET numero_unidad=?, codigo_operador=?, nombre_chofer=?, zona_patrullaje=?, estado=? WHERE id=?',
            [numero_unidad, codigo_operador, nombre_chofer, zona_patrullaje, estado, id]
        );
        
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ error: 'No se encontró el bicitaxi' });
        }
        
        res.json({ mensaje: 'Actualizado correctamente' });
    } catch (error) {
        console.error("Error detallado:", error);
        res.status(500).json({ error: error.message }); 
    }
};

const eliminarBicitaxi = async (req, res) => {
    const { id } = req.params;
    console.log("Intentando eliminar el bicitaxi con ID:", id); 
    try {
        const resultado = await pool.query('DELETE FROM bicitaxis WHERE id = ?', [id]);
        res.json({ mensaje: 'Bicitaxi eliminado correctamente' });
    } catch (error) {
        console.error("Error real en MySQL al eliminar:", error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = { 
    obtenerBicitaxis, 
    crearBicitaxi, 
    actualizarBicitaxi, 
    eliminarBicitaxi
};
