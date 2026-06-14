const db = require('../config/db');

// 1. Create a New Ticket
const createTicket = async (req, res) => {
  try {
    const { title, description, priority, project_id, assigned_to } = req.body;

    // Validation
    if (!title || !project_id) {
      return res
        .status(400)
        .json({ error: 'Title and project_id are required!' });
    }

    const insertQuery = `
            INSERT INTO tickets (title, description, priority, project_id, assigned_to) 
            VALUES ($1, $2, $3, $4, $5) 
            RETURNING *;
        `;

    // If assigned_to is not provided by the frontend, it will be undefined, and Postgres will automatically set it to NULL
    const result = await db.query(insertQuery, [
      title,
      description,
      priority,
      project_id,
      assigned_to,
    ]);

    res.status(201).json({
      message: 'Ticket created successfully!',
      ticket: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error creating ticket',
      details: error.message,
    });
  }
};

// 2. Get Tickets with Pagination & Search (Highly Optimized)
const getProjectTickets = async (req, res) => {
  try {
    const projectId = req.params.projectId;

    // 1. Get query parameters from the URL (set default values if not provided)
    // parseInt is necessary because everything from the URL comes in String (text) format
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';

    // 2. Calculate offset (which row index to start fetching data from)
    const offset = (page - 1) * limit;

    // 3. Use the ILIKE keyword for case-insensitive search
    const query = `
            SELECT 
                tickets.id AS ticket_id,
                tickets.title,
                tickets.status,
                tickets.priority,
                projects.name AS project_name,
                users.name AS assignee_name
            FROM tickets
            JOIN projects ON tickets.project_id = projects.id
            LEFT JOIN users ON tickets.assigned_to = users.id
            WHERE tickets.project_id = $1 AND tickets.title ILIKE $2
            ORDER BY tickets.created_at DESC
            LIMIT $3 OFFSET $4;
        `;

    // To search in SQL, '%' wildcards need to be added before and after the query
    const searchParam = `%${search}%`;

    // The order in the array must match the order of $1, $2, $3, $4 in the query
    const result = await db.query(query, [
      projectId,
      searchParam,
      limit,
      offset,
    ]);

    res.status(200).json({
      message: 'Tickets fetched successfully',
      currentPage: page,
      ticketsReturned: result.rows.length,
      tickets: result.rows,
    });
  } catch (error) {
    res
      .status(500)
      .json({
        error: 'Error fetching tickets',
        details: error.message,
      });
  }
};

module.exports = {
  createTicket,
  getProjectTickets,
};
