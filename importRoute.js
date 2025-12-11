// importRoute.js
const express = require('express');
const axios = require('axios');
const ExternalUser = require('./models/externalUser');
const sequelize = require('./orm');
const { sendApi } = require('./helpers');

const router = express.Router();

router.get('/import-external-users', async (req, res) => {
  try {
    await sequelize.sync();   // đảm bảo bảng tồn tại, không dùng force
    const response = await axios.get('https://jsonplaceholder.typicode.com/users');
    const users = response.data;

    const created = [];
    for (const u of users) {
      const user = await ExternalUser.upsert({
        id: u.id,
        name: u.name,
        username: u.username,
        email: u.email,
        phone: u.phone,
        website: u.website,
      });
      created.push(user[0]);
    }

    sendApi(res, 'import_users', 'success', 'externalUsers', created);
  } catch (err) {
    res.status(500).json({ action: 'import_users', status: 'error', message: err.message });
  }
});

module.exports = router;
