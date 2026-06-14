const express = require('express');
const {
  registerUsser,
  loginUser,
  getUserProfile,
} = require('../controllers/userController');
const { protectRoute } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUsser);
router.post('/login', loginUser);

// protected routes
router.get('/profile', protectRoute, getUserProfile);

module.exports = router;
