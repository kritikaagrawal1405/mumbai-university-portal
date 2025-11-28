const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const chatRoutes = require('./routes/chat');

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  trustProxy: false, // Set to true if behind a proxy
  standardHeaders: true,
  legacyHeaders: false
});
app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// MongoDB connection with fallback
let dbConnected = false;

const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/college-admission-chatbot';

mongoose.connect(mongoUri, {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
})
.then(() => {
  console.log('✅ MongoDB connected successfully');
  dbConnected = true;
})
.catch(err => {
  console.error('❌ MongoDB connection error:', err.message);
  if (mongoUri.includes('mongodb+srv')) {
    console.error('\n⚠️  If using MongoDB Atlas (+srv), check:');
    console.error('   1. IP whitelist in Atlas cluster settings (add your current IP)');
    console.error('   2. Database user credentials are correct');
    console.error('   3. Network connectivity to MongoDB Atlas');
    console.error('\n   For local development, use: mongodb://localhost:27017/college-admission-chatbot\n');
  }
  console.log('Continuing without database connection...');
  dbConnected = false;
});

if (!process.env.CEREBRAS_API_KEY) {
  console.warn('\n⚠️  Warning: CEREBRAS_API_KEY is not set in environment variables.');
  console.warn('   The chatbot will not be able to generate AI responses.\n');
}

// Middleware to check database connection only for routes that need it
const checkDbConnection = (req, res, next) => {
  // Only check DB connection for routes that actually need it
  const routesNeedingDB = ['/api/chat/conversations', '/api/chat/documents'];
  const needsDB = routesNeedingDB.some(route => req.path.startsWith(route));
  
  if (needsDB && !dbConnected) {
    return res.status(503).json({ 
      message: 'Service temporarily unavailable - Database connection failed',
      temporary: true
    });
  }
  next();
};

app.use(checkDbConnection);

// Routes
app.use('/api/chat', chatRoutes);

// Serve static files from React build
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;