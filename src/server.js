// src/server.js
const app = require('./app');
const dotenv = require('dotenv');

dotenv.config();

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
    //console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
   // console.log(`🔗 Allowed CORS origins: ${process.env.CORS_ORIGIN || 'Default (check code)'}`);
    console.log(`API base URL: http://localhost:${PORT}/api/v1`);
});

// Graceful shutdown
const signals = {
  'SIGHUP': 1,
  'SIGINT': 2,
  'SIGTERM': 15
};

const shutdown = (signal, value) => {
  console.log(`\n👋 Received ${signal}. Shutting down gracefully...`);
  server.close(() => {
    console.log('✅ Server closed. Exiting process.');
    process.exit(128 + value);
  });
};

Object.keys(signals).forEach((signal) => {
  process.on(signal, () => {
    shutdown(signal, signals[signal]);
  });
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('🔥 Unhandled Rejection at:', promise, 'reason:', reason);
    // Optionally, close server and exit
    // shutdown('unhandledRejection', 1);
});

process.on('uncaughtException', (error) => {
    console.error('💥 Uncaught Exception:', error);
    // Optionally, close server and exit
    // shutdown('uncaughtException', 1);
});