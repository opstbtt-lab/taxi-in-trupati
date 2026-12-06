import { pool } from '../config/db.js';

export const initializeDatabase = async () => {
  if (!pool) {
    console.warn('⚠️ Skipping DB table initialization: MySQL is not configured.');
    return;
  }

  try {
    // 1. Queries / Contact submissions table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS queries (
        id VARCHAR(100) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        email VARCHAR(255),
        \`from\` TEXT,
        \`to\` TEXT,
        date VARCHAR(50),
        trip VARCHAR(100),
        vehicle VARCHAR(100),
        passengers VARCHAR(50),
        message TEXT,
        status VARCHAR(50) DEFAULT 'Pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 2. Bookings table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS bookings (
        id INT AUTO_INCREMENT PRIMARY KEY,
        customer_name VARCHAR(255) NOT NULL,
        customer_email VARCHAR(255),
        customer_phone VARCHAR(50) NOT NULL,
        package_id VARCHAR(100),
        package_title VARCHAR(255),
        travel_date DATE,
        pickup_location TEXT,
        passengers INT DEFAULT 1,
        total_amount DECIMAL(10, 2),
        payment_status VARCHAR(50) DEFAULT 'unpaid',
        payment_txnid VARCHAR(255),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 3. Fleets table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS fleets (
        id VARCHAR(100) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(100),
        seats VARCHAR(50),
        bags VARCHAR(50),
        image TEXT,
        local VARCHAR(100),
        local_long VARCHAR(100),
        local_km_short VARCHAR(50),
        local_km_long VARCHAR(50),
        extra_hr VARCHAR(50),
        outstation VARCHAR(50),
        minimum VARCHAR(50),
        fuel VARCHAR(50),
        features JSON,
        \`use\` TEXT,
        slug VARCHAR(255),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 4. Tours table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS tours (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        duration VARCHAR(100),
        route TEXT,
        price VARCHAR(100),
        image TEXT,
        prices JSON,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 5. Destinations table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS destinations (
        slug VARCHAR(255) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        \`desc\` TEXT,
        image TEXT,
        price VARCHAR(100),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 6. Blogs table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS blogs (
        id VARCHAR(255) PRIMARY KEY,
        slug VARCHAR(255) UNIQUE NOT NULL,
        title VARCHAR(255) NOT NULL,
        category VARCHAR(100),
        author VARCHAR(255),
        date VARCHAR(100),
        read_time VARCHAR(50),
        image TEXT,
        snippet TEXT,
        full_content JSON,
        highlights JSON,
        quick_facts JSON,
        tags JSON,
        views VARCHAR(50),
        featured TINYINT(1) DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 7. Cab Routes table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS cab_routes (
        slug VARCHAR(255) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        short_title VARCHAR(255),
        image TEXT,
        distance VARCHAR(100),
        time VARCHAR(100),
        \`starting\` VARCHAR(100),
        route TEXT,
        highlights JSON,
        description TEXT,
        prices JSON,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 8. Service Pages table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS service_pages (
        slug VARCHAR(255) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        eyebrow VARCHAR(255),
        image TEXT,
        intro TEXT,
        why_title VARCHAR(255),
        why_intro TEXT,
        vehicles JSON,
        outstation TEXT,
        highlights JSON,
        feature_details JSON,
        package_note TEXT,
        steps JSON,
        faqs JSON,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 9. Payments table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS payments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        txnid VARCHAR(255) UNIQUE NOT NULL,
        easebuzz_id VARCHAR(255),
        amount DECIMAL(10, 2) NOT NULL,
        firstname VARCHAR(255) NOT NULL,
        email VARCHAR(255),
        phone VARCHAR(50) NOT NULL,
        productinfo TEXT NOT NULL,
        return_url TEXT,
        status VARCHAR(50) DEFAULT 'initiated',
        payment_mode VARCHAR(100),
        error_message TEXT,
        raw_response JSON,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 10. Admins table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS admins (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'Administrator',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 11. Media table for admin image uploads
    await pool.query(`
      CREATE TABLE IF NOT EXISTS media (
        id INT AUTO_INCREMENT PRIMARY KEY,
        filename VARCHAR(255) NOT NULL,
        mimetype VARCHAR(100) NOT NULL,
        data LONGBLOB NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 12. Reviews table for Google/customer reviews
    await pool.query(`
      CREATE TABLE IF NOT EXISTS reviews (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        rating INT DEFAULT 5,
        date VARCHAR(100) DEFAULT 'Recently',
        text TEXT NOT NULL,
        source VARCHAR(100) DEFAULT 'Google review',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    console.log('✅ Database tables verified/initialized successfully (MySQL).');
  } catch (error) {
    console.error('❌ Error initializing MySQL database tables:', error.message);
  }
};
