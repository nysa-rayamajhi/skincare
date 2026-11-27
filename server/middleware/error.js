const notFound = (req, res) => res.status(404).json({ message: `Route not found: ${req.originalUrl}` });

const errorHandler = (error, req, res, next) => {
  if (error.code === 11000) {
    return res.status(409).json({ message: 'A record with that value already exists' });
  }
  const status = error.statusCode || 500;
  res.status(status).json({
    message: status === 500 ? 'An unexpected server error occurred' : error.message
  });
};

module.exports = { notFound, errorHandler };

