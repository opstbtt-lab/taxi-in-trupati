import { pool } from '../config/db.js';

export const loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password are required.' });
    }

    if (!pool) {
      if (username === 'admin' && password === 'admin123') {
        return res.json({
          success: true,
          user: { username: 'admin', role: 'Administrator' },
          token: 'token_db_fallback_' + Date.now(),
        });
      }
      return res.status(401).json({ success: false, message: 'Invalid username or password.' });
    }

    const [admins] = await pool.execute(
      'SELECT id, username, password_hash, role FROM admins WHERE LOWER(username) = LOWER(?) LIMIT 1',
      [username.trim()]
    );

    if (!admins || admins.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid username or password.' });
    }

    const admin = admins[0];

    if (admin.password_hash !== password) {
      return res.status(401).json({ success: false, message: 'Invalid username or password.' });
    }

    return res.json({
      success: true,
      user: {
        id: admin.id,
        username: admin.username,
        role: admin.role,
      },
      token: `token_${admin.id}_${Date.now()}`,
    });
  } catch (error) {
    console.error('Error during admin login:', error);
    res.status(500).json({ success: false, message: 'Server error during login.' });
  }
};

export const updateAdminCredentials = async (req, res) => {
  try {
    const { currentUsername, newUsername, newPassword } = req.body;

    if (!newUsername || !newPassword) {
      return res.status(400).json({ success: false, message: 'New username and password are required.' });
    }

    if (!pool) {
      return res.status(503).json({ success: false, message: 'Database not connected.' });
    }

    const targetUser = currentUsername || 'admin';
    const [updateRes] = await pool.execute(
      'UPDATE admins SET username = ?, password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE LOWER(username) = LOWER(?)',
      [newUsername.trim(), newPassword, targetUser]
    );

    if (updateRes.affectedRows === 0) {
      await pool.execute(
        `INSERT INTO admins (username, password_hash, role)
         VALUES (?, ?, 'Administrator')
         ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)`,
        [newUsername.trim(), newPassword]
      );
    }

    const [rows] = await pool.execute(
      'SELECT id, username, role FROM admins WHERE LOWER(username) = LOWER(?) LIMIT 1',
      [newUsername.trim()]
    );

    return res.json({
      success: true,
      message: 'Credentials updated successfully in database.',
      user: rows[0],
    });
  } catch (error) {
    console.error('Error updating admin credentials:', error);
    res.status(500).json({ success: false, message: 'Server error updating credentials.' });
  }
};
