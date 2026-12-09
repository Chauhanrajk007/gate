const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const curriculumRoutes = require('./routes/curriculumRoutes');
const learningRoutes = require('./routes/learningRoutes');
const practiceRoutes = require('./routes/practiceRoutes');
const progressRoutes = require('./routes/progressRoutes');

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || true,
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'GATE PYQ Lab API' });
});

// Ensure MongoDB Atlas is connected on serverless invocations (cached across requests)
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

app.use('/api/auth', authRoutes);
app.use('/api', curriculumRoutes);
app.use('/api', learningRoutes);
app.use('/api', practiceRoutes);
app.use('/api/progress', progressRoutes);

app.use((err, req, res, next) => {
  console.error('Unhandled API error:', err);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

module.exports = app;
