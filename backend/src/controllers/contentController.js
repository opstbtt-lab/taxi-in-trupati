import { pool } from '../config/db.js';

// --- FLEETS ---
export const getFleets = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM fleets ORDER BY created_at ASC');
    res.json({ success: true, count: rows.length, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createFleet = async (req, res) => {
  try {
    const v = req.body;
    const id = v.id || `vehicle-${Date.now()}`;
    await pool.execute(
      `INSERT INTO fleets (
        id, name, category, seats, bags, image, local, local_long,
        local_km_short, local_km_long, extra_hr, outstation, minimum, fuel, features, \`use\`, slug
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, v.name, v.category ?? null, v.seats ?? null, v.bags ?? null, v.image ?? null,
        v.local ?? null, v.localLong || v.local_long || null,
        v.localKmShort || v.local_km_short || '80 km',
        v.localKmLong || v.local_km_long || '150 km',
        v.extraHr || v.extra_hr || null, v.outstation ?? null,
        v.minimum ?? null, v.fuel ?? null, JSON.stringify(v.features || []),
        v.use ?? null, v.slug || ''
      ]
    );
    const [rows] = await pool.execute('SELECT * FROM fleets WHERE id = ?', [id]);
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateFleet = async (req, res) => {
  try {
    const { id } = req.params;
    const v = req.body;
    await pool.execute(
      `UPDATE fleets SET
        name = COALESCE(?, name),
        category = COALESCE(?, category),
        seats = COALESCE(?, seats),
        bags = COALESCE(?, bags),
        image = COALESCE(?, image),
        local = COALESCE(?, local),
        local_long = COALESCE(?, local_long),
        extra_hr = COALESCE(?, extra_hr),
        outstation = COALESCE(?, outstation),
        minimum = COALESCE(?, minimum),
        fuel = COALESCE(?, fuel),
        features = COALESCE(?, features),
        \`use\` = COALESCE(?, \`use\`),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?`,
      [
        v.name ?? null, v.category ?? null, v.seats ?? null, v.bags ?? null, v.image ?? null,
        v.local ?? null, v.localLong ?? v.local_long ?? null, v.extraHr ?? v.extra_hr ?? null,
        v.outstation ?? null, v.minimum ?? null, v.fuel ?? null,
        v.features !== undefined ? JSON.stringify(v.features) : null,
        v.use ?? null, id
      ]
    );
    const [rows] = await pool.execute('SELECT * FROM fleets WHERE id = ?', [id]);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteFleet = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM fleets WHERE id = ?', [id]);
    res.json({ success: true, message: 'Vehicle deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// --- TOURS ---
export const getTours = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM tours ORDER BY id ASC');
    res.json({ success: true, count: rows.length, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createTour = async (req, res) => {
  try {
    const t = req.body;
    const [result] = await pool.execute(
      'INSERT INTO tours (title, duration, route, price, image, prices) VALUES (?, ?, ?, ?, ?, ?)',
      [
        t.title || t[0],
        t.duration || t[1] || null,
        t.route || t[2] || null,
        t.price || t[3] || null,
        t.image || t[4] || null,
        JSON.stringify(t.prices || [])
      ]
    );
    const [rows] = await pool.execute('SELECT * FROM tours WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateTour = async (req, res) => {
  try {
    const { id } = req.params;
    const t = req.body;
    await pool.execute(
      `UPDATE tours SET
        title = COALESCE(?, title),
        duration = COALESCE(?, duration),
        route = COALESCE(?, route),
        price = COALESCE(?, price),
        image = COALESCE(?, image),
        prices = COALESCE(?, prices),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?`,
      [
        t.title ?? t[0] ?? null,
        t.duration ?? t[1] ?? null,
        t.route ?? t[2] ?? null,
        t.price ?? t[3] ?? null,
        t.image ?? t[4] ?? null,
        t.prices !== undefined ? JSON.stringify(t.prices || []) : null,
        id
      ]
    );
    const [rows] = await pool.execute('SELECT * FROM tours WHERE id = ?', [id]);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteTour = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM tours WHERE id = ?', [id]);
    res.json({ success: true, message: 'Tour deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// --- DESTINATIONS ---
export const getDestinations = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM destinations ORDER BY created_at ASC');
    res.json({ success: true, count: rows.length, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createDestination = async (req, res) => {
  try {
    const d = req.body;
    const slug = d.slug || d[0] || d.name?.toLowerCase().replace(/\s+/g, '-');
    await pool.execute(
      `INSERT INTO destinations (slug, name, \`desc\`, image, price)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         name = VALUES(name),
         \`desc\` = VALUES(\`desc\`),
         image = VALUES(image),
         price = VALUES(price),
         updated_at = CURRENT_TIMESTAMP`,
      [slug, d.name || d[1], d.desc || d[2] || null, d.image || d[3] || null, d.price || d[4] || null]
    );
    const [rows] = await pool.execute('SELECT * FROM destinations WHERE slug = ?', [slug]);
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateDestination = async (req, res) => {
  try {
    const { slug } = req.params;
    const d = req.body;
    await pool.execute(
      `UPDATE destinations SET
        name = COALESCE(?, name),
        \`desc\` = COALESCE(?, \`desc\`),
        image = COALESCE(?, image),
        price = COALESCE(?, price),
        updated_at = CURRENT_TIMESTAMP
      WHERE slug = ?`,
      [d.name ?? d[1] ?? null, d.desc ?? d[2] ?? null, d.image ?? d[3] ?? null, d.price ?? d[4] ?? null, slug]
    );
    const [rows] = await pool.execute('SELECT * FROM destinations WHERE slug = ?', [slug]);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteDestination = async (req, res) => {
  try {
    const { slug } = req.params;
    await pool.execute('DELETE FROM destinations WHERE slug = ?', [slug]);
    res.json({ success: true, message: 'Destination deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// --- BLOGS ---
export const getBlogs = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM blogs ORDER BY created_at DESC');
    res.json({ success: true, count: rows.length, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createBlog = async (req, res) => {
  try {
    const b = req.body;
    const id = b.id || `blog-${Date.now()}`;
    const slug = b.slug || b.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    await pool.execute(
      `INSERT INTO blogs (
        id, slug, title, category, author, date, read_time,
        image, snippet, full_content, highlights, quick_facts, tags, views, featured
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, slug, b.title, b.category || 'Pilgrimage',
        b.author || 'Balaji Travels', b.date || '2026', b.readTime || b.read_time || '5 MIN READ',
        b.image ?? null, b.snippet ?? null, JSON.stringify(b.fullContent || b.full_content || {}),
        JSON.stringify(b.highlights || []), JSON.stringify(b.quickFacts || b.quick_facts || {}),
        JSON.stringify(b.tags || []), b.views || '1,000+', b.featured ? 1 : 0
      ]
    );
    const [rows] = await pool.execute('SELECT * FROM blogs WHERE id = ?', [id]);
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const b = req.body;
    await pool.execute(
      `UPDATE blogs SET
        title = COALESCE(?, title),
        slug = COALESCE(?, slug),
        category = COALESCE(?, category),
        author = COALESCE(?, author),
        date = COALESCE(?, date),
        read_time = COALESCE(?, read_time),
        image = COALESCE(?, image),
        snippet = COALESCE(?, snippet),
        full_content = COALESCE(?, full_content),
        highlights = COALESCE(?, highlights),
        quick_facts = COALESCE(?, quick_facts),
        tags = COALESCE(?, tags),
        featured = COALESCE(?, featured),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ? OR slug = ?`,
      [
        b.title ?? null,
        b.slug ?? null,
        b.category ?? null,
        b.author ?? null,
        b.date ?? null,
        b.readTime ?? b.read_time ?? null,
        b.image ?? null,
        b.snippet ?? null,
        (b.fullContent ?? b.full_content) !== undefined ? JSON.stringify(b.fullContent ?? b.full_content) : null,
        b.highlights !== undefined ? JSON.stringify(b.highlights) : null,
        (b.quickFacts ?? b.quick_facts) !== undefined ? JSON.stringify(b.quickFacts ?? b.quick_facts) : null,
        b.tags !== undefined ? JSON.stringify(b.tags) : null,
        b.featured !== undefined ? (b.featured ? 1 : 0) : null,
        id,
        id
      ]
    );
    const [rows] = await pool.execute('SELECT * FROM blogs WHERE id = ? OR slug = ? LIMIT 1', [id, id]);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM blogs WHERE id = ? OR slug = ?', [id, id]);
    res.json({ success: true, message: 'Blog post deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// --- CAB ROUTES & SERVICE PAGES READ APIs ---
export const getCabRoutes = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM cab_routes ORDER BY created_at ASC');
    res.json({ success: true, count: rows.length, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getServicePages = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM service_pages ORDER BY created_at ASC');
    res.json({ success: true, count: rows.length, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// --- REVIEWS ---
export const getReviews = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM reviews ORDER BY id DESC');
    res.json({ success: true, count: rows.length, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createReview = async (req, res) => {
  try {
    const { name, rating = 5, date = 'Recently', text, source = 'Google review' } = req.body;
    if (!name || !text) {
      return res.status(400).json({ success: false, message: 'Name and review text are required.' });
    }
    const [result] = await pool.execute(
      'INSERT INTO reviews (name, rating, date, text, source) VALUES (?, ?, ?, ?, ?)',
      [name, Number(rating) || 5, date, text, source]
    );
    const [rows] = await pool.execute('SELECT * FROM reviews WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, rating, date, text, source } = req.body;
    await pool.execute(
      `UPDATE reviews SET
        name = COALESCE(?, name),
        rating = COALESCE(?, rating),
        date = COALESCE(?, date),
        text = COALESCE(?, text),
        source = COALESCE(?, source),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?`,
      [name ?? null, rating !== undefined ? Number(rating) : null, date ?? null, text ?? null, source ?? null, id]
    );
    const [rows] = await pool.execute('SELECT * FROM reviews WHERE id = ?', [id]);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM reviews WHERE id = ?', [id]);
    res.json({ success: true, message: 'Review deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
