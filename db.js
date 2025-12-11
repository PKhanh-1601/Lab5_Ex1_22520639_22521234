// db.js
require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

module.exports = pool;

function sendApi(res, action, status, key, data) {
  res.json({
    action,
    status,
    [key]: data,
  });
}

module.exports = { sendApi };
