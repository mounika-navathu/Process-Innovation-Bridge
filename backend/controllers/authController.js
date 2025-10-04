const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';


exports.register = async (req, res) => {
try {
const { name, email, password } = req.body;
const hashed = await bcrypt.hash(password, 10);
const u = new User({ name, email, password: hashed });
await u.save();
res.json({ ok: true });
} catch (err) {
res.status(400).json({ error: err.message });
}
};


exports.login = async (req, res) => {
try {
const { email, password } = req.body;
const u = await User.findOne({ email });
if (!u) return res.status(400).json({ error: 'Invalid' });
const match = await bcrypt.compare(password, u.password);
if (!match) return res.status(400).json({ error: 'Invalid' });
const token = jwt.sign({ id: u._id, email: u.email }, JWT_SECRET, { expiresIn: '7d' });
res.json({ token });
} catch (err) {
res.status(500).json({ error: err.message });
}
};