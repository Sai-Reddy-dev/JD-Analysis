const { frontendUrl, nodeEnv } = require('./serverConfig');

const allowedOrigins = [frontendUrl].filter(Boolean);

const corsConfig = {
  origin(origin, callback) {
    if (!origin) {
      return callback(null, true);
    }

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    if (nodeEnv === 'development') {
      return callback(null, true);
    }

    return callback(new Error('CORS policy blocked this request.'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};

module.exports = corsConfig;
