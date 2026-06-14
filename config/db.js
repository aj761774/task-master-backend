const { Pool } = require('pg');
require('dotenv').config();

// we are using neon.tech postgres cloud database
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // SSL is required for cloud database connection
  },
});

// Simple function to test the database connection
pool.connect((err, client, release) => {
  if (err) {
    console.error('Database connection failed:', err.stack);
  } else {
    console.log('PostgreSQL Database successfully connected!');
  }
  if (client) release(); // Connection is released back to the pool after use
});

module.exports = pool;
