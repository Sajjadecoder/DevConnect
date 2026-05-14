const bcrypt = require('bcrypt');
const jwt    = require('jsonwebtoken');
const { User } = require('../models/index.js');

const SALT_ROUNDS = 10;

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

async function signupUser(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ error: 'name, email, and password are required' });

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ error: 'Email already registered' });

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    const user   = await User.create({ name, email, password: hashed, role: 'user' });
    return res.status(201).json({ message: 'User registered', token: signToken(user) });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function signupDeveloper(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ error: 'name, email, and password are required' });

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ error: 'Email already registered' });

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    const dev    = await User.create({ name, email, password: hashed, role: 'developer' });
    return res.status(201).json({ message: 'Developer registered', token: signToken(dev) });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'email and password are required' });

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    return res.json({ message: 'Login successful', token: signToken(user), role: user.role });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = { signupUser, signupDeveloper, login };