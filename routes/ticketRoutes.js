const express = require('express');
const {
  createTicket,
  getProjectTickets,
} = require('../controllers/ticketsController');
const { protectRoute } = require('../middleware/authMiddleware');

const router = express.Router();

// Create a new ticket
router.post('/', protectRoute, createTicket);

// Get all tickets for a specific project (projectId is a URL parameter)
router.get('/project/:projectId', protectRoute, getProjectTickets);

module.exports = router;
