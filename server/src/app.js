const express = require('express');
const cors = require('cors');
const { consoleLogger, fileLogger } = require('./middleware/logger');

const app = express();

app.use(cors());
app.use(express.json());
app.use(consoleLogger);
app.use(fileLogger);

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/opportunities', require('./routes/opportunityRoutes'));
app.use('/api/signups', require('./routes/signupRoutes'));
app.use('/api/hours', require('./routes/hoursRoutes'));
app.use('/api/ratings', require('./routes/ratingRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found.` });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong on the server.' });
});

module.exports = app;