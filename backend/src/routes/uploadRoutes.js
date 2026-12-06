import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import os from 'os';

const router = Router();

const uploadDir =
  process.env.UPLOAD_DIR ||
  path.join(os.homedir(), 'domains', 'taxi-in-tirupati.com', 'public_html', 'uploads');

const publicBaseUrl = (process.env.PUBLIC_UPLOAD_URL || 'https://taxi-in-tirupati.com/uploads').replace(/\/+$/, '');

fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.jpg';
    const base = path
      .basename(file.originalname || 'image', ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 60);
    cb(null, `${Date.now()}-${base}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
});

/**
 * POST /api/upload
 * Expects multipart form-data with field name "image"
 */
router.post('/', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file uploaded.' });
    }

    const imageUrl = `${publicBaseUrl}/${req.file.filename}`;

    res.status(200).json({
      success: true,
      message: 'Image uploaded successfully to Hostinger.',
      url: imageUrl,
      public_id: req.file.filename,
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ success: false, message: error.message || 'Error uploading image.' });
  }
});

export default router;
