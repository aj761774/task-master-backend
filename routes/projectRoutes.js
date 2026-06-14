const express = require('express');
const {
  createProject,
  getUserProjects,
} = require('../controllers/projectController');
// Don't forget to protect the routes using middleware!
const { protectRoute } = require('../middleware/authMiddleware');

const router = express.Router();

// Check authentication using protectRoute middleware before accessing routes
router.post('/', protectRoute, createProject);
router.get('/', protectRoute, getUserProjects);

module.exports = router;
