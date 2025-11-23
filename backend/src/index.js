const express = require('express');
require('dotenv').config();
const app = express();
const PORT = process.env.PORT || 5000;
const sequelize = require('./db');

app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/employees', require('./routes/employees'));
app.use('/api/teams', require('./routes/teams'));
app.use('/api/logs', require('./routes/logs'));

// Test route
app.get('/', (req, res) => res.send('Backend running!'));

// Start server
sequelize.authenticate()
  .then(() => {
    console.log('Database connected successfully.');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error('Database connection failed:', err));

