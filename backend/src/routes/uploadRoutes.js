import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { pool } from '../config/db.js';

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

/**
 * POST /api/upload
 * Stores uploaded image in Hostinger MySQL `media` table
 */
router.post('/', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file uploaded.' });
    }
    if (!pool) {
      return res.status(503).json({ success: false, message: 'Database not connected.' });
    }

    const ext = path.extname(req.file.originalname || '').toLowerCase() || '.jpg';
    const base = path
      .basename(req.file.originalname || 'image', ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 60);
    const filename = `${Date.now()}-${base}${ext}`;

    const [result] = await pool.execute(
      'INSERT INTO media (filename, mimetype, data) VALUES (?, ?, ?)',
      [filename, req.file.mimetype || 'image/jpeg', req.file.buffer]
    );

    const backendBase = (process.env.BACKEND_URL || 'https://api.taxi-in-tirupati.com').replace(/\/+$/, '');
    const imageUrl = `${backendBase}/api/upload/${result.insertId}/${filename}`;

    res.status(200).json({
      success: true,
      message: 'Image uploaded successfully to Hostinger MySQL.',
      url: imageUrl,
      public_id: String(result.insertId),
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ success: false, message: error.message || 'Error uploading image.' });
  }
});

/**
 * GET /api/upload/:id/:filename?
 * Serves image directly from Hostinger MySQL `media` table
 */
router.get('/:id/:filename?', async (req, res) => {
  try {
    if (!pool) return res.status(503).send('Database not connected');
    const [rows] = await pool.execute('SELECT mimetype, data FROM media WHERE id = ? LIMIT 1', [req.params.id]);
    if (!rows || rows.length === 0) return res.status(404).send('Image not found');

    res.setHeader('Content-Type', rows[0].mimetype);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.send(rows[0].data);
  } catch (error) {
    console.error('Media fetch error:', error);
    res.status(500).send('Error loading image');
  }
});

export default router;
