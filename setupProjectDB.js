const pool = require('./config/db');

const createProjectsTableQuery = `
    CREATE TABLE IF NOT EXISTS projects (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
`;

const setupDatabase = async () => {
  try {
    await pool.query(createProjectsTableQuery);
    console.log('Project table created successfully');
  } catch (error) {
    console.log('Failed to create projects table', error);
  }
};

setupDatabase();
