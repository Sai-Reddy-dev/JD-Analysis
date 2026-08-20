const { apiVersion, nodeEnv } = require('../config/serverConfig');

const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    status: 'healthy',
    version: apiVersion,
    environment: nodeEnv,
    uptime: `${process.uptime().toFixed(2)}s`,
    timestamp: new Date().toISOString(),
    message: 'Backend is running successfully.'
  });
};

module.exports = {
  getHealth
};
