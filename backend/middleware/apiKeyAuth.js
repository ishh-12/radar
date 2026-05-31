const API_KEY_HEADER = process.env.API_KEY_HEADER || 'x-api-key';
const API_KEY = process.env.API_KEY || '';

const apiKeyAuth = (req, res, next) => {
  if (!API_KEY) {
    return next();
  }

  const requestKey = req.headers[API_KEY_HEADER.toLowerCase()] || req.headers[API_KEY_HEADER];

  if (!requestKey || requestKey !== API_KEY) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: invalid or missing API key',
    });
  }

  next();
};

module.exports = apiKeyAuth;
