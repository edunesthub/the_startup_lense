const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const { connectDB } = require('./config/db');

// Route Imports
const userRoutes = require('./routes/userRoutes');
const startupRoutes = require('./routes/startupRoutes');
const feedRoutes = require('./routes/feedRoutes');

const app = express();
const PORT = process.env.PORT || 5001;

// Connect Database
connectDB();

// Middleware Setup
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// API Endpoints
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/startups', startupRoutes);
app.use('/api/v1/feed', feedRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'Startup Lens Microservice API', timestamp: new Date() });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(`[Server Error] ${err.stack}`);
  res.status(500).json({ success: false, error: err.message || 'Internal Server Error' });
});

// Start Express Listener
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`[Startup Lens API] Express server running on port ${PORT}`);
  });
}

module.exports = app;
