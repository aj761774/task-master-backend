const pool = require('./config/db');

const createUsersTableQuery = `
    DROP TABLE IF EXISTS users;

    CREATE TABLE users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
`;

const setupDatabase = async () => {
  try {
    await pool.query(createUsersTableQuery);
    console.log('New User table has been created with security fields successfully!');
  } catch (error) {
    console.error('Error creating user table:', error);
  } finally {
    pool.end();
  }
};

setupDatabase();
