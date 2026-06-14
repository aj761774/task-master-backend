const db = require('../config/db');

const createProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    // The Magic Line: The JWT middleware attached this user object here
    const userId = req.user.id;

    if (!name) {
      return res.status(400).json({ error: 'Project name is required!' });
    }

    // $1 = name, $2 = description, $3 = userId
    const insertQuery = `
            INSERT INTO projects (name, description, user_id) 
            VALUES ($1, $2, $3) 
            RETURNING *;
        `;

    const result = await db.query(insertQuery, [name, description, userId]);

    res.status(201).json({
      message: 'Project created successfully!',
      project: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error creating project',
      details: error.message,
    });
  }
};

// 2. Get All Projects (Only for the logged-in user)
const getUserProjects = async (req, res) => {
  try {
    const userId = req.user.id;

    // SQL Query: Fetch only those projects where user_id matches the logged-in user
    // ORDER BY created_at DESC: Newest projects will appear first
    const query = `
            SELECT * FROM projects 
            WHERE user_id = $1 
            ORDER BY created_at DESC;
        `;

    const result = await db.query(query, [userId]);

    res.status(200).json({
      message: 'Projects fetched successfully',
      count: result.rows.length,
      projects: result.rows,
    });
  } catch (error) {
    res
      .status(500)
      .json({
        error: 'Error fetching projects',
        details: error.message,
      });
  }
};

module.exports = {
  createProject,
  getUserProjects,
};
