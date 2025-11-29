// middleware/errorHandler.js

const errorHandler = (err, req, res, next) => {
  // If headers already sent, delegate to default handler
  if (res.headersSent) return next(err);

  const status = err.status || 500;
  res.status(status).json({
    success: false,
    error: err.message || "Server Error",
    // Only show error details in development
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
};

export default errorHandler;
