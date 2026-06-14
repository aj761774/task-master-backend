const pool = require('./config/db');

const createTicketsTableQuery = `
    CREATE TABLE IF NOT EXISTS tickets (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        status VARCHAR(50) DEFAULT 'TODO',
        priority VARCHAR(50) DEFAULT 'MEDIUM',
        project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
        assigned_to INTEGER REFERENCES users(id) ON DELETE SET NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
`;

const setupDatabase = async () => {
  try {
    await pool.query(createTicketsTableQuery);
    console.log('Tickets table created successfully!');
  } catch (error) {
    console.error('Error creating tickets table:', error);
  } finally {
    pool.end();
  }
};

setupDatabase();
