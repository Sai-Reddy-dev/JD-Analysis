require('dotenv').config();

const app = require('./src/app');
const { port, host } = require('./src/config/serverConfig');

const server = app.listen(port, host, () => {
  console.log(`\n🚀 Server is running.`);
  console.log(`📍 Local: http://${host}:${port}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🧭 API Base: /api/v1`);
  console.log('');
});

function shutdown(signal) {
  console.log(`\n🛑 Received ${signal}. Shutting down gracefully...`);

  if (server.listening) {
    server.close(() => {
      console.log('✅ Server closed successfully.');
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Promise Rejection:', reason);
  shutdown('UNHANDLED_REJECTION');
});

process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  shutdown('UNCAUGHT_EXCEPTION');
});
