// imageRoute.js
const express = require('express');
const multer = require('multer');
const path = require('path');
const { sendApi } = require('./helpers');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads'),
  filename: (req, file, cb) =>
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1e9) + path.extname(file.originalname)),
});

const upload = multer({ storage });

// upload 1 ảnh
router.post('/upload-image', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ action: 'upload_image', status: 'error', message: 'No file' });
  }
  sendApi(res, 'upload_image', 'success', 'image', {
    filename: req.file.filename,
    url: `/images/${req.file.filename}`,
  });
});

// hiển thị ảnh
router.get('/images/:filename', (req, res) => {
  const filePath = path.join(__dirname, 'uploads', req.params.filename);
  res.sendFile(filePath);
});

module.exports = router;
