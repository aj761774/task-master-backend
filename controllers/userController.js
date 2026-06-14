const bcrypt = require('bcrypt');
const db = require('../config/db');
const jwt = require('jsonwebtoken');

const registerUsser = async (req, res) => {
  try {
    const name = req.body.name?.trim?.();
    const email = req.body.email?.trim?.();
    const password = req.body.password?.trim?.();
    if (!name.trim() || !email || !password) {
      return res.status(400).json({ message: 'Invalid request' });
    }

    const existingUser = await db.query(
      `SELECT * from users WHERE email = $1`,
      [email]
    );
    if (existingUser.rows?.length > 0) {
      // 409 Conflict status code
      return res.status(409).json({ message: 'User already exist' });
    }

    const saltRounds = 10;
    const hashPassword = await bcrypt.hash(password, saltRounds);

    const inserUserQuery = `
    INSERT INTO users (name, email, password)
    VALUES ($1, $2, $3)
    RETURNING id, name, email, role, created_at
  `;

    const result = await db.query(inserUserQuery, [name, email, hashPassword]);

    res.status(201).json({
      message: 'User registered successfully!',
      user: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration Failed', details: error });
  }
};

const loginUser = async (req, res) => {
  try {
    const email = req.body?.email?.trim?.();
    const password = req.body?.password?.trim();

    if (!email || !password) {
      res.status(400).json({ message: 'Invalid request' });
    }

    const result = await db.query(`SELECT * FROM users WHERE email = $1`, [
      email,
    ]);

    if (result.rows?.length === 0) {
      res.status(401).message('Invalid email or password');
    }

    const user = result.rows[0];

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      res.status(401).message('Invalid email or password');
    }

    const jwtPayload = { id: user.id, role: user.role };

    const token = await jwt.sign(jwtPayload, process.env.JWT_SECRET, {
      expiresIn: '1d', // Token will expire in 1 day
    });

    res.status(200).json({
      message: 'Login successful!',
      token: token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ error: 'Error occurred during login', details: error.message });
  }
};

const getUserProfile = async (req, res) => {
  try {
    // req.user is obtained from authMiddleware!
    const userId = req.user.id;

    // Fetching full details of this user from the database (excluding password)
    const query = `SELECT id, name, email, role, created_at FROM users WHERE id = $1`;
    const result = await db.query(query, [userId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({
      message: 'Profile data fetched successfully',
      user: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ error: 'Profile fetch error !' });
  }
};

module.exports = {
  registerUsser,
  loginUser,
  getUserProfile,
};
