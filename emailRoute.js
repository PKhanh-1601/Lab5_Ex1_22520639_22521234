
const express = require('express');
const nodemailer = require('nodemailer');
const router = express.Router();
const { sendApi } = require('./helpers');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

router.post('/send-email', async (req, res) => {
  try {
    const { email, subject, message } = req.body;
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject,
      text: message,
    });
    sendApi(res, 'send_email', 'success', 'email', { email, subject });
  } catch (err) {
    res.status(500).json({ action: 'send_email', status: 'error', message: err.message });
  }
});

module.exports = router;
