'use strict';
const logger = require('../utils/logger');

function errorHandler(err, req, res, next) {
  logger.error({ message: err.message, stack: err.stack, path: req.path });
  const status = err.status || err.statusCode || 500;
  const message = status < 500 ? err.message : 'An internal error occurred.';
  return res.status(status).json({ error: message });
}

module.exports = { errorHandler };
