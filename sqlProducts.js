// routes/sqlProducts.js
const express = require('express');
const router = express.Router();
const pool = require('../db');
const { sendApi } = require('../helpers');

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Products');
    sendApi(res, 'view', 'success', 'products', rows);
  } catch (err) {
    res.status(500).json({ action: 'view', status: 'error', message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Products WHERE ProductId = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ action: 'view', status: 'not_found' });
    sendApi(res, 'view', 'success', 'product', rows[0]);
  } catch (err) {
    res.status(500).json({ action: 'view', status: 'error', message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { ProductName, Price, ManufacturingDate } = req.body;
    const [result] = await pool.query(
      'INSERT INTO Products (ProductName, Price, ManufacturingDate) VALUES (?,?,?)',
      [ProductName, Price, ManufacturingDate]
    );
    const [rows] = await pool.query('SELECT * FROM Products WHERE ProductId = ?', [result.insertId]);
    sendApi(res, 'add', 'success', 'product', rows[0]);
  } catch (err) {
    res.status(500).json({ action: 'add', status: 'error', message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { ProductName, Price, ManufacturingDate } = req.body;
    await pool.query(
      'UPDATE Products SET ProductName = ?, Price = ?, ManufacturingDate = ? WHERE ProductId = ?',
      [ProductName, Price, ManufacturingDate, req.params.id]
    );
    const [rows] = await pool.query('SELECT * FROM Products WHERE ProductId = ?', [req.params.id]);
    sendApi(res, 'update', 'success', 'product', rows[0]);
  } catch (err) {
    res.status(500).json({ action: 'update', status: 'error', message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Products WHERE ProductId = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ action: 'delete', status: 'not_found' });
    await pool.query('DELETE FROM Products WHERE ProductId = ?', [req.params.id]);
    sendApi(res, 'delete', 'success', 'product', rows[0]);
  } catch (err) {
    res.status(500).json({ action: 'delete', status: 'error', message: err.message });
  }
});

module.exports = router;
