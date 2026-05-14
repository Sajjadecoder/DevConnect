require('dotenv').config();
const express = require('express');
const { sequelize } = require('./models/index.js');

const authRoutes    = require('./routes/authRoutes.js');
const projectRoutes = require('./routes/projectRoutes.js');
const bidRoutes     = require('./routes/bidRoutes.js');

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use('/auth',     authRoutes);
app.use('/projects', projectRoutes);
app.use('/bids',     bidRoutes);

app.get('/', (_, res) => res.json({ status: 'DevConnect-Lite running' }));

sequelize.sync({ alter: true })
  .then(() => {
    console.log('SQLite connected & models synced');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('DB connection failed:', err.message);
    process.exit(1);
  });