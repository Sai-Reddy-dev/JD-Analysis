const { nodeEnv } = require('./serverConfig');

const loggerConfig = {
  format: nodeEnv === 'production' ? 'combined' : 'dev',
  options: {
    skip(req, res) {
      return res.statusCode < 400 && nodeEnv === 'test';
    },
    stream: {
      write(message) {
        console.info(message.trim());
      }
    }
  }
};

module.exports = loggerConfig;
