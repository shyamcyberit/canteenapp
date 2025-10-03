import pool from './utils/db.js';

console.log('🛠️ Running database migrations...');

async function migrate() {
  try {
    // 1. Create users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        employee_id VARCHAR(50) UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role VARCHAR(10) CHECK (role IN ('admin', 'user')) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Created table: users');

    // 2. Create meals table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS meals (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        date DATE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Created table: meals');

    // 3. Create menu_items table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS menu_items (
        id SERIAL PRIMARY KEY,
        meal_id INTEGER REFERENCES meals(id) ON DELETE CASCADE,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        price NUMERIC(10, 2) NOT NULL
      );
    `);
    console.log('✅ Created table: menu_items');

    // 4. Create orders table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status VARCHAR(20) DEFAULT 'pending'
      );
    `);
    console.log('✅ Created table: orders');

    // 5. Create order_items table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id SERIAL PRIMARY KEY,
        order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
        menu_item_id INTEGER REFERENCES menu_items(id),
        quantity INTEGER NOT NULL
      );
    `);
    console.log('✅ Created table: order_items');

    // Seed default admin user if not exists
    const bcrypt = await import('bcryptjs');
    const hashed = await bcrypt.hash('admin@123', 10);
    const res = await pool.query(
      `SELECT * FROM users WHERE employee_id = 'admin'`
    );

    if (res.rowCount === 0) {
      await pool.query(
        `INSERT INTO users (name, employee_id, password, role)
         VALUES ('Admin', 'admin', $1, 'admin')`,
        [hashed]
      );
      console.log('👑 Seeded admin: admin / admin@123');
    } else {
      console.log('ℹ️ Admin already seeded');
    }

    console.log('🎉 All migrations complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Migration failed:', err);
    process.exit(1);
  }
}

migrate();
