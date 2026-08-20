require('dotenv').config();

const port = Number(process.env.PORT) || 5000;
const host = process.env.HOST || '0.0.0.0';
const nodeEnv = process.env.NODE_ENV || 'development';
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
const apiVersion = process.env.API_VERSION || 'v1';

module.exports = {
  port,
  host,
  nodeEnv,
  frontendUrl,
  apiVersion
};
