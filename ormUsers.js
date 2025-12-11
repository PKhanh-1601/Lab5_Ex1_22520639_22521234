// routes/ormUsers.js
const express = require('express');
const router = express.Router();
const User = require('../models/user');
const { sendApi } = require('../helpers');

router.get('/', async (req, res) => {
  try {
    const users = await User.findAll();
    sendApi(res, 'view', 'success', 'users', users);
  } catch (err) {
    res.status(500).json({ action: 'view', status: 'error', message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ action: 'view', status: 'not_found' });
    sendApi(res, 'view', 'success', 'user', user);
  } catch (err) {
    res.status(500).json({ action: 'view', status: 'error', message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const user = await User.create(req.body);
    sendApi(res, 'add', 'success', 'user', user);
  } catch (err) {
    res.status(500).json({ action: 'add', status: 'error', message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ action: 'update', status: 'not_found' });
    await user.update(req.body);
    sendApi(res, 'update', 'success', 'user', user);
  } catch (err) {
    res.status(500).json({ action: 'update', status: 'error', message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ action: 'delete', status: 'not_found' });
    await user.destroy();
    sendApi(res, 'delete', 'success', 'user', user);
  } catch (err) {
    res.status(500).json({ action: 'delete', status: 'error', message: err.message });
  }
});

module.exports = router;
