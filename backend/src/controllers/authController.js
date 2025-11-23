// src/controllers/authController.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User, Organisation } = require('../models');

exports.register = async (req, res) => {
  const { orgName, adminName, email, password } = req.body;
  try {
    // 1. Create organisation
    const organisation = await Organisation.create({ name: orgName });

    // 2. Hash password
    const password_hash = await bcrypt.hash(password, 10);

    // 3. Create admin user
    const user = await User.create({
      name: adminName,
      email,
      password_hash,
      organisation_id: organisation.id
    });

    // 4. Generate JWT token
    const token = jwt.sign(
      { userId: user.id, orgId: organisation.id },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ error: 'User not found' });

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(400).json({ error: 'Invalid password' });

    const token = jwt.sign(
      { userId: user.id, orgId: user.organisation_id },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
