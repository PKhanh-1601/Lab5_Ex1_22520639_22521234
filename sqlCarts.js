// routes/sqlCarts.js
const express = require('express');
const router = express.Router();
const pool = require('../db');
const { sendApi } = require('../helpers');

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM ShoppingCarts');
    sendApi(res, 'view', 'success', 'shoppingCarts', rows);
  } catch (err) {
    res.status(500).json({ action: 'view', status: 'error', message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM ShoppingCarts WHERE CartId = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ action: 'view', status: 'not_found' });
    sendApi(res, 'view', 'success', 'shoppingCart', rows[0]);
  } catch (err) {
    res.status(500).json({ action: 'view', status: 'error', message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { UserId, ProductId, Quantity } = req.body;
    const [result] = await pool.query(
      'INSERT INTO ShoppingCarts (UserId, ProductId, Quantity) VALUES (?,?,?)',
      [UserId, ProductId, Quantity]
    );
    const [rows] = await pool.query('SELECT * FROM ShoppingCarts WHERE CartId = ?', [result.insertId]);
    sendApi(res, 'add', 'success', 'shoppingCart', rows[0]);
  } catch (err) {
    res.status(500).json({ action: 'add', status: 'error', message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { UserId, ProductId, Quantity } = req.body;
    await pool.query(
      'UPDATE ShoppingCarts SET UserId = ?, ProductId = ?, Quantity = ? WHERE CartId = ?',
      [UserId, ProductId, Quantity, req.params.id]
    );
    const [rows] = await pool.query('SELECT * FROM ShoppingCarts WHERE CartId = ?', [req.params.id]);
    sendApi(res, 'update', 'success', 'shoppingCart', rows[0]);
  } catch (err) {
    res.status(500).json({ action: 'update', status: 'error', message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM ShoppingCarts WHERE CartId = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ action: 'delete', status: 'not_found' });
    await pool.query('DELETE FROM ShoppingCarts WHERE CartId = ?', [req.params.id]);
    sendApi(res, 'delete', 'success', 'shoppingCart', rows[0]);
  } catch (err) {
    res.status(500).json({ action: 'delete', status: 'error', message: err.message });
  }
});

module.exports = router;
