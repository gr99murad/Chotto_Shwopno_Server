// src/app.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const apiRoutes = require('./routes'); // Main router for /api
const errorHandler = require('./middlewares/error.middleware');
const { testConnection, ensureDefaultAdmin } = require('./config/db.config');
const { initializeMailer } = require('./utils/mailer');

dotenv.config();

const app = express();

// Initialize database connection, default admin, and mailer
(async () => {
  try {
    await testConnection();
    await ensureDefaultAdmin();
    await initializeMailer();
  } catch (err) {
    console.error('Startup error:', err);
  }
})();

// --- Core Security & Infra Middlewares ---
app.use(
  helmet({
    // If you serve any inline scripts/styles (e.g., from templates), you might need to configure CSP properly.
    contentSecurityPolicy: process.env.ENABLE_CSP === 'true' ? undefined : false,
  })
);

// Rate Limiting (apply before other middlewares for API routes)
const apiLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000, 10), // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || 200, 10), // per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.',
  },
});
app.use('/api/', apiLimiter);

// --- CORS ---
const allowedOriginsEnv = process.env.CORS_ORIGIN;
let allowedOrigins = allowedOriginsEnv
  ? allowedOriginsEnv.split(',').map((o) => o.trim())
  : [];

// In development, allow common localhost origins automatically
if (process.env.NODE_ENV !== 'production') {
  allowedOrigins = [
    ...new Set([
      ...allowedOrigins,
      'http://localhost:3000',
      'http://localhost:5173',
      'http://127.0.0.1:3000',
      'http://127.0.0.1:5173',
    ]),
  ];
}

const corsOptions = {
  origin: (origin, callback) => {
    // Allow non-browser clients (no origin) and whitelisted origins
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    console.warn(`CORS blocked origin: ${origin}`);
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

// --- Body Parsers ---
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// --- Static Files ---
// Serve files from public/uploads, accessible via /uploads URL path
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// --- API Routes ---
app.use('/api', apiRoutes); // Mount all routes defined in src/routes/index.js under /api

// --- Health & Base Routes ---
app.get('/', (req, res) => {
  res.status(200).send('Chotto Showpno API is up and running! 🎉');
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', timestamp: new Date().toISOString() });
});

app.get('/favicon.ico', (req, res) => res.status(204).end());

// --- 404 Handler ---
app.use((req, res, next) => {
  const error = new Error(`Resource not found at ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

// --- Global Error Handler (last) ---
app.use(errorHandler);

module.exports = app;
