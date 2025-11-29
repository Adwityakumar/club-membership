// middleware/rateLimiter.js

import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: (parseInt(process.env.RATE_LIMIT_WINDOW) || 15) * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX) || 100, // Limit each IP to 100 requests per window
  standardHeaders: true, // Return rate limit info in headers
  legacyHeaders: false,  // Disable x-rate-limit headers
  message: {
    success: false,
    error: "Too many requests! Please try again later."
  }
});

export default limiter;
