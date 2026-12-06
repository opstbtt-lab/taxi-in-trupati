import { pool } from '../config/db.js';

export const createQuery = async (req, res) => {
  try {
    const {
      id,
      name,
      email,
      phone,
      service_type,
      message,
      from,
      to,
      date,
      trip,
      vehicle,
      passengers,
      status = 'Pending'
    } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ success: false, message: 'Name and phone are required.' });
    }

    if (!pool) {
      return res.status(503).json({ success: false, message: 'Database is not configured yet.' });
    }

    const queryId = id || `Q-${Date.now().toString().slice(-4)}`;
    const destination = to || service_type || null;
    const origin = from || null;
    const travelDate = date || null;
    const tripType = trip || null;
    const selectedVehicle = vehicle || null;
    const passengerCount = passengers ? String(passengers) : null;
    const queryEmail = email || null;
    const queryMessage = message || null;

    await pool.execute(
      `INSERT INTO queries (id, name, phone, email, \`from\`, \`to\`, date, trip, vehicle, passengers, message, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE status = VALUES(status), phone = VALUES(phone)`,
      [queryId, name, phone, queryEmail, origin, destination, travelDate, tripType, selectedVehicle, passengerCount, queryMessage, status]
    );

    const [rows] = await pool.execute('SELECT * FROM queries WHERE id = ?', [queryId]);

    res.status(201).json({
      success: true,
      message: 'Inquiry received successfully.',
      data: rows[0],
    });
  } catch (error) {
    console.error('Error in createQuery:', error);
    res.status(500).json({ success: false, message: 'Server error saving query.' });
  }
};

export const getAllQueries = async (req, res) => {
  try {
    if (!pool) {
      return res.status(503).json({ success: false, message: 'Database is not configured yet.' });
    }

    const [queries] = await pool.query('SELECT * FROM queries ORDER BY created_at DESC');

    res.status(200).json({ success: true, count: queries.length, data: queries });
  } catch (error) {
    console.error('Error in getAllQueries:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving queries.' });
  }
};

export const updateQueryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await pool.execute('UPDATE queries SET status = ? WHERE id = ?', [status, id]);
    const [rows] = await pool.execute('SELECT * FROM queries WHERE id = ?', [id]);
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteQuery = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM queries WHERE id = ?', [id]);
    res.json({ success: true, message: 'Query deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
