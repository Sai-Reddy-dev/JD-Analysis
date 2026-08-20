const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const code = err.code || (statusCode === 400 ? 'VALIDATION_ERROR' : statusCode === 404 ? 'NOT_FOUND' : 'INTERNAL_SERVER_ERROR');
  const message = err.message || 'Something went wrong.';

  const errorResponse = {
    success: false,
    error: {
      code,
      message
    }
  };

  if (process.env.NODE_ENV !== 'production') {
    errorResponse.error.details = err.details || undefined;
  }

  if (statusCode >= 500) {
    console.error(err);
  }

  res.status(statusCode).json(errorResponse);
};

module.exports = errorHandler;
