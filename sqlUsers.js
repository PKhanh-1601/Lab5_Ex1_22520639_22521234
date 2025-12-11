// routes/sqlUsers.js
const express = require('express');
const router = express.Router();
const pool = require('../db');
const { sendApi } = require('../helpers');

// GET tất cả user
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Users');
    sendApi(res, 'view', 'success', 'users', rows);
  } catch (err) {
    res.status(500).json({ action: 'view', status: 'error', message: err.message });
  }
});

// GET 1 user theo id
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Users WHERE UserId = ?', [req.params.id]);
    if (!rows.length) {
      return res.status(404).json({ action: 'view', status: 'not_found' });
    }
    sendApi(res, 'view', 'success', 'user', rows[0]);
  } catch (err) {
    res.status(500).json({ action: 'view', status: 'error', message: err.message });
  }
});

// POST thêm user
router.post('/', async (req, res) => {
  try {
    const { FullName, Address, RegistrationDate } = req.body;
    const [result] = await pool.query(
      'INSERT INTO Users (FullName, Address, RegistrationDate) VALUES (?,?,?)',
      [FullName, Address, RegistrationDate]
    );
    const [rows] = await pool.query('SELECT * FROM Users WHERE UserId = ?', [result.insertId]);
    sendApi(res, 'add', 'success', 'user', rows[0]);
  } catch (err) {
    res.status(500).json({ action: 'add', status: 'error', message: err.message });
  }
});

// PUT cập nhật user
router.put('/:id', async (req, res) => {
  try {
    const { FullName, Address, RegistrationDate } = req.body;
    await pool.query(
      'UPDATE Users SET FullName = ?, Address = ?, RegistrationDate = ? WHERE UserId = ?',
      [FullName, Address, RegistrationDate, req.params.id]
    );
    const [rows] = await pool.query('SELECT * FROM Users WHERE UserId = ?', [req.params.id]);
    sendApi(res, 'update', 'success', 'user', rows[0]);
  } catch (err) {
    res.status(500).json({ action: 'update', status: 'error', message: err.message });
  }
});

// DELETE xoá user
router.delete('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Users WHERE UserId = ?', [req.params.id]);
    if (!rows.length) {
      return res.status(404).json({ action: 'delete', status: 'not_found' });
    }
    await pool.query('DELETE FROM Users WHERE UserId = ?', [req.params.id]);
    sendApi(res, 'delete', 'success', 'user', rows[0]);
  } catch (err) {
    res.status(500).json({ action: 'delete', status: 'error', message: err.message });
  }
});

module.exports = router;
